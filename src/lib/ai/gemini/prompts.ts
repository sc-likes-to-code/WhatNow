export function buildClassificationPrompt(
  userDescription: string,
  candidateScenarios: { slug: string; title: string; category: string }[]
): string {
  const candidatesJson = JSON.stringify(candidateScenarios, null, 2);

  return `You are the intent classification engine for WhatNow?, a digital first-response platform.

USER DESCRIPTION OF INCIDENT:
"${userDescription}"

ALLOWED CANDIDATE SCENARIOS (You MUST choose primarySlug and relatedSlugs ONLY from this list):
${candidatesJson}

TASK & CONSTRAINTS:
1. Analyze the user's situation to identify the main emergency (primarySlug).
2. NON-EMERGENCY LOST ITEMS: For everyday non-emergency lost items (e.g. umbrella, water bottle, hat, book, jacket), set primarySlug to "unknown" and confidence to 0.0. Do NOT map non-emergency items to "device-left-travel" or "document-lost".
3. SIM SWAP / CLONING: For SIM copying or SIM swap incidents ("copied my SIM", "SIM swap"), set primarySlug to "sim-swap-compromised". Do NOT use "account-hacked" as primary unless confirmed unauthorized account login/takeover has already occurred.
4. MULTIPLE EMERGENCIES: ONLY include secondary slugs in relatedSlugs if MULTIPLE distinct problems are EXPLICITLY stated in the user's text (e.g. car accident AND stolen phone).
   - Do NOT assume 'bank-account-compromised' unless unauthorized account access or money transfers occurred.
   - Do NOT assume 'account-hacked' when credentials were entered on a phishing page (use 'phishing-link-clicked').
   - Do NOT assume 'wallet-stolen' when only a debit card was stolen (use 'card-stolen').
   - Do NOT assume 'unauthorized-transaction' when a card is simply misplaced (use 'card-lost').
5. Determine confidence (0.0 to 1.0) and confidenceLevel ("high" | "moderate" | "low").
6. Assign urgency ("critical" | "high" | "moderate" | "normal").
7. Provide a brief 1-sentence reasoning explaining why these scenarios were matched.
8. If the situation does not match ANY emergency scenario in the list, set primarySlug to "unknown" and confidence to 0.0.
9. Return your response ONLY as valid JSON in this exact structure:

{
  "primarySlug": "slug-from-allowed-list",
  "relatedSlugs": ["optional-slug-from-allowed-list"],
  "confidence": 0.95,
  "confidenceLevel": "high",
  "urgency": "critical",
  "reasoning": "Brief factual explanation."
}

DO NOT include markdown formatting or extra text outside JSON.`;
}

export function buildExplanationPrompt(
  actionTitle: string,
  actionDescription: string,
  scenarioTitle: string,
  whyItMatters?: string
): string {
  return `You are the action explainer for WhatNow?, a digital emergency first-response engine.

SCENARIO: "${scenarioTitle}"
ACTION STEP: "${actionTitle}"
ACTION DETAILS: "${actionDescription}"
${whyItMatters ? `WHY IT MATTERS: "${whyItMatters}"` : ''}

TASK:
Provide a concise (2-3 sentences), reassuring explanation of WHY taking this exact action immediately is critical to protect the user's security, privacy, or finances.

DO NOT invent emergency phone numbers, website links, or government legal procedures.

Return JSON in this format:
{
  "contextualReason": "2-3 sentence clear explanation."
}`;
}
