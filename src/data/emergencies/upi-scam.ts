import { EmergencyScenario } from '@/types/emergency';

export const upiScamScenario: EmergencyScenario = {
  id: 'upi-scam',
  slug: 'upi-scam',
  title: 'I think I was scammed',
  shortDescription: 'Report payment scams, fraudulent QR codes, impersonation calls, or phishing transfers within the golden hour.',
  reassuringMessage: 'Do not feel embarrassed—financial scammers use sophisticated psychological tricks. Taking swift action within the first 1-2 hours offers the highest chance of freezing the fraudulent funds.',
  category: 'money',
  severity: 'critical',
  iconName: 'ShieldAlert',
  lastVerified: '2026-08-16',

  questions: [
    {
      id: 'scam-type',
      question: 'How did the scam occur?',
      choices: [
        { id: 'qr-code', label: 'Scammer sent a QR code claiming "Scan to RECEIVE money"', note: 'Remember: Scanning QR codes or entering PIN NEVER receives money—it only SENDS money.' },
        { id: 'phone-call', label: 'Impersonation call (Bank officer, Police, Courier, Remote access app)' },
        { id: 'investment', label: 'Online job / Crypto / High-return investment scheme' },
      ],
    },
  ],

  immediateActions: [
    {
      id: 'call-cybercrime-helpline',
      title: 'Call National Cyber Financial Fraud Helpline 1930 / Police Helpline',
      description: 'In India call 1930 immediately; in USA call IC3 / Bank Fraud desk; in UK call Action Fraud 0300 123 2040.',
      whyItMatters: 'Helpline operators trigger a freeze on the fraudster destination bank account before they can cash out at an ATM.',
      priority: 1,
    },
    {
      id: 'report-in-payment-app',
      title: 'Report transaction in Google Pay / PhonePe / Paytm / Bank App',
      description: 'Open transaction details > Select "Report Fraud / Dispute" > Choose "Scam / Unauthorized".',
      priority: 2,
    },
    {
      id: 'freeze-upi-pin-netbanking',
      title: 'Change UPI PIN and Netbanking password',
      description: 'If you installed remote access software (AnyDesk, TeamViewer), uninstall it immediately and change all PINs.',
      priority: 3,
    },
  ],

  warnings: [
    "REMEMBER: Entering your UPI PIN or scanning a QR code is ONLY used to PAY money, NEVER to receive money.",
    "Don't pay any additional 'processing fees', 'tax clearance', or 'refundable security deposits' to recover lost money—this is a follow-up scam.",
    "Don't trust social media accounts claiming they can recover scammed funds for an upfront fee (Recovery Scams).",
  ],

  next30Minutes: [
    {
      id: 'uninstall-remote-apps',
      title: 'Uninstall screen sharing / remote desktop apps',
      description: 'Delete apps like AnyDesk, RustDesk, TeamViewer, or QuickSupport installed during the call.',
      priority: 1,
    },
    {
      id: 'save-chat-proof',
      title: 'Export WhatsApp chats, phone numbers, and payment receipts',
      description: 'Take clear screenshots of phone numbers, fraud links, payment reference numbers (UTR/UPI Ref).',
      priority: 2,
    },
  ],

  next24Hours: [
    {
      id: 'file-formal-cyber-fir',
      title: 'Submit full online report on national cybercrime portal',
      description: 'Upload transaction screenshots and phone details at cybercrime.gov.in / official authority.',
      priority: 1,
    },
  ],

  next7Days: [
    {
      id: 'followup-bank-nodal',
      title: 'Submit Police acknowledgment to Bank Nodal Officer',
      description: 'Deliver copy of cybercrime complaint to your bank branch Manager or Nodal Fraud Officer.',
      priority: 1,
    },
  ],

  requiredInformation: [
    { id: 'utr-number', item: 'UTR / Transaction Reference Number (12 digits)', reason: 'Essential for bank-to-bank freeze operations.' },
    { id: 'scammer-upi-id', item: 'Scammer UPI ID / Beneficiary Account Details', reason: 'Used to identify receiving bank account.' },
    { id: 'scammer-phone', item: 'Scammer Phone Number / WhatsApp Contact', reason: 'Needed for police investigation.' },
  ],

  officialActions: [
    {
      id: 'cybercrime-1930',
      title: 'India Cyber Financial Fraud Helpline 1930',
      description: 'Government helpline to freeze scammed funds in real-time.',
      destinationName: 'Cybercrime Portal 1930',
      url: 'https://cybercrime.gov.in',
      verifiedDate: '2026-08-01',
      region: 'India',
      sourceName: 'Ministry of Home Affairs',
    },
    {
      id: 'action-fraud-uk',
      title: 'UK Action Fraud Reporting Service',
      description: 'UK national reporting center for fraud and cybercrime.',
      destinationName: 'Action Fraud UK',
      url: 'https://www.actionfraud.police.uk',
      verifiedDate: '2026-08-01',
      region: 'UK',
      sourceName: 'City of London Police',
    },
  ],

  commonlyForgotten: [
    {
      id: 'freeze-pan-aadhaar-link',
      title: 'Check if SIM swap or e-SIM request was initiated without consent',
      description: 'Scammers try to take over phone number after obtaining identity details.',
      priority: 1,
    },
  ],

  commonMistakes: [
    'Believing a caller who says "I sent you money by mistake, please enter PIN to reverse it".',
    'Paying extra money to "unlock" trapped funds.',
  ],

  relatedEmergencies: [
    { slug: 'wrong-upi-transfer', title: 'I sent money to the wrong account or UPI ID', reason: 'If transfer was accidental rather than fraud.', severity: 'high' },
    { slug: 'unauthorized-transaction', title: "There's a transaction I don't recognize", reason: 'If funds were taken without interaction.', severity: 'critical' },
  ],

  sources: [
    { name: 'NPCI UPI Safety Guidelines', url: 'https://www.npci.org.in' },
    { name: 'National Cyber Crime Reporting Portal', url: 'https://cybercrime.gov.in' },
  ],
};
