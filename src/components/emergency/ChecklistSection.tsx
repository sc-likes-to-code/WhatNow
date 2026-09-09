'use client';

import React, { useState } from 'react';
import { ActionItem } from '@/types/emergency';
import { useChecklistState } from '@/lib/storage';
import { ActionExplainerModal } from '@/components/emergency/ActionExplainerModal';
import { CheckCircle, ChevronDown, ChevronUp, ExternalLink, Sparkles, AlertTriangle } from 'lucide-react';

interface ChecklistSectionProps {
  slug: string;
  title: string;
  items: ActionItem[];
  iconEmoji?: string;
  completedItems?: Record<string, boolean>;
  toggleItem?: (id: string) => void;
}

export const ChecklistSection: React.FC<ChecklistSectionProps> = ({
  slug,
  title,
  items,
  iconEmoji = '⚡',
  completedItems: completedItemsProp,
  toggleItem: toggleItemProp,
}) => {
  const internalState = useChecklistState(slug);
  const completedItems = completedItemsProp ?? internalState.completedItems;
  const toggleItem = toggleItemProp ?? internalState.toggleItem;
  const [expandedId, setExpandedId] = useState<string | null>(null);

  if (!items || items.length === 0) return null;

  const total = items.length;
  const completedCount = items.filter((item) => completedItems[item.id]).length;
  const isAllComplete = total > 0 && completedCount === total;
  const progressPercent = Math.round((completedCount / total) * 100);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section className="bg-white rounded-2xl p-5 sm:p-7 border border-stone-200 shadow-soft-sm mb-8">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-stone-100">
        <div className="flex items-center gap-2.5">
          <span className="text-xl sm:text-2xl">{iconEmoji}</span>
          <h2 className="text-xl sm:text-2xl font-extrabold text-charcoal-900 tracking-tight">
            {title}
          </h2>
        </div>

        {/* Progress Badge */}
        <div className="flex items-center gap-3 bg-warm-100 px-3.5 py-1.5 rounded-full self-start sm:self-auto">
          <div className="w-24 bg-stone-200 h-2 rounded-full overflow-hidden">
            <div
              className="bg-emerald-500 h-full transition-all duration-300 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <span className="text-xs font-semibold text-stone-700">
            {completedCount} / {total} done
          </span>
        </div>
      </div>

      {/* Completion Banner (Psychological Transition) */}
      {isAllComplete && (
        <div className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-950 flex items-start gap-3 animate-in fade-in slide-in-from-top-2">
          <Sparkles className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
          <div>
            <h3 className="font-bold text-base text-emerald-900">
              You&apos;re through the urgent part.
            </h3>
            <p className="text-xs sm:text-sm text-emerald-800 mt-1">
              You&apos;ve completed the most important immediate steps. Take a breath and review the timeline below for follow-up actions.
            </p>
          </div>
        </div>
      )}

      {/* Checklist Items */}
      <div className="space-y-3">
        {items.map((item, idx) => {
          const isChecked = !!completedItems[item.id];
          const isExpanded = expandedId === item.id;

          return (
            <div
              key={item.id}
              className={`rounded-xl border transition-all ${
                isChecked
                  ? 'bg-stone-50/70 border-stone-200 text-stone-500'
                  : 'bg-white border-stone-200 hover:border-amber-300 text-charcoal-900 shadow-soft-sm'
              }`}
            >
              <div className="p-4 flex items-start justify-between gap-3">
                {/* Interactive Checkbox */}
                <button
                  onClick={() => toggleItem(item.id)}
                  className="mt-0.5 focus:outline-none group shrink-0"
                  aria-label={`Mark ${item.title} as completed`}
                >
                  <div
                    className={`w-6 h-6 rounded-lg border flex items-center justify-center transition-all ${
                      isChecked
                        ? 'bg-emerald-600 border-emerald-600 text-white'
                        : 'border-stone-300 group-hover:border-amber-600 bg-white'
                    }`}
                  >
                    {isChecked && <CheckCircle className="w-4 h-4 text-white" />}
                  </div>
                </button>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-stone-400">#{idx + 1}</span>
                      <h3
                        onClick={() => toggleItem(item.id)}
                        className={`font-bold text-sm sm:text-base cursor-pointer hover:text-amber-800 transition-colors ${
                          isChecked ? 'line-through text-stone-400' : 'text-charcoal-900'
                        }`}
                      >
                        {item.title}
                      </h3>
                    </div>
                    {!isChecked && (
                      <ActionExplainerModal slug={slug} actionId={item.id} actionTitle={item.title} />
                    )}
                  </div>

                  <p className={`text-xs sm:text-sm mt-1 leading-relaxed ${isChecked ? 'text-stone-400' : 'text-stone-600'}`}>
                    {item.description}
                  </p>

                  {/* Why It Matters Callout */}
                  {item.whyItMatters && !isChecked && (
                    <div className="mt-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-50 border border-amber-200/80 text-amber-900 text-xs font-medium">
                      <AlertTriangle className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                      <span>{item.whyItMatters}</span>
                    </div>
                  )}

                  {/* Official Resource Link(s) */}
                  {item.officialLinks && item.officialLinks.length > 0 ? (
                    <div className="mt-2.5 flex flex-wrap items-center gap-3">
                      {item.officialLinks.map((link, idx) => (
                        <a
                          key={idx}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100/90 border border-amber-200/80 text-xs font-bold text-amber-900 shadow-soft-xs hover:shadow-soft-sm transition-all"
                        >
                          <span>{link.label}</span>
                          <ExternalLink className="w-3.5 h-3.5 text-amber-700" />
                        </a>
                      ))}
                    </div>
                  ) : item.officialLink ? (
                    <div className="mt-2.5">
                      <a
                        href={item.officialLink.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100/90 border border-amber-200/80 text-xs font-bold text-amber-900 shadow-soft-xs hover:shadow-soft-sm transition-all"
                      >
                        <span>{item.officialLink.label}</span>
                        <ExternalLink className="w-3.5 h-3.5 text-amber-700" />
                      </a>
                    </div>
                  ) : null}
                </div>

                {/* Expand Toggle */}
                {item.expandableDetails && item.expandableDetails.length > 0 && (
                  <button
                    onClick={() => toggleExpand(item.id)}
                    className="p-1 rounded-lg text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-colors"
                  >
                    {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                  </button>
                )}
              </div>

              {/* Expandable Details */}
              {isExpanded && item.expandableDetails && (
                <div className="px-4 pb-4 pt-1 border-t border-stone-100 bg-warm-50/50 rounded-b-xl text-xs text-stone-700 space-y-1.5 animate-in fade-in">
                  <span className="font-semibold text-stone-900 block">Step-by-step guidance:</span>
                  <ul className="list-disc list-inside space-y-1 pl-1">
                    {item.expandableDetails.map((detail, dIdx) => (
                      <li key={dIdx}>{detail}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
