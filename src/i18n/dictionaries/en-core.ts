/**
 * English copy — part 1 of 3: metadata, navigation, shared labels, home.
 * Part files are reassembled in `en.ts`. `fr.ts` is typed against the result,
 * so a missing or renamed key is a compile-time error.
 *
 * COPY RULES: no statistics, years in business, client counts, certifications,
 * awards, delivery promises or testimonials. None have been verified.
 */
export const enCore = {
  meta: {
    siteName: "NSIC SARL",
    tagline: "Building Bridges, Growing Opportunities.",
  },

  nav: {
    home: "Home",
    about: "About NSIC",
    products: "Products",
    industries: "Industries We Serve",
    services: "Our Services",
    quality: "Quality & Documentation",
    partnerships: "Business Partnerships",
    contact: "Contact Us",
    quote: "Request a Quotation",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    primary: "Primary navigation",
    languageLabel: "Language",
    switchTo: "Français",
    switchToLabel: "Passer en français",
    skipToContent: "Skip to main content",
  },

  common: {
    requestQuote: "Request a quotation",
    viewProducts: "View the catalogue",
    viewAll: "View all products",
    readMore: "Read more",
    contactUs: "Contact us",
    whatsapp: "WhatsApp",
    call: "Call",
    email: "Email",
    backToProducts: "All categories",
    packaging: "Packaging",
    unit: "Net quantity",
    notStated: "Not stated in catalogue",
    groups: "groups",
    products: "products",
    product: "product",
  },

  home: {
    eyebrow: "Industrial raw materials · Cameroon",
    title: "Building Bridges, Growing Opportunities.",
    lead: "NDJONYKO AND SON INDUSTRIAL COMPANY SARL supplies industrial raw materials and inputs to manufacturers across Cameroon — from food and beverage ingredients to water-treatment chemicals, solvents and packaging.",
    primaryCta: "Request a quotation",
    secondaryCta: "See what we supply",
    heroFootnote: "Douala–Yassa, Cameroon · RCCM RC/YAE/2020/B/2108",
    introEyebrow: "Who we are",
    introTitle: "A Cameroonian supplier built around your production line",
    introBody:
      "NSIC SARL is an industrial supply company based in Douala–Yassa. Our work is straightforward: source the raw materials and inputs your plant needs, answer your enquiries precisely, and keep the commercial relationship dependable.",
    introBody2:
      "The catalogue is organised the way a procurement team thinks — by industry, then by function within the process.",
    introLink: "More about NSIC",
    supplyEyebrow: "What we supply",
    supplyTitle: "Seven categories, one source",
    supplyLead:
      "Every entry below is taken from our published availability catalogue. Open a category for the full list of groups and products.",
    industriesEyebrow: "Industries we serve",
    industriesTitle: "The sectors behind our product lines",
    industriesLead:
      "Each category answers a specific production environment. These are the industries our catalogue is built for.",
    industriesLink: "All industries",
    servicesEyebrow: "How we work",
    servicesTitle: "From enquiry to delivered order",
    servicesLead:
      "A quotation is the start, not the end. We stay with the enquiry through packaging, documentation and follow-up.",
    servicesLink: "Our services",
    qualityEyebrow: "Quality & documentation",
    qualityTitle: "Know exactly what you are buying",
    qualityBody:
      "Product identity, packaging and quantities in this catalogue are reproduced from NSIC SARL's own documentation. Where further technical information is needed, it is requested per product.",
    qualityLink: "Quality & documentation",
    partnershipEyebrow: "Business partnerships",
    partnershipTitle: "Growing together",
    partnershipBody:
      "We work with producers, importers, distributors and industrial buyers who need a dependable local counterpart. If that is your position, we would like to hear from you.",
    partnershipLink: "Partner with NSIC",
    ctaTitle: "Tell us what your plant needs",
    ctaBody:
      "Send the product name, the quantity and the packaging you need. We will come back to you with a quotation.",
    ctaCall: "Call us directly",
  },
} as const;
