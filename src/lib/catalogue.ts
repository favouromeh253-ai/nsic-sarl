/**
 * NSIC SARL product catalogue.
 *
 * SOURCE: the client's own PDF catalogue ("DISPONIBILITE", French, 5 pages),
 * transcribed verbatim. Nothing here is invented.
 *
 * KNOWN LIMITATIONS — verify with the client before publishing:
 *
 * 1. The catalogue has a "DISPONIBILITE" column marked with X. Those marks
 *    could not be reliably mapped to individual rows during extraction, so
 *    per-item availability is deliberately NOT recorded. Do not display stock
 *    status until the client confirms it.
 * 2. Where a packaging/unit value was not clearly aligned to a product in the
 *    source, it is omitted rather than guessed.
 * 3. French names are the source text, including the client's own spelling
 *    (e.g. "Acide hydrochlorhydrique"). Corrections need client sign-off.
 */

export type Product = {
  /** Product name exactly as printed in the catalogue. */
  readonly name: string;
  /** Packaging form, when the source states it for this row. */
  readonly packaging?: string;
  /**
   * English packaging wording, where the client has confirmed one.
   * Falls back to `packaging` so an untranslated row is never blank.
   */
  readonly packagingEn?: string;
  /** Net quantity per packaging unit, when the source states it. */
  readonly unit?: string;
  /**
   * Primary image assigned in the media library (database-backed only; the
   * static catalogue has none). Absent when no image has been uploaded.
   */
  readonly image?: {
    readonly url: string;
    readonly altEn: string;
    readonly altFr: string;
  };
};

export type ProductGroup = {
  /** French heading from the catalogue (e.g. "Édulcorants"). */
  readonly name: string;
  readonly products: readonly Product[];
};

export type ProductCategory = {
  readonly slug: string;
  readonly name: { readonly fr: string; readonly en: string };
  readonly groups: readonly ProductGroup[];
};

export const catalogue: readonly ProductCategory[] = [
  {
    slug: "agroalimentaire",
    name: { fr: "Agroalimentaire & Boissons", en: "Food & Beverage" },
    groups: [
      {
        name: "Édulcorants",
        products: [
          { name: "Acesulfame", packaging: "carton", unit: "25 KG" },
          { name: "Sucralose" },
        ],
      },
      {
        name: "Acidifiants & régulateurs d'acidité",
        products: [
          { name: "Acide citrique", packaging: "sac" },
          {
            name: "Acide phosphorique 85 % Food Grade",
            packaging: "bidon",
            unit: "35 KG",
          },
          { name: "Citrate de sodium" },
          { name: "Bicarbonate de sodium" },
        ],
      },
      {
        name: "Conservateurs",
        products: [
          // Packaging confirmed by the client (Edwige, via the project lead).
          {
            name: "Benzoate",
            packaging: "Sac de 25 kg et 50 kg",
            packagingEn: "Bag of 25 kg and 50 kg",
          },
          { name: "Potassium Sorbate", packaging: "carton" },
        ],
      },
      {
        name: "Épaississants & stabilisants",
        products: [
          { name: "Xanthan Gum", packaging: "Sac de 25 kg", packagingEn: "Bag of 25 kg" },
          {
            name: "CMC",
            packaging: "Sac de 20 kg et 25 kg",
            packagingEn: "Bag of 20 kg and 25 kg",
          },
          { name: "Amidon de maïs", packaging: "Sac de 25 kg", packagingEn: "Bag of 25 kg" },
        ],
      },
      {
        name: "Colorants",
        products: [{ name: "Colorants", packaging: "sachet", unit: "1 KG" }],
      },
    ],
  },
  {
    slug: "cosmetique",
    name: { fr: "Cosmétique & Hygiène", en: "Cosmetics & Hygiene" },
    groups: [
      {
        name: "Humectants & solvants",
        products: [
          { name: "Glycérine", packaging: "fût", unit: "275 KG" },
          { name: "Propylène Glycol (PG/MPG)", unit: "230 KG" },
        ],
      },
      { name: "Tensioactifs", products: [{ name: "Texapon", unit: "170 KG" }] },
      {
        name: "Agents de consistance & émulsifiants",
        products: [
          { name: "Acide stéarique", packaging: "sac" },
          { name: "Cetostearyl Alcohol 01618" },
        ],
      },
      {
        name: "Charges minérales",
        products: [{ name: "Talc 400 Mesh", unit: "25 KG / 50 KG" }],
      },
    ],
  },
  {
    slug: "savonnerie",
    name: { fr: "Savonnerie & Détergence", en: "Soap & Detergents" },
    groups: [
      {
        name: "Bases & alcalins",
        products: [
          { name: "Soude caustique perlée" },
          { name: "Lessive de soude 25 %", unit: "300 KG" },
          { name: "Lessive de soude 50 %" },
          { name: "Carbonate de soude", unit: "25 KG / 50 KG" },
          { name: "Texapon" },
        ],
      },
      {
        name: "Builders & auxiliaires",
        products: [{ name: "Silicate 40/42", unit: "285 KG" }, { name: "EDTA" }],
      },
      {
        name: "Agents de formulation",
        products: [{ name: "Propylène Glycol", unit: "215 KG" }],
      },
    ],
  },
  {
    slug: "traitement-eaux",
    name: { fr: "Traitement des Eaux", en: "Water Treatment" },
    groups: [
      {
        name: "Coagulants",
        products: [
          { name: "Sulfate d'alumine", unit: "50 KG" },
          { name: "MFC9712", unit: "28 KG" },
        ],
      },
      { name: "Floculants", products: [{ name: "FMA3140" }] },
      {
        name: "Désinfectants & oxydants",
        products: [
          { name: "Hypochlorite de calcium 70 %", unit: "45 KG" },
          { name: "Hypochlorite de sodium", unit: "24 KG" },
          { name: "Peroxyde d'hydrogène 50 %", unit: "30 KG / 40 ET" },
        ],
      },
      {
        name: "Correction du pH",
        products: [{ name: "Soude caustique perlée" }],
      },
    ],
  },
  {
    slug: "peinture",
    name: { fr: "Peinture, Revêtements & Colles", en: "Paint, Coatings & Adhesives" },
    groups: [
      {
        name: "Adhésifs",
        products: [{ name: "Colle blanche", packaging: "bidon", unit: "30 KG" }],
      },
    ],
  },
  {
    slug: "chimie-industrielle",
    name: { fr: "Chimie Industrielle & Solvants", en: "Industrial Chemicals & Solvents" },
    groups: [
      {
        name: "Acides",
        products: [
          { name: "Acide acétique glacial" },
          { name: "Acide hydrochlorhydrique", unit: "265 KG" },
          { name: "Acide phosphorique 85 %" },
          { name: "Acide ascorbic food grade" },
        ],
      },
      {
        name: "Solvants",
        products: [
          { name: "Alcool 96°" },
          { name: "Éthanol", unit: "200 KG" },
          { name: "Alcool à brûler" },
          { name: "Méthanol" },
        ],
      },
      {
        name: "Glycols",
        products: [{ name: "Monoéthylène Glycol (MEG)", unit: "230 KG" }],
      },
      {
        name: "Oxydants",
        products: [{ name: "Peroxyde d'hydrogène 50 %" }],
      },
      {
        name: "Produits divers",
        products: [{ name: "Sorbitol 70 %", unit: "300" }],
      },
    ],
  },
  {
    slug: "conditionnements",
    name: { fr: "Conditionnements & Emballages", en: "Packaging" },
    groups: [
      {
        name: "Préformes PET",
        products: [
          { name: "Préforme PET 26 g 29/21", packaging: "bag", unit: "11 904 P" },
          { name: "Préforme 26 g" },
        ],
      },
      { name: "Big Bag", products: [{ name: "Big Bag" }] },
    ],
  },
];
