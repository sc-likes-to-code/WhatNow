import React from 'react';
import Link from 'next/link';
import { FileText, ShieldCheck, ArrowRight } from 'lucide-react';

export const metadata = {
  title: 'Terms of Use | WhatNow?',
  description: 'Terms of Use for WhatNow? — outlining platform purpose, user responsibility, and official authority boundaries.',
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-warm-50 py-12 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-stone-200 text-stone-900 text-xs font-bold">
            <FileText className="w-4 h-4 text-stone-700" />
            <span>Platform Agreement</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-charcoal-900 tracking-tight">
            Terms of Use
          </h1>
          <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
            WhatNow? is an informational first-response guide platform. Please read these terms before using the service.
          </p>
        </div>

        {/* Terms Content Card */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-stone-200 shadow-soft-sm space-y-6 text-stone-700 text-xs sm:text-sm leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-base sm:text-lg font-extrabold text-charcoal-900">
              1. Platform Purpose & Scope
            </h2>
            <p>
              WhatNow? provides structured emergency response guidance, interactive decision checklists, emergency kits, and AI assistance designed to help users navigate unexpected real-life situations. The platform is intended for informational and first-response guidance only.
            </p>
          </section>

          <section className="space-y-2 border-t border-stone-100 pt-5">
            <h2 className="text-base sm:text-lg font-extrabold text-charcoal-900">
              2. Official Authorities Remain Final Authority
            </h2>
            <p>
              WhatNow? directs users to official government portals, telecom registers, law enforcement registries, and banking dispute helplines. Users acknowledge that final legal requirements, official filing procedures, processing times, and decisions are determined exclusively by the relevant official authorities.
            </p>
          </section>

          <section className="space-y-2 border-t border-stone-100 pt-5">
            <h2 className="text-base sm:text-lg font-extrabold text-charcoal-900">
              3. User Responsibility
            </h2>
            <p>
              Users are responsible for verifying official requirements applicable to their specific jurisdiction and situation before taking legal, financial, or formal application steps. For life-threatening emergencies or active physical danger, users should immediately contact national emergency services.
            </p>
          </section>

          <section className="space-y-2 border-t border-stone-100 pt-5">
            <h2 className="text-base sm:text-lg font-extrabold text-charcoal-900">
              4. External Links & Third-Party Services
            </h2>
            <p>
              WhatNow? contains links to third-party government websites, banking portals, and external registries. WhatNow? is an independent project and does not control, endorse, or assume responsibility for external third-party content, server availability, or portal structural changes.
            </p>
          </section>

          <section className="space-y-2 border-t border-stone-100 pt-5">
            <h2 className="text-base sm:text-lg font-extrabold text-charcoal-900">
              5. Intellectual Property & Acceptable Use
            </h2>
            <p>
              The WhatNow? design system, diagnostic decision trees, code architecture, and software implementation are protected intellectual property. Users agree not to misuse the platform, attempt automated scraping, or overload the API service.
            </p>
          </section>

          <section className="space-y-2 border-t border-stone-100 pt-5">
            <h2 className="text-base sm:text-lg font-extrabold text-charcoal-900">
              6. Limitation of Liability
            </h2>
            <p>
              To the fullest extent permitted by law, WhatNow? and its creator shall not be liable for any direct, indirect, incidental, or consequential damages resulting from the use or inability to use the platform.
            </p>
          </section>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link
            href="/disclaimer"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-charcoal-900 text-warm-50 font-bold text-sm shadow-soft-sm hover:bg-charcoal-800 transition-all"
          >
            <span>Read General Disclaimer</span>
            <ArrowRight className="w-4 h-4 text-amber-400" />
          </Link>
        </div>
      </div>
    </div>
  );
}
