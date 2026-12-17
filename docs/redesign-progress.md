# Redesign progress tracker

Rolling, route-by-route record so work can continue across sessions without
losing the standard. Update this file at the end of every batch.

## Technical stack (as of this session)

- Next.js 16.5.2 · React 19.3.1 · TypeScript 5.9.3 · Tailwind 4 (CSS-first `@theme`)
- Postgres (`pg`), plain SQL migrations in `db/migrations`, no ORM
- 3D: `three@0.187`, `@react-three/fiber@9.8`, `@react-three/drei@10.7`
- No other animation library: scroll reveals are IntersectionObserverUN  + CSS
- Media: storage abstraction (`src/lib/storage`), upload API, admin library

## Shared 3D / motion infrastructure

| Piece | File | Notes |
| --- | --- | --- |
| Molecule scene (WebGL) | `src/components/three/molecule-scene.tsx` | Presets `lattice` / `weave` / `orbit`; pointer parallax; scroll dolly; reduced-motion still frame; compact mode |
| Homepage stage | `src/components/three/hero-stage.tsx` | Lazy mount + static fallback |
| Inner-page scene | `src/components/three/page-scene.tsx` | Used by `PageHeader` via `scene` prop |
| Environment probe | `src/components/three/use-scene-environment.ts` | reduced-motion / compact / mounted |
| Scroll reveal | `src/components/motion/reveal.tsx` | `[data-reveal]` CSS in globals |
| Entry animations | `.rise-in` in `globals.css` | hero and page-header copy |
| Tile tilt | `.tilt-card` in `globals.css` | product grid hover |

## Route checklist

Legend: ✅ redesigned + 3D/motion · 🟡 improved but not yet distinctive · ⬜ pending

### Public

| Route (EN / FR) | State | Scene | Notes |
| --- | --- | --- | --- |
| `/en`, `/fr` (home) | ✅ | lattice (full-bleed hero, WebGL) | Hero rebuilt (full-screen, canvas, entrance animation, scroll cue), catalogue index reveal, proof strip, quality band, CTA |
| `/en/products` · `/fr/produits` | 🟡 | weave | Search + chips + image tiles + tilt. **Still light background** — needs a dark discovery treatment |
| Category `/<products>/<slug>` | 🟡 | lattice | Grouped list + 3D hero; needs per-category colour/imagery identity |
| Product `/<products>/<slug>/<slug>` | 🟡 | orbit | Image, spec panel, sibling links, quote CTA; needs gallery + richer spec motion |
| `/en/about` · `/fr/a-propos` | 🟡 | orbit | Editorial sections + identity panel + wording band; needs photography |
| `/en/industries` · `/fr/secteurs` | 🟡 | lattice | Indexed list; could take category imagery |
| `/en/services` · `/fr/services` | 🟡 | orbit | Process grid + rows |
| `/en/quality` · `/fr/qualite` | 🟡 | weave | Docs grid + trace aside |
| `/en/partnerships` · `/fr/partenariats` | 🟡 | lattice | Offer grid + plate |
| `/en/contact` · `/fr/contact` | 🟡 | orbit | Channel list + form panel |
| `/en/request-a-quotation` · FR | 🟡 | weave | Form panel + sidebar |

### Admin

| Route | State | Notes |
| --- | --- | --- |
| `/admin/login` | 🟡 | Functional; visual pass pending |
| `/admin` overview | 🟡 | Live counts + recent enquiries; visual pass pending |
| `/admin/products[...]` | 🟡 | CRUD + image panel working; visual pass pending |
| `/admin/media` | ✅ | Upload, library grid, metadata, safe delete |

## Next highest-priority tasks

1. **Catalogue dark discovery treatment** — the products page still sits on a
   plain light surface; wrap the browser in a deep band with a subtle scene and
   adapt the tile/chip colours (highest visual gap).
2. **Per-category identity** — colour accent + sourced imagery per category
   (map slug → accent + photo) instead of one shared template.
3. **Product detail gallery** — multi-image gallery (schema already supports
   several `product_media` rows), animated spec reveal.
4. **About / contact photography** — integrate the sourced industrial imagery
   into layered editorial compositions.
5. **Admin visual overhaul** — consistent header, spacing, states.
6. **Screenshot QA** — no headless browser in this environment; capture desktop
   + mobile screenshots in a browser-enabled session and fix what they show.

## Decisions recorded

- **No GSAP / Framer Motion.** Scroll and entry motion are CSS + one
  IntersectionObserver; the 3D stack is the only heavy dependency, lazy-loaded
  behind `next/dynamic` with `ssr: false`.
- **Scenes are procedural** (no external models/HDRIs): deterministic seeded
  geometry, so there is no asset licence burden and the payload stays small.
- **Media bytes never live in `public/`**; they are served by `/api/media/[key]`
  from the storage driver, and `/storage/` is git-ignored.
- **Sourced photography is atmosphere only** — never claimed to be an NSIC
  facility or a specific product (see `docs/image-attribution.md`).
