import { EmergencyScenario } from '@/types/emergency';

export const phishingLinkClickedScenario: EmergencyScenario = {
  id: 'phishing-link-clicked',
  slug: 'phishing-link-clicked',
  title: 'I clicked a phishing link / entered my password',
  shortDescription: 'Change compromised passwords immediately, end active web sessions, enable 2FA, and run malware scans.',
  reassuringMessage: 'Entering credentials on a phishing page is a common mistake. Swift password reset and session revocation will secure your accounts before attackers gain entry.',
  category: 'digital',
  severity: 'critical',
  iconName: 'ShieldAlert',
  lastVerified: '2026-08-20',

  questions: [],

  immediateActions: [
    {
      id: 'reset-submitted-password',
      title: 'Change password for the compromised account immediately',
      description: 'Go to the official website directly (by typing the URL manually) and change your password.',
      whyItMatters: 'Cut off attacker access before they log in and change recovery options.',
      priority: 1,
    },
    {
      id: 'sign-out-all-devices-phish',
      title: 'Click "Sign Out of All Devices / Active Sessions"',
      description: 'In security settings, invalidate all active tokens and sessions across mobile and web.',
      whyItMatters: 'Revokes any active session cookies captured by session-hijacking phishing kits.',
      priority: 2,
    },
    {
      id: 'enable-2fa-phish',
      title: 'Enable Two-Factor Authentication (2FA / MFA)',
      description: 'Turn on 2FA using an Authenticator App (Google Authenticator / YubiKey) rather than SMS.',
      whyItMatters: 'Prevents attackers from logging in even if they captured your password.',
      priority: 3,
    },
  ],

  warnings: [
    'Do not click any secondary links or "verify account" buttons sent in follow-up emails.',
    'If you reuse this password on other websites, change them immediately on those sites as well.',
  ],

  next30Minutes: [
    {
      id: 'run-antivirus-scan',
      title: 'Run a full system malware scan (if attachment was downloaded)',
      description: 'Use Windows Defender, Malwarebytes, or macOS XProtect to scan your device for spyware or keyloggers.',
      priority: 1,
    },
  ],

  next24Hours: [
    {
      id: 'check-forwarding-rules',
      title: 'Check email settings for unauthorized forwarding rules',
      description: 'Inspect Gmail/Outlook Settings → Filters & Forwarding to ensure no hidden auto-forwarding rules were created.',
      priority: 1,
    },
  ],

  next7Days: [
    {
      id: 'audit-bank-statements-phish',
      title: 'Monitor bank & card statements for 14 days',
      description: 'Keep a close eye on account statements for micro-transactions or unauthorized debit attempts.',
      priority: 1,
    },
  ],

  requiredInformation: [
    { id: 'phishing-url', item: 'Phishing Website URL', reason: 'Needed to report the malicious site to Google Safe Browsing and Microsoft SmartScreen.' },
  ],

  officialActions: [
    {
      id: 'report-phishing-google',
      title: 'Google Safe Browsing Report Phishing Portal',
      description: 'Report malicious phishing page to protect other internet users.',
      destinationName: 'Google Safe Browsing',
      url: 'https://safebrowsing.google.com/safebrowsing/report_phish/',
      verifiedDate: '2026-08-01',
      sourceName: 'Google Security',
    },
  ],

  commonlyForgotten: [
    { id: 'password-reuse-check', title: 'Change password on all sites where same password was reused', description: 'Attackers run credential stuffing scripts across popular websites.', priority: 1 },
  ],

  commonMistakes: [
    'Only changing the password on the targeted account while leaving reused passwords active on other sites.',
  ],

  relatedEmergencies: [
    { slug: 'account-hacked', title: 'My account was hacked', reason: 'If attacker changed your password before you.', severity: 'critical' },
    { slug: 'email-compromised', title: 'Email compromised', reason: 'If email account was compromised.', severity: 'critical' },
  ],

  sources: [
    { name: 'CISA Security Tip - Avoiding Phishing Scams', url: 'https://www.cisa.gov' },
  ],
};
