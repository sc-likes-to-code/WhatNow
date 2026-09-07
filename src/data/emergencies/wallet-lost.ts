import { EmergencyScenario } from '@/types/emergency';

export const walletLostScenario: EmergencyScenario = {
  id: 'wallet-lost',
  slug: 'wallet-lost',
  title: 'I lost my wallet / purse',
  shortDescription: 'Temporarily block payment cards, report missing identity cards, and check lost & found registries.',
  reassuringMessage: 'Losing a wallet involves multiple cards and IDs, but freezing your payment cards online takes less than 5 minutes.',
  category: 'money',
  severity: 'high',
  iconName: 'CreditCard',
  lastVerified: '2026-08-20',

  questions: [],

  immediateActions: [
    {
      id: 'freeze-all-cards',
      title: 'Block/freeze all debit and credit cards immediately',
      description: 'Use banking apps or call bank helpline numbers to block every card that was inside your wallet.',
      whyItMatters: 'Prevents unauthorized contactless tap-to-pay and online transactions.',
      priority: 1,
    },
    {
      id: 'file-lost-wallet-report',
      title: 'File a police lost property report online',
      description: 'Submit a lost property declaration listing all missing IDs (driver licence, national ID, membership cards).',
      whyItMatters: 'Establishes legal proof in case someone finds your ID and attempts impersonation.',
      priority: 2,
    },
  ],

  warnings: [
    'Do not delay blocking cards while looking through your house; freeze them immediately and unblock later if found.',
    'Watch out for suspicious SMS or calls claiming to be a finder who asks for a "cash reward via UPI".',
  ],

  next30Minutes: [
    {
      id: 'contact-location-lost',
      title: 'Contact recent locations / lost & found desks',
      description: 'Call restaurants, transit authorities, or stores you visited in the last 2 hours.',
      priority: 1,
    },
  ],

  next24Hours: [
    {
      id: 'reorder-cards-ids',
      title: 'Order replacement banking cards and driver licence',
      description: 'Request card re-issuance from your banks and apply for duplicate IDs.',
      priority: 1,
    },
  ],

  next7Days: [
    {
      id: 'monitor-credit-report',
      title: 'Monitor credit score reports for unexpected inquiries',
      description: 'Check credit bureau alerts to ensure no unauthorized loan applications were submitted using lost IDs.',
      priority: 1,
    },
  ],

  requiredInformation: [
    { id: 'lost-cards-list', item: 'List of Issuing Banks & Card Types', reason: 'Needed to systematically call each bank helpline.' },
  ],

  officialActions: [
    {
      id: 'bank-helplines',
      title: 'Emergency Banking Card Block Directory',
      description: 'Access official 24/7 bank toll-free numbers.',
      destinationName: 'Bank Emergency Support',
      url: 'https://www.rbi.org.in',
      verifiedDate: '2026-08-01',
      sourceName: 'Reserve Bank of India / Banking Authority',
    },
  ],

  commonlyForgotten: [
    { id: 'health-insurance-card', title: 'Replace health insurance card & transit passes', description: 'Notify your health insurer and metro/transit authority for card replacement.', priority: 1 },
  ],

  commonMistakes: [
    'Waiting until the next morning to block bank cards.',
  ],

  relatedEmergencies: [
    { slug: 'card-stolen', title: 'My card was stolen', reason: 'If cards show unauthorized activity.', severity: 'critical' },
    { slug: 'driver-licence-lost', title: 'Driver licence lost', reason: 'If licence was in wallet.', severity: 'moderate' },
  ],

  sources: [
    { name: 'Consumer Financial Protection Bureau - Lost Wallet Guide', url: 'https://www.consumerfinance.gov' },
  ],
};
