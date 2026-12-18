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
 * 4. A later client-confirmed batch (Dec 2026) supplies English names and
 *    packaging wording for 15 products. Those values live in `nameEn`,
 *    `packagingEn` and the description fields below; nothing else is inferred.
 */

export type Product = {
  /** Product name in French, as printed in the catalogue. */
  readonly name: string;
  /**
   * Client-confirmed English product name. Falls back to `name` so an
   * untranslated entry never shows a blank title.
   */
  readonly nameEn?: string;
  /** Client-confirmed French description / alternative name, when supplied. */
  readonly descriptionFr?: string;
  /** Client-confirmed English description / alternative name, when supplied. */
  readonly descriptionEn?: string;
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
          { name: "Sucralose", packaging: "Carton de 25 kg", packagingEn: "25 kg carton" },
        ],
      },
      {
        name: "Acidifiants & régulateurs d'acidité",
        products: [
          {
            name: "Acide citrique",
            nameEn: "Citric Acid",
            packaging: "Sac de 25 kg",
            packagingEn: "25 kg bag",
          },
          {
            name: "Acide phosphorique 85 % Food Grade",
            nameEn: "Phosphoric Acid 85% Food Grade",
            packaging: "Bidon de 35 kg",
            packagingEn: "35 kg jerrycan",
          },
          {
            name: "Citrate de soude",
            nameEn: "Sodium Citrate",
            packaging: "Sac de 25 kg",
            packagingEn: "25 kg bag",
          },
          {
            name: "Bicarbonate de soude",
            nameEn: "Sodium Bicarbonate",
            packaging: "Sac de 25 kg",
            packagingEn: "25 kg bag",
          },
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
          {
            name: "Sorbate de potassium",
            nameEn: "Potassium Sorbate",
            packaging: "Carton de 25 kg",
            packagingEn: "25 kg carton",
          },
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
      {
        name: "Tensioactifs",
        products: [
          { name: "Texapon", packaging: "Fût de 170 kg", packagingEn: "170 kg drum" },
        ],
      },
      {
        name: "Agents de consistance & émulsifiants",
        products: [
          { name: "Acide stéarique", packaging: "sac" },
          {
            name: "Cétostéarylique",
            nameEn: "Cetostearyl",
            packaging: "Sac de 25 kg",
            packagingEn: "25 kg bag",
          },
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
          {
            name: "Soude caustique perlée",
            nameEn: "Caustic Soda Pearls",
            packaging: "Sac de 25 kg",
            packagingEn: "25 kg bag",
          },
          {
            name: "Lessive de soude 25 %",
            nameEn: "Caustic Soda Solution 25%",
            packaging: "Fût de 300 kg",
            packagingEn: "300 kg drum",
          },
          {
            name: "Lessive de soude 50 %",
            nameEn: "Caustic Soda Solution 50%",
            packaging: "Fût de 300 kg",
            packagingEn: "300 kg drum",
          },
          { name: "Carbonate de soude", unit: "25 KG / 50 KG" },
          { name: "Texapon", packaging: "Fût de 170 kg", packagingEn: "170 kg drum" },
          {
            name: "Soude caustique écaillée",
            nameEn: "Caustic Soda Flakes",
            packaging: "Sac de 25 kg",
            packagingEn: "25 kg bag",
          },
        ],
      },
      {
        name: "Builders & auxiliaires",
        products: [
          { name: "Silicate 40/42", unit: "285 KG" },
          { name: "EDTA", packaging: "Carton de 25 kg", packagingEn: "25 kg carton" },
        ],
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
          {
            name: "Peroxyde d'hydrogène 50 %",
            nameEn: "Hydrogen Peroxide 50%",
            packaging: "Bidon de 30 kg, 40 kg et 65 kg",
            packagingEn: "30 kg, 40 kg and 65 kg jerrycan",
          },
        ],
      },
      {
        name: "Correction du pH",
        products: [
          { name: "Soude caustique perlée", nameEn: "Caustic Soda Pearls" },
          {
            name: "Soude caustique écaillée",
            nameEn: "Caustic Soda Flakes",
            packaging: "Sac de 25 kg",
            packagingEn: "25 kg bag",
          },
        ],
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
          {
            name: "Acide acétique glacial",
            nameEn: "Glacial Acetic Acid",
            packaging: "Bidon de 30 kg ou 40 kg",
            packagingEn: "30 kg or 40 kg jerrycan",
          },
          { name: "Acide hydrochlorhydrique", unit: "265 KG" },
          {
            name: "Acide phosphorique 85 %",
            nameEn: "Phosphoric Acid 85%",
            packaging: "Bidon de 35 kg",
            packagingEn: "35 kg jerrycan",
          },
          { name: "Acide ascorbic food grade" },
        ],
      },
      {
        name: "Solvants",
        products: [
          {
            name: "Éthanol (96%)",
            nameEn: "Ethanol (96%)",
            descriptionFr: "Également appelé Alcool 96 %.",
            descriptionEn: "Also known as Alcohol 96%.",
            packaging: "Fût de 200 kg",
            packagingEn: "200 kg drum",
          },
          {
            name: "Alcool à brûler",
            nameEn: "Burning Alcohol",
            packaging: "Fût de 200 kg",
            packagingEn: "200 kg drum",
          },
          // The client flagged "Méthanol" as an unverified alternative name for
          // burning alcohol: it is deliberately NOT published here. The
          // standalone "Méthanol" row below comes from the original catalogue.
          { name: "Méthanol" },
        ],
      },
      {
        name: "Glycols",
        products: [{ name: "Monoéthylène Glycol (MEG)", unit: "230 KG" }],
      },
      {
        name: "Oxydants",
        products: [
          {
            name: "Peroxyde d'hydrogène 50 %",
            nameEn: "Hydrogen Peroxide 50%",
            packaging: "Bidon de 30 kg, 40 kg et 65 kg",
            packagingEn: "30 kg, 40 kg and 65 kg jerrycan",
          },
        ],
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
