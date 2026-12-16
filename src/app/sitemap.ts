import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { categoryHref, href, pageRouteKeys, productHref } from "@/i18n/routing";
import { slugify } from "@/lib/catalogue-query";
import { loadCatalogue } from "@/lib/catalogue-source";

/**
 * XML sitemap for both locales.
 *
 * Contains only indexable public pages: the home page, the eight static pages,
 * and every published category and product. `/admin` and `/api` are never
 * listed. Each entry declares its alternate-language URL so the hreflang pairs
 * match the pages themselves.
 */

const base = site.url.replace(/\/$/, "");

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = [];
  const catalogue = await loadCatalogue();

  /** Add both locales of a page, each pointing at the other as alternate. */
  const addPair = (enPath: string, frPath: string) => {
    const languages = { en: `${base}${enPath}`, fr: `${base}${frPath}` };
    entries.push({ url: languages.en, alternates: { languages } });
    entries.push({ url: languages.fr, alternates: { languages } });
  };

  addPair(href("home", "en"), href("home", "fr"));

  for (const key of pageRouteKeys) {
    addPair(href(key, "en"), href(key, "fr"));
  }

  for (const category of catalogue) {
    addPair(categoryHref("en", category.slug), categoryHref("fr", category.slug));

    for (const group of category.groups) {
      for (const product of group.products) {
        const productSlug = slugify(product.name);
        addPair(
          productHref("en", category.slug, productSlug),
          productHref("fr", category.slug, productSlug),
        );
      }
    }
  }

  return entries;
}
