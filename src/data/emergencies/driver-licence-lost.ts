import { EmergencyScenario } from '@/types/emergency';

export const driverLicenceLostScenario: EmergencyScenario = {
  id: 'driver-licence-lost',
  slug: 'driver-licence-lost',
  title: "I lost my driver's licence",
  shortDescription: 'File a lost property report, avoid illegal motor vehicle operation, and apply for a duplicate licence.',
  reassuringMessage: "Losing your driver's licence restricts driving legally, but duplicate applications can be completed online in most transport jurisdictions.",
  category: 'documents',
  severity: 'moderate',
  iconName: 'FileText',
  lastVerified: '2026-08-20',

  questions: [],

  immediateActions: [
    {
      id: 'file-police-loss',
      title: "File a police lost property report for your licence",
      description: "Log onto your state/local police portal to report your missing driver's licence and save the receipt.",
      whyItMatters: "Necessary to attach with your replacement application and protects against impersonation during traffic stops.",
      priority: 1,
    },
    {
      id: 'cease-driving',
      title: 'Do not operate motor vehicles without temporary permit/digital ID',
      description: 'Ensure you carry an approved digital licence (e.g. DigiLocker / DMV app) or temporary driving slip before driving.',
      whyItMatters: 'Driving without a valid physical or authorized digital licence carries traffic fines and insurance invalidation.',
      priority: 2,
    },
  ],

  warnings: [
    "Do not drive on public roads without an official temporary permit or verified digital licence.",
    "Do not buy fake physical licence cards from unauthorized online vendors.",
  ],

  next30Minutes: [
    {
      id: 'check-digital-id',
      title: 'Access digital driver licence via official app',
      description: 'Log into your government digital document app to pull up your valid driving licence records.',
      priority: 1,
    },
  ],

  next24Hours: [
    {
      id: 'apply-duplicate-licence',
      title: 'Apply for duplicate licence via transport portal (Parivahan / DMV)',
      description: 'Submit an online application for a Duplicate Driving Licence (DL) with your police loss report and ID proof.',
      priority: 1,
    },
  ],

  next7Days: [
    {
      id: 'track-dl-dispatch',
      title: 'Track smart card licence postal dispatch',
      description: 'Monitor the status of your replacement smart card dispatch to your registered home address.',
      priority: 1,
    },
  ],

  requiredInformation: [
    { id: 'dl-number', item: 'Driving Licence Number', reason: 'Needed to file replacement request on transport portal.', example: 'DL-1420110012345' },
  ],

  officialActions: [
    {
      id: 'parivahan-portal',
      title: 'Parivahan Sewa Transport Portal',
      description: 'Official portal to apply for duplicate driving licence and track DL status.',
      destinationName: 'Parivahan Official Portal',
      url: 'https://parivahan.gov.in',
      verifiedDate: '2026-08-01',
      sourceName: 'Ministry of Road Transport and Highways',
    },
  ],

  commonlyForgotten: [
    { id: 'rental-cars', title: 'Update car rental profiles', description: 'Update stored licence details with vehicle rental apps.', priority: 1 },
  ],

  commonMistakes: [
    'Driving without any proof of valid licence while awaiting duplicate dispatch.',
  ],

  relatedEmergencies: [
    { slug: 'wallet-lost', title: 'I lost my wallet', reason: 'If your licence was inside a lost wallet.', severity: 'high' },
  ],

  sources: [
    { name: 'Parivahan Driver Services Guidelines', url: 'https://parivahan.gov.in' },
  ],
};
