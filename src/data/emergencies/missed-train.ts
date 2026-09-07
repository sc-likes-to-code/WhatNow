import { EmergencyScenario } from '@/types/emergency';

export const missedTrainScenario: EmergencyScenario = {
  id: 'missed-train',
  slug: 'missed-train',
  title: 'I missed my long-distance train or train was cancelled',
  shortDescription: 'File a TDR / railway refund claim, book emergency alternative connections, and retrieve checked baggage.',
  reassuringMessage: 'Missing a long-distance train is frustrating, but railway Ticket Deposit Receipts (TDR) and emergency tatkal / standby quotas allow quick alternative travel.',
  category: 'travel',
  severity: 'moderate',
  iconName: 'Train',
  lastVerified: '2026-08-20',

  questions: [],

  immediateActions: [
    {
      id: 'file-tdr-refund-train',
      title: 'File TDR / Cancel ticket online before train chart prep',
      description: 'Log into your railway booking portal (e.g. IRCTC) and submit a Ticket Deposit Receipt (TDR) refund request under "Missed Train".',
      whyItMatters: 'Filing a TDR within specified hours allows partial refund of ticket fare.',
      priority: 1,
    },
    {
      id: 'check-alternative-train-bus',
      title: 'Check emergency quota tickets or intercity express buses',
      description: 'Visit railway station reservation counter for current-day availability or book an intercity sleeper bus.',
      priority: 2,
    },
  ],

  warnings: [
    'Do not board a subsequent train without a valid confirmed ticket or TTE permission.',
  ],

  next30Minutes: [
    {
      id: 'retrieve-checked-parcel-train',
      title: 'Retrieve checked parcel luggage from station parcel office',
      description: 'If you checked heavy luggage into the train parcel van, notify the station master immediately.',
      priority: 1,
    },
  ],

  next24Hours: [
    {
      id: 'track-tdr-refund-status',
      title: 'Track railway TDR refund status',
      description: 'Monitor refund processing on your railway account dashboard.',
      priority: 1,
    },
  ],

  next7Days: [
    {
      id: 'bank-refund-credit-train',
      title: 'Verify refund credit in bank account',
      description: 'Ensure railway refund credit posts back to original payment method.',
      priority: 1,
    },
  ],

  requiredInformation: [
    { id: 'pnr-number', item: '10-digit Railway PNR Number', reason: 'Needed to file TDR and check ticket status.' },
  ],

  officialActions: [
    {
      id: 'irctc-tdr-portal',
      title: 'Official Railway TDR Refund Portal',
      description: 'File TDR refund for missed or cancelled trains.',
      destinationName: 'IRCTC Official Portal',
      url: 'https://www.irctc.co.in',
      verifiedDate: '2026-08-01',
      sourceName: 'Indian Railways / IRCTC',
    },
  ],

  commonlyForgotten: [
    { id: 'hotel-notification-train', title: 'Notify destination hotel of delayed arrival time', description: 'Prevents hotel from marking your room as a no-show.', priority: 1 },
  ],

  commonMistakes: [
    'Failing to file TDR online within the official time limit after train departure.',
  ],

  relatedEmergencies: [
    { slug: 'missed-flight', title: 'Missed flight', reason: 'Flight travel delay guidance.', severity: 'high' },
  ],

  sources: [
    { name: 'Indian Railways - TDR Cancellation & Refund Rules', url: 'https://www.indianrail.gov.in' },
  ],
};
