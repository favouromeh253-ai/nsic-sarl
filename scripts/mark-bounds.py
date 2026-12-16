"""Report the horizontal extent of the mark band, so the icon crop is exact."""

from __future__ import annotations

import colorsys
import sys

from PIL import Image

TOP, BOTTOM = 44, 113


def main() -> int:
    if len(sys.argv) != 2:
        print("usage: python scripts/mark-bounds.py <logo.jpg>", file=sys.stderr)
        return 2

    image = Image.open(sys.argv[1]).convert("RGB")
    pixels = image.load()

    lefts, rights = [], []
    for y in range(TOP, BOTTOM):
        xs = []
        for x in range(image.width):
            r, g, b = pixels[x, y]
            hue, sat, val = colorsys.rgb_to_hsv(r / 255, g / 255, b / 255)
            if sat > 0.45 and val > 0.35:
                xs.append(x)
        if xs:
            lefts.append(min(xs))
            rights.append(max(xs))

    print(f"band y={TOP}..{BOTTOM}")
    print(f"x from {min(lefts)} to {max(rights)}")
    print(f"width {max(rights) - min(lefts) + 1}, height {BOTTOM - TOP}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
