/**
 * Bracket-aware count of the catalogue, to reconcile the transcription against
 * the client PDF. Counts products inside each `products: [...]` block so that
 * inline one-liner groups are not double-counted.
 */
import fs from "node:fs";

const src = fs.readFileSync("src/lib/catalogue.ts", "utf8");
const parts = src.split(/^ {2}\{\s*$/m).slice(1);

let totalGroups = 0;
let totalProducts = 0;

for (const part of parts) {
  const slug = (part.match(/slug: "([^"]+)"/) ?? [])[1];
  if (!slug) continue;

  const groups = (part.match(/^ {6}\{/gm) ?? []).length;
  let products = 0;
  for (const block of part.matchAll(/products:\s*\[([^\]]*)\]/g)) {
    products += (block[1].match(/\{ name: "/g) ?? []).length;
  }

  totalGroups += groups;
  totalProducts += products;
  console.log(
    `${slug.padEnd(22)} groups=${String(groups).padStart(2)} products=${String(products).padStart(2)}`,
  );
}

console.log(`\ncategories=${parts.length} groups=${totalGroups} products=${totalProducts}`);
