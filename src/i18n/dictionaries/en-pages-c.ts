/**
 * English copy — part 4: contact, quotation, form feedback, footer, 404.
 */
export const enPagesC = {
  contact: {
    eyebrow: "Contact us",
    title: "Talk to NSIC SARL",
    lead: "Call, write or send a WhatsApp message. For a priced enquiry, the quotation form is the fastest route.",
    phonesTitle: "Telephone",
    whatsappTitle: "WhatsApp",
    emailTitle: "Email",
    locationTitle: "Location",
    locationValue: "Douala–Yassa, Cameroon",
    hoursTitle: "Response time",
    hoursBody: "We reply as quickly as we can during working days. A full enquiry gets a faster answer than a question.",
    formTitle: "Send a message",
    formSubject: "Subject",
    formMessage: "Message",
    formNote:
      "This form does not send automatically. It prepares a message that opens in your own email or WhatsApp app, so you can see exactly what is sent.",
    sentTitle: "Your message is ready",
    sentBody: "Choose how to send it. Nothing has been sent yet.",
    sendEmail: "Open in email",
    sendWhatsapp: "Send via WhatsApp",
    edit: "Edit the message",
  },

  quote: {
    eyebrow: "Request a quotation",
    title: "Request a quotation",
    lead: "Tell us the product, the quantity and the packaging. The more precise the enquiry, the more precise the quotation.",
    stepProduct: "Product or category",
    stepProductHint: "For example: “Soude caustique perlée — 25 kg bags”",
    stepQuantity: "Quantity required",
    stepQuantityHint: "e.g. 1 × 20 ft container, or 2 tonnes",
    stepPackaging: "Packaging preference",
    stepPackagingHint: "e.g. sacs, bidons, fûts.",
    stepCompany: "Company",
    stepName: "Your name",
    stepEmail: "Email address",
    stepPhone: "Telephone / WhatsApp",
    stepCountry: "Country",
    stepNotes: "Anything else we should know",
    stepNotesHint: "Target date, delivery point, required documentation…",
    submit: "Prepare my quotation request",
    note: "This form does not send automatically. It prepares a complete request that opens in your own email or WhatsApp app, so you can see exactly what is sent.",
    sidebarTitle: "Prefer to talk?",
    sidebarBody: "Call us with the product name and quantity. We can start the quotation on the call.",
    sentTitle: "Your quotation request is ready",
    sentBody: "Choose how to send it. Nothing has been sent yet.",
    categoriesHint: "Not sure of the product name? Browse the catalogue first.",
    browseCatalogue: "Browse the catalogue",
    subjectLabel: "Quotation request",
  },

  form: {
    errorRequired: "This field is required.",
    errorEmail: "Enter a valid email address.",
    errorSummary: "Please check the highlighted fields.",
    optional: "optional",
    required: "required",
  },

  footer: {
    about:
      "Industrial raw materials and inputs for manufacturers, processors and utilities in Cameroon.",
    exploreTitle: "Explore",
    contactTitle: "Contact",
    legalTitle: "Company",
    rights: "All rights reserved.",
    registration: "RCCM {rccm} · NIU {niu}",
    socialTitle: "Social",
    socialFacebook: "Facebook",
    socialLinkedin: "LinkedIn",
    socialNote: "Pages as named in our catalogue",
  },

  notFound: {
    title: "Page not found",
    body: "The page you were looking for does not exist, or has moved.",
    home: "Back to the homepage",
  },
} as const;
