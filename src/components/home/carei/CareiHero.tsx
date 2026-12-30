'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  CAREI_CATEGORIES,
  type CareiCatalogItem,
  type CareiCategorySlug,
  type CareiCondition,
} from '@/lib/careiCatalog';
import { localizePath } from '@/i18n/config';
import { useCareiDict, useCareiLocale } from '@/i18n/useCareiDict';
import { useCurrency } from '@/components/CurrencyProvider';

export type HeroConditionFilter = 'all' | CareiCondition;

interface CareiHeroProps {
  conditionFilter: HeroConditionFilter;
  setConditionFilter: (val: HeroConditionFilter) => void;
  searchQuery: string;
  setSearchQuery: (val: string) => void;
  categoryFilter: 'all' | CareiCategorySlug;
  setCategoryFilter: (val: 'all' | CareiCategorySlug) => void;
  maxPriceFilter: string;
  setMaxPriceFilter: (val: string) => void;
  onSearchSubmit: () => void;
  totalUnitsCount: number;
  matchingItems?: CareiCatalogItem[];
}

export default function CareiHero({
  conditionFilter,
  setConditionFilter,
  searchQuery,
  setSearchQuery,
  categoryFilter,
  setCategoryFilter,
  maxPriceFilter,
  setMaxPriceFilter,
  onSearchSubmit,
  totalUnitsCount,
  matchingItems = [],
}: CareiHeroProps) {
  const locale = useCareiLocale();
  const dict = useCareiDict();
  const h = dict.hero;
  const { currency, formatWholePrice } = useCurrency();

  const conditionTabs: Array<{ value: HeroConditionFilter; label: string }> = [
    { value: 'all', label: h.conditionTabs.all },
    { value: 'Neuf', label: h.conditionTabs.neuf },
    { value: 'Occasion', label: h.conditionTabs.occasion },
  ];

  const hasActiveFilter =
    searchQuery.trim().length > 0 ||
    categoryFilter !== 'all' ||
    conditionFilter !== 'all' ||
    maxPriceFilter !== 'all';

  const previewItems = hasActiveFilter ? matchingItems.slice(0, 3) : [];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchSubmit();
  };

  return (
    <section className="relative overflow-hidden bg-[#141720] text-white">
      {/* Background Photo */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-roulez-utilitaire.png"
          alt="ROULEZ UTILITAIRES"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-45"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#141720]/95 via-[#141720]/82 to-[#141720]/60"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#141720] via-transparent to-[#141720]/40"
          aria-hidden="true"
        />
      </div>

      {/* 2-Column Content: Left Value Proposition, Right Structured Ajax Search */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 sm:pt-14 sm:pb-16 lg:pt-20 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* LEFT: Headline, Value Proposition, CTAs & Metrics */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md border border-white/15 px-3.5 py-1.5 text-[11px] sm:text-xs font-bold tracking-wider uppercase text-orange-300 mb-5 animate-hero-tag">
              <span className="h-2 w-2 rounded-full bg-[#FF4D1A]" />
              <span>{h.eyebrow}</span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-[1.1] text-white animate-hero-title">
              {h.titleStart}
              <span className="text-[#FF4D1A]">{h.titleAccent}</span>
            </h1>

            <p className="mt-4 sm:mt-5 text-sm sm:text-lg text-slate-300 leading-relaxed max-w-2xl animate-hero-subtitle">
              {h.subtitle}
            </p>

            {/* Quick CTAs */}
            <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onSearchSubmit}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#FF4D1A] hover:bg-[#E03E10] text-white font-bold text-sm px-6 py-3.5 shadow-lg shadow-orange-600/25 transition cursor-pointer"
              >
                <span>Voir nos annonces</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
              <Link
                href={localizePath('/demander-un-devis', locale)}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-bold text-sm px-6 py-3.5 backdrop-blur-sm transition"
              >
                <span>Demander un devis</span>
              </Link>
            </div>

            {/* Key Metrics */}
            <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {h.metrics.map((m, idx) => (
                <div key={idx}>
                  <div className="text-lg sm:text-xl font-extrabold text-white">
                    {m.isDynamicCount ? `${totalUnitsCount}+` : m.value}
                  </div>
                  <div className="text-[11px] sm:text-xs text-slate-400 mt-0.5 leading-snug">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: Structured Ajax Search Card */}
          <div className="lg:col-span-5 animate-hero-price">
            <div className="rounded-2xl bg-white p-5 sm:p-6 shadow-2xl shadow-black/50 border border-slate-200/80 text-slate-900">
              {/* Card Header */}
              <div className="flex items-center justify-between gap-2 pb-4 mb-4 border-b border-slate-100">
                <div>
                  <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
                    Recherche rapide
                  </h2>
                  <p className="text-xs text-slate-500">
                    Filtrez notre stock en temps réel
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 border border-orange-200 px-2.5 py-1 text-xs font-bold text-[#EA580C] tabular-nums">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FF4D1A]" />
                  {matchingItems.length} {matchingItems.length > 1 ? 'offres' : 'offre'}
                </span>
              </div>

              {/* Condition Tabs */}
              <div className="grid grid-cols-3 gap-1 bg-slate-100 p-1 rounded-xl mb-4">
                {conditionTabs.map((tab) => {
                  const active = conditionFilter === tab.value;
                  return (
                    <button
                      key={tab.value}
                      type="button"
                      onClick={() => setConditionFilter(tab.value)}
                      className={`py-2 rounded-lg text-xs sm:text-sm font-bold text-center transition cursor-pointer ${
                        active
                          ? 'bg-[#141720] text-white shadow-xs'
                          : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Structured Search Form */}
              <form onSubmit={handleSubmit} className="space-y-3.5">
                <div>
                  <label htmlFor="carei-hero-search" className="block text-xs font-bold text-slate-700 mb-1.5">
                    {h.searchLabel}
                  </label>
                  <div className="relative">
                    <svg
                      className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                      />
                    </svg>
                    <input
                      id="carei-hero-search"
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={h.searchPlaceholder}
                      className="w-full h-11 pl-10 pr-8 rounded-xl border border-slate-200 bg-slate-50/70 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-[#FF4D1A] focus:outline-none transition"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        aria-label="Effacer"
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-1 cursor-pointer"
                      >
                        ✕
                      </button>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="carei-hero-category" className="block text-xs font-bold text-slate-700 mb-1.5">
                      {h.categoryLabel}
                    </label>
                    <select
                      id="carei-hero-category"
                      value={categoryFilter}
                      onChange={(e) => setCategoryFilter(e.target.value as 'all' | CareiCategorySlug)}
                      className="w-full h-11 px-3 rounded-xl border border-slate-200 bg-slate-50/70 text-xs sm:text-sm font-medium text-slate-800 focus:bg-white focus:border-[#FF4D1A] focus:outline-none transition"
                    >
                      <option value="all">{h.allCategoriesOption}</option>
                      {CAREI_CATEGORIES.map((cat) => (
                        <option key={cat.slug} value={cat.slug}>
                          {dict.categories[cat.slug]?.name || cat.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="carei-hero-budget" className="block text-xs font-bold text-slate-700 mb-1.5">
                      {h.budgetLabel}
                    </label>
                    <select
                      id="carei-hero-budget"
                      value={maxPriceFilter}
                      onChange={(e) => setMaxPriceFilter(e.target.value)}
                      className="w-full h-11 px-3 rounded-xl border border-slate-200 bg-slate-50/70 text-xs sm:text-sm font-medium text-slate-800 focus:bg-white focus:border-[#FF4D1A] focus:outline-none transition"
                    >
                      <option value="all">{h.allBudgetsOption}</option>
                      <option value="5000">
                        {currency === 'EUR' ? "Jusqu'à 5 000 €" : `≤ ${formatWholePrice(5000)}`}
                      </option>
                      <option value="15000">
                        {currency === 'EUR' ? "Jusqu'à 15 000 €" : `≤ ${formatWholePrice(15000)}`}
                      </option>
                      <option value="30000">
                        {currency === 'EUR' ? "Jusqu'à 30 000 €" : `≤ ${formatWholePrice(30000)}`}
                      </option>
                      <option value="50000">
                        {currency === 'EUR' ? "Jusqu'à 50 000 €" : `≤ ${formatWholePrice(50000)}`}
                      </option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full h-12 rounded-xl bg-[#FF4D1A] hover:bg-[#E03E10] text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg shadow-orange-600/20 transition cursor-pointer"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  <span>{h.searchBtn} ({matchingItems.length})</span>
                </button>
              </form>

              {/* Live Ajax Preview Results */}
              {hasActiveFilter && (
                <div className="mt-4 pt-3.5 border-t border-slate-100">
                  {previewItems.length > 0 ? (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        <span>Résultats en direct</span>
                        <button
                          type="button"
                          onClick={onSearchSubmit}
                          className="text-[#FF4D1A] hover:underline cursor-pointer"
                        >
                          Tout voir ({matchingItems.length})
                        </button>
                      </div>
                      {previewItems.map((item) => (
                        <Link
                          key={item.id}
                          href={localizePath(`/produkt/${item.slug}`, locale)}
                          className="flex items-center gap-3 p-2 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-200 transition group"
                        >
                          <div className="relative w-14 h-10 rounded-lg overflow-hidden bg-slate-100 shrink-0">
                            <Image
                              src={item.image}
                              alt={item.title}
                              fill
                              sizes="56px"
                              className="object-cover"
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-xs font-bold text-slate-900 truncate group-hover:text-[#FF4D1A] transition">
                              {item.title}
                            </p>
                            <p className="text-[11px] text-slate-500">
                              {item.condition}{item.year ? ` • ${item.year}` : ''}
                            </p>
                          </div>
                          <div className="text-xs font-extrabold text-[#FF4D1A] shrink-0">
                            {item.price > 0 ? formatWholePrice(item.price) : dict.catalog.onQuote}
                          </div>
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-slate-500 text-center py-2">
                      Aucune annonce ne correspond à ces critères.
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
