'use client';

import React, { useState } from 'react';
import { HelpCircle, X, ShieldCheck, Sparkles } from 'lucide-react';
import { ActionExplanation } from '@/lib/ai/types';

interface ActionExplainerModalProps {
  slug: string;
  actionId: string;
  actionTitle: string;
}

export const ActionExplainerModal: React.FC<ActionExplainerModalProps> = ({
  slug,
  actionId,
  actionTitle,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [explanation, setExplanation] = useState<ActionExplanation | null>(null);

  const fetchExplanation = async () => {
    setIsOpen(true);
    if (explanation) return;

    setLoading(true);
    try {
      const res = await fetch('/api/ai/explain', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slug, actionId }),
      });

      if (res.ok) {
        const data = await res.json();
        setExplanation(data);
      }
    } catch (e) {
      console.warn('Failed to fetch action explanation', e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button
        onClick={fetchExplanation}
        className="inline-flex items-center gap-1 text-[11px] font-semibold text-stone-500 hover:text-amber-800 transition-colors py-0.5 px-1.5 rounded hover:bg-amber-50"
      >
        <HelpCircle className="w-3 h-3 text-stone-400" />
        <span>Why this step?</span>
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 bg-charcoal-950/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-white rounded-3xl p-6 max-w-lg w-full border border-stone-200 shadow-soft-lg space-y-4 relative">
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-full text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center">
                <Sparkles className="w-4 h-4" />
              </div>
              <h3 className="font-bold text-charcoal-900 text-base">Why do I need to do this?</h3>
            </div>

            <div className="p-3.5 rounded-xl bg-warm-50 border border-stone-200">
              <div className="font-bold text-charcoal-900 text-xs sm:text-sm">{actionTitle}</div>
            </div>

            {loading ? (
              <div className="py-6 text-center text-xs text-stone-500 font-medium">
                Generating verified explanation...
              </div>
            ) : explanation ? (
              <div className="space-y-3">
                <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                  {explanation.contextualReason}
                </p>

                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-emerald-800 pt-2 border-t border-stone-100">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Reference: {explanation.officialSourceRef}</span>
                </div>
              </div>
            ) : (
              <p className="text-xs text-stone-600">
                This step prevents unauthorized access and secures your credentials.
              </p>
            )}

            <button
              onClick={() => setIsOpen(false)}
              className="w-full py-2.5 rounded-xl bg-charcoal-900 text-white font-semibold text-xs mt-2"
            >
              Understood • Return to Plan
            </button>
          </div>
        </div>
      )}
    </>
  );
};
