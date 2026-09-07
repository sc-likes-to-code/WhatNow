import React from 'react';
import { HeroSearch } from '@/components/home/HeroSearch';
import { CategoryGrid } from '@/components/home/CategoryGrid';
import Link from 'next/link';
import { ArrowRight, ShieldCheck, Zap, Compass, CheckCircle2 } from 'lucide-react';
import { allEmergencies } from '@/data/emergencies';

export default function HomePage() {
  const totalScenarios = allEmergencies.length;
  return (
    <div className="space-y-0">
      {/* Hero Section */}
      <HeroSearch />

      {/* Categories Grid */}
      <CategoryGrid />

      {/* How WhatNow Works Brief Section */}
      <section className="py-16 bg-white border-t border-stone-200/60">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold text-amber-700 uppercase tracking-widest">
              Built for stressful moments
            </span>
            <h2 className="text-3xl font-extrabold text-charcoal-900 tracking-tight mt-2">
              From Panic to Control in Minutes
            </h2>
            <p className="text-stone-600 text-sm sm:text-base mt-2">
              When an incident occurs, traditional search results bury crucial steps under blog ads and generic advice. WhatNow? cuts through the noise.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="p-5 rounded-2xl bg-warm-50 border border-stone-200 text-left space-y-3">
              <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-900 font-bold flex items-center justify-center text-sm">
                1
              </div>
              <h3 className="font-bold text-charcoal-900 text-base">Select Situation</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Tell us what happened in plain human language without navigating complex bureaucracy.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-warm-50 border border-stone-200 text-left space-y-3">
              <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-900 font-bold flex items-center justify-center text-sm">
                2
              </div>
              <h3 className="font-bold text-charcoal-900 text-base">Answer Quick Diagnostic</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                1-2 simple questions tailor recommendations to your specific device, location, or status.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-warm-50 border border-stone-200 text-left space-y-3">
              <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-900 font-bold flex items-center justify-center text-sm">
                3
              </div>
              <h3 className="font-bold text-charcoal-900 text-base">DO THIS NOW</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Work through the top 3-5 immediate containment steps with instant completion tracking.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-warm-50 border border-stone-200 text-left space-y-3">
              <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-900 font-bold flex items-center justify-center text-sm">
                4
              </div>
              <h3 className="font-bold text-charcoal-900 text-base">Follow-up Timeline</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Transition to Next 30 Minutes, 24 Hours, and 7 Days with complete peace of mind.
              </p>
            </div>
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/emergencies"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-charcoal-900 text-warm-50 font-bold text-sm shadow-soft-sm hover:bg-charcoal-800 transition-all"
            >
              <span>Explore All {totalScenarios} Emergency Scenarios</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
