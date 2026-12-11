'use client';

import React, { useState, useEffect } from 'react';
import { verifiedSources } from '@/data/sources';
import { allEmergencies } from '@/data/emergencies';
import { OutdatedInfoReport } from '@/types/report';
import {
  ShieldCheck,
  AlertTriangle,
  FileText,
  CheckCircle2,
  Clock,
  ExternalLink,
  Search,
  RefreshCw,
  Sliders,
  Trash2,
} from 'lucide-react';

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<'sources' | 'scenarios' | 'reports' | 'messages'>('sources');
  const [reports, setReports] = useState<OutdatedInfoReport[]>([]);
  const [contactMessages, setContactMessages] = useState<any[]>([]);
  const [loadingReports, setLoadingReports] = useState(true);

  // Fetch reports and contact messages on mount
  useEffect(() => {
    fetchDashboardData();
  }, []);

  // Admin token is asked once per browser tab and sent with each admin request
  const adminHeaders = (): HeadersInit => {
    let token = sessionStorage.getItem('whatnow-admin-token');
    if (!token) {
      token = window.prompt('Admin token') ?? '';
      sessionStorage.setItem('whatnow-admin-token', token);
    }
    return { 'x-admin-token': token };
  };

  const fetchDashboardData = async () => {
    setLoadingReports(true);
    try {
      const [repRes, msgRes] = await Promise.all([
        fetch('/api/reports/submit', { headers: adminHeaders() }),
        fetch('/api/contact/submit', { headers: adminHeaders() }),
      ]);
      const repData = await repRes.json();
      const msgData = await msgRes.json();
      if (repData.success) setReports(repData.reports);
      if (msgData.success) setContactMessages(msgData.messages);
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingReports(false);
    }
  };

  const handleDeleteReport = async (id: string) => {
    try {
      await fetch(`/api/reports/submit?id=${id}`, { method: 'DELETE', headers: adminHeaders() });
      setReports((prev) => prev.filter((r) => r.id !== id));
    } catch (e) {
      console.error(e);
    }
  };

  const handleDeleteMessage = async (id: string) => {
    try {
      await fetch(`/api/contact/submit?id=${id}`, { method: 'DELETE', headers: adminHeaders() });
      setContactMessages((prev) => prev.filter((m) => m.id !== id));
    } catch (e) {
      console.error(e);
    }
  };

  // Stale sources calculation: NEEDS_REVIEW, OUTDATED, or lastVerifiedAt > 180 days ago
  const staleSources = verifiedSources.filter((s) => {
    if (s.verificationStatus === 'NEEDS_REVIEW' || s.verificationStatus === 'OUTDATED') return true;
    const verifiedDate = new Date(s.lastVerifiedAt).getTime();
    const diffDays = (Date.now() - verifiedDate) / (1000 * 3600 * 24);
    return diffDays > 180;
  });

  return (
    <div className="min-h-screen bg-warm-50 py-8 sm:py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Admin Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-stone-200 text-stone-800 font-mono text-xs font-bold uppercase tracking-wider mb-2">
              <Sliders className="w-3.5 h-3.5" />
              <span>WhatNow? Admin & Content Audit</span>
            </div>
            <h1 className="text-3xl font-extrabold text-charcoal-900 tracking-tight">
              Emergency Data Dashboard
            </h1>
          </div>

          <button
            onClick={fetchDashboardData}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white hover:bg-stone-100 border border-stone-300 text-xs font-bold text-stone-700 shadow-soft-xs transition-colors self-start sm:self-auto"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Refresh Dashboard</span>
          </button>
        </div>

        {/* Security & Audit Notice Banner */}
        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-950 text-xs font-semibold mb-6 flex items-center gap-3">
          <Sliders className="w-4 h-4 text-amber-700 shrink-0" />
          <span>
            <strong>Development Audit Dashboard (Read-Only Inspection):</strong> Source registries and scenario definitions are version-controlled in the codebase. Public mutation endpoints do not exist; submitted reports require developer code review before altering authoritative source data.
          </span>
        </div>

        {/* Overview Metric Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-soft-xs">
            <div className="text-xs font-bold text-stone-500 uppercase tracking-wider">
              Active Scenarios
            </div>
            <div className="text-3xl font-extrabold text-charcoal-900 mt-2">
              {allEmergencies.length}
            </div>
            <div className="text-[11px] text-stone-400 mt-1">100% data-driven JSON</div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-soft-xs">
            <div className="text-xs font-bold text-stone-500 uppercase tracking-wider">
              Verified Sources
            </div>
            <div className="text-3xl font-extrabold text-emerald-700 mt-2">
              {verifiedSources.length}
            </div>
            <div className="text-[11px] text-stone-400 mt-1">Official authority portals</div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-amber-200 bg-amber-50/40 shadow-soft-xs">
            <div className="text-xs font-bold text-amber-900 uppercase tracking-wider">
              Stale / Review Pending
            </div>
            <div className="text-3xl font-extrabold text-amber-800 mt-2">
              {staleSources.length}
            </div>
            <div className="text-[11px] text-amber-700 mt-1">Older than 180 days or flagged</div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-soft-xs">
            <div className="text-xs font-bold text-stone-500 uppercase tracking-wider">
              User Reports
            </div>
            <div className="text-3xl font-extrabold text-charcoal-900 mt-2">
              {reports.length}
            </div>
            <div className="text-[11px] text-stone-400 mt-1">Community error flags</div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-2 border-b border-stone-200 mb-6 pb-2">
          <button
            onClick={() => setActiveTab('sources')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              activeTab === 'sources'
                ? 'bg-charcoal-900 text-white shadow-soft-sm'
                : 'bg-white text-stone-700 hover:bg-stone-100 border border-stone-200'
            }`}
          >
            Sources Audit ({verifiedSources.length})
          </button>

          <button
            onClick={() => setActiveTab('scenarios')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              activeTab === 'scenarios'
                ? 'bg-charcoal-900 text-white shadow-soft-sm'
                : 'bg-white text-stone-700 hover:bg-stone-100 border border-stone-200'
            }`}
          >
            Scenarios Audit ({allEmergencies.length})
          </button>

          <button
            onClick={() => setActiveTab('reports')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              activeTab === 'reports'
                ? 'bg-charcoal-900 text-white shadow-soft-sm'
                : 'bg-white text-stone-700 hover:bg-stone-100 border border-stone-200'
            }`}
          >
            User Reports ({reports.length})
          </button>

          <button
            onClick={() => setActiveTab('messages')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              activeTab === 'messages'
                ? 'bg-charcoal-900 text-white shadow-soft-sm'
                : 'bg-white text-stone-700 hover:bg-stone-100 border border-stone-200'
            }`}
          >
            Contact Messages ({contactMessages.length})
          </button>
        </div>

        {/* Tab Content 1: Sources Audit */}
        {activeTab === 'sources' && (
          <div className="bg-white rounded-2xl border border-stone-200 shadow-soft-sm overflow-hidden">
            <div className="p-4 bg-stone-50 border-b border-stone-200 font-bold text-xs text-stone-600 uppercase tracking-wider flex items-center justify-between">
              <span>Authority Registry Audit</span>
              <span>Total: {verifiedSources.length}</span>
            </div>

            <div className="divide-y divide-stone-100">
              {verifiedSources.map((source) => {
                const isNeedsReview = source.verificationStatus === 'NEEDS_REVIEW';
                return (
                  <div key={source.id} className="p-4 hover:bg-stone-50 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-charcoal-900 text-sm">{source.name}</span>
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-stone-100 text-stone-700">
                          {source.country}
                        </span>
                        {isNeedsReview ? (
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-amber-100 text-amber-900">
                            Needs Review
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-emerald-100 text-emerald-900">
                            Verified
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-stone-500">
                        {source.organization} • Last verified: {source.lastVerifiedAt}
                      </div>
                    </div>

                    <a
                      href={source.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 hover:text-emerald-900 transition-colors shrink-0"
                    >
                      <span>{source.officialUrl}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Tab Content 2: Scenarios Audit */}
        {activeTab === 'scenarios' && (
          <div className="bg-white rounded-2xl border border-stone-200 shadow-soft-sm overflow-hidden">
            <div className="p-4 bg-stone-50 border-b border-stone-200 font-bold text-xs text-stone-600 uppercase tracking-wider flex items-center justify-between">
              <span>Emergency Scenario Library Audit</span>
              <span>Total: {allEmergencies.length}</span>
            </div>

            <div className="divide-y divide-stone-100">
              {allEmergencies.map((sc) => (
                <div key={sc.slug} className="p-4 hover:bg-stone-50 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-charcoal-900 text-sm">{sc.title}</span>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-stone-100 text-stone-600">
                        {sc.category}
                      </span>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-amber-100 text-amber-900">
                        {sc.severity}
                      </span>
                    </div>
                    <div className="text-xs text-stone-500 mt-1">
                      Slug: <code className="text-stone-700">{sc.slug}</code> • Actions:{' '}
                      {sc.immediateActions.length} • Questions: {sc.questions?.length || 0}
                    </div>
                  </div>

                  <a
                    href={`/emergencies/${sc.slug}`}
                    target="_blank"
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-warm-100 hover:bg-stone-200 text-stone-800 text-xs font-bold transition-colors shrink-0"
                  >
                    <span>View Plan</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab Content 3: User Reports */}
        {activeTab === 'reports' && (
          <div className="bg-white rounded-2xl border border-stone-200 shadow-soft-sm overflow-hidden">
            <div className="p-4 bg-stone-50 border-b border-stone-200 font-bold text-xs text-stone-600 uppercase tracking-wider flex items-center justify-between">
              <span>Community Issue Reports</span>
              <span>Total: {reports.length}</span>
            </div>

            {loadingReports ? (
              <div className="p-8 text-center text-xs text-stone-500">Loading reports...</div>
            ) : reports.length === 0 ? (
              <div className="p-8 text-center text-xs text-stone-500">No active reports.</div>
            ) : (
              <div className="divide-y divide-stone-100">
                {reports.map((rep) => (
                  <div key={rep.id} className="p-4 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-xs text-stone-900">{rep.issueType}</span>
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-amber-100 text-amber-900">
                          {rep.status}
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-[11px] text-stone-400">
                          Submitted: {new Date(rep.submittedAt).toLocaleDateString()}
                        </span>
                        <button
                          onClick={() => handleDeleteReport(rep.id)}
                          title="Delete report"
                          aria-label="Delete report"
                          className="p-1.5 rounded-lg text-stone-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <p className="text-xs text-stone-700 bg-warm-50 p-3 rounded-xl border border-stone-200">
                      {rep.details}
                    </p>

                    <div className="text-[11px] text-stone-500">
                      Scenario: <code>{rep.scenarioSlug}</code> | User Country: {rep.userCountry}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab Content 4: Contact Messages */}
        {activeTab === 'messages' && (
          <div className="bg-white rounded-2xl border border-stone-200 shadow-soft-sm overflow-hidden">
            <div className="p-4 bg-stone-50 border-b border-stone-200 font-bold text-xs text-stone-600 uppercase tracking-wider flex items-center justify-between">
              <span>Contact Submissions</span>
              <span>Total: {contactMessages.length}</span>
            </div>

            {loadingReports ? (
              <div className="p-8 text-center text-xs text-stone-500">Loading contact messages...</div>
            ) : contactMessages.length === 0 ? (
              <div className="p-8 text-center text-xs text-stone-500">No contact messages received yet.</div>
            ) : (
              <div className="divide-y divide-stone-100">
                {contactMessages.map((msg: any) => (
                  <div key={msg.id} className="p-4 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-xs text-stone-900">{msg.name}</span>
                        <span className="text-xs text-stone-500">({msg.email})</span>
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-amber-100 text-amber-900">
                          {msg.subject}
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-[11px] text-stone-400">
                          Submitted: {new Date(msg.submittedAt).toLocaleDateString()}
                        </span>
                        <button
                          onClick={() => handleDeleteMessage(msg.id)}
                          title="Delete message"
                          aria-label="Delete message"
                          className="p-1.5 rounded-lg text-stone-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <p className="text-xs text-stone-700 bg-warm-50 p-3 rounded-xl border border-stone-200">
                      {msg.message}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
