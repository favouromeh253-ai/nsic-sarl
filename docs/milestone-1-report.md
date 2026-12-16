# NSIC SARL — Milestone 1 Report

**Milestone:** Foundation (scaffold, design system, brand recovery, content model)
**Date:** 16 December 2026
**Status:** ✅ Complete — all quality gates green
**Scope of this milestone:** no public pages. `src/app/page.tsx` is a placeholder
that proves the toolchain compiles; the bilingual site itself is Milestone 2.

---

## 1. What was delivered

| Area          | Delivered                                                                    |
| ------------- | ---------------------------------------------------------------------------- |
| Toolchain     | Next.js 16.5.2 (App Router) + React 19.3.1 + TypeScript 5.9.3 (strict)       |
| Styling       | Tailwind CSS 4.3.5, CSS-first `@theme`, three-layer token architecture       |
| Design system | `src/app/globals.css` — primitives → semantic → component usage              |
| Brand         | Official logo recovered from the client's PDF; icons generated               |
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

## 4. Brand recovery (the significant finding)

The client supplied **no logo file** — only `DISPONIBILITE.pdf`, a 5-page French
catalogue exported from Microsoft Word. The logo inside it is a **JPEG**, not a
vector. It was recovered with `scripts/pdf-extract-jpeg.py`.

**What the logo actually is:** a circular badge in **magenta, blue and green**
carrying the French motto _Qualité et Persévérance impliquent Satisfaction._

**What it is not:** there is **no gold** anywhere in it, and the phrase
_"Building Bridges, Growing Opportunities"_ appears **nowhere** in any client
material.

Both of those were in my earlier draft. They were invented. They have been
removed from the tokens, the design document and `site.ts`, and the removals are
recorded as explicit corrections so they are not reintroduced. This is the
clearest example this milestone of why the "never invent client facts" rule exists.

Measured brand hexes (`scripts/brand-colors.py`):

| Hue     | Hex       | Use                  |
| ------- | --------- | -------------------- |
| Green   | `#109e56` | Institutional anchor |
| Blue    | `#0873bb` | Links / information  |
| Magenta | `#db1181` | Ribbon accent        |

Icons were cropped to the mark only (bounds `x 54–132, y 44–112`), de-matted and
emitted at 32/48/96/192/512 + 180 px. A dotted-frame fringe at 32 px was fixed in
two passes (premultiplied-alpha resampling, then saturation-keyed transparency);
border fringe fell from 41 px to 4 px. Details in `docs/brand/README.md`.

## 5. Contrast audit — measured, not assumed

Full output from `scripts/contrast.py`. Ratios are WCAG 2.1, computed from the
actual token values.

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

Build output routes: `/`, `/_not-found`, `/icon.png`, `/apple-icon.png`.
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

| Blocker                                                                                                                                            | Impact                                                       | Owner      |
| -------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ | ---------- |
| **No vector logo.** Only a 176 × 163 px JPEG exists; the mark is 79 × 69 px, so the 512 px icon is an upscale.                                     | Favicon is acceptable; a large on-page logo will look soft.  | **Client** |
| **No Git repository or remote**, and `gh` is not installed.                                                                                        | No version control, no off-machine backup.                   | **User**   |
| **Address inconsistency in the client's own PDF.** It prints `B.P. 32093 Yaoundé` but also `Douala / Cameroun`, while the brief says Douala-Yassa. | Cannot publish one canonical address until confirmed.        | **Client** |
| **No confirmed English tagline.** The French line is verified; the English is my translation.                                                      | English pages ship with wording the client has not approved. | **Client** |
| Disk headroom (3.1 GB)                                                                                                                             | Constrains Milestone 2 tooling.                              | **User**   |

## 11. Next milestone (preview)

## 12. Repository baseline

A Git repository was initialised on branch `main` with one commit:

```
4ebd11d  chore: scaffold NSIC SARL foundation
         41 files changed, 9204 insertions(+)
```

`node_modules/`, `.next/` and all build artefacts were confirmed **absent** from
the commit; only source, docs, scripts, brand assets and lockfiles are tracked.
`.gitattributes` now enforces LF to match `.editorconfig` and Prettier.

**No remote is configured and `gh` is not installed**, so this commit is only on
this machine. See §10.

Milestone 2: bilingual routing and layout shell, self-hosted fonts (Archivo +
Source Sans 3), the corporate homepage, category and product pages driven by
`catalogue.ts`, and the contact/RFQ form with its mail and rate-limit path.
