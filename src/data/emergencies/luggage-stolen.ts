import { EmergencyScenario } from '@/types/emergency';

export const luggageStolenScenario: EmergencyScenario = {
  id: 'luggage-stolen',
  slug: 'luggage-stolen',
  title: 'My luggage was stolen from a train, hotel, or vehicle',
  shortDescription: 'File a police theft report, notify transport/hotel security, audit stolen contents, and file travel insurance claims.',
  reassuringMessage: 'Luggage theft requires rapid police reporting and travel insurance notification. Follow these steps to document contents for full reimbursement.',
  category: 'travel',
  severity: 'high',
  iconName: 'Package',
  lastVerified: '2026-08-20',

  questions: [],

  immediateActions: [
    {
      id: 'report-theft-hotel-police',
      title: 'File a police theft report & request CCTV review',
      description: 'Report the theft to local police and request hotel/station security to review camera footage of luggage holding areas.',
      whyItMatters: 'Police FIR copy and security incident report numbers are mandatory for travel insurance reimbursement.',
      priority: 1,
    },
    {
      id: 'block-devices-in-luggage',
      title: 'Remote lock any laptops or tablets inside stolen luggage',
      description: 'Log into Find My / Find My Device from a phone to lock and erase electronics inside the stolen bag.',
      whyItMatters: 'Protects personal data and accounts if stolen luggage contained laptops or tablets.',
      priority: 2,
    },
  ],

  warnings: [
    'Never leave prescription medications or primary travel passports inside checked or unattended luggage.',
    'Do not accept informal cash offers from hotel staff without a formal written theft report.',
  ],

  next30Minutes: [
    {
      id: 'itemize-stolen-contents',
      title: 'Create an itemized inventory list of stolen belongings',
      description: 'Write down clothes, electronics, values, and original purchase dates for insurance submission.',
      priority: 1,
    },
  ],

  next24Hours: [
    {
      id: 'file-travel-insurance-luggage-theft',
      title: 'Submit travel insurance baggage theft claim',
      description: 'Upload your police FIR report, itemized list, and purchase receipts to your travel insurance portal.',
      priority: 1,
    },
  ],

  next7Days: [
    {
      id: 'track-insurance-settlement',
      title: 'Track insurance claims payout',
      description: 'Follow up with your insurance adjuster for baggage content settlement.',
      priority: 1,
    },
  ],

  requiredInformation: [
    { id: 'police-report-luggage', item: 'Police Property Theft FIR Copy', reason: 'Mandatory documentation for insurance claims.' },
  ],

  officialActions: [
    {
      id: 'travel-insurance-claim-portal',
      title: 'Travel Insurance Claim Guidelines',
      description: 'Official rules on filing baggage theft claims.',
      destinationName: 'Travel Insurance Portal',
      url: 'https://www.insuremytrip.com',
      verifiedDate: '2026-08-01',
      sourceName: 'Travel Insurance Association',
    },
  ],

  commonlyForgotten: [
    { id: 'essential-replacements', title: 'Keep receipts for essential emergency clothing & toiletries', description: 'Travel insurance policies reimburse emergency clothing purchases after theft.', priority: 1 },
  ],

  commonMistakes: [
    'Failing to obtain a signed police report before leaving the city where theft occurred.',
  ],

  relatedEmergencies: [
    { slug: 'lost-baggage', title: 'Lost baggage', reason: 'If luggage was lost by airline instead of stolen.', severity: 'high' },
    { slug: 'laptop-stolen', title: 'Laptop stolen', reason: 'If laptop was inside luggage.', severity: 'high' },
  ],

  sources: [
    { name: 'U.S. Dept of Transportation - Baggage Protection Rules', url: 'https://www.transportation.gov' },
  ],
};
