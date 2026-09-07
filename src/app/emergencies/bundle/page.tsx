'use client';

import React, { Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { createEmergencyBundle } from '@/lib/bundler';
import { ChecklistSection } from '@/components/emergency/ChecklistSection';
import { SeverityBadge } from '@/components/common/SeverityBadge';
import { IconRenderer } from '@/components/common/IconRenderer';
import { ArrowLeft, Layers, AlertOctagon, Clock, ShieldCheck, FileCheck } from 'lucide-react';

function BundleContent() {
  const searchParams = useSearchParams();
  const rawSlugs = searchParams.get('slugs') || 'phone-lost,card-stolen';
  const slugList = rawSlugs.split(',').map((s) => s.trim()).filter(Boolean);

  const bundle = createEmergencyBundle(slugList);

  return (
    <div className="min-h-screen bg-warm-50 py-8 sm:py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Back Nav */}
        <div className="mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-stone-600 hover:text-charcoal-900 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
        </div>

        {/* Bundle Title Header */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-soft-sm mb-8 space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <SeverityBadge severity={bundle.highestSeverity} />
            <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-800 bg-amber-100/70 px-2.5 py-1 rounded-full">
              <Layers className="w-3.5 h-3.5" />
              <span>Multi-Emergency Bundle</span>
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-charcoal-900 tracking-tight">
            {bundle.title}
          </h1>

          <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
            {bundle.shortDescription}
          </p>

          {/* Involved Scenarios Badges */}
          <div className="pt-3 border-t border-stone-100 flex flex-wrap gap-2">
            <span className="text-xs font-semibold text-stone-400 self-center">Combined:</span>
            {bundle.involvedScenarios.map((scen) => (
              <Link
                key={scen.id}
                href={`/emergencies/${scen.slug}`}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-warm-100 border border-stone-200 text-xs font-bold text-charcoal-900 hover:bg-stone-200 transition-colors"
              >
                <IconRenderer name={scen.iconName} className="w-3.5 h-3.5 text-amber-700" />
                <span>{scen.title}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* COMBINED DO THIS NOW */}
        <ChecklistSection
          slug={bundle.id}
          title="COMBINED URGENT ACTIONS"
          items={bundle.combinedImmediateActions}
          iconEmoji="⚡"
        />

        {/* COMBINED WARNINGS */}
        {bundle.combinedWarnings.length > 0 && (
          <section className="bg-red-50/60 rounded-2xl p-5 sm:p-7 border border-red-200/80 mb-8">
            <div className="flex items-center gap-2.5 mb-4">
              <AlertOctagon className="w-6 h-6 text-red-600 shrink-0" />
              <h2 className="text-xl font-extrabold text-red-950 tracking-tight">
                COMBINED WARNINGS
              </h2>
            </div>
            <ul className="space-y-2.5">
              {bundle.combinedWarnings.map((warn, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 p-3 rounded-xl bg-white/80 border border-red-200/60 text-xs sm:text-sm font-semibold text-red-950"
                >
                  <span className="text-red-500 font-bold shrink-0">✕</span>
                  <span>{warn}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* COMBINED TIMELINE */}
        <section className="bg-white rounded-2xl p-5 sm:p-7 border border-stone-200 shadow-soft-sm mb-8 space-y-6">
          <div className="flex items-center gap-2.5 pb-3 border-b border-stone-100">
            <Clock className="w-6 h-6 text-amber-700" />
            <h2 className="text-xl font-extrabold text-charcoal-900 tracking-tight">
              COMBINED RECOVERY TIMELINE
            </h2>
          </div>

          <div className="space-y-4">
            <div>
              <h3 className="font-bold text-stone-900 text-sm mb-2">NEXT 30 MINUTES</h3>
              <div className="space-y-2">
                {bundle.combinedNext30Minutes.map((a) => (
                  <div key={a.id} className="p-3 rounded-xl bg-warm-50 border border-stone-200 text-xs sm:text-sm">
                    <span className="font-bold text-charcoal-900">{a.title}:</span> {a.description}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-bold text-stone-900 text-sm mb-2">NEXT 24 HOURS</h3>
              <div className="space-y-2">
                {bundle.combinedNext24Hours.map((a) => (
                  <div key={a.id} className="p-3 rounded-xl bg-warm-50 border border-stone-200 text-xs sm:text-sm">
                    <span className="font-bold text-charcoal-900">{a.title}:</span> {a.description}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default function BundlePage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-stone-500">Loading Bundle Plan...</div>}>
      <BundleContent />
    </Suspense>
  );
}
