# NSIC SARL — Milestone 1 Report

**Milestone:** Foundation (scaffold, design system, brand recovery, content model)
**Date:** 16 December 2026
**Status:** ✅ Complete — all quality gates green

> ## ⚠️ CORRECTED IN MILESTONE 2 — READ THIS FIRST
>
> This report was written before the official logo file was inspected. **Several
> factual claims in it were wrong.** They are corrected here and in the body
> below; the original wording is kept only where it documents a mistake that was
> actually made, so the record is honest.
>
> | Earlier claim (WRONG)                                          | Verified fact                                                                  |
> | -------------------------------------------------------------- | ------------------------------------------------------------------------------ |
> | "The client supplied no logo file"                             | The official logo was supplied **separately**, originally named `NSIR` (1478 × 1536 WebP). |
> | The logo is "a circular badge in magenta, blue and green"      | That is the header artwork inside `DISPONIBILITE.pdf` and is **not** the logo. The official logo is **gold on black with green arcs**. |
> | "There is no gold anywhere in it"                              | The official logo is **predominantly gold** (`#fcb100`).                        |
> | `"Building Bridges, Growing Opportunities"` "is invented"      | It is the **approved English slogan** and is printed in the official logo.     |
> | "Gold was invented and has been removed"                       | **Gold is an approved supporting website colour.** It is restored to the token set. |
> | "No Git repository or remote"                                  | The repository exists with **three commits** on `main`; no remote is configured. |
>
> **What was actually right:** the French tagline, the French motto (`site.motto`),
> the address discrepancy (Yaoundé vs Douala), the catalogue counts (7 / 24 / 48),
> and the fact that no vector logo existed at the time.
>
> The full correction record is **§13** at the end of this document.
>
> **Scope of this milestone:** no public pages. `src/app/page.tsx` was a placeholder
> that proved the toolchain compiles; the bilingual site itself is Milestone 2.


---

## 1. What was delivered

| Area          | Delivered                                                                    |
| ------------- | ---------------------------------------------------------------------------- |
| Toolchain     | Next.js 16.5.2 (App Router) + React 19.3.1 + TypeScript 5.9.3 (strict)       |
| Styling       | Tailwind CSS 4.3.5, CSS-first `@theme`, three-layer token architecture       |
| Design system | `src/app/globals.css` — primitives → semantic → component usage              |
| Brand         | Official logo supplied separately (originally `NSIR`); icons regenerated from it |
| Content model | `src/lib/site.ts` (corporate facts) and `src/lib/catalogue.ts` (48 products) |
| Hardening     | Security headers in `next.config.ts`, `.gitignore`, `.env.example`           |
| Documentation | `README.md`, `docs/design-direction.md`, `docs/brand/README.md`, this report |

## 2. Environment

| Item      | Value                                  |
| --------- | -------------------------------------- |
| OS        | Windows (`win32`)                      |
| Node.js   | v26.13.1 (engines requires `>=22.0.0`) |
| npm       | 11.8.0                                 |
| Disk free | **3.1 GB** — see §9                    |

### Version matrix

| Package               | Version | Notes                                   |
| --------------------- | ------- | --------------------------------------- |
| `next`                | 16.5.2  | Turbopack default builder               |
| `react` / `react-dom` | 19.3.1  |                                         |
| `typescript`          | 5.9.3   | `strict`, `noUncheckedIndexedAccess`    |
| `tailwindcss`         | 4.3.5   | + `@tailwindcss/postcss` 4.3.5          |
| `eslint`              | ^9.30.0 | flat config (`eslint.config.mjs`)       |
| `eslint-config-next`  | 16.5.2  | `core-web-vitals` + `typescript`        |
| `prettier`            | ^3.6.2  | + `prettier-plugin-tailwindcss` ^0.6.13 |

## 3. Skills: what was installed and what was actually used

| Skill                       | Installed | Used in Milestone 1 | Effect                                                        |
| --------------------------- | :-------: | :-----------------: | ------------------------------------------------------------- |
| `frontend-design`           |     ✔     |          ✔          | Aesthetic direction, typography pairing, colour restraint     |
| `accessible-animation`      |     ✔     |          ✔          | Tiered motion rules in `globals.css`                          |
| `60fps-animation`           |     ✔     |          ✔          | Only `transform`/`opacity` animate; no animated `box-shadow`  |
| `micro-interaction`         |     ✔     |          ✔          | 100–250 ms feedback, `scale: 0.96` press state                |
| `3d-web-experience`         |     ✔     |    ✔ (decision)     | Decision: **no 3D on launch**; budgets and fallbacks recorded |
| `gsap-web`                  |     ✔     |    ✔ (decision)     | One timeline per scene, `gsap.context()` cleanup; no Lenis    |
| `find-skills`               |     ✔     |          ✔          | Used to enumerate what was available before choosing          |
| `ui-ux-pro-max-cli`         |     ✔     |          ✔          | `design-system` sub-skill → three-layer token architecture    |
| `glassmorphism`             |     ✔     |          ✘          | Deliberately rejected — conflicts with "refined industrial"   |
| `lottie-animation`          |     ✔     |          ✘          | Not needed for a catalogue site                               |
| `page-transition-animation` |     ✔     |          ✘          | Deferred to Milestone 2 (route transitions)                   |
| `svg-animation`             |     ✔     |          ✘          | Deferred to Milestone 2                                       |
| `ascii-animation`           |     ✔     |          ✘          | Not appropriate for this brand                                |
| `webapp-testing`            |     ✔     |          ✘          | No interactive UI to test yet; used from Milestone 2          |

### Correction: `UI UX Pro Max`

An earlier draft of the project notes stated that _"UI UX Pro Max is not
installed."_ **That was wrong** and has been corrected. The verified state is:

| Source                          | Verified status                                                                                            |
| ------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `ui-ux-pro-max-cli` npm package | **Installed globally**, v2.15.0 (confirmed via `npm ls -g`)                                                |
| Bundled sub-skills              | 6 present in `assets/skills/`: `banner-design`, `brand`, `design`, `design-system`, `slides`, `ui-styling` |
| `C:\Users\PC\.agents\skills`    | Does **not** contain them — so skill-discovery tooling does not list them                                  |

So the package is installed but **not registered** with the skills directory. The
`design-system` sub-skill was applied directly by reading its guidance; the other
five were reviewed and are not needed yet. Registering them is a Milestone 2
housekeeping task and requires no purchase.

## 4. Brand assets — what was actually true (corrected in Milestone 2)

> **Historical note.** This section originally claimed the client had supplied no
> logo and that the PDF artwork was "the official logo". Both were wrong. The
> text below is the corrected account; the mistake is recorded so it is not
> repeated.

The **official logo was supplied by the client in a separate file**, originally
named `NSIR` (now `public/brand/nsic-logo.webp`, 1478 × 1536 px). It is a gold-on-black
lockup: a globe emblem with green ribbon arcs, the gold `NSIC SARL` wordmark, and
the approved English slogan _Building Bridges, Growing Opportunities._ beneath it.

The French motto _Qualité et Persévérance impliquent Satisfaction._ is approved
company wording and is stored as `site.motto`. It is printed in the client's
catalogue; it does **not** appear in the supplied logo image, despite the brief
describing it as a logo motto (see `docs/brand/README.md`).


The artwork embedded in `DISPONIBILITE.pdf` is **not** the official logo and is
not used anywhere on the site or in the icon set. It is retained only under
`docs/brand/extracted/` as provenance.

Measured logo hexes (`scripts/brand-colors.py`):

| Role                   | Hex       | Use                                        |
| ---------------------- | --------- | ------------------------------------------ |
| Gold (dominant)        | `#fcb100` | Logo exact; basis of the approved gold ramp |
| Green (ribbon arcs)    | `#2a8f06` | Logo exact; basis of the green ramp        |
| Ground                 | `#000000` | The logo sits on black                     |
| Lettering (slogan)     | `#f2f2f2` | White italics                              |

The **approved website palette is wider than the logo**: deep green, refined gold,
white and professional neutrals. Gold is an approved supporting website colour
and does not need to appear in the logo to belong in the design system.

Icons were regenerated from the official logo's **emblem only** (bounds
`x 186–1282, y 14–762`), padded on the logo's own black ground and emitted at
32/48/96/192/512 + 180 px. `src/app/icon.png` and `src/app/apple-icon.png` are
copied from the 512 px and 180 px versions. Details in `docs/brand/README.md`.


## 5. Contrast audit — measured, not assumed

> **Superseded in Milestone 2.** The tables below measure the palette derived from
> the **PDF artwork** (green/blue/magenta), which was retired once the official
> gold-on-black logo was inspected. Current, authoritative figures are in
> `docs/design-direction.md` §3 and produced by `scripts/contrast.py`. The method
> and the lesson (measure every pair, never assume) stand; the numbers do not.

Full output from `scripts/contrast.py` as run in Milestone 1. Ratios are WCAG 2.1,
computed from the token values in use at that time.

### Normal text on `cream-100` `#f7f5f0`

| Token         | Hex       | Ratio     | AA normal text |
| ------------- | --------- | --------- | -------------- |
| `ink-900`     | `#131614` | 16.72 : 1 | ✅             |
| `ink-600`     | `#4a5a54` | 6.69 : 1  | ✅             |
| `green-900`   | `#0b2e22` | 13.50 : 1 | ✅             |
| `green-700`   | `#0a6b3a` | 6.07 : 1  | ✅             |
| `green-600`   | `#0d8348` | 4.42 : 1  | ⚠️ large only  |
| `green-500`   | `#109e56` | 3.19 : 1  | ❌ large only  |
| `blue-700`    | `#065c96` | 6.47 : 1  | ✅             |
| `blue-600`    | `#0873bb` | 4.61 : 1  | ✅             |
| `magenta-700` | `#a80c62` | 6.66 : 1  | ✅             |
| `magenta-600` | `#db1181` | 4.37 : 1  | ⚠️ large only  |
| `stone-400`   | `#8d918a` | 2.94 : 1  | ❌ never text  |

### Light text on the dark anchor `green-900`

| Colour        | Ratio     | AA normal text |
| ------------- | --------- | -------------- |
| `cream-100`   | 13.50 : 1 | ✅             |
| white         | 14.70 : 1 | ✅             |
| `green-600`   | 3.05 : 1  | ⚠️ large only  |
| `magenta-600` | 3.09 : 1  | ⚠️ large only  |
| `blue-600`    | 2.93 : 1  | ❌ **fails**   |

### Focus ring (WCAG 1.4.11 needs ≥ 3 : 1 on every surface it appears on)

| Candidate       | on cream-100 | on green-900 | Verdict       |
| --------------- | ------------ | ------------ | ------------- |
| `blue-600`      | 4.61 : 1     | 2.93 : 1     | ❌            |
| `blue-700`      | 6.47 : 1     | 2.09 : 1     | ❌            |
| `magenta-600`   | 4.37 : 1     | 3.09 : 1     | ✅            |
| `green-500`     | 3.19 : 1     | 4.23 : 1     | ✅            |
| **`green-600`** | **4.42 : 1** | **3.05 : 1** | ✅ **chosen** |

`green-600` was chosen because it is the only brand-family colour that clears
3 : 1 on **both** light and dark surfaces — not because it is the logo green.
That is why the focus ring intentionally differs from the logo hue.

## 6. Product catalogue verification

`src/lib/catalogue.ts` was transcribed from the PDF. Because a hand edit had left
a group unclosed, a bracket-aware counter (`scripts/count-catalogue.mjs`) was
written to verify the structure rather than trusting visual inspection:

```
agroalimentaire        groups= 5 products=12
cosmetique             groups= 4 products= 6
savonnerie             groups= 3 products= 8
traitement-eaux        groups= 4 products= 7
peinture               groups= 1 products= 1
chimie-industrielle    groups= 5 products=11
conditionnements       groups= 2 products= 3
categories=7 groups=24 products=48
```

Matches the manual tally from the PDF exactly: **7 categories, 24 groups,
48 products.**

This count is now verified two independent ways, because the first version of the
counter was **fragile**:

- `scripts/count-catalogue.mjs` — parses the source text with a depth-aware
  bracket scanner that skips string literals.
- `scripts/verify-catalogue.mjs` — **imports the real module** and walks the live
  data structure, so formatting cannot affect it.

Both report `categories=7 groups=24 products=48`. The two-script approach is
deliberate: the original counter matched on line layout (`^ {6}\{` and
`{ name: "`), so when Prettier reflowed three arrays onto single lines the count
silently dropped to **47**. That was a bug in the _counter_, not lost data — but
it is exactly the class of false signal that would have been believed if the
number had not been cross-checked. Any future edit must keep both scripts green.

## 7. Validation results

Run from the project root on 16 December 2026:

| Gate                 | Command                         | Result                       |
| -------------------- | ------------------------------- | ---------------------------- |
| Type check           | `npx tsc --noEmit`              | ✅ exit 0                    |
| Lint (zero warnings) | `npx eslint . --max-warnings=0` | ✅ exit 0                    |
| Formatting           | `npx prettier --check .`        | ✅ all files match           |
| Production build     | `npx next build`                | ✅ exit 0, compiled in 3.9 s |

Build output routes at the time: `/`, `/_not-found`, `/icon.png`, `/apple-icon.png`.
(The Milestone 2 build output is recorded in `docs/milestone-2-report.md`.)

### §6a. Catalogue verification — still valid

The catalogue verification is unaffected by the brand corrections and remains the
authoritative check: **7 categories, 24 groups, 48 products**, confirmed by both
`scripts/count-catalogue.mjs` and `scripts/verify-catalogue.mjs`. Re-run both after
any catalogue edit.

Verified in the generated HTML: `<link rel="icon" href="/icon.png" sizes="512x512">`
and `<link rel="apple-touch-icon" sizes="180x180">`, plus
`<meta name="theme-color" content="#0b2e22">`.

Compiled CSS contains the semantic tokens and **zero** occurrences of `gold`.

### Issues hit and how they were resolved

1. **`tsc` failed on Next's generated validator file.** `noUnusedLocals` /
   `noUnusedParameters` rejected a file that Next generates in `.next/types`.
   Those flags duplicate what `@typescript-eslint/no-unused-vars` already enforces
   (configured as an error in `eslint.config.mjs`), so they were removed from
   `tsconfig.json` — no coverage was lost. The file is CRLF, which is why two
   text-matching edits silently failed before a regex-based rewrite landed.
2. **npm cache corruption during install.** A transient cache error aborted the
   first `npm install`; resolved with `npm cache clean --force` followed by a
   fresh install. `package-lock.json` is committed so installs are reproducible.
3. **`require()` in an ESM-less helper.** `scripts/count-catalogue.js` tripped
   lint. Rather than add `"type": "module"` to `package.json` (which would affect
   Next's config loading), the script was renamed to `.mjs`.
4. **Line endings disagreed with the project's own rules.** `.editorconfig`
   mandates `end_of_line = lf`, but the files on disk were CRLF (Windows default).
   Prettier therefore flagged **every** file including `package-lock.json` — the
   signature of a line-ending mismatch rather than real style problems. All 21
   tracked text files were normalised to LF, which dropped the warnings from 17 to
   9; the remaining 9 were genuine formatting issues and were fixed with
   `prettier --write`. Prettier is now clean.

## 8. Deferred decisions (deliberately not made in Milestone 1)

| Concern        | Deferred to | Notes                                                        |
| -------------- | ----------- | ------------------------------------------------------------ |
| Database       | Milestone 2 | Hosted Postgres free tier to fit the 45,000 FCFA budget      |
| Authentication | Milestone 2 | Admin account seeded once, password rotated at handover      |
| Email / SMTP   | Milestone 2 | Needed for contact + RFQ notifications                       |
| File storage   | Milestone 3 | Private uploads must not live in the public web root         |
| CSP            | With forms  | Nonce-based CSP once there are forms; today only static HTML |
| i18n routing   | Milestone 2 | `NEXT_PUBLIC_LOCALES="en,fr"`; both locales are first-class  |

No dependency for any of these was installed, so nothing is half-configured.

## 9. Disk status — a real risk

| Path           | Size     |
| -------------- | -------- |
| `node_modules` | 465.5 MB |
| `.next`        | 72.7 MB  |
| `src`          | 0.2 MB   |
| `docs`         | 0.3 MB   |

**Free space on `C:` is 3.1 GB.** That is tight for adding a database client,
an auth library and an image pipeline in Milestone 2. Recommend clearing space
before the next milestone; `npm cache clean --force` and removing stale `.next`
directories are the cheapest wins.

## 10. Blockers

> **Corrected in Milestone 2.** Three of the blockers listed here were based on the
> wrong brand reading. The official logo **was** supplied (it was simply not in the
> project folder). The gold direction was **approved**, not invented. And a Git
> repository **does** exist. The current blocker list is:

| Blocker                                                                                       | Impact                                                    | Owner      |
| --------------------------------------------------------------------------------------------- | --------------------------------------------------------- | ---------- |
| **No vector logo.** The official logo is a 1478 × 1536 WebP raster, not a vector.             | Fine at site sizes; worth requesting for print/large use. | **Client** |
| **No Git remote**, and `gh` is not installed.                                                  | No off-machine backup until a remote is added.            | **User**   |
| **Address discrepancy**: PDF header `B.P. 32093 Yaoundé`, PDF footer `Douala / Cameroun`, brief `Douala-Yassa`, RCCM `YAE` prefix. | Cannot publish one canonical address until confirmed.     | **Client** |
| **Exact brand hexes / clear-space rules** not supplied.                                       | Sampled values are used; designer values would confirm.   | **Client** |
| **No photography supplied.**                                                                   | Site launches typographic only; no stock imagery used.    | **Client** |
| Disk headroom (~3 GB free on `C:`)                                                             | Constrains heavy tooling.                                  | **User**   |

*(The original, incorrect list is preserved in git history at commit `bd5549e`.)*


## 11. Next milestone (preview)

## 12. Repository baseline

A Git repository exists on branch `main` with **three commits** (not one, as this
section originally claimed):

```
bd5549e  docs: flag the Yaounde/Douala postal-address inconsistency in site.ts
e8317f8  chore: enforce LF line endings and fix fragile catalogue counter
4ebd11d  chore: scaffold NSIC SARL foundation
```

`node_modules/`, `.next/` and all build artefacts are absent from every commit;
only source, docs, scripts, brand assets and lockfiles are tracked.
`.gitattributes` enforces LF to match `.editorconfig` and Prettier.

**No remote is configured and `gh` is not installed**, so these commits exist only
on this machine. Run `git remote add origin <url>` then `git push -u origin main`
once a repository is created. See `docs/milestone-2-report.md` for the Milestone 2
Git state.

---

## 13. Correction record (Milestone 2)

This section records, without softening, the factual errors in the original
Milestone 1 report and what replaced them. It is kept so the mistakes cannot be
quietly reintroduced.

| # | Original claim                                                     | Why it was wrong                                                                                       | Corrected fact                                                                   |
| - | ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------- |
| 1 | "The client supplied no logo file."                                | The official logo was supplied separately (originally named `NSIR`); it simply was not in the repo.     | `public/brand/nsic-logo.webp`, 1478 × 1536.                                      |
| 2 | "The logo is a circular badge in magenta, blue and green."         | That was the header artwork inside the PDF, which is not the logo.                                      | Official logo is **gold on black with green arcs**.                               |
| 3 | "There is no gold anywhere in it."                                 | Wrong; the logo is predominantly gold.                                                                  | Gold `#fcb100` is the dominant logo colour.                                       |
| 4 | `"Building Bridges, Growing Opportunities"` "is invented."         | It is the approved English slogan and is printed in the logo.                                           | Approved. Stored as `site.slogan`.                                                |
| 5 | "Gold was invented and has been removed."                          | Gold is an approved supporting website colour.                                                          | Gold restored to the token set (`--color-gold-*`).                                |
| 6 | "No Git repository or remote."                                     | A repository with three commits exists.                                                                 | Repo exists, 3 commits; no remote.                                               |
| 7 | "The logo was recovered from the PDF."                             | It was not; the PDF artwork is a different image.                                                       | Logo located separately; PDF art retained only as provenance.                    |
| 8 | "No confirmed English tagline."                                    | The English slogan is approved.                                                                         | `site.slogan`.                                                                    |
| 9 | "UI UX Pro Max is not registered / not installed."                 | The package is installed globally (v2.15.0) and its SKILL.md was read.                                   | See `docs/design-direction.md` §2.                                               |

### What was already right and stands

- French tagline `Votre partenaire en approvisionnement de matières premières.`
- French motto `Qualité et Persévérance impliquent Satisfaction.`
- Address discrepancy flagged (Yaoundé vs Douala).
- Catalogue counts **7 / 24 / 48**, verified two ways.
- No vector logo existed at the time.
- The Method lessons: never invent client facts; measure every contrast pair;
  keep both catalogue verifiers green.

### Why the error happened

The Milestone 1 brand work located *an* image inside the PDF, assumed it was the
logo because it was the only brand-looking artwork supplied, and never checked
whether a separate logo file existed. It then built a whole palette and narrative
around that assumption and presented it as measured fact. The corrective rule now
in force: **verify provenance before deriving a design system from any asset.**

