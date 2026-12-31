# elevenworld — Design, Technology & Life

Flagship bilingual (`EN` / `中文`) technical monograph site and GEO discovery testbed for [**elevenworld**](https://github.com/elevenworld).

> *"If rules can calculate it, never let a model guess. Code determines the result. AI explains it in plain language."*
>
> **能用规则算准的，绝不交给模型去猜。结论由确定性程序算定，AI 只负责讲人话。**

---

## Architecture Highlights

- **Language selection** — Share `/?lang=en#/archive` or `/?lang=zh#/archive` to open a specific edition. Without a language parameter FastAPI uses the reader’s saved language, then the browser’s preferred supported language, with English as the fallback. The language switch stores the choice in local storage and a first-party `ew_lang` cookie so it also applies before JavaScript runs.
- **Homepage metadata** — Edit the bilingual titles and descriptions in `scripts/content.js` and the shared markup in `templates/index.html`. Run `python scripts/generate_geo_artifacts.py` and include both generated files, `index.html` and `index.zh.html`, in the commit.
- **"Stride & Horizon" Brand Design System**: combines the walking 11 and its horizon arc with three layouts in `styles/editions.css`. Both light and dark themes are supported.
- **Dual-Surface Human ⇄ Agent Architecture**:
  - The page switch or command palette replaces the reading content in place with the current page’s Markdown or JSON. Use the same switch or Escape to return to the saved reading position.
  - `scripts/contracts.js` builds both formats from the same localized document. Copy uses the entire active representation, including the article’s evidence, examples and rejected paths. Reading mode copies Markdown. The archive respects the current filter.
  - The footer opens the site-wide contract library (`#/agent`) with the raw index and a compact fact list. A link such as `#/agent/adr-005` opens that article in contract mode.
  - Deterministic static GEO compiler (`scripts/generate_geo_artifacts.py`) producing `/llms.txt`, `/llms-full.txt`, `/posts/adr-*.md`, `/robots.txt`, `/sitemap.xml`, and `/feed.xml`.
- **Single-Service FastAPI + Neon Telemetry (`uvicorn app.api.main:app`)**:
  - Serves the frontend, raw Markdown mirrors, and `GET /health` from a single Render Web Service.
  - Non-blocking AI/GEO crawler & reader telemetry (`GPTBot`, `OAI-SearchBot`, `PerplexityBot`, `ClaudeBot`, `Google-Extended`): persists to **Neon Postgres** when `DATABASE_URL` is set, or falls back transparently to local `data/events.jsonl`.
  - Token-guarded `GET /admin` & `GET /admin/stats` dashboard (`ADMIN_TOKEN`), plus optional zero-cookie Umami injection (`ANALYTICS_SRC`, `ANALYTICS_WEBSITE_ID`).

---

## Brand & Design System — "Stride & Horizon"

| Layer | Where | Notes |
| --- | --- | --- |
| Logo suite (vector) | `assets/brand/elevenworld-{avatar,horizon,stride,wordmark,mark}.svg` | Traced from the brand rasters (`assets/brand/raster/`). `elevenworld-mark.svg` uses `currentColor`. |
| Sprite | `assets/brand/sprite.svg` | `#ew-mark`, `#ew-wordmark` (ink = `currentColor`, stride "l"s = `--ew-accent`). |
| Inline geometry | `scripts/brand-mark.js` | `window.ELEVEN_BRAND` — per-leg paths so CSS can animate the "step". |
| Tokens | `styles/index.css` §1–3 | Brand primitives (`--brand-vermilion/cream/carbon`) → semantic tokens (`--accent`, `--bg-*`, `--ink-*`, `--rule-*`, shadows, status). Outfit display · Inter UI · Newsreader prose · JetBrains Mono data. |
| Motifs | `.ew-mark`, `.ew-tile`, `.horizon-arc`, `.stride-tick` | The 9° stride slant is reused for ticks, focus marks, button sweeps and the active-item indicator. |
| Layouts | `styles/editions.css`, `scripts/app.js`, `scripts/chapter-art.js` | The five sections share a bilingual heading and tool row. Each has a distinct illustration. The animated home page (`#/`) and individual essays keep their own layouts. |
| Life Notes | `scripts/life-notes.js` | The topic list at `#/life/brush` links to individual notes such as `#/life/brush/lanting`. Keep each topic and slug stable. Store source texts in `zh.sections` and their translations in `en.sections` with matching dates and paragraph breaks. Their leads appear only in previews. Personal notes use localized `paragraphs` with a separate lead. Each export includes the selected language and credits. |
| Artwork | `scripts/landscape.js` | Seeded Canvas terrain is drawn once per page load. SVG layers provide the birds, drifting sail, glints on the water and three moving covers. |
| Motion | `scripts/hero-cycle.js`, `--ease-stride/step/spring`, `--dur-*` | The homepage banner cycles through day and night every 36 seconds. The sun and moon each travel the same arc for 14.4 seconds with 3.6 seconds of twilight between them. The emblem walks two steps every 1.8 seconds. Activate it to pause or resume both the scene and the covers. Drag the time slider to seek through the cycle. Animation pauses offscreen and respects `prefers-reduced-motion`. The navigation and reading area keep the selected site theme. |

Navigation displays the page immediately. Each chapter header illustration and Life Notes thumbnail washes in once on entering the viewport. Its `data-ink` key survives filtering, language switches and return visits until reload. The wash lasts 1 s for Systems and GEO, 1.2 s for the Archive and Protocol, 1.5 s for Life Notes and 1.15 s for its thumbnails. Cards and lists respond to hover, focus and press. Article text, charts and illustrations stay static while reading controls remain interactive.

Regenerate the vector logo suite after replacing the source artwork (requires `potrace`):

```bash
sudo apt-get install -y potrace
python3 scripts/brand/trace_logos.py <dir-with-source-pngs> assets/brand
```

---

## Local Development

```bash
python3 -m venv .venv && . .venv/bin/activate
pip install -r requirements.txt

# Rebuild both homepage editions, the sitemap, Markdown mirrors and feeds
python scripts/generate_geo_artifacts.py

# Run smoke & unit tests
PYTHONPATH=. pytest -v
node --test tests/contracts.test.js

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
