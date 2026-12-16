"""
WCAG contrast audit for the NSIC token palette.

Every colour pair shipped in src/app/globals.css must be justified by a measured
ratio, so a failing pair is never re-introduced. Brand hues are sampled from the
client's official logo (see docs/brand/README.md); the ramps are tonal
extensions of those hues and the neutrals are UI colours.

Usage: python scripts/contrast.py
"""

from __future__ import annotations

# --- Primitive palette, mirroring src/app/globals.css -----------------------
GREEN_950 = "#05170d"
GREEN_900 = "#0b2e22"
GREEN_800 = "#12452f"
GREEN_700 = "#0a6b3a"
GREEN_600 = "#0d8348"
GREEN_500 = "#109e56"  # logo exact

BLUE_800 = "#04446e"
BLUE_700 = "#065c96"
BLUE_600 = "#0873bb"  # logo exact
BLUE_200 = "#cfe3f4"

MAGENTA_800 = "#7d0a49"
MAGENTA_700 = "#a80c62"
MAGENTA_600 = "#db1181"  # logo exact
MAGENTA_200 = "#f9d3e7"

CREAM_50 = "#fbfaf7"
CREAM_100 = "#f7f5f0"
CREAM_200 = "#edeae3"
STONE_400 = "#8d918a"
INK_600 = "#4a5a54"
INK_900 = "#131614"

WHITE = "#ffffff"

LIGHT_SURFACES = {"cream-100": CREAM_100, "cream-50": CREAM_50, "white": WHITE}
DARK_SURFACES = {"green-900": GREEN_900, "green-950": GREEN_950}

# Text/icon colours and the surfaces they are allowed on.
TEXT_ON_LIGHT = {
    "ink-900 (body)": INK_900,
    "ink-600 (muted)": INK_600,
    "green-900 (headings)": GREEN_900,
    "green-700 (green text)": GREEN_700,
    "green-600 (large only)": GREEN_600,
    "green-500 (logo, decor)": GREEN_500,
    "blue-700 (blue text)": BLUE_700,
    "blue-600 (logo blue)": BLUE_600,
    "magenta-700 (accent)": MAGENTA_700,
    "magenta-600 (logo pink)": MAGENTA_600,
    "stone-400 (hairline ref)": STONE_400,
}

TEXT_ON_DARK = {
    "cream-100": CREAM_100,
    "cream-50": CREAM_50,
    "white": WHITE,
    "green-600": GREEN_600,
    "magenta-600": MAGENTA_600,
    "blue-600": BLUE_600,
}

# The focus ring must be perceivable against both light and dark surfaces.
FOCUS_CANDIDATES = {
    "blue-600": BLUE_600,
    "blue-700": BLUE_700,
    "magenta-600": MAGENTA_600,
    "green-500": GREEN_500,
    "green-600": GREEN_600,
}

AA_NORMAL = 4.5
AA_LARGE = 3.0
UI_COMPONENT = 3.0  # WCAG 1.4.11 for non-text contrast


def _linear(channel: int) -> float:
    c = channel / 255
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def luminance(hex_colour: str) -> float:
    h = hex_colour.lstrip("#")
    r, g, b = (int(h[i : i + 2], 16) for i in (0, 2, 4))
    return 0.2126 * _linear(r) + 0.7152 * _linear(g) + 0.0722 * _linear(b)


def ratio(fg: str, bg: str) -> float:
    a, b = luminance(fg), luminance(bg)
    hi, lo = max(a, b), min(a, b)
    return (hi + 0.05) / (lo + 0.05)


def verdict(value: float) -> str:
    if value >= AA_NORMAL:
        return "AA normal + large"
    if value >= AA_LARGE:
        return "AA large only"
    return "FAILS AA"


def main() -> None:
    print("=" * 78)
    print("TEXT / ICONS ON LIGHT SURFACES")
    print("=" * 78)
    for surface, bg in LIGHT_SURFACES.items():
        print(f"\n-- on {surface} ({bg}) --")
        for name, colour in TEXT_ON_LIGHT.items():
            value = ratio(colour, bg)
            print(f"  {name:<26} {colour}  {value:5.2f}:1  {verdict(value)}")

    print()
    print("=" * 78)
    print("LIGHT TEXT ON DARK SURFACES")
    print("=" * 78)
    for surface, bg in DARK_SURFACES.items():
        print(f"\n-- on {surface} ({bg}) --")
        for name, colour in TEXT_ON_DARK.items():
            value = ratio(colour, bg)
            print(f"  {name:<26} {colour}  {value:5.2f}:1  {verdict(value)}")

    print()
    print("=" * 78)
    print("FOCUS RING VISIBILITY (needs >= 3:1, WCAG 1.4.11)")
    print("=" * 78)
    for name, colour in FOCUS_CANDIDATES.items():
        light = ratio(colour, CREAM_100)
        dark = ratio(colour, GREEN_900)
        ok = "OK" if min(light, dark) >= UI_COMPONENT else "FAILS on one surface"
        print(
            f"  {name:<14} {colour}  cream-100 {light:5.2f}:1  "
            f"green-900 {dark:5.2f}:1  {ok}"
        )

    print()
    print("=" * 78)
    print("UI BORDERS ON LIGHT (needs >= 3:1 only when conveying state)")
    print("=" * 78)
    for name, colour in {"stone-400": STONE_400, "green-700": GREEN_700,
                         "blue-600": BLUE_600, "magenta-600": MAGENTA_600}.items():
        value = ratio(colour, CREAM_100)
        print(f"  {name:<14} {colour}  on cream-100  {value:5.2f}:1")


if __name__ == "__main__":
    main()
