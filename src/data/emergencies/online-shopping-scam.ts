import { EmergencyScenario } from '@/types/emergency';

export const onlineShoppingScamScenario: EmergencyScenario = {
  id: 'online-shopping-scam',
  slug: 'online-shopping-scam',
  title: 'I was scammed by a fake online store / merchant',
  shortDescription: 'File a credit card chargeback dispute, block compromised cards, and report the fraudulent website to cybercrime authorities.',
  reassuringMessage: 'Paying a fraudulent website is upsetting, but credit card network chargeback rules protect consumers against non-delivery of goods.',
  category: 'money',
  severity: 'high',
  iconName: 'CreditCard',
  lastVerified: '2026-08-20',

  questions: [],

  immediateActions: [
    {
      id: 'file-credit-card-chargeback',
      title: 'Call your bank & request a Credit Card Chargeback',
      description: 'Contact your bank credit card dispute department and request a formal chargeback under "Services/Goods Not Received / Fraudulent Merchant".',
      whyItMatters: 'Visa/Mastercard chargeback protection forces merchant bank account freezes and refunds stolen funds.',
      priority: 1,
    },
    {
      id: 'block-used-card-scam',
      title: 'Replace the card used on the scam website',
      description: 'Cancel the credit/debit card entered on the fake store to prevent recurring unauthorized charges.',
      whyItMatters: 'Fake shopping sites sell credit card numbers on dark web forums.',
      priority: 2,
    },
  ],

  warnings: [
    'Do not communicate further with the fake seller once you suspect fraud.',
    'Do not accept fake "refund links" sent by seller via WhatsApp or email.',
  ],

  next30Minutes: [
    {
      id: 'save-invoice-chat-screenshots',
      title: 'Screenshot order confirmations, URLs, and payment receipts',
      description: 'Save PDF copies of website product pages, order emails, and bank debit SMS records.',
      priority: 1,
    },
  ],

  next24Hours: [
    {
      id: 'report-cybercrime-shopping',
      title: 'File an online financial fraud report on CyberCrime portal',
      description: 'Submit an online complaint on national cybercrime portal with merchant domain details.',
      priority: 1,
    },
  ],

  next7Days: [
    {
      id: 'monitor-chargeback-provisional',
      title: 'Track provisional chargeback credit on bank statement',
      description: 'Verify that your issuing bank posts a temporary dispute credit while investigating.',
      priority: 1,
    },
  ],

  requiredInformation: [
    { id: 'transaction-ref', item: 'Bank Transaction Reference ID & Website URL', reason: 'Needed to file bank dispute and cybercrime complaint.' },
  ],

  officialActions: [
    {
      id: 'cybercrime-portal-shopping',
      title: 'National Cyber Crime Reporting Portal',
      description: 'Official portal to report online shopping and financial fraud.',
      destinationName: 'CyberCrime Official Portal',
      url: 'https://cybercrime.gov.in',
      verifiedDate: '2026-08-01',
      sourceName: 'Ministry of Home Affairs',
    },
  ],

  commonlyForgotten: [
    { id: 'report-domain-registrar', title: 'Report domain to registrar for abuse takedown', description: 'Report domain to registrar (e.g. GoDaddy / Namecheap) to shut down fake site.', priority: 1 },
  ],

  commonMistakes: [
    'Waiting over 60 days to file a chargeback, exceeding bank dispute deadlines.',
  ],

  relatedEmergencies: [
    { slug: 'card-stolen', title: 'My card details were stolen', reason: 'If card numbers were compromised.', severity: 'critical' },
    { slug: 'upi-scam', title: 'UPI scam', reason: 'If payment was sent via UPI.', severity: 'critical' },
  ],

  sources: [
    { name: 'FTC - What to Do If You Were Scammed Online', url: 'https://consumer.ftc.gov' },
  ],
};
