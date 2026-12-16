/**
 * Ground-truth verification of the catalogue.
 *
 * Unlike count-catalogue.mjs (which parses text), this IMPORTS the real module
 * and walks the live data structure, so it cannot be fooled by formatting.
 * Requires Node >= 22.18 / 23 for native TypeScript type stripping.
 */
import { catalogue } from "../src/lib/catalogue.ts";

let groups = 0;
let products = 0;
const seen = new Set();

for (const category of catalogue) {
  if (seen.has(category.slug)) throw new Error(`Duplicate slug: ${category.slug}`);
  seen.add(category.slug);

  let catProducts = 0;
  for (const group of category.groups) {
    groups++;
    catProducts += group.products.length;
    for (const p of group.products) {
      if (!p.name || typeof p.name !== "string") {
        throw new Error(`Product without a name in ${category.slug}`);
      }
    }
  }
  products += catProducts;
  console.log(
    `${category.slug.padEnd(22)} groups=${String(category.groups.length).padStart(2)} products=${String(catProducts).padStart(2)}`,
  );
}

console.log(`\ncategories=${catalogue.length} groups=${groups} products=${products}`);

const EXPECTED = { categories: 7, groups: 24, products: 48 };
const ok =
  catalogue.length === EXPECTED.categories &&
  groups === EXPECTED.groups &&
  products === EXPECTED.products;

console.log(
  ok ? "\nRESULT: MATCHES the PDF tally." : "\nRESULT: MISMATCH — investigate.",
);
process.exitCode = ok ? 0 : 1;
