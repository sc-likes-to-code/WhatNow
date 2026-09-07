import { EmergencyScenario } from '@/types/emergency';

export const bankAccountCompromisedScenario: EmergencyScenario = {
  id: 'bank-account-compromised',
  slug: 'bank-account-compromised',
  title: 'My bank account or netbanking was compromised',
  shortDescription: 'Lock netbanking access, revoke unauthorized beneficiary additions, and freeze online transfers.',
  reassuringMessage: 'Act swiftly to lock netbanking credentials. Banks have emergency freeze protocols to prevent unauthorized outgoing wire transfers.',
  category: 'money',
  severity: 'critical',
  iconName: 'CreditCard',
  lastVerified: '2026-08-18',

  questions: [
    {
      id: 'netbanking-status',
      question: 'Can you still log into netbanking right now?',
      choices: [
        { id: 'yes-login', label: 'Yes, I can still log in', note: 'Lock account access & change passwords now!' },
        { id: 'no-locked', label: 'No, password was changed / locked out', note: 'Call bank emergency helpline to freeze account manually.' },
      ],
    },
  ],

  immediateActions: [
    {
      id: 'trigger-emergency-netbanking-lock',
      title: 'Trigger Emergency Netbanking Lock',
      description: 'Use bank app or dial automated bank helpline to choose "Block Netbanking / Lock User ID".',
      priority: 1,
    },
    {
      id: 'call-bank-security-desk',
      title: 'Call Bank 24/7 Fraud & Cybercrime Desk',
      description: 'Request immediate temporary hold on outgoing IMPS, NEFT, RTGS, and Wire transfers.',
      priority: 2,
    },
    {
      id: 'check-added-beneficiaries',
      title: 'Check and remove newly added wire beneficiaries',
      description: 'Hackers add cool-off beneficiaries to drain accounts. Delete unrecognized accounts.',
      priority: 3,
    },
  ],

  warnings: [
    "Don't share OTPs sent during bank account locking calls.",
  ],

  next30Minutes: [
    {
      id: 'change-netbanking-passwords',
      title: 'Reset Login & Transaction Passwords',
      description: 'Set complex, distinct passwords for login and money transfers.',
      priority: 1,
    },
  ],

  next24Hours: [
    {
      id: 'visit-home-branch-bank',
      title: 'Visit Home Bank Branch with Government ID',
      description: 'Re-authenticate identity with branch manager to restore netbanking access safely.',
      priority: 1,
    },
  ],

  next7Days: [
    {
      id: 'audit-linked-emails-bank',
      title: 'Audit linked email & mobile number on bank record',
      description: 'Ensure contact details on profile have not been altered.',
      priority: 1,
    },
  ],

  requiredInformation: [
    { id: 'bank-acc-no', item: 'Bank Account Number & Customer ID', reason: 'Allows support agent to locate account instantly.' },
  ],

  officialActions: [
    {
      id: 'rbi-cms-bank',
      title: 'RBI Complaint Management System',
      description: 'Official banking ombudsman system for online security failures.',
      destinationName: 'RBI CMS Portal',
      url: 'https://cms.rbi.org.in',
      verifiedDate: '2026-08-01',
      region: 'India',
      sourceName: 'RBI',
    },
  ],

  commonlyForgotten: [
    {
      id: 'check-scheduled-auto-debits',
      title: 'Check scheduled standing instructions & ECS mandates',
      description: 'Verify unauthorized standing orders were not created.',
      priority: 1,
    },
  ],

  commonMistakes: [
    'Locking card only without locking netbanking user ID.',
  ],

  relatedEmergencies: [
    { slug: 'unauthorized-transaction', title: "There's a transaction I don't recognize", reason: 'If funds were moved.', severity: 'critical' },
    { slug: 'email-compromised', title: 'My email was compromised', reason: 'If bank email was intercepted.', severity: 'critical' },
  ],

  sources: [
    { name: 'Reserve Bank of India Cyber Security Guidelines', url: 'https://www.rbi.org.in' },
  ],
};
