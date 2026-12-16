import type { Dictionary } from "./en";

/** French copy — part 3: services, quality, partnerships. */
export const frPagesB: Pick<Dictionary, "services" | "quality" | "partnerships"> = {
  services: {
    eyebrow: "Nos services",
    title: "Travailler avec NSIC, concrètement",
    lead: "Trois choses qu'un acheteur attend d'un fournisseur de matières premières : le bon produit, un devis clair et quelqu'un qui répond.",
    items: [
      {
        title: "Sourcing sur demande",
        body: "Indiquez le produit, la qualité, la quantité et le conditionnement. Nous le rapprochons de notre catalogue et confirmons ce qui peut être fourni.",
      },
      {
        title: "Des devis construits sur votre commande",
        body: "Les devis sont établis par demande : produit, quantité et conditionnement sont chiffrés ensemble, et non tirés d'une liste de prix.",
      },
      {
        title: "Documentation produit",
        body: "Lorsqu'un produit demande un détail technique, nous le demandons ligne par ligne et transmettons ce que le fabricant fournit.",
      },
      {
        title: "Relations d'approvisionnement durables",
        body: "Pour des besoins de production récurrents, une relation suivie permet d'anticiper les exigences et de les tenir.",
      },
    ],
    processTitle: "Le parcours d'une demande",
    process: [
      { step: "01", title: "Vous décrivez le besoin", body: "Produit, quantité, conditionnement, destination." },
      { step: "02", title: "Nous vérifions le catalogue", body: "Nous confirmons le produit et la documentation disponible." },
      { step: "03", title: "Vous recevez un devis", body: "Chiffré pour la demande précise, avec les points à clarifier signalés." },
      { step: "04", title: "La commande est exécutée", body: "Conditionnement et quantités convenus, avec un suivi après livraison." },
    ],
    ctaTitle: "Commencez par un nom de produit",
    ctaBody: "Une ligne suffit. Nous demanderons le reste.",
  },

  quality: {
    eyebrow: "Qualité et documentation",
    title: "Qualité, normes et documentation produit",
    lead: "Ce que nous pouvons vous dire d'un produit, et comment obtenir le reste.",
    positionTitle: "D'où viennent nos informations",
    positionBody:
      "Les noms de produits, les conditionnements et les quantités nettes de ce catalogue sont repris de la liste de disponibilité publiée par NSIC SARL. Là où cette liste est muette — une qualité, une spécification, une quantité — le site ne comble pas le vide par une supposition.",
    positionBody2:
      "La disponibilité des produits est confirmée à chaque devis. Nous ne publions pas de niveaux de stock, car ils évoluent.",
    docsTitle: "Documentation technique",
    docsBody: "Pour un produit donné, nous pouvons demander au fabricant, en votre nom :",
    docs: [
      { title: "Fiche technique", body: "Qualité, spécification et propriétés typiques, lorsqu'elles sont publiées." },
      { title: "Fiche de données de sécurité", body: "Informations de manipulation, stockage et transport, lorsqu'elles sont publiées." },
      { title: "Certificat d'analyse", body: "Analyse par lot, lorsque le fabricant en délivre un." },
      { title: "Détails de conditionnement", body: "Format et quantité, tels qu'indiqués au catalogue." },
    ],
    docsNote:
      "Ces documents sont délivrés par le fabricant, non par NSIC SARL. Nous les demandons et les transmettons ; leur disponibilité dépend du produit et du producteur.",
    traceTitle: "Un catalogue vérifiable",
    traceBody:
      "Chaque référence de ce site est rattachée à la liste source du client. Lorsqu'un conditionnement ou une orthographe paraît inhabituel, il est laissé exactement tel que fourni et signalé pour confirmation, plutôt que corrigé en silence.",
    ctaTitle: "Besoin d'un document pour un produit précis ?",
    ctaBody: "Demandez-le avec votre devis et nous vous indiquerons ce qui est disponible.",
  },

  partnerships: {
    eyebrow: "Partenariats",
    title: "Un partenaire local pour une chaîne d'approvisionnement internationale",
    lead: "NSIC SARL est ouverte aux relations commerciales avec les producteurs, importateurs, distributeurs et acheteurs industriels.",
    bodyTitle: "Ce que nous apportons à un partenariat",
    body:
      "Une société camerounaise implantée à Douala, un catalogue déjà structuré autour des matières premières industrielles et une manière de travailler simple et directe. Nous recherchons des relations où les volumes et les exigences sont clairs de part et d'autre.",
    body2:
      "Si vous fabriquez, importez ou distribuez dans les secteurs que nous servons, le plus rapide est de parler de vos besoins.",
    offersTitle: "Qui nous souhaitons entendre",
    offers: [
      { title: "Industriels et producteurs", body: "Recherchent une source locale de matières premières ou d'intrants." },
      { title: "Importateurs et distributeurs", body: "Souhaitent un interlocuteur camerounais pour leur gamme." },
      { title: "Agents commerciaux", body: "Représentent un producteur et veulent une couverture au Cameroun." },
      { title: "Acheteurs industriels", body: "Ont besoin d'un fournisseur attitré pour des besoins récurrents." },
    ],
    ctaTitle: "Proposer un partenariat",
    ctaBody: "Présentez-vous et dites-nous ce que vous souhaitez aborder. Nous répondons directement.",
  },
};
