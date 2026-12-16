import type { Dictionary } from "./en";

/** French copy — part 4: contact, quotation, form feedback, footer, 404. */
export const frPagesC: Pick<
  Dictionary,
  "contact" | "quote" | "form" | "footer" | "notFound"
> = {
  contact: {
    eyebrow: "Nous contacter",
    title: "Parler à NSIC SARL",
    lead: "Appelez, écrivez ou envoyez un message WhatsApp. Pour une demande chiffrée, le formulaire de devis est la voie la plus rapide.",
    phonesTitle: "Téléphone",
    whatsappTitle: "WhatsApp",
    emailTitle: "E-mail",
    locationTitle: "Localisation",
    locationValue: "Douala–Yassa, Cameroun",
    hoursTitle: "Délai de réponse",
    hoursBody:
      "Nous répondons au plus vite pendant les jours ouvrés. Une demande complète obtient une réponse plus rapide qu'une simple question.",
    formTitle: "Envoyer un message",
    formSubject: "Objet",
    formMessage: "Message",
    formNote:
      "Ce formulaire n'envoie rien automatiquement. Il prépare un message qui s'ouvre dans votre application e-mail ou WhatsApp : vous voyez exactement ce qui est envoyé.",
    sentTitle: "Votre message est prêt",
    sentBody: "Choisissez le mode d'envoi. Rien n'a encore été envoyé.",
    sendEmail: "Ouvrir dans l'e-mail",
    sendWhatsapp: "Envoyer par WhatsApp",
    edit: "Modifier le message",
  },

  quote: {
    eyebrow: "Demander un devis",
    title: "Demander un devis",
    lead: "Indiquez le produit, la quantité et le conditionnement. Plus la demande est précise, plus le devis le sera.",
    stepProduct: "Produit ou catégorie",
    stepProductHint: "Par exemple : « Soude caustique perlée — sacs de 25 kg »",
    stepQuantity: "Quantité souhaitée",
    stepQuantityHint: "ex. 1 conteneur 20 pieds, ou 2 tonnes",
    stepPackaging: "Conditionnement souhaité",
    stepPackagingHint: "ex. sacs, bidons, fûts.",
    stepCompany: "Société",
    stepName: "Votre nom",
    stepEmail: "Adresse e-mail",
    stepPhone: "Téléphone / WhatsApp",
    stepCountry: "Pays",
    stepNotes: "Autre information utile",
    stepNotesHint: "Échéance, lieu de livraison, documents requis…",
    submit: "Préparer ma demande de devis",
    note: "Ce formulaire n'envoie rien automatiquement. Il prépare une demande complète qui s'ouvre dans votre application e-mail ou WhatsApp : vous voyez exactement ce qui est envoyé.",
    sidebarTitle: "Vous préférez parler ?",
    sidebarBody:
      "Appelez-nous avec le nom du produit et la quantité. Nous pouvons commencer le devis par téléphone.",
    sentTitle: "Votre demande de devis est prête",
    sentBody: "Choisissez le mode d'envoi. Rien n'a encore été envoyé.",
    categoriesHint: "Vous ne connaissez pas le nom exact du produit ? Parcourez d'abord le catalogue.",
    browseCatalogue: "Parcourir le catalogue",
    subjectLabel: "Demande de devis",
  },

  form: {
    errorRequired: "Ce champ est obligatoire.",
    errorEmail: "Saisissez une adresse e-mail valide.",
    errorSummary: "Veuillez vérifier les champs signalés.",
    optional: "facultatif",
    required: "obligatoire",
  },

  footer: {
    about:
      "Matières premières et intrants industriels pour les industriels, transformateurs et régies de distribution d'eau au Cameroun.",
    exploreTitle: "Explorer",
    contactTitle: "Contact",
    legalTitle: "Société",
    rights: "Tous droits réservés.",
    registration: "RCCM {rccm} · NIU {niu}",
    socialTitle: "Réseaux",
    socialFacebook: "Facebook",
    socialLinkedin: "LinkedIn",
    socialNote: "Pages telles que nommées dans notre catalogue",
  },

  notFound: {
    title: "Page introuvable",
    body: "La page que vous cherchez n'existe pas ou a été déplacée.",
    home: "Retour à l'accueil",
  },
};
