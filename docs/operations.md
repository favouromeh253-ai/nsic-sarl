# Operations guide — NSIC SARL platform

How the site is built, configured and run, and what still depends on the client.

## 1. Stack and architecture

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack), React 19, TypeScript |
| Styling | Tailwind CSS v4 (`@theme` tokens in `src/app/globals.css`) |
| Database | PostgreSQL via `pg` (no ORM), SQL migrations in `db/migrations` |
| Auth | scrypt password hashes, DB-backed sessions, HttpOnly cookies |
| Storage | Driver abstraction (`src/lib/storage`) — `local` implemented |
| i18n | `/en/...` and `/fr/...` locale-prefixed routes, dictionary parity enforced by the compiler |

Public pages are statically rendered (ISR, `revalidate = 60`) and revalidated on
demand after catalogue or media changes. `/admin` and `/api` are dynamic.

## 2. Environment

Only these variables are read by code:

| Variable | Required | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | yes | Postgres connection string |
| `DATABASE_POOL_MAX` | no | Pool size (default 5; use 1–3 on serverless) |
| `UPLOAD_DIR` | no | Local storage directory (default `./storage/media`) |
| `UPLOAD_MAX_BYTES` | no | Upload limit in bytes (default 5 MB) |
| `STORAGE_DRIVER` | no | `local` (implemented) or `s3` (not implemented) |

Not wired yet: SMTP/email, S3 credentials, analytics, CRM.

## 3. Database

```bash
npm run db:migrate     # apply db/migrations/*.sql in order (idempotent)
npm run db:seed        # insert the verified catalogue (idempotent, never overwrites edits)
npm run admin:create   # provision an administrator (needs ADMIN_EMAIL + ADMIN_PASSWORD)
```

Migrations applied: `0001_init.sql` (catalogue, auth, enquiries, documents),
`0002_media.sql` (media library + product image associations).

If `DATABASE_URL` is missing or unreachable, the public site falls back to the
verified static catalogue in `src/lib/catalogue.ts` and logs one warning; the
admin area requires the database.

## 4. Admin access

- URL: `/admin/login` (outside the locale prefix, noindex).
- Provision accounts with `npm run admin:create`. There is no public sign-up.
- Roles: `admin`, `staff`. Every route and mutation re-checks the session
  server-side; authorisation never relies on hidden links.

## 5. Media library

- `/admin/media` — upload (JPG/PNG/WebP/AVIF, ≤5 MB, type verified from the
  file's bytes), browse, search, inspect dimensions/credit/licence, delete.
- Product editor (`/admin/products/<id>`) — assign a library image as primary,
  remove an assignment, attach an existing library asset, or upload directly
  onto the product.
- Images are served from `/api/media/<key>` (UUID keys only; immutable caching).
  Uploaded bytes never live in `public/`.
- An image that is still assigned to a product cannot be deleted.

### Persistent storage on hosting

The `local` driver writes to `UPLOAD_DIR`. That is persistent on a VPS or a
Docker volume but **ephemeral on serverless hosts** (Vercel and similar). Before
enabling uploads in production on serverless, implement the `s3` driver in
`src/lib/storage/index.ts` (Cloudflare R2, Supabase Storage or AWS S3) using a
bucket and server-side credentials. The driver interface (`put`, `get`,
`remove`) is the only thing that needs to change.

## 6. Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` / `build` / `start` | Next.js |
| `npm run typecheck` / `lint` | TypeScript and ESLint |
| `npm run db:migrate` / `db:seed` / `admin:create` | Database + provisioning |
| `node scripts/verify-catalogue.mjs` | Reconciles the catalogue against the PDF tally |
| `prettier --write .` | Formatting |

## 7. Digital roadmap — status

| Area | Status | What is needed |
| --- | --- | --- |
| Website + domain `nsicsarl.com` | Ready to deploy | DNS access and hosting account |
| Hosted database | Code ready | Postgres instance + `DATABASE_URL` |
| Company email on the domain | Not started | Provider choice + DNS (MX/SPF/DKIM) — paid |
| Enquiry email notifications | Not implemented | SMTP/API provider + credentials |
| Google Search Console | Ready | Domain verification; sitemap at `/sitemap.xml` |
| Google Business Profile | Not started | Client verification (takes time) |
| LinkedIn / Facebook | Not started | Client page URLs before linking |
| WhatsApp | Implemented | `wa.me` links from the verified number |
| Analytics | Not started | Provider choice (consent considerations) |
| CRM / quotation workflow | Prepared, not built | Requirements from the client |

Nothing in this table is claimed as active until it is configured and verified.
