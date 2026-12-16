import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ROUTES, isLocale, categoryHref, type Locale } from "@/i18n/routing";
import { getDictionary } from "@/i18n/index";
import { site } from "@/lib/site";
import { catalogue } from "@/lib/catalogue";
import { loadCatalogue } from "@/lib/catalogue-source";
import { CategoryPage } from "@/components/pages/category-page";

/**
 * Catalogue category route: `/<locale>/<products>/<category-slug>`.
 *
 * Reached through the shared `[page]` segment, so the locale's products
 * segment is validated explicitly — `/en/about/agroalimentaire` is a 404 rather
 * than an accidental match.
 */

// Admin edits reach the public catalogue within a minute.
export const revalidate = 60;

type Params = Promise<{ locale: string; page: string; slug: string }>;

export function generateStaticParams() {
  const params: { locale: string; page: string; slug: string }[] = [];
  for (const locale of ["en", "fr"] as const) {
    for (const category of catalogue) {
      params.push({ locale, page: ROUTES.products[locale], slug: category.slug });
    }
  }
  return params;
}

async function resolve(params: Params): Promise<{ locale: Locale; slug: string } | null> {
  const { locale, page, slug } = await params;
  if (!isLocale(locale)) return null;
  if (page !== ROUTES.products[locale]) return null;

  const categories = await loadCatalogue();
  if (!categories.some((category) => category.slug === slug)) return null;
  return { locale, slug };
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const resolved = await resolve(params);
  if (!resolved) return {};

  const { locale, slug } = resolved;
  const category = (await loadCatalogue()).find((entry) => entry.slug === slug);
  if (!category) return {};

  const dict = getDictionary(locale);
  const description =
    dict.products.categoryIntro[slug as keyof typeof dict.products.categoryIntro];
  const base = `https://${site.domain}`;
  const canonical = categoryHref(locale, slug);

  return {
    title: category.name[locale],
    description,
    alternates: {
      canonical,
      languages: {
        en: `${base}${categoryHref("en", slug)}`,
        fr: `${base}${categoryHref("fr", slug)}`,
      },
    },
    openGraph: {
      title: `${category.name[locale]} | ${site.shortName}`,
      description,
      url: `${base}${canonical}`,
      locale: locale === "en" ? "en_US" : "fr_FR",
      alternateLocale: locale === "en" ? "fr_FR" : "en_US",
    },
  };
}

export default async function CategoryRoute({ params }: { params: Params }) {
  const resolved = await resolve(params);
  if (!resolved) notFound();

  const dict = getDictionary(resolved.locale);
  return <CategoryPage locale={resolved.locale} dict={dict} slug={resolved.slug} />;
}