import { EmergencyScenario } from '@/types/emergency';

export const passportExpiredScenario: EmergencyScenario = {
  id: 'passport-expired',
  slug: 'passport-expired',
  title: 'My passport has expired before travel',
  shortDescription: 'Emergency passport renewal options, urgent 14-day agency appointment booking, and 6-month validity rule checks.',
  reassuringMessage: 'Don\'t cancel your travel plans yet. Most passport agencies provide Same-Day or Urgent Travel Passport Renewal appointments for confirmed travel within 14 days.',
  category: 'documents',
  severity: 'high',
  iconName: 'FileText',
  lastVerified: '2026-08-12',

  questions: [
    {
      id: 'travel-urgency',
      question: 'When is your scheduled international flight?',
      choices: [
        { id: 'within-14-days', label: 'Within 14 calendar days (or urgent visa needed)', note: 'Qualifies for Urgent Travel Passport Agency appointment.' },
        { id: 'more-than-14-days', label: 'More than 14 days away', note: 'Apply via Expedited Passport Processing by mail/online.' },
      ],
    },
  ],

  immediateActions: [
    {
      id: 'check-6-month-rule',
      title: 'Verify destination country 6-month validity rule',
      description: 'Check if your destination requires 3 or 6 months of validity beyond your departure date.',
      whyItMatters: 'Airlines will deny boarding even if your passport expires in 2 months if the destination requires 6 months remaining.',
      priority: 1,
    },
    {
      id: 'book-urgent-agency-appointment',
      title: 'Book Urgent Passport Agency appointment',
      description: 'Call national passport agency hotline or book urgent in-person appointment online presenting flight confirmation.',
      priority: 2,
    },
  ],

  warnings: [
    "Don't rely on standard expedited mail processing if your travel is under 10 business days away.",
  ],

  next30Minutes: [
    {
      id: 'gather-proof-of-travel',
      title: 'Print flight itinerary & hotel booking confirmation',
      description: 'Urgent passport agencies require printed proof of international travel within 14 days to process application.',
      priority: 1,
    },
  ],

  next24Hours: [
    {
      id: 'obtain-fresh-passport-photos',
      title: 'Get compliant passport photo taken',
      description: 'Visit a photo pharmacy or studio to ensure exact dimensions, no glasses, and neutral expression.',
      priority: 1,
    },
  ],

  next7Days: [
    {
      id: 'attend-agency-appointment',
      title: 'Attend in-person passport appointment for same-day passport',
      description: 'Submit DS-82 / Renewal form, old passport, photos, and proof of travel for same-day delivery.',
      priority: 1,
    },
  ],

  requiredInformation: [
    { id: 'flight-proof', item: 'Printed Flight Itinerary with Passenger Name', reason: 'Mandatory proof for urgent 14-day agency appointment.' },
    { id: 'old-passport', item: 'Expired Physical Passport', reason: 'Must be submitted for cancellation.' },
  ],

  officialActions: [
    {
      id: 'us-passport-urgent',
      title: 'US Passport Urgent Travel Service',
      description: 'Official US State Department 14-day urgent appointment system.',
      destinationName: 'US Passport Agency',
      url: 'https://travel.state.gov/content/travel/en/passports/get-fast.html',
      verifiedDate: '2026-08-01',
      region: 'USA',
      sourceName: 'US Department of State',
    },
    {
      id: 'uk-passport-1day',
      title: 'UK 1-Day Premium Passport Service',
      description: 'Official HM Passport Office urgent renewal service.',
      destinationName: 'UK Gov Passport Service',
      url: 'https://www.gov.uk/renew-passport-urgent',
      verifiedDate: '2026-08-01',
      region: 'UK',
      sourceName: 'HM Passport Office',
    },
  ],

  commonlyForgotten: [
    {
      id: 'update-airline-frequent-flyer',
      title: 'Update new passport number in airline passenger booking record',
      description: 'Avoids check-in computer errors at airport.',
      priority: 1,
    },
  ],

  commonMistakes: [
    'Assuming a valid visa inside an expired passport allows travel without a renewed passport book.',
  ],

  relatedEmergencies: [
    { slug: 'missed-flight', title: 'I missed my flight', reason: 'If airport denied boarding due to expiration.', severity: 'high' },
    { slug: 'passport-lost', title: 'I lost my passport', reason: 'If physical book is lost.', severity: 'critical' },
  ],

  sources: [
    { name: 'US Department of State Passport Fast Track', url: 'https://travel.state.gov' },
  ],
};
