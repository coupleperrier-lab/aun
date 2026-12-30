export type CareiCondition = 'Neuf' | '1er Voyage' | 'Occasion';

export type CareiCategorySlug =
  | 'conteneurs-maritimes'
  | 'conteneurs-isoles'
  | 'conteneurs-frigorifiques'
  | 'conteneurs-offshores'
  | 'bungalows'
  | 'remorques'
  | 'accessoires';

export interface CareiCategoryMeta {
  slug: CareiCategorySlug;
  dbShopSlug: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  image: string;
  fallbackCount: number;
  startingPrice: number;
  featured?: boolean;
}

export interface CareiCatalogItem {
  id: string;
  slug: string;
  title: string;
  categorySlug: CareiCategorySlug;
  categoryName: string;
  price: number;
  compareAtPrice?: number | null;
  condition: CareiCondition;
  year?: number | null;
  sizeLabel: string;
  dimensions?: string | null;
  specs: string[];
  image: string;
  description: string;
  inStock: boolean;
  isLiveProduct?: boolean;
  brand?: string;
}

export interface CareiSizeSpec {
  id: '8ft' | '10ft' | '20ft' | '40hc';
  label: string;
  shortLabel: string;
  subtitle: string;
  extDimensions: string;
  intDimensions: string;
  surfaceM2: string;
  volumeM3: string;
  tareWeight: string;
  maxPayload: string;
  euroPallets: string;
  startingPrice: number;
  recommendedUses: string[];
  widthRatio: number;
  heightRatio: number;
  filterSizeKeyword: string;
}

export interface CareiReviewItem {
  id: string;
  author: string;
  companyOrCity: string;
  rating: number;
  comment: string;
  productLabel: string;
}

export const CAREI_CATEGORIES: CareiCategoryMeta[] = [
  {
    slug: 'conteneurs-maritimes',
    dbShopSlug: 'vehicules-utilitaires',
    name: 'Véhicules Utilitaires',
    shortName: 'Utilitaires',
    tagline: 'Fourgons, utilitaires & SUV professionnels',
    description:
      'Utilitaires révisés et garantis (Citroën, Volkswagen, Renault, Mercedes) prêts à prendre la route pour vos activités.',
    image: '/images/hero-roulez-utilitaire.png',
    fallbackCount: 45,
    startingPrice: 4900,
    featured: true,
  },
  {
    slug: 'remorques',
    dbShopSlug: 'remorques-chevaux',
    name: 'Remorques & Vans Chevaux',
    shortName: 'Remorques & Vans',
    tagline: 'Böckmann, Cheval Liberté & Brian James',
    description:
      'Vans chevaux, remorques porte-voitures, fourgons et bennes hydrauliques neufs et d’occasion contrôlés.',
    image: '/images/carei/cat-remorque.png',
    fallbackCount: 68,
    startingPrice: 2300,
    featured: true,
  },
  {
    slug: 'conteneurs-isoles',
    dbShopSlug: 'caravanes',
    name: 'Caravanes',
    shortName: 'Caravanes',
    tagline: 'Hobby, Adria, Kabe & Cabby',
    description:
      'Caravanes de tourisme et grand confort toutes saisons, contrôlées et prêtes pour vos voyages.',
    image: '/images/hero-roulez-utilitaire.png',
    fallbackCount: 30,
    startingPrice: 4900,
  },
  {
    slug: 'conteneurs-frigorifiques',
    dbShopSlug: 'camping-cars',
    name: 'Camping-Cars',
    shortName: 'Camping-Cars',
    tagline: 'Hymer, Adria, Bürstner & Benimar',
    description:
      'Camping-cars profilés et intégraux révisés avec carnet d’entretien, prêts à partir.',
    image: '/images/hero-roulez-utilitaire.png',
    fallbackCount: 52,
    startingPrice: 24900,
  },
  {
    slug: 'conteneurs-offshores',
    dbShopSlug: 'tracteurs',
    name: 'Machines Agricoles',
    shortName: 'Machines Agricoles',
    tagline: 'John Deere, Valtra, Massey Ferguson & New Holland',
    description:
      'Tracteurs agricoles et moissonneuses-batteuses révisés pour vos exploitations.',
    image: '/images/hero-roulez-utilitaire.png',
    fallbackCount: 18,
    startingPrice: 9900,
  },
  {
    slug: 'bungalows',
    dbShopSlug: 'camions',
    name: 'Camions & Engins Lourds',
    shortName: 'Camions & Engins',
    tagline: 'Scania, poids lourds & matériel TP',
    description:
      'Camions poids lourds, camions chevaux et engins de chantier contrôlés pour les professionnels.',
    image: '/images/hero-roulez-utilitaire.png',
    fallbackCount: 15,
    startingPrice: 11500,
  },
];

export const CAREI_SIZE_SPECS: CareiSizeSpec[] = [
  {
    id: '8ft',
    label: '8 pieds Compact',
    shortLabel: '8 pieds',
    subtitle: 'Idéal accès étroits & petits chantiers',
    extDimensions: '2,44 × 2,20 × 2,26 m',
    intDimensions: '2,28 × 2,11 × 2,05 m',
    surfaceM2: '4,8 m²',
    volumeM3: '9,9 m³',
    tareWeight: '950 kg',
    maxPayload: '9 050 kg',
    euroPallets: '4 palettes Europe',
    startingPrice: 1200,
    recommendedUses: ['Stockage outillage chantier', 'Jardin & moto', 'Zones urbaines étroites'],
    widthRatio: 38,
    heightRatio: 52,
    filterSizeKeyword: '8 pieds',
  },
  {
    id: '10ft',
    label: '10 pieds Polyvalent',
    shortLabel: '10 pieds',
    subtitle: 'Format garage ou local technique compact',
    extDimensions: '2,99 × 2,44 × 2,59 m',
    intDimensions: '2,83 × 2,35 × 2,39 m',
    surfaceM2: '6,7 m²',
    volumeM3: '15,9 m³',
    tareWeight: '1 300 kg',
    maxPayload: '8 860 kg',
    euroPallets: '5 palettes Europe',
    startingPrice: 950,
    recommendedUses: ['Stockage matériel Pro', 'Local groupe / pompe', 'Atelier compact'],
    widthRatio: 48,
    heightRatio: 58,
    filterSizeKeyword: '10 pieds',
  },
  {
    id: '20ft',
    label: '20 pieds Standard',
    shortLabel: '20 pieds',
    subtitle: 'La référence la plus demandée en France',
    extDimensions: '6,06 × 2,44 × 2,59 m',
    intDimensions: '5,90 × 2,35 × 2,39 m',
    surfaceM2: '13,8 m²',
    volumeM3: '33,1 m³',
    tareWeight: '2 250 kg',
    maxPayload: '28 230 kg',
    euroPallets: '11 palettes Europe',
    startingPrice: 1350,
    recommendedUses: ['Entrepôt BTP / artisan', 'Déménagement & garde-meuble', 'Studio ou bureau 14 m²'],
    widthRatio: 72,
    heightRatio: 58,
    filterSizeKeyword: '20 pieds',
  },
  {
    id: '40hc',
    label: '40 pieds High Cube',
    shortLabel: '40 pieds HC',
    subtitle: 'Volume maximal (+30 cm de hauteur utile)',
    extDimensions: '12,19 × 2,44 × 2,89 m',
    intDimensions: '12,03 × 2,35 × 2,69 m',
    surfaceM2: '28,3 m²',
    volumeM3: '76,2 m³',
    tareWeight: '3 900 kg',
    maxPayload: '26 580 kg',
    euroPallets: '25 palettes Europe',
    startingPrice: 2700,
    recommendedUses: ['Logistique grand volume', 'Stockage palette haute', 'Aménagement modulaire XXL'],
    widthRatio: 100,
    heightRatio: 68,
    filterSizeKeyword: '40 pieds',
  },
];

export const CAREI_DELIVERY_STEPS = [
  {
    step: '01',
    title: 'Sélection & devis sous 24h',
    description:
      'Choisissez votre unité en stock ou demandez un chiffrage précis incluant transport et options (isolation, électricité, peinture RAL).',
  },
  {
    step: '02',
    title: 'Contrôle étanchéité & CSC',
    description:
      'Chaque conteneur passe un contrôle rigoureux : joints de portes, plancher, structure acier et groupe froid pour les modèles reefer.',
  },
  {
    step: '03',
    title: 'Validation & financement',
    description:
      'Règlement sécurisé par virement, carte ou solution de financement pro adaptée aux entreprises et collectivités.',
  },
  {
    step: '04',
    title: 'Livraison & pose camion-grue',
    description:
      'Expédition en 5 à 10 jours ouvrés partout en France et déchargement précis à la grue directement sur votre terrain ou chantier.',
  },
];

export const CAREI_FALLBACK_REVIEWS: CareiReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Marc-Antoine Lefèvre',
    companyOrCity: 'Entreprise BTP • Montpellier (34)',
    rating: 5,
    comment:
      'Deux conteneurs 20 pieds One Trip livrés et posés au centimètre près sur notre base vie grâce au camion-grue. État impeccable et suivi très réactif.',
    productLabel: 'Conteneur Maritime 20 pieds One Trip',
  },
  {
    id: 'rev-2',
    author: 'Claire & Julien Moreau',
    companyOrCity: 'Écurie des Garrigues • Nice (06)',
    rating: 5,
    comment:
      'Achat d’un van Cheval Liberté Touring neuf. Conseils honnêtes sur le PTAC, préparation rapide et mise à disposition sans mauvaise surprise.',
    productLabel: 'Van Cheval Liberté Touring',
  },
  {
    id: 'rev-3',
    author: 'Sébastien Rocher',
    companyOrCity: 'Logistique Agroalimentaire • Lyon (69)',
    rating: 5,
    comment:
      'Notre reefer 20 pieds tient les -20°C sans aucun souci même en plein mois d’août. Certificat PTI fourni et technicien disponible par téléphone.',
    productLabel: 'Conteneur Frigorifique 20 pieds',
  },
  {
    id: 'rev-4',
    author: 'Hélène Vidal',
    companyOrCity: 'Architecte Paysagiste • Aix-en-Provence (13)',
    rating: 5,
    comment:
      'Bungalow bureau 20 pieds bardage bois installé en une matinée. Isolation très propre et finition bien supérieure aux modulaires classiques.',
    productLabel: 'Bungalow Modulaire Bureau',
  },
];

const OFFSHORE_SLUGS = new Set(['conteneur-offshore']);
const FRIGO_SLUGS = new Set(['conteneur-refrigere', 'reefer-20ft', 'reefer-10ft']);
const ISOLE_SLUGS = new Set(['conteneur-isole']);
const BUNGALOW_SLUGS = new Set([
  'bungalow',
  'conteneur-modulaire',
  'conteneur-bureau',
  'conteneur-vestiaire',
  'tiny-house',
  'modulaire',
]);
const REMORQUE_SLUGS = new Set([
  'remorque-cheval',
  'remorques',
  'remorque-fourgon',
  'remorque-de-vente',
  'remorque-a-bagages',
  'remorque-toilettes',
  'remorque-sanitaire',
  'remorque-a-betail',
  'camion-cheval',
]);
const ACCESSOIRE_SLUGS = new Set(['accessoires', 'cadenas']);
const MARITIME_SLUGS = new Set([
  'conteneur-maritime',
  'maritime-20ft',
  'conteneur-de-stockage',
  'storage-10ft',
  'autres-conteneurs',
]);

export function classifyProductUniverse(
  categorySlugs: string[],
  categoryNames: string[],
  title: string
): CareiCategorySlug {
  const slugSet = new Set(categorySlugs.map((s) => s.toLowerCase()));
  const combined = `${categoryNames.join(' ')} ${title}`.toLowerCase();

  // 1. Remorques & Vans Chevaux
  if (
    slugSet.has('remorques') ||
    slugSet.has('remorques-chevaux') ||
    slugSet.has('remorque-cheval') ||
    combined.includes('remorque') ||
    combined.includes('böckmann') ||
    combined.includes('bockmann') ||
    combined.includes('cheval liberté') ||
    combined.includes('cheval liberte') ||
    combined.includes('brian james') ||
    combined.includes('debon') ||
    /\bvan\b/.test(combined)
  ) {
    return 'remorques';
  }

  // 2. Camping-Cars
  if (
    slugSet.has('camping-cars') ||
    combined.includes('camping-car') ||
    combined.includes('hymer') ||
    combined.includes('bürstner') ||
    combined.includes('burstner') ||
    combined.includes('benimar') ||
    combined.includes('adria matrix')
  ) {
    return 'conteneurs-frigorifiques';
  }

  // 3. Caravanes
  if (
    slugSet.has('caravanes') ||
    combined.includes('caravane') ||
    combined.includes('cabby') ||
    combined.includes('kabe') ||
    combined.includes('hobby') ||
    combined.includes('adria action') ||
    combined.includes('adria adora')
  ) {
    return 'conteneurs-isoles';
  }

  // 4. Machines Agricoles (Tracteurs, Moissonneuses)
  if (
    slugSet.has('tracteurs') ||
    slugSet.has('moissonneuses-batteuses') ||
    slugSet.has('machines-agricoles') ||
    combined.includes('tracteur') ||
    combined.includes('john deere') ||
    combined.includes('valtra') ||
    combined.includes('massey ferguson') ||
    combined.includes('new holland') ||
    combined.includes('moissonneuse')
  ) {
    return 'conteneurs-offshores';
  }

  // 5. Camions & Engins Lourds
  if (
    slugSet.has('camions') ||
    slugSet.has('camion-chevaux') ||
    slugSet.has('engins-lourds') ||
    combined.includes('scania') ||
    combined.includes('camion') ||
    combined.includes('pelle') ||
    combined.includes('chariot')
  ) {
    return 'bungalows';
  }

  // 6. Véhicules Utilitaires & SUV (default)
  return 'conteneurs-maritimes';
}

export function mapCategorySlugFromName(nameOrSlug: string): CareiCategorySlug {
  return classifyProductUniverse([], [nameOrSlug], nameOrSlug);
}

export function extractProductMetadata(
  title: string,
  categoryNames: string[],
  attributes: any,
  brandName?: string | null
): {
  condition: CareiCondition;
  sizeLabel: string;
  year: number | null;
  brand: string;
  specs: string[];
  dimensions: string | null;
} {
  const cleanCats = categoryNames.map((c) => c.trim()).filter(Boolean);
  const attrStr = attributes ? JSON.stringify(attributes) : '';
  const combinedLower = `${title} ${cleanCats.join(' ')} ${attrStr}`.toLowerCase();

  // 1. Condition
  let condition: CareiCondition = 'Neuf';
  if (
    combinedLower.includes('one trip') ||
    combinedLower.includes('1er voyage') ||
    combinedLower.includes('premier voyage') ||
    combinedLower.includes('comme neuf')
  ) {
    condition = '1er Voyage';
  } else if (combinedLower.includes('occasion') || combinedLower.includes('used')) {
    condition = 'Occasion';
  }

  // 2. Size / Format (check explicit category tags first, then strict word boundaries on title)
  const formatTag = cleanCats.find((c) =>
    /^(Std\s*\d+Ft|HC\s*\d+FT|REEFER\s*\d+FT|STORAGE\s*\d+FT|Maritime\s*\d+Ft)$/i.test(c)
  );
  let sizeLabel = '';
  if (formatTag) {
    sizeLabel = formatTag;
  } else if (/\b40\s*(pieds?|ft)\b/i.test(title)) {
    sizeLabel = /\b(hc|high\s*cube)\b/i.test(title) ? '40 pieds HC' : '40 pieds';
  } else if (/\b30\s*(pieds?|ft)\b/i.test(title)) {
    sizeLabel = '30 pieds';
  } else if (/\b20\s*(pieds?|ft)\b/i.test(title)) {
    sizeLabel = /\b(hc|high\s*cube)\b/i.test(title) ? '20 pieds HC' : '20 pieds';
  } else if (/\b10\s*(pieds?|ft)\b/i.test(title)) {
    sizeLabel = '10 pieds';
  } else if (/\b9\s*(pieds?|ft)\b/i.test(title)) {
    sizeLabel = '9 pieds';
  } else if (/\b8\s*(pieds?|ft)\b/i.test(title)) {
    sizeLabel = '8 pieds';
  }

  // 3. Year (only if explicitly present in categories, attributes, or title — never fabricate)
  let year: number | null = null;
  const yearTag = cleanCats.find((c) => /^20[0-2]\d$/.test(c));
  if (yearTag) {
    year = Number(yearTag);
  } else if (attributes && typeof attributes === 'object') {
    const attrYear = Number(attributes.year || attributes.annee || attributes['Année']);
    if (!Number.isNaN(attrYear) && attrYear >= 2000 && attrYear <= 2030) {
      year = attrYear;
    }
  }
  if (!year) {
    const match = title.match(/\b(200\d|201\d|202\d)\b/);
    if (match) year = Number(match[1]);
  }

  // 4. Brand
  let brand = brandName && brandName !== 'ROULEZ UTILITAIRES' ? brandName : '';
  const tl = title.toLowerCase();
  if (!brand) {
    if (tl.includes('böckmann') || tl.includes('bockmann')) brand = 'Böckmann';
    else if (tl.includes('cheval liberté') || tl.includes('cheval liberte')) brand = 'Cheval Liberté';
    else if (tl.includes('debon')) brand = 'Debon';
    else if (tl.includes('carrier')) brand = 'Carrier';
    else if (tl.includes('thermo king')) brand = 'Thermo King';
    else if (tl.includes('magmaus')) brand = 'Magmaus';
    else if (tl.includes('squire')) brand = 'Squire';
    else brand = brandName || 'ROULEZ UTILITAIRES';
  }

  // 5. Real technical specs (up to 3 clean chips from real tags)
  const ralTag = cleanCats.find((c) => /^RAL\s+/i.test(c));
  const weightTag = cleanCats.find((c) => /^\d[\d\s.,]*\s*(kg|t)$/i.test(c));
  const warrantyTag = cleanCats.find((c) => /^\d+\s*(mois|ans?)$/i.test(c));
  const stockTag = cleanCats.find((c) => /^\d+\s*en\s*stock$/i.test(c));
  const dimTags = cleanCats.filter((c) => /^\d+([.,]\d+)?\s*(m|mm|cm)$/i.test(c));

  const specCandidates: string[] = [];
  if (sizeLabel) specCandidates.push(sizeLabel);
  if (brand && brand !== 'ROULEZ UTILITAIRES') specCandidates.push(brand);
  if (ralTag) specCandidates.push(ralTag);
  if (weightTag) specCandidates.push(weightTag);
  if (warrantyTag) specCandidates.push(`Garantie ${warrantyTag}`);
  if (stockTag) specCandidates.push(stockTag);

  if (specCandidates.length === 0) {
    specCandidates.push(condition);
  }

  const specs = Array.from(new Set(specCandidates)).slice(0, 3);
  const dimensions =
    dimTags.length >= 2
      ? `${dimTags[0]} × ${dimTags[1]}`
      : dimTags.length === 1
        ? dimTags[0]
        : sizeLabel || null;

  return {
    condition,
    sizeLabel,
    year,
    brand,
    specs,
    dimensions,
  };
}

export function getCategoryFallbackImage(slug: CareiCategorySlug): string {
  const found = CAREI_CATEGORIES.find((c) => c.slug === slug);
  return found ? found.image : '/images/carei/cat-maritime.png';
}

export function formatEuro(amount: number): string {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(amount);
}
