'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Compass, ArrowRight, ArrowLeft, CheckCircle2, Sparkles, ShieldCheck } from 'lucide-react';
import { categories } from '@/data/categories';
import { allEmergencies } from '@/data/emergencies';
import { IconRenderer } from '@/components/common/IconRenderer';

export const GuidedUncertaintyFlow: React.FC = () => {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedScenarioSlug, setSelectedScenarioSlug] = useState<string | null>(null);

  const matchedCategory = categories.find((c) => c.id === selectedCategory);
  const categoryScenarios = allEmergencies.filter((e) => e.category === selectedCategory);
  const selectedScenario = allEmergencies.find((e) => e.slug === selectedScenarioSlug);

  const handleCategorySelect = (catId: string) => {
    setSelectedCategory(catId);
    setStep(2);
  };

  const handleScenarioSelect = (slug: string) => {
    setSelectedScenarioSlug(slug);
    setStep(3);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 sm:py-12">
      {/* Header */}
      <div className="text-center space-y-3 mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100/80 text-amber-900 text-xs font-semibold">
          <Compass className="w-3.5 h-3.5 text-amber-700" />
          <span>Guided Emergency Diagnosis</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-charcoal-900 tracking-tight">
          Let&apos;s figure this out together.
        </h1>

        <p className="text-stone-600 text-sm leading-relaxed">
          Answer 2 quick questions to get your personalized emergency action plan.
        </p>
      </div>

      {/* STEP 1: Select Category */}
      {step === 1 && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-soft-md space-y-6 animate-in fade-in">
          <div className="flex items-center justify-between text-xs font-bold text-stone-400 uppercase tracking-wider">
            <span>QUESTION 1 OF 2</span>
            <span>CATEGORY</span>
          </div>

          <h2 className="text-xl sm:text-2xl font-bold text-charcoal-900">
            What area does your emergency involve?
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => handleCategorySelect(cat.id)}
                className="p-4 rounded-2xl border border-stone-200/90 hover:border-amber-400 bg-warm-50/50 hover:bg-white text-left transition-all group flex items-start gap-3"
              >
                <div className="w-9 h-9 rounded-xl bg-warm-100 text-charcoal-800 flex items-center justify-center shrink-0 group-hover:bg-amber-100 group-hover:text-amber-900 transition-colors">
                  <IconRenderer name={cat.iconName} className="w-4.5 h-4.5" />
                </div>
                <div>
                  <div className="font-bold text-charcoal-900 text-sm group-hover:text-amber-900 transition-colors">
                    {cat.name}
                  </div>
                  <div className="text-xs text-stone-500 mt-0.5 line-clamp-1">{cat.description}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* STEP 2: Select Specific Situation */}
      {step === 2 && matchedCategory && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-soft-md space-y-6 animate-in fade-in">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setStep(1)}
              className="text-xs font-semibold text-stone-500 hover:text-stone-800 flex items-center gap-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back</span>
            </button>

            <span className="text-xs font-bold text-stone-400 uppercase tracking-wider">
              QUESTION 2 OF 2
            </span>
          </div>

          <h2 className="text-xl sm:text-2xl font-bold text-charcoal-900">
            Which situation matches best?
          </h2>

          <div className="space-y-2.5">
            {categoryScenarios.map((scen) => (
              <button
                key={scen.id}
                onClick={() => handleScenarioSelect(scen.slug)}
                className="w-full p-4 rounded-2xl border border-stone-200 hover:border-amber-400 bg-white hover:bg-amber-50/40 text-left transition-all flex items-center justify-between group"
              >
                <div>
                  <div className="font-bold text-charcoal-900 text-sm sm:text-base group-hover:text-amber-900 transition-colors">
                    {scen.title}
                  </div>
                  <div className="text-xs text-stone-500 mt-1 line-clamp-1">
                    {scen.shortDescription}
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-stone-400 group-hover:text-amber-800 shrink-0 ml-2" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* STEP 3: Confirm & Route */}
      {step === 3 && selectedScenario && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-soft-lg space-y-6 text-center animate-in fade-in">
          <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-900 flex items-center justify-center mx-auto">
            <Sparkles className="w-6 h-6" />
          </div>

          <div className="space-y-2">
            <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider">
              IDENTIFIED EMERGENCY PLAN
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-charcoal-900">
              {selectedScenario.title}
            </h2>
            <p className="text-sm text-stone-600 max-w-md mx-auto">
              {selectedScenario.shortDescription}
            </p>
          </div>

          <div className="pt-4 space-y-3">
            <Link
              href={`/emergencies/${selectedScenario.slug}`}
              className="w-full py-4 rounded-2xl bg-charcoal-900 hover:bg-charcoal-800 text-warm-50 font-bold text-base shadow-soft-sm flex items-center justify-center gap-2 transition-all"
            >
              <span>Get Immediate Action Plan</span>
              <ArrowRight className="w-5 h-5" />
            </Link>

            <button
              onClick={() => setStep(2)}
              className="text-xs font-semibold text-stone-500 hover:text-stone-800"
            >
              That&apos;s not quite right • Try another
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
