import { EmergencyScenario } from '@/types/emergency';

export const phoneStolenScenario: EmergencyScenario = {
  id: 'phone-stolen',
  slug: 'phone-stolen',
  title: 'My phone was stolen',
  shortDescription: 'Block SIM card, remote lock/erase device, revoke active sessions, and file a police FIR with IMEI blacklisting.',
  reassuringMessage: 'Phone theft requires immediate containment to protect your financial apps and identity. Follow these high-priority steps right now.',
  category: 'personal',
  severity: 'critical',
  iconName: 'Smartphone',
  lastVerified: '2026-08-20',

  questions: [
    {
      id: 'device-os',
      question: 'What type of smartphone was stolen?',
      subtitle: 'Select your OS to use the correct remote tracking portal.',
      choices: [
        { id: 'ios', label: 'iPhone (iOS)', note: 'Go to icloud.com/find to turn on Lost Mode immediately.' },
        { id: 'android', label: 'Android Phone', note: 'Go to android.com/find to erase or lock device.' },
      ],
    },
  ],

  immediateActions: [
    {
      id: 'remote-lock-erase',
      title: 'Enable Lost Mode / Remote Erase via Find My',
      description: 'Use iCloud Find My (iOS) or Google Find My Device (Android) from a computer or tablet to lock screen & erase sensitive offline data.',
      whyItMatters: 'Lost Mode locks the phone screen with a passcode and suspends Apple Pay / Google Wallet cards.',
      officialLinks: [
        { label: 'Apple Find My (iPhone)', url: 'https://www.icloud.com/find', isOfficialSource: true },
        { label: 'Google Find My Device (Android)', url: 'https://www.google.com/android/find', isOfficialSource: true },
      ],
      priority: 1,
    },
    {
      id: 'block-sim-immediately',
      title: 'Call your carrier to block your SIM card immediately',
      description: 'Call your carrier helpline or visit a store to deactivate the stolen SIM card.',
      whyItMatters: 'Thieves move stolen SIM cards into unlocked phones to intercept SMS OTPs for bank logins and WhatsApp takeovers.',
      priority: 2,
    },
    {
      id: 'freeze-banking-apps',
      title: 'Freeze online banking & UPI payment access',
      description: 'Call your bank support or log into web banking to block netbanking and mobile banking apps.',
      whyItMatters: 'Prevents unauthorized money transfers if the thief bypasses screen passcode.',
      priority: 3,
    },
  ],

  warnings: [
    'Do not remove the stolen device from your Apple ID or Google Account (removing it disables Activation Lock!).',
    'Do not click SMS links claiming "Your stolen iPhone was found"—these are phishing traps set by thieves.',
    'Do not attempt to confront thieves at the GPS location yourself.',
  ],

  next30Minutes: [
    {
      id: 'revoke-sessions-stolen',
      title: 'Revoke active sessions for Google, Apple ID, & Email',
      description: 'Log into security settings from a browser and click "Sign out of all devices".',
      priority: 1,
    },
    {
      id: 'warn-contacts-whatsapp',
      title: 'Deactivate WhatsApp & warn contacts of impersonation',
      description: 'Send an email to support@whatsapp.com to deactivate your account so thieves cannot scam your friends.',
      priority: 2,
    },
  ],

  next24Hours: [
    {
      id: 'file-police-fir-phone',
      title: 'File a police FIR report & block IMEI via CEIR',
      description: 'Obtain a formal police report copy containing your 15-digit IMEI number and block it on CEIR.gov.in / national IMEI registry.',
      whyItMatters: 'IMEI blocking renders the device unusable on all national cellular networks.',
      priority: 1,
    },
    {
      id: 'get-replacement-sim',
      title: 'Obtain a replacement physical SIM or eSIM',
      description: 'Visit your telecom operator with government ID to re-issue your phone number.',
      priority: 2,
    },
  ],

  next7Days: [
    {
      id: 'file-insurance-claim-phone',
      title: 'File device insurance theft claim',
      description: 'Provide purchase invoice, police FIR copy, and IMEI block proof to your phone insurer.',
      priority: 1,
    },
  ],

  requiredInformation: [
    { id: 'imei-number', item: '15-digit IMEI Number', reason: 'Required for police FIR and national telecom blacklist.', example: '356789012345678' },
  ],

  officialActions: [
    {
      id: 'ceir-blocking',
      title: 'CEIR Telecom IMEI Blacklisting Portal',
      description: 'National portal to block stolen mobile hardware.',
      destinationName: 'CEIR Official Portal',
      url: 'https://ceir.gov.in',
      verifiedDate: '2026-08-01',
      sourceName: 'Department of Telecommunications',
    },
  ],

  commonlyForgotten: [
    { id: 'authenticator-reset', title: 'Reset 2FA tokens on secondary devices', description: 'Re-bind 2FA apps to your new phone using saved offline backup keys.', priority: 1 },
  ],

  commonMistakes: [
    'Removing the stolen device from iCloud/Google account, allowing thieves to erase and resell it.',
  ],

  relatedEmergencies: [
    { slug: 'card-stolen', title: 'My card was stolen', reason: 'If your phone case held credit cards.', severity: 'critical' },
    { slug: 'sim-swap-compromised', title: 'SIM swap compromised', reason: 'If thief takes over line.', severity: 'critical' },
  ],

  sources: [
    { name: 'Apple Official Support - If your iPhone is stolen', url: 'https://support.apple.com/en-us/HT201472' },
  ],
};
