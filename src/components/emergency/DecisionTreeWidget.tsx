'use client';

import React from 'react';
import { DecisionQuestion } from '@/types/emergency';
import { useDecisionAnswers } from '@/lib/storage';
import { HelpCircle, CheckCircle2, RotateCcw } from 'lucide-react';

interface DecisionTreeWidgetProps {
  slug: string;
  questions: DecisionQuestion[];
}

export const DecisionTreeWidget: React.FC<DecisionTreeWidgetProps> = ({ slug, questions }) => {
  const { answers, selectAnswer, resetAnswers } = useDecisionAnswers(slug);

  if (!questions || questions.length === 0) return null;

  const firstQuestion = questions[0];
  const selectedChoiceId = answers[firstQuestion.id];
  const selectedChoice = firstQuestion.choices.find((c) => c.id === selectedChoiceId);

  return (
    <div className="bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border border-amber-200 rounded-2xl p-5 mb-8">
      <div className="flex items-start justify-between gap-4 mb-3">
        <div className="flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-amber-700 shrink-0" />
          <h3 className="font-bold text-charcoal-900 text-sm sm:text-base">
            Diagnostic Quick Question
          </h3>
        </div>

        {selectedChoiceId && (
          <button
            onClick={resetAnswers}
            className="text-xs text-stone-500 hover:text-stone-700 flex items-center gap-1 font-medium"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        )}
      </div>

      <p className="text-sm font-semibold text-charcoal-900 mb-1">{firstQuestion.question}</p>
      {firstQuestion.subtitle && (
        <p className="text-xs text-stone-600 mb-4">{firstQuestion.subtitle}</p>
      )}

      {/* Choice Buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {firstQuestion.choices.map((choice) => {
          const isSelected = selectedChoiceId === choice.id;

          return (
            <button
              key={choice.id}
              onClick={() => selectAnswer(firstQuestion.id, choice.id)}
              className={`p-3.5 rounded-xl text-left border transition-all text-xs sm:text-sm font-medium flex items-start justify-between ${
                isSelected
                  ? 'bg-amber-900 text-amber-50 border-amber-900 shadow-soft-sm'
                  : 'bg-white text-stone-800 border-stone-200 hover:border-amber-400 hover:bg-amber-50/50'
              }`}
            >
              <span>{choice.label}</span>
              {isSelected && <CheckCircle2 className="w-4 h-4 text-amber-300 shrink-0 mt-0.5 ml-2" />}
            </button>
          );
        })}
      </div>

      {/* Conditional Recommendation Note */}
      {selectedChoice && selectedChoice.note && (
        <div className="mt-3.5 p-3 rounded-xl bg-amber-100/70 border border-amber-200 text-amber-950 text-xs font-medium animate-in fade-in">
          💡 <span className="font-bold">Tailored recommendation:</span> {selectedChoice.note}
        </div>
      )}
    </div>
  );
};
