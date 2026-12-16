/**
 * Seed the catalogue from the verified source module (src/lib/catalogue.ts).
 *
 * Idempotent by design: rows are matched on their natural keys
 * (category slug, category + group slug, category + product slug) and
 * inserted with `ON CONFLICT DO NOTHING`. Running this on every deployment is
 * therefore safe, and it can never overwrite an administrator's later edits.
 *
 * Usage: npm run db:seed
 */
import pg from "pg";
import { catalogue } from "../src/lib/catalogue.ts";
import { enPagesA } from "../src/i18n/dictionaries/en-pages-a.ts";
import { frPagesA } from "../src/i18n/dictionaries/fr-pages-a.ts";
import { loadEnv, requireDatabaseUrl } from "./_env.mjs";

/** Same slug rule the website uses (src/lib/catalogue-query.ts). */
function slugify(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

loadEnv();
const client = new pg.Client({ connectionString: requireDatabaseUrl() });
await client.connect();

const created = { categories: 0, groups: 0, products: 0 };
const existing = { categories: 0, groups: 0, products: 0 };

await client.query("BEGIN");

try {
  for (const [categoryIndex, category] of catalogue.entries()) {
    const descriptionEn = enPagesA.products.categoryIntro[category.slug] ?? "";
    const descriptionFr = frPagesA.products.categoryIntro[category.slug] ?? "";

    const insertedCategory = await client.query(
      `INSERT INTO categories (slug, name_en, name_fr, description_en, description_fr, sort_order)
       VALUES ($1, $2, $3, $4, $5, $6)
       ON CONFLICT (slug) DO NOTHING
       RETURNING id`,
      [
        category.slug,
        category.name.en,
        category.name.fr,
        descriptionEn,
        descriptionFr,
        categoryIndex,
      ],
    );

    let categoryId = insertedCategory.rows[0]?.id;
    if (categoryId) {
      created.categories += 1;
    } else {
      existing.categories += 1;
      const found = await client.query("SELECT id FROM categories WHERE slug = $1", [category.slug]);
      categoryId = found.rows[0].id;
    }

    for (const [groupIndex, group] of category.groups.entries()) {
      const groupSlug = slugify(group.name);

      const insertedGroup = await client.query(
        `INSERT INTO product_groups (category_id, slug, name, sort_order)
         VALUES ($1, $2, $3, $4)
         ON CONFLICT (category_id, slug) DO NOTHING
         RETURNING id`,
        [categoryId, groupSlug, group.name, groupIndex],
      );

      let groupId = insertedGroup.rows[0]?.id;
      if (groupId) {
        created.groups += 1;
      } else {
        existing.groups += 1;
        const found = await client.query(
          "SELECT id FROM product_groups WHERE category_id = $1 AND slug = $2",
          [categoryId, groupSlug],
        );
        groupId = found.rows[0].id;
      }

      for (const [productIndex, product] of group.products.entries()) {
        const insertedProduct = await client.query(
          `INSERT INTO products
             (category_id, group_id, slug, name, packaging_fr, packaging_en, unit, sort_order)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
           ON CONFLICT (category_id, slug) DO NOTHING
           RETURNING id`,
          [
            categoryId,
            groupId,
            slugify(product.name),
            product.name,
            product.packaging ?? null,
            product.packagingEn ?? product.packaging ?? null,
            product.unit ?? null,
            productIndex,
          ],
        );

        if (insertedProduct.rowCount) created.products += 1;
        else existing.products += 1;
      }
    }
  }

  await client.query("COMMIT");
} catch (error) {
  await client.query("ROLLBACK");
  console.error("Seed failed:", error instanceof Error ? error.message : error);
  await client.end();
  process.exit(1);
}

// --- Verify against the catalogue tally -----------------------------------
const totals = await client.query(`
  SELECT
    (SELECT count(*)::int FROM categories)     AS categories,
    (SELECT count(*)::int FROM product_groups) AS groups,
    (SELECT count(*)::int FROM products)       AS products
`);

console.log(`created  categories=${created.categories} groups=${created.groups} products=${created.products}`);
console.log(`existing categories=${existing.categories} groups=${existing.groups} products=${existing.products}`);
console.log(`totals   categories=${totals.rows[0].categories} groups=${totals.rows[0].groups} products=${totals.rows[0].products}`);

// The four client-confirmed packaging values must be present in the database.
const corrections = await client.query(`
  SELECT slug, packaging_fr, packaging_en
  FROM products
  WHERE slug IN ('benzoate', 'xanthan-gum', 'cmc', 'amidon-de-mais')
  ORDER BY slug
`);

for (const row of corrections.rows) {
  console.log(`packaging ${row.slug.padEnd(14)} fr="${row.packaging_fr}" en="${row.packaging_en}"`);
}

const expected = { categories: 7, groups: 24, products: 48 };
const ok =
  totals.rows[0].categories === expected.categories &&
  totals.rows[0].groups === expected.groups &&
  totals.rows[0].products === expected.products &&
  corrections.rowCount === 4 &&
  corrections.rows.every((row) => row.packaging_fr && row.packaging_en);

await client.end();

console.log(ok ? "\nRESULT: seeded catalogue matches the verified tally." : "\nRESULT: MISMATCH — investigate.");
process.exitCode = ok ? 0 : 1;
