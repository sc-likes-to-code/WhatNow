import { getGeminiClient } from './client';
import { getAIConfig } from '../config';
import { buildClassificationPrompt, buildExplanationPrompt } from './prompts';
import { validateClassificationResult } from './schemas';
import { matchIntentLocally } from '../nlp-matcher';
import { ClassificationResult, ActionExplanation } from '../types';
import { allEmergencies, getEmergencyBySlug, searchEmergencies } from '@/data/emergencies';

export class GeminiAIService {
  /**
   * Classifies user natural language description using Gemini API with Candidate Retrieval Filter.
   * If API key is unconfigured or request fails, falls back gracefully to local NLP matcher.
   */
  async classifySituation(userDescription: string): Promise<ClassificationResult> {
    const config = getAIConfig();
    const client = getGeminiClient();

    if (!config.isConfigured || !client) {
      return matchIntentLocally(userDescription);
    }

    try {
      // Candidate Retrieval Architecture:
      // When database scales, retrieve top plausible candidate scenarios via searchEmergencies before sending to Gemini.
      let pool = allEmergencies;
      if (allEmergencies.length > 60) {
        const searched = searchEmergencies(userDescription);
        pool = searched.length >= 5 ? searched.slice(0, 20) : allEmergencies;
      }

      const candidateScenarios = pool.map((e) => ({
        slug: e.slug,
        title: e.title,
        category: e.category,
      }));

      const prompt = buildClassificationPrompt(userDescription, candidateScenarios);

      const response = await client.models.generateContent({
        model: config.modelName,
        contents: prompt,
        config: {
          temperature: 0.1, // Low temperature for deterministic classification
          responseMimeType: 'application/json',
        },
      });

      const responseText = response.text || '';
      const parsedJson = JSON.parse(responseText);
      const validated = validateClassificationResult(parsedJson);

      if (validated) {
        return {
          ...validated,
          classificationSource: 'gemini',
          aiModel: config.modelName,
        };
      }
    } catch (error) {
      console.warn('Gemini API call failed or timed out. Falling back to local NLP classifier:', error);
    }

    // Deterministic fallback
    return matchIntentLocally(userDescription);
  }

  /**
   * Generates grounded action explanation using Gemini API.
   * Falls back to scenario metadata if unconfigured.
   */
  async explainAction(slug: string, actionId: string): Promise<ActionExplanation | null> {
    const scenario = getEmergencyBySlug(slug);
    if (!scenario) return null;

    const allActions = [
      ...scenario.immediateActions,
      ...scenario.next30Minutes,
      ...scenario.next24Hours,
      ...scenario.next7Days,
      ...scenario.commonlyForgotten,
    ];

    const action = allActions.find((a) => a.id === actionId);
    if (!action) return null;

    const config = getAIConfig();
    const client = getGeminiClient();

    if (config.isConfigured && client) {
      try {
        const prompt = buildExplanationPrompt(
          action.title,
          action.description,
          scenario.title,
          action.whyItMatters
        );

        const response = await client.models.generateContent({
          model: config.modelName,
          contents: prompt,
          config: {
            temperature: 0.2,
            responseMimeType: 'application/json',
          },
        });

        const parsed = JSON.parse(response.text || '{}');
        if (parsed && typeof parsed.contextualReason === 'string') {
          return {
            actionId: action.id,
            title: action.title,
            contextualReason: parsed.contextualReason,
            officialSourceRef: action.officialLink?.label || scenario.sources[0]?.name || 'Official Authority',
            explanationSource: 'gemini',
          };
        }
      } catch (e) {
        console.warn('Gemini explanation call failed. Using structured metadata fallback.', e);
      }
    }

    // Static metadata fallback
    return {
      actionId: action.id,
      title: action.title,
      contextualReason:
        action.whyItMatters ||
        `${action.description} Taking this action immediately protects your accounts and establishes proof for recovery.`,
      officialSourceRef: action.officialLink?.label || scenario.sources[0]?.name || 'Official Authority',
      explanationSource: 'deterministic_fallback',
    };
  }
}

export const geminiService = new GeminiAIService();
