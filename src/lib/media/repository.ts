import type { Db } from "../db/types";

/** Media library data access. Bytes live in the storage driver, never here. */

export type MediaRecord = {
  readonly id: string;
  readonly storage_key: string;
  readonly original_name: string;
  readonly mime_type: string;
  readonly byte_size: number;
  readonly width: number | null;
  readonly height: number | null;
  readonly alt_en: string;
  readonly alt_fr: string;
  readonly credit: string;
  readonly source_url: string | null;
  readonly licence: string;
  readonly created_at: Date;
  readonly usage_count: number;
};

export type NewMedia = {
  readonly storageKey: string;
  readonly originalName: string;
  readonly mimeType: string;
  readonly byteSize: number;
  readonly width: number | null;
  readonly height: number | null;
  readonly altEn: string;
  readonly altFr: string;
  readonly credit: string;
  readonly sourceUrl: string | null;
  readonly licence: string;
  readonly createdBy: string;
};

export async function listMedia(
  db: Db,
  options: { readonly search?: string; readonly limit?: number } = {},
): Promise<MediaRecord[]> {
  const params: unknown[] = [];
  let where = "";

  if (options.search) {
    params.push(`%${options.search.replace(/[%_]/g, "")}%`);
    where = `WHERE (m.original_name ILIKE $1 OR m.alt_en ILIKE $1 OR m.alt_fr ILIKE $1 OR m.credit ILIKE $1)`;
  }

  params.push(Math.min(Math.max(options.limit ?? 200, 1), 500));

  const result = await db.query<MediaRecord>(
    `SELECT m.*,
            (SELECT count(*)::int FROM product_media pm WHERE pm.media_id = m.id) AS usage_count
       FROM media m
       ${where}
      ORDER BY m.created_at DESC
      LIMIT $${params.length}`,
    params,
  );
  return result.rows;
}

export async function getMedia(db: Db, id: string): Promise<MediaRecord | null> {
  const result = await db.query<MediaRecord>(
    `SELECT m.*,
            (SELECT count(*)::int FROM product_media pm WHERE pm.media_id = m.id) AS usage_count
       FROM media m WHERE m.id = $1`,
    [id],
  );
  return result.rows[0] ?? null;
}

export async function createMedia(db: Db, input: NewMedia): Promise<MediaRecord> {
  const result = await db.query<MediaRecord>(
    `INSERT INTO media
       (storage_key, original_name, mime_type, byte_size, width, height,
        alt_en, alt_fr, credit, source_url, licence, created_by)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)
     RETURNING *, 0 AS usage_count`,
    [
      input.storageKey,
      input.originalName,
      input.mimeType,
      input.byteSize,
      input.width,
      input.height,
      input.altEn,
      input.altFr,
      input.credit,
      input.sourceUrl,
      input.licence,
      input.createdBy,
    ],
  );
  const row = result.rows[0];
  if (!row) throw new Error("Media insert returned no row");
  return row;
}

export async function updateMediaMeta(
  db: Db,
  id: string,
  input: { altEn: string; altFr: string; credit: string; licence: string },
): Promise<void> {
  await db.query(
    "UPDATE media SET alt_en = $2, alt_fr = $3, credit = $4, licence = $5 WHERE id = $1",
    [id, input.altEn, input.altFr, input.credit, input.licence],
  );
}

export type DeleteResult =
  | { readonly ok: true; readonly storageKey: string }
  | { readonly ok: false; readonly reason: "not-found" | "in-use" };

export async function deleteMedia(db: Db, id: string): Promise<DeleteResult> {
  const existing = await getMedia(db, id);
  if (!existing) return { ok: false, reason: "not-found" };
  if (existing.usage_count > 0) return { ok: false, reason: "in-use" };

  await db.query("DELETE FROM media WHERE id = $1", [id]);
  return { ok: true, storageKey: existing.storage_key };
}

/** Attach a library asset to a product (optionally as its primary image). */
export async function attachMedia(
  db: Db,
  productId: string,
  mediaId: string,
  options: { readonly primary?: boolean } = {},
): Promise<boolean> {
  const product = await db.query("SELECT 1 FROM products WHERE id = $1", [productId]);
  if (product.rows.length === 0) return false;
  const media = await db.query("SELECT 1 FROM media WHERE id = $1", [mediaId]);
  if (media.rows.length === 0) return false;

  if (options.primary) {
    await db.query("UPDATE product_media SET is_primary = false WHERE product_id = $1", [
      productId,
    ]);
  }

  await db.query(
    `INSERT INTO product_media (product_id, media_id, is_primary, sort_order)
     VALUES ($1, $2, $3,
             (SELECT COALESCE(max(sort_order), 0) + 1 FROM product_media WHERE product_id = $1))
     ON CONFLICT (product_id, media_id) DO UPDATE SET is_primary = EXCLUDED.is_primary`,
    [productId, mediaId, options.primary === true],
  );
  return true;
}

export async function detachMedia(db: Db, productId: string, mediaId: string): Promise<void> {
  await db.query("DELETE FROM product_media WHERE product_id = $1 AND media_id = $2", [
    productId,
    mediaId,
  ]);
}

export async function setPrimaryMedia(
  db: Db,
  productId: string,
  mediaId: string,
): Promise<void> {
  await db.query("UPDATE product_media SET is_primary = false WHERE product_id = $1", [productId]);
  await db.query(
    "UPDATE product_media SET is_primary = true WHERE product_id = $1 AND media_id = $2",
    [productId, mediaId],
  );
}

export type ProductMediaRow = MediaRecord & {
  readonly is_primary: boolean;
  readonly sort_order: number;
};

export async function listProductMedia(db: Db, productId: string): Promise<ProductMediaRow[]> {
  const result = await db.query<ProductMediaRow>(
    `SELECT m.*, pm.is_primary, pm.sort_order,
            (SELECT count(*)::int FROM product_media x WHERE x.media_id = m.id) AS usage_count
       FROM product_media pm
       JOIN media m ON m.id = pm.media_id
      WHERE pm.product_id = $1
      ORDER BY pm.is_primary DESC, pm.sort_order, m.created_at`,
    [productId],
  );
  return result.rows;
}

/** Primary image per product, keyed by product id — used by the public catalogue. */
export async function primaryImageMap(
  db: Db,
): Promise<Map<string, { storageKey: string; altEn: string; altFr: string }>> {
  const result = await db.query<{
    product_id: string;
    storage_key: string;
    alt_en: string;
    alt_fr: string;
  }>(
    `SELECT pm.product_id, m.storage_key, m.alt_en, m.alt_fr
       FROM product_media pm
       JOIN media m ON m.id = pm.media_id
      WHERE pm.is_primary`,
  );

  return new Map(
    result.rows.map((row) => [
      row.product_id,
      { storageKey: row.storage_key, altEn: row.alt_en, altFr: row.alt_fr },
    ]),
  );
}
