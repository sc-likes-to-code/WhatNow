import { EmergencyScenario } from '@/types/emergency';

export const wrongUpiTransferScenario: EmergencyScenario = {
  id: 'wrong-upi-transfer',
  slug: 'wrong-upi-transfer',
  title: 'I sent money to the wrong account or UPI ID',
  shortDescription: 'Initiate wrong beneficiary refund requests through bank customer care, UPI app dispute tools, and RBI/Banking Ombudsman.',
  reassuringMessage: 'Mistakes happen. Under banking rules, banks are obligated to act as facilitators to contact the recipient bank and request reversal of funds transferred by mistake.',
  category: 'money',
  severity: 'high',
  iconName: 'CreditCard',
  lastVerified: '2026-08-10',

  questions: [
    {
      id: 'transfer-type',
      question: 'How was the wrong transfer made?',
      choices: [
        { id: 'upi', label: 'UPI ID / QR / Mobile Number' },
        { id: 'bank-acc', label: 'Bank Account Number + IFSC Code' },
      ],
    },
  ],

  immediateActions: [
    {
      id: 'raise-in-app-dispute',
      title: 'Raise "Incorrect Transfer" dispute inside UPI Payment App',
      description: 'Open transaction details in Google Pay / PhonePe / Paytm / BHIM > Help & Support > "Transferred to wrong account".',
      priority: 1,
    },
    {
      id: 'notify-remitter-bank',
      title: 'Contact your bank customer support immediately',
      description: 'Provide UTR number and request bank to send a formal recall memo (Chargeback/Reversal Request) to the recipient bank.',
      whyItMatters: 'Banks have official communication channels (SFMS/NPCI portal) to request the destination bank to freeze funds.',
      priority: 2,
    },
  ],

  warnings: [
    "Don't call unknown phone numbers found in Google search for 'Google Pay Customer Care'—these are often scammer numbers.",
    "Don't send another transfer to the recipient asking them to return it—wait for official bank channel reversal.",
  ],

  next30Minutes: [
    {
      id: 'npci-dispute-portal',
      title: 'Lodge complaint on NPCI portal (for UPI transfers)',
      description: 'Visit npci.org.in > Complaint > Dispute Redressal Mechanism > Transaction > Incorrectly transferred to another account.',
      priority: 1,
    },
  ],

  next24Hours: [
    {
      id: 'visit-bank-branch',
      title: 'Submit written representation letter to your home bank branch',
      description: 'Hand in a signed letter along with bank statement proof showing the wrong account entry.',
      priority: 1,
    },
  ],

  next7Days: [
    {
      id: 'escalate-rbi-ombudsman',
      title: 'Escalate to RBI Ombudsman / Consumer Forum (if unresolved in 30 days)',
      description: 'If bank fails to resolve within 30 days, file complaint on cms.rbi.org.in.',
      priority: 1,
    },
  ],

  requiredInformation: [
    { id: 'utr-wrong', item: '12-digit UTR Number', reason: 'Unique transaction reference identifying payment in interbank switch.' },
    { id: 'intended-acc', item: 'Intended Recipient Account vs Wrong Recipient Account', reason: 'Shows clear typographical error proof.' },
  ],

  officialActions: [
    {
      id: 'npci-portal-official',
      title: 'NPCI Official Dispute Portal',
      description: 'National Payments Corporation of India dispute lodging tool.',
      destinationName: 'NPCI Dispute Redressal',
      url: 'https://www.npci.org.in/what-we-do/upi/dispute-redressal-mechanism',
      verifiedDate: '2026-08-01',
      region: 'India',
      sourceName: 'NPCI',
    },
    {
      id: 'rbi-cms',
      title: 'RBI Complaint Management System (CMS)',
      description: 'Banking Ombudsman portal for unresolved bank dispute grievances.',
      destinationName: 'RBI CMS Portal',
      url: 'https://cms.rbi.org.in',
      verifiedDate: '2026-08-01',
      region: 'India',
      sourceName: 'Reserve Bank of India',
    },
  ],

  commonlyForgotten: [
    {
      id: 'save-bank-ticket-no',
      title: 'Save Bank Service Request (SR) Ticket Number',
      description: 'Needed for escalation to Ombudsman.',
      priority: 1,
    },
  ],

  commonMistakes: [
    'Assuming UPI app alone can reverse funds without bank branch involvement.',
  ],

  relatedEmergencies: [
    { slug: 'upi-scam', title: 'I think I was scammed', reason: 'If receiver refuses or tricked you.', severity: 'critical' },
    { slug: 'unauthorized-transaction', title: "There's a transaction I don't recognize", reason: 'If charge was not done by you.', severity: 'critical' },
  ],

  sources: [
    { name: 'NPCI Dispute Redressal Guidelines', url: 'https://www.npci.org.in' },
  ],
};
