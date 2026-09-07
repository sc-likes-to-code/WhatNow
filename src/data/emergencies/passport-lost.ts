import { EmergencyScenario } from '@/types/emergency';

export const passportLostScenario: EmergencyScenario = {
  id: 'passport-lost',
  slug: 'passport-lost',
  title: 'I lost my passport',
  shortDescription: 'Report a missing passport, contact your embassy abroad, and obtain an Emergency Certificate (EC) or replacement passport.',
  reassuringMessage: "Losing a passport abroad is scary, but embassies handle this every single day. You will be able to return home safely with an Emergency Certificate.",
  category: 'travel',
  severity: 'critical',
  iconName: 'Plane',
  lastVerified: '2026-08-14',

  questions: [
    {
      id: 'location-passport',
      question: 'Where did you lose your passport?',
      choices: [
        { id: 'abroad', label: 'Abroad / Overseas', note: 'Contact local embassy/consulate immediately for Emergency Travel Document.' },
        { id: 'home-country', label: 'In my Home Country', note: 'Report lost passport police complaint & apply for re-issue online.' },
      ],
    },
  ],

  immediateActions: [
    {
      id: 'police-report-passport',
      title: 'File a police report in the local jurisdiction immediately',
      description: 'Visit the nearest police station to report the missing passport and obtain a certified Police Report / Loss Certificate.',
      whyItMatters: 'Embassies and airlines require an official police report before issuing emergency travel documents or allowing boarding.',
      priority: 1,
    },
    {
      id: 'contact-embassy',
      title: 'Contact your home country Embassy or Consulate',
      description: 'Locate your embassy/consulate contact details in your destination city to book an emergency appointment.',
      priority: 2,
    },
    {
      id: 'passport-photos',
      title: 'Get 4 passport-size physical photos taken',
      description: 'Obtain fresh physical passport photographs matching standard consular size specifications.',
      priority: 3,
    },
  ],

  warnings: [
    "Don't attempt to travel across international borders without an Emergency Certificate or temporary travel document.",
    "If you find your old passport after reporting it lost to police/embassy, DO NOT use it—it is flagged as invalid in Interpol databases.",
  ],

  next30Minutes: [
    {
      id: 'locate-digital-copies',
      title: 'Retrieve digital scan of lost passport & visas from email / cloud',
      description: 'Find digital copies of your passport bio page, visa stamps, national ID, or flight tickets on your phone or email.',
      priority: 1,
    },
  ],

  next24Hours: [
    {
      id: 'apply-emergency-certificate',
      title: 'Visit Embassy for Emergency Certificate (EC) or Temporary Passport',
      description: 'Present police report, photos, and identity proof at consulate to obtain one-way travel document to return home.',
      priority: 1,
    },
    {
      id: 'inform-airline-hotel',
      title: 'Inform airline & travel insurance of passport loss',
      description: 'Contact airline to update your travel document number in booking record to avoid missing flight.',
      priority: 2,
    },
  ],

  next7Days: [
    {
      id: 'reissue-regular-passport',
      title: 'Apply for regular re-issue passport upon returning home',
      description: 'Submit lost passport re-issue application online at official passport portal.',
      priority: 1,
    },
  ],

  requiredInformation: [
    { id: 'lost-passport-no', item: 'Lost Passport Number & Expiry Date', reason: 'Speeds up embassy verification in passport database.' },
    { id: 'police-loss-report', item: 'Official Police Loss Report Copy', reason: 'Mandatory documentation for emergency travel permit.' },
    { id: 'national-id', item: 'National Identity Proof (Driver License, Aadhaar, State ID)', reason: 'Establishes citizenship proof.' },
  ],

  officialActions: [
    {
      id: 'us-travel-state',
      title: 'US Department of State - Lost Passport Abroad',
      description: 'Official procedure for US citizens to report lost passport.',
      destinationName: 'US State Dept Portal',
      url: 'https://travel.state.gov/content/travel/en/passports/have-passport/lost-stolen.html',
      verifiedDate: '2026-08-01',
      region: 'USA',
      sourceName: 'US Department of State',
    },
    {
      id: 'in-passport-seva',
      title: 'Passport Seva Portal (India)',
      description: 'Official Indian passport portal to report loss and re-issue application.',
      destinationName: 'Passport Seva Official',
      url: 'https://www.passportindia.gov.in',
      verifiedDate: '2026-08-01',
      region: 'India',
      sourceName: 'Ministry of External Affairs',
    },
  ],

  commonlyForgotten: [
    {
      id: 'transit-visas',
      title: 'Check if lost passport contained active multi-entry visas',
      description: 'You must re-apply for valid visas for transit countries.',
      priority: 1,
    },
  ],

  commonMistakes: [
    'Trying to board a flight with a digital photo of a lost passport instead of an Emergency Certificate.',
    'Using a recovered passport after it has been reported lost to Interpol.',
  ],

  relatedEmergencies: [
    { slug: 'missed-flight', title: 'I missed my flight', reason: 'If delay at embassy caused missed flight.', severity: 'high' },
    { slug: 'document-lost', title: 'I lost an important document or ID', reason: 'If wallet with IDs was lost together.', severity: 'high' },
  ],

  sources: [
    { name: 'U.S. Department of State - Emergency Passport Services', url: 'https://travel.state.gov' },
  ],
};
