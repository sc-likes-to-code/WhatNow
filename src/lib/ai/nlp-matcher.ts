import { allEmergencies, searchEmergencies } from '@/data/emergencies';
import { ClassificationResult, DetectedEntity } from './types';

const GENERIC_OR_CASUAL_QUERIES = new Set([
  'hi',
  'hello',
  'hey',
  'thanks',
  'thank you',
  'okay',
  'ok',
  'yes',
  'no',
  'fine',
  'good',
  'bad',
  'what',
  'why',
  'please',
  'help',
  'cool',
  'good morning',
  'good evening',
  'good afternoon',
  'yo',
  'sup',
  'bye',
]);

const EMOTIONAL_AMBIGUOUS_PHRASES = [
  "i'm screwed",
  "i am screwed",
  "this is terrible",
  "i don't know what to do",
  "something terrible happened",
  "i'm freaking out",
  "i am freaking out",
  "what do i do",
  "help me",
  "i need help",
  "what now",
];

const SPECIFIC_KEYWORDS = [
  'passport',
  'phone',
  'wallet',
  'card',
  'sim',
  'flight',
  'debit',
  'credit',
  'stolen',
  'lost',
  'hacked',
  'accident',
  'car',
  'scam',
  'phishing',
  'bank',
  'upi',
  'laptop',
  'identity',
];

export function matchIntentLocally(text: string): ClassificationResult {
  if (!text || text.trim() === '') {
    return {
      primarySlug: 'unknown',
      relatedSlugs: [],
      confidence: 0.0,
      confidenceLevel: 'low',
      urgency: 'normal',
      entities: [],
      reasoning: 'Empty input provided.',
      classificationSource: 'deterministic_fallback',
    };
  }

  const query = text.toLowerCase().trim();

  // 1. Check for casual/generic words
  if (GENERIC_OR_CASUAL_QUERIES.has(query)) {
    return {
      primarySlug: 'unknown',
      relatedSlugs: [],
      confidence: 0.0,
      confidenceLevel: 'low',
      urgency: 'normal',
      entities: [],
      reasoning: 'Casual or generic conversation detected.',
      classificationSource: 'deterministic_fallback',
    };
  }

  // 2. Check for purely emotional / ambiguous phrases without specific keywords
  const hasSpecificKeyword = SPECIFIC_KEYWORDS.some((kw) => query.includes(kw));
  const isEmotionalAmbiguous = EMOTIONAL_AMBIGUOUS_PHRASES.some((phrase) => query.includes(phrase));

  if (isEmotionalAmbiguous && !hasSpecificKeyword) {
    return {
      primarySlug: 'unknown',
      relatedSlugs: [],
      confidence: 0.0,
      confidenceLevel: 'low',
      urgency: 'normal',
      entities: [],
      reasoning: 'Emotional or ambiguous query without specific emergency domain keywords.',
      classificationSource: 'deterministic_fallback',
    };
  }

  const detectedEntities: DetectedEntity[] = [];

  // Entity Extraction heuristics
  if (query.includes('iphone') || query.includes('android') || query.includes('phone') || query.includes('mobile')) {
    detectedEntities.push({ type: 'device', value: 'phone' });
  }
  if (query.includes('laptop') || query.includes('macbook') || query.includes('computer')) {
    detectedEntities.push({ type: 'device', value: 'laptop' });
  }
  if (query.includes('card') || query.includes('debit') || query.includes('credit')) {
    detectedEntities.push({ type: 'card', value: 'payment_card' });
  }
  if (query.includes('passport')) {
    detectedEntities.push({ type: 'document', value: 'passport' });
  }
  if (query.includes('train') || query.includes('flight') || query.includes('abroad') || query.includes('airport')) {
    detectedEntities.push({ type: 'location', value: 'travel' });
  }

  // If query does not contain specific keywords and is less than 3 words, treat as unknown
  if (!hasSpecificKeyword && query.split(/\s+/).length < 3) {
    return {
      primarySlug: 'unknown',
      relatedSlugs: [],
      confidence: 0.0,
      confidenceLevel: 'low',
      urgency: 'normal',
      entities: detectedEntities,
      reasoning: 'Short input without specific emergency keywords.',
      classificationSource: 'deterministic_fallback',
    };
  }

  // SIM swap explicit check
  if (query.includes('sim') && (query.includes('swap') || query.includes('cloned') || query.includes('stopped working'))) {
    const simMatch = allEmergencies.find((m) => m.slug === 'sim-swap-compromised');
    if (simMatch) {
      return {
        primarySlug: 'sim-swap-compromised',
        relatedSlugs: [],
        confidence: 0.9,
        confidenceLevel: 'high',
        urgency: simMatch.severity,
        entities: detectedEntities,
        reasoning: `Matched SIM swap scenario cleanly.`,
        classificationSource: 'deterministic_fallback',
      };
    }
  }

  // Find matching scenarios using search scoring
  const matches = searchEmergencies(query);

  if (matches.length === 0) {
    return {
      primarySlug: 'unknown',
      relatedSlugs: [],
      confidence: 0.0,
      confidenceLevel: 'low',
      urgency: 'normal',
      entities: detectedEntities,
      reasoning: 'No emergency scenario matched your input.',
      classificationSource: 'deterministic_fallback',
    };
  }

  // Multi-Emergency detection
  const isMulti =
    (query.includes('backpack') || query.includes('wallet') || query.includes('bag')) &&
    matches.length > 1;

  const primary = matches[0];
  const relatedSlugs = matches.slice(1, 4).map((m) => m.slug);

  let confidence = 0.82;
  let confidenceLevel: 'high' | 'moderate' | 'low' = 'high';

  if (matches.length > 1 && !isMulti && primary.title.toLowerCase() !== query) {
    confidence = 0.65;
    confidenceLevel = 'moderate';
  } else if (matches.length > 3) {
    confidence = 0.50;
    confidenceLevel = 'moderate';
  }

  return {
    primarySlug: primary.slug,
    relatedSlugs: isMulti ? relatedSlugs : [],
    confidence,
    confidenceLevel,
    urgency: primary.severity,
    entities: detectedEntities,
    reasoning: `Deterministic local fallback matched "${primary.title}".`,
    classificationSource: 'deterministic_fallback',
  };
}
