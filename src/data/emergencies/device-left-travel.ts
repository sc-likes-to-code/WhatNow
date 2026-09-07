import { EmergencyScenario } from '@/types/emergency';

export const deviceLeftTravelScenario: EmergencyScenario = {
  id: 'device-left-travel',
  slug: 'device-left-travel',
  title: 'I left a device behind on a plane, train, or hotel',
  shortDescription: 'File a lost & found report with transit/hotel, trigger remote tracking, and protect stored accounts.',
  reassuringMessage: 'Airlines, railways, and hotels maintain structured Lost & Found property tracking. Prompt notification increases recovery rates significantly.',
  category: 'personal',
  severity: 'high',
  iconName: 'Laptop',
  lastVerified: '2026-08-20',

  questions: [
    {
      id: 'left-where',
      question: 'Where did you leave your device?',
      subtitle: 'Determines the exact operational Lost & Found contact portal.',
      choices: [
        { id: 'airplane', label: 'On an Airplane / Airport', note: 'Contact airline ground handling & airport Lost & Found office.' },
        { id: 'train-bus', label: 'On a Train / Bus', note: 'Contact railway lost property / transit terminal supervisor.' },
        { id: 'hotel', label: 'In a Hotel Room', note: 'Contact hotel executive housekeeper & duty manager immediately.' },
      ],
    },
  ],

  immediateActions: [
    {
      id: 'contact-transit-lost-found',
      title: 'Contact airline/transit/hotel Lost & Found immediately',
      description: 'Provide flight/train number, seat number, or room number along with exact device serial number and description.',
      whyItMatters: 'Cabin crew and housekeeping audit items immediately after passenger departure before cleaners reset the space.',
      priority: 1,
    },
    {
      id: 'trigger-find-my-track',
      title: 'Enable Lost Mode via Apple iCloud / Google Find My',
      description: 'Log into cloud tracking from another phone or browser to put the device into Lost Mode with your contact phone number.',
      whyItMatters: 'Displays a phone number on screen so honest airport or hotel staff can call you directly.',
      officialLinks: [
        { label: 'Apple Find My (iPhone)', url: 'https://www.icloud.com/find', isOfficialSource: true },
        { label: 'Google Find My Device (Android)', url: 'https://www.google.com/android/find', isOfficialSource: true },
      ],
      priority: 2,
    },
  ],

  warnings: [
    'Do not delay reporting; airport cleaners move unclaimed items to central customs hold after 24 hours.',
    'Beware of fake third-party "airline lost item retrieval" websites charging unauthorized filing fees.',
  ],

  next30Minutes: [
    {
      id: 'file-official-lost-form',
      title: 'Submit official online Lost Property Form',
      description: 'Fill out the official airline / airport lost item form (e.g., Chargerback / Lost & Found portal).',
      priority: 1,
    },
  ],

  next24Hours: [
    {
      id: 'secure-cloud-sessions-travel',
      title: 'Sign out of active sessions if device remains unrecovered',
      description: 'Log into Google/Apple settings and end active login sessions on the unrecovered device.',
      priority: 1,
    },
  ],

  next7Days: [
    {
      id: 'file-travel-insurance-lost',
      title: 'Submit travel insurance baggage/property claim',
      description: 'Provide lost property claim reference number to your travel insurer for reimbursement.',
      priority: 1,
    },
  ],

  requiredInformation: [
    { id: 'seat-details', item: 'Flight / Train Number & Seat Number', reason: 'Enables staff to search the exact seat pocket or overhead bin.', example: 'Flight AI-101, Seat 14B' },
  ],

  officialActions: [
    {
      id: 'airport-lost-found',
      title: 'Global Airport & Airline Lost Property Portal',
      description: 'Centralized lost & found reporting system for major airlines.',
      destinationName: 'Airline Lost Property Portal',
      url: 'https://www.chargerback.com',
      verifiedDate: '2026-08-01',
      sourceName: 'Airline Ground Handling Association',
    },
  ],

  commonlyForgotten: [
    { id: 'serial-number-check', title: 'Check purchase invoice for device Serial / IMEI', description: 'Needed by lost property desks to verify your legal ownership.', priority: 1 },
  ],

  commonMistakes: [
    'Leaving the airport without filing a physical Lost & Found report at the arrival terminal desk.',
  ],

  relatedEmergencies: [
    { slug: 'laptop-stolen', title: 'My laptop was stolen', reason: 'If device was taken intentionally.', severity: 'high' },
    { slug: 'phone-lost', title: 'I lost my phone', reason: 'If the device was a mobile phone.', severity: 'critical' },
  ],

  sources: [
    { name: 'IATA Guidelines on Cabin Lost Property', url: 'https://www.iata.org' },
  ],
};
