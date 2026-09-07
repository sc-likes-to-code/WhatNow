import { EmergencyScenario } from '@/types/emergency';

export const hitAndRunScenario: EmergencyScenario = {
  id: 'hit-and-run',
  slug: 'hit-and-run',
  title: 'I was involved in a hit-and-run vehicle accident',
  shortDescription: 'Ensure medical safety, note fleeing vehicle license plate/details, call police, and document witness statements.',
  reassuringMessage: 'Hit-and-run collisions are serious criminal offenses. Immediate police notification and dashcam/witness gathering establish uninsured motorist claims.',
  category: 'vehicle',
  severity: 'critical',
  iconName: 'Car',
  lastVerified: '2026-08-20',

  questions: [],

  immediateActions: [
    {
      id: 'check-medical-safety-hitrun',
      title: 'Check injuries & call 911 / 112 emergency medical care',
      description: 'Ensure all passengers are safe. Call emergency medical responders if anyone is injured.',
      whyItMatters: 'Personal health and life safety are top priority over property damage.',
      priority: 1,
    },
    {
      id: 'note-fleeing-vehicle-details',
      title: 'Write down fleeing vehicle license plate, make, model, & color',
      description: 'Immediately record license plate number (even partial), car color, make, model, and direction of travel.',
      whyItMatters: 'Enables police to dispatch immediate highway patrol lookout alerts.',
      priority: 2,
    },
    {
      id: 'call-police-hitrun',
      title: 'Call police to crash scene & request CCTV investigation',
      description: 'Report hit-and-run accident to police dispatchers and request crash scene officer response.',
      priority: 3,
    },
  ],

  warnings: [
    'Do not chase the fleeing vehicle in your own car—this leads to high-speed crashes and physical danger.',
    'Do not move your vehicle before taking photos of final vehicle placement unless obstructing traffic.',
  ],

  next30Minutes: [
    {
      id: 'gather-witnesses-dashcam',
      title: 'Collect witness phone numbers & preserve dashcam footage',
      description: 'Ask bystander drivers and local shopkeepers for contact details and save dashcam memory card.',
      priority: 1,
    },
  ],

  next24Hours: [
    {
      id: 'file-uninsured-insurance-claim',
      title: 'Notify auto insurer for Uninsured Motorist claim',
      description: 'Report hit-and-run accident under Uninsured / Underinsured Motorist coverage.',
      priority: 1,
    },
  ],

  next7Days: [
    {
      id: 'follow-up-police-investigator',
      title: 'Follow up with police crash investigator on CCTV leads',
      description: 'Provide police with dashcam files and witness statements.',
      priority: 1,
    },
  ],

  requiredInformation: [
    { id: 'license-plate-partial', item: 'Fleeing License Plate & Vehicle Description', reason: 'Critical evidence for police hit-and-run prosecution.' },
  ],

  officialActions: [
    {
      id: 'police-emergency-hitrun',
      title: 'Police Emergency Response Helpline (112 / 911)',
      description: 'Immediate police emergency dispatch.',
      destinationName: 'Emergency Police Dispatch',
      url: 'https://www.police.gov',
      verifiedDate: '2026-08-01',
      sourceName: 'National Police Services',
    },
  ],

  commonlyForgotten: [
    { id: 'photo-paint-transfer', title: 'Take photos of paint transfer on your vehicle damage', description: 'Proves physical contact with fleeing vehicle for insurance claims.', priority: 1 },
  ],

  commonMistakes: [
    'Attempting to engage in a dangerous high-speed car chase after the offender.',
  ],

  relatedEmergencies: [
    { slug: 'car-accident', title: 'Car accident', reason: 'General vehicle collision guidance.', severity: 'critical' },
  ],

  sources: [
    { name: 'NHTSA - What to Do After a Hit and Run Accident', url: 'https://www.nhtsa.gov' },
  ],
};
