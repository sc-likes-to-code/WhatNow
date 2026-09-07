import { EmergencyScenario } from '@/types/emergency';

export const houseKeysLostScenario: EmergencyScenario = {
  id: 'house-keys-lost',
  slug: 'house-keys-lost',
  title: 'I lost my house keys / locked out of home',
  shortDescription: 'Safely gain entry, contact verified locksmiths, and re-key or replace door lock cylinders.',
  reassuringMessage: 'Being locked out is stressful, but verified professional locksmiths can non-destructively open standard deadbolts and locks.',
  category: 'personal',
  severity: 'moderate',
  iconName: 'Key',
  lastVerified: '2026-08-20',

  questions: [
    {
      id: 'property-type',
      question: 'Do you rent or own the property?',
      subtitle: 'Renters should contact building management or landlord before changing lock cylinders.',
      choices: [
        { id: 'rent', label: 'Renting / Apartment', note: 'Contact landlord/building manager first—they often hold spare master keys.' },
        { id: 'own', label: 'Owned House / Apartment', note: 'Contact a certified mobile locksmith to re-key or replace lock cylinders.' },
      ],
    },
  ],

  immediateActions: [
    {
      id: 'contact-landlord-spare',
      title: 'Check for spare keyholders / building maintenance',
      description: 'Call your landlord, property manager, or family member who holds a verified spare key.',
      whyItMatters: 'Avoids costly locksmith emergency callout fees if a spare key is accessible nearby.',
      priority: 1,
    },
    {
      id: 'call-certified-locksmith',
      title: 'Call a verified local mobile locksmith',
      description: 'Contact a licensed, background-checked locksmith service and request upfront pricing before dispatch.',
      whyItMatters: 'Protects against scam locksmiths who quote low fees over the phone then demand exorbitant cash upon arrival.',
      priority: 2,
    },
  ],

  warnings: [
    'Do not attempt to climb balconies or kick down heavy doors—this causes severe bodily injury and expensive structural damage.',
    'Do not hire unverified locksmiths who insist on drilling out locks without trying picking first.',
  ],

  next30Minutes: [
    {
      id: 'verify-locksmith-id',
      title: 'Verify locksmith credentials & business card upon arrival',
      description: 'Ask the technician for government ID and business licensing proof before allowing work.',
      priority: 1,
    },
  ],

  next24Hours: [
    {
      id: 'replace-lock-cylinders',
      title: 'Replace lock cylinders if keys contained address tags',
      description: 'If your lost keys were attached to an address tag or ID, replace door lock cylinders immediately.',
      whyItMatters: 'Prevents unauthorized entry if someone finds your keys with your home address.',
      priority: 1,
    },
  ],

  next7Days: [
    {
      id: 'make-spare-keys',
      title: 'Cut duplicate spare keys & store with trusted contacts',
      description: 'Create 2 spare keys and leave one with a trusted neighbor or smart lockbox.',
      priority: 1,
    },
  ],

  requiredInformation: [
    { id: 'lock-brand', item: 'Lock Brand & Door Type', reason: 'Helps locksmith bring correct picking tools or replacement cylinders.', example: 'Yale / Schlage deadbolt, wooden door' },
  ],

  officialActions: [
    {
      id: 'locksmith-directory',
      title: 'Certified Locksmith Association Directory',
      description: 'Directory of vetted and background-checked locksmiths.',
      destinationName: 'Locksmith Guild Directory',
      url: 'https://www.aloa.org',
      verifiedDate: '2026-08-01',
      sourceName: 'Associated Locksmiths of America / Guild',
    },
  ],

  commonlyForgotten: [
    { id: 'smart-lock-option', title: 'Consider installing a keyless keypad or smart lock', description: 'Eliminates physical key lockout emergencies permanently.', priority: 1 },
  ],

  commonMistakes: [
    'Leaving keys with home address labels on keyrings.',
  ],

  relatedEmergencies: [
    { slug: 'locked-keys-inside', title: 'Locked keys inside car', reason: 'Vehicle lockouts.', severity: 'moderate' },
  ],

  sources: [
    { name: 'ALOA Security Professionals - How to Hire a Locksmith Safely', url: 'https://www.aloa.org' },
  ],
};
