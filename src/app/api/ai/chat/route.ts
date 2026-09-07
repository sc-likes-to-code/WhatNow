import { NextResponse } from 'next/server';
import { getGeminiClient } from '@/lib/ai/gemini/client';
import { getAIConfig } from '@/lib/ai/config';
import { matchIntentLocally } from '@/lib/ai/nlp-matcher';
import { getEmergencyBySlug } from '@/data/emergencies';
import { ChatMessage } from '@/types/chat';
import { UserLocationState } from '@/types/location';

export interface QuickOption {
  label: string;
  actionId: string;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const messages: ChatMessage[] = Array.isArray(body?.messages) ? body.messages : [];
    const locationContext: UserLocationState | undefined = body?.locationContext;

    if (messages.length === 0) {
      return NextResponse.json({ error: 'Messages array is required' }, { status: 400 });
    }

    const latestUserMessage = [...messages].reverse().find((m) => m.role === 'user');
    if (!latestUserMessage || !latestUserMessage.content.trim()) {
      return NextResponse.json({ error: 'Valid user message is required' }, { status: 400 });
    }

    const promptText = latestUserMessage.content.trim();
    const queryLower = promptText.toLowerCase();

    // 1. Scenario Matching
    const classification = matchIntentLocally(promptText);
    const matchedScenario = classification.primarySlug !== 'unknown'
      ? getEmergencyBySlug(classification.primarySlug)
      : null;

    // Determine Conversation State:
    // State A: Casual / General (hi, thanks, okay, etc.)
    // State B: Clear Emergency Situation
    // State C: Emotional / Venting Ambiguous
    const isCasual = classification.primarySlug === 'unknown' && (
      queryLower === 'hi' || queryLower === 'hello' || queryLower === 'hey' ||
      queryLower === 'thanks' || queryLower === 'thank you' || queryLower === 'okay' ||
      queryLower === 'ok' || queryLower === 'good morning' || queryLower === 'cool'
    );

    const isEmotionalVenting = classification.primarySlug === 'unknown' && !isCasual;

    // Grounding Context (ONLY compiled if a valid emergency scenario was matched!)
    let groundingContext = '';
    if (matchedScenario && !isCasual) {
      groundingContext += `MATCHED WHATNOW EMERGENCY PLAN:\n`;
      groundingContext += `Scenario: ${matchedScenario.title} (${matchedScenario.slug})\n`;
      groundingContext += `Overview: ${matchedScenario.shortDescription}\n`;
      groundingContext += `Severity: ${matchedScenario.severity.toUpperCase()}\n\n`;

      groundingContext += `IMMEDIATE AUTHORITATIVE ACTIONS:\n`;
      matchedScenario.immediateActions.slice(0, 4).forEach((act, idx) => {
        groundingContext += `${idx + 1}. ${act.title}: ${act.description}\n`;
      });

      if (matchedScenario.next30Minutes.length > 0) {
        groundingContext += `\nNEXT 30 MINUTES ACTIONS:\n`;
        matchedScenario.next30Minutes.slice(0, 3).forEach((act, idx) => {
          groundingContext += `${idx + 1}. ${act.title}: ${act.description}\n`;
        });
      }

      if (matchedScenario.sources && matchedScenario.sources.length > 0) {
        groundingContext += `\nVERIFIED AUTHORITATIVE SOURCES:\n`;
        matchedScenario.sources.forEach((src) => {
          groundingContext += `- ${src.name} (${src.url || 'Official Authority'})\n`;
        });
      }

      if (locationContext && locationContext.isTravelling) {
        groundingContext += `\nUSER LOCATION CONTEXT:\n`;
        groundingContext += `- Current Country: ${locationContext.currentCountry}\n`;
        groundingContext += `- Home Country: ${locationContext.homeCountry}\n`;
        groundingContext += `- Travelling Overseas: YES\n`;
      }
    }

    // Determine Token-Efficient Quick Options
    let quickOptions: QuickOption[] = [];

    if (isCasual) {
      quickOptions = [
        { label: 'Something happened', actionId: 'something_happened' },
        { label: 'What should I do?', actionId: 'what_should_i_do' },
        { label: 'I need some advice', actionId: 'i_need_advice' },
        { label: 'I just need to talk', actionId: 'just_need_to_talk' },
      ];
    } else if (isEmotionalVenting) {
      quickOptions = [
        { label: 'Help me figure this out', actionId: 'help_figure_out' },
        { label: 'What should I do first?', actionId: 'ask_next_action' },
        { label: 'I just want to vent', actionId: 'just_vent' },
      ];
    } else if (matchedScenario) {
      if (matchedScenario.slug.includes('passport')) {
        quickOptions = [
          { label: 'What should I do first?', actionId: 'ask_next_action' },
          { label: 'What documents do I need?', actionId: 'documents_needed' },
          { label: "I'm travelling soon", actionId: 'travelling_soon' },
          { label: 'Can I still travel?', actionId: 'can_i_travel' },
        ];
      } else if (matchedScenario.slug.includes('phone') || matchedScenario.slug.includes('sim')) {
        quickOptions = [
          { label: 'What should I secure first?', actionId: 'secure_first' },
          { label: "I'm worried about my bank", actionId: 'worried_about_bank' },
          { label: 'My SIM stopped working', actionId: 'sim_stopped_working' },
          { label: 'What else should I check?', actionId: 'what_else_check' },
        ];
      } else if (matchedScenario.slug.includes('card') || matchedScenario.slug.includes('bank')) {
        quickOptions = [
          { label: 'What should I do first?', actionId: 'ask_next_action' },
          { label: 'How do I protect my account?', actionId: 'protect_account' },
          { label: 'What happens next?', actionId: 'what_happens_next' },
        ];
      } else {
        quickOptions = [
          { label: 'What should I do first?', actionId: 'ask_next_action' },
          { label: 'Explain that simply', actionId: 'explain_simply' },
          { label: 'What if I can\'t do that?', actionId: 'what_if_cant' },
        ];
      }
    } else {
      quickOptions = [
        { label: 'What do I do next?', actionId: 'ask_next_action' },
        { label: 'Explain that simply', actionId: 'explain_simply' },
        { label: 'Tell me more', actionId: 'tell_me_more' },
      ];
    }

    // Bounded recent message window (last 6 messages)
    const recentMessages = messages.slice(-6).map((m) => ({
      role: m.role === 'user' ? 'user' : 'model',
      content: m.content,
    }));

    const config = getAIConfig();
    const client = getGeminiClient();

    if (config.isConfigured && client) {
      try {
        const systemInstruction = `You are WhatNow Assistant — a calm, warm, practical, reassuring friend who understands the WhatNow Emergency Engine.

YOUR MOTTO: "Tell me what happened. I'm here to help."

CASUAL & GENERAL GREETING RULE (VERY IMPORTANT):
- If the user says a generic greeting (e.g. "hi", "hello", "thanks", "okay"), reply with a short, natural 1-sentence response.
- Example: "Hey! What happened? I'm here to help." or "Anytime! Let me know if you need anything else."
- DO NOT inject emergency scenarios, SIM swap info, passport info, or banking details into generic greetings.

EMOTIONAL / VENTING RULE:
- If the user is stressed ("I'm screwed", "I'm freaking out"), acknowledge their feelings calmly first.
- Example: "That sounds really stressful. Let's break it down — you don't need to solve everything at once. Tell me what happened."
- Do NOT guess an emergency scenario unless the user specifies details.

FORMATTING & CONCISENESS RULES:
- Keep answers CONCISE (1 to 3 short paragraphs, OR 1 short paragraph + 2 to 4 concise bullet points starting with "- ").
- Do NOT use raw Markdown labels like "**MOST IMPORTANT INSIGHT:**" or nested markdown syntax.
- Write clean, formatted text with standard paragraphs and simple hyphen bullet points.
- Give the single most important action first. Ask at most ONE clarifying question when helpful.

AUTHORITATIVE DATA BOUNDARY:
- Base emergency advice strictly on the provided WhatNow Grounding Context.
- NEVER invent government URLs, helpline numbers, fees, statutory deadlines, or specific bank/carrier names (like Airtel, Jio) unless mentioned in user prompt or WhatNow dataset.

${groundingContext}`;

        const contents = [
          { role: 'user', parts: [{ text: systemInstruction }] },
          ...recentMessages.map((m) => ({
            role: m.role,
            parts: [{ text: m.content }],
          })),
        ];

        const response = await client.models.generateContent({
          model: config.modelName,
          contents,
          config: {
            temperature: 0.15,
          },
        });

        const replyText = (response.text || '').trim();
        if (replyText) {
          return NextResponse.json({
            content: replyText,
            source: 'gemini',
            quickOptions,
          });
        }
      } catch (geminiError) {
        console.warn('Gemini chat generation failed. Using deterministic fallback:', geminiError);
      }
    }

    // Fallback logic
    let fallbackText = '';
    if (isCasual) {
      fallbackText = "Hey! What happened? I'm here to help.";
    } else if (isEmotionalVenting) {
      fallbackText = "That sounds really stressful. Let's break it down — you don't need to solve everything at once. Tell me what happened.";
    } else if (matchedScenario) {
      const topAction = matchedScenario.immediateActions[0];
      fallbackText = `I understand this is a stressful situation. Let's focus on what matters most right now.\n\nFirst priority for ${matchedScenario.title.toLowerCase()}: ${topAction?.title || 'Take immediate action'}.\n${topAction?.description || ''}\n\nYou can view the full emergency guide for "${matchedScenario.title}" directly on WhatNow.`;
    } else {
      fallbackText = "I'm here to help you figure out what to do next. Could you tell me a bit more about what happened so I can direct you to the right emergency steps?";
    }

    return NextResponse.json({
      content: fallbackText,
      source: 'deterministic_fallback',
      quickOptions,
    });
  } catch (error) {
    console.error('Chat API route error:', error);
    return NextResponse.json(
      {
        content: "I'm having trouble connecting right now. You can still use the WhatNow emergency guides for immediate help.",
        source: 'deterministic_fallback',
        quickOptions: [
          { label: 'What should I do?', actionId: 'what_should_i_do' },
        ],
      },
      { status: 500 }
    );
  }
}
