'use client';

import React, { useState, useMemo, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { allEmergencies, searchEmergencies } from '@/data/emergencies';
import { categories } from '@/data/categories';
import { SeverityBadge } from '@/components/common/SeverityBadge';
import { IconRenderer } from '@/components/common/IconRenderer';
import { Search, Compass, ArrowRight, Layers, AlertCircle } from 'lucide-react';
import { CategoryId } from '@/types/emergency';

function DirectoryContent() {
  const searchParams = useSearchParams();
  const initialCategory = (searchParams.get('category') as CategoryId) || 'all';

  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);

  const filteredScenarios = useMemo(() => {
    let result = query.trim() ? searchEmergencies(query) : allEmergencies;

    if (selectedCategory !== 'all') {
      result = result.filter((e) => e.category === selectedCategory);
    }

    return result;
  }, [query, selectedCategory]);

  const commonBundles = [
    { title: 'Traveling + Lost Phone', slugs: 'passport-lost,phone-lost,missed-flight', desc: 'Passport, phone, and travel connection affected.' },
    { title: 'Stolen Wallet + Lost ID', slugs: 'card-stolen,document-lost,driving-licence-expired', desc: 'Cards, IDs, and driver authorization.' },
    { title: 'Scam + Unauthorized Transfer', slugs: 'upi-scam,unauthorized-transaction,bank-account-compromised', desc: 'Payment fraud and account protection.' },
  ];

  return (
    <div className="min-h-screen bg-warm-50 py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100/70 text-amber-900 text-xs sm:text-sm font-semibold mb-3.5">
            <Compass className="w-4 h-4" />
            <span>Emergency Directory & Intelligence</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-charcoal-900 tracking-tight">
            What emergency are you dealing with?
          </h1>
          <p className="text-stone-600 text-base sm:text-lg mt-3">
            Search naturally, select a scenario, or launch a multi-emergency bundle.
          </p>
        </div>

        {/* Quick Emergency Combinations / Bundles */}
        <div className="max-w-4xl mx-auto mb-10">
          <div className="flex items-center gap-2 mb-3">
            <Layers className="w-4 h-4 text-amber-700" />
            <h2 className="text-xs font-bold text-stone-500 uppercase tracking-wider">
              Common Multi-Emergency Bundles
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {commonBundles.map((b, idx) => (
              <Link
                key={idx}
                href={`/emergencies/bundle?slugs=${b.slugs}`}
                className="p-4 rounded-2xl bg-white border border-stone-200 shadow-soft-sm hover:border-amber-400 hover:shadow-soft-md transition-all group text-left"
              >
                <div className="font-bold text-charcoal-900 text-sm group-hover:text-amber-900 transition-colors">
                  {b.title}
                </div>
                <div className="text-xs text-stone-500 mt-1">{b.desc}</div>
                <div className="mt-3 text-xs font-bold text-amber-800 flex items-center gap-1">
                  <span>Build Combined Plan</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Search Bar & Category Filter Bar */}
        <div className="max-w-3xl mx-auto mb-8 space-y-4">
          <div className="relative flex items-center bg-white rounded-2xl border border-stone-200 shadow-soft-sm">
            <Search className="w-5 h-5 text-stone-400 absolute left-4" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Describe what happened in natural language..."
              className="w-full py-3.5 pl-12 pr-4 text-sm sm:text-base bg-transparent focus:outline-none text-charcoal-900 placeholder-stone-400 rounded-2xl"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="absolute right-4 text-xs font-semibold text-stone-400 hover:text-stone-600 bg-stone-100 px-2 py-1 rounded-md"
              >
                Clear
              </button>
            )}
          </div>

          {/* Category Chips */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                selectedCategory === 'all'
                  ? 'bg-charcoal-900 text-warm-50 shadow-soft-sm'
                  : 'bg-white text-stone-700 hover:bg-stone-100 border border-stone-200'
              }`}
            >
              All Scenarios ({allEmergencies.length})
            </button>
            {categories.map((cat) => {
              const count = allEmergencies.filter((e) => e.category === cat.id).length;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                    selectedCategory === cat.id
                      ? 'bg-charcoal-900 text-warm-50 shadow-soft-sm'
                      : 'bg-white text-stone-700 hover:bg-stone-100 border border-stone-200'
                  }`}
                >
                  {cat.name} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Scenarios Grid */}
        {filteredScenarios.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredScenarios.map((item) => (
              <Link
                key={item.id}
                href={`/emergencies/${item.slug}`}
                className="group bg-white rounded-2xl p-5 border border-stone-200 shadow-soft-sm hover:border-amber-400 hover:shadow-soft-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-warm-100 text-charcoal-800 flex items-center justify-center group-hover:bg-amber-100 group-hover:text-amber-900 transition-colors">
                      <IconRenderer name={item.iconName} className="w-5 h-5" />
                    </div>
                    <SeverityBadge severity={item.severity} />
                  </div>

                  <h3 className="font-bold text-charcoal-900 text-base group-hover:text-amber-900 transition-colors mb-2 leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-xs text-stone-600 leading-relaxed line-clamp-3">
                    {item.shortDescription}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-stone-100 flex items-center justify-between text-xs text-stone-500">
                  <span className="capitalize text-[11px] font-semibold text-stone-400">
                    Category: {item.category}
                  </span>
                  <span className="font-bold text-amber-800 group-hover:text-amber-950 flex items-center gap-1">
                    Get Response Plan →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl p-10 text-center max-w-md mx-auto space-y-3 border border-stone-200 shadow-soft-sm">
            <AlertCircle className="w-10 h-10 text-amber-600 mx-auto" />
            <h3 className="font-bold text-charcoal-900 text-lg">We couldn&apos;t find that scenario.</h3>
            <p className="text-xs text-stone-600">
              Try our guided emergency diagnosis tool to narrow down your situation.
            </p>
            <Link
              href="/emergencies/discover"
              className="inline-block px-4 py-2 rounded-xl bg-charcoal-900 text-white font-semibold text-xs mt-2"
            >
              Start Guided Diagnosis →
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

export default function DirectoryPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-stone-500">Loading Directory...</div>}>
      <DirectoryContent />
    </Suspense>
  );
}
