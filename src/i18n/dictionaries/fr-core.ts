import type { Dictionary } from "./en";

/**
 * French copy — part 1 of 4: metadata, navigation, shared labels, home.
 * Typed as `Dictionary`, so it must mirror the English key-for-key.
 */
export const frCore: Pick<Dictionary, "meta" | "nav" | "common" | "home"> = {
  meta: {
    siteName: "NSIC SARL",
    tagline: "Votre partenaire en approvisionnement de matières premières.",
  },

  nav: {
    home: "Accueil",
    about: "À propos de NSIC",
    products: "Produits",
    industries: "Secteurs desservis",
    services: "Nos services",
    quality: "Qualité et documentation",
    partnerships: "Partenariats",
    contact: "Nous contacter",
    quote: "Demander un devis",
    menuOpen: "Ouvrir le menu",
    menuClose: "Fermer le menu",
    primary: "Navigation principale",
    languageLabel: "Langue",
    switchTo: "English",
    switchToLabel: "Switch to English",
    skipToContent: "Aller au contenu principal",
  },

  common: {
    requestQuote: "Demander un devis",
    viewProducts: "Consulter le catalogue",
    viewAll: "Voir tous les produits",
    readMore: "En savoir plus",
    contactUs: "Nous contacter",
    whatsapp: "WhatsApp",
    call: "Appeler",
    email: "E-mail",
    backToProducts: "Toutes les catégories",
    packaging: "Conditionnement",
    unit: "Quantité nette",
    notStated: "Non précisé au catalogue",
    groups: "groupes",
    products: "produits",
    product: "produit",
  },

  home: {
    eyebrow: "Matières premières industrielles · Cameroun",
    title: "Votre partenaire en approvisionnement de matières premières.",
    lead: "NDJONYKO AND SON INDUSTRIAL COMPANY SARL approvisionne les industriels camerounais en matières premières et intrants : ingrédients agroalimentaires, produits de traitement des eaux, solvants et emballages.",
    primaryCta: "Demander un devis",
    secondaryCta: "Voir nos produits",
    heroFootnote: "Douala–Yassa, Cameroun · RCCM RC/YAE/2020/B/2108",
    introEyebrow: "Qui nous sommes",
    introTitle: "Un fournisseur camerounais au service de votre production",
    introBody:
      "NSIC SARL est une société d'approvisionnement industriel établie à Douala–Yassa. Notre métier est simple : sourcer les matières premières et les intrants dont votre usine a besoin, répondre précisément à vos demandes et tenir la relation commerciale dans la durée.",
    introBody2:
      "Le catalogue est organisé comme raisonne une équipe achats : par industrie, puis par fonction dans le procédé.",
    introLink: "En savoir plus sur NSIC",
    supplyEyebrow: "Ce que nous fournissons",
    supplyTitle: "Sept catégories, une seule source",
    supplyLead:
      "Chaque entrée ci-dessous provient de notre catalogue de disponibilité publié. Ouvrez une catégorie pour la liste complète des groupes et des produits.",
    industriesEyebrow: "Secteurs desservis",
    industriesTitle: "Les secteurs derrière nos gammes",
    industriesLead:
      "Chaque catégorie répond à un environnement de production précis. Voici les industries pour lesquelles notre catalogue est conçu.",
    industriesLink: "Tous les secteurs",
    servicesEyebrow: "Notre façon de travailler",
    servicesTitle: "De la demande à la livraison",
    servicesLead:
      "Le devis est un point de départ, pas une fin. Nous accompagnons la demande jusqu'au conditionnement, à la documentation et au suivi.",
    servicesLink: "Nos services",
    qualityEyebrow: "Qualité et documentation",
    qualityTitle: "Savoir exactement ce que vous achetez",
    qualityBody:
      "L'identité des produits, les conditionnements et les quantités de ce catalogue sont repris de la documentation du client. Lorsqu'une information technique complémentaire est nécessaire, elle est demandée produit par produit.",
    qualityLink: "Qualité et documentation",
    partnershipEyebrow: "Partenariats",
    partnershipTitle: "Grandir ensemble",
    partnershipBody:
      "Nous travaillons avec des producteurs, importateurs, distributeurs et acheteurs industriels qui recherchent un interlocuteur local fiable. Si c'est votre cas, nous souhaitons vous entendre.",
    partnershipLink: "Devenir partenaire de NSIC",
    ctaTitle: "Dites-nous ce dont votre usine a besoin",
    ctaBody:
      "Indiquez le produit, la quantité et le conditionnement souhaités. Nous revenons vers vous avec un devis.",
    ctaCall: "Nous appeler directement",
  },
};
