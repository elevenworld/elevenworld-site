"""
elevenworld Single-Service FastAPI Application (Render + Neon Ready).
Matches Yaomancy's deployment architecture:
  - Start command: uvicorn app.api.main:app --host 0.0.0.0 --port $PORT
  - Health check:  GET /health
  - GEO endpoints: /llms.txt, /llms-full.txt, /posts/*.md, /robots.txt, /sitemap.xml, /feed.xml
  - Telemetry:     POST /api/events + automatic AI/GEO bot crawl logging
  - Admin stats:   GET /admin & GET /admin/stats (guarded by ADMIN_TOKEN: 503 if unset, 403 if wrong)
  - Optional analytics injection via ANALYTICS_SRC & ANALYTICS_WEBSITE_ID
"""

from __future__ import annotations

import hmac
import os
import time
from collections import defaultdict
from html import escape
from pathlib import Path
from typing import Any

from fastapi import FastAPI, Header, HTTPException, Query, Request
from fastapi.responses import FileResponse, HTMLResponse, JSONResponse, PlainTextResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field

from app.analytics.store import TelemetryStore, classify_bot

ROOT_DIR = Path(__file__).resolve().parent.parent.parent
POSTS_DIR = ROOT_DIR / "posts"

app = FastAPI(
    title="elevenworld Monograph & GEO Server",
    version="1.0.0",
    docs_url=None,
    redoc_url=None,
)

store = TelemetryStore()

# Simple lightweight in-memory rate guard for POST /api/events
_rate_buckets: dict[str, list[float]] = defaultdict(list)


class ClientEventIn(BaseModel):
    event_type: str = Field(..., min_length=2, max_length=48)
    path: str = Field(default="/", max_length=200)
    lang: str | None = Field(default=None, max_length=12)
    meta: dict[str, Any] = Field(default_factory=dict)


def _allow_event_write(ip: str) -> bool:
    limit = int(os.getenv("RATE_PER_IP_PER_MIN", "30"))
    now = time.monotonic()
    bucket = [t for t in _rate_buckets[ip] if now - t < 60.0]
    if len(bucket) >= limit:
        _rate_buckets[ip] = bucket
        return False
    bucket.append(now)
    _rate_buckets[ip] = bucket
    return True


def _homepage_language(request: Request) -> str:
    # Match the browser's language switch. Shared links override a saved preference.
    requested = request.query_params.get("lang", "").lower().split("-")[0]
    if requested in ("zh", "en"):
        return requested
    saved = request.cookies.get("ew_lang")
    if saved in ("zh", "en"):
        return saved

    best_lang, best_weight = "en", 0.0
    for item in request.headers.get("accept-language", "").lower().split(","):
        tag, _, params = item.partition(";")
        lang = tag.strip().split("-")[0]
        if lang not in ("zh", "en"):
            continue
        try:
            weight = float(params.strip().removeprefix("q=")) if params else 1.0
        except ValueError:
            continue
        if best_weight < weight <= 1:
            best_lang, best_weight = lang, weight
    return best_lang


def _render_index_html(lang: str) -> str:
    filename = "index.zh.html" if lang == "zh" else "index.html"
    raw = (ROOT_DIR / filename).read_text(encoding="utf-8")
    analytics_src = os.getenv("ANALYTICS_SRC", "").strip()
    website_id = os.getenv("ANALYTICS_WEBSITE_ID", "").strip()
    if analytics_src and website_id:
        tag = (
            f'  <script defer src="{escape(analytics_src, quote=True)}" '
            f'data-website-id="{escape(website_id, quote=True)}"></script>\n</head>'
        )
        return raw.replace("</head>", tag, 1)
    return raw


def _log_geo_or_bot_hit(request: Request, endpoint_kind: str) -> None:
    ua = request.headers.get("user-agent", "")
    bot = classify_bot(ua)
    if bot or endpoint_kind == "geo_artifact":
        store.record(
            event_type="ai_bot_crawl" if bot else "geo_mirror_fetch",
            path=request.url.path,
            bot_name=bot,
            meta={"ua_excerpt": ua[:120]},
        )


@app.get("/health")
def health_check() -> dict[str, Any]:
    md_count = len(list(POSTS_DIR.glob("*.md"))) if POSTS_DIR.exists() else 0
    return {
        "status": "ok",
        "service": "elevenworld-site",
        "storage": store.backend_name,
        "monographs": md_count,
    }


@app.get("/", response_class=HTMLResponse)
def serve_home(request: Request) -> HTMLResponse:
    _log_geo_or_bot_hit(request, "html_home")
    lang = _homepage_language(request)
    return HTMLResponse(_render_index_html(lang), headers={
        "Content-Language": "zh-CN" if lang == "zh" else "en",
        "Vary": "Accept-Language, Cookie",
        "Cache-Control": "private, no-cache",
    })


@app.get("/llms.txt")
def serve_llms_txt(request: Request) -> PlainTextResponse:
    _log_geo_or_bot_hit(request, "geo_artifact")
    content = (ROOT_DIR / "llms.txt").read_text(encoding="utf-8")
    return PlainTextResponse(content, media_type="text/plain; charset=utf-8")


@app.get("/llms-full.txt")
def serve_llms_full_txt(request: Request) -> PlainTextResponse:
    _log_geo_or_bot_hit(request, "geo_artifact")
    content = (ROOT_DIR / "llms-full.txt").read_text(encoding="utf-8")
    return PlainTextResponse(content, media_type="text/plain; charset=utf-8")


@app.get("/posts/{slug}.md")
def serve_post_markdown(slug: str, request: Request) -> PlainTextResponse:
    safe_name = Path(slug).name + ".md"
    target = (POSTS_DIR / safe_name).resolve()
    if not str(target).startswith(str(POSTS_DIR.resolve())) or not target.is_file():
        raise HTTPException(status_code=404, detail="Markdown monograph not found")
    _log_geo_or_bot_hit(request, "geo_artifact")
    return PlainTextResponse(target.read_text(encoding="utf-8"), media_type="text/markdown; charset=utf-8")


@app.get("/robots.txt")
def serve_robots() -> FileResponse:
    return FileResponse(ROOT_DIR / "robots.txt", media_type="text/plain; charset=utf-8")


@app.get("/sitemap.xml")
def serve_sitemap() -> FileResponse:
    return FileResponse(ROOT_DIR / "sitemap.xml", media_type="application/xml; charset=utf-8")


@app.get("/feed.xml")
def serve_rss() -> FileResponse:
    return FileResponse(ROOT_DIR / "feed.xml", media_type="application/rss+xml; charset=utf-8")


@app.post("/api/events")
def record_client_event(payload: ClientEventIn, request: Request) -> JSONResponse:
    client_ip = request.client.host if request.client else "unknown"
    if not _allow_event_write(client_ip):
        return JSONResponse({"status": "throttled"}, status_code=429)
    store.record(
        event_type=payload.event_type,
        path=payload.path,
        lang=payload.lang,
        meta=payload.meta,
    )
    return JSONResponse({"status": "recorded"})


@app.get("/admin/stats")
def admin_stats(
    view: str | None = Query(default=None),
    token: str | None = Query(default=None),
    x_admin_token: str | None = Header(default=None),
) -> JSONResponse:
    expected = os.getenv("ADMIN_TOKEN", "").strip()
    if not expected:
        raise HTTPException(status_code=503, detail="ADMIN_TOKEN is not configured")
    provided = (x_admin_token or token or "").strip()
    if not provided or not hmac.compare_digest(provided, expected):
        raise HTTPException(status_code=403, detail="Invalid ADMIN_TOKEN")
    if view == "analytics":
        try:
            return JSONResponse(store.analytics(), headers={"Cache-Control": "no-store"})
        except Exception:
            raise HTTPException(status_code=503, detail="Statistics unavailable") from None
    return JSONResponse(store.summarize(), headers={"Cache-Control": "no-store"})


@app.get("/admin", response_class=HTMLResponse)
def admin_page() -> HTMLResponse:
    return HTMLResponse((ROOT_DIR / "app" / "api" / "admin.html").read_text(encoding="utf-8"),
                        headers={"Cache-Control": "no-store"})


# Static directories for CSS, JS, and SVG assets
app.mount("/styles", StaticFiles(directory=str(ROOT_DIR / "styles")), name="styles")
app.mount("/scripts", StaticFiles(directory=str(ROOT_DIR / "scripts")), name="scripts")
app.mount("/assets", StaticFiles(directory=str(ROOT_DIR / "assets")), name="assets")
