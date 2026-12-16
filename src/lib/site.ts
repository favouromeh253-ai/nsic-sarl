/**
 * Single source of truth for NSIC SARL corporate facts.
 *
 * Only details supplied by the client (or verifiable in writing) belong here.
 * Never add certifications, statistics, testimonials, founding years or
 * product specifications that the client has not confirmed.
 */
export const site = {
  legalName: "NDJONYKO AND SON INDUSTRIAL COMPANY SARL",
  shortName: "NSIC SARL",
  acronym: "NSIC",
  domain: "nsicsarl.com",
  url: "https://nsicsarl.com",

  /**
   * Tagline as printed in the client's own catalogue: "Votre partenaire en
   * approvisionnement de matières premières". The French is the source text.
   *
   * The English is a straight translation of that same line, not a separate
   * slogan — an earlier draft used an invented English tagline ("Building
   * Bridges, Growing Opportunities.") that appears nowhere in the client's
   * material, so it was removed. Replace the English here once the client
   * approves official English wording.
   */
  tagline: {
    fr: "Votre partenaire en approvisionnement de matières premières.",
    en: "Your partner for raw material supply.",
  },

  /** Corporate motto, as printed on the client's catalogue. */
  motto: "Qualité et Persévérance impliquent Satisfaction.",

  /**
   * Location.
   *
   * KNOWN INCONSISTENCY — do not silently resolve. The client's own PDF prints
   * `B.P. 32093 Yaoundé` in the page header but `Douala / Cameroun` in the
   * footer, while the project brief says Douala-Yassa. Both values are recorded
   * exactly as supplied; neither has been "corrected". Publish a single
   * canonical address only after the client confirms which is current.
   * Until then, prefer not to render `postalAddress` on a page.
   */
  location: {
    city: "Douala",
    district: "Yassa",
    country: "Cameroon",
    countryCode: "CM",
    /** Printed as-is from the PDF header — see the inconsistency note above. */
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

/** `tel:`-safe form of a displayed phone number. */
export function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

/** `wa.me` link for the WhatsApp number (digits only, per the wa.me spec). */
export function whatsappHref(phone: string = site.contact.whatsapp): string {
  return `https://wa.me/${phone.replace(/\D/g, "")}`;
}

/**
 * Locales the site is published in. Mirrors NEXT_PUBLIC_LOCALES; the two must
 * stay aligned when the i18n layer lands in Milestone 2.
 */
export const locales = ["en", "fr"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";
