import React from 'react';
import Link from 'next/link';
import { ShieldCheck, Sparkles, AlertCircle, CheckCircle2, Lock, ArrowRight } from 'lucide-react';

export const metadata = {
  title: 'AI & Safety | WhatNow?',
  description: 'Understand the AI & Safety architecture of WhatNow? — separating AI interpretation from authoritative structured emergency datasets.',
};

export default function AISafetyPage() {
  return (
    <div className="min-h-screen bg-warm-50 py-12 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100 text-amber-900 text-xs font-bold">
            <Sparkles className="w-4 h-4 text-amber-700" />
            <span>AI & Architectural Safety Boundary</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-charcoal-900 tracking-tight">
            AI & Safety Standards
          </h1>
          <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
            How WhatNow? uses AI to assist human decision-making without allowing artificial intelligence to hallucinate emergency procedures.
          </p>
        </div>

        {/* Section: What AI Does vs Does NOT Do */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* What AI Does */}
          <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-soft-sm space-y-4">
            <div className="flex items-center gap-2 text-emerald-800 font-extrabold text-lg">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <h2>What AI Does</h2>
            </div>
            <ul className="space-y-3 text-xs sm:text-sm text-stone-700 leading-relaxed">
              <li className="flex items-start gap-2">
                <span className="text-emerald-600 font-bold">•</span>
                <span><strong>Understands Natural Language:</strong> Interprets everyday descriptions like &quot;someone took my backpack on the train&quot;.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-600 font-bold">•</span>
                <span><strong>Identifies Situations:</strong> Matches user descriptions to 52 structured candidate scenarios.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-600 font-bold">•</span>
                <span><strong>Personalizes Context:</strong> Tailors explanations based on location (e.g. travelling overseas).</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-600 font-bold">•</span>
                <span><strong>Conversational Assistance:</strong> Reassures users and breaks complex recovery timelines into small, manageable steps.</span>
              </li>
            </ul>
          </div>

          {/* What AI Does NOT Do */}
          <div className="bg-white p-6 rounded-3xl border border-red-200 shadow-soft-sm space-y-4">
            <div className="flex items-center gap-2 text-red-900 font-extrabold text-lg">
              <AlertCircle className="w-5 h-5 text-red-600" />
              <h2>What AI Does NOT Do</h2>
            </div>
            <ul className="space-y-3 text-xs sm:text-sm text-stone-700 leading-relaxed">
              <li className="flex items-start gap-2">
                <span className="text-red-600 font-bold">•</span>
                <span><strong>No Invented Procedures:</strong> AI is prohibited from inventing emergency steps or legal requirements.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-600 font-bold">•</span>
                <span><strong>No Fake Helpline Numbers:</strong> Emergency numbers and official links come strictly from verified registries.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-600 font-bold">•</span>
                <span><strong>No Invented Deadlines:</strong> Statutory timeframes come from verified sources; variable deadlines are explicitly labeled.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-600 font-bold">•</span>
                <span><strong>No Medical or Legal Advice:</strong> WhatNow? does not replace emergency dispatch, lawyers, or medical doctors.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Architectural Separation Explanation */}
        <div className="bg-charcoal-900 text-warm-50 p-6 sm:p-8 rounded-3xl shadow-soft-md space-y-4">
          <h2 className="text-xl sm:text-2xl font-extrabold text-white flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-amber-400" />
            <span>Why This Architectural Boundary Matters</span>
          </h2>
          <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
            In high-stress situations, confident-sounding incorrect information can be dangerous. Standard large language models (LLMs) can hallucinate plausible-sounding government URLs or outdated phone numbers.
          </p>
          <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
            WhatNow? deliberately separates <strong>AI Intent Classification</strong> from <strong>Authoritative Emergency Data</strong>. The AI interprets what you need, but the actual instructions, links, and helplines are rendered deterministically from curated, audited WhatNow datasets.
          </p>
        </div>

        {/* User Responsibility Note */}
        <div className="p-6 rounded-3xl bg-amber-100/70 border border-amber-300 text-charcoal-900 space-y-2">
          <h3 className="font-extrabold text-base">User Responsibility & High-Stakes Situations</h3>
          <p className="text-xs text-stone-700 leading-relaxed">
            If you or someone else is in immediate physical danger, medical crisis, or active crime scene, do not rely solely on web platforms. Contact your local emergency services (112 / 911 / 999 / 1930) immediately.
          </p>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link
            href="/trust"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-charcoal-900 text-warm-50 font-bold text-sm shadow-soft-sm hover:bg-charcoal-800 transition-all"
          >
            <span>Inspect Verified Source Registry</span>
            <ArrowRight className="w-4 h-4 text-amber-400" />
          </Link>
        </div>
      </div>
    </div>
  );
}
