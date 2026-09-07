import { EmergencyScenario } from '@/types/emergency';

export const simSwapCompromisedScenario: EmergencyScenario = {
  id: 'sim-swap-compromised',
  slug: 'sim-swap-compromised',
  title: 'I think I am a victim of SIM swap fraud',
  shortDescription: 'If your mobile network signal suddenly drops to "No Service" while others have signal, block your SIM & banks immediately.',
  reassuringMessage: 'SIM swap attacks hijack SMS OTPs, but notifying your mobile carrier and banks immediately freezes unauthorized access.',
  category: 'digital',
  severity: 'critical',
  iconName: 'ShieldAlert',
  lastVerified: '2026-08-18',

  questions: [
    {
      id: 'signal-status',
      question: 'Did your phone suddenly lose cellular signal completely?',
      choices: [
        { id: 'no-signal', label: 'Yes, No Service / Emergency Calls Only', note: 'Strong indicator of unauthorized SIM swap execution.' },
        { id: 'weak-signal', label: 'No, signal is normal', note: 'Check for network outage before assuming SIM swap.' },
      ],
    },
  ],

  immediateActions: [
    {
      id: 'call-carrier-from-other-phone',
      title: 'Call carrier customer support from another phone',
      description: 'Call your mobile operator hotline (AT&T, Verizon, Jio, Airtel) to check if an eSIM or SIM replacement request was processed.',
      priority: 1,
    },
    {
      id: 'notify-banks-freeze-otp',
      title: 'Notify banks to suspend SMS OTP authentication',
      description: 'Call bank fraud departments to temporarily switch 2FA from SMS to authenticator app or email.',
      priority: 2,
    },
    {
      id: 'change-primary-email-password',
      title: 'Change password & revoke sessions on primary email',
      description: 'Prevent attackers from receiving email password resets.',
      priority: 3,
    },
  ],

  warnings: [
    "Don't ignore a sudden 'No Service' status if you did not request a SIM upgrade or porting.",
  ],

  next30Minutes: [
    {
      id: 'set-carrier-pin',
      title: 'Set mandatory Carrier Verbal PIN / Port-Out Passcode',
      description: 'Require a secret passcode for any future SIM changes with your mobile provider.',
      priority: 1,
    },
  ],

  next24Hours: [
    {
      id: 'visit-carrier-store',
      title: 'Visit mobile operator store with physical government ID',
      description: 'Re-verify identity and obtain a fresh physical SIM card.',
      priority: 1,
    },
  ],

  next7Days: [
    {
      id: 'remove-sms-2fa',
      title: 'Migrate all sensitive 2FA from SMS to hardware keys / passkeys',
      description: 'Use YubiKey or Passkeys to render SIM swap attacks ineffective.',
      priority: 1,
    },
  ],

  requiredInformation: [
    { id: 'sim-iccid', item: 'Physical SIM ICCID or Account PIN', reason: 'Needed to confirm legitimate account ownership with carrier.' },
  ],

  officialActions: [
    {
      id: 'fcc-sim-swap',
      title: 'FCC SIM Swap & Port-Out Fraud Protection',
      description: 'Federal Communications Commission rules on SIM swapping.',
      destinationName: 'FCC SIM Swap Guide',
      url: 'https://www.fcc.gov',
      verifiedDate: '2026-08-01',
      sourceName: 'FCC',
    },
  ],

  commonlyForgotten: [
    {
      id: 'notify-close-contacts-sim',
      title: 'Warn family contacts not to respond to urgent money requests',
      description: 'Attackers use hijacked numbers to message relatives.',
      priority: 1,
    },
  ],

  commonMistakes: [
    'Assuming sudden loss of cellular service is just a temporary tower glitch.',
  ],

  relatedEmergencies: [
    { slug: 'phone-lost', title: 'I lost my phone', reason: 'If physical phone is missing.', severity: 'critical' },
    { slug: 'email-compromised', title: 'My email was compromised', reason: 'If email reset was triggered via SMS.', severity: 'critical' },
  ],

  sources: [
    { name: 'FCC Consumer Guide - SIM Swapping Fraud', url: 'https://www.fcc.gov' },
  ],
};
