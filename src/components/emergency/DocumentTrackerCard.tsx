'use client';

import React from 'react';
import { RecoveryDocument } from '@/types/recovery';
import { VerifiedSourceBadge } from '@/components/emergency/VerifiedSourceBadge';
import { getSourceById } from '@/data/sources';
import { FileText, Clock, ExternalLink } from 'lucide-react';

interface DocumentTrackerCardProps {
  documents: RecoveryDocument[];
  scenarioSlug?: string;
}

export const DocumentTrackerCard: React.FC<DocumentTrackerCardProps> = ({ documents }) => {
  if (!documents || documents.length === 0) {
    return (
      <div className="p-6 rounded-2xl bg-stone-50 border border-stone-200 text-stone-600 text-sm text-center">
        <FileText className="w-8 h-8 mx-auto text-stone-400 mb-2" />
        <p className="font-semibold text-stone-800">No specific replacement documents required.</p>
        <p className="text-xs text-stone-500 mt-1">Check official sources for general identity or insurance filings if needed.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {documents.map((doc) => {
        return (
          <div
            key={doc.id}
            className="bg-white rounded-2xl p-5 border border-stone-200 shadow-soft-sm transition-all hover:border-amber-300"
          >
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="space-y-1.5 flex-1">
                <div className="flex items-center flex-wrap gap-2">
                  <h4 className="text-base font-bold text-charcoal-900">{doc.title}</h4>
                  <span
                    className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                      doc.requirementLevel === 'REQUIRED'
                        ? 'bg-red-100 text-red-800 border border-red-200'
                        : doc.requirementLevel === 'RECOMMENDED'
                        ? 'bg-amber-100 text-amber-900 border border-amber-200'
                        : 'bg-stone-100 text-stone-700 border border-stone-200'
                    }`}
                  >
                    {doc.requirementLevel}
                  </span>
                </div>

                <p className="text-xs text-stone-600 leading-relaxed">{doc.description}</p>

                <div className="flex flex-wrap items-center gap-3 text-xs text-stone-500 pt-1">
                  <span className="font-medium text-stone-700">
                    Authority: <strong className="text-charcoal-900">{doc.issuingAuthority}</strong>
                  </span>

                  {doc.fee && (
                    <span className="inline-flex items-center gap-1 text-stone-600 bg-warm-50 px-2 py-0.5 rounded-md border border-stone-200">
                      Fee: <strong>{doc.fee.currency ? `${doc.fee.currency} ` : ''}{doc.fee.value}</strong>
                    </span>
                  )}

                  {doc.estimatedTime && (
                    <span className="inline-flex items-center gap-1 text-stone-600 bg-warm-50 px-2 py-0.5 rounded-md border border-stone-200">
                      <Clock className="w-3 h-3 text-stone-400" />
                      Time: <strong>{doc.estimatedTime.value} {doc.estimatedTime.unit || ''}</strong>
                    </span>
                  )}

                  {doc.sourceId && getSourceById(doc.sourceId) && (
                    <VerifiedSourceBadge source={getSourceById(doc.sourceId)!} />
                  )}

                  {doc.actionUrl && (
                    <a
                      href={doc.actionUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-amber-700 hover:text-amber-800 font-bold hover:underline"
                    >
                      <span>Official Portal</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
