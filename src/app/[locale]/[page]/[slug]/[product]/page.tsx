import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ROUTES, isLocale, productHref, type Locale } from "@/i18n/routing";
import { getDictionary } from "@/i18n/index";
import { site } from "@/lib/site";
import { catalogue } from "@/lib/catalogue";
import { loadCatalogue } from "@/lib/catalogue-source";
import { slugify } from "@/lib/catalogue-query";
import { ProductPage } from "@/components/pages/product-page";

/**
 * Product detail route: `/<locale>/<products>/<category-slug>/<product-slug>`.
 *
 * A product's identity is `<category>/<product>` because two categories can
 * list a product with the same name; the category prefix is part of the key,
 * not decoration.
 */

// Admin edits reach the public catalogue within a minute.
export const revalidate = 60;

type Params = Promise<{ locale: string; page: string; slug: string; product: string }>;

export function generateStaticParams() {
  const params: {
    locale: string;
    page: string;
    slug: string;
    product: string;
  }[] = [];

  for (const locale of ["en", "fr"] as const) {
    for (const category of catalogue) {
      const seen = new Set<string>();
      for (const group of category.groups) {
        for (const product of group.products) {
          const productSlug = slugify(product.name);
          // Guards against a source catalogue that repeats a name in one category.
          if (seen.has(productSlug)) continue;
          seen.add(productSlug);
          params.push({
            locale,
            page: ROUTES.products[locale],
            slug: category.slug,
            product: productSlug,
          });
        }
      }
    }
  }
  return params;
}

async function resolve(
  params: Params,
): Promise<{ locale: Locale; categorySlug: string; productSlug: string } | null> {
  const { locale, page, slug, product } = await params;
  if (!isLocale(locale)) return null;
  if (page !== ROUTES.products[locale]) return null;

  const categories = await loadCatalogue();
  const category = categories.find((entry) => entry.slug === slug);
  const found = category?.groups.some((group) =>
    group.products.some((item) => slugify(item.name) === product),
  );
  if (!found) return null;

  return { locale, categorySlug: slug, productSlug: product };
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const resolved = await resolve(params);
  if (!resolved) return {};

  const { locale, categorySlug, productSlug } = resolved;
  const categories = await loadCatalogue();
  const category = categories.find((entry) => entry.slug === categorySlug);
  const group = category?.groups.find((candidate) =>
    candidate.products.some((item) => slugify(item.name) === productSlug),
  );
  const product = group?.products.find((item) => slugify(item.name) === productSlug);
  if (!category || !group || !product) return {};
  const description = `${product.name} — ${group.name}, ${category.name[locale]}.`;
  const base = `https://${site.domain}`;
  const canonical = productHref(locale, categorySlug, productSlug);

  return {
    title: product.name,
    description,
    alternates: {
      canonical,
      languages: {
        en: `${base}${productHref("en", categorySlug, productSlug)}`,
        fr: `${base}${productHref("fr", categorySlug, productSlug)}`,
      },
    },
    openGraph: {
      title: `${product.name} | ${site.shortName}`,
      description,
      url: `${base}${canonical}`,
      locale: locale === "en" ? "en_US" : "fr_FR",
      alternateLocale: locale === "en" ? "fr_FR" : "en_US",
    },
  };
}

export default async function ProductRoute({ params }: { params: Params }) {
  const resolved = await resolve(params);
  if (!resolved) notFound();

  const dict = getDictionary(resolved.locale);
  return (
    <ProductPage
      locale={resolved.locale}
      dict={dict}
      categorySlug={resolved.categorySlug}
      productSlug={resolved.productSlug}
    />
  );
}