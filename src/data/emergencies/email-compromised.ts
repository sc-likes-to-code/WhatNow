import { EmergencyScenario } from '@/types/emergency';

export const emailCompromisedScenario: EmergencyScenario = {
  id: 'email-compromised',
  slug: 'email-compromised',
  title: 'My email was compromised',
  shortDescription: 'Secure your primary inbox, remove malicious forwarding rules, and safeguard linked financial and identity accounts.',
  reassuringMessage: 'Your primary email is the key to your online identity, but you can regain full control by securing access right now.',
  category: 'digital',
  severity: 'critical',
  iconName: 'ShieldAlert',
  lastVerified: '2026-08-12',

  questions: [
    {
      id: 'provider',
      question: 'Which email provider are you using?',
      choices: [
        { id: 'gmail', label: 'Google / Gmail' },
        { id: 'outlook', label: 'Microsoft / Outlook / Hotmail' },
        { id: 'yahoo', label: 'Yahoo Mail' },
        { id: 'apple', label: 'iCloud Mail' },
      ],
    },
  ],

  immediateActions: [
    {
      id: 'reset-email-password',
      title: 'Reset your email password immediately',
      description: 'Create a brand new complex password not used on any other website.',
      priority: 1,
    },
    {
      id: 'sign-out-sessions',
      title: 'Sign out of all active web and app sessions',
      description: 'Use your account security tab to terminate all active desktop and mobile logins.',
      priority: 2,
    },
    {
      id: 'check-auto-forwarding',
      title: 'Audit and delete unknown email forwarding rules',
      description: 'Check Email Settings > Forwarding and POP/IMAP to ensure no unknown email addresses are receiving copies of your incoming mail.',
      whyItMatters: 'Hackers set silent forwarding rules so password reset emails for your banks are automatically sent to them.',
      priority: 3,
    },
    {
      id: 'update-recovery-phone',
      title: 'Verify recovery phone number and backup email',
      description: 'Ensure your phone number is correct and remove unrecognized recovery emails.',
      priority: 4,
    },
  ],

  warnings: [
    "Don't ignore unexpected password reset emails from banks—they indicate someone is attempting to hijack linked accounts.",
    "Don't click links inside suspicious security alert emails; navigate directly to the provider's domain in your browser URL bar.",
  ],

  next30Minutes: [
    {
      id: 'secure-financial-accounts',
      title: 'Secure password on linked bank & investment accounts',
      description: 'Change passwords for all banking, crypto, and PayPal accounts linked to this email address.',
      priority: 1,
    },
  ],

  next24Hours: [
    {
      id: 'generate-passkeys',
      title: 'Enable hardware Security Keys or Passkeys',
      description: 'Upgrade your 2FA protection to YubiKey or Passkey to render future phishing attacks ineffective.',
      priority: 1,
    },
  ],

  next7Days: [
    {
      id: 'audit-data-leak',
      title: 'Review recent email log activity',
      description: 'Download account access logs to identify the IP addresses used during the compromise.',
      priority: 1,
    },
  ],

  requiredInformation: [
    { id: 'email-creation', item: 'Account Creation Date & Old Passwords', reason: 'Needed if account is locked out and requires identity review.' },
  ],

  officialActions: [
    {
      id: 'gmail-security-check',
      title: 'Google Security Checkup',
      description: 'Official Google automated audit for compromise detection.',
      destinationName: 'Google Security Checkup',
      url: 'https://myaccount.google.com/security-checkup',
      verifiedDate: '2026-08-01',
      sourceName: 'Google LLC',
    },
  ],

  commonlyForgotten: [
    {
      id: 'sent-folder',
      title: 'Check Sent Items & Trash for deleted phishing emails',
      description: 'Hackers delete trace emails sent from your account.',
      priority: 1,
    },
  ],

  commonMistakes: [
    'Leaving auto-forwarding rules active after changing password.',
  ],

  relatedEmergencies: [
    { slug: 'account-hacked', title: 'My account was hacked', reason: 'If social media was compromised as well.', severity: 'critical' },
    { slug: 'unauthorized-transaction', title: "There's a transaction I don't recognize", reason: 'If bank emails were intercepted.', severity: 'critical' },
  ],

  sources: [
    { name: 'Google Safety - Secure a compromised Google account', url: 'https://support.google.com/accounts/answer/6294825' },
  ],
};
