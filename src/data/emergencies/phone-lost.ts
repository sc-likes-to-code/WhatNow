import { EmergencyScenario } from '@/types/emergency';

export const phoneLostScenario: EmergencyScenario = {
  id: 'phone-lost',
  slug: 'phone-lost',
  title: 'I lost my phone',
  shortDescription: 'Locate, lock, or erase your stolen or missing Android or iPhone before your accounts are accessed.',
  reassuringMessage: "You're not stuck. Start with the steps below to secure your phone, number, and important banking and personal accounts.",
  category: 'personal',
  severity: 'critical',
  iconName: 'Smartphone',
  lastVerified: '2026-08-15',
  
  questions: [
    {
      id: 'device-type',
      question: 'What type of device did you lose?',
      subtitle: 'This helps narrow down the exact tracking tool to use.',
      choices: [
        { id: 'apple', label: 'iPhone / Apple Device', nextQuestionId: 'device-status' },
        { id: 'android', label: 'Android Phone', nextQuestionId: 'device-status' },
      ],
    },
    {
      id: 'device-status',
      question: 'Do you believe it was stolen or misplaced nearby?',
      subtitle: 'If stolen, prioritize locking banking SIM & accounts over confronting anyone.',
      choices: [
        { id: 'stolen', label: 'Stolen / Took from me', note: 'Focus on remote lock, SIM blocking, and banking protection immediately.' },
        { id: 'misplaced', label: 'Lost / Misplaced nearby', note: 'Use Find My sound play and remote message mode first.' },
      ],
    },
  ],

  immediateActions: [
    {
      id: 'locate-device',
      title: 'Locate and lock your device remotely',
      description: 'Use iCloud Find My (iOS) or Google Find My Device (Android) from a computer or tablet to view location, play a sound, or enable Lost Mode.',
      whyItMatters: 'Lost Mode immediately locks your screen with a custom message and contact phone number, disabling Apple Pay / Google Wallet.',
      officialLinks: [
        { label: 'Apple Find My (iPhone)', url: 'https://www.icloud.com/find', isOfficialSource: true },
        { label: 'Google Find My Device (Android)', url: 'https://www.google.com/android/find', isOfficialSource: true },
      ],
      expandableDetails: [
        'For iOS: Visit icloud.com/find or use another Apple device.',
        'For Android: Visit android.com/find on any web browser.',
        'Do NOT remove the device from your account yet! Removing it disables activation lock.',
      ],
      priority: 1,
    },
    {
      id: 'block-sim',
      title: 'Contact your mobile carrier to block your SIM card',
      description: 'Call your mobile operator customer support or visit a store to suspend your SIM and request an e-SIM or replacement SIM.',
      whyItMatters: 'Thieves can move your SIM card into another unlocked phone to receive SMS One-Time Passwords (OTPs) for your bank and email.',
      priority: 2,
    },
    {
      id: 'revoke-sessions',
      title: 'Revoke active sessions for Google, Apple ID, and Email',
      description: 'Log into your main email/Apple ID settings from a computer and sign out of all active devices.',
      whyItMatters: 'Prevents anyone who bypasses your passcode from accessing your inbox, photos, or password reset links.',
      priority: 3,
    },
    {
      id: 'notify-banks',
      title: 'Temporarily freeze payment cards & UPI apps',
      description: 'Use online banking or bank helpline numbers to freeze cards connected to Apple Pay / Google Pay / UPI.',
      whyItMatters: 'Protects your financial accounts from contactless payment abuse.',
      priority: 4,
    },
  ],

  warnings: [
    "Don't share your Apple ID/Google password or OTP with anyone claiming they found your device.",
    "Don't click suspicious SMS or email links saying 'Your device was found'—thieves send fake iCloud phishing pages.",
    "Don't remove the lost device from your Apple ID or Google Account (this removes Activation Lock).",
    "Don't attempt to physically retrieve a stolen device yourself; report the GPS location to local authorities.",
  ],

  next30Minutes: [
    {
      id: 'change-passwords',
      title: 'Change passwords for primary email and password manager',
      description: 'Update the main password for your email accounts and password manager, selecting "Sign out of all devices".',
      priority: 1,
    },
    {
      id: 'log-out-whatsapp',
      title: 'Log out of WhatsApp / Telegram / Messaging apps',
      description: 'Activate WhatsApp on a temporary phone or request WhatsApp support to deactivate your account to prevent scam messages to contacts.',
      priority: 2,
    },
  ],

  next24Hours: [
    {
      id: 'file-police-report',
      title: 'File a police report / online property loss report',
      description: 'Obtain a Police Complaint Number (FIR / Property Loss Record) containing your IMEI number.',
      whyItMatters: 'Necessary for insurance claims and official IMEI blocking databases (e.g., CEIR in India, Central Equipment Identity Register).',
      priority: 1,
    },
    {
      id: 'block-imei',
      title: 'Block IMEI via government portal (if applicable)',
      description: 'Submit your police report copy and IMEI to your national telecom registry (e.g. CEIR.gov.in or carrier IMEI blacklist).',
      priority: 2,
    },
    {
      id: 'replace-sim',
      title: 'Obtain replacement physical SIM / eSIM',
      description: 'Visit your mobile operator store with government ID to restore your mobile phone number.',
      priority: 3,
    },
  ],

  next7Days: [
    {
      id: 'reconfigure-2fa',
      title: 'Re-establish 2FA authenticator apps on your new device',
      description: 'Restore Google Authenticator / Authy from cloud backup or use saved offline recovery keys.',
      priority: 1,
    },
    {
      id: 'claim-insurance',
      title: 'Submit insurance claim for device loss/theft',
      description: 'Provide your purchase invoice, police report number, and IMEI block proof to your device insurer.',
      priority: 2,
    },
  ],

  requiredInformation: [
    { id: 'imei', item: 'IMEI Number (15 digits)', reason: 'Needed to block device hardware network access and file police reports.', example: 'Found on original box, invoice, or carrier account profile.' },
    { id: 'serial', item: 'Device Serial Number', reason: 'Needed for Apple/Google warranty and proof of ownership.' },
    { id: 'carrier-details', item: 'Mobile Account Number & PIN', reason: 'Needed when requesting immediate SIM suspension.' },
  ],

  officialActions: [
    {
      id: 'apple-find',
      title: 'Apple iCloud Find My Device',
      description: 'Official portal to locate, play sound, lock, or remote erase iPhone / iPad.',
      destinationName: 'iCloud Find My',
      url: 'https://www.icloud.com/find',
      verifiedDate: '2026-08-01',
      sourceName: 'Apple Inc.',
    },
    {
      id: 'google-find',
      title: 'Google Find My Device',
      description: 'Official portal to track and secure Android smartphones and tablets.',
      destinationName: 'Google Find My Device',
      url: 'https://www.google.com/android/find',
      verifiedDate: '2026-08-01',
      sourceName: 'Google LLC',
    },
    {
      id: 'ceir-portal',
      title: 'CEIR Telecom Device Blocking (India)',
      description: 'Central Equipment Identity Register to block stolen mobile devices nationwide.',
      destinationName: 'CEIR Official Portal',
      url: 'https://ceir.gov.in',
      verifiedDate: '2026-07-20',
      region: 'India',
      sourceName: 'Department of Telecommunications',
    },
  ],

  commonlyForgotten: [
    {
      id: 'authenticator-codes',
      title: 'Authenticator App Backup Access',
      description: 'Check if you saved 2FA backup codes in printable PDF format or password manager.',
      priority: 1,
    },
    {
      id: 'banking-sms-alerts',
      title: 'Notify relatives not to respond to urgent money requests from your number',
      description: 'Scammers frequently message recent WhatsApp contacts asking for emergency money transfers.',
      priority: 2,
    },
  ],

  commonMistakes: [
    'Removing the device from Find My account (disables activation lock so thieves can resell it).',
    'Clicking SMS links claiming "Your iPhone was located at 123 Main St" that ask for your password.',
    'Delaying SIM card blocking, giving thieves time to intercept SMS OTPs for bank logins.',
  ],

  relatedEmergencies: [
    { slug: 'card-stolen', title: 'My card was stolen', reason: 'If your wallet was with your phone.', severity: 'critical' },
    { slug: 'account-hacked', title: 'My account was hacked', reason: 'If suspicious activity occurred after losing phone.', severity: 'critical' },
    { slug: 'upi-scam', title: 'I think I was scammed', reason: 'If phone loss involved unauthorized payment transfers.', severity: 'high' },
  ],

  sources: [
    { name: 'Apple Official Support - If your iPhone is lost or stolen', url: 'https://support.apple.com/en-us/HT201472' },
    { name: 'Google Safety Center - Find, lock, or erase a lost Android device', url: 'https://support.google.com/accounts/answer/6160491' },
  ],
};
