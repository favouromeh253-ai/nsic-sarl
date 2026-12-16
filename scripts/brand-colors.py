"""
Report the dominant brand colours in an image, grouped into hue families.

Used to derive exact hex values from the client's logo so the design tokens can
be anchored to the real brand rather than an invented palette.

Usage: python scripts/brand-colors.py <image>
"""

from __future__ import annotations

import colorsys
import sys
from collections import Counter

from PIL import Image

FAMILIES = {
    "magenta/pink": lambda h: 290 <= h < 345,
    "red": lambda h: h < 15 or h >= 345,
    "orange/gold": lambda h: 15 <= h < 50,
    "yellow": lambda h: 50 <= h < 70,
    "green": lambda h: 70 <= h < 165,
    "cyan/teal": lambda h: 165 <= h < 200,
    "blue": lambda h: 200 <= h < 260,
    "violet": lambda h: 260 <= h < 290,
}


def main() -> int:
    if len(sys.argv) != 2:
        print("usage: python scripts/brand-colors.py <image>", file=sys.stderr)
        return 2

    image = Image.open(sys.argv[1]).convert("RGB")
    buckets: dict[str, Counter[tuple[int, int, int]]] = {name: Counter() for name in FAMILIES}
    totals: Counter[str] = Counter()

    for pixel in image.getdata():
        r, g, b = pixel
        hue, sat, val = colorsys.rgb_to_hsv(r / 255, g / 255, b / 255)
        if sat < 0.45 or val < 0.35:
            continue  # skip near-white / near-black / grey
        degrees = hue * 360
        for name, match in FAMILIES.items():
            if match(degrees):
                buckets[name][pixel] += 1
                totals[name] += 1
                break

    print(f"{image.width}x{image.height}, {image.width * image.height} px")
    for name, total in totals.most_common():
        if not total:
            continue
        top = buckets[name].most_common(3)
        swatches = "  ".join(f"#{r:02x}{g:02x}{b:02x} ({n})" for (r, g, b), n in top)
        share = 100 * total / (image.width * image.height)
        print(f"{name:<14} {total:>6} px  {share:5.1f}%  {swatches}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
