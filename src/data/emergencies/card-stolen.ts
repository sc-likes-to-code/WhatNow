import { EmergencyScenario } from '@/types/emergency';

export const cardStolenScenario: EmergencyScenario = {
  id: 'card-stolen',
  slug: 'card-stolen',
  title: 'My card was stolen',
  shortDescription: 'Block your credit or debit card immediately, review pending transactions, and request emergency cash or replacement card.',
  reassuringMessage: 'Take a deep breath. Banks have strong fraud protection policies. You are usually not liable for unauthorized charges after reporting.',
  category: 'money',
  severity: 'critical',
  iconName: 'CreditCard',
  lastVerified: '2026-08-10',

  questions: [
    {
      id: 'card-type',
      question: 'Was it a Credit Card or Debit Card?',
      subtitle: 'Debit cards draw directly from your checking account while credit cards use a credit line.',
      choices: [
        { id: 'debit', label: 'Debit Card', note: 'Prioritize freezing your main checking account to protect cash balance.' },
        { id: 'credit', label: 'Credit Card', note: 'Fraudulent charges can be disputed before payment is due.' },
      ],
    },
    {
      id: 'unauthorized-charges',
      question: 'Have you already seen suspicious charges or SMS alerts?',
      subtitle: 'If yes, inform the bank fraud department during the card blocking call.',
      choices: [
        { id: 'yes', label: 'Yes, unauthorized charges occurred' },
        { id: 'no', label: 'No charges seen yet' },
      ],
    },
  ],

  immediateActions: [
    {
      id: 'block-card-app',
      title: 'Freeze / Lock your card instantly via mobile app',
      description: 'Open your bank mobile app, go to Card Controls or Security, and toggle "Lock Card" or "Freeze Card".',
      whyItMatters: 'Card lock takes effect in seconds worldwide, preventing chip, swipe, online, and contactless payments.',
      priority: 1,
    },
    {
      id: 'call-bank-hotline',
      title: 'Call your bank official emergency card-loss helpline',
      description: 'Call your bank 24/7 hotline to permanently block the card and issue a replacement.',
      whyItMatters: 'Formally logs the exact timestamp of loss to protect you against fraudulent liability.',
      priority: 2,
    },
    {
      id: 'check-recent-transactions',
      title: 'Check recent transaction history for unrecognized charges',
      description: 'Review pending transactions in online banking or SMS notifications made in the last 2 hours.',
      priority: 3,
    },
    {
      id: 'remove-digital-wallets',
      title: 'Remove card from Apple Pay, Google Wallet, PayPal',
      description: 'Log into your digital wallet accounts and unbind the stolen card credentials.',
      priority: 4,
    },
  ],

  warnings: [
    "Don't call phone numbers provided in unexpected SMS messages claiming your card was blocked; only use numbers on official bank websites or app.",
    "Don't give your 4-digit card PIN or OTP over the phone to anyone, even if they claim to be from your bank's fraud team.",
    "Don't wait to see if the card turns up before locking it—you can always unlock a temporary lock in the app if found.",
  ],

  next30Minutes: [
    {
      id: 'dispute-unauthorized',
      title: 'File a formal charge dispute for any fraudulent transactions',
      description: 'Provide the bank with transaction dates, amounts, and merchant names for any unauthorized charges.',
      priority: 1,
    },
    {
      id: 'update-auto-pay',
      title: 'Note recurring subscriptions linked to the stolen card',
      description: 'Identify auto-debits (Netflix, utilities, gym) so your services do not bounce when the old card is cancelled.',
      priority: 2,
    },
  ],

  next24Hours: [
    {
      id: 'request-emergency-cash',
      title: 'Request emergency cash or replacement card delivery',
      description: 'Visa and Mastercard offer emergency cash disbursement at partner locations worldwide if traveling.',
      priority: 1,
    },
    {
      id: 'police-complaint-wallet',
      title: 'Report stolen wallet to local police',
      description: 'File a property loss report if your wallet contained additional identification documents.',
      priority: 2,
    },
  ],

  next7Days: [
    {
      id: 'activate-new-card',
      title: 'Activate replacement card & update wallet tokens',
      description: 'Set your new PIN on your bank portal and update auto-pay merchants.',
      priority: 1,
    },
    {
      id: 'check-credit-score',
      title: 'Monitor your credit report for identity theft signs',
      description: 'Check free credit reports after 30 days to ensure no unauthorized accounts were opened.',
      priority: 2,
    },
  ],

  requiredInformation: [
    { id: 'card-number-last4', item: 'Last 4 digits of card (if remembered)', reason: 'Helps bank hotline agent quickly identify account.' },
    { id: 'billing-address', item: 'Billing ZIP / Postal Code', reason: 'Used by bank automated call system for security verification.' },
    { id: 'recent-valid-purchase', item: 'Details of your last valid purchase', reason: 'Used for identity verification during replacement request.' },
  ],

  officialActions: [
    {
      id: 'visa-global',
      title: 'Visa Global Customer Assistance',
      description: 'Emergency card replacement and cash disbursement for Visa cardholders worldwide.',
      destinationName: 'Visa Emergency Portal',
      url: 'https://www.visa.com/emergency-services',
      verifiedDate: '2026-08-01',
      sourceName: 'Visa Inc.',
    },
    {
      id: 'mastercard-global',
      title: 'Mastercard Global Services',
      description: '24/7 assistance hotline for lost or stolen Mastercard credit & debit cards.',
      destinationName: 'Mastercard Emergency Assistance',
      url: 'https://www.mastercard.com/global-services',
      verifiedDate: '2026-08-01',
      sourceName: 'Mastercard Worldwide',
    },
  ],

  commonlyForgotten: [
    {
      id: 'transit-cards',
      title: 'Transit Cards & Contactless Wallet passes',
      description: 'Block connected subway / bus transit passes linked to the lost physical card.',
      priority: 1,
    },
  ],

  commonMistakes: [
    'Assuming contactless payments cannot be made without a PIN (small amounts can be swiped without PIN).',
    'Waiting until the next morning to report a stolen card.',
  ],

  relatedEmergencies: [
    { slug: 'unauthorized-transaction', title: "There's a transaction I don't recognize", reason: 'If charges already appeared.', severity: 'critical' },
    { slug: 'phone-lost', title: 'I lost my phone', reason: 'If phone and card were lost together.', severity: 'critical' },
    { slug: 'upi-scam', title: 'I think I was scammed', reason: 'If card details were entered on a suspicious website.', severity: 'high' },
  ],

  sources: [
    { name: 'FTC Consumer Advice - Lost or Stolen Credit, ATM, and Debit Cards', url: 'https://consumer.ftc.gov/articles/lost-or-stolen-credit-atm-and-debit-cards' },
  ],
};
