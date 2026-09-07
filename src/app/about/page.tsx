import React from 'react';
import Link from 'next/link';
import { ShieldCheck, Lock, CheckCircle2, ArrowRight, Compass, Sparkles, Heart } from 'lucide-react';

export const metadata = {
  title: 'About WhatNow? | First-Response Emergency Engine',
  description: 'WhatNow? turns stressful, confusing situations into clear next steps with structured guidance, verified sources, and local privacy.',
};

export default function AboutPage() {
  const pillars = [
    { title: 'PANIC', desc: 'Something unexpected has happened.', icon: '⚡' },
    { title: 'CLARITY', desc: 'Understand what matters most right now.', icon: '💡' },
    { title: 'ACTION', desc: 'Follow practical, prioritized next steps.', icon: '📋' },
    { title: 'CONTROL', desc: 'Know what to do next and what to prepare for.', icon: '🛡️' },
  ];

  return (
    <div className="min-h-screen bg-warm-50 py-12 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-12">
        {/* Hero */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100 text-amber-900 text-xs font-bold">
            <Compass className="w-4 h-4 text-amber-700" />
            <span>Digital First-Response Platform</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-charcoal-900 tracking-tight leading-tight">
            Something happened? <br />
            <span className="text-amber-700">Know what to do next.</span>
          </h1>

          <p className="text-stone-600 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            WhatNow? turns stressful, confusing situations into clear next steps — helping you figure out what to do immediately, what to avoid, and where to turn.
          </p>
        </div>

        {/* The Problem */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-stone-200 shadow-soft-sm space-y-4">
          <h2 className="text-xl sm:text-2xl font-extrabold text-charcoal-900">
            The Problem When Something Goes Wrong
          </h2>
          <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
            When an emergency happens — whether you lose your passport abroad, your phone gets stolen on a bus, or an unauthorized card charge appears — the hardest part is often figuring out what to do first.
          </p>
          <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
            People are forced to search scattered websites across government portals, bank helplines, airline policies, insurance requirements, and device recovery pages while standing on a street corner under stress.
          </p>
          <p className="text-stone-600 font-semibold text-sm sm:text-base text-charcoal-900">
            WhatNow? brings relevant first-response guidance into one calm, structured, and verified experience.
          </p>
        </div>

        {/* Four Pillars */}
        <div className="space-y-4">
          <h2 className="text-xs font-bold text-stone-500 uppercase tracking-wider text-center">
            Built Around Four Things
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {pillars.map((p) => (
              <div key={p.title} className="p-5 rounded-2xl bg-white border border-stone-200 shadow-soft-xs space-y-2">
                <div className="text-2xl">{p.icon}</div>
                <div className="font-extrabold text-charcoal-900 text-sm">{p.title}</div>
                <div className="text-xs text-stone-600 leading-relaxed">{p.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* How WhatNow Works */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-stone-200 shadow-soft-sm space-y-4">
          <h2 className="text-xl sm:text-2xl font-extrabold text-charcoal-900">
            How WhatNow? Works
          </h2>
          <ol className="space-y-3 text-xs sm:text-sm text-stone-700 list-decimal list-inside leading-relaxed">
            <li><strong>Describe what happened:</strong> Type your situation in plain English or select from 52 scenarios.</li>
            <li><strong>Identify the situation:</strong> WhatNow? matches exact emergency protocols and candidate scenarios.</li>
            <li><strong>Retrieve structured guidance:</strong> Get prioritized immediate actions (0–30 min, 24h, 7d).</li>
            <li><strong>Apply location context:</strong> International travel context prioritizes consular/embassy guidance.</li>
            <li><strong>Check official sources:</strong> Every critical step links to verified official authorities.</li>
            <li><strong>Get AI assistance:</strong> The local conversational assistant provides empathetic, grounded answers.</li>
          </ol>
        </div>

        {/* Philosophy */}
        <div className="bg-charcoal-900 text-warm-50 p-6 sm:p-8 rounded-3xl shadow-soft-md space-y-4">
          <h2 className="text-xl sm:text-2xl font-extrabold text-white flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-amber-400" />
            <span>WhatNow? Core Philosophy</span>
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-stone-300">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Clear before clever.</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Action before information overload.</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Official sources over guesswork.</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Context matters.</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Privacy by default.</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
              <span>AI should assist, not invent.</span>
            </li>
          </ul>
        </div>

        {/* Creator Preview CTA */}
        <div className="p-6 rounded-3xl bg-amber-100/70 border border-amber-300 text-charcoal-900 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="font-extrabold text-base text-charcoal-900">Why I Built WhatNow?</h3>
            <p className="text-xs text-stone-700">Read the personal story and vision behind the independent project.</p>
          </div>

          <Link
            href="/about/creator"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-charcoal-900 text-white font-bold text-xs shadow-soft-xs hover:bg-charcoal-800 transition-all shrink-0"
          >
            <span>Meet the person behind WhatNow?</span>
            <ArrowRight className="w-4 h-4 text-amber-400" />
          </Link>
        </div>
      </div>
    </div>
  );
}
