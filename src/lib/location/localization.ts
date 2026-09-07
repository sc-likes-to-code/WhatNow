import { EmergencyScenario, ActionItem } from '@/types/emergency';
import { CountryCode, SUPPORTED_COUNTRIES } from '@/types/location';
import { verifiedSources, getSourcesForScenario } from '@/data/sources';
import { VerifiedSource } from '@/types/source';

export interface LocalizedPlanResult {
  scenario: EmergencyScenario;
  currentCountry: CountryCode;
  homeCountry: CountryCode;
  isTravelContext: boolean;
  countryName: string;
  emergencyNumber: string;
  cybercrimeHelpline?: string;
  relevantSources: VerifiedSource[];
  localizedImmediateActions: ActionItem[];
  travelNote?: string;
}

export function getLocalizedEmergencyPlan(
  scenario: EmergencyScenario,
  currentCountry: CountryCode = 'IN',
  homeCountry: CountryCode = 'IN'
): LocalizedPlanResult {
  const currentCountryObj = SUPPORTED_COUNTRIES.find((c) => c.code === currentCountry) || SUPPORTED_COUNTRIES[0];
  const homeCountryObj = SUPPORTED_COUNTRIES.find((c) => c.code === homeCountry) || SUPPORTED_COUNTRIES[0];
  const isTravelContext = currentCountry !== homeCountry && currentCountry !== 'GLOBAL';

  // 1. Get applicable verified sources matching current country or home country or GLOBAL
  const rawSources = getSourcesForScenario(scenario.slug, currentCountry);
  const relevantSources = rawSources.filter(
    (s) => s.country === currentCountry || s.country === homeCountry || s.country === 'GLOBAL'
  );

  // 2. Build travel-aware localized immediate actions
  let localizedImmediateActions = [...scenario.immediateActions];
  let travelNote: string | undefined = undefined;

  // Check if scenario requires consular assistance
  const isConsularScenario =
    scenario.slug.includes('passport') ||
    scenario.slug.includes('luggage') ||
    scenario.slug.includes('device-left-travel') ||
    scenario.slug.includes('national-id-lost');

  if (isTravelContext) {
    if (isConsularScenario) {
      travelNote = `Travel Context Active: You are currently in ${currentCountryObj.name} (${currentCountryObj.flag}) with issuing citizenship/documents from ${homeCountryObj.name} (${homeCountryObj.flag}). Guidelines include local police loss reporting in ${currentCountryObj.name} and consular assistance from the ${homeCountryObj.name} Embassy.`;

      const travelAction: ActionItem = {
        id: 'travel-consular-guidance',
        title: `File local police report in ${currentCountryObj.name} & contact ${homeCountryObj.name} Embassy`,
        description: `Visit local police in ${currentCountryObj.name} for an official loss report, then contact the ${homeCountryObj.name} Embassy/Consulate in ${currentCountryObj.name} for Emergency Travel Documents (ETD).`,
        whyItMatters: `Foreign border control requires local police loss proof, and your home embassy is the sole authority authorized to issue emergency transit certificates.`,
        priority: 1,
      };

      // Ensure travelAction is highest priority
      localizedImmediateActions = [travelAction, ...localizedImmediateActions];
    } else {
      travelNote = `Location Context Active: Displaying local emergency helplines (${currentCountryObj.emergencyNumber || '112'}) and authority procedures for ${currentCountryObj.name} (${currentCountryObj.flag}).`;
    }
  }

  return {
    scenario,
    currentCountry,
    homeCountry,
    isTravelContext,
    countryName: currentCountryObj.name,
    emergencyNumber: currentCountryObj.emergencyNumber || '112',
    cybercrimeHelpline: currentCountryObj.cybercrimeHelpline,
    relevantSources,
    localizedImmediateActions,
    travelNote,
  };
}
