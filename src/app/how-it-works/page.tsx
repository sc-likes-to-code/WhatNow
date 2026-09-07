import React from 'react';
import Link from 'next/link';
import { ShieldCheck, Compass, Zap, CheckCircle2, ArrowRight, Calendar, Sparkles } from 'lucide-react';

export const metadata = {
  title: 'How WhatNow? Works | Calm First-Response Engine',
  description: 'Understand how WhatNow? turns stressful emergencies into prioritized next steps, official source links, and Google Calendar reminders.',
};

export default function HowItWorksPage() {
  const steps = [
    {
      num: 1,
      title: 'Tell us what happened',
      desc: 'Describe your situation in simple natural language (e.g. "I lost my passport in Singapore") or select from 52 emergency scenarios.',
    },
    {
      num: 2,
      title: 'Identify the situation',
      desc: 'WhatNow? matches exact emergency protocols and candidate scenarios without forcing broad guesswork.',
    },
    {
      num: 3,
      title: 'Get prioritized next steps',
      desc: 'Follow clear, staged response timelines: DO THIS NOW, Next 30 Minutes, Next 24 Hours, and Next 7 Days.',
    },
    {
      num: 4,
      title: 'Use location context when relevant',
      desc: 'Select your current country and home country. International travel context automatically prioritizes embassy and consular Desk guidance.',
    },
    {
      num: 5,
      title: 'Check verified official sources',
      desc: 'Every critical step links directly to verified official authorities (CEIR, State Dept, RBI, Bank portals).',
    },
    {
      num: 6,
      title: 'Prepare what you need',
      desc: 'Use printable Emergency Kits and factual statement generator templates to organize police and bank declarations.',
    },
    {
      num: 7,
      title: 'Add statutory deadlines to Google Calendar',
      desc: 'One-click "+ Add to Google Calendar" pre-populates official deadlines and timeframes with zero account registration.',
    },
  ];

  return (
    <div className="min-h-screen bg-warm-50 py-12 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-12">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100 text-amber-900 text-xs font-bold">
            <Zap className="w-4 h-4 text-amber-700" />
            <span>Calm Response Methodology</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-charcoal-900 tracking-tight">
            How WhatNow? Works
          </h1>
          <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
            A digital first-response engine built to move you from panic to clarity in under 30 seconds.
          </p>
        </div>

        {/* 7 Steps */}
        <div className="space-y-4 bg-white p-6 sm:p-10 rounded-3xl border border-stone-200 shadow-soft-sm">
          {steps.map((s, idx) => (
            <div key={s.num} className={`flex items-start gap-4 ${idx !== 0 ? 'border-t border-stone-100 pt-6' : ''}`}>
              <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-900 font-extrabold flex items-center justify-center text-base shrink-0 shadow-soft-xs">
                {s.num}
              </div>
              <div className="space-y-1">
                <h2 className="text-lg sm:text-xl font-extrabold text-charcoal-900">{s.title}</h2>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Role of AI Explanation */}
        <div className="bg-charcoal-900 text-warm-50 p-6 sm:p-8 rounded-3xl shadow-soft-md space-y-4">
          <div className="flex items-center gap-2 text-amber-400 font-extrabold text-lg">
            <Sparkles className="w-5 h-5" />
            <h3>The Role of AI in WhatNow?</h3>
          </div>
          <div className="space-y-3 text-xs sm:text-sm text-stone-300 leading-relaxed">
            <p>
              AI serves as an empathetic interpreter, intent classifier, and conversational personalization layer. It helps understand what you are describing in plain language and guides you through existing WhatNow knowledge.
            </p>
            <p className="font-semibold text-white bg-charcoal-800 p-4 rounded-2xl border border-stone-700">
              AI does NOT independently invent official emergency procedures, government links, helpline numbers, deadlines, fees, or legal requirements. All official data is grounded strictly in WhatNow&apos;s structured emergency dataset and verified source registry.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link
            href="/emergencies"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-600 text-charcoal-900 font-extrabold text-sm shadow-soft-sm transition-all"
          >
            <span>Explore All Emergency Guides</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
