"""
Check the generated icon for a grey fringe.

The logo source is a JPEG, so the crop edge can contain near-white pixels that
survive the white knockout and read as a faint frame at small sizes. This
reports how many opaque pixels are light-but-not-white, and where they sit.

Usage: python scripts/check-icon.py <icon.png>
"""

from __future__ import annotations

import sys
from collections import Counter

from PIL import Image


def main() -> int:
    if len(sys.argv) != 2:
        print("usage: python scripts/check-icon.py <icon.png>", file=sys.stderr)
        return 2

    image = Image.open(sys.argv[1]).convert("RGBA")
    pixels = image.load()
    width, height = image.size

    fringe = 0
    border_fringe = 0
    colours: Counter[tuple[int, int, int]] = Counter()

    for y in range(height):
        for x in range(width):
            r, g, b, a = pixels[x, y]
            if a == 0:
                continue
            sat = max(r, g, b) - min(r, g, b)
            if min(r, g, b) >= 200 and sat < 40:
                fringe += 1
                colours[(r, g, b)] += 1
                if x < 3 or y < 3 or x >= width - 3 or y >= height - 3:
                    border_fringe += 1

    print(f"{width}x{height}")
    print(f"light near-grey opaque pixels: {fringe}")
    print(f"  of which on the outer 3px border: {border_fringe}")
    for colour, n in colours.most_common(6):
        print(f"  #{colour[0]:02x}{colour[1]:02x}{colour[2]:02x} x{n}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
