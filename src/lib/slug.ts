/**
 * URL-safe slug, shared by the public site, the seed script and the admin.
 *
 * Kept dependency-free so it can be unit-tested directly with `node --test`.
 */
export function slugify(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
