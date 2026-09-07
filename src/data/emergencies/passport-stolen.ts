import { EmergencyScenario } from '@/types/emergency';

export const passportStolenScenario: EmergencyScenario = {
  id: 'passport-stolen',
  slug: 'passport-stolen',
  title: 'My passport was stolen',
  shortDescription: 'File an immediate police theft report, report to embassy or passport office, and secure emergency travel documents.',
  reassuringMessage: 'Having a passport stolen is stressful, but emergency travel certificates and replacement workflows are well-established. Follow these immediate containment steps.',
  category: 'documents',
  severity: 'critical',
  iconName: 'FileText',
  lastVerified: '2026-08-20',

  questions: [
    {
      id: 'stolen-location',
      question: 'Where was your passport stolen?',
      subtitle: 'Location determines whether you contact local police or a foreign embassy.',
      choices: [
        { id: 'abroad', label: 'Stolen while abroad (foreign country)', note: 'Contact local police first for FIR, then your national embassy/consulate.' },
        { id: 'home-country', label: 'Stolen in my home country', note: 'File a police report and apply for a replacement at your regional passport office.' },
      ],
    },
  ],

  immediateActions: [
    {
      id: 'file-police-fir',
      title: 'File an official police theft report (FIR)',
      description: 'Visit the nearest police station immediately to file a formal stolen property report. Obtain a signed police certificate / FIR copy.',
      whyItMatters: 'A formal police report is strictly mandatory to prevent identity misuse, apply for emergency travel documents, and claim insurance.',
      priority: 1,
    },
    {
      id: 'report-passport-office',
      title: 'Report stolen status to national passport authority',
      description: 'Log onto your government passport portal (e.g., US State Dept, Passport Seva India, UK Passport Office) and flag the passport as stolen.',
      whyItMatters: 'Invalidates the passport electronic chip globally in INTERPOL databases to prevent human trafficking or identity impersonation.',
      priority: 2,
    },
    {
      id: 'contact-embassy',
      title: 'Contact embassy/consulate (if travelling abroad)',
      description: 'Locate your embassy or nearest consulate to schedule an urgent appointment for an Emergency Travel Document (ETD).',
      whyItMatters: 'An Emergency Travel Document permits one-way transit back to your home country if your flight is imminent.',
      priority: 3,
    },
  ],

  warnings: [
    'Do not attempt to use a stolen passport if you locate it later; once reported, it is permanently blacklisted globally.',
    'Do not pay bribes or unofficial third parties claiming they can "expedite" passport replacement.',
    'Keep your police theft report safe; immigration officers will inspect it at border control.',
  ],

  next30Minutes: [
    {
      id: 'gather-doc-copies',
      title: 'Locate digital copies of your passport, visa, and ID',
      description: 'Search your email, cloud storage, or phone for scans of your stolen passport photo page and visa stamps.',
      priority: 1,
    },
  ],

  next24Hours: [
    {
      id: 'notify-airline',
      title: 'Notify your airline of stolen passport details',
      description: 'Inform airline customer service of your passport theft and provide your police report copy if flight departure is within 48 hours.',
      priority: 1,
    },
    {
      id: 'apply-reissue',
      title: 'Apply for official passport re-issuance',
      description: 'Submit an application for a duplicate/re-issued passport attached with your police FIR and identity proofs.',
      priority: 2,
    },
  ],

  next7Days: [
    {
      id: 'replace-visas',
      title: 'Re-apply for lost long-term visas',
      description: 'Contact relevant foreign embassies to transfer or re-issue valid long-term visas attached to the stolen passport.',
      priority: 1,
    },
  ],

  requiredInformation: [
    { id: 'passport-number', item: 'Stolen Passport Number', reason: 'Needed for police report and INTERPOL invalidation.', example: 'A1234567' },
    { id: 'police-fir', item: 'Police Complaint Copy / FIR Number', reason: 'Mandatory proof of theft for passport re-issuance.' },
  ],

  officialActions: [
    {
      id: 'passport-seva',
      title: 'Government Passport Portal',
      description: 'Official portal to report lost/stolen passports and book reissue appointments.',
      destinationName: 'Official Passport Portal',
      url: 'https://passportindia.gov.in',
      verifiedDate: '2026-08-01',
      sourceName: 'Consular & Passport Division',
    },
  ],

  commonlyForgotten: [
    {
      id: 'cancel-linked-travel-apps',
      title: 'Check linked frequent flyer and e-visa apps',
      description: 'Ensure scammers cannot use stored passport details in travel apps.',
      priority: 1,
    },
  ],

  commonMistakes: [
    'Failing to report the theft to police before visiting the passport office.',
    'Trying to travel on a domestic flight using a photocopy without police verification.',
  ],

  relatedEmergencies: [
    { slug: 'passport-lost-abroad', title: 'Passport lost abroad', reason: 'If theft occurred in a foreign country.', severity: 'critical' },
    { slug: 'wallet-stolen', title: 'My wallet was stolen', reason: 'If your wallet was stolen together with your passport.', severity: 'high' },
  ],

  sources: [
    { name: 'Official Consular Guidance - Stolen Passports', url: 'https://travel.state.gov' },
  ],
};
