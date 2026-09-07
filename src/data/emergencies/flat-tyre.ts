import { EmergencyScenario } from '@/types/emergency';

export const flatTyreScenario: EmergencyScenario = {
  id: 'flat-tyre',
  slug: 'flat-tyre',
  title: 'I have a flat tire on my car',
  shortDescription: 'Move safely off the road, turn on hazard lights, request roadside assistance or use spare tire equipment safely.',
  reassuringMessage: 'Safety first. Move your car to a flat, safe shoulder away from traffic before attempting tire changes.',
  category: 'vehicle',
  severity: 'moderate',
  iconName: 'Car',
  lastVerified: '2026-08-18',

  questions: [
    {
      id: 'road-location',
      question: 'Where is your car currently stopped?',
      choices: [
        { id: 'highway-shoulder', label: 'Highway / Busy Road Shoulder', note: 'Stay inside vehicle with seatbelt on if shoulder is narrow!' },
        { id: 'safe-parking', label: 'Parking Lot / Safe Side Street', note: 'Safe to change tire or wait for tow service.' },
      ],
    },
  ],

  immediateActions: [
    {
      id: 'turn-hazard-lights',
      title: 'Turn on hazard warning lights & pull off road',
      description: 'Slow down smoothly and park on flat ground away from moving traffic.',
      priority: 1,
    },
    {
      id: 'call-roadside-assistance',
      title: 'Call Roadside Assistance (AAA, Car Insurance, or Toll Helpline)',
      description: 'Request mobile tire service or dispatch tow truck.',
      priority: 2,
    },
    {
      id: 'engage-parking-brake',
      title: 'Engage parking brake firmly before jacking vehicle',
      description: 'Prevent car from rolling while changing tire.',
      priority: 3,
    },
  ],

  warnings: [
    "NEVER attempt to change a tire on the narrow left shoulder of a busy high-speed highway—stay inside car and call highway patrol.",
  ],

  next30Minutes: [
    {
      id: 'locate-spare-jack',
      title: 'Check trunk for spare tire, jack, & lug wrench',
      description: 'Inspect spare tire inflation pressure before mounting.',
      priority: 1,
    },
  ],

  next24Hours: [
    {
      id: 'visit-tire-shop',
      title: 'Visit tire repair shop for permanent tire patch or replacement',
      description: 'Donnut spare tires are only designed for short distances (< 50 miles) at speeds under 50 mph.',
      priority: 1,
    },
  ],

  next7Days: [
    {
      id: 'check-tire-pressure-all',
      title: 'Check pressure on all 4 tires',
      description: 'Ensure correct PSI matching driver door jamb sticker.',
      priority: 1,
    },
  ],

  requiredInformation: [
    { id: 'tire-size', item: 'Tire Size Code (e.g. 205/55 R16)', reason: 'Needed if ordering mobile tire replacement service.' },
  ],

  officialActions: [
    {
      id: 'aaa-roadside-official',
      title: 'AAA Roadside Assistance Portal',
      description: 'Emergency towing and tire service dispatch.',
      destinationName: 'AAA Roadside Portal',
      url: 'https://www.aaa.com',
      verifiedDate: '2026-08-01',
      sourceName: 'AAA',
    },
  ],

  commonlyForgotten: [
    {
      id: 'wheel-lock-key',
      title: 'Locate wheel lock key nut in glovebox',
      description: 'Custom wheels require anti-theft lug key to remove wheel.',
      priority: 1,
    },
  ],

  commonMistakes: [
    'Driving long distances on a flat rim, destroying the expensive wheel.',
  ],

  relatedEmergencies: [
    { slug: 'car-accident', title: 'I got into a car accident', reason: 'If blowout caused collision.', severity: 'critical' },
    { slug: 'driving-licence-expired', title: "My driver's license expired", reason: 'If roadside assistance checks ID.', severity: 'moderate' },
  ],

  sources: [
    { name: 'NHTSA Tire Safety Guidelines', url: 'https://www.nhtsa.gov' },
  ],
};
