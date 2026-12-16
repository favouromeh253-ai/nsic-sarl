import type { Db } from "../db/types";
import { slugify } from "../slug";
import type { FieldErrors } from "./validation";

/**
 * Product administration.
 *
 * Product names come from the client's catalogue and are kept verbatim; the
 * admin edits descriptions, packaging, grouping, ordering and publication, but
 * the code never invents specifications.
 */

export type ProductInput = {
  readonly name: string;
  readonly categoryId: string;
  readonly groupId: string;
  readonly descriptionEn: string;
  readonly descriptionFr: string;
  readonly packagingEn: string | null;
  readonly packagingFr: string | null;
  readonly unit: string | null;
  readonly isPublished: boolean;
  readonly sortOrder: number;
};

export type ProductValidation =
  | { readonly ok: true; readonly value: ProductInput }
  | { readonly ok: false; readonly errors: FieldErrors };

function text(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/\r\n/g, "\n").trim().slice(0, max);
}

function optionalText(value: unknown, max: number): string | null {
  const cleaned = text(value, max);
  return cleaned.length > 0 ? cleaned : null;
}

export function validateProductInput(raw: {
  name?: unknown;
  categoryId?: unknown;
  groupId?: unknown;
  descriptionEn?: unknown;
  descriptionFr?: unknown;
  packagingEn?: unknown;
  packagingFr?: unknown;
  unit?: unknown;
  isPublished?: unknown;
  sortOrder?: unknown;
}): ProductValidation {
  const errors: FieldErrors = {};

  const name = text(raw.name, 160);
  const categoryId = text(raw.categoryId, 64);
  const groupId = text(raw.groupId, 64);

  if (!name) errors.name = "required";
  if (!categoryId) errors.categoryId = "required";
  if (!groupId) errors.groupId = "required";

  const sortOrderRaw = Number(text(raw.sortOrder ?? "0", 10) || "0");
  const sortOrder = Number.isFinite(sortOrderRaw)
    ? Math.min(Math.max(Math.trunc(sortOrderRaw), 0), 9999)
    : 0;

  if (Object.keys(errors).length > 0) return { ok: false, errors };

  return {
    ok: true,
    value: {
      name,
      categoryId,
      groupId,
      descriptionEn: text(raw.descriptionEn, 4000),
      descriptionFr: text(raw.descriptionFr, 4000),
      packagingEn: optionalText(raw.packagingEn, 160),
      packagingFr: optionalText(raw.packagingFr, 160),
      unit: optionalText(raw.unit, 60),
      isPublished: raw.isPublished === "on" || raw.isPublished === "true" || raw.isPublished === true,
      sortOrder,
    },
  };
}

export type WriteResult =
  | { readonly ok: true; readonly id: string }
  | { readonly ok: false; readonly reason: "duplicate" | "group-mismatch" | "not-found" };

export type AdminProductRow = {
  readonly id: string;
  readonly name: string;
  readonly slug: string;
  readonly category_id: string;
  readonly category_name_en: string;
  readonly category_name_fr: string;
  readonly category_slug: string;
  readonly group_id: string;
  readonly group_name: string;
  readonly packaging_fr: string | null;
  readonly packaging_en: string | null;
  readonly unit: string | null;
  readonly is_published: boolean;
  readonly sort_order: number;
  readonly updated_at: Date;
};

export async function listProducts(
  db: Db,
  options: {
    readonly search?: string;
    readonly categoryId?: string;
    readonly groupId?: string;
    readonly limit?: number;
  } = {},
): Promise<AdminProductRow[]> {
  const conditions: string[] = [];
  const params: unknown[] = [];

  if (options.categoryId) {
    params.push(options.categoryId);
    conditions.push(`p.category_id = $${params.length}`);
  }
  if (options.groupId) {
    params.push(options.groupId);
    conditions.push(`p.group_id = $${params.length}`);
  }
  if (options.search) {
    params.push(`%${options.search.replace(/[%_]/g, "")}%`);
    const i = params.length;
    conditions.push(`(p.name ILIKE $${i} OR p.slug ILIKE $${i})`);
  }

  const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
  const limit = Math.min(Math.max(options.limit ?? 500, 1), 1000);
  params.push(limit);

  const result = await db.query<AdminProductRow>(
    `SELECT p.id, p.name, p.slug, p.category_id, p.group_id, p.packaging_fr,
            p.packaging_en, p.unit, p.is_published, p.sort_order, p.updated_at,
            c.name_en AS category_name_en, c.name_fr AS category_name_fr, c.slug AS category_slug,
            g.name AS group_name
       FROM products p
       JOIN categories c ON c.id = p.category_id
       JOIN product_groups g ON g.id = p.group_id
       ${where}
      ORDER BY c.sort_order, g.sort_order, p.sort_order, p.name
      LIMIT $${params.length}`,
    params,
  );
  return result.rows;
}

export type AdminProductDetail = AdminProductRow & {
  readonly description_en: string;
  readonly description_fr: string;
};

export async function getProductById(db: Db, id: string): Promise<AdminProductDetail | null> {
  const result = await db.query<AdminProductDetail>(
    `SELECT p.*, c.name_en AS category_name_en, c.name_fr AS category_name_fr,
            c.slug AS category_slug, g.name AS group_name
       FROM products p
       JOIN categories c ON c.id = p.category_id
       JOIN product_groups g ON g.id = p.group_id
      WHERE p.id = $1`,
    [id],
  );
  return result.rows[0] ?? null;
}

async function groupBelongsToCategory(
  db: Db,
  groupId: string,
  categoryId: string,
): Promise<boolean> {
  const result = await db.query(
    "SELECT 1 FROM product_groups WHERE id = $1 AND category_id = $2",
    [groupId, categoryId],
  );
  return result.rows.length > 0;
}

export async function createProduct(db: Db, input: ProductInput): Promise<WriteResult> {
  if (!(await groupBelongsToCategory(db, input.groupId, input.categoryId))) {
    return { ok: false, reason: "group-mismatch" };
  }

  const slug = slugify(input.name);
  const existing = await db.query(
    "SELECT 1 FROM products WHERE category_id = $1 AND slug = $2",
    [input.categoryId, slug],
  );
  if (existing.rows.length > 0) return { ok: false, reason: "duplicate" };

  const result = await db.query<{ id: string }>(
    `INSERT INTO products
       (category_id, group_id, slug, name, description_en, description_fr,
        packaging_en, packaging_fr, unit, is_published, sort_order)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
     RETURNING id`,
    [
      input.categoryId,
      input.groupId,
      slug,
      input.name,
      input.descriptionEn,
      input.descriptionFr,
      input.packagingEn,
      input.packagingFr,
      input.unit,
      input.isPublished,
      input.sortOrder,
    ],
  );

  const row = result.rows[0];
  if (!row) throw new Error("Product insert returned no row");
  return { ok: true, id: row.id };
}

export async function updateProduct(
  db: Db,
  id: string,
  input: ProductInput,
): Promise<WriteResult> {
  const current = await getProductById(db, id);
  if (!current) return { ok: false, reason: "not-found" };

  if (!(await groupBelongsToCategory(db, input.groupId, input.categoryId))) {
    return { ok: false, reason: "group-mismatch" };
  }

  const nextSlug = slugify(input.name);
  const duplicate = await db.query(
    "SELECT 1 FROM products WHERE category_id = $1 AND slug = $2 AND id <> $3",
    [input.categoryId, nextSlug, id],
  );
  if (duplicate.rows.length > 0) return { ok: false, reason: "duplicate" };

  await db.query(
    `UPDATE products
        SET category_id = $2, group_id = $3, slug = $4, name = $5,
            description_en = $6, description_fr = $7,
            packaging_en = $8, packaging_fr = $9, unit = $10,
            is_published = $11, sort_order = $12
      WHERE id = $1`,
    [
      id,
      input.categoryId,
      input.groupId,
      nextSlug,
      input.name,
      input.descriptionEn,
      input.descriptionFr,
      input.packagingEn,
      input.packagingFr,
      input.unit,
      input.isPublished,
      input.sortOrder,
    ],
  );

  return { ok: true, id };
}

export async function setProductPublished(
  db: Db,
  id: string,
  isPublished: boolean,
): Promise<boolean> {
  const result = await db.query(
    "UPDATE products SET is_published = $2 WHERE id = $1 RETURNING id",
    [id, isPublished],
  );
  return result.rows.length > 0;
}

/**
 * Delete a product. Images cascade; documents keep existing with a null
 * product reference. Callers must confirm first.
 */
export async function deleteProduct(db: Db, id: string): Promise<boolean> {
  const result = await db.query("DELETE FROM products WHERE id = $1 RETURNING id", [id]);
  return result.rows.length > 0;
}
