export interface AIConfig {
  apiKey: string;
  modelName: string;
  isConfigured: boolean;
}

export function getAIConfig(): AIConfig {
  const apiKey = (process.env.GEMINI_API_KEY || '').trim();
  const modelName = (process.env.GEMINI_MODEL || 'gemini-3.1-flash-lite').trim();

  const isConfigured = apiKey.length > 0;

  return {
    apiKey,
    modelName,
    isConfigured,
  };
}
