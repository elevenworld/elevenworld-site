# ElevenWorld — Deterministic Systems, AI Agents & GEO Research

Flagship bilingual (`EN` / `中文`) technical monograph site and GEO discovery testbed for **Jincheng Xie** ([@elevenworld](https://github.com/elevenworld)).

> *"What rules can compute with certainty, never leave for models to guess. Conclusions are settled by deterministic programs; AI is responsible only for speaking human."*
>
> **能用规则算准的，绝不交给模型去猜。结论由确定性程序算定，AI 只负责讲人话。**

---

## Architecture Highlights

- **Swiss Technical Monograph Design System**: Archival Warm Stone Paper (`light`) & Carbon Obsidian Ink (`dark`), paired with a signature Vermilion `11` Pixel Verification Seal (`styles/index.css`).
- **Dual-Surface Human ⇄ Agent Architecture**:
  - Instant header switch between human editorial typography and raw machine-readable Markdown / JSON Fact Contracts.
  - Deterministic static GEO compiler (`scripts/generate_geo_artifacts.py`) producing `/llms.txt`, `/llms-full.txt`, `/posts/adr-*.md`, `/robots.txt`, `/sitemap.xml`, and `/feed.xml`.
- **Single-Service FastAPI + Neon Telemetry (`uvicorn app.api.main:app`)**:
  - Serves the frontend, raw Markdown mirrors, and `GET /health` from a single Render Web Service.
  - Non-blocking AI/GEO crawler & reader telemetry (`GPTBot`, `OAI-SearchBot`, `PerplexityBot`, `ClaudeBot`, `Google-Extended`): persists to **Neon Postgres** when `DATABASE_URL` is set, or falls back transparently to local `data/events.jsonl`.
  - Token-guarded `GET /admin` & `GET /admin/stats` dashboard (`ADMIN_TOKEN`), plus optional zero-cookie Umami injection (`ANALYTICS_SRC`, `ANALYTICS_WEBSITE_ID`).

---

## Local Development

```bash
python3 -m venv .venv && . .venv/bin/activate
pip install -r requirements.txt

# Recompile static /llms.txt and /posts/*.md after editing scripts/content.js
python scripts/generate_geo_artifacts.py

# Run smoke & unit tests
PYTHONPATH=. pytest -v

# Start single-service server
uvicorn app.api.main:app --reload --port 4321
```

---

## 5-Minute Render Blueprint + Neon Deployment (Yaomancy Pattern)

1. **Render Blueprint**:
   - Sign in to [Render Dashboard](https://dashboard.render.com) with GitHub → **New +** → **Blueprint**.
   - Connect `elevenworld/elevenworld-site`. Render reads [`render.yaml`](./render.yaml) automatically (`region: singapore`, `healthCheckPath: /health`, auto-generated `ADMIN_TOKEN`).
2. **Optional Neon Postgres Persistence** (so crawler & reading stats survive free-tier restarts):
   - Create a free project on [Neon](https://neon.tech) in **AWS Singapore (`ap-southeast-1`)**.
   - Copy the pooled `postgresql://...?sslmode=require` string into Render → **Environment** → `DATABASE_URL`.
3. **Verify**:
   - Check `https://<your-domain>/health` → `{"status": "ok", ...}`
   - Check `https://<your-domain>/llms.txt` & `https://<your-domain>/posts/adr-005.md`
   - Open `https://<your-domain>/admin` and paste `ADMIN_TOKEN` from Render Environment to view aggregated AI bot & monograph stats.
