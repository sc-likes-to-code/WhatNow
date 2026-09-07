import { EmergencyScenario } from '@/types/emergency';

export const missedFlightScenario: EmergencyScenario = {
  id: 'missed-flight',
  slug: 'missed-flight',
  title: 'I missed my flight',
  shortDescription: 'Navigate standby options, flat-tire rules, rebooking waivers, and airline re-accommodation policies calm and fast.',
  reassuringMessage: "Don't panic. Airlines handle missed flights constantly. Acting within 2 hours of departure opens up crucial low-cost or free rebooking rules.",
  category: 'travel',
  severity: 'high',
  iconName: 'Plane',
  lastVerified: '2026-08-14',

  questions: [
    {
      id: 'missed-reason',
      question: 'Why did you miss your flight?',
      choices: [
        { id: 'traffic-personal', label: 'Late arrival at airport / Traffic delay', note: 'Ask airline agent about the unwritten "Flat Tire Rule" within 2 hours of departure!' },
        { id: 'airline-delay', label: 'Inbound connecting flight delay / Airline fault', note: 'Airline must rebook you on next available flight at zero cost.' },
      ],
    },
  ],

  immediateActions: [
    {
      id: 'talk-to-gate-agent',
      title: 'Talk to airline customer service counter or agent immediately',
      description: 'Head straight to the airline airport customer service desk or call airline phone support while standing in line.',
      whyItMatters: 'Many major airlines observe an informal "Flat Tire Rule"—if you show up within 2 hours after your scheduled departure, they will place you on same-day standby for free or a nominal change fee.',
      priority: 1,
    },
    {
      id: 'cancel-return-leg',
      title: 'Protect remaining flight segments / return ticket',
      description: 'Ensure the agent does NOT mark your entire ticket as a "No Show", which automatically cancels your return flight.',
      whyItMatters: 'If you miss leg 1 without informing the airline, automated reservation systems cancel all remaining flight legs.',
      priority: 2,
    },
    {
      id: 'check-standby-options',
      title: 'Request Same-Day Same-Airline Standby',
      description: 'Ask for standby listing on the next departure to your destination city.',
      priority: 3,
    },
  ],

  warnings: [
    "Don't buy a brand new expensive one-way ticket online before speaking to your original airline's agent first.",
    "Don't leave the airport before confirming your return flight segment remains active in the airline system.",
  ],

  next30Minutes: [
    {
      id: 'check-travel-insurance-trip-delay',
      title: 'Check credit card trip delay coverage benefits',
      description: 'Premium travel credit cards reimburse hotel stays and meals if flight delay exceeds 6 hours.',
      priority: 1,
    },
  ],

  next24Hours: [
    {
      id: 'rebook-ground-transportation',
      title: 'Update car rental, hotel reservation, and pickup contacts',
      description: 'Notify your hotel of late check-in so your room reservation is not cancelled as a no-show.',
      priority: 1,
    },
  ],

  next7Days: [
    {
      id: 'file-insurance-claim-flight',
      title: 'File trip interruption insurance claim',
      description: 'Submit airline delay statement and original boarding pass to travel insurer for reimbursement.',
      priority: 1,
    },
  ],

  requiredInformation: [
    { id: 'pnr-code', item: '6-character PNR / Booking Reference Code', reason: 'Allows airline agents to pull up itinerary.' },
    { id: 'ticket-number', item: '13-digit E-Ticket Number', reason: 'Used to reissue flight coupon.' },
  ],

  officialActions: [
    {
      id: 'us-dot-airline-cancellations',
      title: 'US Department of Transportation Airline Dashboard',
      description: 'Official passenger rights and rebooking commitments table.',
      destinationName: 'DOT Customer Service Dashboard',
      url: 'https://www.transportation.gov/airconsumer/airline-cancellation-delay-dashboard',
      verifiedDate: '2026-08-01',
      region: 'USA',
      sourceName: 'US DOT',
    },
    {
      id: 'eu261-rights',
      title: 'EU261 Passenger Compensation Rights',
      description: 'European official compensation calculator for missed connections.',
      destinationName: 'EU Passenger Rights Portal',
      url: 'https://europa.eu/youreurope/citizens/travel/passenger-rights/air/index_en.htm',
      verifiedDate: '2026-08-01',
      region: 'EU',
      sourceName: 'European Union',
    },
  ],

  commonlyForgotten: [
    {
      id: 'notify-destination-hotel',
      title: 'Call hotel front desk for late night arrival hold',
      description: 'Prevents automatic cancellation of multi-night stay.',
      priority: 1,
    },
  ],

  commonMistakes: [
    'Walking away from the airport without speaking to airline counter staff.',
    'Not protecting the return leg of a round-trip ticket.',
  ],

  relatedEmergencies: [
    { slug: 'lost-baggage', title: 'The airline lost my luggage', reason: 'If luggage moved on original flight.', severity: 'high' },
    { slug: 'passport-lost', title: 'I lost my passport', reason: 'If passport loss caused flight delay.', severity: 'critical' },
  ],

  sources: [
    { name: 'US DOT Air Consumer Protection Guidelines', url: 'https://www.transportation.gov' },
  ],
};
