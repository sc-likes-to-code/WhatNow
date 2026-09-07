import { EmergencyScenario } from '@/types/emergency';

export const vehicleStolenScenario: EmergencyScenario = {
  id: 'vehicle-stolen',
  slug: 'vehicle-stolen',
  title: 'My car or motorcycle was stolen',
  shortDescription: 'File immediate police stolen vehicle report, trigger GPS tracker broadcast, and notify auto insurance company.',
  reassuringMessage: 'Vehicle theft requires immediate police broadcast. GPS tracking units and stolen vehicle registries assist law enforcement in recovery.',
  category: 'vehicle',
  severity: 'critical',
  iconName: 'Car',
  lastVerified: '2026-08-20',

  questions: [],

  immediateActions: [
    {
      id: 'file-police-stolen-car',
      title: 'Call police immediately to report stolen vehicle',
      description: 'Call police dispatch with vehicle license plate, VIN number, exact parking location, and time last seen.',
      whyItMatters: 'Enables police automatic license plate readers (ALPR) to track stolen vehicle across highway checkposts.',
      priority: 1,
    },
    {
      id: 'trigger-gps-vehicle-tracker',
      title: 'Activate GPS vehicle tracker / connected car app',
      description: 'Log into OnStar, blueLink, or aftermarket GPS tracker app to view live location and request remote engine immobilization.',
      whyItMatters: 'Remote telematics allow law enforcement to track vehicle location in real time.',
      priority: 2,
    },
  ],

  warnings: [
    'Do not attempt to confront car thieves yourself at the GPS location.',
    'Confirm vehicle was not towed for illegal parking before filing stolen report.',
  ],

  next30Minutes: [
    {
      id: 'check-parking-towed-status',
      title: 'Verify municipal towing registry',
      description: 'Call city traffic police hotline to confirm vehicle was not impounded for parking violations.',
      priority: 1,
    },
  ],

  next24Hours: [
    {
      id: 'file-auto-insurance-theft-claim',
      title: 'File comprehensive auto insurance theft claim',
      description: 'Submit police FIR copy, vehicle registration (RC), and spare keys to your auto insurer.',
      priority: 1,
    },
  ],

  next7Days: [
    {
      id: 'obtain-non-traceable-certificate',
      title: 'Obtain Police Non-Traceable Certificate (if unrecovered)',
      description: 'If vehicle remains unrecovered after 30 days, police issue a final theft certificate for insurance payout.',
      priority: 1,
    },
  ],

  requiredInformation: [
    { id: 'vin-number', item: 'Vehicle Identification Number (VIN) & License Plate', reason: 'Needed for police stolen vehicle registry.' },
  ],

  officialActions: [
    {
      id: 'stolen-vehicle-registry',
      title: 'National Stolen Vehicle Database (NCRB / NIC)',
      description: 'Official police database of stolen motor vehicles.',
      destinationName: 'Vahan / NCRB Portal',
      url: 'https://vahan.parivahan.gov.in',
      verifiedDate: '2026-08-01',
      sourceName: 'Ministry of Road Transport / NCRB',
    },
  ],

  commonlyForgotten: [
    { id: 'toll-pass-deactivate', title: 'Deactivate FASTag / Electronic Toll Tags', description: 'Deactivate RFID toll passes connected to stolen vehicle.', priority: 1 },
  ],

  commonMistakes: [
    'Forgetting to hand over both original vehicle keys to insurance company during theft claim processing.',
  ],

  relatedEmergencies: [
    { slug: 'wallet-stolen', title: 'Wallet stolen', reason: 'If vehicle registration documents were in wallet.', severity: 'critical' },
  ],

  sources: [
    { name: 'NIC Vahan Vehicle National Registry', url: 'https://parivahan.gov.in' },
  ],
};
