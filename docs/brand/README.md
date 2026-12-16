# NSIC SARL — Brand Assets

**Status:** official logo recovered from the client's PDF · **Vector original: still outstanding**

## 1. Source

The only brand asset supplied so far is `DISPONIBILITE.pdf` (the client's French
product catalogue, 5 pages, produced in Microsoft Word). The logo was embedded in
that PDF as a JPEG, not as a vector, and was recovered with
`scripts/pdf-extract-jpeg.py`:

| File                           | What it is                                  | Size        |
| ------------------------------ | ------------------------------------------- | ----------- |
| `extracted/image-02.jpg`       | **The official logo**, full circular lockup  | 176 × 163 px |
| `extracted/image-01.jpg`       | Tri-band brand strip (magenta/cyan/green)    | 791 × 29 px  |

## 2. The logo

A circular badge with four elements:

1. a green dot at the top,
2. a magenta ribbon sweeping left and right (reads as a stylised figure/plant),
3. a blue leaf shape on the left and a green leaf/banner on the right,
4. the wordmark `NSIC SARL` above, and
   `NDJONYKO AND SON INDUSTRIAL COMPANY SARL` + the motto below.

**The motto printed inside the logo is:** *Qualité et Persévérance impliquent
Satisfaction.* This is stored as `site.motto`.

## 3. Measured brand colours

Sampled from the logo and the strip with `scripts/brand-colors.py`:

| Role     | Hex       | Notes                                            |
| -------- | --------- | ------------------------------------------------ |
| Green    | `#109e56` | leaves / banner / dot                            |
| Blue     | `#0873bb` | left leaf                                        |
| Magenta  | `#db1181` | ribbon                                           |
| Cyan     | `#20aeec` | strip only — not used in UI tokens               |

**There is no gold, no black and no brown in the official brand.** An earlier
draft of the design direction used a "green + gold" palette; that gold was
invented and has been removed. See `docs/design-direction.md` §3.

## 4. Generated icons

`scripts/make-icons.py` crops the logo to the **mark only** (measured bounds
`x 54–132, y 44–112`) because the three lines of text are illegible at favicon
sizes, then keys the white page to transparency and emits every size:

```
docs/brand/icons/icon-{32,48,96,192,512}.png
docs/brand/icons/apple-icon-180.png
```

`src/app/icon.png` and `src/app/apple-icon.png` are copies of the 512 px and
180 px versions, which Next.js serves automatically.

### Known limitation

The mark is only **79 × 69 px** in the source, so the 512 px icon is an upscale.
It is clean at 32–192 px but will never be crisp at very large sizes, and it
carries faint JPEG artefacts. **This is a stopgap.**

## 5. Outstanding request to the client

1. **Vector logo** — SVG, AI, EPS or a PDF exported from the original artwork.
   This is the single most valuable brand asset still missing.
2. **Exact brand hex values** from the designer, to confirm or replace the
   sampled values above.
3. **Clear-space and minimum-size rules**, if the brand has them.
4. Confirmation of which social URLs are official (the catalogue names
   `NDJONYKO AND SON INDUSTRIAL COMPANY SARL` on Facebook and `Nsic SARL` on
   LinkedIn, but prints no URLs).

Until (1) arrives, do not use the logo above ~200 px wide on a page.
