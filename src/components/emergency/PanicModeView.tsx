'use client';

import React, { useState } from 'react';
import { EmergencyScenario } from '@/types/emergency';
import { useChecklistState } from '@/lib/storage';
import { ArrowLeft, ArrowRight, CheckCircle2, RotateCcw, ShieldCheck, Sparkles, X } from 'lucide-react';

interface PanicModeViewProps {
  scenario: EmergencyScenario;
  onExit: () => void;
}

export const PanicModeView: React.FC<PanicModeViewProps> = ({ scenario, onExit }) => {
  const { completedItems, toggleItem } = useChecklistState(scenario.slug);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  // Combine immediate actions into Panic sequence
  const actions = scenario.immediateActions;
  const currentAction = actions[currentStepIndex];
  const total = actions.length;

  const isCurrentChecked = currentAction ? !!completedItems[currentAction.id] : false;

  const encouragementMessages = [
    "Good. That's done.",
    "You're making progress.",
    "Stay calm. Next step below.",
    "Great work. Keep going.",
    "You're through the hardest part.",
  ];

  const currentEncouragement = encouragementMessages[currentStepIndex % encouragementMessages.length];

  const handleNext = () => {
    if (!isCurrentChecked && currentAction) {
      toggleItem(currentAction.id);
    }
    if (currentStepIndex < total - 1) {
      setCurrentStepIndex((prev) => prev + 1);
    } else {
      onExit();
    }
  };

  const handlePrev = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex((prev) => prev - 1);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-warm-50 flex flex-col justify-between p-4 sm:p-6 overflow-y-auto animate-in fade-in">
      {/* Panic Top Bar */}
      <div className="max-w-xl mx-auto w-full flex items-center justify-between py-2 border-b border-stone-200">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse" />
          <span className="text-xs font-bold text-charcoal-900 uppercase tracking-widest">
            PANIC MODE • {scenario.title}
          </span>
        </div>

        <button
          onClick={onExit}
          className="px-3 py-1.5 rounded-full bg-stone-200/80 hover:bg-stone-300 text-stone-800 text-xs font-semibold flex items-center gap-1.5 transition-colors"
        >
          <span>Exit Focus</span>
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Main Card Center */}
      <div className="max-w-xl mx-auto w-full my-auto py-8">
        <div className="text-center mb-8 space-y-2">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-charcoal-900 tracking-tight">
            Let&apos;s handle this one step at a time.
          </h1>
          <p className="text-sm font-medium text-amber-800 flex items-center justify-center gap-1.5">
            <Sparkles className="w-4 h-4 text-amber-600" />
            <span>{currentEncouragement}</span>
          </p>
        </div>

        {/* Action Card */}
        {currentAction ? (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-soft-lg text-left space-y-5">
            <div className="flex items-center justify-between text-xs font-bold text-stone-400 uppercase tracking-wider">
              <span>STEP {currentStepIndex + 1} OF {total}</span>
              <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-900">
                HIGH PRIORITY
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl font-bold text-charcoal-900 leading-snug">
              {currentAction.title}
            </h2>

            <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
              {currentAction.description}
            </p>

            {currentAction.whyItMatters && (
              <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-950 text-xs sm:text-sm font-medium">
                💡 <span className="font-bold">Why now:</span> {currentAction.whyItMatters}
              </div>
            )}

            {/* Emergency Kit Quick Focus */}
            {scenario.requiredInformation && scenario.requiredInformation.length > 0 && (
              <div className="p-3.5 rounded-xl bg-warm-100/70 border border-stone-200 text-xs space-y-1">
                <span className="font-extrabold text-charcoal-900 block uppercase tracking-wider text-[10px]">
                  📋 Kit Checklist — Have Ready:
                </span>
                <span className="text-stone-700 font-medium">
                  {scenario.requiredInformation.slice(0, 2).map((r) => r.item).join(' • ')}
                </span>
              </div>
            )}

            {/* Primary Action Button */}
            <div className="pt-4 space-y-3">
              <button
                onClick={handleNext}
                className="w-full py-4 sm:py-5 rounded-2xl bg-charcoal-900 hover:bg-charcoal-800 text-warm-50 font-bold text-base sm:text-lg shadow-soft-md flex items-center justify-center gap-3 transition-all active:scale-[0.98]"
              >
                {isCurrentChecked ? (
                  <>
                    <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                    <span>{currentStepIndex === total - 1 ? 'Completed • Exit Focus' : 'Completed • Next Step'}</span>
                  </>
                ) : (
                  <>
                    <span>{currentStepIndex === total - 1 ? 'Mark Complete & Exit Focus' : 'Mark Complete & Continue'}</span>
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>

              <div className="flex items-center justify-between text-xs text-stone-500 pt-2">
                <button
                  onClick={handlePrev}
                  disabled={currentStepIndex === 0}
                  className="flex items-center gap-1 hover:text-stone-800 disabled:opacity-30 disabled:pointer-events-none"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Previous Step</span>
                </button>

                <span>
                  {currentStepIndex + 1} / {total} Actions
                </span>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-8 text-center space-y-5 border border-stone-200 shadow-soft-md">
            <ShieldCheck className="w-12 h-12 text-emerald-600 mx-auto" />
            <h2 className="text-2xl font-extrabold text-charcoal-900">All Immediate Actions Done</h2>
            <p className="text-stone-600 text-sm">
              You have handled the immediate crisis steps. Stay calm.
            </p>

            {/* Minimal Aftermath Callout */}
            <div className="p-4 rounded-2xl bg-warm-50 border border-stone-200 text-left space-y-2">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-900 block">
                📌 Don&apos;t forget later:
              </span>
              <ul className="text-xs text-stone-700 space-y-1 list-disc list-inside font-medium">
                {(scenario.next24Hours && scenario.next24Hours.length > 0
                  ? scenario.next24Hours.slice(0, 3)
                  : scenario.immediateActions.slice(0, 3)
                ).map((act) => (
                  <li key={act.id}>{act.title}</li>
                ))}
              </ul>
            </div>

            <button
              onClick={onExit}
              className="w-full py-3.5 rounded-xl bg-charcoal-900 hover:bg-charcoal-800 text-white font-bold text-sm shadow-soft-sm transition-all"
            >
              View Full Recovery Plan
            </button>
          </div>
        )}
      </div>

      {/* Bottom Progress Bar */}
      <div className="max-w-xl mx-auto w-full pb-4">
        <div className="w-full bg-stone-200 h-2 rounded-full overflow-hidden">
          <div
            className="bg-amber-600 h-full transition-all duration-300"
            style={{ width: `${((currentStepIndex + 1) / total) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
};
