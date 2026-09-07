import { NextResponse } from 'next/server';
import { geminiService } from '@/lib/ai/gemini/service';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { slug, actionId } = body;

    if (!slug || !actionId) {
      return NextResponse.json({ error: 'Slug and Action ID are required' }, { status: 400 });
    }

    const explanation = await geminiService.explainAction(slug, actionId);

    if (!explanation) {
      return NextResponse.json({ error: 'Failed to generate explanation for given action' }, { status: 404 });
    }

    return NextResponse.json(explanation);
  } catch (error) {
    console.error('Explanation route error:', error);
    return NextResponse.json(
      { error: 'Failed to process explanation request' },
      { status: 500 }
    );
  }
}
