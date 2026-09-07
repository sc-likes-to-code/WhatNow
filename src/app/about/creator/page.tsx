import React from 'react';
import Link from 'next/link';
import { Heart, ArrowRight, MessageSquare, ShieldCheck } from 'lucide-react';

export const metadata = {
  title: 'About the Creator | WhatNow?',
  description: 'The personal story and vision behind WhatNow? — an independent project built with care for stressful moments.',
};

export default function CreatorPage() {
  return (
    <div className="min-h-screen bg-warm-50 py-12 sm:py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-10">
        {/* Hero */}
        <div className="space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold">
            <Heart className="w-3.5 h-3.5 text-amber-700 fill-amber-700" />
            <span>Independent Project</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-charcoal-900 tracking-tight">
            Hi, I&apos;m Shourjya.
          </h1>

          <p className="text-lg text-stone-700 font-medium leading-relaxed">
            I built WhatNow? because when something goes wrong, finding the right information shouldn&apos;t become another problem.
          </p>
        </div>

        {/* My Story */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-stone-200 shadow-soft-sm space-y-4 text-stone-700 text-sm sm:text-base leading-relaxed">
          <h2 className="text-xl font-extrabold text-charcoal-900">My Story</h2>
          <p>
            Unexpected problems create two problems at once:
          </p>
          <ol className="list-decimal list-inside space-y-1.5 font-semibold text-charcoal-900">
            <li>The actual emergency (a missing phone, a stolen card, a lost passport).</li>
            <li>The intense uncertainty about what to do next.</li>
          </ol>
          <p>
            Most tools focus on long-term management or security dashboards. But in the first 30 minutes after an incident, nobody wants complex software — they want clear, prioritized, trustworthy instructions.
          </p>
          <p>
            WhatNow? was created to solve that immediate second problem.
          </p>
        </div>

        {/* What I Wanted to Build */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-stone-200 shadow-soft-sm space-y-4 text-stone-700 text-sm sm:text-base leading-relaxed">
          <h2 className="text-xl font-extrabold text-charcoal-900">What I Wanted to Build</h2>
          <p>
            I wanted a place where someone could arrive in a stressful moment and quickly find clear answers to five fundamental questions:
          </p>
          <ul className="space-y-2 text-charcoal-900 font-semibold">
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              <span>&quot;What do I do right now?&quot;</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              <span>&quot;What should I avoid doing?&quot;</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              <span>&quot;What documents or details will I need?&quot;</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              <span>&quot;What happens next in the coming days?&quot;</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              <span>&quot;Where do I go for official action?&quot;</span>
            </li>
          </ul>
        </div>

        {/* Building WhatNow */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-stone-200 shadow-soft-sm space-y-4 text-stone-700 text-sm sm:text-base leading-relaxed">
          <h2 className="text-xl font-extrabold text-charcoal-900">Building WhatNow?</h2>
          <p>
            WhatNow? combines 52 verified emergency scenarios, structured timeline checklists, local jurisdiction context, printable preparation kits, Google Calendar integration, and a grounded conversational assistant.
          </p>
          <p>
            Every single feature was designed around privacy: zero forced user accounts, zero cloud chat history, and zero invasive tracking.
          </p>
        </div>

        {/* A Note to the User */}
        <div className="p-6 sm:p-8 rounded-3xl bg-charcoal-900 text-warm-50 space-y-3">
          <h2 className="text-lg font-bold text-amber-400">A Note to You</h2>
          <p className="text-sm sm:text-base text-stone-200 leading-relaxed italic">
            &quot;I hope you never need WhatNow? on a really bad day. But if you do, I hope it helps make that day a little easier to navigate.&quot;
          </p>
        </div>

        {/* Contact CTA */}
        <div className="p-6 rounded-3xl bg-white border border-stone-200 text-center space-y-3">
          <h3 className="font-extrabold text-charcoal-900 text-base">Have feedback or spotted something outdated?</h3>
          <p className="text-xs text-stone-600 max-w-md mx-auto">
            WhatNow? is continuously refined to ensure emergency guidance remains accurate and reliable.
          </p>
          <div className="pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-charcoal-900 font-bold text-xs shadow-soft-xs transition-all"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Get in touch</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
