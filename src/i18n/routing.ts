/**
 * Bilingual routing.
 *
 * Two locales, English and French, both first-class. Rather than a generic
 * `/en/products` + `/fr/products` pair, each locale uses its own URL segment so
 * the French site reads naturally and is indexable in French:
 *
 *   /en/products          /fr/produits
 *   /en/about             /fr/a-propos
 *
 * `ROUTES` is the single mapping between the two. Components never hard-code a
 * path: they call `href("products", locale)`.
 */

import { defaultLocale, locales, type Locale } from "@/lib/site";

export { locales, defaultLocale };
export type { Locale };

/** Every page in the site, as a stable internal key. */
export const ROUTES = {
  home: { en: "", fr: "" },
  about: { en: "about", fr: "a-propos" },
  products: { en: "products", fr: "produits" },
  industries: { en: "industries", fr: "secteurs" },
  services: { en: "services", fr: "services" },
  quality: { en: "quality", fr: "qualite" },
  partnerships: { en: "partnerships", fr: "partenariats" },
  contact: { en: "contact", fr: "contact" },
  quote: { en: "request-a-quotation", fr: "demande-de-devis" },
} as const;

export type RouteKey = keyof typeof ROUTES;

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/**
 * Build a path for a route in a locale.
 * `href("products", "fr")` -> `/fr/produits`
 */
export function href(key: RouteKey, locale: Locale): string {
  const segment = ROUTES[key][locale];
  return segment ? `/${locale}/${segment}` : `/${locale}`;
}

/** Absolute URL, for metadata / canonical / sitemap. */
export function absoluteUrl(key: RouteKey, locale: Locale, origin: string): string {
  return `${origin.replace(/\/$/, "")}${href(key, locale)}`;
}

/** The same route in the other locale — powers the language switcher. */
export function otherLocale(locale: Locale): Locale {
  return locale === "en" ? "fr" : "en";
}

/**
 * Map an incoming pathname (without origin) to its locale and route key.
 * Returns `null` when the path does not match a known route in that locale,
 * which lets the caller 404 rather than silently rewriting.
 */
export function matchRoute(
  pathname: string,
): { locale: Locale; key: RouteKey; slug: string | null } | null {
  const parts = pathname.split("/").filter(Boolean);
  const first = parts[0];
  if (!first || !isLocale(first)) return null;

  const rest = parts.slice(1);
  const joined = rest.join("/");

  for (const key of Object.keys(ROUTES) as RouteKey[]) {
    if (ROUTES[key][first] === joined) return { locale: first, key, slug: null };
  }

  // Category pages: /en/products/<category-slug> — the slug is locale-neutral.
  const productsRoot = ROUTES.products[first];
  if (productsRoot && rest.length === 2 && rest[0] === productsRoot) {
    return { locale: first, key: "products", slug: rest[1] ?? null };
  }

  return null;
}

/** BCP-47 tag for `<html lang>` and `hreflang`. */
export const htmlLang: Record<Locale, string> = { en: "en", fr: "fr" };

/** Human labels for the language switcher. */
export const localeLabel: Record<Locale, string> = { en: "English", fr: "Français" };

/**
 * Reverse lookup: which route key does this path segment represent in this
 * locale? `/fr/produits` -> "products". Returns null for unknown segments,
 * which the route handler turns into a 404.
 */
export function routeKeyFromSegment(locale: Locale, segment: string): RouteKey | null {
  for (const key of Object.keys(ROUTES) as RouteKey[]) {
    if (ROUTES[key][locale] === segment) return key;
  }
  return null;
}

/** Every non-home route key, for generateStaticParams. */
export const pageRouteKeys = [
  "about",
  "products",
  "industries",
  "services",
  "quality",
  "partnerships",
  "contact",
  "quote",
] as const satisfies readonly RouteKey[];

export type PageRouteKey = (typeof pageRouteKeys)[number];

/**
 * The same page in the other locale, from an actual pathname.
 *
 * Handles the home page, the eight static pages, category pages and product
 * detail pages. Returns `null` when the path is outside the locale space, so
 * callers can fall back to the locale home rather than guessing.
 */
export function alternateLocalePath(pathname: string, target: Locale): string | null {
  const parts = pathname.split("/").filter(Boolean);
  const current = parts[0];
  if (!current || !isLocale(current)) return null;

  const rest = parts.slice(1);
  if (rest.length === 0) return href("home", target);

  // Catalogue subtree: [products, category?] or [products, category, product].
  const productsRoot = ROUTES.products[current];
  if (productsRoot && rest[0] === productsRoot) {
    const category = rest[1];
    const product = rest[2];
    if (rest.length === 1) return href("products", target);
    if (category && product && rest.length === 3) return productHref(target, category, product);
    if (category && rest.length === 2) return categoryHref(target, category);
    return null;
  }

  const key = rest[0] ? routeKeyFromSegment(current, rest[0]) : null;
  if (key && rest.length === 1) return href(key, target);

  return null;
}

/**
 * Path to a product category: `/en/products/<slug>` or `/fr/produits/<slug>`.
 */
export function categoryHref(locale: Locale, categorySlug: string): string {
  return `${href("products", locale)}/${categorySlug}`;
}

/**
 * Path to a single product entry: `/<locale>/<products>/<category>/<product>`.
 * `productSlug` is the slugified French product name (see catalogue-query).
 */
export function productHref(
  locale: Locale,
  categorySlug: string,
  productSlug: string,
): string {
  return `${categoryHref(locale, categorySlug)}/${productSlug}`;
}

