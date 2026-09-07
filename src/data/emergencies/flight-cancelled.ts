import { EmergencyScenario } from '@/types/emergency';

export const flightCancelledScenario: EmergencyScenario = {
  id: 'flight-cancelled',
  slug: 'flight-cancelled',
  title: 'My flight was cancelled by the airline',
  shortDescription: 'Request free rebooking on next flight, claim full cash refund, or receive hotel & meal vouchers.',
  reassuringMessage: 'If your flight is cancelled by the airline, regulations (such as US DOT rules or EU261) entitle you to a full cash refund or free rebooking.',
  category: 'travel',
  severity: 'high',
  iconName: 'Plane',
  lastVerified: '2026-08-18',

  questions: [
    {
      id: 'cancellation-timing',
      question: 'When did the airline cancel your flight?',
      choices: [
        { id: 'at-airport-today', label: 'While I am at the airport today', note: 'Get inline for gate agent while calling airline phone support!' },
        { id: 'advance-notice', label: 'A few days before departure', note: 'Accept free rebooking or choose full cash refund online.' },
      ],
    },
  ],

  immediateActions: [
    {
      id: 'call-support-while-in-line',
      title: 'Call airline telephone support while standing in customer service line',
      description: 'Dial airline phone support or use mobile app chat while queuing at airport counters.',
      whyItMatters: 'Phone agents can rebook you onto remaining seats faster than airport desk queues move.',
      priority: 1,
    },
    {
      id: 'request-hotel-meal-vouchers',
      title: 'Request meal & hotel accommodation vouchers',
      description: 'If cancellation forces an overnight stay, airlines must provide hotel vouchers and airport transport.',
      priority: 2,
    },
    {
      id: 'know-refund-rights',
      title: 'Demand full cash refund if you choose not to travel',
      description: 'Airlines cannot force you to accept travel vouchers if you request a full refund to original form of payment.',
      priority: 3,
    },
  ],

  warnings: [
    "Don't accept flight credit/vouchers if you prefer a full cash refund—airlines are required by law to issue cash refunds upon request for cancelled flights.",
  ],

  next30Minutes: [
    {
      id: 'check-partner-airlines',
      title: 'Ask agent to rebook on partner or competitor airlines',
      description: 'Under rule 240 / bilateral agreements, airlines can rebook you on another carrier at no extra fee.',
      priority: 1,
    },
  ],

  next24Hours: [
    {
      id: 'submit-eu261-claim-if-applicable',
      title: 'File EU261 compensation claim (for EU/UK flights)',
      description: 'Claim €250-€600 cash compensation for cancellations within 14 days of departure caused by airline operational fault.',
      priority: 1,
    },
  ],

  next7Days: [
    {
      id: 'claim-credit-card-interruption',
      title: 'Submit travel insurance / credit card trip delay claim',
      description: 'Reimburse out-of-pocket expenses not covered by airline.',
      priority: 1,
    },
  ],

  requiredInformation: [
    { id: 'pnr-cancelled', item: 'Flight Booking Reference (PNR)', reason: 'Identifies ticket record.' },
  ],

  officialActions: [
    {
      id: 'dot-cancelled-flight-rights',
      title: 'US DOT Cancelled Flight Refund Rights',
      description: 'Department of Transportation rule mandating cash refunds.',
      destinationName: 'US DOT Refund Policy',
      url: 'https://www.transportation.gov/airconsumer/refunds',
      verifiedDate: '2026-08-01',
      region: 'USA',
      sourceName: 'US DOT',
    },
  ],

  commonlyForgotten: [
    {
      id: 'notify-car-rental-cancellation',
      title: 'Notify car rental and hotel of flight cancellation',
      description: 'Avoid no-show penalties for downstream bookings.',
      priority: 1,
    },
  ],

  commonMistakes: [
    'Accepting non-refundable travel vouchers when entitled to a cash refund.',
  ],

  relatedEmergencies: [
    { slug: 'missed-flight', title: 'I missed my flight', reason: 'If connection was broken.', severity: 'high' },
    { slug: 'lost-baggage', title: 'The airline lost my luggage', reason: 'If luggage was checked.', severity: 'high' },
  ],

  sources: [
    { name: 'US DOT Air Consumer Protection', url: 'https://www.transportation.gov' },
  ],
};
