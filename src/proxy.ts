import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Locale routing (Next.js `proxy`, the file convention formerly called
 * middleware).
 *
 * The site publishes two locales at the root of the URL space:
 *
 *   /en/...   English
 *   /fr/...   French
 *
 * This proxy does exactly one job: send a visitor who lands on an unprefixed
 * path to the right locale. It picks the language from, in order:
 *
 *   1. an explicit `NEXT_LOCALE` cookie (set when the visitor switches),
 *   2. the `Accept-Language` header,
 *   3. the default locale (`en`).
 *
 * It does not rewrite or translate paths — every route exists under both
 * locales and unknown paths fall through to the normal 404 handling.
 */

const SUPPORTED = ["en", "fr"] as const;
const DEFAULT_LOCALE = "en";
const COOKIE = "NEXT_LOCALE";

function pickLocale(request: NextRequest): string {
  const cookie = request.cookies.get(COOKIE)?.value;
  if (cookie && (SUPPORTED as readonly string[]).includes(cookie)) return cookie;

  const header = request.headers.get("accept-language");
  if (header) {
    // Parse "fr-FR,fr;q=0.9,en;q=0.8" into tags ordered by preference.
    const tags = header
      .split(",")
      .map((part) => {
        const [tag, ...params] = part.trim().split(";");
        const q = params
          .map((p) => p.trim())
          .find((p) => p.startsWith("q="))
          ?.slice(2);
        return { tag: (tag ?? "").toLowerCase(), q: q ? Number(q) : 1 };
      })
      .sort((a, b) => b.q - a.q);

    for (const { tag } of tags) {
      const base = tag.split("-")[0];
      if (base && (SUPPORTED as readonly string[]).includes(base)) return base;
    }
  }

  return DEFAULT_LOCALE;
}

export function proxy(request: NextRequest): NextResponse {
  const { pathname } = request.nextUrl;

  // The administrative dashboard is deliberately outside the public locale
  // space (it is not translated content) and must not be rewritten.
  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    return NextResponse.next();
  }

  // Already prefixed with a supported locale: let the route render.
  const hasLocale = SUPPORTED.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );
  if (hasLocale) return NextResponse.next();

  const locale = pickLocale(request);
  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Skip Next internals, the image optimiser and anything with a file
  // extension (favicon, robots.txt, sitemap.xml, /brand/* artwork).
  matcher: ["/((?!_next|api|.*\\.[a-zA-Z0-9]+$).*)"],
};
