import {
  catalogue,
  type Product,
  type ProductCategory,
  type ProductGroup,
} from "@/lib/catalogue";
import type { Locale } from "@/lib/site";

/**
 * Read-only helpers over the verified catalogue.
 *
 * The catalogue is the single source of truth. Nothing here adds, renames or
 * "corrects" an entry — the only transformations are mapping a product to a
 * stable, URL-safe id and selecting the language for display.
 */

export type FlatProduct = {
  readonly id: string;
  readonly product: Product;
  readonly group: ProductGroup;
  readonly category: ProductCategory;
};

/** URL-safe slug from a French product name, preserving accents' base letters. */
export function slugify(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Stable per-product id: `<categorySlug>/<productSlug>`.
 *
 * Two products can share a name across categories (e.g. "Texapon" and
 * "Soude caustique perlée" each appear twice), so the category prefix is part
 * of the identity rather than a decorative path segment.
 */
function productId(category: ProductCategory, product: Product): string {
  return `${category.slug}/${slugify(product.name)}`;
}

/** Every product, flattened with its group and category context. */
export const allProducts: readonly FlatProduct[] = catalogue.flatMap((category) =>
  category.groups.flatMap((group) =>
    group.products.map((product) => ({
      id: productId(category, product),
      product,
      group,
      category,
    })),
  ),
);

export function getCategory(slug: string): ProductCategory | undefined {
  return catalogue.find((category) => category.slug === slug);
}

export function getCategoryName(category: ProductCategory, locale: Locale): string {
  return category.name[locale];
}

/** Products in one category, in catalogue order. */
export function productsInCategory(slug: string): readonly FlatProduct[] {
  return allProducts.filter((entry) => entry.category.slug === slug);
}

export function getProduct(id: string): FlatProduct | undefined {
  return allProducts.find((entry) => entry.id === id);
}

/**
 * Case- and accent-insensitive search across product name, group and category.
 *
 * Diacritics are stripped on both sides so "glycerine" finds "Glycérine" and
 * "acide citrique" is not blocked by the client's own spelling variants.
 */
export function searchProducts(
  query: string,
  options: { categorySlug?: string } = {},
): readonly FlatProduct[] {
  const needle = slugify(query).replace(/-/g, " ");
  const pool = options.categorySlug
    ? productsInCategory(options.categorySlug)
    : allProducts;

  if (!needle) return pool;

  return pool.filter((entry) => {
    const haystack = [
      entry.product.name,
      entry.product.nameEn ?? "",
      entry.group.name,
      entry.category.name.fr,
      entry.category.name.en,
    ]
      .map((part) => slugify(part).replace(/-/g, " "))
      .join(" ");
    return haystack.includes(needle);
  });
}

/** Counts used in headings and metadata. Derived, never hard-coded. */
export const catalogueStats = {
  categories: catalogue.length,
  groups: catalogue.reduce((total, category) => total + category.groups.length, 0),
  products: allProducts.length,
} as const;

/**
 * Display helper: packaging and unit in the visitor's language, or nothing when
 * the source is silent. A client-confirmed English wording is used on English
 * pages; otherwise the French source wording is shown rather than a guess.
 */
export function packagingLine(product: Product, locale: Locale): string | null {
  const packaging =
    locale === "en" ? (product.packagingEn ?? product.packaging) : product.packaging;
  const parts = [packaging, product.unit].filter(Boolean);
  return parts.length ? parts.join(" · ") : null;
}

/**
 * Product name in the visitor's language. English uses the client-confirmed
 * `nameEn` when present and otherwise falls back to the French source name.
 */
export function productName(product: Product, locale: Locale): string {
  return locale === "en" ? (product.nameEn ?? product.name) : product.name;
}

/**
 * Client-confirmed description (used for alternative names), in the visitor's
 * language. Returns null when the source is silent.
 */
export function productDescription(product: Product, locale: Locale): string | null {
  const value =
    locale === "en"
      ? product.descriptionEn || product.descriptionFr
      : product.descriptionFr || product.descriptionEn;
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
}
