import { EmergencyScenario } from '@/types/emergency';

export const lostBaggageScenario: EmergencyScenario = {
  id: 'lost-baggage',
  slug: 'lost-baggage',
  title: 'The airline lost my luggage',
  shortDescription: 'File a Property Irregularity Report (PIR) before leaving the airport, claim interim essential expense compensation, and track bag status.',
  reassuringMessage: 'Over 97% of mishandled airline luggage is returned within 24 to 48 hours. Follow these exact steps to claim immediate essential expense reimbursements.',
  category: 'travel',
  severity: 'high',
  iconName: 'Plane',
  lastVerified: '2026-08-11',

  questions: [
    {
      id: 'at-airport',
      question: 'Are you still inside the airport baggage claim area?',
      choices: [
        { id: 'yes', label: 'Yes, still at airport', note: 'Do NOT leave the baggage carousel area without filing PIR report!' },
        { id: 'no', label: 'No, already left airport', note: 'File report online or call airline baggage desk within 21 days deadline.' },
      ],
    },
  ],

  immediateActions: [
    {
      id: 'file-pir-report',
      title: 'File Property Irregularity Report (PIR) at Airline Baggage Counter',
      description: 'Locate your airline baggage service desk in the reclaim hall and get a printed PIR form with a 10-character File Reference Number (e.g. JFKBA12345).',
      whyItMatters: 'Without an official PIR document and reference code, airlines will reject lost luggage claims.',
      priority: 1,
    },
    {
      id: 'keep-baggage-tag-stubs',
      title: 'Keep physical baggage tag stickers and boarding pass safe',
      description: 'Take a photo of the barcode baggage receipt sticker affixed to your boarding pass.',
      priority: 2,
    },
    {
      id: 'request-overnight-amenity-kit',
      title: 'Request emergency toiletries kit / cash allowance',
      description: 'Ask the baggage desk agent for an immediate overnight amenity kit or daily interim stipend allowance.',
      priority: 3,
    },
  ],

  warnings: [
    "Don't leave the airport arrivals hall without your physical PIR copy containing your file reference number.",
    "Don't throw away receipts for emergency clothing, toiletries, or charger purchases—they are reimbursable under Montreal Convention rules.",
  ],

  next30Minutes: [
    {
      id: 'track-worldtracer',
      title: 'Enter PIR reference code in WorldTracer system',
      description: 'Use the WorldTracer link on your airline portal to see real-time scan location of your luggage.',
      priority: 1,
    },
  ],

  next24Hours: [
    {
      id: 'purchase-essential-items',
      title: 'Purchase essential toiletries & clothing (save receipts)',
      description: 'Airlines reimburse reasonable daily essential purchases (typically $50-$150/day) while luggage is delayed.',
      priority: 1,
    },
  ],

  next7Days: [
    {
      id: 'submit-formal-claim',
      title: 'Submit formal written claim for baggage compensation',
      description: 'Under Montreal Convention, if luggage is delayed > 21 days or declared lost, claim up to ~$1,700 USD (1,288 SDR).',
      priority: 1,
    },
  ],

  requiredInformation: [
    { id: 'pir-code', item: 'PIR File Reference Code (10 alphanumeric characters)', reason: 'Master code for WorldTracer tracking.' },
    { id: 'bag-tag-no', item: 'Baggage Tag Sticker Number', reason: 'Identifies exact physical bag label.' },
    { id: 'bag-description', item: 'Bag Color, Brand, Type, & Distinctive Marks', reason: 'Used by airport staff to match unclaimed luggage.' },
  ],

  officialActions: [
    {
      id: 'worldtracer-tracking',
      title: 'WorldTracer Global Baggage Tracking System',
      description: 'Universal tracking system used by 500+ global airlines.',
      destinationName: 'WorldTracer Portal',
      url: 'https://www.worldtracer.aero',
      verifiedDate: '2026-08-01',
      sourceName: 'SITA / IATA',
    },
    {
      id: 'us-dot-flyrights',
      title: 'US DOT Fly-Rights: Lost Baggage Rules',
      description: 'US Department of Transportation mandatory passenger reimbursement rules.',
      destinationName: 'US DOT Baggage Rights',
      url: 'https://www.transportation.gov/airconsumer/fly-rights',
      verifiedDate: '2026-08-01',
      region: 'USA',
      sourceName: 'US Department of Transportation',
    },
  ],

  commonlyForgotten: [
    {
      id: 'credit-card-travel-insurance',
      title: 'Check if credit card used for flight booking includes baggage delay insurance',
      description: 'Provides $200-$500 additional reimbursement for essentials.',
      priority: 1,
    },
  ],

  commonMistakes: [
    'Leaving the airport without filing a PIR form.',
    'Losing physical store purchase receipts for emergency clothing.',
  ],

  relatedEmergencies: [
    { slug: 'missed-flight', title: 'I missed my flight', reason: 'If baggage issue caused delayed connecting flight.', severity: 'high' },
    { slug: 'passport-lost', title: 'I lost my passport', reason: 'If passport was inside checked bag (never check passports!).', severity: 'critical' },
  ],

  sources: [
    { name: 'IATA Baggage Standards & Passenger Rights', url: 'https://www.iata.org' },
  ],
};
