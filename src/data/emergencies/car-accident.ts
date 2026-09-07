import { EmergencyScenario } from '@/types/emergency';

export const carAccidentScenario: EmergencyScenario = {
  id: 'car-accident',
  slug: 'car-accident',
  title: 'I got into a car accident',
  shortDescription: 'Ensure immediate scene safety, contact emergency services, document crash evidence, exchange insurance, and file claims.',
  reassuringMessage: 'Take deep breaths. Your immediate priority is physical safety and medical wellbeing. Follow these step-by-step instructions calmly.',
  category: 'vehicle',
  severity: 'critical',
  iconName: 'Car',
  lastVerified: '2026-08-15',

  questions: [
    {
      id: 'injuries-present',
      question: 'Are there any physical injuries or immediate medical emergencies?',
      choices: [
        { id: 'yes-injuries', label: 'Yes, injuries or medical distress', note: 'CALL EMERGENCY SERVICES (911 / 112 / 108) IMMEDIATELY! Do not move injured persons.' },
        { id: 'no-injuries', label: 'No injuries (Minor property damage only)', note: 'Move vehicles to safe shoulder if possible and document scene.' },
      ],
    },
  ],

  immediateActions: [
    {
      id: 'check-injuries-call-911',
      title: 'Ensure scene safety & call Emergency Services (911 / 112 / 112 / 108)',
      description: 'Turn on hazard lights. Check yourself and passengers for injuries. Call emergency services if anyone is hurt or if traffic is blocked.',
      whyItMatters: 'Human safety is paramount. Official medical response and police crash reports are legally required for injury claims.',
      priority: 1,
    },
    {
      id: 'move-to-safety',
      title: 'Move vehicles to shoulder (if minor collision)',
      description: 'If vehicles are drivable and no severe injuries exist, carefully move to safe road shoulder to prevent pile-ups.',
      priority: 2,
    },
    {
      id: 'photograph-accident-scene',
      title: 'Photograph accident scene, license plates, & vehicle damage',
      description: 'Take wide photos showing road conditions, traffic signs, position of both vehicles, license plates, and damage on all sides.',
      whyItMatters: 'Photographic evidence taken before moving vehicles prevents fault disputes during insurance investigation.',
      priority: 3,
    },
    {
      id: 'exchange-driver-details',
      title: 'Exchange insurance, driver license, & contact details',
      description: 'Swap full names, phone numbers, driver license numbers, vehicle registration, and insurance policy numbers with other driver(s).',
      priority: 4,
    },
  ],

  warnings: [
    "NEVER admit fault, apologize, or say 'I didn't see you' at the scene—state only factual statements to police officers.",
    "Don't leave the scene of an accident until police arrive or details are fully exchanged (Hit-and-Run crime).",
    "Don't sign any settlement documents or accept cash offers from the other driver on the spot.",
  ],

  next30Minutes: [
    {
      id: 'police-crash-report',
      title: 'Obtain Police Report case number & officer badge number',
      description: 'Request the responding officer\'s name, badge number, police department precinct, and accident report number.',
      priority: 1,
    },
    {
      id: 'notify-auto-insurer',
      title: 'Call your auto insurance emergency claims desk',
      description: 'Report the incident to your insurance provider to initiate claim dispatch and roadside towing if needed.',
      priority: 2,
    },
  ],

  next24Hours: [
    {
      id: 'medical-checkup',
      title: 'Seek medical evaluation (even for minor discomfort)',
      description: 'Adrenaline masks internal injuries, whiplash, or concussions. Visit urgent care or your physician within 24 hours.',
      priority: 1,
    },
  ],

  next7Days: [
    {
      id: 'follow-insurance-adjuster',
      title: 'Schedule vehicle repair estimate with insurance adjuster',
      description: 'Coordinate with insurance-approved body repair shop for damage evaluation.',
      priority: 1,
    },
  ],

  requiredInformation: [
    { id: 'other-driver-info', item: 'Other Driver Name, Phone, License #, & Plate #', reason: 'Essential for third-party insurance claims.' },
    { id: 'other-policy-no', item: 'Other Driver Insurance Company & Policy Number', reason: 'Used by claims adjuster for liability billing.' },
    { id: 'police-report-no', item: 'Police Accident Report Number', reason: 'Mandatory documentation for fault determination.' },
  ],

  officialActions: [
    {
      id: 'nhtsa-safety',
      title: 'NHTSA Vehicle Safety & Crash Guidance',
      description: 'US National Highway Traffic Safety Administration accident procedures.',
      destinationName: 'NHTSA Official Portal',
      url: 'https://www.nhtsa.gov',
      verifiedDate: '2026-08-01',
      region: 'USA',
      sourceName: 'NHTSA',
    },
  ],

  commonlyForgotten: [
    {
      id: 'witness-contacts',
      title: 'Obtain phone numbers of independent bystanders / witnesses',
      description: 'Witness statements clarify conflicting fault claims.',
      priority: 1,
    },
  ],

  commonMistakes: [
    'Admitting fault or saying "Sorry, I was distracted" at the scene.',
    'Forgetting to photograph road skid marks or traffic signs.',
  ],

  relatedEmergencies: [
    { slug: 'driving-licence-expired', title: "My driver's license expired", reason: 'If license validity is questioned.', severity: 'moderate' },
    { slug: 'document-lost', title: 'I lost an important document or ID', reason: 'If wallet was misplaced during crash.', severity: 'high' },
  ],

  sources: [
    { name: 'NHTSA Highway Safety Guidelines', url: 'https://www.nhtsa.gov' },
  ],
};
