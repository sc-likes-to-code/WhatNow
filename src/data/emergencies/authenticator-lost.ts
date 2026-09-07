import { EmergencyScenario } from '@/types/emergency';

export const authenticatorLostScenario: EmergencyScenario = {
  id: 'authenticator-lost',
  slug: 'authenticator-lost',
  title: 'I lost my 2FA authenticator device / locked out of accounts',
  shortDescription: 'Use offline backup recovery codes, cloud account recovery, or identity verification to regain account entry.',
  reassuringMessage: 'Losing an authenticator phone creates lockout concern, but primary services offer backup code entry or identity document verification.',
  category: 'digital',
  severity: 'high',
  iconName: 'ShieldAlert',
  lastVerified: '2026-08-20',

  questions: [],

  immediateActions: [
    {
      id: 'use-backup-codes',
      title: 'Locate & enter 8-digit emergency backup recovery codes',
      description: 'Check your password manager, printed files, or downloads folder for 2FA Backup Recovery Codes generated during initial setup.',
      whyItMatters: 'Backup codes instantly bypass 2FA prompts without needing your lost phone.',
      priority: 1,
    },
    {
      id: 'cloud-authenticator-restore',
      title: 'Restore 2FA vault from Google / Authy / Microsoft Cloud Backup',
      description: 'Sign into Google Authenticator or Authy on a new device to sync your backed-up 2FA tokens.',
      whyItMatters: 'If cloud sync was enabled, all your authenticator tokens restore automatically.',
      priority: 2,
    },
  ],

  warnings: [
    'Do not log out of active desktop browser sessions while 2FA is locked on mobile.',
    'Do not trust third-party social media accounts claiming they can "bypass 2FA" for cash.',
  ],

  next30Minutes: [
    {
      id: 'submit-account-recovery-id',
      title: 'Submit government ID verification for account recovery',
      description: 'For services without backup codes (e.g. AWS, Exchange, Google), start the formal identity document submission workflow.',
      priority: 1,
    },
  ],

  next24Hours: [
    {
      id: 'rebind-2fa-new-device',
      title: 'Re-bind 2FA authenticator to your replacement phone',
      description: 'Generate fresh QR codes and save new backup codes in your secure password manager.',
      priority: 1,
    },
  ],

  next7Days: [
    {
      id: 'add-hardware-security-key',
      title: 'Set up secondary backup 2FA method (Hardware Key)',
      description: 'Add a secondary physical FIDO2 security key (e.g., YubiKey) so device loss never locks you out.',
      priority: 1,
    },
  ],

  requiredInformation: [
    { id: 'backup-codes-file', item: '8-digit Backup / Recovery Codes', reason: 'Single-use codes that bypass TOTP 2FA prompts.' },
  ],

  officialActions: [
    {
      id: 'google-2fa-recovery',
      title: 'Google Account 2-Step Verification Recovery',
      description: 'Official steps to recover access when 2FA phone is missing.',
      destinationName: 'Google 2FA Help',
      url: 'https://support.google.com/accounts/answer/185834',
      verifiedDate: '2026-08-01',
      sourceName: 'Google LLC',
    },
  ],

  commonlyForgotten: [
    { id: 'print-new-backup-codes', title: 'Print and store fresh backup codes after restoring access', description: 'Ensure you have new physical recovery codes for future emergencies.', priority: 1 },
  ],

  commonMistakes: [
    'Closing active desktop browser sessions before setting up new 2FA authenticators.',
  ],

  relatedEmergencies: [
    { slug: 'phone-lost', title: 'I lost my phone', reason: 'If phone held authenticator app.', severity: 'critical' },
  ],

  sources: [
    { name: 'Google Account Help - Fix common issues with 2-Step Verification', url: 'https://support.google.com/accounts' },
  ],
};
