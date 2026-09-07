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
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold">
              <Heart className="w-3.5 h-3.5 text-amber-700 fill-amber-700" />
              <span>Independent Project</span>
            </div>

            {/* Social Links / Favicons */}
            <div className="flex items-center gap-2">
              <a
                href="https://github.com/sc-likes-to-code"
                target="_blank"
                rel="noopener noreferrer"
                title="GitHub Profile — sc-likes-to-code"
                aria-label="GitHub Profile"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-stone-200 text-stone-700 hover:text-charcoal-900 hover:border-stone-400 hover:shadow-soft-xs text-xs font-semibold transition-all"
              >
                <svg className="w-4 h-4 text-charcoal-900 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
                <span>GitHub</span>
              </a>

              <a
                href="https://www.linkedin.com/in/shourjya-chakraborty"
                target="_blank"
                rel="noopener noreferrer"
                title="LinkedIn Profile — Shourjya Chakraborty"
                aria-label="LinkedIn Profile"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-stone-200 text-stone-700 hover:text-blue-700 hover:border-blue-400 hover:shadow-soft-xs text-xs font-semibold transition-all"
              >
                <svg className="w-4 h-4 text-[#0A66C2] fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.7a1.6 1.6 0 1 0 1.6 1.6c0-.88-.71-1.6-1.6-1.6z" />
                </svg>
                <span>LinkedIn</span>
              </a>
            </div>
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
