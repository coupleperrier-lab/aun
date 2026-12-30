'use client';

import { useMemo, useState } from 'react';
import ProductGallery from './ProductGallery';
import ProductActions from './ProductActions';
import Link from 'next/link';
import Image from 'next/image';
import type { ServiceAddonProduct } from '@/lib/services';
import { useCareiDict, useCareiLocale } from '@/i18n/useCareiDict';
import { localizePath } from '@/i18n/config';

const Star = ({ filled = true }: { filled?: boolean }) => (
  <svg
    className={`w-4 h-4 ${filled ? 'text-[#FF4D1A]' : 'text-gray-300'}`}
    fill="currentColor"
    viewBox="0 0 20 20"
  >
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);

interface ProductPageClientProps {
  product: {
    id: string;
    title: string;
    price: number;
    compareAtPrice?: number | null;
    discountLabel?: string | null;
    type: string;
    stock: number | null;
    images: string[];
    description?: string | null;
    shortDescription?: string | null;
    attributes?: { name: string; options: string[] }[] | Record<string, string> | null;
    variations?: { id: string; price: string; stock?: string; image?: string; attributes: Record<string, string> }[];
    brand?: { name: string; logo?: string | null } | null;
    categories?: { id: string; name: string; slug?: string | null }[];
    tags?: { name: string }[];
    reviews?: { rating: number }[];
    [key: string]: any;
  };
  enableBuyNow?: boolean;
  storeName?: string;
  translations?: {
    sku: string;
    categories: string;
    tags: string;
    sold: string;
    customer_reviews: string;
    uncategorized: string;
    brand: string;
  };
  shippingInfo?: string[];
  contactSlug?: string;
  serviceAddons?: ServiceAddonProduct[];
}

function normalizeAttributes(
  raw: ProductPageClientProps['product']['attributes']
): Array<{ label: string; value: string }> {
  if (!raw) return [];
  if (Array.isArray(raw)) {
    return raw
      .filter((a) => a && a.name && Array.isArray(a.options) && a.options.length > 0)
      .map((a) => ({ label: a.name.trim(), value: a.options.join(', ').trim() }));
  }
  if (typeof raw === 'object') {
    return Object.entries(raw)
      .filter(([, val]) => Boolean(val && String(val).trim()))
      .map(([key, val]) => ({ label: key.trim(), value: String(val).trim() }));
  }
  return [];
}

function extractVehicleSpecs(product: ProductPageClientProps['product']) {
  const attrs = normalizeAttributes(product.attributes);
  const fullText = `${product.title} ${attrs.map((a) => `${a.label} ${a.value}`).join(' ')} ${
    (product.shortDescription || '').replace(/<[^>]*>?/gm, ' ')
  }`;

  const findAttr = (patterns: RegExp[]) => {
    const match = attrs.find((a) => patterns.some((p) => p.test(a.label)));
    return match?.value || null;
  };

  // Year
  const yearFromAttr = findAttr([/ann[eé]e|year|baujahr/i]);
  const yearMatch = fullText.match(/\b(199\d|20[0-2]\d)\b/);
  const year = yearFromAttr || (yearMatch ? yearMatch[1] : null);

  // Condition
  const condFromAttr = findAttr([/[eé]tat|condition|zustand/i]);
  const lower = fullText.toLowerCase();
  const isNew = condFromAttr
    ? /neuf|new|neu/i.test(condFromAttr)
    : /\bneuf\b|\bnew\b|\b2025\b|\b2026\b/.test(lower) && !/occasion|used/.test(lower);
  const condition = condFromAttr || (isNew ? 'Neuf' : 'Occasion contrôlée');

  // Mileage / Hours
  const mileageFromAttr = findAttr([/kilom|km|heures|hours|betriebsstunden/i]);
  const kmMatch = fullText.match(/\b(\d{1,3}(?:[\s.,]\d{3})+|\d{3,6})\s*(km|kilom[eè]tres?|heures?|h)\b/i);
  const mileage = mileageFromAttr || (kmMatch ? `${kmMatch[1]} ${kmMatch[2]}` : null);

  // Transmission
  const transmissionFromAttr = findAttr([/bo[iî]te|transmission|getriebe/i]);
  const transmission =
    transmissionFromAttr ||
    (/automatique|automatic|bva/i.test(fullText)
      ? 'Automatique'
      : /manuelle|manual|bvm/i.test(fullText)
        ? 'Manuelle'
        : null);

  // Fuel
  const fuelFromAttr = findAttr([/carburant|fuel|kraftstoff|[eé]nergie/i]);
  const fuel =
    fuelFromAttr ||
    (/diesel|gazole/i.test(fullText)
      ? 'Diesel'
      : /essence|petrol/i.test(fullText)
        ? 'Essence'
        : /[eé]lectrique|electric/i.test(fullText)
          ? 'Électrique'
          : null);

  // Power / PTAC / Weight
  const powerOrWeight = findAttr([/puissance|cv|ch|hp|ptac|poids|charge|capacit[eé]|couchage/i]);

  const inStock = product.stock === null || product.stock > 0;
  const primaryCategory = product.categories?.[0]?.name || 'Véhicule & Équipement';

  const specCards: Array<{ label: string; value: string; highlight?: boolean }> = [
    { label: 'État', value: condition, highlight: true },
    { label: 'Disponibilité', value: inStock ? 'Disponible en parc' : 'Sur commande' },
    { label: 'Catégorie', value: primaryCategory },
  ];

  if (year) specCards.push({ label: 'Année', value: year });
  if (mileage) specCards.push({ label: 'Kilométrage / Heures', value: mileage });
  if (transmission) specCards.push({ label: 'Transmission', value: transmission });
  if (fuel) specCards.push({ label: 'Carburant', value: fuel });
  if (powerOrWeight) specCards.push({ label: 'Capacité / Puissance', value: powerOrWeight });

  // Add warranty as a consistent reassuring spec
  specCards.push({
    label: 'Garantie',
    value: isNew ? 'Garantie constructeur incluse' : 'Révisé & garanti 12 mois',
  });

  return {
    year,
    condition,
    isNew,
    inStock,
    primaryCategory,
    specCards: specCards.slice(0, 6),
    extraAttributes: attrs,
  };
}

export default function ProductPageClient({
  product,
  enableBuyNow = false,
  translations,
  shippingInfo,
  contactSlug = 'contact',
  serviceAddons = [],
}: ProductPageClientProps) {
  const [variationImage, setVariationImage] = useState<string | null>(null);
  const locale = useCareiLocale();
  const dict = useCareiDict();

  const reviews = product.reviews || [];
  const avgRating =
    reviews.length > 0
      ? reviews.reduce((acc: number, curr: any) => acc + curr.rating, 0) / reviews.length
      : 0;

  const t = translations;
  const vehicle = useMemo(() => extractVehicleSpecs(product), [product]);
  const sku = product.id.split('-')[0].toUpperCase();

  const quoteHref = useMemo(() => {
    const params = new URLSearchParams({
      subject: `Demande d'information / Réservation : ${product.title}`,
      details: `Bonjour, je souhaite obtenir plus d'informations ou réserver : ${product.title} (Réf. ${sku}).`,
    });
    return localizePath(`/demander-un-devis?${params.toString()}`, locale);
  }, [product.title, sku, locale]);

  return (
    <>
      {/* Galerie — reçoit l'image de variation pour l'afficher en priorité */}
      <ProductGallery
        images={product.images}
        title={product.title}
        discountLabel={product.discountLabel}
        compareAtPrice={product.compareAtPrice}
        price={product.price}
        activeVariationImage={variationImage}
      />

      {/* Colonne droite : fiche véhicule structurée */}
      <div className="w-full lg:w-1/2 flex flex-col">
        {/* Top Badges: Catégorie, État, Année, Référence */}
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-xs font-bold uppercase tracking-wide">
            {vehicle.primaryCategory}
          </span>
          <span
            className={`inline-flex items-center px-2.5 py-1 rounded-md border text-xs font-bold ${
              vehicle.isNew
                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                : 'bg-amber-50 text-amber-800 border-amber-200'
            }`}
          >
            {vehicle.condition}
          </span>
          {vehicle.year && (
            <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-[#141720] text-white text-xs font-bold tabular-nums">
              {vehicle.year}
            </span>
          )}
          <span className="text-xs font-mono text-slate-400 ml-auto">Réf. {sku}</span>
        </div>

        {/* Titre */}
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-3 leading-tight">
          {product.title}
        </h1>

        {/* Marque & Avis */}
        <div className="flex flex-wrap items-center gap-4 mb-5 text-sm text-slate-500">
          {product.brand && (
            <div className="flex items-center">
              {product.brand.logo ? (
                <Image
                  width={120}
                  height={40}
                  src={product.brand.logo}
                  alt={product.brand.name}
                  className="h-8 w-auto object-contain rounded-sm"
                />
              ) : (
                <span className="text-xs text-slate-600 uppercase tracking-wider font-bold">
                  {product.brand.name}
                </span>
              )}
            </div>
          )}

          {reviews.length > 0 && (
            <div className="flex items-center gap-1.5">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} filled={i <= Math.round(avgRating)} />
                ))}
              </div>
              <span className="text-slate-600 font-medium">
                {t?.customer_reviews ?? `${reviews.length} avis`}
              </span>
            </div>
          )}
        </div>

        {/* Fiche technique rapide (spécifique Utilitaires, Remorques, Caravanes, Engins) */}
        <div
          aria-label="Caractéristiques principales"
          className="mb-6 rounded-2xl bg-slate-50 border border-slate-200/90 p-4"
        >
          <div className="flex items-center justify-between mb-3">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
              Caractéristiques principales
            </p>
            <span
              className={`inline-flex items-center gap-1.5 text-xs font-bold ${
                vehicle.inStock ? 'text-emerald-700' : 'text-amber-700'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  vehicle.inStock ? 'bg-emerald-500' : 'bg-amber-500'
                }`}
              />
              {vehicle.inStock ? 'En stock' : 'Sur commande'}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {vehicle.specCards.map((spec) => (
              <div
                key={spec.label}
                className="rounded-xl bg-white border border-slate-200/80 px-3 py-2.5"
              >
                <span className="block text-[11px] font-semibold text-slate-500">
                  {spec.label}
                </span>
                <span className="mt-0.5 block text-xs sm:text-sm font-bold text-slate-900 truncate">
                  {spec.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Prix, Variations & Actions Panier / Achat */}
        <ProductActions
          product={product as any}
          enableBuyNow={enableBuyNow}
          onVariationChange={(image: string | null) => setVariationImage(image)}
          shippingInfo={shippingInfo}
          contactSlug={contactSlug}
          serviceAddons={serviceAddons}
        />

        {/* Bloc Conseiller dédié & Réservation rapide */}
        <div className="mt-5 mb-6 rounded-2xl bg-[#141720] text-white p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#FF4D1A]">
              Conseiller ROULEZ UTILITAIRES
            </p>
            <p className="text-sm font-bold text-white mt-0.5">
              Besoin d&apos;un devis transport ou financement ?
            </p>
            <p className="text-xs text-slate-400 mt-0.5">
              Réponse sous 24h • 10 cours La Fayette, 03300 Cusset
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2 shrink-0">
            <Link
              href={quoteHref}
              className="inline-flex items-center justify-center rounded-xl bg-[#FF4D1A] hover:bg-[#E03E10] text-white text-xs font-bold px-4 py-2.5 transition whitespace-nowrap"
            >
              {dict.header.requestQuote || 'Demander un devis'}
            </Link>
            <a
              href="tel:+33774367737"
              className="inline-flex items-center justify-center rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs font-bold px-4 py-2.5 transition whitespace-nowrap"
            >
              +33 774367737
            </a>
          </div>
        </div>

        {/* Méta & Catégories */}
        <div className="space-y-2 text-xs sm:text-sm pt-4 border-t border-slate-100 text-slate-600">
          <p>
            <span className="font-semibold text-slate-900">{t?.sku ?? 'Référence :'} </span>
            {sku}
          </p>
          <p>
            <span className="font-semibold text-slate-900">{t?.categories ?? 'Catégories :'} </span>
            {product.categories && product.categories.length > 0
              ? product.categories.map((c: any, index: number) => (
                  <span key={c.id}>
                    <Link
                      href={`/produkt-kategorie/${c.slug || c.id}`}
                      className="hover:text-[#FF4D1A] hover:underline transition-colors"
                    >
                      {c.name}
                    </Link>
                    {index < product.categories!.length - 1 ? ', ' : ''}
                  </span>
                ))
              : (t?.uncategorized ?? 'Non classé')}
          </p>
          {product.tags && product.tags.length > 0 && (
            <p>
              <span className="font-semibold text-slate-900">{t?.tags ?? 'Mots-clés :'} </span>
              {product.tags.map((tag: any, index: number) => (
                <span key={tag.id}>
                  <Link
                    href={`/shop?tag=${tag.slug || tag.id}`}
                    className="hover:text-[#FF4D1A] hover:underline transition-colors"
                  >
                    {tag.name}
                  </Link>
                  {index < product.tags!.length - 1 ? ', ' : ''}
                </span>
              ))}
            </p>
          )}
        </div>
      </div>
    </>
  );
}
