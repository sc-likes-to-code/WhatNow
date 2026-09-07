import React from 'react';
import Link from 'next/link';
import { Eye, ShieldCheck, ArrowRight, MessageSquare } from 'lucide-react';

export const metadata = {
  title: 'Accessibility Statement | WhatNow?',
  description: 'WhatNow? commitment to accessible emergency response guidance, keyboard navigation, readable contrast, and screen-reader support.',
};

export default function AccessibilityPage() {
  return (
    <div className="min-h-screen bg-warm-50 py-12 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100 text-amber-900 text-xs font-bold">
            <Eye className="w-4 h-4 text-amber-700" />
            <span>Inclusive First-Response Design</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-charcoal-900 tracking-tight">
            Accessibility Statement
          </h1>
          <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
            WhatNow? is committed to ensuring digital accessibility for everyone — especially during high-stress emergency situations.
          </p>
        </div>

        {/* Practical Accessibility Features */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-stone-200 shadow-soft-sm space-y-6 text-stone-700 text-xs sm:text-sm leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-base sm:text-lg font-extrabold text-charcoal-900">
              1. Keyboard Navigation & Visible Focus
            </h2>
            <p>
              All interactive components — including search inputs, category chips, emergency checklists, template generator fields, and chatbot controls — are fully operable via keyboard (`Tab`, `Shift+Tab`, `Enter`, `Space`). Focus states use high-contrast ring indicators.
            </p>
          </section>

          <section className="space-y-2 border-t border-stone-100 pt-5">
            <h2 className="text-base sm:text-lg font-extrabold text-charcoal-900">
              2. Semantic HTML & Screen Readers
            </h2>
            <p>
              Pages follow clear heading hierarchies (`h1`, `h2`, `h3`), landmark elements (`header`, `main`, `nav`, `footer`), and ARIA labels for interactive widgets to ensure compatibility with screen readers like NVDA, JAWS, and VoiceOver.
            </p>
          </section>

          <section className="space-y-2 border-t border-stone-100 pt-5">
            <h2 className="text-base sm:text-lg font-extrabold text-charcoal-900">
              3. Color Contrast & Readability
            </h2>
            <p>
              WhatNow? uses high-contrast warm stone surfaces (`#1C1917` charcoal text on `#FAFAF9` warm background, `#D97706` amber accents, `#065F46` emerald badges) meeting WCAG AA contrast standards.
            </p>
          </section>

          <section className="space-y-2 border-t border-stone-100 pt-5">
            <h2 className="text-base sm:text-lg font-extrabold text-charcoal-900">
              4. Responsive Design & Touch Targets
            </h2>
            <p>
              The interface scales seamlessly across mobile, tablet, and desktop screens (375px to 1440px+). Buttons and interactive controls maintain generous touch target sizes for comfortable tapping on mobile devices.
            </p>
          </section>

          <section className="space-y-2 border-t border-stone-100 pt-5">
            <h2 className="text-base sm:text-lg font-extrabold text-charcoal-900">
              5. Reduced Motion Support
            </h2>
            <p>
              Animations and transitions respect operating system `prefers-reduced-motion` settings to prevent discomfort for users with vestibular or motion sensitivity.
            </p>
          </section>
        </div>

        {/* Feedback CTA */}
        <div className="p-6 rounded-3xl bg-white border border-stone-200 text-center space-y-3">
          <h3 className="font-extrabold text-charcoal-900 text-base">Encountered an accessibility barrier?</h3>
          <p className="text-xs text-stone-600 max-w-md mx-auto">
            We actively review and fix accessibility feedback. Let us know if you experience any difficulties accessing content.
          </p>
          <div className="pt-2">
            <Link
              href="/report"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-charcoal-900 text-white font-bold text-xs shadow-soft-xs hover:bg-charcoal-800 transition-all"
            >
              <MessageSquare className="w-4 h-4 text-amber-400" />
              <span>Report Accessibility Problem</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
