'use client';

import React from 'react';
import { VerifiedSource } from '@/types/source';
import { ShieldCheck, AlertTriangle, AlertOctagon, ExternalLink, Calendar, Building2 } from 'lucide-react';

interface VerifiedSourceBadgeProps {
  source: VerifiedSource;
}

export const VerifiedSourceBadge: React.FC<VerifiedSourceBadgeProps> = ({ source }) => {
  const isVerified = source.verificationStatus === 'VERIFIED';
  const isNeedsReview = source.verificationStatus === 'NEEDS_REVIEW';
  const isOutdated = source.verificationStatus === 'OUTDATED';

  return (
    <div
      className={`p-4 rounded-xl border transition-all ${
        isNeedsReview
          ? 'bg-amber-50/70 border-amber-300'
          : isOutdated
          ? 'bg-red-50/70 border-red-300'
          : 'bg-white border-stone-200 hover:border-emerald-300 shadow-soft-xs'
      }`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-bold text-charcoal-900 text-sm">{source.name}</span>
            {isVerified && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 font-bold text-[10px] uppercase">
                <ShieldCheck className="w-3 h-3 text-emerald-700" />
                Verified Source
              </span>
            )}
            {isNeedsReview && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 font-bold text-[10px] uppercase">
                <AlertTriangle className="w-3 h-3 text-amber-700" />
                Needs Review ({source.lastVerifiedAt})
              </span>
            )}
            {isOutdated && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-red-100 text-red-900 font-bold text-[10px] uppercase">
                <AlertOctagon className="w-3 h-3 text-red-700" />
                Outdated - Verification Pending
              </span>
            )}
          </div>

          <div className="flex items-center gap-3 text-xs text-stone-500 flex-wrap">
            <span className="flex items-center gap-1">
              <Building2 className="w-3.5 h-3.5 text-stone-400" />
              {source.organization}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-stone-400" />
              Last Verified: {source.lastVerifiedAt}
            </span>
          </div>

          <p className="text-xs text-stone-600 mt-1.5 leading-relaxed">{source.description}</p>
        </div>

        <a
          href={source.officialUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl font-bold text-xs shrink-0 transition-all shadow-soft-xs ${
            isNeedsReview
              ? 'bg-amber-800 hover:bg-amber-900 text-white'
              : isOutdated
              ? 'bg-red-800 hover:bg-red-900 text-white'
              : 'bg-emerald-700 hover:bg-emerald-800 text-white'
          }`}
        >
          <span>Open Official Portal</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
};
