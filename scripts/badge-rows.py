"""
Locate the artwork band inside the logo badge.

The supplied logo is a full lockup: mark in the middle, wordmark above and
motto/name below. At favicon sizes the text is illegible, so the icon must be
cropped to the mark alone. This script reports per-row ink density so the crop
band can be chosen from measurements rather than guesswork.

Usage: python scripts/badge-rows.py <logo.jpg>
"""

from __future__ import annotations

import colorsys
import sys

from PIL import Image


def main() -> int:
    if len(sys.argv) != 2:
        print("usage: python scripts/badge-rows.py <logo.jpg>", file=sys.stderr)
        return 2

    image = Image.open(sys.argv[1]).convert("RGB")
    width, height = image.size
    pixels = image.load()

    print(f"{width}x{height}")
    for y in range(height):
        saturated = 0
        for x in range(width):
            r, g, b = pixels[x, y]
            hue, sat, val = colorsys.rgb_to_hsv(r / 255, g / 255, b / 255)
            if sat > 0.45 and val > 0.35:
                saturated += 1
        bar = "#" * min(60, saturated // 2)
        print(f"y={y:3d} {saturated:3d} {bar}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
