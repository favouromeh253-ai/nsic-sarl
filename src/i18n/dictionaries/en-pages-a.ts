/**
 * English copy — part 2 of 3: about, products, industries.
 */
export const enPagesA = {
  about: {
    eyebrow: "About NSIC",
    title: "NDJONYKO AND SON INDUSTRIAL COMPANY SARL",
    lead: "An industrial raw-material supplier based in Douala–Yassa, Cameroon.",
    whoTitle: "The company",
    whoBody:
      "NSIC SARL — NDJONYKO AND SON INDUSTRIAL COMPANY SARL — is a Cameroonian industrial supply company. We specialise in the sourcing and supply of raw materials used by manufacturers, processors and water utilities.",
    whoBody2:
      "Our registered office is in Douala–Yassa. Our catalogue covers food and beverage ingredients, cosmetic and detergent raw materials, water-treatment chemicals, solvents and industrial packaging.",
    identityTitle: "Company identity",
    identityLegalName: "Legal name",
    identityBrand: "Trading name",
    identityRccm: "RCCM",
    identityNiu: "NIU (taxpayer number)",
    identityLocation: "Location",
    identityLocationValue: "Douala–Yassa, Cameroon",
    identityRegistry: "Country of registration",
    identityRegistryValue: "Cameroon",
    linesTitle: "Our wording",
    linesSlogan: "Slogan",
    linesTagline: "French tagline",
    linesMotto: "Motto",
    valuesTitle: "What guides us",
    valuesBody:
      "Our motto is a commitment rather than a decoration: quality and perseverance are what produce satisfaction.",
    values: [
      {
        title: "Quality first",
        body: "Product names, packaging and quantities are listed exactly as documented, so you know what you are ordering.",
      },
      {
        title: "Perseverance",
        body: "Sourcing is rarely finished on the first call. We follow an enquiry through until it has a clear answer.",
      },
      {
        title: "Satisfaction",
        body: "The relationship continues after the order. A supplier is measured by the next order, not the first.",
      },
    ],
    ctaTitle: "Need to verify our registration?",
    ctaBody: "Our company documents can be shared on request for supplier onboarding.",
  },

  products: {
    eyebrow: "Product catalogue",
    title: "What we supply",
    lead: "Seven categories, 24 product groups and 48 catalogue entries, reproduced from NSIC SARL's published availability list.",
    searchLabel: "Search the catalogue",
    searchPlaceholder: "Search a product, e.g. “caustic” or “glycerine”",
    clearSearch: "Clear search",
    filterAll: "All categories",
    filterLabel: "Filter by category",
    resultsCount: "{count} of {total} products shown",
    noResults: "No products match your search.",
    noResultsHint: "Try a shorter term, or browse the categories below.",
    searchResultsFor: "Results for “{term}”",
    categoryLabel: "Category",
    categoryIntro: {
      agroalimentaire:
        "Sweeteners, acidifiers, preservatives, stabilisers and colourants for food and beverage production.",
      cosmetique:
        "Humectants, surfactants, consistency agents and mineral fillers for cosmetics and personal care.",
      savonnerie: "Alkalines, builders and formulation agents for soap and detergent manufacture.",
      "traitement-eaux":
        "Coagulants, flocculants, disinfectants and pH correction for water treatment.",
      peinture: "Adhesives and binders for paint, coatings and glue production.",
      "chimie-industrielle": "Acids, solvents, glycols and oxidants for industrial processes.",
      conditionnements: "PET preforms, big bags and packaging for finished goods.",
    },
    detailNote:
      "Packaging and quantities are shown only where the catalogue states them. Availability is confirmed with your quotation — it is not listed here.",
    backToCategory: "Back to category",
    quoteForProduct: "Request a quotation for this product",
    groupsInCategory: "Product groups",
    groupLabel: "Product group",
    entriesCount: "Catalogue entries: {count}",
  },

  industries: {
    eyebrow: "Industries we serve",
    title: "Where our materials go",
    lead: "Each product category maps to a production environment. These are the sectors the NSIC catalogue serves.",
    ctaTitle: "Your sector not listed?",
    ctaBody:
      "Our catalogue is not a closed list. Tell us the material and grade you need and we will tell you what we can source.",
    viewCategory: "Products for this sector",
  },
} as const;
