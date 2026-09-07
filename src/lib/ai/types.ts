import { SeverityLevel } from '@/types/emergency';

export interface DetectedEntity {
  type: 'device' | 'document' | 'card' | 'location' | 'travel_time';
  value: string;
}

export interface ClassificationResult {
  primarySlug: string;
  relatedSlugs: string[];
  confidence: number; // 0.0 to 1.0
  confidenceLevel: 'high' | 'moderate' | 'low';
  urgency: SeverityLevel;
  entities: DetectedEntity[];
  reasoning: string;
  classificationSource?: 'gemini' | 'deterministic_fallback';
  aiModel?: string;
  suggestedQuestion?: {
    id: string;
    question: string;
    choices: { id: string; label: string; targetSlug?: string }[];
  };
}

export interface ActionExplanation {
  actionId: string;
  title: string;
  contextualReason: string;
  officialSourceRef?: string;
  explanationSource?: 'gemini' | 'deterministic_fallback';
}
