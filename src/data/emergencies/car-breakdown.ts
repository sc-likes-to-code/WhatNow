import { EmergencyScenario } from '@/types/emergency';

export const carBreakdownScenario: EmergencyScenario = {
  id: 'car-breakdown',
  slug: 'car-breakdown',
  title: 'My vehicle broke down on the road / highway',
  shortDescription: 'Turn on hazard lights, deploy warning triangle, move passengers to safety, and dispatch roadside assistance.',
  reassuringMessage: 'A roadside breakdown requires immediate safety positioning. Stay inside your vehicle or behind highway safety barriers while awaiting tow services.',
  category: 'vehicle',
  severity: 'high',
  iconName: 'Car',
  lastVerified: '2026-08-20',

  questions: [],

  immediateActions: [
    {
      id: 'hazard-lights-safety',
      title: 'Turn on hazard lights & pull onto hard shoulder',
      description: 'Steer vehicle onto the shoulder, turn on hazard warning lights, and engage emergency handbrake.',
      whyItMatters: 'Warns oncoming traffic and prevents rear-end collisions on high-speed roads.',
      priority: 1,
    },
    {
      id: 'deploy-warning-triangle',
      title: 'Deploy reflective warning triangle 50m behind vehicle',
      description: 'Place your reflective warning triangle 45-50 meters behind your car if safe to step out.',
      whyItMatters: 'Gives oncoming drivers early visual notice of an obstructed lane.',
      priority: 2,
    },
    {
      id: 'call-roadside-towing',
      title: 'Dispatch roadside assistance (AAA / Insurance RSA)',
      description: 'Call your auto insurance Roadside Assistance (RSA) or highway emergency helpline.',
      priority: 3,
    },
  ],

  warnings: [
    'Do not stand directly behind or in front of your vehicle while parked on a highway shoulder.',
    'If stranded on a high-speed highway, exit vehicle from passenger side and stand behind safety barrier.',
  ],

  next30Minutes: [
    {
      id: 'share-gps-location-rsa',
      title: 'Share precise GPS location via WhatsApp/SMS to towing team',
      description: 'Send live pin location to roadside service driver.',
      priority: 1,
    },
  ],

  next24Hours: [
    {
      id: 'mechanic-diagnostic',
      title: 'Approve mechanic repair diagnostic estimate',
      description: 'Review mechanic repair estimate at authorized service center.',
      priority: 1,
    },
  ],

  next7Days: [
    {
      id: 'reimburse-rsa-claim',
      title: 'Submit RSA towing receipt to auto insurer',
      description: 'Claim towing reimbursement if covered under auto policy.',
      priority: 1,
    },
  ],

  requiredInformation: [
    { id: 'location-highway', item: 'Highway Mile Marker / Highway Name', reason: 'Needed by emergency breakdown dispatchers.' },
  ],

  officialActions: [
    {
      id: 'highway-helpline',
      title: 'National Highway Emergency Helpline (1033)',
      description: 'Emergency ambulance and towing service on national highways.',
      destinationName: 'NHAI Emergency Helpline',
      url: 'https://nhai.gov.in',
      verifiedDate: '2026-08-01',
      sourceName: 'National Highways Authority',
    },
  ],

  commonlyForgotten: [
    { id: 'turn-off-ignition', title: 'Turn off engine ignition while waiting', description: 'Prevents engine overheating or battery drain.', priority: 1 },
  ],

  commonMistakes: [
    'Exiting vehicle onto the active traffic lane side instead of passenger shoulder side.',
  ],

  relatedEmergencies: [
    { slug: 'flat-tyre', title: 'Flat tyre', reason: 'If breakdown was caused by tire puncture.', severity: 'moderate' },
    { slug: 'car-accident', title: 'Car accident', reason: 'If collision occurred.', severity: 'critical' },
  ],

  sources: [
    { name: 'AAA Roadside Safety Guidelines', url: 'https://www.aaa.com' },
  ],
};
