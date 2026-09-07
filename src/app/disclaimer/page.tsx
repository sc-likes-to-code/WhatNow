import React from 'react';
import Link from 'next/link';
import { AlertTriangle, ShieldCheck, ArrowRight, PhoneCall } from 'lucide-react';

export const metadata = {
  title: 'Disclaimer | WhatNow?',
  description: 'General Disclaimer for WhatNow? — clarifying platform scope, non-emergency dispatch role, and official authority boundaries.',
};

export default function DisclaimerPage() {
  return (
    <div className="min-h-screen bg-warm-50 py-12 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100 text-amber-900 text-xs font-bold">
            <AlertTriangle className="w-4 h-4 text-amber-700" />
            <span>Important Platform Disclaimer</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-charcoal-900 tracking-tight">
            General Disclaimer
          </h1>
          <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
            WhatNow? provides informational guidance intended to help users understand possible next steps during unexpected situations.
          </p>
        </div>

        {/* WhatWhatNow Is NOT Card */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-stone-200 shadow-soft-sm space-y-6 text-stone-700 text-xs sm:text-sm leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-lg font-extrabold text-charcoal-900 flex items-center gap-2">
              <span className="text-red-600 text-xl">⚠️</span>
              <span>WhatWhatNow? Is NOT:</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-stone-800 font-semibold">
              <div className="p-3 rounded-xl bg-stone-50 border border-stone-200">❌ An Emergency Dispatch Service</div>
              <div className="p-3 rounded-xl bg-stone-50 border border-stone-200">❌ A Government Authority or Police Dept</div>
              <div className="p-3 rounded-xl bg-stone-50 border border-stone-200">❌ A Law Firm or Legal Representative</div>
              <div className="p-3 rounded-xl bg-stone-50 border border-stone-200">❌ A Medical Care Provider or Doctor</div>
              <div className="p-3 rounded-xl bg-stone-50 border border-stone-200">❌ A Financial Institution or Bank</div>
              <div className="p-3 rounded-xl bg-stone-50 border border-stone-200">❌ An Insurance Claims Adjuster</div>
            </div>
          </section>

          <section className="space-y-2 border-t border-stone-100 pt-5">
            <h2 className="text-base sm:text-lg font-extrabold text-charcoal-900">
              Immediate Danger & Physical Emergencies
            </h2>
            <p>
              If you or someone else is facing immediate physical harm, medical trauma, active violence, severe traffic collision, or fire, <strong>do not rely on web applications or AI chatbots</strong>. Immediately call national emergency service numbers:
            </p>
            <div className="flex flex-wrap gap-2 pt-2 text-xs font-bold">
              <span className="px-3 py-1.5 rounded-xl bg-red-100 text-red-900 border border-red-200 flex items-center gap-1">
                <PhoneCall className="w-3.5 h-3.5" /> India: 112 / Cybercrime: 1930
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-red-100 text-red-900 border border-red-200 flex items-center gap-1">
                <PhoneCall className="w-3.5 h-3.5" /> USA / Canada: 911
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-red-100 text-red-900 border border-red-200 flex items-center gap-1">
                <PhoneCall className="w-3.5 h-3.5" /> UK / Europe: 999 / 112
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-red-100 text-red-900 border border-red-200 flex items-center gap-1">
                <PhoneCall className="w-3.5 h-3.5" /> Singapore: 999 (Police) / 995 (Ambulance)
              </span>
            </div>
          </section>

          <section className="space-y-2 border-t border-stone-100 pt-5">
            <h2 className="text-base sm:text-lg font-extrabold text-charcoal-900">
              Official Procedure Verification
            </h2>
            <p>
              While WhatNow? guidelines are curated from official government sources and banking policies, statutory fees, filing deadlines, and document requirements can change. Always verify requirements directly with the issuing government agency, bank, or official portal before submitting applications.
            </p>
          </section>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link
            href="/ai-safety"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-charcoal-900 text-warm-50 font-bold text-sm shadow-soft-sm hover:bg-charcoal-800 transition-all"
          >
            <span>Learn About AI & Safety Architecture</span>
            <ArrowRight className="w-4 h-4 text-amber-400" />
          </Link>
        </div>
      </div>
    </div>
  );
}
