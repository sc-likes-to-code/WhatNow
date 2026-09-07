import { EmergencyScenario } from '@/types/emergency';

export const deadCarBatteryScenario: EmergencyScenario = {
  id: 'dead-car-battery',
  slug: 'dead-car-battery',
  title: "My car battery is dead / vehicle won't start",
  shortDescription: 'Safely jump-start car using jumper cables or portable battery booster, or request roadside battery service.',
  reassuringMessage: 'A dead car battery is simple to resolve with jumper cables or a mobile battery replacement service.',
  category: 'vehicle',
  severity: 'moderate',
  iconName: 'Car',
  lastVerified: '2026-08-20',

  questions: [],

  immediateActions: [
    {
      id: 'safe-jumpstart-cables',
      title: 'Perform safe jumper cable connection sequence',
      description: 'Connect RED cable to positive (+) dead battery terminal, RED to positive donor battery. Connect BLACK cable to negative (-) donor battery, BLACK to unpainted metal engine ground on dead car.',
      whyItMatters: 'Connecting black ground cable directly to negative dead battery terminal can spark battery gas.',
      priority: 1,
    },
    {
      id: 'call-mobile-battery-rsa',
      title: 'Call mobile battery delivery / RSA service',
      description: 'Dispatch a roadside technician to deliver and install a fresh battery on site if jump-starting fails.',
      priority: 2,
    },
  ],

  warnings: [
    'Do not allow red positive and black negative jumper clamps to touch while connected to a battery.',
    'Never jump-start a frozen, cracked, or leaking car battery.',
  ],

  next30Minutes: [
    {
      id: 'run-engine-30mins',
      title: 'Run engine continuously for 30 minutes after jump-starting',
      description: 'Drive or idle car for at least 25-30 minutes to allow alternator to charge battery.',
      priority: 1,
    },
  ],

  next24Hours: [
    {
      id: 'test-battery-alternator',
      title: 'Get battery & alternator voltage tested at auto shop',
      description: 'Visit auto parts store for free battery health check to ensure alternator is charging properly.',
      priority: 1,
    },
  ],

  next7Days: [
    {
      id: 'replace-old-battery',
      title: 'Replace battery if over 3-4 years old',
      description: 'Install new OEM battery if capacity drops below 70%.',
      priority: 1,
    },
  ],

  requiredInformation: [
    { id: 'battery-type', item: 'Car Model & Year', reason: 'Needed to match correct battery size (Group Code) and CCA rating.' },
  ],

  officialActions: [
    {
      id: 'battery-rsa-service',
      title: 'Mobile Auto Battery Replacement Helpline',
      description: 'Official 24/7 mobile battery replacement service.',
      destinationName: 'Battery Service Helpline',
      url: 'https://www.exidecare.com',
      verifiedDate: '2026-08-01',
      sourceName: 'National Auto Battery Care',
    },
  ],

  commonlyForgotten: [
    { id: 'keep-portable-booster', title: 'Store a portable lithium jump-starter pack in trunk', description: 'Allows jump-starting without waiting for donor vehicle.', priority: 1 },
  ],

  commonMistakes: [
    'Turning off engine immediately after jump-starting before alternator charges battery.',
  ],

  relatedEmergencies: [
    { slug: 'car-breakdown', title: 'Car breakdown', reason: 'General vehicle breakdown.', severity: 'high' },
  ],

  sources: [
    { name: 'Car Care Council - How to Jump Start a Dead Battery', url: 'https://www.carcare.org' },
  ],
};
