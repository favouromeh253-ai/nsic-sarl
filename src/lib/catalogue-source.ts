import { catalogue as staticCatalogue, type ProductCategory, type ProductGroup } from "@/lib/catalogue";
import { db, isDatabaseConfigured } from "@/lib/db/pool";
import type { FlatProduct } from "@/lib/catalogue-query";
import { primaryImageMap } from "@/lib/media/repository";
import { mediaUrl } from "@/lib/storage";

/**
 * Catalogue source for the public website.
 *
 * Reads the published catalogue from the database (the same rows the admin
 * dashboard edits) and falls back to the verified static catalogue when the
 * database is not configured or unreachable — so a build never fails and a
 * transient outage cannot take the catalogue offline.
 *
 * Only `is_published` rows are exposed here; drafts stay private.
 */

type CategoryRow = { id: string; slug: string; name_en: string; name_fr: string };
type GroupRow = { id: string; category_id: string; name: string };
type ProductRow = {
  id: string;
  category_id: string;
  group_id: string;
  name: string;
  name_en: string | null;
  description_en: string | null;
  description_fr: string | null;
  packaging_fr: string | null;
  packaging_en: string | null;
  unit: string | null;
};

let hasLoggedFailure = false;

function describeError(error: unknown): string {
  if (error instanceof Error) {
    const code = (error as { code?: string }).code;
    return `${error.name}${code ? ` (${code})` : ""}: ${error.message || "no message"}`;
  }
  return String(error);
}

export async function loadCatalogue(): Promise<readonly ProductCategory[]> {
  if (!isDatabaseConfigured()) return staticCatalogue;

  try {
    const [categories, groups, products] = await Promise.all([
      db.query<CategoryRow>(
        "SELECT id, slug, name_en, name_fr FROM categories WHERE is_published ORDER BY sort_order, name_en",
      ),
      db.query<GroupRow>(
        `SELECT g.id, g.category_id, g.name
           FROM product_groups g
           JOIN categories c ON c.id = g.category_id
          WHERE g.is_published AND c.is_published
          ORDER BY g.sort_order, g.name`,
      ),
      db.query<ProductRow>(
        `SELECT p.id, p.category_id, p.group_id, p.name, p.name_en,
                p.description_en, p.description_fr,
                p.packaging_fr, p.packaging_en, p.unit
           FROM products p
           JOIN product_groups g ON g.id = p.group_id
           JOIN categories c ON c.id = p.category_id
          WHERE p.is_published AND g.is_published AND c.is_published
          ORDER BY p.sort_order, p.name`,
      ),
    ]);

    if (categories.rows.length === 0) return staticCatalogue;

    const images = await primaryImageMap(db);

    const result: ProductCategory[] = categories.rows.map((category) => {
      const categoryGroups: ProductGroup[] = groups.rows
        .filter((group) => group.category_id === category.id)
        .map((group) => ({
          name: group.name,
          products: products.rows
            .filter((product) => product.group_id === group.id)
            .map((product) => {
              const image = images.get(product.id);
              return {
                name: product.name,
                ...(product.name_en ? { nameEn: product.name_en } : {}),
                ...(product.description_en ? { descriptionEn: product.description_en } : {}),
                ...(product.description_fr ? { descriptionFr: product.description_fr } : {}),
                ...(product.packaging_fr ? { packaging: product.packaging_fr } : {}),
                ...(product.packaging_en ? { packagingEn: product.packaging_en } : {}),
                ...(product.unit ? { unit: product.unit } : {}),
                ...(image
                  ? {
                      image: {
                        url: mediaUrl(image.storageKey),
                        altEn: image.altEn,
                        altFr: image.altFr,
                      },
                    }
                  : {}),
              };
            }),
        }));

      return {
        slug: category.slug,
        name: { fr: category.name_fr, en: category.name_en },
        groups: categoryGroups,
      };
    });

    return result;
  } catch (error) {
    if (!hasLoggedFailure) {
      hasLoggedFailure = true;
      console.error(
        `Catalogue database read failed, serving the verified static catalogue: ${describeError(error)}`,
      );
    }
    return staticCatalogue;
  }
}

/** Flatten a catalogue (from `loadCatalogue`) into the entry list pages use. */
export function flattenCatalogue(categories: readonly ProductCategory[]): FlatProduct[] {
  return categories.flatMap((category) =>
    category.groups.flatMap((group) =>
      group.products.map((product) => ({
        id: `${category.slug}/${slugOf(product.name)}`,
        product,
        group,
        category,
      })),
    ),
  );
}

function slugOf(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
