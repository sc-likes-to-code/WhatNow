import { NextResponse } from 'next/server';
import { getAIConfig } from '@/lib/ai/config';
import { geminiService } from '@/lib/ai/gemini/service';

export async function GET() {
  const config = getAIConfig();
  const startTime = Date.now();

  let requestSucceeded = false;
  let sampleResult = null;
  let latencyMs = 0;

  if (config.isConfigured) {
    try {
      sampleResult = await geminiService.classifySituation('I lost my phone and wallet');
      requestSucceeded = true;
      latencyMs = Date.now() - startTime;
    } catch (e) {
      requestSucceeded = false;
      latencyMs = Date.now() - startTime;
    }
  }

  return NextResponse.json({
    geminiConfigured: config.isConfigured,
    modelUsed: config.modelName,
    requestSucceeded,
    latencyMs,
    sampleSource: sampleResult?.classificationSource || 'deterministic_fallback',
    timestamp: new Date().toISOString(),
  });
}
