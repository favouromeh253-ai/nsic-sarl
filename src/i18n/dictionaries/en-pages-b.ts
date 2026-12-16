/**
 * English copy — part 3 of 3: services, quality, partnerships.
 */
export const enPagesB = {
  services: {
    eyebrow: "Our services",
    title: "What working with NSIC looks like",
    lead: "Three things a buyer needs from a raw-material supplier: the right product, a clear quotation and someone who answers.",
    items: [
      {
        title: "Sourcing on request",
        body: "Tell us the product, grade, quantity and packaging you need. We match it against our catalogue and confirm what can be supplied.",
      },
      {
        title: "Quotations built around your order",
        body: "Quotations are prepared per enquiry — product, quantity and packaging are quoted together, not from a price list.",
      },
      {
        title: "Product documentation",
        body: "Where a product needs further technical detail, we request it per line and forward what the manufacturer provides.",
      },
      {
        title: "Ongoing supply relationships",
        body: "For recurring production needs, a standing relationship lets us anticipate requirements and keep them moving.",
      },
    ],
    processTitle: "How an enquiry moves",
    process: [
      { step: "01", title: "You describe the need", body: "Product, quantity, packaging, destination." },
      { step: "02", title: "We check the catalogue", body: "We confirm the product and what documentation is available." },
      { step: "03", title: "You receive a quotation", body: "Priced for the specific enquiry, with any open questions flagged." },
      { step: "04", title: "The order is fulfilled", body: "Packaging and quantities as agreed, with follow-up after delivery." },
    ],
    ctaTitle: "Start with a product name",
    ctaBody: "One line is enough. We will ask for the rest.",
  },

  quality: {
    eyebrow: "Quality & documentation",
    title: "Quality, standards and product documentation",
    lead: "What we can tell you about a product, and how to get the rest.",
    positionTitle: "Where our information comes from",
    positionBody:
      "The product names, packaging and net quantities in this catalogue are reproduced from NSIC SARL's own published availability list. Where that list is silent — a grade, a specification, a quantity — the website does not fill the gap with a guess.",
    positionBody2:
      "Product availability is confirmed with each quotation. We do not publish stock levels because they change.",
    docsTitle: "Technical documentation",
    docsBody: "For a specific product we can request from the manufacturer, on your behalf:",
    docs: [
      { title: "Technical data sheet", body: "Grade, specification and typical properties, where published." },
      { title: "Safety data sheet", body: "Handling, storage and transport information, where published." },
      { title: "Certificate of analysis", body: "Batch-level analysis, where the manufacturer issues one." },
      { title: "Packaging details", body: "Pack size and quantity, as stated in the catalogue." },
    ],
    docsNote:
      "These documents are issued by the manufacturer, not by NSIC SARL. We request and forward them; availability depends on the product and the producer.",
    traceTitle: "A catalogue you can audit",
    traceBody:
      "Every product entry on this website is tied to the client's source list. When a packaging value or a spelling looks unusual, it is left exactly as supplied and flagged for confirmation rather than quietly corrected.",
    ctaTitle: "Need a document for a specific product?",
    ctaBody: "Request it with your quotation and we will tell you what is available.",
  },

  partnerships: {
    eyebrow: "Business partnerships",
    title: "A local partner for an international supply chain",
    lead: "NSIC SARL is open to commercial relationships with producers, importers, distributors and industrial buyers.",
    bodyTitle: "What we bring to a partnership",
    body:
      "A Cameroonian company on the ground in Douala, a catalogue already structured around industrial raw materials, and a simple, direct way of working. We are interested in relationships where volumes and requirements are clear on both sides.",
    body2:
      "If you manufacture, import or distribute in the sectors we serve, the fastest way to start is a conversation about what you need.",
    offersTitle: "Who we would like to hear from",
    offers: [
      { title: "Manufacturers & producers", body: "Seek a local source for raw materials or inputs." },
      { title: "Importers & distributors", body: "Want a Cameroonian counterpart for their product range." },
      { title: "Trade agents", body: "Represent a producer and want coverage in Cameroon." },
      { title: "Industrial buyers", body: "Need a standing supplier for recurring requirements." },
    ],
    ctaTitle: "Propose a partnership",
    ctaBody: "Tell us who you are and what you would like to discuss. We reply directly.",
  },
} as const;
