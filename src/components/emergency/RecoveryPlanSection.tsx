'use client';

import React, { useState } from 'react';
import { EmergencyScenario } from '@/types/emergency';
import { getRecoveryPlanForScenario } from '@/data/recovery';
import { DocumentTrackerCard } from '@/components/emergency/DocumentTrackerCard';
import { DeadlineTrackerCard } from '@/components/emergency/DeadlineTrackerCard';
import { FileCheck, Clock, ShieldCheck, CheckCircle2, AlertCircle, ArrowRight, HelpCircle } from 'lucide-react';

interface RecoveryPlanSectionProps {
  scenario: EmergencyScenario;
}

export const RecoveryPlanSection: React.FC<RecoveryPlanSectionProps> = ({ scenario }) => {
  const plan = scenario.recoveryPlan || getRecoveryPlanForScenario(scenario);
  const [activeTab, setActiveTab] = useState<'documents' | 'deadlines' | 'followups'>('documents');

  return (
    <section className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-soft-sm space-y-6">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-stone-100 pb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            {plan.hasCustomRecoveryData ? (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                Verified Recovery Data
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-stone-600 bg-stone-100 px-2 py-0.5 rounded-md border border-stone-200">
                <HelpCircle className="w-3.5 h-3.5 text-stone-400" />
                General Guidance
              </span>
            )}
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-charcoal-900 tracking-tight">
            Documents, Deadlines & Aftermath Protection
          </h2>
          <p className="text-xs sm:text-sm text-stone-600 mt-1">
            Review required document replacements, official claim deadlines, and follow-up guidance.
          </p>
        </div>
      </div>

      {/* Non-authoritative Fallback Notice */}
      {!plan.hasCustomRecoveryData && (
        <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200 text-stone-700 text-xs flex items-start gap-3">
          <AlertCircle className="w-4 h-4 text-stone-500 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold block text-stone-800 mb-0.5">Non-Authoritative Recovery Guidance</span>
            <span>
              Specific document replacement fees, processing windows, or statutory deadlines depend on your local jurisdiction. Always check official verified sources before filing applications.
            </span>
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-stone-200 overflow-x-auto pb-2">
        <button
          onClick={() => setActiveTab('documents')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-xs sm:text-sm transition-all whitespace-nowrap ${
            activeTab === 'documents'
              ? 'bg-amber-500 text-charcoal-900 shadow-soft-xs'
              : 'bg-stone-100 text-stone-600 hover:bg-stone-200 hover:text-stone-900'
          }`}
        >
          <FileCheck className="w-4 h-4" />
          <span>Document Replacement ({plan.documents.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('deadlines')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-xs sm:text-sm transition-all whitespace-nowrap ${
            activeTab === 'deadlines'
              ? 'bg-amber-500 text-charcoal-900 shadow-soft-xs'
              : 'bg-stone-100 text-stone-600 hover:bg-stone-200 hover:text-stone-900'
          }`}
        >
          <Clock className="w-4 h-4" />
          <span>Deadlines & Timeframes ({plan.deadlines.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('followups')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-xs sm:text-sm transition-all whitespace-nowrap ${
            activeTab === 'followups'
              ? 'bg-amber-500 text-charcoal-900 shadow-soft-xs'
              : 'bg-stone-100 text-stone-600 hover:bg-stone-200 hover:text-stone-900'
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>Follow-Up Roadmap ({plan.followUps.length})</span>
        </button>
      </div>

      {/* Tab Contents */}
      <div className="pt-2">
        {activeTab === 'documents' && (
          <DocumentTrackerCard documents={plan.documents} scenarioSlug={scenario.slug} />
        )}

        {activeTab === 'deadlines' && (
          <DeadlineTrackerCard
            deadlines={plan.deadlines}
            scenarioSlug={scenario.slug}
            scenarioTitle={scenario.title}
          />
        )}

        {activeTab === 'followups' && (
          <div className="space-y-4">
            {plan.followUps.map((fu) => (
              <div
                key={fu.id}
                className="p-5 rounded-2xl bg-warm-50/60 border border-stone-200 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <h4 className="text-base font-bold text-charcoal-900 flex items-center gap-2">
                    <ArrowRight className="w-4 h-4 text-amber-600" />
                    <span>{fu.actionTitle}</span>
                  </h4>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-stone-500 bg-stone-100 px-2 py-0.5 rounded-md">
                    Target: {fu.targetDepartment}
                  </span>
                </div>
                <p className="text-xs text-stone-600 leading-relaxed">{fu.description}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
