import { EmergencyScenario } from '@/types/emergency';

export const homeBurglaryScenario: EmergencyScenario = {
  id: 'home-burglary',
  slug: 'home-burglary',
  title: 'My home was burglarized / broken into',
  shortDescription: 'Do not touch crime scene evidence, call emergency police immediately, document stolen valuables, and file property insurance claim.',
  reassuringMessage: 'Discovering a break-in is traumatic. Priority #1 is confirming the intruder is gone before entering to document damage.',
  category: 'personal',
  severity: 'critical',
  iconName: 'Home',
  lastVerified: '2026-08-20',

  questions: [],

  immediateActions: [
    {
      id: 'do-not-enter-burglary',
      title: 'Do NOT enter if break-in just occurred; call 911 / 112 from safe place',
      description: "If door is forced open or intruder may be inside, stay in your car or neighbor's house and call police.",
      whyItMatters: 'Protects you from physical confrontation with an active intruder inside.',
      priority: 1,
    },
    {
      id: 'preserve-crime-scene-evidence',
      title: 'Do NOT touch anything inside until police forensic team arrives',
      description: 'Avoid touching door handles, broken windows, or disturbed drawers to preserve latent fingerprints.',
      whyItMatters: 'Fingerprints and DNA evidence enable forensic identification of burglars.',
      priority: 2,
    },
  ],

  warnings: [
    'Do not touch or clean up broken glass/drawers until police forensic officers complete scene documentation.',
  ],

  next30Minutes: [
    {
      id: 'create-stolen-property-list',
      title: 'Create itemized inventory of missing jewelry, electronics, & cash',
      description: 'Write down stolen items, serial numbers, and estimated monetary values for police FIR.',
      priority: 1,
    },
  ],

  next24Hours: [
    {
      id: 'secure-broken-doors-windows',
      title: 'Board up broken windows & install temporary lock replacement',
      description: 'Hire emergency carpenter/locksmith to secure broken points of entry.',
      priority: 1,
    },
    {
      id: 'file-home-insurance-claim',
      title: 'Submit home insurance burglary claim',
      description: 'Provide police FIR report copy and photo documentation to your home insurer.',
      priority: 2,
    },
  ],

  next7Days: [
    {
      id: 'upgrade-home-security-cctv',
      title: 'Upgrade home security locks & install smart CCTV cameras',
      description: 'Install deadbolts, door reinforcement plates, and Wi-Fi security cameras.',
      priority: 1,
    },
  ],

  requiredInformation: [
    { id: 'burglary-inventory', item: 'List of Stolen Electronics & Jewelry Serial Numbers', reason: 'Required for police FIR and pawn shop tracking.' },
  ],

  officialActions: [
    {
      id: 'police-crime-report-home',
      title: 'Emergency Police Control Room (112 / 911)',
      description: 'Immediate dispatch of police forensics and patrol.',
      destinationName: 'Emergency Police Dispatch',
      url: 'https://www.police.gov',
      verifiedDate: '2026-08-01',
      sourceName: 'National Police Department',
    },
  ],

  commonlyForgotten: [
    { id: 'notify-neighborhood-watch', title: 'Notify neighbors and building HOA security', description: 'Warn neighbors to check their own CCTV camera recordings.', priority: 1 },
  ],

  commonMistakes: [
    'Cleaning up the mess before police forensic officers take photographs and fingerprints.',
  ],

  relatedEmergencies: [
    { slug: 'laptop-stolen', title: 'Laptop stolen', reason: 'If computers were stolen.', severity: 'high' },
    { slug: 'wallet-stolen', title: 'Wallet stolen', reason: 'If cash/cards were taken.', severity: 'critical' },
  ],

  sources: [
    { name: 'FBI Crime Prevention - Home Security & Burglary Response', url: 'https://www.fbi.gov' },
  ],
};
