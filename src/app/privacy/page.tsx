import React from 'react';
import Link from 'next/link';
import { Lock, ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';

export const metadata = {
  title: 'Privacy Policy | WhatNow?',
  description: 'Factual, human-readable Privacy Policy for WhatNow? — explaining local browser storage, server processing, and zero account tracking.',
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-warm-50 py-12 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 text-emerald-900 text-xs font-bold">
            <Lock className="w-4 h-4 text-emerald-700" />
            <span>Local-First & Accountless Privacy</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-charcoal-900 tracking-tight">
            Privacy Policy
          </h1>
          <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
            WhatNow? is designed to be privacy-safe by default. We do not require accounts, passwords, or personal document uploads.
          </p>
        </div>

        {/* Core Principles Grid */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-stone-200 shadow-soft-sm space-y-6 text-stone-700 text-xs sm:text-sm leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-base sm:text-lg font-extrabold text-charcoal-900 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <span>1. Zero Account Registration & Zero Passwords</span>
            </h2>
            <p>
              WhatNow? operates entirely without user login, passwords, email capture forms, or personal user profiles. You can access all emergency guides, diagnostic tools, emergency kits, and recovery advice without registering.
            </p>
          </section>

          <section className="space-y-2 border-t border-stone-100 pt-5">
            <h2 className="text-base sm:text-lg font-extrabold text-charcoal-900 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <span>2. Local Browser Storage (localStorage)</span>
            </h2>
            <p>
              To maintain usability across page navigation and refreshes, WhatNow? uses your web browser&apos;s local storage (`localStorage`). This data stays strictly on your local device:
            </p>
            <ul className="list-disc list-inside space-y-1 text-stone-600 pl-2">
              <li>`whatnow_chat`: Stores your current assistant conversation history on your device.</li>
              <li>`whatnow_user_location`: Stores your selected country code (e.g. India, Singapore) and travelling status.</li>
              <li>`whatnow_checklist_&lt;slug&gt;`: Stores completed checklist item checkmarks for an active emergency scenario.</li>
            </ul>
          </section>

          <section className="space-y-2 border-t border-stone-100 pt-5">
            <h2 className="text-base sm:text-lg font-extrabold text-charcoal-900 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <span>3. AI Server Processing & Gemini Integration</span>
            </h2>
            <p>
              When you submit a natural language description in search or use the WhatNow Assistant chatbot, your text prompt is processed server-side via our API (`/api/ai/chat` and `/api/ai/classify`) using Google Gemini.
            </p>
            <p>
              We do NOT operate a cloud conversation database, and we do NOT store or log full chat transcript bodies in server databases. API keys remain strictly server-side.
            </p>
          </section>

          <section className="space-y-2 border-t border-stone-100 pt-5">
            <h2 className="text-base sm:text-lg font-extrabold text-charcoal-900 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <span>4. Template Generator Data Handling</span>
            </h2>
            <p>
              When using printable Emergency Kit statement templates (e.g., Police Report or Bank Fraud Notice templates), text you type into input fields stays strictly in temporary React component memory. It is NEVER written to local storage, NEVER logged, and NEVER sent to external servers.
            </p>
          </section>

          <section className="space-y-2 border-t border-stone-100 pt-5">
            <h2 className="text-base sm:text-lg font-extrabold text-charcoal-900 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <span>5. No Location Tracking or GPS Coordinates</span>
            </h2>
            <p>
              WhatNow? does NOT collect GPS coordinates, IP-geolocation data, precise street addresses, or mobile location tracking. Location selection is strictly high-level country codes chosen manually by you in the Location Selector.
            </p>
          </section>

          <section className="space-y-2 border-t border-stone-100 pt-5">
            <h2 className="text-base sm:text-lg font-extrabold text-charcoal-900 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <span>6. Deleting Your Local Data</span>
            </h2>
            <p>
              You are in full control of your local data. You can clear your chat history at any time by clicking the trash icon (`🗑`) in the assistant header, or by clearing your browser site data.
            </p>
          </section>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link
            href="/terms"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-charcoal-900 text-warm-50 font-bold text-sm shadow-soft-sm hover:bg-charcoal-800 transition-all"
          >
            <span>Read Terms of Use</span>
            <ArrowRight className="w-4 h-4 text-amber-400" />
          </Link>
        </div>
      </div>
    </div>
  );
}
