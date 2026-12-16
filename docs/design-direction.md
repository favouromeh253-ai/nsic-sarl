# NSIC SARL — Design Direction

**Status:** established in Milestone 1, corrected in Milestone 2 · **Applies to:** every screen and component

This document records the visual direction agreed for nsicsarl.com so that every later
milestone builds one coherent system instead of a set of unrelated pages.

---

## 1. The idea: "Refined industrial"

NSIC supplies raw materials and industrial inputs; its customers are procurement
managers, plant engineers and importers who judge a supplier by how carefully it
presents itself. The site therefore reads as a **serious trading house**, not a
start-up landing page.

| We lean into                                               | We deliberately avoid                      |
| ---------------------------------------------------------- | ------------------------------------------ |
| Near-square corners, precise 1px rules, hairlines          | Rounded pill cards, floating "blobs"       |
| Deep green as a full-bleed surface, generous white space   | Gradients as decoration                    |
| Gold as a rare, deliberate accent (rules, marks, eyebrows) | Gold on large areas, or as body text       |
| Archivo (tight, engineered display) + Source Sans 3 (calm) | Inter, Roboto, Arial, default system stacks |
| Documentary industrial photography, edge to edge           | Glossy renders, glassmorphism              |
| Type that scales with intent: display → heading → lead     | Eleven sizes with no hierarchy             |

**The one thing to remember:** the gold hairline. The official logo is gold on
black with green ribbon arcs, so the site takes **deep green as its institutional
environment** and uses **gold as a precise, restrained signal** — a 1px rule, an
eyebrow label, an active nav underline, a section marker. It is never wallpaper.
Used this way the site is recognisably NSIC without turning into a casino.

## 2. Traceability to the installed skills

Skills whose instruction files were **actually read** for this project:

- **`frontend-design`** (`C:\Users\PC\.agents\skills\frontend-design\SKILL.md`) —
  demanded an explicit aesthetic point of view, characterful typography (not
  generic system fonts), a dominant colour with sharp accents, and restraint
  where the vision is "refined". That produced: one green environment, gold only
  as accent, near-square geometry, and a two-font pairing.
- **`3d-web-experience`** (`C:\Users\PC\.agents\skills\3d-web-experience\SKILL.md`)
  — use 3D only when depth helps the task, set performance budgets, keep controls
  in the DOM. Result: **no 3D.** The page's depth comes from photography,
  layering and type, not WebGL.
- **`accessible-animation`** (`SKILL.md`, `references/patterns.md`) — motion is
  tiered, not killed. Tier 1 (parallax, large slides, auto-carousels) removed
  under `prefers-reduced-motion`; Tier 2 fades; Tier 3 (opacity, colour, focus
  rings, spinners) always stays.
- **`60fps-animation`** (`SKILL.md`, `references/patterns-and-profiling.md`) —
  only `transform` and `opacity` animate; hover shadows are pseudo-element
  opacity, never animated `box-shadow`.
- **`micro-interaction`** (`SKILL.md`, `references/css-recipes.md`) — 100–250 ms
  feedback, ease-out on enter, ease-in on exit, `scale: 0.96` press feedback.

### `UI UX Pro Max` — installed, and its instructions were read

| Source                          | Verified status                                                          |
| ------------------------------- | ------------------------------------------------------------------------ |
| `ui-ux-pro-max-cli` npm package | **Installed** globally, v2.15.0 (confirmed via `npm ls -g`)              |
| Its instruction file            | `C:\Users\PC\anime-quiz-ai\.agents\skills\ui-ux-pro-max\SKILL.md` (read)  |
| Six bundled sub-skills          | `assets/skills/{banner-design,brand,design,design-system,slides,ui-styling}/SKILL.md` |
| `C:\Users\PC\.agents\skills`    | Contains the 13 animation/frontend skills, **not** `ui-ux-pro-max`        |

Applied from it in this project:

- **`design-system`** — three-layer token architecture
  (primitive → semantic → component). `globals.css` carries a semantic layer
  (`--color-surface`, `--color-content`, `--color-action`, …); components
  reference the semantic layer, never raw palette values.
- **`ui-styling`** — accessible form and navigation patterns (labels, error
  messaging, focus management) informed the contact and quotation forms.
- **`brand`** — asset-approval discipline: the logo is approved artwork and is
  never regenerated or restyled.

### The "frontend development skill" requirement

The original brief asked for a *separate* installed frontend-development skill in
addition to `frontend-design`. **No such skill is installed.** The searched
locations (`C:\Users\PC\.agents\skills`, `~/.claude/skills`, `~/.codex/skills`,
`~/.cursor/skills`, `~/.gemini/skills`) contain 13 skills, none of which is a
distinct frontend-development skill. `frontend-design` is a *design* skill and
does not satisfy that requirement on its own; this is recorded as an open gap
rather than papered over.

## 3. Colour

Tokens live in `src/app/globals.css` (`@theme`). The brand hues are **sampled from
the official logo** (see `docs/brand/README.md`); the wider palette adds the
approved gold, white and professional neutrals. Every pair below was measured with
the WCAG 2.1 formula by `scripts/contrast.py`; run that script after changing any
value so a failing pair is not re-introduced.

### 3.1 Brand hues

| Hue        | Logo hex  | Role on the site                                |
| ---------- | --------- | ----------------------------------------------- |
| Gold       | `#fcb100` | Approved accent — rules, marks, eyebrows, fills |
| Green      | `#2a8f06` | The logo's ribbon arcs; basis of the green ramp |
| Deep green | `#0e1a0a` | The institutional environment (hero, footer)    |

### 3.2 Text and surface tokens, with measured contrast

| Role                   | Token        | Value     | On `cream-100` `#f7f5f0` |
| ---------------------- | ------------ | --------- | ------------------------ |
| Page background        | `cream-100`  | `#f7f5f0` | —                        |
| Body text              | `ink-900`    | `#141613` | **16.70 : 1** ✔          |
| Secondary text         | `ink-600`    | `#4c514b` | **7.45 : 1** ✔           |
| Green text + action    | `green-700`  | `#21520f` | **8.46 : 1** ✔           |
| Gold text on light     | `gold-700`   | `#855a05` | **5.57 : 1** ✔           |
| Hairlines only         | `stone-400`  | `#8b8a84` | 3.18 : 1 (never body)    |
| Logo gold (decor only) | `gold-500`   | `#fcb100` | 1.69 : 1 ✘ (never text)  |
| Logo green (decor only)| `green-500`  | `#2a8f06` | 3.83 : 1 (large only)    |

### 3.3 On the dark environment `green-950` `#0e1a0a`

| Role             | Token      | Value     | Ratio            |
| ---------------- | ---------- | --------- | ---------------- |
| Primary text     | `cream-50` | `#fbfaf7` | **17.18 : 1** ✔  |
| Muted text       | —          | `#cfccc2` | **11.16 : 1** ✔  |
| Gold accent text | `gold-300` | `#f7d177` | **12.25 : 1** ✔  |
| Gold accent text | `gold-400` | `#f2be44` | **10.44 : 1** ✔  |
| Logo gold, fills | `gold-500` | `#fcb100` | **9.76 : 1** ✔   |
| Logo green       | `green-500`| `#2a8f06` | 4.30 : 1 ✔       |

### 3.4 Hard rules

- **The logo gold is a fill, not a text colour.** `gold-500` measures 1.69 : 1 on
  `cream-100`. On light surfaces gold text is `gold-700` (5.57 : 1); on dark
  surfaces it is `gold-300` or `gold-400`. This is why the accent has three
  semantic variants (`--color-accent`, `--color-accent-content`,
  `--color-accent-content-inverse`).
- **Dark text on a gold fill.** A gold button carries `ink-900` text at 9.90 : 1.
  Never cream text on gold (1.76 : 1).
- **Focus ring is not a brand hue.** `--color-focus` is `#2f9a08`: 3.35 : 1 on
  `cream-100`, 4.24 : 1 on `green-900`, 3.33 : 1 on `green-800`. Neither logo gold
  (1.69 : 1 on cream) nor logo green (2.91 : 1 on `green-800`) clears 3 : 1 on all
  three surfaces, so a dedicated value is used (WCAG 1.4.11).
- **Gold never carries meaning alone.** Decorative rules and accent marks are
  paired with text, not used as the only signal of state.

## 4. Typography

- **Display:** Archivo (self-hosted via `next/font/google`, weights 500–700). Tight
  letter-spacing at large sizes; short, confident headings.
- **Body:** Source Sans 3 (self-hosted, weights 400–600). Highly legible at 17–18 px.
- Roles are fixed as tokens: `text-display-1`, `text-display-2`, `text-heading-3`,
  `text-lead`, `text-eyebrow`. Components do not invent a size.
- `text-wrap: balance` on headings and `pretty` on paragraphs (base layer).
- French copy runs ~15 % longer than English; no heading uses a fixed height.

## 5. Space, grid and shape

- Section rhythm is one token: `--spacing-section`, fluid 4.5 → 8.5 rem.
- Content column: max 1200 px with a fluid gutter (`container-page`).
- **Radius:** near-square (`rounded-panel` = 2px). Shape language is precise.
- Borders do the work shadows usually would: 1px `cream-200` on light,
  `#2c4a1f` on dark. Shadows appear only on elevated overlays (menus, dialogs).

## 6. Motion rules

| Interaction              | Behaviour                                                       |
| ------------------------ | --------------------------------------------------------------- |
| Link / nav hover         | Gold underline grows from left, `transform: scaleX(1)` — 220 ms  |
| Button press             | `scale(0.96)` on tap                                             |
| Card / tile hover        | Border colour + arrow translate 4px; never a layout jump         |
| Section reveal           | Opacity + 12 px translate, once, IntersectionObserver, ≤ 400 ms  |
| Form feedback            | One control, continuous loading → success → error                |
| Page transition          | None on launch (avoids delay and motion sickness)                |
| `prefers-reduced-motion` | Tier 1 removed, Tier 2 becomes a ≤200 ms fade, Tier 3 kept       |

Animation budget per viewport: at most one orchestrated entrance; no looping motion
except a loading spinner; no auto-playing carousels.

## 7. Imagery

- Real industrial photography only: raw materials, bagged or stockpiled goods,
  handling and transport. Never generic office or handshake stock.
- Treatment: documentary realism, cool-neutral grade, deep shadows.
- Images are supplied by the client or licensed with a receipt; no watermarked
  assets. **No photography has been supplied yet** — until it is, the design uses
  typography, rules and the logo rather than stock imagery.
- Every image requires meaningful `alt`; purely decorative images take `alt=""`.
- The official NSIC logo is used exactly as supplied — no recolouring, no redraw,
  clear space of at least ½ the emblem's height on all sides. The full lockup is
  never re-lettered. Provenance is recorded in `docs/brand/README.md`.

## 8. Accessibility baseline

- WCAG 2.2 AA is the acceptance bar.
- Visible `:focus-visible` ring on every interactive element, never removed.
- Colour never carries meaning alone (errors include text + icon).
- Touch targets ≥ 44 × 44 px on mobile.
- Full keyboard operation for navigation, menus, dialogs, tabs and forms.
- `lang` attribute per locale (`en` / `fr`), plus per-language `hreflang` alternates.




> **Corrections recorded deliberately.** Two earlier claims in this document were
> wrong and are not to be reintroduced:
>
> 1. It described the official logo as a "magenta/blue/green circular badge".
>    That artwork was the header image inside `DISPONIBILITE.pdf`, which is **not**
>    the company logo. The real logo — supplied separately, originally named
>    `NSIR` — is **gold on black with green arcs**.
> 2. It then claimed gold was "invented and prohibited". Also wrong. **Gold is an
>    approved supporting website colour**, independent of what the logo contains.
>
> The magenta and blue ramps that were derived from the PDF artwork have been
> retired from the token set. See `docs/milestone-1-report.md` §13.
