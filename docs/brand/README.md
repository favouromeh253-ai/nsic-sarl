# NSIC SARL — Brand Assets

**Status:** official logo located and verified. It was supplied separately by the
client (original filename `NSIR`), not extracted from the PDF.

## 1. Source

| Asset                            | What it is                                    | Size          | Provenance                    |
| -------------------------------- | --------------------------------------------- | ------------- | ----------------------------- |
| `public/brand/nsic-logo.webp`    | **Official NSIC logo**, full lockup           | 1478 × 1536 px | Client-supplied `NSIR` file    |
| `docs/brand/extracted/*.jpg`     | Artwork embedded in `DISPONIBILITE.pdf`        | 176 × 163 px   | PDF, **not the logo**          |

The file was copied byte-for-byte (SHA-256 `3703aae6…8f4f`). It is never
recoloured, redrawn, cropped or regenerated. The only permitted transformation
is mechanical cropping/scaling to produce icons, and the full lockup is used
unaltered wherever the logo appears on a page.

### Not the logo

The artwork embedded in the header of the client's `DISPONIBILITE.pdf` is **not**
the official company logo. It is kept only under `docs/brand/extracted/` as
reference for where it came from; it is not used anywhere in the site or the
icon set.

## 2. The official logo

A gold-on-black lockup:

1. an **emblem** at the top — a gold globe with green ribbon arcs sweeping around
   it, gold stars and light flares;
2. the wordmark **`NSIC SARL`** in gold serif capitals;
3. the approved English slogan beneath it in white italics:
   _Building Bridges, Growing Opportunities._

**Note on the motto.** The client brief states that the French motto
_Qualité et Persévérance impliquent Satisfaction._ appears in the official logo.
In the supplied `NSIR` file the visible text is the **English slogan** only; the
motto does not appear in this particular artwork. The motto is still treated as
approved company wording (it is printed in the client's catalogue) and is stored
as `site.motto`, but the site never claims it is printed in the logo image. Worth
confirming with the client whether a second lockup carries it.

## 3. Sampled brand colours

Measured from `public/brand/nsic-logo.webp` with `scripts/brand-colors.py`:

| Role                    | Hex       | Notes                                        |
| ----------------------- | --------- | -------------------------------------------- |
| Gold (dominant)         | `#fcb100` | metallic gold — logo exact                   |
| Green (ribbon arcs)     | `#2a8f06` | logo exact                                   |
| Ground                  | `#000000` | the logo sits on black                       |
| Lettering (slogan)      | `#f2f2f2` | white italics                               |

The **approved website palette is wider than the logo**: deep green, refined
gold, white and professional neutrals. Gold is an approved supporting website
colour; it does not need to appear in the logo to belong in the design system.
See `docs/design-direction.md` §3 and the tokens in `src/app/globals.css`.

## 4. Generated icons

`scripts/make-icons.py` crops the logo to the **emblem only** (measured bounds
`x 186–1282, y 14–762`) because the wordmark and slogan are illegible at favicon
sizes, pads to a square on the logo's own black ground, and resamples:

```
docs/brand/icons/icon-{32,48,96,192,512}.png
docs/brand/icons/apple-icon-180.png
```

`src/app/icon.png` and `src/app/apple-icon.png` are copies of the 512 px and
180 px versions, which Next.js serves automatically. The black ground is kept
(not keyed out) because it is part of the official artwork.

### Known limitation

The official file is a WebP raster, not a vector. It is crisp at the sizes the
site uses, but a true vector original would still be worth requesting for
print and large-format use.

## 5. Outstanding requests to the client

1. **Vector original** — SVG, AI, EPS or a PDF exported from the original
   artwork, if one exists.
2. **Exact brand hex values** from the designer, to confirm or replace the
   sampled values above.
3. **Clear-space and minimum-size rules**, if the brand has them.
4. **Social page URLs** (the catalogue names the pages but prints no links).
5. **Address confirmation** — the PDF header prints `B.P. 32093 Yaoundé`, the
   PDF footer prints `Douala / Cameroun`, the brief says Douala-Yassa, and the
   RCCM is registered under the `YAE` (Yaoundé) prefix. See §6.

## 6. Address discrepancy (unresolved)

The site publishes **Douala–Yassa, Cameroon** (confirmed in the brief) and does
**not** render `B.P. 32093 Yaoundé` until the client confirms which address is
current. Both supplied values are preserved in `src/lib/site.ts` with the
inconsistency flagged in code.
