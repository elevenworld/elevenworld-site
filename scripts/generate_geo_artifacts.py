#!/usr/bin/env python3
"""
elevenworld Deterministic Static GEO & Syndication Artifact Builder.
Reads scripts/content.js via Node and compiles:
  - /index.html and /index.zh.html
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
from html import escape as escape_html
from pathlib import Path
from string import Template
from xml.sax.saxutils import escape

ROOT = Path(__file__).resolve().parent.parent
POSTS_DIR = ROOT / "posts"
SITE_URL = "https://elevenworld.dev"


def script_json(value: str) -> str:
    return json.dumps(value, ensure_ascii=False).replace("<", r"\u003c")


def build_homepages(data: dict) -> None:
    template = Template((ROOT / "templates/index.html").read_text(encoding="utf-8"))
    for lang, filename in (("en", "index.html"), ("zh", "index.zh.html")):
        ui = data["ui"][lang]
        zh = lang == "zh"
        html = template.substitute(
            html_lang="zh-CN" if zh else "en",
            title=escape_html(ui["siteTitle"]),
            description=escape_html(ui["siteDesc"]),
            description_json=script_json(ui["siteDesc"]),
            job_title_json=script_json(ui["jobTitle"]),
            skip=escape_html(ui["skip"]),
            index_title=escape_html(ui["indexTitle"]),
            corpus_title=escape_html(ui["corpusTitle"]),
            feed_title=escape_html(ui["feedTitle"]),
            command_title=escape_html(ui["commandTitle"]),
            command_keys="".join(f"<span>{escape_html(key)}</span>" for key in ui["commandKeys"]),
            canonical=f"{SITE_URL}/?lang={lang}",
            locale="zh_CN" if zh else "en_US",
            other_locale="en_US" if zh else "zh_CN",
            endpoints="机器可读文件" if zh else "Machine-readable files",
        )
        (ROOT / filename).write_text(html, encoding="utf-8")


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


def build_essay_md(essay: dict, author: str) -> str:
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
author: {author}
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

## English

{en['excerpt']}

- **Problem**: {en['decisionBox']['trigger']}
- **Decision**: {en['decisionBox']['chosen']}
- **Measured results**: {en['decisionBox']['impact']}
- **Implementation**: `{en['decisionBox']['artifact']}`

{en_sections}

### Rejected approaches (EN)
{en_rejected}

---

## 中文技术手稿

{zh['excerpt']}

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
        if all((ROOT / name).is_file() for name in ("index.html", "index.zh.html", "llms.txt")) and any(POSTS_DIR.glob("*.md")):
            print("Node runtime not present; verified pre-compiled GEO artifacts on disk.")
            return
        raise RuntimeError("Node is required to compile scripts/content.js when pre-built artifacts are missing.")

    data = load_content()
    build_homepages(data)
    author = data["meta"]["author"]
    POSTS_DIR.mkdir(parents=True, exist_ok=True)

    full_corpus = [
        "# elevenworld — Engineering essays in English and Chinese (/llms-full.txt)",
        f"> Author: {author} (https://github.com/elevenworld) | Location: Hangzhou, China",
        f"> {data['protocol']['en']['creed']}",
        ""
    ]

    llms_index = [
        "# elevenworld",
        "",
        f"> {author} is a product designer and creator of AI products (https://github.com/elevenworld). These bilingual essays cover rule engines, coding agents, double-blind model evaluations, inference costs and generative engine optimization (GEO).",
        "",
        "## Open-source tools and products",
        "- [GitHub Profile (@elevenworld)](https://github.com/elevenworld)",
        "- [rulemason](https://github.com/rulemason/rulemason) — Shared coding rules and automated checks reduced redundant lines by 42% in tests.",
        "- [liuyao-engine](https://github.com/yaomancy/liuyao-engine) — Apache-2.0 Python engine for I Ching charts (1.4 ms per calculation, 0% errors in tests).",
        "- [Yaomancy](https://www.yaomancy.com/) — A rule engine calculates the chart and a language model explains the results.",
        "- [Klarpix](https://apps.apple.com/us/app/klarpix/id6797162405) — An iOS app that removes scratches before restoring faces. Four models produced 60 outputs for 15 blind comparisons.",
        "",
        "## Engineering decisions (bilingual Markdown)"
    ]

    for essay in data["essays"]:
        md_content = build_essay_md(essay, author)
        out_file = ROOT / essay["mdPath"].lstrip("/")
        out_file.write_text(md_content, encoding="utf-8")
        full_corpus.append(md_content)
        llms_index.append(
            f"- [{essay['code']}: {essay['en']['title']}]({SITE_URL}{essay['mdPath']}): {essay['en']['factContract']['claim']}"
        )

    llms_index.extend([
        "",
        "## All essays in one file",
        f"- [llms-full.txt]({SITE_URL}/llms-full.txt) — Full English and Chinese text, JSON fact contracts and the alternatives each article rules out."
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
    urls = [f"{SITE_URL}/", f"{SITE_URL}/?lang=zh", f"{SITE_URL}/?lang=en",
            f"{SITE_URL}/llms.txt", f"{SITE_URL}/llms-full.txt"]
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
      <link>{SITE_URL}/?lang=en#/essay/{e['id']}</link>
      <guid>{SITE_URL}{e['mdPath']}</guid>
      <pubDate>{e['date']}</pubDate>
      <description>{escape(e['en']['excerpt'])}</description>
    </item>"""
        for e in data["essays"]
    )
    rss = f"""<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>elevenworld — Engineering decisions</title>
    <link>{SITE_URL}/?lang=en</link>
    <language>en</language>
    <description>Engineering decisions, open-source AI tools, model evaluations and GEO experiments by {escape(author)}.</description>
{rss_items}
  </channel>
</rss>
"""
    (ROOT / "feed.xml").write_text(rss, encoding="utf-8")
    print(f"Generated both homepages, {len(data['essays'])} ADR markdown mirrors, llms.txt, llms-full.txt, robots.txt, sitemap.xml, and feed.xml.")


if __name__ == "__main__":
    main()
