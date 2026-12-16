/**
 * Single source of truth for NSIC SARL corporate facts.
 *
 * Only details supplied by the client (or verifiable in writing) belong here.
 * Never add certifications, statistics, testimonials, founding years or
 * product specifications that the client has not confirmed.
 */

/**
 * Locales the site is published in. Mirrors NEXT_PUBLIC_LOCALES; the two must
 * stay aligned.
 */
export const locales = ["en", "fr"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const site = {
  legalName: "NDJONYKO AND SON INDUSTRIAL COMPANY SARL",
  shortName: "NSIC SARL",
  acronym: "NSIC",
  domain: "nsicsarl.com",
  url: "https://nsicsarl.com",

  /**
   * APPROVED COMPANY WORDING — all three strings below are confirmed by the
   * client. They are three *distinct* expressions, not translations of one
   * another, so do not "fix" one into the other:
   *
   *   slogan  English slogan — printed in the official logo artwork.
   *   tagline French tagline — the client's own catalogue wording.
   *   motto   French motto — approved; printed in the catalogue. (The supplied
   *           logo image carries the English slogan only, not the motto.)
   *
   * (An earlier version of this file claimed the English slogan was an
   * unapproved invention. That was wrong: it is approved and appears in the
   * official logo. See docs/milestone-1-report.md §13.)
   */
  slogan: "Building Bridges, Growing Opportunities.",
  tagline: "Votre partenaire en approvisionnement de matières premières.",
  motto: "Qualité et Persévérance impliquent Satisfaction.",

  /**
   * The official logo, supplied by the client as a separate file (originally
   * named `NSIR`). It is NOT the artwork embedded in DISPONIBILITE.pdf.
   *
   * Stored byte-for-byte unmodified: never recolour, redraw, crop the lockup,
   * distort or regenerate it. Rendered through `next/image` so the browser gets
   * a properly sized variant.
   */
  logo: {
    src: "/brand/nsic-logo.webp",
    width: 1478,
    height: 1536,
    /** Text baked into the artwork — useful for the image's alt text. */
    alt: "NSIC SARL — NDJONYKO AND SON INDUSTRIAL COMPANY SARL",
  },

  /**
   * Location.
   *
   * KNOWN INCONSISTENCY — do not silently resolve. The client's own PDF prints
   * `B.P. 32093 Yaoundé` in the page header but `Douala / Cameroun` in the
   * footer, the project brief says Douala-Yassa, and the RCCM was registered
   * under the `YAE` (Yaoundé) prefix. Those signals do not all agree. Both
   * supplied values are recorded exactly as given; neither has been
   * "corrected".
   *
   * Publish a single canonical address only after the client confirms which is
   * current. Until then the site renders city + district + country (the value
   * the brief confirms) and does NOT render `postalAddress`.
   */
  location: {
    city: "Douala",
    district: "Yassa",
    country: "Cameroon",
    countryCode: "CM",
    /**
     * Printed as-is from the PDF header. Contradicted by the PDF footer and by
     * the brief — see the note above. Do not render until confirmed.
     */
    postalAddress: "B.P. 32093 Yaoundé",
  },

  contact: {
    phones: ["+237 699 992 403", "+237 695 373 015", "+237 652 262 354"],
    whatsapp: "+237 699 992 403",
    email: "ndjonyko@gmail.com",
  },

  registration: {
    rccm: "RC/YAE/2020/B/2108",
    niu: "M062014592244T",
  },

  /**
   * Social channels as named on the client's own catalogue. No URLs are stored
   * because the catalogue does not print them; add the exact page URLs once
   * the client confirms them (never guess a handle).
   */
  social: {
    facebook: "NDJONYKO AND SON INDUSTRIAL COMPANY SARL",
    linkedin: "Nsic SARL",
  },
} as const;

/**
 * The approved brand line for a given locale.
 *
 * English pages carry the English slogan; French pages carry the French
 * tagline. Each locale therefore shows the wording the client approved *in that
 * language*, rather than a machine translation of the other one.
 */
export const brandLine: Record<Locale, string> = {
  en: site.slogan,
  fr: site.tagline,
};

/** `tel:`-safe form of a displayed phone number. */
export function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

/** `wa.me` link for the WhatsApp number (digits only, per the wa.me spec). */
export function whatsappHref(phone: string = site.contact.whatsapp): string {
  return `https://wa.me/${phone.replace(/\D/g, "")}`;
}

