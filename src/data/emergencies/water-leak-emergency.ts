import { EmergencyScenario } from '@/types/emergency';

export const waterLeakEmergencyScenario: EmergencyScenario = {
  id: 'water-leak-emergency',
  slug: 'water-leak-emergency',
  title: 'Major indoor water pipe leak or flooding emergency',
  shortDescription: 'Shut off main water valve, switch off electrical breaker if water near outlets, and call emergency plumber.',
  reassuringMessage: 'Indoor flooding requires swift main valve shut-off to stop water flow. Follow these safety steps to protect your property and prevent electrical hazards.',
  category: 'personal',
  severity: 'high',
  iconName: 'Home',
  lastVerified: '2026-08-20',

  questions: [],

  immediateActions: [
    {
      id: 'shut-off-main-water-valve',
      title: 'Shut off main water supply valve immediately',
      description: 'Locate and turn your main water stopcock / shut-off valve clockwise until water flow stops.',
      whyItMatters: 'Stops continuous pressurised water flooding into floors and ceilings.',
      priority: 1,
    },
    {
      id: 'turn-off-electrical-breaker-water',
      title: 'Turn off main electrical breaker if water is near outlets',
      description: 'If standing water reaches wall outlets or electrical appliances, switch off main circuit breaker.',
      whyItMatters: 'Prevents lethal electric shocks and electrical fires in flooded rooms.',
      priority: 2,
    },
    {
      id: 'call-emergency-plumber',
      title: 'Call 24/7 emergency plumber',
      description: 'Dispatch a licensed plumber for burst pipe repair.',
      priority: 3,
    },
  ],

  warnings: [
    'Never step into standing water if electrical outlets or submerged power cords are active.',
    'Do not use household vacuum cleaners to suck up standing water—electric shock hazard!',
  ],

  next30Minutes: [
    {
      id: 'move-valuables-high-ground',
      title: 'Elevate furniture, rugs, & electronics above water level',
      description: 'Move rugs, wooden furniture, and electronics to dry rooms or raised surfaces.',
      priority: 1,
    },
  ],

  next24Hours: [
    {
      id: 'document-water-damage-insurance',
      title: 'Take detailed photos & videos of water damage for insurance',
      description: 'Document damaged walls, ceilings, flooring, and personal belongings.',
      priority: 1,
    },
  ],

  next7Days: [
    {
      id: 'industrial-dehumidification',
      title: 'Rent industrial dehumidifiers to prevent mold growth',
      description: 'Run commercial drying fans to prevent toxic mold within drywall and subflooring.',
      priority: 1,
    },
  ],

  requiredInformation: [
    { id: 'water-valve-loc', item: 'Main Water Shut-off Valve Location', reason: 'Essential knowledge for stopping home flooding.' },
  ],

  officialActions: [
    {
      id: 'plumbing-association',
      title: 'Licensed Plumbing Association Directory',
      description: 'Directory of certified emergency plumbing professionals.',
      destinationName: 'Plumbing Contractors Association',
      url: 'https://www.phccweb.org',
      verifiedDate: '2026-08-01',
      sourceName: 'Plumbing-Heating-Cooling Contractors Association',
    },
  ],

  commonlyForgotten: [
    { id: 'notify-downstairs-neighbor', title: 'Notify downstairs neighbors if living in apartment', description: 'Warn lower apartments so they can protect their ceiling and light fixtures.', priority: 1 },
  ],

  commonMistakes: [
    'Walking into flooded rooms before shutting off main electric circuit breaker.',
  ],

  relatedEmergencies: [
    { slug: 'document-lost', title: 'Document lost', reason: 'If paper documents were water-damaged.', severity: 'moderate' },
  ],

  sources: [
    { name: 'IICRC - Water Damage Restoration Standards', url: 'https://www.iicrc.org' },
  ],
};
