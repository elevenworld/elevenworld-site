"""
Dual-backend telemetry store for elevenworld (Neon Postgres + Local JSONL fallback).
Follows Yaomancy Handbook #20:
- Uses DATABASE_URL (Neon Postgres) when configured.
- Falls back transparently to local data/events.jsonl when DATABASE_URL is absent.
- Telemetry is strictly non-blocking: storage failures never break page or GEO serving.
"""

from __future__ import annotations

import json
import logging
import os
from collections import Counter
from datetime import datetime, timedelta, timezone
from pathlib import Path
from typing import Any

logger = logging.getLogger("elevenworld.analytics")

ROOT_DIR = Path(__file__).resolve().parent.parent.parent
DEFAULT_JSONL_PATH = ROOT_DIR / "data" / "events.jsonl"

AI_BOT_SIGNATURES: tuple[tuple[str, str], ...] = (
    ("oai-searchbot", "OAI-SearchBot"),
    ("chatgpt-user", "ChatGPT-User"),
    ("gptbot", "GPTBot"),
    ("perplexitybot", "PerplexityBot"),
    ("perplexity-user", "Perplexity-User"),
    ("claudebot", "ClaudeBot"),
    ("anthropic-ai", "Anthropic-AI"),
    ("google-extended", "Google-Extended"),
    ("googleother", "GoogleOther"),
    ("googlebot", "Googlebot"),
    ("bingbot", "Bingbot"),
)


def classify_bot(user_agent: str | None) -> str | None:
    if not user_agent:
        return None
    ua_lower = user_agent.lower()
    for needle, label in AI_BOT_SIGNATURES:
        if needle in ua_lower:
            return label
    return None


class TelemetryStore:
    def __init__(self, database_url: str | None = None, jsonl_path: Path | None = None) -> None:
        self.database_url = (database_url if database_url is not None else os.getenv("DATABASE_URL", "")).strip()
        self.jsonl_path = jsonl_path or Path(os.getenv("LOCAL_EVENTS_PATH", str(DEFAULT_JSONL_PATH)))
        self._pg_ready = False

    @property
    def backend_name(self) -> str:
        return "neon_postgres" if self.database_url else "local_jsonl"

    def _ensure_pg_schema(self, conn: Any) -> None:
        if self._pg_ready:
            return
        with conn.cursor() as cur:
            cur.execute(
                """
                CREATE TABLE IF NOT EXISTS ew_telemetry_events (
                    id BIGSERIAL PRIMARY KEY,
                    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
                    event_type TEXT NOT NULL,
                    path TEXT NOT NULL,
                    bot_name TEXT,
                    lang TEXT,
                    meta JSONB NOT NULL DEFAULT '{}'::jsonb
                );
                CREATE INDEX IF NOT EXISTS idx_ew_events_created_at ON ew_telemetry_events (created_at DESC);
                CREATE INDEX IF NOT EXISTS idx_ew_events_type ON ew_telemetry_events (event_type);
                """
            )
        conn.commit()
        self._pg_ready = True

    def record(
        self,
        event_type: str,
        path: str,
        bot_name: str | None = None,
        lang: str | None = None,
        meta: dict[str, Any] | None = None,
    ) -> None:
        now_iso = datetime.now(timezone.utc).isoformat()
        safe_meta = meta or {}

        if self.database_url:
            try:
                import psycopg

                with psycopg.connect(self.database_url, connect_timeout=3) as conn:
                    self._ensure_pg_schema(conn)
                    with conn.cursor() as cur:
                        cur.execute(
                            """
                            INSERT INTO ew_telemetry_events (event_type, path, bot_name, lang, meta)
                            VALUES (%s, %s, %s, %s, %s::jsonb)
                            """,
                            (event_type[:64], path[:256], bot_name, (lang or "")[:16] or None, json.dumps(safe_meta)),
                        )
                    conn.commit()
                return
            except Exception as exc:  # pragma: no cover - graceful fallback
                logger.warning("Neon write failed, falling back to local JSONL: %s", exc)

        try:
            self.jsonl_path.parent.mkdir(parents=True, exist_ok=True)
            payload = {
                "created_at": now_iso,
                "event_type": event_type[:64],
                "path": path[:256],
                "bot_name": bot_name,
                "lang": (lang or "")[:16] or None,
                "meta": safe_meta,
            }
            with self.jsonl_path.open("a", encoding="utf-8") as fh:
                fh.write(json.dumps(payload, ensure_ascii=False) + "\n")
        except Exception as exc:  # pragma: no cover
            logger.warning("Local JSONL telemetry skipped: %s", exc)

    def summarize(self) -> dict[str, Any]:
        rows: list[dict[str, Any]] = []

        if self.database_url:
            try:
                import psycopg

                with psycopg.connect(self.database_url, connect_timeout=4) as conn:
                    self._ensure_pg_schema(conn)
                    with conn.cursor() as cur:
                        cur.execute(
                            """
                            SELECT created_at, event_type, path, bot_name, lang
                            FROM ew_telemetry_events
                            ORDER BY created_at DESC
                            LIMIT 5000
                            """
                        )
                        for created_at, event_type, path, bot_name, lang in cur.fetchall():
                            rows.append(
                                {
                                    "day": created_at.strftime("%Y-%m-%d"),
                                    "event_type": event_type,
                                    "path": path,
                                    "bot_name": bot_name,
                                    "lang": lang,
                                }
                            )
                return self._aggregate_rows(rows, backend="neon_postgres")
            except Exception as exc:
                logger.warning("Neon read failed, summarizing local JSONL instead: %s", exc)

        if self.jsonl_path.exists():
            for line in self.jsonl_path.read_text(encoding="utf-8").splitlines()[-5000:]:
                if not line.strip():
                    continue
                try:
                    item = json.loads(line)
                    rows.append(
                        {
                            "day": str(item.get("created_at", ""))[:10] or "unknown",
                            "event_type": item.get("event_type", "unknown"),
                            "path": item.get("path", "/"),
                            "bot_name": item.get("bot_name"),
                            "lang": item.get("lang"),
                        }
                    )
                except json.JSONDecodeError:
                    continue

        return self._aggregate_rows(rows, backend="local_jsonl")

    @staticmethod
    def _aggregate_rows(rows: list[dict[str, Any]], backend: str) -> dict[str, Any]:
        by_type = Counter(r["event_type"] for r in rows)
        by_bot = Counter(r["bot_name"] for r in rows if r.get("bot_name"))
        by_path = Counter(r["path"] for r in rows)
        by_day = Counter(r["day"] for r in rows)

        return {
            "storage_backend": backend,
            "total_events": len(rows),
            "by_type": dict(by_type.most_common(20)),
            "by_ai_bot": dict(by_bot.most_common(20)),
            "top_paths": dict(by_path.most_common(15)),
            "daily_trend": dict(sorted(by_day.items(), reverse=True)[:14]),
        }

    def analytics(self) -> dict[str, Any]:
        """Same local reporting window as the Worker, without the legacy 5k cap."""
        zone = timezone(timedelta(hours=8))
        today = datetime.now(zone).date()
        start = today - timedelta(days=179)
        kinds = ("page_view", "monograph_open", "agent_contract_view", "ai_bot_crawl", "geo_mirror_fetch")
        counts: Counter = Counter()
        if self.database_url:
            import psycopg

            with psycopg.connect(self.database_url, connect_timeout=4) as conn:
                with conn.cursor() as cur:
                    cur.execute(
                        """
                        SELECT to_char(created_at AT TIME ZONE 'Asia/Shanghai','YYYY-MM-DD'),
                               event_type, split_part(path, '?', 1), bot_name, lang, count(*)
                        FROM ew_telemetry_events
                        WHERE created_at >= %s AND created_at < %s AND event_type = ANY(%s)
                        GROUP BY 1,2,3,4,5 ORDER BY 1
                        """,
                        (datetime.combine(start, datetime.min.time(), zone),
                         datetime.combine(today + timedelta(days=1), datetime.min.time(), zone), list(kinds)),
                    )
                    for day, kind, path, bot, lang, count in cur:
                        counts[day, kind, path, bot, lang] = count
        elif self.jsonl_path.exists():
            with self.jsonl_path.open(encoding="utf-8") as fh:
                for line in fh:
                    try:
                        row = json.loads(line)
                        day = datetime.fromisoformat(row["created_at"]).astimezone(zone).date()
                        if start <= day <= today and row["event_type"] in kinds:
                            path = str(row["path"]).split("?")[0]
                            counts[day.isoformat(), row["event_type"], path, row.get("bot_name"), row.get("lang")] += 1
                    except (KeyError, ValueError, TypeError):
                        continue
        return {
            "storage_backend": self.backend_name,
            "as_of": today.isoformat(),
            "series": [
                {"day": day, "event_type": kind, "path": path, "bot_name": bot, "lang": lang, "n": count}
                for (day, kind, path, bot, lang), count in counts.items()
            ],
        }
