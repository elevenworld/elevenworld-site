# elevenworld — Design, Technology & Life

Flagship bilingual (`EN` / `中文`) technical monograph site and GEO discovery testbed for [**elevenworld**](https://github.com/elevenworld).

> *"If rules can calculate it, never let a model guess. Code determines the result. AI explains it in plain language."*
>
> **能用规则算准的，绝不交给模型去猜。结论由确定性程序算定，AI 只负责讲人话。**

## License · 授权说明

The [MIT License](LICENSE) covers the original site code and its technical documentation. You can reuse the code, including commercially, with the required notices. **elevenworld reserves all rights to its [original content and branding](CONTENT-LICENSE.md)**, including works embedded in scripts or exported for AI tools. [Third-party materials](ATTRIBUTION.md) retain their own terms.

本站原创代码及配套技术文档采用 [MIT 许可证](LICENSE)，保留版权和许可声明即可复用，包括商用。**elevenworld 对[原创内容与品牌](CONTENT-LICENSE.md)保留所有权利**，包括嵌入脚本或导出给 AI 工具的作品。引用的文章、馆藏图像、字体与依赖请参阅[第三方来源说明](ATTRIBUTION.md)。

---

## Architecture Highlights

- **Language selection** — Share `/?lang=en#/archive` or `/?lang=zh#/archive` to open a specific edition. Without a language parameter the Worker uses the reader’s saved language, then the browser’s preferred supported language, with English as the fallback. The language switch stores the choice in local storage and a first-party `ew_lang` cookie so it also applies before JavaScript runs.
- **Homepage metadata** — Edit the bilingual titles and descriptions in `scripts/content.js` and the shared markup in `templates/index.html`. Run `python scripts/generate_geo_artifacts.py` and include both generated files, `index.html` and `index.zh.html`, in the commit.
- **"Stride & Horizon" Brand Design System**: combines the walking 11 and its horizon arc with three layouts in `styles/editions.css`. Both light and dark themes are supported.
- **Dual-Surface Human ⇄ Agent Architecture**:
  - The page switch or command palette replaces the reading content in place with the current page’s Markdown or JSON. Use the same switch or Escape to return to the saved reading position.
  - `scripts/contracts.js` builds both formats from the same localized document. Copy uses the entire active representation, including the article’s evidence, examples and rejected paths. Reading mode copies Markdown. The archive respects the current filter.
  - The footer opens the site-wide contract library (`#/agent`) with the raw index and a compact fact list. A link such as `#/agent/adr-005` opens that article in contract mode.
  - Deterministic static GEO compiler (`scripts/generate_geo_artifacts.py`) producing `/llms.txt`, `/llms-full.txt`, `/posts/adr-*.md`, `/robots.txt`, `/sitemap.xml`, and `/feed.xml`.
- **Cloudflare Workers + Static Assets** — The Worker selects the initial language and serves the admin UI. Static Assets delivers the public files staged by `scripts/build_assets.py`. HTML is bundled separately. The repository root is never published.
- **Neon Postgres** — The Worker uses the Neon HTTP driver to read and write the existing `ew_telemetry_events` table. Reader events wait for a successful insert. AI crawler and Markdown mirror events run in the background. A database outage leaves the reading experience intact and returns a 503 for unavailable statistics.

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

## Run the production stack locally

Use Node.js 22.22 or later and Python 3.12. The static generator uses the Python standard library.

```bash
npm ci
npm run check
npm test
npm run dev
```

Wrangler serves the site at `http://localhost:8787`. The homepage, articles, feeds and static assets work offline. For telemetry tests with real data, use a separate Neon branch with the existing telemetry schema. Set `DATABASE_URL` and `ADMIN_TOKEN` in an untracked `.dev.vars` file. Automated tests override these bindings and do not need database access.

## Preview the analytics dashboard

Run `npm run dev:admin` and open [the local demo](http://127.0.0.1:8787/admin?demo=1&lang=zh). The preview entry serves generated counts on loopback, with database and admin bindings disabled. It is excluded from the production build. For a real test use `npm run dev` with a separate Neon test branch and sign in at `/admin`.

The bilingual dashboard keeps its token in memory and queries `/admin/stats?view=analytics` via the existing admin header. It compares 7, 30 or 90 calendar days including today with the preceding period, using UTC+8 and daily event aggregates. Page views include article opens. Crawler activity reflects user-agent matches and cannot establish citations. The original `/admin/stats` summary remains available.

## Deploy and verify

Push to `main` in [elevenworld/elevenworld-site](https://github.com/elevenworld/elevenworld-site) to publish to [elevenworld.dev](https://elevenworld.dev/). Cloudflare Workers Builds runs `npm test && npm run check` from the repository root. The `pretest` script regenerates both language editions and stages public assets before the tests run. Only after the tests and TypeScript checks pass does Cloudflare run `npx wrangler deploy --keep-vars`. Preview branch builds are disabled.

Check the commit's Cloudflare status in GitHub and the corresponding version in the Worker's deployment history. If the build fails, inspect the build log before retrying. The last successful deployment stays live.

1. Keep the production `DATABASE_URL` and `ADMIN_TOKEN` in the **elevenworld-site** Worker's encrypted secrets. Optional Umami injection requires both `ANALYTICS_SRC` and `ANALYTICS_WEBSITE_ID`.
2. Before pushing, run `npm test && npm run check` and review changes to the generated editions and GEO files. Run `npx wrangler deploy --dry-run` to inspect the bundle. Reserve `npm run deploy` for a manual release from a verified checkout if automatic deployment is unavailable.
3. Verify [health](https://elevenworld.dev/health), [Chinese](https://elevenworld.dev/?lang=zh), [English](https://elevenworld.dev/?lang=en), [Markdown](https://elevenworld.dev/posts/adr-005.md) and the [admin dashboard](https://elevenworld.dev/admin). Health reports Worker configuration without querying Neon. Open an article, then refresh the dashboard to verify database access. Send the token in the `X-Admin-Token` header.
4. Cloudflare manages DNS and certificates for the Worker Custom Domains `elevenworld.dev` and `www.elevenworld.dev` declared in `wrangler.jsonc`. A Cloudflare 301 rule redirects `www` to the apex with the path and query preserved. Keep standalone workers.dev URLs disabled.

## Recovery

For a bad Worker release, roll back to a known working Worker version with both secret bindings. Keep the current Custom Domains and redirect rule in place. If reverting code in Git, retain the two `custom_domain` entries. Verify both languages, the `www` redirect and the admin dashboard after recovery.

The original FastAPI application remains available for local development. Use a separate test database or leave `DATABASE_URL` unset for local JSONL storage.

```bash
python3 -m venv .venv && . .venv/bin/activate
pip install -r requirements.txt
python scripts/generate_geo_artifacts.py
python -m pytest -q
uvicorn app.api.main:app --reload --port 4321
```
