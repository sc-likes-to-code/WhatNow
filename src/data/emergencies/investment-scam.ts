import { EmergencyScenario } from '@/types/emergency';

export const investmentScamScenario: EmergencyScenario = {
  id: 'investment-scam',
  slug: 'investment-scam',
  title: 'I was scammed by a fake investment or trading platform',
  shortDescription: 'Cease further payments, preserve bank transfer receipts, file cybercrime complaints, and attempt wire recall.',
  reassuringMessage: 'Fake trading and investment scams use simulated profits to trick victims into paying "withdrawal taxes". Stop all transfers immediately.',
  category: 'money',
  severity: 'critical',
  iconName: 'TrendingDown',
  lastVerified: '2026-08-20',

  questions: [],

  immediateActions: [
    {
      id: 'stop-further-transfers',
      title: 'DO NOT pay any "withdrawal fees", "taxes", or "margin deposits"',
      description: 'Refuse all requests for additional money. Scammers demand extra fees claiming it will release your locked funds.',
      whyItMatters: 'Every additional payment is lost permanently; legitimate platforms never request advance tax payments via personal bank transfers.',
      priority: 1,
    },
    {
      id: 'notify-bank-wire-recall',
      title: 'Contact your bank to initiate a Fraudulent Wire Recall',
      description: 'Call your bank fraud department and request an urgent wire recall for recent fraudulent transfers.',
      whyItMatters: 'If wire transfers were executed within 24-48 hours, beneficiary banks may freeze destination accounts.',
      priority: 2,
    },
  ],

  warnings: [
    'Do not pay "recovery law firms" or "fund recovery agents" demanding upfront fees—they are secondary scam operations.',
    'Cut off communications with the scam advisor; do not reveal additional personal financial details.',
  ],

  next30Minutes: [
    {
      id: 'export-chat-bank-proofs',
      title: 'Export all WhatsApp/Telegram chats, bank statements, & transaction IDs',
      description: 'Create a ZIP folder containing PDF screenshots of all conversations, app dashboards, and bank payment slips.',
      priority: 1,
    },
  ],

  next24Hours: [
    {
      id: 'file-national-cybercrime-scam',
      title: 'File a formal complaint on National Cybercrime Portal (1930 Helpline)',
      description: 'Submit an online complaint on cybercrime.gov.in or call 1930 (India) / FTC (US) with suspect bank account details.',
      priority: 1,
    },
  ],

  next7Days: [
    {
      id: 'report-financial-regulator',
      title: 'Report unauthorized entity to financial market regulator (SEC / SEBI)',
      description: 'File an investor complaint with your national financial securities commission.',
      priority: 1,
    },
  ],

  requiredInformation: [
    { id: 'scammer-bank-acc', item: 'Scammer Beneficiary Bank Account / UPI ID', reason: 'Needed by police cyber cells to freeze beneficiary accounts.' },
  ],

  officialActions: [
    {
      id: 'national-cyber-helpline',
      title: 'National Financial Cybercrime Helpline (1930 / Portal)',
      description: 'Government portal to report financial fraud and freeze beneficiary accounts.',
      destinationName: 'CyberCrime Helpline',
      url: 'https://cybercrime.gov.in',
      verifiedDate: '2026-08-01',
      sourceName: 'Indian Cyber Crime Coordination Centre / MHA',
    },
  ],

  commonlyForgotten: [
    { id: 'change-netbanking-passwords', title: 'Change online banking passwords if screen-sharing apps were used', description: 'If scammers had you install AnyDesk or TeamViewer, change all passwords.', priority: 1 },
  ],

  commonMistakes: [
    'Paying secondary "withdrawal tax" demands in hopes of recovering initial deposits.',
  ],

  relatedEmergencies: [
    { slug: 'bank-account-compromised', title: 'Bank account compromised', reason: 'If netbanking details were shared.', severity: 'critical' },
    { slug: 'upi-scam', title: 'UPI scam', reason: 'If transfers used UPI.', severity: 'critical' },
  ],

  sources: [
    { name: 'SEC Investor.gov - How to Avoid Investment Scams', url: 'https://www.investor.gov' },
  ],
};
