import { EmergencyScenario } from '@/types/emergency';

export const impersonationScamScenario: EmergencyScenario = {
  id: 'impersonation-scam',
  slug: 'impersonation-scam',
  title: 'I was targeted by a police / bank / authority impersonation scam',
  shortDescription: 'Hang up suspicious calls, verify claims through official public phone numbers, and report scam numbers to cybercrime.',
  reassuringMessage: 'Law enforcement and banks NEVER demand money transfers or gift cards over the phone. Hang up and verify through official channels.',
  category: 'digital',
  severity: 'critical',
  iconName: 'ShieldAlert',
  lastVerified: '2026-08-20',

  questions: [],

  immediateActions: [
    {
      id: 'hang-up-imposter-call',
      title: 'HANG UP IMMEDIATELY — Do not transfer any money',
      description: 'Disconnect the call. Real police officers, tax agents, or bank officials will never demand money transfers, crypto, or gift cards over the phone.',
      whyItMatters: 'Scammers use threat tactics ("You will be arrested in 2 hours") to create panic and stop you from thinking clearly.',
      priority: 1,
    },
    {
      id: 'verify-via-official-number',
      title: 'Verify claims by calling official public phone numbers',
      description: "Look up your bank's official phone number on your debit card or police station website independently.",
      whyItMatters: 'Confirms that the call was fake without relying on phone numbers provided by the caller.',
      priority: 2,
    },
  ],

  warnings: [
    'Do not trust caller ID display numbers—scammers use VOIP software to spoof official police station phone numbers.',
    'Never stay on the line if someone demands payment via UPI, Wire, Crypto, or Gift Cards.',
  ],

  next30Minutes: [
    {
      id: 'warn-family-impersonation',
      title: 'Notify family members if scam involved "relative in trouble"',
      description: 'Call your family member directly to confirm their safety if caller claimed they were arrested or in an accident.',
      priority: 1,
    },
  ],

  next24Hours: [
    {
      id: 'report-scam-cybercrime-imposter',
      title: 'Report imposter phone number to National Cybercrime Helpline (1930 / FTC)',
      description: 'Submit caller phone number, WhatsApp contact, or bank details to official fraud registry.',
      priority: 1,
    },
  ],

  next7Days: [
    {
      id: 'block-scam-numbers',
      title: 'Block caller number & report spam on Truecaller / Carrier',
      description: 'Flag caller number as fraud to protect other users.',
      priority: 1,
    },
  ],

  requiredInformation: [
    { id: 'imposter-number', item: 'Caller Phone Number & Bank Account Demanded', reason: 'Needed to file cybercrime complaint and block fraud accounts.' },
  ],

  officialActions: [
    {
      id: 'cybercrime-imposter-portal',
      title: 'National Cybercrime Impersonation Reporting Portal',
      description: 'Official portal to report imposter scams.',
      destinationName: 'CyberCrime Official Portal',
      url: 'https://cybercrime.gov.in',
      verifiedDate: '2026-08-01',
      sourceName: 'Ministry of Home Affairs / FTC',
    },
  ],

  commonlyForgotten: [
    { id: 'freeze-transferred-funds', title: 'Call 1930 immediately if money was transferred within 2 hours', description: 'Financial cybercrime helpline can freeze destination accounts if reported quickly.', priority: 1 },
  ],

  commonMistakes: [
    'Believing caller ID display text without calling back via an independently verified phone number.',
  ],

  relatedEmergencies: [
    { slug: 'upi-scam', title: 'UPI scam', reason: 'If money was sent via UPI.', severity: 'critical' },
    { slug: 'bank-account-compromised', title: 'Bank account compromised', reason: 'If bank details were shared.', severity: 'critical' },
  ],

  sources: [
    { name: 'FTC - Government Impostor Scams', url: 'https://consumer.ftc.gov' },
  ],
};
