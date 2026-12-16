import type { Dictionary } from "./en";

/** French copy — part 2: about, products, industries. */
export const frPagesA: Pick<Dictionary, "about" | "products" | "industries"> = {
  about: {
    eyebrow: "À propos de NSIC",
    title: "NDJONYKO AND SON INDUSTRIAL COMPANY SARL",
    lead: "Un fournisseur de matières premières industrielles établi à Douala–Yassa, au Cameroun.",
    whoTitle: "La société",
    whoBody:
      "NSIC SARL — NDJONYKO AND SON INDUSTRIAL COMPANY SARL — est une société camerounaise d'approvisionnement industriel. Nous sommes spécialisés dans le sourcing et la fourniture de matières premières utilisées par les industriels, les transformateurs et les régies des eaux.",
    whoBody2:
      "Notre siège est à Douala–Yassa. Notre catalogue couvre les ingrédients agroalimentaires, les matières premières pour la cosmétique et la détergence, les produits de traitement des eaux, les solvants et les emballages industriels.",
    identityTitle: "Identité de l'entreprise",
    identityLegalName: "Raison sociale",
    identityBrand: "Nom commercial",
    identityRccm: "RCCM",
    identityNiu: "NIU (identifiant fiscal)",
    identityLocation: "Localisation",
    identityLocationValue: "Douala–Yassa, Cameroun",
    identityRegistry: "Pays d'immatriculation",
    identityRegistryValue: "Cameroun",
    linesTitle: "Nos formulations",
    linesSlogan: "Slogan",
    linesTagline: "Accroche française",
    linesMotto: "Devise",
    valuesTitle: "Ce qui nous guide",
    valuesBody:
      "Notre devise est un engagement, pas un ornement : c'est la qualité et la persévérance qui produisent la satisfaction.",
    values: [
      {
        title: "La qualité d'abord",
        body: "Les noms de produits, les conditionnements et les quantités sont indiqués exactement comme documentés : vous savez ce que vous commandez.",
      },
      {
        title: "La persévérance",
        body: "Un sourcing se termine rarement au premier appel. Nous suivons une demande jusqu'à ce qu'elle obtienne une réponse claire.",
      },
      {
        title: "La satisfaction",
        body: "La relation continue après la commande. Un fournisseur se mesure à la commande suivante, pas à la première.",
      },
    ],
    ctaTitle: "Besoin de vérifier notre immatriculation ?",
    ctaBody:
      "Nos documents d'entreprise peuvent être communiqués sur demande, pour votre référencement fournisseur.",
  },

  products: {
    eyebrow: "Catalogue produits",
    title: "Ce que nous fournissons",
    lead: "Sept catégories, 24 groupes de produits et 48 références, reprises de la liste de disponibilité publiée par NSIC SARL.",
    searchLabel: "Rechercher dans le catalogue",
    searchPlaceholder: "Rechercher un produit, ex. « soude » ou « glycérine »",
    clearSearch: "Effacer la recherche",
    filterAll: "Toutes les catégories",
    filterLabel: "Filtrer par catégorie",
    resultsCount: "{count} produits affichés sur {total}",
    noResults: "Aucun produit ne correspond à votre recherche.",
    noResultsHint: "Essayez un terme plus court ou parcourez les catégories ci-dessous.",
    searchResultsFor: "Résultats pour « {term} »",
    categoryLabel: "Catégorie",
    categoryIntro: {
      agroalimentaire:
        "Édulcorants, acidifiants, conservateurs, stabilisants et colorants pour la production agroalimentaire et les boissons.",
      cosmetique:
        "Humectants, tensioactifs, agents de consistance et charges minérales pour la cosmétique et l'hygiène.",
      savonnerie:
        "Bases alcalines, builders et agents de formulation pour la savonnerie et la détergence.",
      "traitement-eaux":
        "Coagulants, floculants, désinfectants et correction du pH pour le traitement des eaux.",
      peinture: "Adhésifs et liants pour la peinture, les revêtements et les colles.",
      "chimie-industrielle": "Acides, solvants, glycols et oxydants pour les procédés industriels.",
      conditionnements: "Préformes PET, big bags et emballages pour produits finis.",
    },
    detailNote:
      "Les conditionnements et quantités ne sont affichés que lorsque le catalogue les précise. La disponibilité est confirmée avec votre devis : elle n'est pas indiquée ici.",
    backToCategory: "Retour à la catégorie",
    quoteForProduct: "Demander un devis pour ce produit",
    groupsInCategory: "Groupes de produits",
    groupLabel: "Groupe de produits",
    entriesCount: "Entrées au catalogue : {count}",
  },

  industries: {
    eyebrow: "Secteurs desservis",
    title: "Là où vont nos matières",
    lead: "Chaque catégorie de produits correspond à un environnement de production. Voici les secteurs que sert le catalogue NSIC.",
    ctaTitle: "Votre secteur n'apparaît pas ?",
    ctaBody:
      "Notre catalogue n'est pas une liste fermée. Indiquez-nous la matière et la qualité dont vous avez besoin et nous vous dirons ce que nous pouvons sourcer.",
    viewCategory: "Produits pour ce secteur",
  },
};
