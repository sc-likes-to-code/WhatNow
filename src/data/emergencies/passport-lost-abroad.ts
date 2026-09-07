import { EmergencyScenario } from '@/types/emergency';

export const passportLostAbroadScenario: EmergencyScenario = {
  id: 'passport-lost-abroad',
  slug: 'passport-lost-abroad',
  title: 'I lost my passport while travelling in a foreign country',
  shortDescription: 'File a local police report, visit your national embassy or consulate, and obtain an Emergency Travel Document (ETD).',
  reassuringMessage: 'Losing a passport in a foreign country is overwhelming, but embassies process Emergency Travel Documents daily to ensure citizens return home safely.',
  category: 'travel',
  severity: 'critical',
  iconName: 'Plane',
  lastVerified: '2026-08-20',

  questions: [],

  immediateActions: [
    {
      id: 'file-local-foreign-police-report',
      title: 'File a police report with local city police immediately',
      description: 'Visit the nearest local police station in the foreign city. Request a formal Police Report copy in English or translated.',
      whyItMatters: 'Your embassy strictly requires a foreign police report copy before issuing an Emergency Travel Document.',
      priority: 1,
    },
    {
      id: 'locate-embassy-consulate',
      title: 'Locate your embassy/consulate & book emergency appointment',
      description: "Find your home country's embassy or nearest consulate address and emergency duty officer phone number.",
      whyItMatters: 'Embassies issue Emergency Travel Certificates (Laissez-Passer) valid for one-way flight home.',
      priority: 2,
    },
  ],

  warnings: [
    'Do not attempt to cross international borders without an official embassy Emergency Travel Document.',
    'Keep your foreign police report copy with your travel documents at all times.',
  ],

  next30Minutes: [
    {
      id: 'obtain-passport-photos-abroad',
      title: 'Obtain 2 passport-sized physical photos',
      description: 'Find a local photo studio or kiosk to print 2 physical passport photos matching embassy specifications.',
      priority: 1,
    },
  ],

  next24Hours: [
    {
      id: 'visit-embassy-etd',
      title: 'Visit embassy with police report, passport copy, & flight ticket',
      description: 'Submit your Emergency Travel Document application and pay consular fee.',
      priority: 1,
    },
    {
      id: 'notify-airline-etd',
      title: 'Inform airline customer counter at airport',
      description: 'Verify that your airline accepts the Emergency Travel Certificate for check-in.',
      priority: 2,
    },
  ],

  next7Days: [
    {
      id: 'apply-full-passport-home',
      title: 'Apply for regular passport re-issuance upon arrival home',
      description: 'Submit regular passport re-issuance application once safely back in your home country.',
      priority: 1,
    },
  ],

  requiredInformation: [
    { id: 'embassy-address', item: 'National Embassy / Consulate Address', reason: 'Physical location to receive emergency travel certificate.' },
  ],

  officialActions: [
    {
      id: 'embassy-directory',
      title: 'Global Consular & Embassy Locator Portal',
      description: 'Directory of national embassies and consulates worldwide.',
      destinationName: 'Embassy Locator',
      url: 'https://www.embassy-worldwide.com',
      verifiedDate: '2026-08-01',
      sourceName: 'Ministry of External Affairs / State Dept',
    },
  ],

  commonlyForgotten: [
    { id: 'transit-visa-etd', title: 'Check transit visa rules for layover countries on ETD', description: 'Some countries require a transit visa when travelling on an Emergency Travel Document.', priority: 1 },
  ],

  commonMistakes: [
    'Arriving at the airport without visiting the embassy first to obtain an ETD.',
  ],

  relatedEmergencies: [
    { slug: 'passport-lost', title: 'Passport lost', reason: 'General passport loss guidance.', severity: 'critical' },
    { slug: 'missed-flight', title: 'Missed flight', reason: 'If document processing caused flight delay.', severity: 'high' },
  ],

  sources: [
    { name: 'U.S. Embassy & Consulates - Lost or Stolen Passports Abroad', url: 'https://usembassy.gov' },
  ],
};
