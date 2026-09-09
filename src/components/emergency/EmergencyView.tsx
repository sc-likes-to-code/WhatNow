'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { EmergencyScenario } from '@/types/emergency';
import { SeverityBadge } from '@/components/common/SeverityBadge';
import { IconRenderer } from '@/components/common/IconRenderer';
import { DecisionTreeWidget } from '@/components/emergency/DecisionTreeWidget';
import { ChecklistSection } from '@/components/emergency/ChecklistSection';
import { PanicModeView } from '@/components/emergency/PanicModeView';
import { VerifiedSourceBadge } from '@/components/emergency/VerifiedSourceBadge';
import { ReportOutdatedModal } from '@/components/emergency/ReportOutdatedModal';
import { EmergencyKitSection } from '@/components/emergency/EmergencyKitSection';
import { RecoveryPlanSection } from '@/components/emergency/RecoveryPlanSection';
import { usePanicModeState, useChecklistState } from '@/lib/storage';
import { useLocation } from '@/context/LocationContext';
import { getLocalizedEmergencyPlan } from '@/lib/location/localization';
import {
  ArrowLeft,
  AlertOctagon,
  Clock,
  FileCheck,
  ExternalLink,
  ShieldCheck,
  AlertTriangle,
  XCircle,
  Zap,
  Globe,
  Plane,
  Flag,
} from 'lucide-react';

interface EmergencyViewProps {
  scenario: EmergencyScenario;
}

export const EmergencyView: React.FC<EmergencyViewProps> = ({ scenario }) => {
  const { isPanicMode, togglePanicMode, setIsPanicMode } = usePanicModeState();
  const { completedItems, toggleItem } = useChecklistState(scenario.slug);
  const { location } = useLocation();
  const [activeTimelineTab, setActiveTimelineTab] = useState<'30m' | '24h' | '7d'>('30m');
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);

  // Compute localized plan & travel context
  const localizedPlan = getLocalizedEmergencyPlan(
    scenario,
    location.currentCountry,
    location.homeCountry
  );

  if (isPanicMode) {
    return (
      <PanicModeView
        scenario={scenario}
        completedItems={completedItems}
        toggleItem={toggleItem}
        onExit={() => setIsPanicMode(false)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-warm-50 py-10 sm:py-14">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Back Nav & Panic Mode Switch */}
        <div className="flex items-center justify-between gap-4 mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-stone-600 hover:text-charcoal-900 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>

          <button
            onClick={togglePanicMode}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-600 hover:bg-red-700 text-white font-bold text-xs sm:text-sm shadow-soft-sm transition-all active:scale-[0.98]"
          >
            <Zap className="w-4 h-4 fill-white" />
            <span>PANIC MODE</span>
          </button>
        </div>

        {/* Emergency Page Title Header */}
        <div className="bg-white rounded-3xl p-6 sm:p-9 border border-stone-200 shadow-soft-sm mb-8">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <SeverityBadge severity={scenario.severity} />
            <span className="text-xs sm:text-sm font-semibold text-stone-500 uppercase tracking-wider">
              Category: {scenario.category}
            </span>
            <span className="text-xs sm:text-sm text-stone-400">
              Verified: {scenario.lastVerified}
            </span>
          </div>

          <div className="flex items-start gap-4 mb-4">
            <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-amber-100/80 text-amber-900 flex items-center justify-center shrink-0">
              <IconRenderer name={scenario.iconName} className="w-6 h-6 sm:w-7 sm:h-7" />
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-charcoal-900 tracking-tight leading-tight">
              {scenario.title}
            </h1>
          </div>

          {/* Reassuring Explanation */}
          <div className="mt-4 p-5 sm:p-6 rounded-2xl bg-warm-100/70 border border-amber-200/60 text-charcoal-900 text-base sm:text-lg font-medium leading-relaxed">
            {scenario.reassuringMessage}
          </div>

          {/* Location Travel Note (If active) */}
          {localizedPlan.travelNote && (
            <div className="mt-4 p-4 rounded-2xl bg-amber-50/90 border border-amber-300 text-amber-950 text-xs sm:text-sm font-semibold flex items-start gap-3 animate-in fade-in">
              <Plane className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
              <div>
                <span className="font-extrabold block text-amber-900 mb-0.5">
                  Travel & Localization Context Applied
                </span>
                <span>{localizedPlan.travelNote}</span>
              </div>
            </div>
          )}
        </div>

        {/* Interactive Diagnostic Questionnaire */}
        {scenario.questions && scenario.questions.length > 0 && (
          <DecisionTreeWidget slug={scenario.slug} questions={scenario.questions} />
        )}

        {/* SECTION 1: DO THIS NOW (Localized immediate actions) */}
        <ChecklistSection
          slug={scenario.slug}
          title="DO THIS NOW"
          items={localizedPlan.localizedImmediateActions}
          iconEmoji="⚡"
          completedItems={completedItems}
          toggleItem={toggleItem}
        />

        {/* PHASE 4: EMERGENCY KIT SECTION */}
        <EmergencyKitSection scenario={scenario} />

        {/* PHASE 5: DOCUMENTS, DEADLINES & AFTERMATH RECOVERY */}
        <div className="mb-8">
          <RecoveryPlanSection scenario={scenario} />
        </div>

        {/* SECTION 2: DO NOT DO THIS (Warnings) */}
        {scenario.warnings && scenario.warnings.length > 0 && (
          <section className="bg-red-50/60 rounded-2xl p-5 sm:p-7 border border-red-200/80 mb-8">
            <div className="flex items-center gap-2.5 mb-4">
              <AlertOctagon className="w-6 h-6 text-red-600 shrink-0" />
              <h2 className="text-xl font-extrabold text-red-950 tracking-tight">
                DO NOT DO THIS
              </h2>
            </div>
            <ul className="space-y-2.5">
              {scenario.warnings.map((warn, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 p-3 rounded-xl bg-white/80 border border-red-200/60 text-xs sm:text-sm font-semibold text-red-950"
                >
                  <span className="text-red-500 font-bold shrink-0">✕</span>
                  <span>{warn}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* SECTION 3: RECOVERY TIMELINE */}
        <section className="bg-white rounded-2xl p-5 sm:p-7 border border-stone-200 shadow-soft-sm mb-8">
          <div className="flex items-center justify-between mb-6 pb-3 border-b border-stone-100">
            <div className="flex items-center gap-2.5">
              <Clock className="w-6 h-6 text-amber-700" />
              <h2 className="text-xl sm:text-2xl font-extrabold text-charcoal-900 tracking-tight">
                RECOVERY TIMELINE
              </h2>
            </div>
          </div>

          {/* Timeline Tabs */}
          <div className="flex gap-2 mb-6 border-b border-stone-200 pb-2">
            <button
              onClick={() => setActiveTimelineTab('30m')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeTimelineTab === '30m'
                  ? 'bg-amber-900 text-warm-50 shadow-soft-sm'
                  : 'bg-warm-100 text-stone-700 hover:bg-stone-200'
              }`}
            >
              Next 30 Minutes ({scenario.next30Minutes.length})
            </button>
            <button
              onClick={() => setActiveTimelineTab('24h')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeTimelineTab === '24h'
                  ? 'bg-amber-900 text-warm-50 shadow-soft-sm'
                  : 'bg-warm-100 text-stone-700 hover:bg-stone-200'
              }`}
            >
              Next 24 Hours ({scenario.next24Hours.length})
            </button>
            <button
              onClick={() => setActiveTimelineTab('7d')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeTimelineTab === '7d'
                  ? 'bg-amber-900 text-warm-50 shadow-soft-sm'
                  : 'bg-warm-100 text-stone-700 hover:bg-stone-200'
              }`}
            >
              Next 7 Days ({scenario.next7Days.length})
            </button>
          </div>

          {/* Timeline Content */}
          <div className="space-y-3">
            {(activeTimelineTab === '30m'
              ? scenario.next30Minutes
              : activeTimelineTab === '24h'
              ? scenario.next24Hours
              : scenario.next7Days
            ).map((action) => (
              <div key={action.id} className="p-4 rounded-xl bg-warm-50/60 border border-stone-200">
                <h3 className="font-bold text-charcoal-900 text-sm">{action.title}</h3>
                <p className="text-xs text-stone-600 mt-1 leading-relaxed">{action.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 4: REQUIRED INFORMATION / DOCUMENTS */}
        {scenario.requiredInformation && scenario.requiredInformation.length > 0 && (
          <section className="bg-white rounded-2xl p-5 sm:p-7 border border-stone-200 shadow-soft-sm mb-8">
            <div className="flex items-center gap-2.5 mb-5 pb-3 border-b border-stone-100">
              <FileCheck className="w-6 h-6 text-amber-700" />
              <h2 className="text-xl font-extrabold text-charcoal-900 tracking-tight">
                YOU MAY NEED
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {scenario.requiredInformation.map((info) => (
                <div key={info.id} className="p-3.5 rounded-xl bg-warm-100/50 border border-stone-200/80">
                  <div className="font-bold text-charcoal-900 text-xs sm:text-sm">{info.item}</div>
                  <div className="text-xs text-stone-600 mt-1">{info.reason}</div>
                  {info.example && (
                    <div className="text-[11px] text-amber-800 font-medium mt-1.5">
                      Hint: {info.example}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* SECTION 5: VERIFIED SOURCES & OFFICIAL ACTIONS */}
        <section className="bg-white rounded-2xl p-5 sm:p-7 border border-stone-200 shadow-soft-sm mb-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-stone-100">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-6 h-6 text-emerald-600" />
              <div>
                <h2 className="text-xl font-extrabold text-charcoal-900 tracking-tight">
                  OFFICIAL ACTIONS & VERIFIED SOURCES
                </h2>
                <p className="text-xs text-stone-500">
                  Government & Authority Portals for {localizedPlan.countryName}
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsReportModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-warm-100 hover:bg-amber-100 text-amber-900 text-xs font-bold transition-colors self-start sm:self-auto"
            >
              <AlertTriangle className="w-3.5 h-3.5 text-amber-700" />
              <span>Report Link Issue</span>
            </button>
          </div>

          {/* Verified Sources Registry Cards */}
          {localizedPlan.relevantSources.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-xs font-bold text-stone-500 uppercase tracking-wider">
                Indexed Authority Portals
              </h3>
              {localizedPlan.relevantSources.map((source) => (
                <VerifiedSourceBadge key={source.id} source={source} />
              ))}
            </div>
          )}

          {/* Scenario Specific Official Actions */}
          {scenario.officialActions && scenario.officialActions.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-xs font-bold text-stone-500 uppercase tracking-wider">
                Specific Step Actions & Direct Links
              </h3>
              <div className="space-y-3">
                {scenario.officialActions.map((action) => (
                  <div
                    key={action.id}
                    className="p-4 rounded-xl border border-stone-200 bg-white hover:border-emerald-300 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-charcoal-900 text-sm">{action.title}</span>
                        {action.region && (
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-stone-100 text-stone-600">
                            {action.region}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-stone-600 mt-1">{action.description}</p>
                      <div className="text-[11px] text-stone-400 mt-1">
                        Source: {action.sourceName} • Last verified: {action.verifiedDate}
                      </div>
                    </div>

                    <a
                      href={action.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-xs shrink-0 transition-colors"
                    >
                      <span>{action.destinationName}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* SECTION 6: COMMONLY FORGOTTEN & COMMON MISTAKES */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* DON'T FORGET */}
          {scenario.commonlyForgotten && scenario.commonlyForgotten.length > 0 && (
            <div className="bg-amber-50/60 rounded-2xl p-5 border border-amber-200/80">
              <div className="flex items-center gap-2 mb-3">
                <AlertTriangle className="w-5 h-5 text-amber-700" />
                <h3 className="font-bold text-amber-950 text-base">DON&apos;T FORGET</h3>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-amber-950">
                {scenario.commonlyForgotten.map((item) => (
                  <li key={item.id} className="p-2.5 rounded-lg bg-white/80 border border-amber-200">
                    <span className="font-bold">{item.title}:</span> {item.description}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* COMMON MISTAKES */}
          {scenario.commonMistakes && scenario.commonMistakes.length > 0 && (
            <div className="bg-stone-100/80 rounded-2xl p-5 border border-stone-200">
              <div className="flex items-center gap-2 mb-3">
                <XCircle className="w-5 h-5 text-stone-700" />
                <h3 className="font-bold text-charcoal-900 text-base">COMMON MISTAKES</h3>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-stone-700">
                {scenario.commonMistakes.map((mistake, idx) => (
                  <li key={idx} className="p-2.5 rounded-lg bg-white border border-stone-200">
                    ⚠️ {mistake}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* SECTION 7: RELATED EMERGENCIES */}
        {scenario.relatedEmergencies && scenario.relatedEmergencies.length > 0 && (
          <section className="bg-white rounded-2xl p-5 sm:p-7 border border-stone-200 shadow-soft-sm">
            <h2 className="text-lg font-bold text-charcoal-900 mb-4">
              YOU MAY ALSO NEED
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {scenario.relatedEmergencies.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/emergencies/${rel.slug}`}
                  className="p-3.5 rounded-xl border border-stone-200 hover:border-amber-400 bg-warm-50/50 hover:bg-white transition-all group"
                >
                  <div className="font-bold text-charcoal-900 text-xs group-hover:text-amber-800 transition-colors">
                    {rel.title}
                  </div>
                  <div className="text-[11px] text-stone-500 mt-1">{rel.reason}</div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Report Outdated Modal */}
        <ReportOutdatedModal
          isOpen={isReportModalOpen}
          onClose={() => setIsReportModalOpen(false)}
          scenarioSlug={scenario.slug}
          userCountry={location.currentCountry}
        />
      </div>
    </div>
  );
};
