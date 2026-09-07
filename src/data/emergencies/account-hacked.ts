import { EmergencyScenario } from '@/types/emergency';

export const accountHackedScenario: EmergencyScenario = {
  id: 'account-hacked',
  slug: 'account-hacked',
  title: 'My account was hacked',
  shortDescription: 'Regain access to your social media, Google, Apple, or banking account and kick out intruder sessions.',
  reassuringMessage: "Act methodically. Follow these exact steps to lock out unauthorized users and secure your recovery options.",
  category: 'digital',
  severity: 'critical',
  iconName: 'ShieldAlert',
  lastVerified: '2026-08-12',

  questions: [
    {
      id: 'access-level',
      question: 'Do you still have access to your account right now?',
      choices: [
        { id: 'yes', label: 'Yes, I can still log in', note: 'Change password & force logout immediately!' },
        { id: 'no', label: 'No, password was changed / locked out', note: 'Use account recovery flow and check recovery email.' },
      ],
    },
  ],

  immediateActions: [
    {
      id: 'change-passwords-immediately',
      title: 'Change password immediately (if still logged in)',
      description: 'Go to account Security Settings. Generate a strong unique 16+ character password or passphrase.',
      priority: 1,
    },
    {
      id: 'force-logout-sessions',
      title: 'Click "Log out of all other sessions / devices"',
      description: 'Look for Active Sessions or Security Devices in settings and select "Revoke All Other Sessions".',
      whyItMatters: 'Forces the attacker off your logged-in web or mobile app sessions instantly.',
      priority: 2,
    },
    {
      id: 'verify-recovery-methods',
      title: 'Verify recovery email & phone number',
      description: 'Check if the hacker added their own email address or phone number to your recovery settings.',
      whyItMatters: 'If an attacker keeps their email in recovery, they can reset your password again in minutes.',
      priority: 3,
    },
    {
      id: 'enable-2fa',
      title: 'Enable Two-Factor Authentication (2FA) with Authenticator App',
      description: 'Set up Google Authenticator, Authy, or Passkeys instead of relying purely on SMS.',
      priority: 4,
    },
  ],

  warnings: [
    "Don't click links in emails claiming to be 'Password Reset Request' unless you requested it right now.",
    "Don't reuse the compromised password on any other websites or financial accounts.",
    "Don't pay hackers or extortionists who email you claiming they have recorded videos or private data.",
  ],

  next30Minutes: [
    {
      id: 'check-primary-email',
      title: 'Check your primary email inbox filters and forwardings',
      description: 'Hackers frequently add silent auto-forwarding rules in your Gmail/Outlook to steal incoming OTP emails.',
      priority: 1,
    },
    {
      id: 'check-connected-apps',
      title: 'Revoke connected 3rd-party OAuth apps',
      description: 'Remove authorized apps under "Apps with account access" in your account permissions.',
      priority: 2,
    },
  ],

  next24Hours: [
    {
      id: 'warn-contacts',
      title: 'Warn close contacts about potential scam messages',
      description: 'Post or inform friends that your account was compromised and not to click links or send crypto/gift cards.',
      priority: 1,
    },
    {
      id: 'submit-recovery-form',
      title: 'Submit official identity verification recovery request (if locked out)',
      description: 'Use Instagram, Facebook, Google, or X official hacked account recovery pages requiring government ID verification.',
      priority: 2,
    },
  ],

  next7Days: [
    {
      id: 'audit-haveibeenpwned',
      title: 'Check HaveIBeenPwned for password leaks',
      description: 'Enter your email at HaveIBeenPwned.com to see which past data breaches exposed your credentials.',
      priority: 1,
    },
  ],

  requiredInformation: [
    { id: 'original-email', item: 'Original Email / Username', reason: 'Needed when filling out account recovery appeals.' },
    { id: 'creation-date', item: 'Approximate Account Creation Date', reason: 'Used by security teams to verify true account owner.' },
  ],

  officialActions: [
    {
      id: 'google-recovery',
      title: 'Google Account Recovery Portal',
      description: 'Official Google procedure for compromised Gmail and Google accounts.',
      destinationName: 'Google Recovery',
      url: 'https://accounts.google.com/signin/recovery',
      verifiedDate: '2026-08-01',
      sourceName: 'Google LLC',
    },
    {
      id: 'meta-hacked',
      title: 'Instagram & Facebook Hacked Help Center',
      description: 'Official identity confirmation tool for Meta accounts.',
      destinationName: 'Instagram Hacked Portal',
      url: 'https://www.instagram.com/hacked',
      verifiedDate: '2026-08-01',
      sourceName: 'Meta Platforms Inc.',
    },
  ],

  commonlyForgotten: [
    {
      id: 'email-filters',
      title: 'Email Forwarding & Trash Filters',
      description: 'Check created email filters for keywords like "password", "bank", "verification".',
      priority: 1,
    },
  ],

  commonMistakes: [
    'Changing the password without removing the hacker\'s phone number from account security settings.',
    'Falling for fake Instagram "recovery agents" on social media offering to hack back accounts for money.',
  ],

  relatedEmergencies: [
    { slug: 'email-compromised', title: 'My email was compromised', reason: 'If hacker entered main inbox.', severity: 'critical' },
    { slug: 'upi-scam', title: 'I think I was scammed', reason: 'If account was used for financial fraud.', severity: 'high' },
  ],

  sources: [
    { name: 'CISA - Securing Compromised Accounts Guide', url: 'https://www.cisa.gov/secure-our-world' },
  ],
};
