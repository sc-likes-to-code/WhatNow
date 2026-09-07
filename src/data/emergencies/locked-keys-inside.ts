import { EmergencyScenario } from '@/types/emergency';

export const lockedKeysInsideScenario: EmergencyScenario = {
  id: 'locked-keys-inside',
  slug: 'locked-keys-inside',
  title: 'I locked my keys inside my car',
  shortDescription: 'Unlock car remotely via manufacturer app, request roadside lockout service, or use spare key.',
  reassuringMessage: 'Don\'t worry or break windows. Car lockouts are extremely common and can be unlocked quickly via smartphone app or roadside assistance.',
  category: 'vehicle',
  severity: 'moderate',
  iconName: 'Car',
  lastVerified: '2026-08-18',

  questions: [
    {
      id: 'child-or-pet-inside',
      question: 'Is a child, pet, or vulnerable person trapped inside the car?',
      choices: [
        { id: 'yes-trapped-child', label: 'YES! Child or pet trapped in hot car', note: 'CALL EMERGENCY SERVICES (911 / 112 / 108) IMMEDIATELY! Break window away from child if car is overheating.' },
        { id: 'no-trapped-person', label: 'No, vehicle is empty', note: 'Use mobile app or call lockout service.' },
      ],
    },
  ],

  immediateActions: [
    {
      id: 'try-car-app-remote-unlock',
      title: 'Try manufacturer app remote unlock (OnStar, Toyota, Hyundai BlueLink, Tesla)',
      description: 'Open your car manufacturer app on smartphone to trigger "Remote Unlock Door".',
      priority: 1,
    },
    {
      id: 'call-lockout-roadside',
      title: 'Call AAA, auto insurance, or locksmith roadside service',
      description: 'Request a professional lockout technician with inflatable wedge tools.',
      priority: 2,
    },
    {
      id: 'contact-family-spare-key',
      title: 'Contact family member or roommate for spare key',
      description: 'Check if secondary key fob can be brought to vehicle location.',
      priority: 3,
    },
  ],

  warnings: [
    "Don't try inserting wire coat hangers into modern door seals—you will damage side-curtain airbags and power window wiring.",
  ],

  next30Minutes: [
    {
      id: 'check-police-non-emergency',
      title: 'Call police non-emergency line for assistance',
      description: 'Local police departments often carry slim-jim entry tools for stranded drivers.',
      priority: 1,
    },
  ],

  next24Hours: [
    {
      id: 'order-spare-key-fob',
      title: 'Order duplicate key fob to keep in wallet or home',
      description: 'Avoid future lockouts by keeping a spare physical key stored safely.',
      priority: 1,
    },
  ],

  next7Days: [
    {
      id: 'configure-keyless-app',
      title: 'Configure phone-as-a-key Bluetooth access',
      description: 'Set up smartphone digital key access.',
      priority: 1,
    },
  ],

  requiredInformation: [
    { id: 'vin-no', item: 'Vehicle Identification Number (VIN) & License Plate', reason: 'Needed by locksmith to verify vehicle ownership.' },
  ],

  officialActions: [
    {
      id: 'aaa-lockout-official',
      title: 'AAA Lockout Assistance',
      description: 'Professional vehicle lockout service.',
      destinationName: 'AAA Lockout Service',
      url: 'https://www.aaa.com',
      verifiedDate: '2026-08-01',
      sourceName: 'AAA',
    },
  ],

  commonlyForgotten: [
    {
      id: 'check-trunk-pass-through',
      title: 'Check trunk emergency release or rear hatch',
      description: 'Some trunks remain unlocked if key fob is nearby.',
      priority: 1,
    },
  ],

  commonMistakes: [
    'Smashing a car window for a non-emergency lockout, costing $300+ in glass repair.',
  ],

  relatedEmergencies: [
    { slug: 'car-accident', title: 'I got into a car accident', reason: 'If keys were trapped during crash.', severity: 'critical' },
    { slug: 'flat-tyre', title: 'I have a flat tire on my car', reason: 'If tire equipment is locked inside.', severity: 'moderate' },
  ],

  sources: [
    { name: 'AAA Vehicle Lockout Emergency Services', url: 'https://www.aaa.com' },
  ],
};
