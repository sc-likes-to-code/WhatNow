'use client';

import React from 'react';
import Link from 'next/link';
import { categories } from '@/data/categories';
import { allEmergencies } from '@/data/emergencies';
import { IconRenderer } from '@/components/common/IconRenderer';
import { ArrowRight } from 'lucide-react';

export const CategoryGrid: React.FC = () => {
  return (
    <section className="py-14 sm:py-20 bg-warm-50 border-t border-stone-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-charcoal-900 tracking-tight">
            Browse by Situation Category
          </h2>
          <p className="text-base sm:text-lg text-stone-600 mt-2.5">
            Clear, actionable steps categorized by the type of emergency you are facing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat) => {
            const scenarios = allEmergencies.filter((e) => e.category === cat.id);

            return (
              <div
                key={cat.id}
                className="bg-white rounded-2xl p-5 border border-stone-200/80 shadow-soft-sm hover:shadow-soft-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-warm-100 text-charcoal-800 flex items-center justify-center">
                      <IconRenderer name={cat.iconName} className="w-5 h-5 text-amber-700" />
                    </div>
                    <div>
                      <h3 className="font-bold text-charcoal-900 text-base">{cat.name}</h3>
                      <p className="text-xs text-stone-500 line-clamp-1">{cat.description}</p>
                    </div>
                  </div>

                  <div className="space-y-1.5 pt-2 border-t border-stone-100">
                    {scenarios.slice(0, 3).map((item) => (
                      <Link
                        key={item.id}
                        href={`/emergencies/${item.slug}`}
                        className="group flex items-center justify-between py-1.5 px-2.5 rounded-lg hover:bg-warm-50 text-xs text-stone-700 hover:text-charcoal-950 font-medium transition-colors"
                      >
                        <span className="truncate">{item.title}</span>
                        <ArrowRight className="w-3 h-3 text-stone-400 group-hover:text-amber-700 group-hover:translate-x-0.5 transition-all" />
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between text-xs text-stone-500">
                  <span>{scenarios.length} scenarios</span>
                  <Link
                    href={`/emergencies?category=${cat.id}`}
                    className="font-semibold text-amber-800 hover:text-amber-950 flex items-center gap-1"
                  >
                    <span>Browse all</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
