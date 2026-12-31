"""
Automated smoke & unit tests for elevenworld Render + Neon single-service deployment.
"""

from __future__ import annotations

import json
import re
from html import escape
from pathlib import Path

import pytest
from fastapi.testclient import TestClient

import app.api.main as main_mod
from app.analytics.store import TelemetryStore, classify_bot


@pytest.fixture()
def client(tmp_path: Path, monkeypatch: pytest.MonkeyPatch) -> TestClient:
    test_store = TelemetryStore(database_url="", jsonl_path=tmp_path / "events.jsonl")
    monkeypatch.setattr(main_mod, "store", test_store)
    monkeypatch.delenv("ADMIN_TOKEN", raising=False)
    monkeypatch.delenv("ANALYTICS_SRC", raising=False)
    monkeypatch.delenv("ANALYTICS_WEBSITE_ID", raising=False)
    return TestClient(main_mod.app)


@pytest.mark.parametrize("lang", ["zh", "en"])
def test_homepage_seo_before_javascript(client: TestClient, lang: str) -> None:
    zh = lang == "zh"
    title = "elevenworld — 设计、技术与生活" if zh else "elevenworld — Design, Technology & Life"
    description = (
        "我是 elevenworld，产品设计师，也是 AI 产品创造者。这里记录我在产品设计、AI 研发、开源实践与 GEO 实验中的探索，也分享生活感悟。"
        if zh else
        "I’m elevenworld, a product designer and creator of AI products. I share my experiences "
        "in AI development, open source and GEO, alongside reflections on everyday life."
    )
    url = f"https://elevenworld.dev/?lang={lang}"
    other = "en" if zh else "zh"
    client.cookies.set("ew_lang", other)
    res = client.get(f"/?lang={lang}", headers={"Accept-Language": other})
    assert res.status_code == 200
    source = res.text
    assert f'<html lang="{res.headers["content-language"]}"' in source
    assert res.headers["content-language"] == ("zh-CN" if zh else "en")
    assert f"<title>{escape(title)}</title>" in source
    assert f'<meta name="description" content="{escape(description)}"' in source
    assert f'property="og:title" content="{escape(title)}"' in source
    assert f'property="og:description" content="{escape(description)}"' in source
    assert f'property="og:url" content="{url}"' in source
    assert f'rel="canonical" href="{url}"' in source
    assert 'hreflang="zh-CN" href="https://elevenworld.dev/?lang=zh"' in source
    assert 'hreflang="en" href="https://elevenworld.dev/?lang=en"' in source
    assert f"<p>{escape(description)}</p>" in source.split("<noscript>")[1].split("</noscript>")[0]
    schema = re.search(r'<script type="application/ld\+json">(.*?)</script>', source, re.S)
    assert schema and json.loads(schema[1])["@graph"][1]["description"] == description
    assert f"<loc>{url}</loc>" in client.get("/sitemap.xml").text


def test_homepage_language_preference_and_cache(client: TestClient) -> None:
    def edition(path: str, languages: str) -> str:
        res = client.get(path, headers={"Accept-Language": languages})
        assert {"accept-language", "cookie"} <= set(res.headers["vary"].lower().split(", "))
        assert "private" in res.headers["cache-control"]
        return res.headers["content-language"]

    assert edition("/", "zh-TW,en;q=0.9") == "zh-CN"
    assert edition("/", "zh;q=0.4,en-US;q=0.8") == "en"
    assert edition("/", "de,zh;q=0.8,en;q=0.6") == "zh-CN"
    assert edition("/", "zh;q=0") == "en"
    assert edition("/?lang=zh-CN", "en") == "zh-CN"
    assert edition("/?lang=invalid", "zh") == "zh-CN"
    client.cookies.set("ew_lang", "en")
    assert edition("/", "zh-CN") == "en"
    client.cookies.set("ew_lang", "zh")
    assert edition("/", "en-US") == "zh-CN"
    assert edition("/?lang=en", "zh-CN") == "en"


def test_health_endpoint(client: TestClient) -> None:
    res = client.get("/health")
    assert res.status_code == 200
    body = res.json()
    assert body["status"] == "ok"
    assert body["service"] == "elevenworld-site"
    assert body["storage"] == "local_jsonl"
    assert body["monographs"] == 5


def test_geo_endpoints_and_bot_classification(client: TestClient, monkeypatch: pytest.MonkeyPatch) -> None:
    assert classify_bot("Mozilla/5.0 (compatible; PerplexityBot/1.0)") == "PerplexityBot"
    assert classify_bot("Mozilla/5.0 (compatible; GPTBot/1.2)") == "GPTBot"
    assert classify_bot("Mozilla/5.0 AppleWebKit/537.36 Chrome/126.0") is None

    r_llms = client.get("/llms.txt", headers={"User-Agent": "Mozilla/5.0 PerplexityBot/1.0"})
    assert r_llms.status_code == 200
    assert r_llms.text.startswith("# elevenworld\n")

    r_md = client.get("/posts/adr-005.md", headers={"User-Agent": "ClaudeBot/1.0"})
    assert r_md.status_code == 200
    assert "ADR-005" in r_md.text

    r_missing = client.get("/posts/does-not-exist.md")
    assert r_missing.status_code == 404

    monkeypatch.setenv("ADMIN_TOKEN", "secret-test-token")
    stats = client.get("/admin/stats", headers={"X-Admin-Token": "secret-test-token"}).json()
    assert stats["by_ai_bot"]["PerplexityBot"] == 1
    assert stats["by_ai_bot"]["ClaudeBot"] == 1


def test_admin_auth_guards(client: TestClient, monkeypatch: pytest.MonkeyPatch) -> None:
    # 503 when ADMIN_TOKEN not configured
    assert client.get("/admin/stats").status_code == 503

    # 403 when wrong token
    monkeypatch.setenv("ADMIN_TOKEN", "correct-token")
    assert client.get("/admin/stats", headers={"X-Admin-Token": "wrong"}).status_code == 403

    # 200 when valid
    res = client.get("/admin/stats?token=correct-token")
    assert res.status_code == 200
    assert res.json()["storage_backend"] == "local_jsonl"


def test_client_events_and_optional_umami_injection(client: TestClient, monkeypatch: pytest.MonkeyPatch) -> None:
    # Without ANALYTICS_SRC -> no external analytics script injected
    home_plain = client.get("/").text
    assert "data-website-id" not in home_plain

    # With ANALYTICS_SRC + ANALYTICS_WEBSITE_ID -> script injected cleanly
    monkeypatch.setenv("ANALYTICS_SRC", "https://cloud.umami.is/script.js")
    monkeypatch.setenv("ANALYTICS_WEBSITE_ID", "ew-1111-2222")
    home_umami = client.get("/").text
    assert 'src="https://cloud.umami.is/script.js"' in home_umami
    assert 'data-website-id="ew-1111-2222"' in home_umami

    ev = client.post("/api/events", json={"event_type": "monograph_open", "path": "/essay/adr-004", "lang": "zh"})
    assert ev.status_code == 200
    assert ev.json()["status"] == "recorded"


def test_analytics_report_protects_aggregates_and_uses_shanghai_days(client, monkeypatch):
    from datetime import datetime, timedelta, timezone

    path = "/admin/stats?view=analytics"
    assert client.get(path).status_code == 503
    monkeypatch.setenv("ADMIN_TOKEN", "local-check")
    assert client.get(path).status_code == 403
    today = datetime.now(timezone(timedelta(hours=8))).date()
    utc_midnight = datetime.combine(today, datetime.min.time(), timezone.utc)
    last_midnight = utc_midnight - timedelta(hours=8)
    def item(stamp):
        return json.dumps({"created_at": stamp.isoformat(), "event_type": "page_view",
                           "path": "/life?private=query", "lang": "zh", "meta": {"ua_excerpt": "private"}})
    main_mod.store.jsonl_path.write_text(
        (item(last_midnight) + "\n") * 5001 + "broken\n"
        + item(last_midnight - timedelta(seconds=1)) + "\n"
        + item(last_midnight - timedelta(days=180)) + "\n"
    )
    res = client.get(path, headers={"X-Admin-Token": "local-check"})
    assert res.status_code == 200
    assert res.headers["Cache-Control"] == "no-store"
    assert "private" not in res.text
    assert res.json()["as_of"] == today.isoformat()
    assert {d["day"]: d["n"] for d in res.json()["series"]} == {
        today.isoformat(): 5001, (today - timedelta(days=1)).isoformat(): 1
    }
