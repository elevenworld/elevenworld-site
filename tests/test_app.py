"""
Automated smoke & unit tests for elevenworld Render + Neon single-service deployment.
"""

from __future__ import annotations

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
