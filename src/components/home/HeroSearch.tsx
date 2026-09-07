'use client';

import React, { useState, useEffect, useMemo, useRef } from 'react';
import Link from 'next/link';
import { Search, ArrowRight, AlertCircle, Layers, Sparkles, CheckCircle2, RefreshCw } from 'lucide-react';
import { getCommonEmergencies, searchEmergencies, getEmergencyBySlug } from '@/data/emergencies';
import { IconRenderer } from '@/components/common/IconRenderer';
import { SeverityBadge } from '@/components/common/SeverityBadge';
import { classifyUserDescription } from '@/lib/ai/classifier';
import { ClassificationResult } from '@/lib/ai/types';

export const HeroSearch: React.FC = () => {
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [loading, setLoading] = useState(false);
  const [intentAnalysis, setIntentAnalysis] = useState<ClassificationResult | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Deactivate search box when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsFocused(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const searchResults = useMemo(() => {
    if (!query.trim()) return [];
    return searchEmergencies(query).slice(0, 6);
  }, [query]);

  // Debounced API call to /api/ai/classify (calls Gemini server-side or local NLP fallback)
  useEffect(() => {
    if (!query.trim() || query.trim().length < 8) {
      setIntentAnalysis(null);
      setLoading(false);
      return;
    }

    setLoading(true);
    const timer = setTimeout(async () => {
      try {
        const result = await classifyUserDescription(query);
        setIntentAnalysis(result);
      } catch (e) {
        console.warn('Classification call failed', e);
      } finally {
        setLoading(false);
      }
    }, 350);

    return () => clearTimeout(timer);
  }, [query]);

  const commonEmergencies = useMemo(() => getCommonEmergencies(), []);

  const isMultiDetected =
    intentAnalysis &&
    intentAnalysis.relatedSlugs &&
    intentAnalysis.relatedSlugs.length > 0;

  const detectedSlugs = intentAnalysis
    ? [intentAnalysis.primarySlug, ...intentAnalysis.relatedSlugs].slice(0, 3)
    : [];

  return (
    <section className="relative pt-10 pb-20 md:pt-16 md:pb-28 bg-gradient-to-b from-warm-100/70 via-warm-50 to-warm-50 overflow-hidden">
      {/* Soft backdrop blur decoration */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-amber-100/40 blur-[110px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
        {/* Hero Title */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-charcoal-900 tracking-tight leading-[1.1] mb-6">
          SOMETHING JUST HAPPENED?
        </h1>

        {/* Supporting Copy - Stretched margins equally on both sides */}
        <p className="text-lg sm:text-xl md:text-2xl text-stone-600 font-normal max-w-4xl mx-auto leading-relaxed mb-10 sm:mb-12 px-2">
          Don&apos;t panic. Tell us what happened and we&apos;ll help you figure out what to do next.
        </p>

        {/* Primary Input Container - Enlarged & Prominent */}
        <div ref={containerRef} className="relative max-w-4xl mx-auto text-left mb-12">
          <div
            className={`relative flex items-center rounded-2xl bg-white shadow-soft-lg border-2 transition-all ${
              isFocused ? 'border-amber-500 ring-4 ring-amber-500/15' : 'border-amber-400/90 hover:border-amber-500'
            }`}
          >
            <div className="pl-6 text-amber-500">
              {loading ? (
                <RefreshCw className="w-7 h-7 text-amber-600 animate-spin" />
              ) : (
                <Search className={`w-7 h-7 transition-colors ${isFocused ? 'text-amber-600' : 'text-amber-500'}`} />
              )}
            </div>

            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setIsFocused(true)}
              placeholder="Describe what happened... (e.g. Lost phone or stolen card)"
              className="w-full py-5 sm:py-6 pl-4 pr-16 text-lg sm:text-xl lg:text-2xl text-charcoal-900 bg-transparent placeholder-stone-400 focus:outline-none rounded-2xl"
            />

            {query && (
              <button
                onClick={() => {
                  setQuery('');
                  setIntentAnalysis(null);
                }}
                className="absolute right-5 text-xs sm:text-sm font-semibold text-stone-400 hover:text-stone-600 bg-stone-100 px-3 py-1.5 rounded-md"
              >
                Clear
              </button>
            )}
          </div>

          {/* AI Status UX */}
          {loading && (
            <div className="mt-2 text-xs font-semibold text-amber-800 flex items-center gap-1.5 px-2">
              <Sparkles className="w-3.5 h-3.5 text-amber-600 animate-pulse" />
              <span>Understanding what happened... Finding the right next steps...</span>
            </div>
          )}

          {/* Multi-Emergency Detection Card */}
          {intentAnalysis && isMultiDetected && !loading && (
            <div className="mt-3 p-4 rounded-2xl bg-white border border-amber-300 shadow-soft-md animate-in fade-in space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold text-amber-800 uppercase tracking-wider">
                  <Layers className="w-4 h-4 text-amber-700" />
                  <span>Multi-Emergency Detected</span>
                </div>

                {/* Dev Diagnostic Indicator */}
                {process.env.NODE_ENV === 'development' && (
                  <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-stone-100 text-stone-600 border border-stone-200">
                    Source: {intentAnalysis.classificationSource || 'gemini'}{intentAnalysis.aiModel ? ` (${intentAnalysis.aiModel})` : ''}
                  </span>
                )}
              </div>

              <p className="text-xs sm:text-sm text-stone-700 font-medium">
                {intentAnalysis.reasoning || 'Your description indicates multiple overlapping incidents:'}
              </p>

              <div className="flex flex-wrap gap-2">
                {detectedSlugs.map((slug) => {
                  const scen = getEmergencyBySlug(slug);
                  if (!scen) return null;
                  return (
                    <span
                      key={slug}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-warm-100 text-charcoal-900 text-xs font-bold border border-stone-200"
                    >
                      <IconRenderer name={scen.iconName} className="w-3.5 h-3.5 text-amber-700" />
                      <span>{scen.title}</span>
                    </span>
                  );
                })}
              </div>

              <div className="pt-2">
                <Link
                  href={`/emergencies/bundle?slugs=${detectedSlugs.join(',')}`}
                  className="w-full py-2.5 px-4 rounded-xl bg-amber-900 hover:bg-amber-950 text-white font-bold text-xs shadow-soft-sm inline-flex justify-center items-center gap-2 transition-all"
                >
                  <span>Build Combined Action Plan</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          )}

          {/* Single Emergency AI Result Card */}
          {intentAnalysis && !isMultiDetected && !loading && (
            <div className="mt-3 p-4 rounded-2xl bg-white border border-stone-200 shadow-soft-md animate-in fade-in space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider">
                  MATCHED EMERGENCY PLAN
                </span>

                {/* Dev Diagnostic Indicator */}
                {process.env.NODE_ENV === 'development' && (
                  <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-stone-100 text-stone-600 border border-stone-200">
                    Source: {intentAnalysis.classificationSource || 'gemini'}{intentAnalysis.aiModel ? ` (${intentAnalysis.aiModel})` : ''}
                  </span>
                )}
              </div>

              {(() => {
                const primaryScen = getEmergencyBySlug(intentAnalysis.primarySlug);
                if (!primaryScen) return null;

                return (
                  <Link
                    href={`/emergencies/${primaryScen.slug}`}
                    className="flex items-center justify-between p-3 rounded-xl bg-warm-50 hover:bg-amber-50/50 border border-stone-200 transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-amber-100 text-amber-900 flex items-center justify-center">
                        <IconRenderer name={primaryScen.iconName} className="w-5 h-5" />
                      </div>
                      <div className="text-left">
                        <div className="font-bold text-charcoal-900 text-sm group-hover:text-amber-900 transition-colors">
                          {primaryScen.title}
                        </div>
                        <div className="text-xs text-stone-500 line-clamp-1">
                          {primaryScen.shortDescription}
                        </div>
                      </div>
                    </div>

                    <SeverityBadge severity={primaryScen.severity} />
                  </Link>
                );
              })()}
            </div>
          )}

          {/* Instant Autocomplete Suggestions Fallback */}
          {!intentAnalysis && !loading && query.trim().length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-xl border border-stone-200 overflow-hidden z-30 animate-in fade-in">
              {searchResults.length > 0 ? (
                <div className="p-2 space-y-1">
                  <div className="px-3 py-1.5 text-xs font-semibold text-stone-400 uppercase tracking-wider">
                    Matching Scenarios ({searchResults.length})
                  </div>
                  {searchResults.map((item) => (
                    <Link
                      key={item.id}
                      href={`/emergencies/${item.slug}`}
                      className="flex items-center justify-between p-3 rounded-xl hover:bg-stone-50 transition-colors group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-warm-100 text-charcoal-800 flex items-center justify-center group-hover:bg-amber-100 group-hover:text-amber-900 transition-colors">
                          <IconRenderer name={item.iconName} className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="font-semibold text-charcoal-900 text-sm group-hover:text-amber-700 transition-colors">
                            {item.title}
                          </div>
                          <div className="text-xs text-stone-500 line-clamp-1">
                            {item.shortDescription}
                          </div>
                        </div>
                      </div>
                      <SeverityBadge severity={item.severity} />
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="p-6 text-center space-y-2">
                  <AlertCircle className="w-8 h-8 text-amber-500 mx-auto" />
                  <p className="font-medium text-charcoal-900 text-sm">
                    We couldn&apos;t find an exact match for &quot;{query}&quot;
                  </p>
                  <Link
                    href="/emergencies/discover"
                    className="inline-block mt-2 text-xs font-semibold text-amber-700 hover:text-amber-800 underline"
                  >
                    Try Guided Emergency Diagnosis →
                  </Link>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Quick Access Section: COMMON RIGHT NOW */}
        <div className="max-w-4xl mx-auto text-left space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-bold text-stone-500 uppercase tracking-wider">
              Common Right Now
            </h2>
            <Link
              href="/emergencies"
              className="text-xs font-semibold text-amber-800 hover:text-amber-950 flex items-center gap-1 transition-colors"
            >
              <span>See all scenarios</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {commonEmergencies.map((item) => (
              <Link
                key={item.id}
                href={`/emergencies/${item.slug}`}
                className="group p-3.5 sm:p-4 rounded-xl bg-white border border-stone-200/80 shadow-soft-sm hover:border-amber-300 hover:shadow-soft-md transition-all active:scale-[0.98] flex flex-col justify-between"
              >
                <div className="mb-2">
                  <div className="w-9 h-9 rounded-lg bg-stone-100 group-hover:bg-amber-100/70 text-charcoal-800 group-hover:text-amber-900 flex items-center justify-center transition-colors">
                    <IconRenderer name={item.iconName} className="w-4 h-4" />
                  </div>
                </div>
                <div className="font-semibold text-charcoal-900 text-xs sm:text-sm group-hover:text-amber-900 transition-colors leading-snug">
                  {item.title}
                </div>
              </Link>
            ))}
          </div>

          {/* I'm Not Sure What To Do Button */}
          <div className="pt-4 text-center">
            <Link
              href="/emergencies/discover"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-stone-100 hover:bg-stone-200/80 text-stone-700 text-xs font-semibold border border-stone-200 transition-all"
            >
              <span>I&apos;m not sure what to do</span>
              <ArrowRight className="w-3.5 h-3.5 text-stone-500" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
