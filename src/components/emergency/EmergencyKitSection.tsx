'use client';

import React, { useState } from 'react';
import { EmergencyScenario } from '@/types/emergency';
import { EmergencyKit } from '@/types/kit';
import { getEmergencyKitForScenario } from '@/data/kits';
import { getSourceById } from '@/data/sources';
import { VerifiedSourceBadge } from '@/components/emergency/VerifiedSourceBadge';
import { TemplateGeneratorCard } from '@/components/emergency/TemplateGeneratorCard';
import {
  PackageCheck,
  FileText,
  FileCheck,
  PhoneCall,
  Clock,
  Printer,
  ChevronDown,
  ChevronUp,
  AlertTriangle,
  Lock,
  CheckCircle2,
  ExternalLink,
  ShieldCheck,
} from 'lucide-react';

interface EmergencyKitSectionProps {
  scenario: EmergencyScenario;
}

export const EmergencyKitSection: React.FC<EmergencyKitSectionProps> = ({ scenario }) => {
  const kit: EmergencyKit = getEmergencyKitForScenario(scenario);
  const [activeTab, setActiveTab] = useState<'docs' | 'info' | 'contacts' | 'templates' | 'prep' | 'print'>('docs');

  // Trigger browser print for printable action sheet
  const handlePrintActionSheet = () => {
    window.print();
  };

  return (
    <section className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-soft-sm mb-8 space-y-6">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-stone-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-amber-100/90 text-amber-900 flex items-center justify-center font-bold">
            <PackageCheck className="w-6 h-6 text-amber-800" />
          </div>
          <div>
            <h2 className="text-2xl font-extrabold text-charcoal-900 tracking-tight">
              EMERGENCY KIT
            </h2>
            <p className="text-xs text-stone-500">
              Everything you need to execute recommended actions for {scenario.title}
            </p>
          </div>
        </div>

        <button
          onClick={handlePrintActionSheet}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-warm-100 hover:bg-stone-200 text-stone-800 font-bold text-xs shadow-soft-xs transition-colors self-start sm:self-auto"
        >
          <Printer className="w-4 h-4 text-amber-800" />
          <span>Print Emergency Kit</span>
        </button>
      </div>

      {/* Tab Bar */}
      <div className="flex gap-1.5 border-b border-stone-200 overflow-x-auto pb-2 scrollbar-none">
        <button
          onClick={() => setActiveTab('docs')}
          className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 ${
            activeTab === 'docs'
              ? 'bg-amber-900 text-white shadow-soft-xs'
              : 'bg-warm-50 text-stone-700 hover:bg-stone-200'
          }`}
        >
          <FileText className="w-3.5 h-3.5" />
          <span>Documents ({kit.documents.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('info')}
          className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 ${
            activeTab === 'info'
              ? 'bg-amber-900 text-white shadow-soft-xs'
              : 'bg-warm-50 text-stone-700 hover:bg-stone-200'
          }`}
        >
          <FileCheck className="w-3.5 h-3.5" />
          <span>Info to Collect ({kit.informationToCollect.length})</span>
        </button>

        {kit.contacts.length > 0 && (
          <button
            onClick={() => setActiveTab('contacts')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 ${
              activeTab === 'contacts'
                ? 'bg-amber-900 text-white shadow-soft-xs'
                : 'bg-warm-50 text-stone-700 hover:bg-stone-200'
            }`}
          >
            <PhoneCall className="w-3.5 h-3.5" />
            <span>Contacts ({kit.contacts.length})</span>
          </button>
        )}

        {kit.templates.length > 0 && (
          <button
            onClick={() => setActiveTab('templates')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 ${
              activeTab === 'templates'
                ? 'bg-amber-900 text-white shadow-soft-xs'
                : 'bg-warm-50 text-stone-700 hover:bg-stone-200'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Templates ({kit.templates.length})</span>
          </button>
        )}

        {kit.preparation.length > 0 && (
          <button
            onClick={() => setActiveTab('prep')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 ${
              activeTab === 'prep'
                ? 'bg-amber-900 text-white shadow-soft-xs'
                : 'bg-warm-50 text-stone-700 hover:bg-stone-200'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>Preparation ({kit.preparation.length})</span>
          </button>
        )}
      </div>

      {/* TAB 1: DOCUMENTS */}
      {activeTab === 'docs' && (
        <div className="space-y-3 animate-in fade-in">
          <div className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-2">
            Recommended Documents & Identification
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {kit.documents.map((doc) => {
              const isRequired = doc.requirementLevel === 'REQUIRED';
              const isRecommended = doc.requirementLevel === 'RECOMMENDED';

              return (
                <div
                  key={doc.id}
                  className="p-4 rounded-2xl border border-stone-200 bg-warm-50/50 hover:bg-white transition-all space-y-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-extrabold text-charcoal-900 text-sm leading-snug">
                      {doc.name}
                    </h4>
                    {isRequired && (
                      <span className="px-2 py-0.5 rounded text-[10px] font-extrabold bg-red-100 text-red-900 shrink-0">
                        REQUIRED
                      </span>
                    )}
                    {isRecommended && (
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-900 shrink-0">
                        RECOMMENDED
                      </span>
                    )}
                    {!isRequired && !isRecommended && (
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-stone-100 text-stone-700 shrink-0">
                        IF AVAILABLE
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-stone-600 leading-relaxed">{doc.description}</p>

                  <div className="text-[11px] text-amber-900 font-medium bg-amber-50 p-2 rounded-lg border border-amber-200/60">
                    <strong>Why needed:</strong> {doc.whyNeeded}
                  </div>

                  {doc.alternatives && doc.alternatives.length > 0 && (
                    <div className="text-[11px] text-stone-500">
                      <strong>Alternatives:</strong> {doc.alternatives.join(' • ')}
                    </div>
                  )}

                  {doc.sensitiveFlag && (
                    <div className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-800">
                      <Lock className="w-3 h-3 text-amber-700" />
                      <span>Sensitive Document — Keep Secure</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: INFO TO COLLECT */}
      {activeTab === 'info' && (
        <div className="space-y-4 animate-in fade-in">
          <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-950 text-xs font-semibold flex items-center gap-2">
            <Lock className="w-4 h-4 text-amber-700 shrink-0" />
            <span>
              <strong>Session Only:</strong> Collect these details before calling or filing complaints. WhatNow? does not store passwords, PINs, or card numbers.
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {kit.informationToCollect.map((info) => (
              <div key={info.id} className="p-4 rounded-xl border border-stone-200 bg-white space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-xs sm:text-sm text-charcoal-900">{info.label}</span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-stone-100 text-stone-600">
                    {info.requirementLevel}
                  </span>
                </div>
                <p className="text-xs text-stone-600 leading-relaxed">{info.description}</p>
                {info.example && (
                  <div className="text-[11px] text-amber-800 font-mono font-medium">
                    Example: {info.example}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: IMPORTANT CONTACTS */}
      {activeTab === 'contacts' && (
        <div className="space-y-4 animate-in fade-in">
          <div className="text-xs font-bold text-stone-500 uppercase tracking-wider">
            Verified Authority Contacts & Hotlines
          </div>
          <div className="space-y-3">
            {kit.contacts.map((contact) => {
              const source = getSourceById(contact.sourceId);
              return (
                <div key={contact.id} className="space-y-2">
                  <div className="p-3 rounded-xl bg-warm-50 border border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                    <div>
                      <span className="font-bold text-amber-950 block">{contact.purpose}</span>
                      <span className="text-stone-500">When to contact: {contact.whenToContact}</span>
                    </div>
                  </div>
                  {source ? (
                    <VerifiedSourceBadge source={source} />
                  ) : (
                    <div className="p-3 rounded-xl bg-white border text-xs text-stone-600">
                      Authority Contact Reference: <code>{contact.sourceId}</code>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 4: TEMPLATES */}
      {activeTab === 'templates' && (
        <div className="space-y-6 animate-in fade-in">
          {kit.templates.map((tpl) => (
            <TemplateGeneratorCard key={tpl.id} template={tpl} />
          ))}
        </div>
      )}

      {/* TAB 5: PREPARATION */}
      {activeTab === 'prep' && (
        <div className="space-y-3 animate-in fade-in">
          <div className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-2">
            Preparation Steps Before Contacting Authorities
          </div>
          <div className="space-y-2.5">
            {kit.preparation.map((prep) => (
              <div key={prep.id} className="p-4 rounded-xl bg-warm-50 border border-stone-200 flex items-start gap-3">
                <Clock className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-xs sm:text-sm text-charcoal-900">{prep.title}</div>
                  <p className="text-xs text-stone-600 mt-0.5 leading-relaxed">{prep.description}</p>
                  <span className="inline-block text-[10px] font-bold text-amber-800 uppercase tracking-wider mt-1.5 bg-amber-100/70 px-2 py-0.5 rounded">
                    Timing: {prep.timing}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};
