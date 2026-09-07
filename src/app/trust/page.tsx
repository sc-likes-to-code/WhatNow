'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { verifiedSources } from '@/data/sources';
import { VerifiedSourceBadge } from '@/components/emergency/VerifiedSourceBadge';
import { ReportOutdatedModal } from '@/components/emergency/ReportOutdatedModal';
import {
  ShieldCheck,
  CheckCircle2,
  Lock,
  Search,
  ArrowRight,
  AlertTriangle,
  Building2,
  Cpu,
  Database,
  FileCheck,
} from 'lucide-react';

export default function TrustPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCountry, setSelectedCountry] = useState<string>('ALL');
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);

  const filteredSources = verifiedSources.filter((s) => {
    const matchesSearch =
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.organization.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCountry = selectedCountry === 'ALL' || s.country === selectedCountry;
    return matchesSearch && matchesCountry;
  });

  return (
    <div className="min-h-screen bg-warm-50 py-10 sm:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Header Hero */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100/80 border border-emerald-200 text-emerald-900 font-bold text-xs">
            <ShieldCheck className="w-4 h-4 text-emerald-700" />
            <span>Trust & Verification Center</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-charcoal-900 tracking-tight leading-tight">
            100% Verified Authority Sources
          </h1>
          <p className="text-stone-600 text-base sm:text-lg leading-relaxed">
            In emergencies, inaccurate information compounds anxiety. WhatNow? combines real-time AI intent understanding with strictly curated, government-verified emergency databases.
          </p>
        </div>

        {/* Core Architectural Trust Rule (3 Tier Diagram) */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-stone-200 shadow-soft-sm mb-12 space-y-8">
          <h2 className="text-2xl font-extrabold text-charcoal-900 text-center tracking-tight">
            How WhatNow? Guarantees Safety
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Tier 1 */}
            <div className="p-6 rounded-2xl bg-warm-50 border border-stone-200/80 space-y-3 relative">
              <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center font-bold">
                <Cpu className="w-5 h-5" />
              </div>
              <h3 className="font-extrabold text-charcoal-900 text-lg">1. AI Interprets</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Gemini 3.1 Flash-Lite evaluates natural-language situation descriptions to understand human intent, context, and urgency.
              </p>
              <div className="text-[11px] font-semibold text-amber-800 bg-amber-100/60 px-2.5 py-1 rounded-md inline-block">
                No step hallucination
              </div>
            </div>

            {/* Tier 2 */}
            <div className="p-6 rounded-2xl bg-amber-50/60 border border-amber-200/80 space-y-3 relative">
              <div className="w-10 h-10 rounded-xl bg-amber-200 text-amber-950 flex items-center justify-center font-bold">
                <Database className="w-5 h-5" />
              </div>
              <h3 className="font-extrabold text-charcoal-900 text-lg">2. Database Contains</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                All 52 action checklists, diagnostic trees, and warnings are deterministically rendered from checked JSON emergency files.
              </p>
              <div className="text-[11px] font-semibold text-amber-900 bg-amber-200/60 px-2.5 py-1 rounded-md inline-block">
                52 Verified Scenarios
              </div>
            </div>

            {/* Tier 3 */}
            <div className="p-6 rounded-2xl bg-emerald-50/60 border border-emerald-200/80 space-y-3 relative">
              <div className="w-10 h-10 rounded-xl bg-emerald-200 text-emerald-950 flex items-center justify-center font-bold">
                <FileCheck className="w-5 h-5" />
              </div>
              <h3 className="font-extrabold text-charcoal-900 text-lg">3. Official Sources Authorize</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Every portal link, hotline number, and filing step redirects strictly to verified government, telecom, or banking domain names.
              </p>
              <div className="text-[11px] font-semibold text-emerald-900 bg-emerald-200/60 px-2.5 py-1 rounded-md inline-block">
                Zero Unverified Links
              </div>
            </div>
          </div>
        </div>

        {/* Verification Status Legend & Policy */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <div className="bg-white rounded-2xl p-6 border border-stone-200 shadow-soft-sm space-y-4">
            <h3 className="font-extrabold text-charcoal-900 text-lg flex items-center gap-2">
              <Lock className="w-5 h-5 text-emerald-600" />
              Sourcing & Verification Principles
            </h3>
            <ul className="space-y-3 text-xs sm:text-sm text-stone-600 leading-relaxed">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Official Registries Only:</strong> We only index official TLDs (.gov.in, .gov.sg, .gov, .org, or official banking domains).
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Bi-annual Audit Schedule:</strong> Every source record is scheduled for re-verification at least once every 180 days.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong>No Synthesized Helplines:</strong> If an emergency contact is unknown or unverified, WhatNow? routes to standard national emergency numbers (e.g. 112 / 911 / 999).
                </span>
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-stone-200 shadow-soft-sm space-y-4">
            <h3 className="font-extrabold text-charcoal-900 text-lg flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-600" />
              Source Status Indicators
            </h3>
            <div className="space-y-3 text-xs">
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
                <div className="font-bold text-emerald-950">VERIFIED</div>
                <div className="text-emerald-800 mt-0.5">
                  Verified active within the last 180 days by the WhatNow? auditing team.
                </div>
              </div>
              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200">
                <div className="font-bold text-amber-950">NEEDS_REVIEW</div>
                <div className="text-amber-800 mt-0.5">
                  Source verification date is older than 180 days or undergoing routine review.
                </div>
              </div>
              <div className="p-3 rounded-xl bg-red-50 border border-red-200">
                <div className="font-bold text-red-950">OUTDATED</div>
                <div className="text-red-800 mt-0.5">
                  User report or audit flagged portal structural change. Redirection pending update.
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Live Verified Source Registry */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-extrabold text-charcoal-900 tracking-tight">
                Live Source Registry ({filteredSources.length})
              </h2>
              <p className="text-xs text-stone-500">
                Transparent listing of all official authorities indexed in WhatNow?
              </p>
            </div>

            <button
              onClick={() => setIsReportModalOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-warm-200 hover:bg-stone-300 text-stone-800 font-bold text-xs transition-colors self-start sm:self-auto"
            >
              <AlertTriangle className="w-4 h-4 text-amber-700" />
              <span>Report Outdated Info</span>
            </button>
          </div>

          {/* Search & Filter Controls */}
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                placeholder="Search by authority, portal, or scenario..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-stone-300 text-xs font-semibold text-charcoal-900 placeholder:text-stone-400 bg-white focus:outline-none focus:border-amber-600"
              />
            </div>

            <select
              value={selectedCountry}
              onChange={(e) => setSelectedCountry(e.target.value)}
              className="px-4 py-2.5 rounded-xl border border-stone-300 text-xs font-bold text-charcoal-900 bg-white focus:outline-none focus:border-amber-600"
            >
              <option value="ALL">All Countries</option>
              <option value="IN">India (IN)</option>
              <option value="SG">Singapore (SG)</option>
              <option value="GLOBAL">Global / International</option>
            </select>
          </div>

          {/* Sources List */}
          <div className="space-y-3">
            {filteredSources.map((source) => (
              <VerifiedSourceBadge key={source.id} source={source} />
            ))}
          </div>
        </section>

        {/* Reporting Modal */}
        <ReportOutdatedModal
          isOpen={isReportModalOpen}
          onClose={() => setIsReportModalOpen(false)}
          scenarioSlug="general-trust-page"
        />
      </div>
    </div>
  );
}
