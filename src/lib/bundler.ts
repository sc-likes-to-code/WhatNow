import { EmergencyScenario, ActionItem, OfficialAction, RequiredInfoItem, SeverityLevel } from '@/types/emergency';
import { getEmergencyBySlug } from '@/data/emergencies';

export interface MultiEmergencyBundle {
  id: string;
  title: string;
  shortDescription: string;
  involvedScenarios: EmergencyScenario[];
  highestSeverity: SeverityLevel;
  combinedImmediateActions: ActionItem[];
  combinedWarnings: string[];
  combinedNext30Minutes: ActionItem[];
  combinedNext24Hours: ActionItem[];
  combinedNext7Days: ActionItem[];
  combinedRequiredInfo: RequiredInfoItem[];
  combinedOfficialActions: OfficialAction[];
  combinedCommonMistakes: string[];
}

export function createEmergencyBundle(slugs: string[]): MultiEmergencyBundle {
  const scenarios: EmergencyScenario[] = [];

  slugs.forEach((slug) => {
    const s = getEmergencyBySlug(slug);
    if (s && !scenarios.some((existing) => existing.slug === s.slug)) {
      scenarios.push(s);
    }
  });

  if (scenarios.length === 0) {
    const defaultScenario = getEmergencyBySlug('phone-lost')!;
    scenarios.push(defaultScenario);
  }

  // Deduplicate helper for action items
  const deduplicateActions = (items: ActionItem[]): ActionItem[] => {
    const seenTitles = new Set<string>();
    const result: ActionItem[] = [];

    items.forEach((item) => {
      const key = item.title.toLowerCase().trim();
      if (!seenTitles.has(key)) {
        seenTitles.add(key);
        result.push(item);
      }
    });

    return result;
  };

  // Combine and deduplicate across all scenarios
  const rawImmediate = scenarios.flatMap((s) => s.immediateActions);
  const rawWarnings = Array.from(new Set(scenarios.flatMap((s) => s.warnings)));
  const rawNext30 = scenarios.flatMap((s) => s.next30Minutes);
  const rawNext24 = scenarios.flatMap((s) => s.next24Hours);
  const rawNext7 = scenarios.flatMap((s) => s.next7Days);

  const rawRequiredInfo = scenarios.flatMap((s) => s.requiredInformation);
  const deduplicatedRequiredInfo: RequiredInfoItem[] = [];
  const seenInfo = new Set<string>();
  rawRequiredInfo.forEach((i) => {
    if (!seenInfo.has(i.item)) {
      seenInfo.add(i.item);
      deduplicatedRequiredInfo.push(i);
    }
  });

  const rawOfficial = scenarios.flatMap((s) => s.officialActions);
  const deduplicatedOfficial: OfficialAction[] = [];
  const seenOfficial = new Set<string>();
  rawOfficial.forEach((o) => {
    if (!seenOfficial.has(o.url)) {
      seenOfficial.add(o.url);
      deduplicatedOfficial.push(o);
    }
  });

  const combinedMistakes = Array.from(new Set(scenarios.flatMap((s) => s.commonMistakes)));

  // Determine highest severity
  let highestSeverity: SeverityLevel = 'normal';
  const severityOrder: SeverityLevel[] = ['critical', 'high', 'moderate', 'normal'];
  for (const sev of severityOrder) {
    if (scenarios.some((s) => s.severity === sev)) {
      highestSeverity = sev;
      break;
    }
  }

  const titles = scenarios.map((s) => s.title).join(' + ');

  return {
    id: `bundle-${scenarios.map((s) => s.slug).join('-')}`,
    title: `Combined Emergency Plan: ${scenarios.length} Incidents Detected`,
    shortDescription: `Custom response plan combining ${titles}.`,
    involvedScenarios: scenarios,
    highestSeverity,
    combinedImmediateActions: deduplicateActions(rawImmediate),
    combinedWarnings: rawWarnings,
    combinedNext30Minutes: deduplicateActions(rawNext30),
    combinedNext24Hours: deduplicateActions(rawNext24),
    combinedNext7Days: deduplicateActions(rawNext7),
    combinedRequiredInfo: deduplicatedRequiredInfo,
    combinedOfficialActions: deduplicatedOfficial,
    combinedCommonMistakes: combinedMistakes,
  };
}
