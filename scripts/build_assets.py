"""Stage only public files for Workers Static Assets. HTML is bundled by Wrangler."""
import re
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / "dist"


def public_files():
    yield from ("robots.txt", "llms.txt", "llms-full.txt", "sitemap.xml", "feed.xml")
    yield from ("styles/index.css", "styles/editions.css", "styles/admin.css")
    for script in ("admin", "analytics", "app", "brand-mark", "chapter-art", "content", "contracts",
                   "hero-cycle", "landscape", "language", "life-notes", "specimens"):
        yield f"scripts/{script}.js"
    for image in (ROOT / "assets").rglob("*"):
        if image.suffix.lower() in {".svg", ".jpg", ".png", ".webp", ".avif"}:
            yield image.relative_to(ROOT).as_posix()
    sitemap = (ROOT / "sitemap.xml").read_text(encoding="utf-8")
    yield from re.findall(r"/(posts/adr-[0-9]+\.md)</loc>", sitemap)


def main():
    if DIST.exists():
        shutil.rmtree(DIST)
    paths = list(public_files())
    for path in paths:
        source = ROOT / path
        if source.resolve() != source or not source.is_file():
            raise ValueError(f"Missing or unsafe asset: {path}")
        dest = DIST / path
        dest.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(source, dest)
    print(f"Staged {len(paths)} public files in dist/.")


if __name__ == "__main__":
    main()
