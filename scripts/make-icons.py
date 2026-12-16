"""
Derive web icon assets from the client's logo.

The supplied logo is a low-resolution JPEG badge, not a vector. It is a full
lockup: wordmark on top, mark in the middle, legal name + motto underneath. At
favicon sizes the text is illegible, so the icon is cropped to the mark alone
(measured bounds: x 54..132, y 44..112 in the 176x163 source).

The artwork is only cropped, resampled and de-matted; it is never redrawn, so
the mark stays the client's own.

NOTE: these are raster stopgaps derived from a 79x69 px source. Request a vector
(SVG/AI/PDF) original from the client before launch; see docs/brand/README.md.

Usage: python scripts/make-icons.py <logo.jpg> <out_dir>
"""

from __future__ import annotations

import colorsys
import sys
from pathlib import Path

from PIL import Image

# Mark bounds inside the supplied 176x163 badge, found by scripts/mark-bounds.py.
MARK_BOX = (54, 44, 133, 113)

ICON_SIZES = (32, 48, 96, 192, 512)
APPLE_SIZE = 180

# Near-neutral pixels are the page/background showing through the badge. The
# mark is fully saturated, so saturation is a reliable key (see to_transparent).
SAT_CUTOFF = 0.18  # below this, treat as grey background
VAL_CUTOFF = 0.85  # above this value, only mostly-white pixels are background
SAT_PALE = 0.30
# Padding around the mark, as a fraction of the mark's longest edge.
PAD_RATIO = 0.10


def to_transparent(image: Image.Image) -> Image.Image:
    """
    Knock out the page background so the icon reads on light and dark chrome.

    A white-only cutoff is not enough: JPEG compression leaves light grey pixels
    along the artwork edge that survive a binary test and then show up as a
    dotted frame at 32px. The mark itself is made entirely of saturated colour
    (magenta, blue, green), so transparency is keyed on saturation and lightness
    instead, which removes the neutral fringe but keeps every real edge.
    """
    rgba = image.convert("RGBA")
    pixels = rgba.load()
    for y in range(rgba.height):
        for x in range(rgba.width):
            r, g, b, _ = pixels[x, y]
            _hue, sat, val = colorsys.rgb_to_hsv(r / 255, g / 255, b / 255)
            neutral = sat < SAT_CUTOFF
            pale = val > VAL_CUTOFF and sat < SAT_PALE
            if neutral or pale:
                pixels[x, y] = (255, 255, 255, 0)
            else:
                pixels[x, y] = (r, g, b, 255)
    return rgba


def square_with_padding(image: Image.Image) -> Image.Image:
    """Pad to a square canvas so the mark is never stretched."""
    longest = max(image.width, image.height)
    pad = round(longest * PAD_RATIO)
    side = longest + pad * 2
    canvas = Image.new("RGBA", (side, side), (255, 255, 255, 0))
    canvas.paste(
        image,
        ((side - image.width) // 2, (side - image.height) // 2),
        image,
    )
    return canvas


def resize_rgba(image: Image.Image, edge: int) -> Image.Image:
    """
    Resize an RGBA image without letting transparent pixels bleed into the
    artwork.

    PIL resizes channels independently, so fully transparent white pixels get
    averaged into the RGB of neighbouring opaque pixels and produce a light
    fringe (visible as a dotted frame at 32px). Premultiplying the colour by
    alpha before resampling, then dividing it back out, keeps the edges clean.
    """
    premultiplied = image.convert("RGBa")  # lowercase 'a' = premultiplied
    resized = premultiplied.resize((edge, edge), Image.LANCZOS)
    return resized.convert("RGBA")


def main() -> int:
    if len(sys.argv) != 3:
        print("usage: python scripts/make-icons.py <logo.jpg> <out_dir>", file=sys.stderr)
        return 2

    out_dir = Path(sys.argv[2])
    out_dir.mkdir(parents=True, exist_ok=True)

    source = Image.open(sys.argv[1]).convert("RGB")
    mark = source.crop(MARK_BOX)
    print(f"mark crop {mark.width}x{mark.height} from {MARK_BOX}")

    icon = square_with_padding(to_transparent(mark))
    print(f"padded canvas {icon.width}x{icon.height}")

    for edge in ICON_SIZES:
        path = out_dir / f"icon-{edge}.png"
        resize_rgba(icon, edge).save(path, "PNG", optimize=True)
        print(f"{path}  {edge}x{edge}")

    apple_path = out_dir / f"apple-icon-{APPLE_SIZE}.png"
    resize_rgba(icon, APPLE_SIZE).save(apple_path, "PNG", optimize=True)
    print(f"{apple_path}  {APPLE_SIZE}x{APPLE_SIZE}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
