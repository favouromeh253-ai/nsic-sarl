import type { Db } from "../db/types";
import { slugify } from "../slug";
import type { FieldErrors } from "./validation";

/** Category and product-group administration. */

function text(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/\r\n/g, "\n").trim().slice(0, max);
}

export type CategoryInput = {
  readonly nameEn: string;
  readonly nameFr: string;
  readonly descriptionEn: string;
  readonly descriptionFr: string;
  readonly sortOrder: number;
  readonly isPublished: boolean;
};

export function validateCategoryInput(raw: {
  nameEn?: unknown;
  nameFr?: unknown;
  descriptionEn?: unknown;
  descriptionFr?: unknown;
  sortOrder?: unknown;
  isPublished?: unknown;
}):
  | { readonly ok: true; readonly value: CategoryInput }
  | { readonly ok: false; readonly errors: FieldErrors } {
  const errors: FieldErrors = {};
  const nameEn = text(raw.nameEn, 120);
  const nameFr = text(raw.nameFr, 120);
  if (!nameEn) errors.nameEn = "required";
  if (!nameFr) errors.nameFr = "required";
  if (Object.keys(errors).length > 0) return { ok: false, errors };

  const parsedOrder = Number(text(raw.sortOrder ?? "0", 10) || "0");
  return {
    ok: true,
    value: {
      nameEn,
      nameFr,
      descriptionEn: text(raw.descriptionEn, 1000),
      descriptionFr: text(raw.descriptionFr, 1000),
      sortOrder: Number.isFinite(parsedOrder)
        ? Math.min(Math.max(Math.trunc(parsedOrder), 0), 9999)
        : 0,
      isPublished:
        raw.isPublished === "on" || raw.isPublished === "true" || raw.isPublished === true,
    },
  };
}

export type CategoryRecord = {
  readonly id: string;
  readonly slug: string;
  readonly name_en: string;
  readonly name_fr: string;
  readonly description_en: string;
  readonly description_fr: string;
  readonly sort_order: number;
  readonly is_published: boolean;
  readonly product_count: number;
};

export async function listCategories(db: Db): Promise<CategoryRecord[]> {
  const result = await db.query<CategoryRecord>(
    `SELECT c.id, c.slug, c.name_en, c.name_fr, c.description_en, c.description_fr,
            c.sort_order, c.is_published,
            (SELECT count(*)::int FROM products p WHERE p.category_id = c.id) AS product_count
       FROM categories c
      ORDER BY c.sort_order, c.name_en`,
  );
  return result.rows;
}

export async function getCategoryById(db: Db, id: string): Promise<CategoryRecord | null> {
  const result = await db.query<CategoryRecord>(
    `SELECT c.id, c.slug, c.name_en, c.name_fr, c.description_en, c.description_fr,
            c.sort_order, c.is_published,
            (SELECT count(*)::int FROM products p WHERE p.category_id = c.id) AS product_count
       FROM categories c WHERE c.id = $1`,
    [id],
  );
  return result.rows[0] ?? null;
}

export type CategoryWrite =
  | { readonly ok: true; readonly id: string }
  | { readonly ok: false; readonly reason: "duplicate" | "not-found" };

export async function createCategory(db: Db, input: CategoryInput): Promise<CategoryWrite> {
  const slug = slugify(input.nameEn);
  if (!slug) return { ok: false, reason: "duplicate" };

  const existing = await db.query("SELECT 1 FROM categories WHERE slug = $1", [slug]);
  if (existing.rows.length > 0) return { ok: false, reason: "duplicate" };

  const result = await db.query<{ id: string }>(
    `INSERT INTO categories (slug, name_en, name_fr, description_en, description_fr, sort_order, is_published)
     VALUES ($1, $2, $3, $4, $5, $6, $7)
     RETURNING id`,
    [
      slug,
      input.nameEn,
      input.nameFr,
      input.descriptionEn,
      input.descriptionFr,
      input.sortOrder,
      input.isPublished,
    ],
  );
  const row = result.rows[0];
  if (!row) throw new Error("Category insert returned no row");
  return { ok: true, id: row.id };
}

export async function updateCategory(
  db: Db,
  id: string,
  input: CategoryInput,
): Promise<CategoryWrite> {
  const current = await getCategoryById(db, id);
  if (!current) return { ok: false, reason: "not-found" };

  const nextSlug = slugify(input.nameEn);
  const duplicate = await db.query("SELECT 1 FROM categories WHERE slug = $1 AND id <> $2", [
    nextSlug,
    id,
  ]);
  if (duplicate.rows.length > 0) return { ok: false, reason: "duplicate" };

  await db.query(
    `UPDATE categories
        SET slug = $2, name_en = $3, name_fr = $4, description_en = $5,
            description_fr = $6, sort_order = $7, is_published = $8
      WHERE id = $1`,
    [
      id,
      nextSlug,
      input.nameEn,
      input.nameFr,
      input.descriptionEn,
      input.descriptionFr,
      input.sortOrder,
      input.isPublished,
    ],
  );
  return { ok: true, id };
}

export type DeleteOutcome =
  | { readonly ok: true }
  | { readonly ok: false; readonly reason: "not-found" | "not-empty" };

/** A category that still holds products is never deleted silently. */
export async function deleteCategory(db: Db, id: string): Promise<DeleteOutcome> {
  const inUse = await db.query(
    `SELECT
       (SELECT count(*)::int FROM products WHERE category_id = $1) AS products,
       (SELECT count(*)::int FROM product_groups WHERE category_id = $1) AS groups`,
    [id],
  );
  const row = inUse.rows[0] as { products?: number; groups?: number } | undefined;
  if (!row) return { ok: false, reason: "not-found" };
  if ((row.products ?? 0) > 0 || (row.groups ?? 0) > 0) {
    return { ok: false, reason: "not-empty" };
  }

  const deleted = await db.query("DELETE FROM categories WHERE id = $1 RETURNING id", [id]);
  return deleted.rows.length > 0 ? { ok: true } : { ok: false, reason: "not-found" };
}
