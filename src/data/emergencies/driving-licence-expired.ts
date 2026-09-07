import { EmergencyScenario } from '@/types/emergency';

export const drivingLicenceExpiredScenario: EmergencyScenario = {
  id: 'driving-licence-expired',
  slug: 'driving-licence-expired',
  title: "My driver's license expired",
  shortDescription: 'Grace periods, online renewal procedures, temporary driving permits, and car rental rules.',
  reassuringMessage: 'Most states and countries offer a 30-day to 90-day post-expiration grace period for renewals without re-taking driving tests.',
  category: 'documents',
  severity: 'moderate',
  iconName: 'FileText',
  lastVerified: '2026-08-10',

  questions: [
    {
      id: 'currently-driving',
      question: 'Are you currently driving or planning to rent a car today?',
      choices: [
        { id: 'yes', label: 'Yes, driving or rental today', note: 'Car rental companies WILL refuse expired licenses without a official temporary extension slip.' },
        { id: 'no', label: 'No immediate driving needed', note: 'Renew online via your state transport / DMV portal.' },
      ],
    },
  ],

  immediateActions: [
    {
      id: 'check-grace-period',
      title: 'Check state/country license renewal grace period',
      description: 'Review your state DMV / Parivahan rules for post-expiry grace periods.',
      priority: 1,
    },
    {
      id: 'apply-online-renewal-dmv',
      title: 'Submit online license renewal application',
      description: 'Log into your state driver portal to pay renewal fee and download an instant PDF Temporary Driving Permit.',
      whyItMatters: 'Temporary printout serves as legal driving authorization until the physical plastic card arrives.',
      priority: 2,
    },
  ],

  warnings: [
    "Don't drive commercially or rent vehicles with an expired license without printing your official DMV temporary extension document.",
  ],

  next30Minutes: [
    {
      id: 'print-temporary-permit',
      title: 'Print digital temporary permit copy',
      description: 'Keep temporary paper permit alongside expired plastic card in vehicle.',
      priority: 1,
    },
  ],

  next24Hours: [
    {
      id: 'schedule-eye-test',
      title: 'Schedule vision test / medical fitness form (if required over age 40/50)',
      description: 'Certain jurisdictions require certified vision checks for license renewals.',
      priority: 1,
    },
  ],

  next7Days: [
    {
      id: 'track-plastic-card-delivery',
      title: 'Track postal delivery of new plastic driver license',
      description: 'Check postal tracking code provided in DMV submission receipt.',
      priority: 1,
    },
  ],

  requiredInformation: [
    { id: 'dl-number', item: 'Driver License Number & Expiry Date', reason: 'Used to access online portal profile.' },
  ],

  officialActions: [
    {
      id: 'usa-dmv-portal',
      title: 'USA State DMV Directory',
      description: 'Official directory of all 50 US State Driver Licensing Portals.',
      destinationName: 'USA.gov DMV Directory',
      url: 'https://www.usa.gov/state-motor-vehicle-services',
      verifiedDate: '2026-08-01',
      region: 'USA',
      sourceName: 'US Government',
    },
    {
      id: 'india-parivahan',
      title: 'Parivahan Sewa Portal (India)',
      description: 'Ministry of Road Transport online license renewal service.',
      destinationName: 'Parivahan Sewa',
      url: 'https://parivahan.gov.in',
      verifiedDate: '2026-08-01',
      region: 'India',
      sourceName: 'MoRTH',
    },
  ],

  commonlyForgotten: [
    {
      id: 'auto-insurance-notice',
      title: 'Verify auto insurance status remains active during renewal gap',
      description: 'Insurance claims require valid driver authorization.',
      priority: 1,
    },
  ],

  commonMistakes: [
    'Assuming car insurance will cover an accident if driven with a long-expired license.',
  ],

  relatedEmergencies: [
    { slug: 'document-lost', title: 'I lost an important document or ID', reason: 'If physical card was lost.', severity: 'high' },
    { slug: 'car-accident', title: 'I got into a car accident', reason: 'If accident occurs on road.', severity: 'critical' },
  ],

  sources: [
    { name: 'USA.gov Motor Vehicle Services', url: 'https://www.usa.gov' },
  ],
};
