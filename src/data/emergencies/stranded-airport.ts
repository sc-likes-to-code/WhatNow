import { EmergencyScenario } from '@/types/emergency';

export const strandedAirportScenario: EmergencyScenario = {
  id: 'stranded-airport',
  slug: 'stranded-airport',
  title: 'I am stranded at the airport due to cancellations / delays',
  shortDescription: 'Claim airline duty of care (food/hotel vouchers), rebook alternative flights, and file flight delay compensation claims.',
  reassuringMessage: 'Airport strandings are covered by passenger rights regulations (EU261 / US DOT / DGCA). Airlines are legally obligated to provide meals, hotel accommodations, and rebooking.',
  category: 'travel',
  severity: 'high',
  iconName: 'Plane',
  lastVerified: '2026-08-20',

  questions: [],

  immediateActions: [
    {
      id: 'demand-duty-of-care',
      title: 'Request meal vouchers & hotel accommodation at airline desk',
      description: 'Go to your airline customer service counter and request hotel room vouchers and meal coupons.',
      whyItMatters: 'Airlines must provide food and overnight hotel accommodations for cancellations or delays exceeding 4-6 hours.',
      priority: 1,
    },
    {
      id: 'rebook-next-available-flight',
      title: 'Rebook on next available flight or partner airline',
      description: 'Ask airline agents to rebook you on the earliest flight, including partner carrier flights.',
      whyItMatters: 'Airlines have interline agreements allowing transfers to competitor flights during major disruptions.',
      priority: 2,
    },
  ],

  warnings: [
    'Do not leave the airport without receiving written flight cancellation proof or hotel vouchers from your airline.',
    'Do not buy expensive new tickets without checking if your airline can endorse your original ticket to another carrier.',
  ],

  next30Minutes: [
    {
      id: 'save-expense-receipts-stranded',
      title: 'Keep all receipts for food, taxi, and hotel expenses',
      description: 'Save itemized receipts if you pay out-of-pocket for hotel or meals while waiting.',
      priority: 1,
    },
  ],

  next24Hours: [
    {
      id: 'file-flight-compensation-claim',
      title: 'Submit statutory flight delay compensation claim',
      description: 'File a claim under passenger rights laws (e.g., EU261 up to €600 or national aviation rules).',
      priority: 1,
    },
  ],

  next7Days: [
    {
      id: 'track-reimbursement-stranded',
      title: 'Track airline expense reimbursement payout',
      description: 'Follow up with airline customer relations for expense refund.',
      priority: 1,
    },
  ],

  requiredInformation: [
    { id: 'boarding-pass-cancelled', item: 'Original Boarding Pass & Cancellation Notice', reason: 'Proof required for airline compensation claims.' },
  ],

  officialActions: [
    {
      id: 'air-sewa-portal',
      title: 'AirSewa Passenger Grievance Portal',
      description: 'Official aviation passenger rights and complaint portal.',
      destinationName: 'AirSewa Official Portal',
      url: 'https://airsewa.gov.in',
      verifiedDate: '2026-08-01',
      sourceName: 'Ministry of Civil Aviation',
    },
  ],

  commonlyForgotten: [
    { id: 'baggage-retrieval-stranded', title: 'Check checked baggage status at re-flight desk', description: 'Confirm whether checked bags will be transferred to new flight or retrieved at baggage claim.', priority: 1 },
  ],

  commonMistakes: [
    'Paying for hotel rooms without asking the airline counter for vouchers first.',
  ],

  relatedEmergencies: [
    { slug: 'flight-cancelled', title: 'Flight cancelled', reason: 'Flight cancellation guidance.', severity: 'high' },
    { slug: 'missed-flight', title: 'Missed flight', reason: 'If connection was missed.', severity: 'high' },
  ],

  sources: [
    { name: 'US DOT - Airline Customer Service Dashboard', url: 'https://www.transportation.gov' },
  ],
};
