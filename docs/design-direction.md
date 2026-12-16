# NSIC SARL — Design Direction

**Status:** established in Milestone 1 · **Applies to:** every screen and component

This document records the visual direction agreed for nsicsarl.com so that every later
milestone builds one coherent system instead of a set of unrelated pages.

---

## 1. The idea: "Refined industrial"

NSIC supplies raw materials and industrial inputs; its customers are procurement
managers, plant engineers and importers who judge a supplier by how carefully it
presents itself. The site therefore reads as a **serious trading house**, not a
start-up landing page.

| We lean into                                             | We deliberately avoid                            |
| --------------------------------------------------------- | ------------------------------------------------ |
| Near-square corners, precise 1px rules, hairlines          | Rounded pill cards, floating "blobs"             |
| Deep green as a full-bleed surface, generous white space   | Gradients as decoration, decorative purple       |
| The logo's magenta ribbon as a rare, deliberate accent     | Magenta or blue on large areas, or as body text  |
| Archivo (tight, engineered display) + Source Sans 3 (calm) | Inter, Roboto, Arial, default system stacks      |
| Documentary industrial photography, edge to edge           | Glossy renders, glassmorphism                    |
| Type that scales with intent: display → heading → lead    | Eleven sizes with no hierarchy                   |

**The one thing to remember:** the magenta ribbon. The client's logo is a
magenta/blue/green triad, so the site takes **green as its institutional anchor**
and uses the logo's **magenta** sparingly as a precise rule or marker (eyebrow
label, section divider, active nav underline). This keeps the site recognisably
NSIC without turning the page into a colour clash. Used with restraint.

> **Correction, recorded deliberately.** An earlier draft of this document
> specified a **green + gold** palette and called the accent "the gold seal".
> The official logo contains **no gold at all** — it is magenta, blue and green.
> The gold was invented and has been removed from both this document and the
> tokens. Do not reintroduce it.

## 2. Traceability to the installed skills

- **`frontend-design`** — demanded an explicit aesthetic point of view, characterful
  typography (not generic system fonts), a dominant colour with sharp accents, and
  restraint where the vision is "refined". That produced: one green anchor, magenta
  only as accent, near-square geometry, and a two-font pairing.
- **`3d-web-experience`** — use 3D only when depth helps the task, set performance
  budgets, keep controls in the DOM. Result: **no 3D on launch.** A single product-level
  3D showcase may be evaluated later, with static fallbacks and a reduced-motion path.
- **`accessible-animation`** — motion is tiered, not killed. Tier 1 (parallax, large
  slides, auto-carousels) removed under `prefers-reduced-motion`; Tier 2 fades;
  Tier 3 (opacity, colour, focus rings, spinners) always stays.
- **`60fps-animation`** — only `transform` and `opacity` animate; hover shadows are
  pseudo-element opacity, never animated `box-shadow`.
- **`micro-interaction`** — 100–250 ms feedback, ease-out on enter, ease-in on exit,
  `scale: 0.96` press feedback, one continuous loading → success → error transition.
- **`gsap-web`** — one timeline per scene, `gsap.context()` cleanup. No smooth-scroll
  library (Lenis): weight and vestibular risk for no user benefit on a catalogue site.

### `UI UX Pro Max` — present, but not yet registered

| Source                          | Status                                                             |
| ------------------------------- | ------------------------------------------------------------------ |
| `ui-ux-pro-max-cli` npm package | **Installed** (global, v2.15.0) with all six bundled sub-skills     |
| `C:\Users\PC\.agents\skills`    | **Not registered** — so skills tooling does not list it            |

Sub-skills bundled in the package's `assets/skills/`: `banner-design`, `brand`,
`design`, `design-system`, `slides`, `ui-styling`.

Applied from them in this milestone:

- **`design-system`** — mandated a three-layer token architecture
  (primitive → semantic → component). `globals.css` now carries a semantic
  layer (`--color-surface`, `--color-content`, `--color-action`, …); components
  reference the semantic layer, never raw palette values.
- **`design`** — logo/CIP/slides/banner/icon guidance is available but **not
  used on the live brand**: the official NSIC logo is fixed and is never
  regenerated. Only icon-system advice is relevant later.

**Action:** register the six sub-skills under `.agents/skills` (or reference
them directly) before Milestone 2 layout work; no new purchase or install is
needed.

## 3. Colour

Tokens live in `src/app/globals.css` (`@theme`). The brand hues are **sampled from
the official logo**, not chosen by preference (see `docs/brand/README.md`). Every
pair below was measured with the WCAG 2.1 formula by `scripts/contrast.py`; run
that script after changing any value so a failing pair is not re-introduced.

### 3.1 Brand hues (from the logo)

| Hue     | Logo hex  | Role on the site                                  |
| ------- | --------- | ------------------------------------------------- |
| Green   | `#109e56` | Institutional anchor, rules, primary marks        |
| Blue    | `#0873bb` | Links and information                             |
| Magenta | `#db1181` | The ribbon accent — rules, eyebrow, active nav    |

### 3.2 Text and surface tokens, with measured contrast

| Role                            | Token             | Value     | On `cream-100` `#f7f5f0` |
| ------------------------------- | ----------------- | --------- | ------------------------ |
| Page background                 | `cream-100`       | `#f7f5f0` | —                        |
| Body text                       | `ink-900`         | `#131614` | **16.72 : 1** ✔          |
| Secondary text                  | `ink-600`         | `#4a5a54` | **6.69 : 1** ✔           |
| Headings / dark anchor surface  | `green-900`       | `#0b2e22` | **13.50 : 1** ✔          |
| Green text + primary action     | `green-700`       | `#0a6b3a` | **6.07 : 1** ✔           |
| Link text                       | `blue-700`        | `#065c96` | **6.47 : 1** ✔           |
| Magenta text / accent           | `magenta-700`     | `#a80c62` | **6.66 : 1** ✔           |
| Hairlines only                  | `stone-400`       | `#8d918a` | 2.94 : 1 ✘ (never text)  |

### 3.3 Hard rules

- **Exact logo hues are not text colours.** `green-500` (`#109e56`, 3.19 : 1),
  `magenta-600` (`#db1181`, 4.37 : 1) and `stone-400` fail AA for normal text on
  `cream-100`. Use them for marks, rules, borders and large surfaces only.
  `blue-600` (`#0873bb`, 4.61 : 1) is the one logo hue that is safe for body text.
- **Light text on the dark anchor** (`green-900`): cream/white passes at
  13.50 : 1. The bright brand hues do **not** — `blue-600` measures 2.93 : 1 and
  must never be used as text there.
- **Focus ring** is `green-600` (`#0d8348`): 4.42 : 1 on `cream-100` and
  3.05 : 1 on `green-900`, so one ring colour stays visible on both surfaces
  (WCAG 1.4.11 needs 3 : 1). This is why it is not the logo green.


## 4. Typography

- **Display:** Archivo (self-hosted via `next/font/google`, weights 500–700). Tight
  letter-spacing at large sizes; short, confident headings.
- **Body:** Source Sans 3 (self-hosted, weights 400–600). Highly legible at 17–18 px.
- Roles are fixed as tokens: `text-display-1`, `text-display-2`, `text-heading-3`,
  `text-lead`, `text-eyebrow`. Components do not invent a size.
- `text-wrap: balance` on headings and `pretty` on paragraphs (in the base layer).

## 5. Space, grid and shape

- Section rhythm is one token: `--spacing-section`, fluid 4.5 → 8.5 rem.
- Content column: max 1200 px with a 24 px gutter; long-form prose capped at ~68ch.
- **Radius:** near-square (`rounded-panel` = 2px). Shape language is precise, engineered.
- Borders do the work shadows usually would: 1px `cream-200` on light, `green-800` on
  dark. Shadows appear only on elevated overlays (menus, dialogs).

## 6. Motion rules

| Interaction              | Behaviour                                                             |
| ------------------------ | --------------------------------------------------------------------- |
| Link / nav hover         | Magenta underline grows from left, `transform: scaleX(1)` — 220 ms   |
| Button press             | `scale(0.96)` on tap, spring 400/30                                   |
| Card / tile hover        | Border colour + arrow translate 4px; never a layout jump             |
| Section reveal           | Opacity + 12 px translate, once, IntersectionObserver, ≤ 400 ms       |
| Form feedback            | One control, continuous loading → success → error                     |
| Page transition          | None on launch (avoids delay and motion sickness)                     |
| `prefers-reduced-motion` | Tier 1 removed, Tier 2 becomes a ≤200 ms fade, Tier 3 kept            |

Animation budget per viewport: at most one orchestrated entrance; no looping motion
except a loading spinner; no auto-playing carousels.

## 7. Imagery

- Real industrial photography only: raw materials, bagged or stockpiled goods, handling
  and transport. Never generic office or handshake stock.
- Treatment: documentary realism, cool-neutral grade, deep shadows. A subtle
  single-hue duotone is permitted on the hero only, and only in the brand green.
- Images are supplied by the client or licensed with a receipt; no watermarked assets.
- Every image requires meaningful `alt`; purely decorative images take `alt=""`.
- The official NSIC logo is used exactly as supplied — no recolouring, no redraw,
  clear space of at least ½ the mark's height on all sides. The full lockup is
  never re-lettered. Its provenance and the outstanding request for a vector
  original are recorded in `docs/brand/README.md`.

## 8. Accessibility baseline

- WCAG 2.2 AA is the acceptance bar.
- Visible `:focus-visible` ring on every interactive element, never removed.
- Colour never carries meaning alone (errors include text + icon).
- Touch targets ≥ 44 × 44 px on mobile.
- Full keyboard operation for navigation, menus, dialogs, tabs and forms.
- `lang` attribute per locale (`en` / `fr`), plus per-language `hreflang` alternates.
