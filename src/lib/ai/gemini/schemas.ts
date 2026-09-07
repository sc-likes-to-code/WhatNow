import { ClassificationResult } from '../types';
import { allEmergencies } from '@/data/emergencies';

export function validateClassificationResult(rawJson: any): ClassificationResult | null {
  if (!rawJson || typeof rawJson !== 'object') return null;

  const validSlugs = new Set(allEmergencies.map((e) => e.slug));

  let primarySlug = typeof rawJson.primarySlug === 'string' ? rawJson.primarySlug.trim() : '';
  if (!validSlugs.has(primarySlug)) {
    // Attempt fallback or cleansing
    const candidate = allEmergencies.find((e) => e.slug.includes(primarySlug) || primarySlug.includes(e.slug));
    if (candidate) {
      primarySlug = candidate.slug;
    } else {
      return null; // Invalid slug from model
    }
  }

  const rawRelated = Array.isArray(rawJson.relatedSlugs) ? rawJson.relatedSlugs : [];
  const relatedSlugs = rawRelated
    .filter((s: any) => typeof s === 'string' && validSlugs.has(s) && s !== primarySlug);

  const confidence = typeof rawJson.confidence === 'number' ? Math.min(Math.max(rawJson.confidence, 0), 1) : 0.85;
  const confidenceLevel =
    rawJson.confidenceLevel === 'high' || rawJson.confidenceLevel === 'moderate' || rawJson.confidenceLevel === 'low'
      ? rawJson.confidenceLevel
      : confidence > 0.8 ? 'high' : confidence > 0.5 ? 'moderate' : 'low';

  const urgency =
    rawJson.urgency === 'critical' || rawJson.urgency === 'high' || rawJson.urgency === 'moderate' || rawJson.urgency === 'normal'
      ? rawJson.urgency
      : 'high';

  const reasoning = typeof rawJson.reasoning === 'string' ? rawJson.reasoning : 'Matched based on incident details.';

  return {
    primarySlug,
    relatedSlugs,
    confidence,
    confidenceLevel,
    urgency,
    entities: [],
    reasoning,
  };
}
