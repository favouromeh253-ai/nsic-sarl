import type { Db } from "../db/types";
import { slugify } from "../slug";
import type { FieldErrors } from "./validation";
import type { CategoryWrite, DeleteOutcome } from "./categories";

/** Product-group administration. Group headings are catalogue source text. */

export type GroupInput = {
  readonly categoryId: string;
  readonly name: string;
  readonly sortOrder: number;
  readonly isPublished: boolean;
};

export function validateGroupInput(raw: {
  categoryId?: unknown;
  name?: unknown;
  sortOrder?: unknown;
  isPublished?: unknown;
}):
  | { readonly ok: true; readonly value: GroupInput }
  | { readonly ok: false; readonly errors: FieldErrors } {
  const errors: FieldErrors = {};
  const name = typeof raw.name === "string" ? raw.name.trim().slice(0, 160) : "";
  const categoryId = typeof raw.categoryId === "string" ? raw.categoryId.trim().slice(0, 64) : "";

  if (!name) errors.name = "required";
  if (!categoryId) errors.categoryId = "required";
  if (Object.keys(errors).length > 0) return { ok: false, errors };

  const parsedOrder = Number(
    typeof raw.sortOrder === "string" && raw.sortOrder.trim() ? raw.sortOrder : "0",
  );

  return {
    ok: true,
    value: {
      categoryId,
      name,
      sortOrder: Number.isFinite(parsedOrder)
        ? Math.min(Math.max(Math.trunc(parsedOrder), 0), 9999)
        : 0,
      isPublished:
        raw.isPublished === "on" || raw.isPublished === "true" || raw.isPublished === true,
    },
  };
}

export type GroupRecord = {
  readonly id: string;
  readonly category_id: string;
  readonly category_name_en: string;
  readonly category_name_fr: string;
  readonly slug: string;
  readonly name: string;
  readonly sort_order: number;
  readonly is_published: boolean;
  readonly product_count: number;
};

export async function listGroups(
  db: Db,
  options: { readonly categoryId?: string } = {},
): Promise<GroupRecord[]> {
  const params: unknown[] = [];
  let where = "";
  if (options.categoryId) {
    params.push(options.categoryId);
    where = "WHERE g.category_id = $1";
  }

  const result = await db.query<GroupRecord>(
    `SELECT g.id, g.category_id, g.slug, g.name, g.sort_order, g.is_published,
            c.name_en AS category_name_en, c.name_fr AS category_name_fr,
            (SELECT count(*)::int FROM products p WHERE p.group_id = g.id) AS product_count
       FROM product_groups g
       JOIN categories c ON c.id = g.category_id
       ${where}
      ORDER BY c.sort_order, g.sort_order, g.name`,
    params,
  );
  return result.rows;
}

export async function getGroupById(db: Db, id: string): Promise<GroupRecord | null> {
  const result = await db.query<GroupRecord>(
    `SELECT g.id, g.category_id, g.slug, g.name, g.sort_order, g.is_published,
            c.name_en AS category_name_en, c.name_fr AS category_name_fr,
            (SELECT count(*)::int FROM products p WHERE p.group_id = g.id) AS product_count
       FROM product_groups g
       JOIN categories c ON c.id = g.category_id
      WHERE g.id = $1`,
    [id],
  );
  return result.rows[0] ?? null;
}

export async function createGroup(db: Db, input: GroupInput): Promise<CategoryWrite> {
  const category = await db.query("SELECT 1 FROM categories WHERE id = $1", [input.categoryId]);
  if (category.rows.length === 0) return { ok: false, reason: "not-found" };

  const slug = slugify(input.name);
  const existing = await db.query(
    "SELECT 1 FROM product_groups WHERE category_id = $1 AND slug = $2",
    [input.categoryId, slug],
  );
  if (existing.rows.length > 0) return { ok: false, reason: "duplicate" };

  const result = await db.query<{ id: string }>(
    `INSERT INTO product_groups (category_id, slug, name, sort_order, is_published)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING id`,
    [input.categoryId, slug, input.name, input.sortOrder, input.isPublished],
  );
  const row = result.rows[0];
  if (!row) throw new Error("Group insert returned no row");
  return { ok: true, id: row.id };
}

export async function updateGroup(
  db: Db,
  id: string,
  input: GroupInput,
): Promise<CategoryWrite> {
  const current = await getGroupById(db, id);
  if (!current) return { ok: false, reason: "not-found" };

  const nextSlug = slugify(input.name);
  const duplicate = await db.query(
    "SELECT 1 FROM product_groups WHERE category_id = $1 AND slug = $2 AND id <> $3",
    [input.categoryId, nextSlug, id],
  );
  if (duplicate.rows.length > 0) return { ok: false, reason: "duplicate" };

  // A group cannot move to a category that does not exist.
  if (input.categoryId !== current.category_id) {
    const category = await db.query("SELECT 1 FROM categories WHERE id = $1", [input.categoryId]);
    if (category.rows.length === 0) return { ok: false, reason: "not-found" };

    // Moving a group would leave its products pointing at a mismatched category.
    const products = await db.query("SELECT 1 FROM products WHERE group_id = $1 LIMIT 1", [id]);
    if (products.rows.length > 0) return { ok: false, reason: "duplicate" };
  }

  await db.query(
    `UPDATE product_groups
        SET category_id = $2, slug = $3, name = $4, sort_order = $5, is_published = $6
      WHERE id = $1`,
    [id, input.categoryId, nextSlug, input.name, input.sortOrder, input.isPublished],
  );
  return { ok: true, id };
}

/** A group that still holds products is never deleted silently. */
export async function deleteGroup(db: Db, id: string): Promise<DeleteOutcome> {
  const inUse = await db.query(
    "SELECT count(*)::int AS products FROM products WHERE group_id = $1",
    [id],
  );
  const row = inUse.rows[0] as { products?: number } | undefined;
  if ((row?.products ?? 0) > 0) return { ok: false, reason: "not-empty" };

  const deleted = await db.query("DELETE FROM product_groups WHERE id = $1 RETURNING id", [id]);
  return deleted.rows.length > 0 ? { ok: true } : { ok: false, reason: "not-found" };
}
