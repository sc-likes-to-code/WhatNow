export type CountryCode = 'IN' | 'SG' | 'US' | 'UK' | 'CA' | 'AU' | 'GLOBAL';

export interface CountryInfo {
  code: CountryCode;
  name: string;
  flag: string;
  emergencyNumber?: string;
  cybercrimeHelpline?: string;
}

export interface UserLocationState {
  currentCountry: CountryCode;
  homeCountry: CountryCode;
  isTravelling: boolean;
  currentRegion?: string;
  currentCity?: string;
  isCustomized: boolean;
}

export const SUPPORTED_COUNTRIES: CountryInfo[] = [
  { code: 'IN', name: 'India', flag: '🇮🇳', emergencyNumber: '112', cybercrimeHelpline: '1930' },
  { code: 'SG', name: 'Singapore', flag: '🇸🇬', emergencyNumber: '999', cybercrimeHelpline: '1800-722-6688' },
  { code: 'US', name: 'United States', flag: '🇺🇸', emergencyNumber: '911', cybercrimeHelpline: 'ic3.gov' },
  { code: 'UK', name: 'United Kingdom', flag: '🇬🇧', emergencyNumber: '999' },
  { code: 'CA', name: 'Canada', flag: '🇨🇦', emergencyNumber: '911' },
  { code: 'AU', name: 'Australia', flag: '🇦🇺', emergencyNumber: '000' },
  { code: 'GLOBAL', name: 'Global / International', flag: '🌐' },
];
