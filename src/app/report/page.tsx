'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { AlertTriangle, Lock, Send, CheckCircle2, AlertCircle, PhoneCall, ArrowLeft } from 'lucide-react';
import { ReportIssueType } from '@/types/report';

export default function ReportPage() {
  const [scenarioSlug, setScenarioSlug] = useState('');
  const [issueType, setIssueType] = useState<ReportIssueType>('outdated_procedure');
  const [details, setDetails] = useState('');
  const [userCountry, setUserCountry] = useState('IN');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!details.trim()) {
      setErrorMessage('Please describe the issue or what information needs updating.');
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch('/api/reports/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          scenarioSlug: scenarioSlug.trim() || 'general',
          issueType,
          details,
          userCountry,
        }),
      });

      const data = await res.json();

      if (data.success) {
        setSubmittedSuccess(true);
        setScenarioSlug('');
        setDetails('');
      } else {
        setErrorMessage(data.error || 'Failed to submit report. Please try again.');
      }
    } catch (err) {
      setErrorMessage('Network error while submitting report. Please check your connection.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-warm-50 py-12 sm:py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-8">
        {/* Back navigation */}
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-stone-500 hover:text-stone-800 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Home</span>
        </Link>

        {/* Header */}
        <div className="text-center max-w-xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100 text-amber-900 text-xs font-bold">
            <AlertTriangle className="w-4 h-4 text-amber-700" />
            <span>Community Accuracy Verification</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-charcoal-900 tracking-tight">
            Report an Issue or Outdated Info
          </h1>
          <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
            Help us maintain 100% verified emergency guidance. Report broken links, changed helpline numbers, or outdated government procedures.
          </p>
        </div>

        {/* Urgent Emergency Callout */}
        <div className="p-4 sm:p-5 rounded-2xl bg-red-50 border border-red-200 text-red-950 space-y-2">
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-red-700">
            <PhoneCall className="w-4 h-4" />
            <span>Is this an active life-threatening emergency?</span>
          </div>
          <p className="text-xs text-red-900 leading-relaxed font-medium">
            Do not wait for a report response. Dial emergency dispatch immediately:{' '}
            <span className="font-bold">112</span> (India / EU), <span className="font-bold">911</span> (US / Canada), or <span className="font-bold">999</span> (UK).
          </p>
        </div>

        {/* Privacy Note */}
        <div className="p-4 rounded-2xl bg-stone-100 border border-stone-200 text-stone-700 text-xs font-semibold flex items-center gap-2.5">
          <Lock className="w-4 h-4 text-stone-500 shrink-0" />
          <span>
            <strong>Privacy Guarantee:</strong> Reports are anonymous and contain zero personal identifiers. Never include passwords, card numbers, or passport numbers.
          </span>
        </div>

        {/* Form Card */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-stone-200 shadow-soft-sm space-y-6">
          {submittedSuccess ? (
            <div className="p-8 text-center space-y-4 animate-in fade-in">
              <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-extrabold text-charcoal-900">Report Submitted</h3>
              <p className="text-xs sm:text-sm text-stone-600 max-w-md mx-auto leading-relaxed">
                Thank you for contributing to WhatNow?&apos;s factual accuracy. Your report has been logged and queued for audit review.
              </p>
              <button
                onClick={() => setSubmittedSuccess(false)}
                className="mt-4 px-5 py-2.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 font-bold text-xs transition-colors"
              >
                Submit Another Report
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {errorMessage && (
                <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-900 text-xs font-semibold flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                    Issue Category <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={issueType}
                    onChange={(e) => setIssueType(e.target.value as ReportIssueType)}
                    className="w-full p-3 rounded-xl border border-stone-300 text-xs font-bold text-charcoal-900 focus:outline-none focus:border-amber-600 bg-white"
                  >
                    <option value="outdated_procedure">Outdated Procedure / Step Changed</option>
                    <option value="broken_link">Broken Official Portal Link (404 / Moved)</option>
                    <option value="incorrect_region">Incorrect Helpline or Regional Number</option>
                    <option value="wrong_authority">Wrong Government Agency Listed</option>
                    <option value="missing_source">Missing Official Portal Reference</option>
                    <option value="other">Other Accuracy Concern</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                    Scenario Slug (Optional)
                  </label>
                  <input
                    type="text"
                    value={scenarioSlug}
                    onChange={(e) => setScenarioSlug(e.target.value)}
                    placeholder="e.g. passport-lost, phone-stolen..."
                    className="w-full p-3 rounded-xl border border-stone-300 text-xs font-semibold text-charcoal-900 focus:outline-none focus:border-amber-600 bg-white placeholder:text-stone-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                  Country Context
                </label>
                <select
                  value={userCountry}
                  onChange={(e) => setUserCountry(e.target.value)}
                  className="w-full p-3 rounded-xl border border-stone-300 text-xs font-semibold text-charcoal-900 focus:outline-none focus:border-amber-600 bg-white"
                >
                  <option value="IN">India (IN)</option>
                  <option value="US">United States (US)</option>
                  <option value="UK">United Kingdom (UK)</option>
                  <option value="CA">Canada (CA)</option>
                  <option value="AU">Australia (AU)</option>
                  <option value="OTHER">Other Region</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                  Details & Correction <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Explain what is inaccurate or provide the correct official link / helpline..."
                  rows={4}
                  className="w-full p-3 rounded-xl border border-stone-300 text-xs text-charcoal-900 focus:outline-none focus:border-amber-600 bg-white placeholder:text-stone-400"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-charcoal-900 hover:bg-charcoal-800 text-warm-50 font-bold text-xs shadow-soft-sm transition-all disabled:opacity-50"
                >
                  <Send className="w-4 h-4 text-amber-400" />
                  <span>{isSubmitting ? 'Submitting Report...' : 'Submit Accuracy Report'}</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
