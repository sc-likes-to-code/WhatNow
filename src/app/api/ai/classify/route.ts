import { NextResponse } from 'next/server';
import { geminiService } from '@/lib/ai/gemini/service';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const description = body?.description || '';

    if (!description.trim()) {
      return NextResponse.json({ error: 'Description is required' }, { status: 400 });
    }

    // Classify situation using Gemini AI service (with automatic local NLP fallback)
    const result = await geminiService.classifySituation(description);

    return NextResponse.json(result);
  } catch (error) {
    console.error('Classification route error:', error);
    return NextResponse.json(
      { error: 'Failed to process classification request' },
      { status: 500 }
    );
  }
}
