import type { Db } from "../db/types";
import {
  makeReference,
  type EnquiryInput,
  type EnquiryKind,
  type EnquiryStatus,
} from "./validation";

/**
 * Enquiry data access.
 *
 * A stored enquiry is a *request* — status tracks how it is being handled. The
 * code never labels one "quoted": issuing a quotation is a separate, human act.
 */

export type EnquiryRecord = {
  readonly id: string;
  readonly kind: EnquiryKind;
  readonly reference: string;
  readonly full_name: string;
  readonly company: string | null;
  readonly email: string;
  readonly phone: string | null;
  readonly subject: string | null;
  readonly message: string;
  readonly product_interest: string | null;
  readonly quantity: string | null;
  readonly packaging_preference: string | null;
  readonly locale: "en" | "fr";
  readonly status: EnquiryStatus;
  readonly created_at: Date;
  readonly updated_at: Date;
};

export async function createEnquiry(
  db: Db,
  input: EnquiryInput,
): Promise<{ id: string; reference: string }> {
  const reference = makeReference(input.kind);

  const result = await db.query<{ id: string; reference: string }>(
    `INSERT INTO enquiries
       (kind, reference, full_name, company, email, phone, subject, message,
        product_interest, quantity, packaging_preference, locale)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
     RETURNING id, reference`,
    [
      input.kind,
      reference,
      input.fullName,
      input.company || null,
      input.email,
      input.phone || null,
      input.subject || null,
      input.message,
      input.productInterest || null,
      input.quantity || null,
      input.packagingPreference || null,
      input.locale,
    ],
  );

  const row = result.rows[0];
  if (!row) throw new Error("Enquiry insert returned no row");
  return row;
}

export async function listEnquiries(
  db: Db,
  options: {
    readonly kind?: EnquiryKind;
    readonly status?: EnquiryStatus;
    readonly search?: string;
    readonly limit?: number;
  } = {},
): Promise<EnquiryRecord[]> {
  const conditions: string[] = [];
  const params: unknown[] = [];

  if (options.kind) {
    params.push(options.kind);
    conditions.push(`kind = $${params.length}`);
  }
  if (options.status) {
    params.push(options.status);
    conditions.push(`status = $${params.length}`);
  }
  if (options.search) {
    params.push(`%${options.search.replace(/[%_]/g, "")}%`);
    const index = params.length;
    conditions.push(
      `(reference ILIKE $${index} OR full_name ILIKE $${index} OR email ILIKE $${index} OR COALESCE(company, '') ILIKE $${index})`,
    );
  }

  const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
  const limit = Math.min(Math.max(options.limit ?? 100, 1), 200);
  params.push(limit);

  const result = await db.query<EnquiryRecord>(
    `SELECT * FROM enquiries ${where} ORDER BY created_at DESC LIMIT $${params.length}`,
    params,
  );
  return result.rows;
}

export async function getEnquiry(db: Db, id: string): Promise<EnquiryRecord | null> {
  const result = await db.query<EnquiryRecord>("SELECT * FROM enquiries WHERE id = $1", [id]);
  return result.rows[0] ?? null;
}

export async function updateEnquiryStatus(
  db: Db,
  id: string,
  status: EnquiryStatus,
): Promise<boolean> {
  const result = await db.query(
    "UPDATE enquiries SET status = $2 WHERE id = $1 RETURNING id",
    [id, status],
  );
  return result.rows.length > 0;
}

export type EnquiryNote = {
  readonly id: string;
  readonly enquiry_id: string;
  readonly author_id: string | null;
  readonly author_email: string | null;
  readonly body: string;
  readonly created_at: Date;
};

export async function listEnquiryNotes(db: Db, enquiryId: string): Promise<EnquiryNote[]> {
  const result = await db.query<EnquiryNote>(
    `SELECT n.id, n.enquiry_id, n.author_id, u.email AS author_email, n.body, n.created_at
       FROM enquiry_notes n
       LEFT JOIN admin_users u ON u.id = n.author_id
      WHERE n.enquiry_id = $1
      ORDER BY n.created_at DESC`,
    [enquiryId],
  );
  return result.rows;
}

export async function addEnquiryNote(
  db: Db,
  enquiryId: string,
  authorId: string,
  body: string,
): Promise<void> {
  const trimmed = body.trim().slice(0, 4000);
  if (!trimmed) throw new Error("Note body is empty");
  await db.query(
    "INSERT INTO enquiry_notes (enquiry_id, author_id, body) VALUES ($1, $2, $3)",
    [enquiryId, authorId, trimmed],
  );
}
