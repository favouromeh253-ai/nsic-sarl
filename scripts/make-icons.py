"""
Derive web icon assets from the client's OFFICIAL logo.

Source: public/brand/nsic-logo.webp - 1478x1536, supplied by the client as a
separate file (originally named NSIR). It is the only official artwork; the
mark embedded in DISPONIBILITE.pdf is NOT the logo and must not be used here.

The logo is a full lockup on a black ground: emblem (globe + gold arcs) on
top, the NSIC SARL wordmark, then the approved English slogan. At favicon
sizes the text is illegible, so the icon crops to the EMBLEM ALONE.

Treatment is mechanical: crop, pad to square, resample. No recolouring, no
redrawing. The black ground is kept (not keyed out) because it is part of the
official artwork: gold-on-black reads on both light and dark browser chrome.

Usage: python scripts/make-icons.py [source] [out_dir]
"""

from __future__ import annotations

import sys
from pathlib import Path

from PIL import Image

SOURCE = "public/brand/nsic-logo.webp"
OUT_DIR = "docs/brand/icons"

# Emblem bounds inside the 1478x1536 source, measured by row/column coverage
# (scripts/mark-bounds.py). x0, y0, x1, y1 - exclusive right/bottom.
EMBLEM_BOX = (186, 14, 1282, 762)

ICON_SIZES = (32, 48, 96, 192, 512)
APPLE_SIZE = 180
PAD_RATIO = 0.06  # breathing room around the emblem, fraction of longest edge


def square_padded(emblem: Image.Image, pad_ratio: float, ground: tuple[int, int, int]) -> Image.Image:
    """Centre the emblem on a square canvas filled with the logo black."""
    longest = max(emblem.width, emblem.height)
    side = round(longest * (1 + pad_ratio * 2))
    canvas = Image.new("RGB", (side, side), ground)
    canvas.paste(emblem, ((side - emblem.width) // 2, (side - emblem.height) // 2))
    return canvas


def main() -> int:
    source_path = Path(sys.argv[1] if len(sys.argv) > 1 else SOURCE)
    out_dir = Path(sys.argv[2] if len(sys.argv) > 2 else OUT_DIR)
    out_dir.mkdir(parents=True, exist_ok=True)

    source = Image.open(source_path).convert("RGB")
    if source.size != (1478, 1536):
        print(
            f"unexpected source size {source.size}: EMBLEM_BOX was measured for "
            "1478x1536 - remeasure with scripts/mark-bounds.py before proceeding",
            file=sys.stderr,
        )
        return 1

    ground = source.getpixel((2, 2))  # the logo's own black
    emblem = source.crop(EMBLEM_BOX)
    print(f"emblem crop {emblem.width}x{emblem.height} from {EMBLEM_BOX}, ground #{ground[0]:02x}{ground[1]:02x}{ground[2]:02x}")

    square = square_padded(emblem, PAD_RATIO, ground)
    print(f"square canvas {square.width}x{square.height}")

    for edge in ICON_SIZES:
        path = out_dir / f"icon-{edge}.png"
        square.resize((edge, edge), Image.LANCZOS).save(path, "PNG", optimize=True)
        print(f"{path}  {edge}x{edge}")

    apple = out_dir / f"apple-icon-{APPLE_SIZE}.png"
    square.resize((APPLE_SIZE, APPLE_SIZE), Image.LANCZOS).save(apple, "PNG", optimize=True)
    print(f"{apple}  {APPLE_SIZE}x{APPLE_SIZE}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
