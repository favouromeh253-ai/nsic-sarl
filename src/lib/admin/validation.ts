/** Shared, dependency-free input validation used by public forms and admin. */

export type FieldErrors = Record<string, string>;

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(value: string): boolean {
  return value.length > 0 && value.length <= 254 && EMAIL_PATTERN.test(value);
}

/** Collapse a form field to trimmed text with a hard length ceiling. */
export function cleanText(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/\r\n/g, "\n").trim().slice(0, max);
}

export type EnquiryKind = "contact" | "quotation";
export type EnquiryStatus = "new" | "in_progress" | "responded" | "closed";

export const ENQUIRY_STATUSES: readonly EnquiryStatus[] = [
  "new",
  "in_progress",
  "responded",
  "closed",
];

export type EnquiryInput = {
  readonly kind: EnquiryKind;
  readonly fullName: string;
  readonly company: string;
  readonly email: string;
  readonly phone: string;
  readonly subject: string;
  readonly message: string;
  readonly productInterest: string;
  readonly quantity: string;
  readonly packagingPreference: string;
  readonly locale: "en" | "fr";
};

export type RawEnquiry = {
  readonly kind: unknown;
  readonly fullName: unknown;
  readonly company?: unknown;
  readonly email: unknown;
  readonly phone?: unknown;
  readonly subject?: unknown;
  readonly message?: unknown;
  readonly productInterest?: unknown;
  readonly quantity?: unknown;
  readonly packagingPreference?: unknown;
  readonly locale: unknown;
};

export type EnquiryValidation =
  | { readonly ok: true; readonly value: EnquiryInput }
  | { readonly ok: false; readonly errors: FieldErrors };

/**
 * Validate a contact message or a quotation request.
 *
 * A quotation request must name the product it is about; a contact message must
 * carry a message. Neither is accepted without a reachable email address.
 */
export function validateEnquiry(raw: RawEnquiry): EnquiryValidation {
  const errors: FieldErrors = {};

  const kind: EnquiryKind = raw.kind === "quotation" ? "quotation" : "contact";
  const locale = raw.locale === "fr" ? "fr" : "en";

  const fullName = cleanText(raw.fullName, 120);
  const email = cleanText(raw.email, 254).toLowerCase();
  const message = cleanText(raw.message, 4000);
  const productInterest = cleanText(raw.productInterest, 160);

  if (!fullName) errors.fullName = "required";
  if (!email) errors.email = "required";
  else if (!isValidEmail(email)) errors.email = "invalid";

  if (kind === "contact" && !message) errors.message = "required";
  if (kind === "quotation" && !productInterest) errors.productInterest = "required";

  if (Object.keys(errors).length > 0) return { ok: false, errors };

  return {
    ok: true,
    value: {
      kind,
      fullName,
      company: cleanText(raw.company, 160),
      email,
      phone: cleanText(raw.phone, 40),
      subject: cleanText(raw.subject, 160),
      message,
      productInterest,
      quantity: cleanText(raw.quantity, 120),
      packagingPreference: cleanText(raw.packagingPreference, 120),
      locale,
    },
  };
}

/** Human-readable reference, e.g. `RFQ-20261216-3F9A2C`. */
export function makeReference(kind: EnquiryKind, now: Date = new Date()): string {
  const date = now.toISOString().slice(0, 10).replace(/-/g, "");
  const suffix = Array.from({ length: 6 }, () =>
    "0123456789ABCDEF".charAt(Math.floor(Math.random() * 16)),
  ).join("");
  return `${kind === "quotation" ? "RFQ" : "MSG"}-${date}-${suffix}`;
}
