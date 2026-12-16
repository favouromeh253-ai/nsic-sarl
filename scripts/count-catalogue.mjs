/**
 * Bracket-aware count of the catalogue, to reconcile the transcription against
 * the client PDF.
 *
 * This deliberately does NOT rely on line layout. Prettier reflows arrays
 * between multi-line and inline form, which silently broke an earlier
 * line-oriented version (it under-counted inline one-liner groups). Instead we
 * scan for each `products: [...]` and walk to its matching `]` with a
 * depth-aware scan that skips string literals, then count the product objects
 * inside that exact span.
 *
 * Structure counts use the same brace-scanning approach:
 *   categories = number of `groups: [` arrays
 *   groups     = number of `products: [` arrays (one per group)
 */
import fs from "node:fs";

const src = fs.readFileSync("src/lib/catalogue.ts", "utf8");

// Drop the type declarations so `readonly products: ...` is not counted.
const body = src.slice(src.indexOf("export const catalogue"));

/** Index of the bracket matching the one at `open`, skipping string literals. */
function matchBracket(text, open) {
  const pairs = { "[": "]", "{": "}" };
  const stack = [];
  let inString = null;
  for (let i = open; i < text.length; i++) {
    const ch = text[i];
    if (inString) {
      if (ch === "\\") i++;
      else if (ch === inString) inString = null;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === "`") inString = ch;
    else if (pairs[ch]) stack.push(pairs[ch]);
    else if (ch === "]" || ch === "}") {
      if (stack.pop() !== ch) throw new Error(`Unbalanced bracket at index ${i}`);
      if (stack.length === 0) return i;
    }
  }
  throw new Error(`No matching bracket for index ${open}`);
}

/** Spans of every `key: [ ... ]` array in the text. */
function arraySpans(text, key) {
  const spans = [];
  const re = new RegExp(`\\b${key}:\\s*\\[`, "g");
  let m;
  while ((m = re.exec(text)) !== null) {
    const open = m.index + m[0].length - 1;
    const close = matchBracket(text, open);
    spans.push([open, close]);
  }
  return spans;
}

const groupsSpans = arraySpans(body, "groups");
const productsSpans = arraySpans(body, "products");

// Attribute each products array to the category whose groups array contains it.
const perCategory = new Map();
let totalProducts = 0;
for (const [open, close] of productsSpans) {
  const count = (body.slice(open, close + 1).match(/\{\s*name:/g) ?? []).length;
  totalProducts += count;
  const owner = groupsSpans.find(([gOpen, gClose]) => open > gOpen && close < gClose);
  const key = owner ? owner[0] : -1;
  perCategory.set(key, (perCategory.get(key) ?? 0) + count);
}

// Category slug for reporting, taken from the object that owns each groups array.
const slugAt = (index) => {
  const before = body.slice(0, index);
  const slugs = [...before.matchAll(/slug:\s*"([^"]+)"/g)];
  return slugs.length ? slugs[slugs.length - 1][1] : "(unknown)";
};

let totalGroups = 0;
for (const [gOpen] of groupsSpans) {
  const groups = productsSpans.filter(
    ([o]) => o > gOpen && o < matchBracket(body, gOpen),
  );
  totalGroups += groups.length;
  const products = perCategory.get(gOpen) ?? 0;
  console.log(
    `${slugAt(gOpen).padEnd(22)} groups=${String(groups.length).padStart(2)} products=${String(products).padStart(2)}`,
  );
}

console.log(
  `\ncategories=${groupsSpans.length} groups=${totalGroups} products=${totalProducts}`,
);
