import { ClassificationResult } from './types';
import { matchIntentLocally } from './nlp-matcher';

export async function classifyUserDescription(text: string): Promise<ClassificationResult> {
  if (!text || text.trim() === '') {
    return matchIntentLocally('');
  }

  try {
    const res = await fetch('/api/ai/classify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ description: text }),
    });

    if (res.ok) {
      const data = await res.json();
      if (data && data.primarySlug) {
        return data as ClassificationResult;
      }
    }
  } catch (e) {
    console.warn('AI Server Route unavailable. Using high-performance local NLP fallback.', e);
  }

  // Guaranteed fallback
  return matchIntentLocally(text);
}
