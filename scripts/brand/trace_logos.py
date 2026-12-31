"""
Vectorize the elevenworld brand logo rasters into clean, multi-colour SVGs.

The original brand exports were PNG rasters (saved with an .svg extension).
This script separates each raster into flat colour layers, super-samples each
layer, traces it with `potrace`, and recomposes the layers into a true vector
SVG in the original pixel coordinate space.

Usage:
    sudo apt-get install -y potrace
    python3 scripts/brand/trace_logos.py <raster-dir> assets/brand

Outputs: elevenworld-{avatar,horizon,stride,wordmark}.svg
"""

from __future__ import annotations

import json
import re
import subprocess
import sys
import tempfile
from pathlib import Path

from PIL import Image, ImageFilter

UPSCALE = 8
# Large, already-crisp rasters need less super-sampling (keeps the wordmark SVG small)
UPSCALE_OVERRIDES = {"elevenworld-wordmark": 3}

BRAND = {
    "vermilion": (0xF4, 0x49, 0x26),
    "cream": (0xF7, 0xF5, 0xEE),
    "carbon": (0x17, 0x19, 0x18),
}

# file stem -> (background colour or None, foreground layers in paint order)
SOURCES = {
    "elevenworld-avatar": ("vermilion", ["cream"]),
    "elevenworld-horizon": ("carbon", ["vermilion", "cream"]),
    "elevenworld-stride": (None, ["vermilion"]),
    "elevenworld-wordmark": (None, ["carbon", "vermilion"]),
}


def _dist(a: tuple[int, int, int], b: tuple[int, int, int]) -> float:
    return sum((x - y) ** 2 for x, y in zip(a, b)) ** 0.5


def layer_mask(img: Image.Image, colour: str, palette: list[str]) -> Image.Image:
    """Soft coverage mask: pixel belongs to `colour` when it is the nearest palette entry."""
    target = BRAND[colour]
    others = [BRAND[c] for c in palette if c != colour]
    rgba = img.convert("RGBA")
    out = Image.new("L", rgba.size, 0)
    src, dst = rgba.load(), out.load()
    for y in range(rgba.height):
        for x in range(rgba.width):
            r, g, b, a = src[x, y]
            if a < 8:
                continue
            chroma = max(r, g, b) - min(r, g, b)
            # Neutral anti-aliasing greys (cream ⇄ carbon edges) are never vermilion
            if colour == "vermilion" and chroma < 60 and others:
                continue
            cands = [o for o in others if not (o == BRAND["vermilion"] and chroma < 60)]
            d_t = _dist((r, g, b), target)
            d_o = min((_dist((r, g, b), o) for o in cands), default=255.0)
            # Fractional coverage for anti-aliased edges between two colours
            cov = d_o / (d_t + d_o) if (d_t + d_o) else 1.0
            cov = max(0.0, min(1.0, (cov - 0.5) * 2 + 0.5))
            dst[x, y] = int(cov * a)
    return out


def _absolutize(d: str, height: int, upscale: int) -> str:
    """Rewrite a potrace path (relative cmds, flipped 0.1-unit space) into absolute image-pixel coordinates.

    potrace emits `<g transform="translate(0,H·up) scale(0.1,-0.1)">`; baking it in keeps the
    geometry upright so CSS transforms on individual paths behave intuitively.
    """
    tokens = re.findall(r"[MmLlCcZz]|-?\d+(?:\.\d+)?", d)

    def to_px(x: float, y: float) -> tuple[float, float]:
        return 0.1 * x / upscale, (height * upscale - 0.1 * y) / upscale

    def fmt(v: float) -> str:
        return f"{v:.1f}".rstrip("0").rstrip(".")

    out: list[str] = []
    cx = cy = sx = sy = 0.0
    cmd = ""
    i = 0
    while i < len(tokens):
        t = tokens[i]
        if t.isalpha():
            cmd = t
            i += 1
            if cmd in "Zz":
                out.append("Z")
                cx, cy = sx, sy
            continue
        if cmd in "Mm":
            x, y = float(tokens[i]), float(tokens[i + 1])
            i += 2
            if cmd == "m":
                x, y = cx + x, cy + y
            cx, cy, sx, sy = x, y, x, y
            px, py = to_px(x, y)
            out.append(f"M{fmt(px)} {fmt(py)}")
            cmd = "l" if cmd == "m" else "L"  # implicit lineto after moveto
        elif cmd in "Ll":
            x, y = float(tokens[i]), float(tokens[i + 1])
            i += 2
            if cmd == "l":
                x, y = cx + x, cy + y
            cx, cy = x, y
            px, py = to_px(x, y)
            out.append(f"L{fmt(px)} {fmt(py)}")
        elif cmd in "Cc":
            nums = [float(v) for v in tokens[i : i + 6]]
            i += 6
            if cmd == "c":
                nums = [n + (cx if k % 2 == 0 else cy) for k, n in enumerate(nums)]
            pts = [to_px(nums[k], nums[k + 1]) for k in (0, 2, 4)]
            cx, cy = nums[4], nums[5]
            out.append("C" + " ".join(f"{fmt(a)} {fmt(b)}" for a, b in pts))
        else:
            raise ValueError(f"unsupported path command {cmd!r}")
    return "".join(out)


def trace_paths(mask: Image.Image, upscale: int = UPSCALE) -> tuple[str, list[str]]:
    """Return ("", list of absolute path `d` strings ordered left → right)."""
    big = mask.resize((mask.width * upscale, mask.height * upscale), Image.BICUBIC)
    # Soften the pixel staircase so potrace fits a few long curves instead of hundreds of tiny ones
    big = big.filter(ImageFilter.GaussianBlur(radius=upscale * 0.6))
    bw = big.point(lambda v: 0 if v >= 128 else 255, mode="1")  # potrace traces black
    with tempfile.TemporaryDirectory() as td:
        pbm = Path(td) / "m.pbm"
        svg = Path(td) / "m.svg"
        bw.save(pbm)
        subprocess.run(
            ["potrace", str(pbm), "-s", "-o", str(svg), "--turdsize", "40", "--alphamax", "1.1", "--opttolerance", "1.0"],
            check=True,
        )
        text = svg.read_text()
    paths = [_absolutize(d, mask.height, upscale) for d in re.findall(r'<path d="([^"]+)"', text)]
    paths.sort(key=lambda d: float(re.match(r"M(-?[\d.]+)", d).group(1)))
    return "", paths


def trace(mask: Image.Image, fill: str, upscale: int = UPSCALE) -> str:
    transform, paths = trace_paths(mask, upscale)
    return f'<g fill="{fill}" transform="{transform}">' + "".join(f'<path d="{d}"/>' for d in paths) + "</g>"


def _hex(colour: str) -> str:
    return "#%02X%02X%02X" % BRAND[colour]


def main(src_dir: Path, out_dir: Path) -> None:
    out_dir.mkdir(parents=True, exist_ok=True)
    for stem, (bg, layers) in SOURCES.items():
        src = next(src_dir.glob(stem + ".*"))
        img = Image.open(src)
        w, h = img.size
        palette = ([bg] if bg else []) + layers
        masks = {c: layer_mask(img, c, palette) for c in layers}
        up = UPSCALE_OVERRIDES.get(stem, UPSCALE)

        view = (0, 0, w, h)
        if not bg:  # transparent artwork: crop tightly to the ink (1px breathing room)
            boxes = [m.point(lambda v: 255 if v >= 128 else 0).getbbox() for m in masks.values()]
            boxes = [b for b in boxes if b]
            x0, y0 = min(b[0] for b in boxes) - 1, min(b[1] for b in boxes) - 1
            x1, y1 = max(b[2] for b in boxes) + 1, max(b[3] for b in boxes) + 1
            view = (x0, y0, x1 - x0, y1 - y0)

        vb = " ".join(str(v) for v in view)
        parts = [
            f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" width="{view[2]}" height="{view[3]}" role="img" aria-label="elevenworld">'
        ]
        if bg:
            parts.append(f'<rect width="{w}" height="{h}" fill="{_hex(bg)}"/>')
        for colour in layers:
            parts.append(trace(masks[colour], _hex(colour), up))
        parts.append("</svg>")
        (out_dir / f"{stem}.svg").write_text("".join(parts).replace(' transform=""', "") + "\n")
        print("wrote", out_dir / f"{stem}.svg", "viewBox", vb)

        if stem == "elevenworld-stride":
            # Monochrome UI mark: currentColor, one <path class="ew-leg"> per stroke of the "11"
            transform, legs = trace_paths(masks["vermilion"])
            mark = (
                f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" role="img" aria-label="elevenworld">'
                f'<g fill="currentColor" transform="{transform}">'
                + "".join(f'<path class="ew-leg ew-leg-{i + 1}" d="{d}"/>' for i, d in enumerate(legs))
                + "</g></svg>\n"
            )
            (out_dir / "elevenworld-mark.svg").write_text(mark.replace(' transform=""', ""))
            print("wrote", out_dir / "elevenworld-mark.svg", "legs", len(legs))
            mark_info = {"viewBox": vb, "legs": legs}

        if stem == "elevenworld-wordmark":
            wm_transform, wm_ink = trace_paths(masks["carbon"], up)
            _, wm_accent = trace_paths(masks["vermilion"], up)
            wordmark_info = {"viewBox": vb, "transform": wm_transform, "ink": wm_ink, "accent": wm_accent}

    # Themeable sprite: ink follows currentColor, the two stride "l"s follow --ew-accent
    sprite = (
        '<svg xmlns="http://www.w3.org/2000/svg">'
        f'<symbol id="ew-mark" viewBox="{mark_info["viewBox"]}"><g fill="currentColor">'
        + "".join(f'<path d="{d}"/>' for d in mark_info["legs"])
        + "</g></symbol>"
        f'<symbol id="ew-wordmark" viewBox="{wordmark_info["viewBox"]}"><g>'
        '<g fill="currentColor">' + "".join(f'<path d="{d}"/>' for d in wordmark_info["ink"]) + "</g>"
        '<g fill="var(--ew-accent, #F44926)">' + "".join(f'<path d="{d}"/>' for d in wordmark_info["accent"]) + "</g>"
        "</g></symbol></svg>\n"
    )
    (out_dir / "sprite.svg").write_text(sprite.replace(' transform=""', ""))
    print("wrote", out_dir / "sprite.svg")

    js_path = Path(__file__).resolve().parent.parent / "brand-mark.js"
    js_path.write_text(
        "/* AUTO-GENERATED by scripts/brand/trace_logos.py — elevenworld stride mark geometry. Do not edit. */\n"
        f"window.ELEVEN_BRAND = {json.dumps({**mark_info, 'wordmarkViewBox': wordmark_info['viewBox']}, separators=(',', ':'))};\n"
    )
    print("wrote", js_path)


if __name__ == "__main__":
    main(Path(sys.argv[1]), Path(sys.argv[2]))
