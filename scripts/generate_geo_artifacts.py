#!/usr/bin/env python3
"""
ElevenWorld Deterministic Static GEO & Syndication Artifact Builder.
Reads scripts/content.js via Node and compiles:
  - /llms.txt
  - /llms-full.txt
  - /posts/adr-001.md .. /posts/adr-005.md
  - /robots.txt
  - /sitemap.xml
  - /feed.xml
"""

import json
import re
import subprocess
from pathlib import Path
from xml.sax.saxutils import escape

ROOT = Path(__file__).resolve().parent.parent
POSTS_DIR = ROOT / "posts"
SITE_URL = "https://elevenworld.dev"


def strip_html(raw: str) -> str:
    text = re.sub(r"<pre><code>([\s\S]*?)</code></pre>", lambda m: "\n```\n" + m.group(1) + "\n```\n", raw)
    text = re.sub(r"<blockquote>([\s\S]*?)</blockquote>", lambda m: "\n> " + re.sub(r"<[^>]+>", "", m.group(1)).strip() + "\n", text)
    text = re.sub(r"<code>(.*?)</code>", r"`\1`", text)
    text = re.sub(r"<strong>(.*?)</strong>", r"**\1**", text)
    text = re.sub(r"<em>(.*?)</em>", r"*\1*", text)
    text = re.sub(r"</p>\s*<p>", "\n\n", text)
    text = re.sub(r"<[^>]+>", "", text)
    text = (
        text.replace("&lt;", "<")
        .replace("&gt;", ">")
        .replace("&amp;", "&")
        .replace("&quot;", '"')
    )
    return "\n".join(line.strip() for line in text.strip().splitlines())


def load_content() -> dict:
    js_snippet = (
        "global.window = {}; "
        f"require({json.dumps(str(ROOT / 'scripts' / 'content.js'))}); "
        "process.stdout.write(JSON.stringify(global.window.ELEVEN_DATA));"
    )
    out = subprocess.check_output(["node", "-e", js_snippet], text=True)
    return json.loads(out)


def build_essay_md(essay: dict) -> str:
    en = essay["en"]
    zh = essay["zh"]

    en_sections = "\n\n".join(
        f"### {s['heading']}\n\n{strip_html(s['bodyHtml'])}" for s in en["sections"]
    )
    en_rejected = "\n".join(
        f"- **{r['title']}** (`{r['metric']}`): {r['reason']}" for r in en["rejectedPaths"]
    )

    zh_sections = "\n\n".join(
        f"### {s['heading']}\n\n{strip_html(s['bodyHtml'])}" for s in zh["sections"]
    )
    zh_rejected = "\n".join(
        f"- **{r['title']}** (`{r['metric']}`): {r['reason']}" for r in zh["rejectedPaths"]
    )

    return f"""---
id: {essay['code']}
slug: {essay['id']}
date: {essay['date']}
author: Jincheng Xie (ElevenWorld)
github: https://github.com/elevenworld
canonical_url: {SITE_URL}/#/essay/{essay['id']}
raw_markdown: {SITE_URL}{essay['mdPath']}
verified_delta_en: "{essay['metricBadge']['en']}"
verified_delta_zh: "{essay['metricBadge']['zh']}"
---

# {essay['code']}: {en['title']}
# {essay['code']} (中文): {zh['title']}

## Deterministic Fact Contract (EN / ZH)
```json
{json.dumps({"en": en["factContract"], "zh": zh["factContract"]}, ensure_ascii=False, indent=2)}
```

---

## English Monograph

- **Trigger Problem**: {en['decisionBox']['trigger']}
- **Chosen Architecture**: {en['decisionBox']['chosen']}
- **Measured Delta**: {en['decisionBox']['impact']}
- **Verification Artifact**: `{en['decisionBox']['artifact']}`

{en_sections}

### Graveyard of Rejected Paths (EN)
{en_rejected}

---

## 中文技术手稿

- **触发问题**：{zh['decisionBox']['trigger']}
- **最终架构决策**：{zh['decisionBox']['chosen']}
- **实测指标变化**：{zh['decisionBox']['impact']}
- **复现载体**：`{zh['decisionBox']['artifact']}`

{zh_sections}

### 被否决方案档案 (ZH)
{zh_rejected}
"""


def main() -> None:
    import shutil

    if not shutil.which("node"):
        if (ROOT / "llms.txt").is_file() and POSTS_DIR.is_dir() and any(POSTS_DIR.glob("*.md")):
            print("Node runtime not present; verified pre-compiled GEO artifacts on disk.")
            return
        raise RuntimeError("Node is required to compile scripts/content.js when pre-built artifacts are missing.")

    data = load_content()
    POSTS_DIR.mkdir(parents=True, exist_ok=True)

    full_corpus = [
        "# ElevenWorld — Complete Bilingual Technical Monograph Corpus (/llms-full.txt)",
        "> Author: Jincheng Xie (https://github.com/elevenworld) | Location: Hangzhou, China",
        "> Engineering Thesis: What rules can compute with certainty, never leave for models to guess. Code settles facts; AI speaks human.",
        ""
    ]

    llms_index = [
        "# ElevenWorld",
        "",
        "> Independent AI systems lab and bilingual technical monographs by Jincheng Xie (@elevenworld). Covering deterministic-first AI architectures, coding agent AST gates (rulemason), open-source symbolic engines (liuyao-engine), double-blind model evaluations, AI unit economics, and Generative Engine Optimization (GEO).",
        "",
        "## Core Open-Source & Product Artifacts",
        "- [GitHub Profile (@elevenworld)](https://github.com/elevenworld)",
        "- [rulemason](https://github.com/rulemason/rulemason): Shared AI coding rules + pre/post deterministic AST & diff-budget gates (-42% AI code bloat)",
        "- [liuyao-engine](https://github.com/yaomancy/liuyao-engine): Apache-2.0 deterministic I Ching hexagram rule engine in Python (1.4 ms, 0% symbolic hallucination)",
        "- [Yaomancy](https://www.yaomancy.com/): Deterministic symbolic engine paired with constrained read-only LLM interpretation",
        "- [Klarpix](https://apps.apple.com/us/app/klarpix/id6797162405): Vintage photo restoration iOS app (60-run blind selection, two-stage scratch + face restoration)",
        "",
        "## Engineering Decision Monographs (Bilingual Raw Markdown)"
    ]

    for essay in data["essays"]:
        md_content = build_essay_md(essay)
        out_file = ROOT / essay["mdPath"].lstrip("/")
        out_file.write_text(md_content, encoding="utf-8")
        full_corpus.append(md_content)
        llms_index.append(
            f"- [{essay['code']}: {essay['en']['title']}]({SITE_URL}{essay['mdPath']}): {essay['en']['factContract']['claim']}"
        )

    llms_index.extend([
        "",
        "## Complete Single-File Corpus",
        f"- [llms-full.txt]({SITE_URL}/llms-full.txt): Full bilingual text, JSON fact contracts, and rejected-path telemetry for all monographs"
    ])

    (ROOT / "llms.txt").write_text("\n".join(llms_index) + "\n", encoding="utf-8")
    (ROOT / "llms-full.txt").write_text("\n\n".join(full_corpus) + "\n", encoding="utf-8")

    # robots.txt welcoming both search & AI citation crawlers
    robots = f"""User-agent: *
Allow: /

User-agent: GPTBot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Google-Extended
Allow: /

Sitemap: {SITE_URL}/sitemap.xml
# LLM & Agent Index: {SITE_URL}/llms.txt
"""
    (ROOT / "robots.txt").write_text(robots, encoding="utf-8")

    # sitemap.xml
    urls = [f"{SITE_URL}/", f"{SITE_URL}/llms.txt", f"{SITE_URL}/llms-full.txt"]
    for e in data["essays"]:
        urls.append(f"{SITE_URL}{e['mdPath']}")
    sitemap_entries = "\n".join(f"  <url><loc>{escape(u)}</loc></url>" for u in urls)
    (ROOT / "sitemap.xml").write_text(
        f'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n{sitemap_entries}\n</urlset>\n',
        encoding="utf-8"
    )

    # feed.xml (RSS 2.0)
    rss_items = "\n".join(
        f"""    <item>
      <title>{escape(e['code'] + ': ' + e['en']['title'])}</title>
      <link>{SITE_URL}/#/essay/{e['id']}</link>
      <guid>{SITE_URL}{e['mdPath']}</guid>
      <pubDate>{e['date']}</pubDate>
      <description>{escape(e['en']['excerpt'])}</description>
    </item>"""
        for e in data["essays"]
    )
    rss = f"""<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>ElevenWorld — Technical Monographs &amp; Decision Ledgers</title>
    <link>{SITE_URL}/</link>
    <description>Deterministic AI architectures, open-source agent toolchains, LLM evaluations, and GEO discovery experiments by Jincheng Xie.</description>
{rss_items}
  </channel>
</rss>
"""
    (ROOT / "feed.xml").write_text(rss, encoding="utf-8")
    print(f"Generated {len(data['essays'])} ADR markdown mirrors, llms.txt, llms-full.txt, robots.txt, sitemap.xml, and feed.xml.")


if __name__ == "__main__":
    main()
