'use client';

import React, { useState } from 'react';
import { ReportIssueType } from '@/types/report';
import { X, Send, AlertTriangle, CheckCircle2 } from 'lucide-react';

interface ReportOutdatedModalProps {
  isOpen: boolean;
  onClose: () => void;
  scenarioSlug: string;
  sourceId?: string;
  userCountry?: string;
}

export const ReportOutdatedModal: React.FC<ReportOutdatedModalProps> = ({
  isOpen,
  onClose,
  scenarioSlug,
  sourceId,
  userCountry = 'IN',
}) => {
  const [issueType, setIssueType] = useState<ReportIssueType>('outdated_procedure');
  const [details, setDetails] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!details.trim()) {
      setErrorMsg('Please describe what is broken or outdated.');
      return;
    }

    setIsSubmitting(true);
    setErrorMsg(null);

    try {
      const res = await fetch('/api/reports/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          scenarioSlug,
          sourceId,
          issueType,
          details,
          userCountry,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setSubmittedSuccess(true);
        setTimeout(() => {
          setSubmittedSuccess(false);
          setDetails('');
          onClose();
        }, 2000);
      } else {
        setErrorMsg(data.error || 'Failed to submit report.');
      }
    } catch (err) {
      setErrorMsg('Network error. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal-950/60 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 border border-stone-200 shadow-2xl relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {submittedSuccess ? (
          <div className="text-center py-6 space-y-3">
            <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-extrabold text-charcoal-900">Thank You!</h3>
            <p className="text-xs sm:text-sm text-stone-600">
              Your report has been submitted to the WhatNow? auditing team for review.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <div className="flex items-center gap-1.5 text-amber-700 text-xs font-bold uppercase tracking-wider mb-1">
                <AlertTriangle className="w-4 h-4" />
                <span>Community Verification</span>
              </div>
              <h2 className="text-xl font-extrabold text-charcoal-900 tracking-tight">
                Report Outdated or Broken Information
              </h2>
              <p className="text-xs text-stone-600 mt-1">
                Help us keep WhatNow? 100% verified. Report broken links, old numbers, or changed authority procedures.
              </p>
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-2">
                Issue Type
              </label>
              <select
                value={issueType}
                onChange={(e) => setIssueType(e.target.value as ReportIssueType)}
                className="w-full p-3 rounded-xl border border-stone-300 text-xs font-semibold text-charcoal-900 bg-white focus:outline-none focus:border-amber-600"
              >
                <option value="outdated_procedure">Outdated Procedure / Change in steps</option>
                <option value="broken_link">Broken Official Portal Link (404 / Moved)</option>
                <option value="incorrect_region">Incorrect Helpline or Region Code</option>
                <option value="wrong_authority">Wrong Government Agency Listed</option>
                <option value="missing_source">Missing Important Official Portal</option>
                <option value="other">Other Issue</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-2">
                Details
              </label>
              <textarea
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Describe what is inaccurate or provide updated official link..."
                rows={3}
                className="w-full p-3 rounded-xl border border-stone-300 text-xs text-charcoal-900 placeholder:text-stone-400 focus:outline-none focus:border-amber-600 resize-none"
              />
            </div>

            {errorMsg && (
              <div className="p-3 rounded-xl bg-red-50 text-red-900 text-xs font-semibold">
                {errorMsg}
              </div>
            )}

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl text-xs font-bold text-stone-600 hover:bg-stone-100 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-charcoal-900 hover:bg-charcoal-800 text-warm-50 font-bold text-xs shadow-soft-sm transition-all disabled:opacity-50"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{isSubmitting ? 'Submitting...' : 'Submit Report'}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
