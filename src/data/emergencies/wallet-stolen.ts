import { EmergencyScenario } from '@/types/emergency';

export const walletStolenScenario: EmergencyScenario = {
  id: 'wallet-stolen',
  slug: 'wallet-stolen',
  title: 'My wallet / purse was stolen',
  shortDescription: 'Permanently cancel stolen payment cards, file a police theft FIR, and protect against identity theft.',
  reassuringMessage: 'A stolen wallet requires immediate card cancellation and police reporting. Follow these structured steps to contain financial loss.',
  category: 'money',
  severity: 'critical',
  iconName: 'CreditCard',
  lastVerified: '2026-08-20',

  questions: [],

  immediateActions: [
    {
      id: 'cancel-stolen-cards',
      title: 'Permanently cancel all stolen payment cards',
      description: 'Call your bank fraud helplines to permanently cancel (not just freeze) all debit/credit cards in the stolen wallet.',
      whyItMatters: 'Cancelling cards triggers immediate fraud protection clauses and issues new card numbers.',
      priority: 1,
    },
    {
      id: 'file-police-fir-wallet',
      title: 'File an official police theft FIR',
      description: 'Visit the local police station to lodge a formal First Information Report (FIR) detailing the stolen wallet contents.',
      whyItMatters: 'Mandatory proof required by credit card companies to dispute unauthorized transactions.',
      priority: 2,
    },
  ],

  warnings: [
    'Report card theft immediately; delayed reporting may limit your bank zero-liability coverage.',
    'Do not share PIN numbers or OTPs if someone calls claiming they "recovered" your stolen wallet.',
  ],

  next30Minutes: [
    {
      id: 'check-recent-tx',
      title: 'Review bank app transaction history for fraudulent charges',
      description: 'Note exact timestamps and amounts of any unauthorized charges made after the theft.',
      priority: 1,
    },
  ],

  next24Hours: [
    {
      id: 'file-fraud-dispute',
      title: 'Submit formal written transaction dispute to bank',
      description: 'Provide your police FIR copy to your bank fraud department to reverse fraudulent charges.',
      priority: 1,
    },
    {
      id: 're-issue-ids',
      title: 'Re-issue driver licence and national IDs',
      description: 'Apply for replacement government identity cards using your FIR copy.',
      priority: 2,
    },
  ],

  next7Days: [
    {
      id: 'place-fraud-alert-credit',
      title: 'Place a Fraud Alert on your credit bureau profile',
      description: 'Notify credit monitoring bureaus (CIBIL, Experian, Equifax) to require secondary verification before issuing credit.',
      priority: 1,
    },
  ],

  requiredInformation: [
    { id: 'fir-copy', item: 'Police FIR Report Copy', reason: 'Required by banks to credit disputed fraudulent transactions.' },
  ],

  officialActions: [
    {
      id: 'cybercrime-financial',
      title: 'National Cyber Crime / Financial Fraud Reporting Portal',
      description: 'Official portal to report financial fraud and stolen identity documents.',
      destinationName: 'CyberCrime Official Portal',
      url: 'https://cybercrime.gov.in',
      verifiedDate: '2026-08-01',
      sourceName: 'Ministry of Home Affairs',
    },
  ],

  commonlyForgotten: [
    { id: 'keycard-office', title: 'Deactivate office building access keycards', description: 'Inform security to disable stolen RFID keycards or parking permits.', priority: 1 },
  ],

  commonMistakes: [
    'Failing to get a written police FIR copy for card fraud disputes.',
  ],

  relatedEmergencies: [
    { slug: 'card-stolen', title: 'My card was stolen', reason: 'Direct card theft scenario.', severity: 'critical' },
    { slug: 'identity-theft', title: 'Identity theft concern', reason: 'If stolen wallet contained primary national IDs.', severity: 'high' },
  ],

  sources: [
    { name: 'FTC Consumer Information - Stolen Wallet Action Plan', url: 'https://consumer.ftc.gov' },
  ],
};
