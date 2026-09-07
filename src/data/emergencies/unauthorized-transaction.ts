import { EmergencyScenario } from '@/types/emergency';

export const unauthorizedTransactionScenario: EmergencyScenario = {
  id: 'unauthorized-transaction',
  slug: 'unauthorized-transaction',
  title: "There's a transaction I don't recognize",
  shortDescription: 'Immediately report unknown debit/credit card or bank charges, freeze account access, and lodge a fraud dispute.',
  reassuringMessage: 'Under banking laws (like Regulation E / FCBA in USA or RBI guidelines in India), you are protected against unauthorized electronic transfers reported promptly.',
  category: 'money',
  severity: 'critical',
  iconName: 'CreditCard',
  lastVerified: '2026-08-14',

  questions: [
    {
      id: 'transaction-state',
      question: 'Is the charge currently Pending or Settled?',
      choices: [
        { id: 'pending', label: 'Pending', note: 'Banks cannot formally dispute pending charges until posted, but card should be locked now.' },
        { id: 'posted', label: 'Completed / Posted', note: 'Immediate chargeback/dispute form can be submitted.' },
      ],
    },
  ],

  immediateActions: [
    {
      id: 'freeze-card-app',
      title: 'Freeze card / account online immediately',
      description: 'Lock card via banking app to block additional fraudulent charges.',
      priority: 1,
    },
    {
      id: 'call-bank-fraud',
      title: 'Call bank 24/7 fraud hotline',
      description: 'Report the specific transaction reference ID, date, time, and exact amount to your bank.',
      whyItMatters: 'Establishes official notification date for zero-liability policy enforcement.',
      priority: 2,
    },
    {
      id: 'screen-capture-evidence',
      title: 'Take screenshot of transaction notification & SMS alert',
      description: 'Save clear screenshots of transaction alerts for your dispute records.',
      priority: 3,
    },
  ],

  warnings: [
    "Don't wait for pending charges to post before contacting your bank—notify them to freeze the card now.",
    "Don't click links in SMS text messages asking 'Did you authorize $X? Reply YES or NO'—call your bank helpline directly.",
  ],

  next30Minutes: [
    {
      id: 'submit-chargeback-form',
      title: 'Submit written fraud dispute / chargeback form',
      description: 'Complete the written dispute form on your bank portal to ensure legal protection timelines start.',
      priority: 1,
    },
  ],

  next24Hours: [
    {
      id: 'cybercrime-portal',
      title: 'Report to Cybercrime authority (if online fraud)',
      description: 'Log report at cybercrime.gov.in (India), ic3.gov (US FBI), or Action Fraud (UK).',
      priority: 1,
    },
  ],

  next7Days: [
    {
      id: 'followup-provisional-credit',
      title: 'Check for provisional credit refund',
      description: 'Banks usually issue temporary provisional credit within 5-10 business days during investigation.',
      priority: 1,
    },
  ],

  requiredInformation: [
    { id: 'trans-id', item: 'Transaction Reference ID & Merchant Name', reason: 'Required by bank fraud analysts to trace payment gateway.' },
    { id: 'exact-amount', item: 'Exact Amount and Timestamp', reason: 'Differentiates fraud from legitimate recurring charges.' },
  ],

  officialActions: [
    {
      id: 'us-ic3',
      title: 'FBI Internet Crime Complaint Center (IC3)',
      description: 'US official reporting portal for financial cybercrime.',
      destinationName: 'IC3 Official Portal',
      url: 'https://www.ic3.gov',
      verifiedDate: '2026-08-01',
      region: 'USA',
      sourceName: 'FBI',
    },
    {
      id: 'in-cybercrime',
      title: 'National Cyber Crime Reporting Portal (India)',
      description: 'Official Indian portal & 1930 helpline for financial cyber fraud.',
      destinationName: 'Cybercrime.gov.in',
      url: 'https://cybercrime.gov.in',
      verifiedDate: '2026-08-01',
      region: 'India',
      sourceName: 'Ministry of Home Affairs',
    },
  ],

  commonlyForgotten: [
    {
      id: 'check-family-members',
      title: 'Check if a family member or shared user authorized the purchase',
      description: 'Many unrecognized charges are unexpected family recurring subscriptions.',
      priority: 1,
    },
  ],

  commonMistakes: [
    'Delaying report beyond 3 business days, which can increase personal liability under banking regulations.',
  ],

  relatedEmergencies: [
    { slug: 'card-stolen', title: 'My card was stolen', reason: 'If physical card was missing.', severity: 'critical' },
    { slug: 'upi-scam', title: 'I think I was scammed', reason: 'If you were misled into approving a payment.', severity: 'high' },
  ],

  sources: [
    { name: 'CFPB - Dispute a credit card or debit card error', url: 'https://www.consumerfinance.gov' },
  ],
};
