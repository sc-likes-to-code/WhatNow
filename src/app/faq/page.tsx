'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { HelpCircle, ChevronDown, ArrowRight, Sparkles, ShieldCheck } from 'lucide-react';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'general' | 'privacy' | 'ai' | 'features';
}

const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'what-is-whatnow',
    question: 'What is WhatNow?',
    answer: 'WhatNow? is a digital first-response engine that helps people quickly understand what to do, what to avoid, and where to turn during unexpected everyday emergencies (lost passport, stolen credit card, phone theft, account hack, etc.).',
    category: 'general',
  },
  {
    id: 'do-i-need-account',
    question: 'Do I need an account to use WhatNow?',
    answer: 'No. WhatNow? is completely accountless. You do not need to register, create a password, or provide an email address. You can access all 52 emergency guides, diagnostic tools, templates, and recovery plans immediately.',
    category: 'general',
  },
  {
    id: 'does-whatnow-store-conversations',
    question: 'Does WhatNow? store my chat conversations on a server?',
    answer: 'No. Assistant chat history is stored strictly on your local browser device (`localStorage`). WhatNow? does not operate a cloud conversation database, user profile system, or chat server tracking.',
    category: 'privacy',
  },
  {
    id: 'does-whatnow-know-my-location',
    question: 'Does WhatNow? track my GPS location?',
    answer: 'No. WhatNow? does not request GPS coordinates, IP-geolocation, or precise addresses. Location selection is strictly high-level country codes (e.g. India, Singapore) manually chosen by you in the Location Selector.',
    category: 'privacy',
  },
  {
    id: 'how-does-ai-work',
    question: 'How does the AI work?',
    answer: 'AI serves as a natural language interpreter and conversational personalization layer using Google Gemini. It understands your situation in plain English and personalizes advice. AI does NOT invent official emergency procedures, helpline numbers, or government links — those originate strictly from verified WhatNow datasets.',
    category: 'ai',
  },
  {
    id: 'can-i-trust-information',
    question: 'Can I trust the information on WhatNow?',
    answer: 'Yes. All 52 emergency scenarios and verified source badges link directly to official government portals (CEIR, State Dept, FTC), major banking networks (Visa, Mastercard, NPCI), and established consumer protection registries. Our source registry is re-audited regularly.',
    category: 'general',
  },
  {
    id: 'where-do-official-links-come-from',
    question: 'Where do official links come from?',
    answer: 'Official links come from our audited Trust Registry (`verifiedSources`). Every official action redirect points strictly to verified government domains (.gov, .gov.in, .gov.sg), official carrier portals, or bank customer care portals.',
    category: 'general',
  },
  {
    id: 'can-i-use-while-travelling',
    question: 'Can I use WhatNow? while travelling overseas?',
    answer: 'Yes! Toggle your current location in the Location Selector to set your home country and current travelling country. Overseas travel context automatically prioritizes embassy and consular emergency desk guidance.',
    category: 'features',
  },
  {
    id: 'multiple-problems-at-once',
    question: 'Can I use WhatNow? for multiple problems at once?',
    answer: 'Yes. You can describe multi-emergency incidents (e.g., "someone took my backpack with my phone and wallet inside") in search or build a multi-emergency bundle (e.g. /emergencies/bundle?slugs=passport-lost,phone-lost) to combine action plans.',
    category: 'features',
  },
  {
    id: 'is-whatnow-emergency-service',
    question: 'Is WhatNow? an emergency dispatch service?',
    answer: 'No. WhatNow? is an informational first-response guide platform. For life-threatening physical danger, medical trauma, or active crimes, always contact official national emergency services (112 / 911 / 999 / 1930) immediately.',
    category: 'general',
  },
  {
    id: 'can-i-delete-chat',
    question: 'Can I delete my chatbot conversation?',
    answer: 'Yes. Click the trash icon (`🗑`) in the assistant header. Confirming deletion permanently removes local chat messages from your device and resets the panel to a fresh state.',
    category: 'privacy',
  },
  {
    id: 'how-to-report-outdated-info',
    question: 'How can I report outdated information or broken links?',
    answer: 'Click "Report Outdated Info" on any emergency page or Trust Center badge, or visit our Report an Issue page (/report). Reports are reviewed by our audit team.',
    category: 'general',
  },
  {
    id: 'can-i-add-calendar-reminders',
    question: 'Can I add reminders to Google Calendar?',
    answer: 'Yes! Official statutory deadlines and user-derived target rules feature a "+ Add to Google Calendar" action. Clicking it opens a pre-populated UTC Google Calendar event URL in a new tab without requiring OAuth credentials.',
    category: 'features',
  },
  {
    id: 'is-whatnow-free',
    question: 'Is WhatNow? free to use?',
    answer: 'Yes, WhatNow? is 100% free and independent.',
    category: 'general',
  },
];

export default function FAQPage() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleFAQ = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="min-h-screen bg-warm-50 py-12 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100 text-amber-900 text-xs font-bold">
            <HelpCircle className="w-4 h-4 text-amber-700" />
            <span>Frequently Asked Questions</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-charcoal-900 tracking-tight">
            Everything You Need to Know
          </h1>
          <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
            Clear answers about WhatNow? platform design, privacy, AI safety, location routing, and verified data.
          </p>
        </div>

        {/* Accordions Container */}
        <div className="space-y-3">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-stone-200 shadow-soft-xs overflow-hidden transition-all"
              >
                <button
                  onClick={() => toggleFAQ(item.id)}
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 font-extrabold text-charcoal-900 text-sm sm:text-base hover:bg-stone-50/60 transition-colors"
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-stone-400 shrink-0 transition-transform ${
                      isOpen ? 'rotate-180 text-amber-600' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-4 pb-5 sm:px-5 sm:pb-6 text-xs sm:text-sm text-stone-600 leading-relaxed border-t border-stone-100 pt-3 animate-in fade-in">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="p-6 rounded-3xl bg-white border border-stone-200 text-center space-y-3">
          <h3 className="font-extrabold text-charcoal-900 text-base">Still have a question?</h3>
          <p className="text-xs text-stone-600 max-w-md mx-auto">
            Get in touch with us directly or report an issue with emergency guidance.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-charcoal-900 text-white font-bold text-xs shadow-soft-xs hover:bg-charcoal-800 transition-all"
            >
              <span>Contact Us</span>
              <ArrowRight className="w-4 h-4 text-amber-400" />
            </Link>

            <Link
              href="/report"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 font-bold text-xs border border-stone-200 transition-all"
            >
              <span>Report an Issue</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
