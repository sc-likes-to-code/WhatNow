import { EmergencyScenario } from '@/types/emergency';

export const cardLostScenario: EmergencyScenario = {
  id: 'card-lost',
  slug: 'card-lost',
  title: 'I lost my credit or debit card',
  shortDescription: 'Temporarily freeze card, check recent transactions, search nearby locations, and order a replacement card.',
  reassuringMessage: 'Losing a card happens frequently. Freezing your card online takes seconds and protects you from unauthorized charges while you search or request a replacement.',
  category: 'money',
  severity: 'high',
  iconName: 'CreditCard',
  lastVerified: '2026-08-20',

  questions: [
    {
      id: 'know-location',
      question: 'Do you suspect the card was stolen or simply misplaced?',
      subtitle: 'If stolen, choose permanent card cancellation over a temporary freeze.',
      choices: [
        { id: 'misplaced', label: 'Misplaced / Unsure where left', note: 'Use mobile app to temporarily freeze card while searching.' },
        { id: 'stolen-confirmed', label: 'Stolen / Theft suspected', note: 'Permanently cancel card and request immediate re-issuance.' },
      ],
    },
  ],

  immediateActions: [
    {
      id: 'temporary-freeze-card',
      title: 'Temporarily freeze / lock card via mobile banking app',
      description: 'Open your mobile banking app, navigate to Card Management, and toggle "Freeze Card" or "Lock Card".',
      whyItMatters: 'Instantly blocks tap-to-pay, ATM withdrawals, and online purchases while allowing you to unblock if found.',
      priority: 1,
    },
    {
      id: 'check-pending-transactions',
      title: 'Check bank app transaction history for recent charges',
      description: 'Inspect recent transaction timestamps to verify no unauthorized charges occurred since you last used the card.',
      whyItMatters: 'Confirms whether the card is resting safely misplaced or has been accessed by a third party.',
      priority: 2,
    },
  ],

  warnings: [
    'Do not leave a lost card unlocked while looking through your home or office.',
    'If you find unauthorized charges, cancel the card permanently and report theft immediately.',
  ],

  next30Minutes: [
    {
      id: 'retrace-steps-card',
      title: 'Retrace your recent steps & contact places visited',
      description: 'Call stores, restaurants, or cafes where you last paid to see if your card was handed into lost & found.',
      priority: 1,
    },
  ],

  next24Hours: [
    {
      id: 'order-replacement-card-lost',
      title: 'Order replacement card if unrecovered within 24 hours',
      description: 'Request a new card with a new 16-digit card number from your bank portal.',
      priority: 1,
    },
  ],

  next7Days: [
    {
      id: 'update-recurring-subscriptions',
      title: 'Update card details on recurring subscription bills',
      description: 'Update stored card details for utilities, streaming, and app subscriptions once new card arrives.',
      priority: 1,
    },
  ],

  requiredInformation: [
    { id: 'bank-name', item: 'Bank Name & Last 4 Digits of Card', reason: 'Needed when contacting helpline to freeze or replace card.' },
  ],

  officialActions: [
    {
      id: 'bank-card-freeze-portal',
      title: 'Official Bank Card Management Portal',
      description: 'Log into online banking to manage card freeze controls.',
      destinationName: 'Bank Portal',
      url: 'https://www.rbi.org.in',
      verifiedDate: '2026-08-01',
      sourceName: 'Banking Regulatory Authority',
    },
  ],

  commonlyForgotten: [
    { id: 'digital-wallet-auto-remove', title: 'Check Apple Pay / Google Wallet status', description: 'Freezing your physical card automatically suspends digital wallet tokens.', priority: 1 },
  ],

  commonMistakes: [
    'Leaving a lost card unfrozen overnight while assuming it will be found at home.',
  ],

  relatedEmergencies: [
    { slug: 'card-stolen', title: 'My card was stolen', reason: 'If card theft or unauthorized charges are discovered.', severity: 'critical' },
    { slug: 'wallet-lost', title: 'Wallet lost', reason: 'If your entire wallet was lost.', severity: 'high' },
  ],

  sources: [
    { name: 'Consumer Financial Protection Bureau - Lost vs Stolen Cards', url: 'https://www.consumerfinance.gov' },
  ],
};
