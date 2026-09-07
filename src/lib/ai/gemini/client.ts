import { GoogleGenAI } from '@google/genai';
import { getAIConfig } from '../config';

let clientInstance: GoogleGenAI | null = null;

export function getGeminiClient(): GoogleGenAI | null {
  const config = getAIConfig();
  if (!config.isConfigured) {
    return null;
  }

  if (!clientInstance) {
    clientInstance = new GoogleGenAI({ apiKey: config.apiKey });
  }

  return clientInstance;
}
