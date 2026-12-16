"""
WCAG contrast audit for the NSIC token palette.

Every colour pair shipped in src/app/globals.css must be justified by a measured
ratio, so a failing pair is never re-introduced. Brand hues are sampled from the
client's OFFICIAL logo (public/brand/nsic-logo.webp; see docs/brand/README.md):
gold #fcb100 and green #2a8f06 on a black ground. The wider approved website
palette adds deep green, refined gold, white and professional neutrals.

Usage: python scripts/contrast.py
"""

from __future__ import annotations

# --- Primitive palette, mirroring src/app/globals.css -----------------------
GREEN_950 = "#0e1a0a"
GREEN_900 = "#15290e"
GREEN_800 = "#1d3d11"
GREEN_700 = "#21520f"
GREEN_600 = "#266b0d"
GREEN_500 = "#2a8f06"  # logo exact
GREEN_100 = "#d9ecc9"

GOLD_900 = "#573a02"
GOLD_800 = "#6b4803"
GOLD_700 = "#855a05"
GOLD_600 = "#bd8006"
GOLD_500 = "#fcb100"  # logo exact
GOLD_400 = "#f2be44"
GOLD_300 = "#f7d177"
GOLD_200 = "#fae0a5"
GOLD_100 = "#fcefcf"

CREAM_50 = "#fbfaf7"
CREAM_100 = "#f7f5f0"
CREAM_200 = "#eae7de"
STONE_400 = "#8b8a84"
INK_600 = "#4c514b"
INK_900 = "#141613"

FOCUS = "#2f9a08"

WHITE = "#ffffff"

LIGHT_SURFACES = {
    "cream-100": CREAM_100,
    "cream-50": CREAM_50,
    "white": WHITE,
    "gold-100": GOLD_100,
    "green-100": GREEN_100,
}
DARK_SURFACES = {"green-950": GREEN_950, "green-900": GREEN_900, "green-800": GREEN_800}

# Text/icon colours and the surfaces they are allowed on.
TEXT_ON_LIGHT = {
    "ink-900 (body)": INK_900,
    "ink-600 (muted)": INK_600,
    "green-700 (green text)": GREEN_700,
    "green-600 (large only)": GREEN_600,
    "green-500 (logo, decor)": GREEN_500,
    "gold-700 (gold text)": GOLD_700,
    "gold-800 (deep gold)": GOLD_800,
    "gold-600 (large only)": GOLD_600,
    "gold-500 (logo, decor)": GOLD_500,
    "stone-400 (hairline ref)": STONE_400,
}

TEXT_ON_DARK = {
    "cream-50 (primary)": CREAM_50,
    "cream-100": CREAM_100,
    "white": WHITE,
    "#cfccc2 (muted)": "#cfccc2",
    "gold-300 (accent)": GOLD_300,
    "gold-400 (accent)": GOLD_400,
    "gold-500 (logo fills)": GOLD_500,
    "gold-600 (large only)": GOLD_600,
    "green-500 (logo)": GREEN_500,
}

# The focus ring must be perceivable against every surface it can appear on.
FOCUS_CANDIDATES = {
    "focus (chosen)": FOCUS,
    "gold-500": GOLD_500,
    "gold-400": GOLD_400,
    "gold-700": GOLD_700,
    "green-500": GREEN_500,
    "green-600": GREEN_600,
}

# Dark text placed ON a gold fill (buttons, badges).
TEXT_ON_GOLD = {
    "ink-900": INK_900,
    "green-950": GREEN_950,
    "cream-50": CREAM_50,
}
GOLD_FILLS = {"gold-500": GOLD_500, "gold-600": GOLD_600}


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
    print("FOCUS RING VISIBILITY (needs >= 3:1 on every surface it appears on)")
    print("=" * 78)
    for name, colour in FOCUS_CANDIDATES.items():
        light = ratio(colour, CREAM_100)
        dark = ratio(colour, GREEN_900)
        deepest = ratio(colour, GREEN_800)
        worst = min(light, dark, deepest)
        ok = "OK" if worst >= UI_COMPONENT else "FAILS on a surface"
        print(
            f"  {name:<16} {colour}  cream {light:5.2f}  g900 {dark:5.2f}  "
            f"g800 {deepest:5.2f}  {ok}"
        )

    print()
    print("=" * 78)
    print("TEXT ON GOLD FILLS (a gold button needs dark text)")
    print("=" * 78)
    for fill_name, fill in GOLD_FILLS.items():
        for name, colour in TEXT_ON_GOLD.items():
            value = ratio(colour, fill)
            print(f"  {name:<10} on {fill_name:<9} {fill}  {value:5.2f}:1  {verdict(value)}")

    print()
    print("=" * 78)
    print("UI BORDERS ON LIGHT (needs >= 3:1 only when conveying state)")
    print("=" * 78)
    for name, colour in {"stone-400": STONE_400, "gold-600": GOLD_600,
                         "gold-700": GOLD_700, "green-700": GREEN_700}.items():
        value = ratio(colour, CREAM_100)
        print(f"  {name:<14} {colour}  on cream-100  {value:5.2f}:1")



if __name__ == "__main__":
    main()
