import { useState, useEffect } from 'react';

const STORAGE_KEY_PREFIX = 'whatnow_checklist_';
const DECISION_ANSWERS_KEY_PREFIX = 'whatnow_decision_';

export function useChecklistState(slug: string) {
  const [completedItems, setCompletedItems] = useState<Record<string, boolean>>({});
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(`${STORAGE_KEY_PREFIX}${slug}`);
      if (saved) {
        setCompletedItems(JSON.parse(saved));
      }
    } catch (e) {
      console.warn('Failed to load checklist state from localStorage', e);
    } finally {
      setIsLoaded(true);
    }
  }, [slug]);

  const toggleItem = (id: string) => {
    try {
      const saved = localStorage.getItem(`${STORAGE_KEY_PREFIX}${slug}`);
      const current: Record<string, boolean> = saved ? JSON.parse(saved) : completedItems;
      const updated = { ...current, [id]: !current[id] };
      localStorage.setItem(`${STORAGE_KEY_PREFIX}${slug}`, JSON.stringify(updated));
      setCompletedItems(updated);
    } catch (e) {
      console.warn('Failed to save checklist state to localStorage', e);
      setCompletedItems((prev) => ({ ...prev, [id]: !prev[id] }));
    }
  };

  const resetChecklist = () => {
    setCompletedItems({});
    try {
      localStorage.removeItem(`${STORAGE_KEY_PREFIX}${slug}`);
    } catch (e) {
      console.warn('Failed to reset checklist state', e);
    }
  };

  return { completedItems, toggleItem, resetChecklist, isLoaded };
}

export function usePanicModeState() {
  const [isPanicMode, setIsPanicMode] = useState(false);

  const togglePanicMode = () => {
    setIsPanicMode((prev) => !prev);
  };

  return { isPanicMode, togglePanicMode, setIsPanicMode };
}

export function useDecisionAnswers(slug: string) {
  const [answers, setAnswers] = useState<Record<string, string>>({});

  useEffect(() => {
    try {
      const saved = localStorage.getItem(`${DECISION_ANSWERS_KEY_PREFIX}${slug}`);
      if (saved) {
        setAnswers(JSON.parse(saved));
      }
    } catch (e) {
      console.warn('Failed to load decision answers', e);
    }
  }, [slug]);

  const selectAnswer = (questionId: string, choiceId: string) => {
    setAnswers((prev) => {
      const updated = { ...prev, [questionId]: choiceId };
      try {
        localStorage.setItem(`${DECISION_ANSWERS_KEY_PREFIX}${slug}`, JSON.stringify(updated));
      } catch (e) {
        console.warn('Failed to save decision answer', e);
      }
      return updated;
    });
  };

  const resetAnswers = () => {
    setAnswers({});
    try {
      localStorage.removeItem(`${DECISION_ANSWERS_KEY_PREFIX}${slug}`);
    } catch (e) {
      console.warn('Failed to reset decision answers', e);
    }
  };

  return { answers, selectAnswer, resetAnswers };
}
