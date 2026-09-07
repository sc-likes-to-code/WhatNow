import { EmergencyScenario } from '@/types/emergency';

export const cardClonedScenario: EmergencyScenario = {
  id: 'card-cloned',
  slug: 'card-cloned',
  title: 'My card was cloned or skimmed',
  shortDescription: 'Block magnetic stripe transactions, file unauthorized ATM skimming reports, and request card reissue.',
  reassuringMessage: 'If your card was skimmed at an ATM or terminal while physical card remains in your possession, banks provide zero-liability fraud protection.',
  category: 'money',
  severity: 'critical',
  iconName: 'CreditCard',
  lastVerified: '2026-08-18',

  questions: [
    {
      id: 'physical-possession',
      question: 'Do you still have the physical card in your hand?',
      choices: [
        { id: 'yes-card-in-hand', label: 'Yes, physical card is still with me', note: 'Confirms ATM or POS terminal skimming.' },
        { id: 'no-card-missing', label: 'No, physical card is missing', note: 'Treat as card stolen.' },
      ],
    },
  ],

  immediateActions: [
    {
      id: 'block-magstripe-nfc',
      title: 'Freeze card & disable magnetic stripe/international usage in bank app',
      description: 'Open banking app > Card Controls > Turn off International & Magnetic Stripe transactions immediately.',
      priority: 1,
    },
    {
      id: 'call-bank-skimming-desk',
      title: 'Call bank hotline to report card skimming',
      description: 'Notify bank fraud desk that fraudulent transactions occurred while card remains in your physical possession.',
      priority: 2,
    },
    {
      id: 'check-atm-location',
      title: 'Note last physical ATM / POS terminal used',
      description: 'Identify the recent ATM or gas station payment terminal where skimming might have occurred.',
      priority: 3,
    },
  ],

  warnings: [
    "Don't continue using the same PIN on other cards if you suspect PIN compromised at an ATM camera.",
  ],

  next30Minutes: [
    {
      id: 'dispute-skimmed-charges',
      title: 'Submit formal card skimming dispute form',
      description: 'Attach bank app screenshots showing physical location at time of unauthorized remote charge.',
      priority: 1,
    },
  ],

  next24Hours: [
    {
      id: 'change-all-atm-pins',
      title: 'Change PINs on all other bank debit/credit cards',
      description: 'Update PINs at official bank ATMs.',
      priority: 1,
    },
  ],

  next7Days: [
    {
      id: 'verify-replacement-card-chip',
      title: 'Activate replacement EMV chip & contactless card',
      description: 'Set up fresh security settings on your new card.',
      priority: 1,
    },
  ],

  requiredInformation: [
    { id: 'skimmed-atm-loc', item: 'Location & Bank of last ATM used', reason: 'Used by bank fraud unit to inspect physical skimming device.' },
  ],

  officialActions: [
    {
      id: 'ftc-card-skimming',
      title: 'FTC ATM & Card Skimming Protection',
      description: 'Federal Trade Commission guidance on card skimming.',
      destinationName: 'FTC Skimming Guide',
      url: 'https://consumer.ftc.gov',
      verifiedDate: '2026-08-01',
      sourceName: 'FTC',
    },
  ],

  commonlyForgotten: [
    {
      id: 'check-wallet-tokens-clone',
      title: 'Remove old card token from Apple Wallet & Google Pay',
      description: 'Unbind skimmed card from all digital payment wallets.',
      priority: 1,
    },
  ],

  commonMistakes: [
    'Leaving magnetic stripe/international transactions enabled in banking app.',
  ],

  relatedEmergencies: [
    { slug: 'unauthorized-transaction', title: "There's a transaction I don't recognize", reason: 'If charges already posted.', severity: 'critical' },
    { slug: 'card-stolen', title: 'My card was stolen', reason: 'If physical card was taken.', severity: 'critical' },
  ],

  sources: [
    { name: 'FTC Consumer Advice - Card Skimming', url: 'https://consumer.ftc.gov' },
  ],
};
