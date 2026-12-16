# NSIC SARL — Corporate Website

Official website for **NDJONYKO AND SON INDUSTRIAL COMPANY SARL (NSIC SARL)**, Douala‑Yassa, Cameroon.
Domain target: **nsicsarl.com**

> **Milestone 1 status: foundation only.** No site pages have been built yet.
> `src/app/page.tsx` is a placeholder used to verify that the toolchain compiles.

## Stack

| Layer      | Choice                            | Version         |
| ---------- | --------------------------------- | --------------- |
| Framework  | Next.js (App Router) + React      | 16.5.2 / 19.3.1 |
| Language   | TypeScript (strict)               | 5.9.3           |
| Styling    | Tailwind CSS (CSS-first `@theme`) | 4.3.5           |
| Linting    | ESLint (`eslint-config-next`)     | 9.x             |
| Formatting | Prettier + tailwind plugin        | 3.x             |

Database, authentication, mail and storage providers are **deliberately not installed
yet** — each is selected in the milestone that introduces it (see `docs/milestone-1-report.md`).

## Getting started

```bash
npm install
cp .env.example .env.local     # then fill in local-only values
npm run dev                    # http://localhost:3000
```

Quality gates:

```bash
npm run typecheck
npm run lint
npm run build
```

## Project structure

```
src/
  app/
    globals.css       design tokens (@theme) + base layer + motion rules
    layout.tsx        root layout, metadata, viewport
    page.tsx          Milestone 1 placeholder — replaced in Milestone 2
    icon.png          favicon, derived from the official logo
    apple-icon.png    Apple touch icon, derived from the official logo
  lib/
    site.ts           single source of truth for NSIC corporate facts
    catalogue.ts      product catalogue transcribed from the client's PDF
docs/
  design-direction.md   visual system: palette, type, motion, imagery, a11y
  milestone-1-report.md audit findings and decisions
  brand/
    README.md           logo provenance, measured brand colours, known limits
    extracted/          artwork recovered from the supplied PDF
    icons/              generated icon set (all sizes)
scripts/                one-off Node/Python tooling (PDF, icons, contrast)
```

## Non-negotiables

- **Never commit secrets.** `.env*` is ignored except `.env.example`.
- **Never invent facts.** No product specs, prices, certifications, statistics,
  testimonials or milestones that the client has not confirmed in writing.
- **Logo is fixed.** The supplied NSIC logo is never redrawn, recoloured or
  restyled. The only permitted transformation is mechanical cropping/scaling to
  produce the favicon (`src/app/icon.png`); the full lockup is used unaltered
  wherever the logo appears on a page.
- **English + French** are both first-class; every string ships in both.
- **No purchase without written approval.** Budget is fixed at 45,000 FCFA total.

## Client facts

Corporate details (address, phones, RCCM, NIU, taglines) are held in one place:
[`src/lib/site.ts`](src/lib/site.ts).
