import { EmergencyScenario } from '@/types/emergency';

export const laptopStolenScenario: EmergencyScenario = {
  id: 'laptop-stolen',
  slug: 'laptop-stolen',
  title: 'My laptop was stolen',
  shortDescription: 'Lock or wipe your stolen MacBook or Windows computer, revoke stored browser passwords, and report the theft.',
  reassuringMessage: 'Stay calm. If your disk was encrypted (FileVault or BitLocker), your personal files are protected even if someone has physical access to the device.',
  category: 'personal',
  severity: 'high',
  iconName: 'Laptop',
  lastVerified: '2026-08-10',

  questions: [
    {
      id: 'os-type',
      question: 'Is it a MacBook (macOS) or Windows PC?',
      choices: [
        { id: 'mac', label: 'MacBook / macOS' },
        { id: 'windows', label: 'Windows PC' },
      ],
    },
  ],

  immediateActions: [
    {
      id: 'remote-lock-wipe',
      title: 'Remote Lock or Erase via iCloud or Microsoft Find My',
      description: 'Log into icloud.com/find or account.microsoft.com/devices to lock your laptop and display a contact message.',
      priority: 1,
    },
    {
      id: 'revoke-browser-sync',
      title: 'Revoke Chrome / Safari / Edge saved passwords sync',
      description: 'Change your Google / Apple / Microsoft account password immediately. Choose "Sign out on all devices".',
      whyItMatters: 'Prevents anyone who bypasses your laptop login from using saved auto-fill passwords for your accounts.',
      priority: 2,
    },
    {
      id: 'revoke-ssh-keys',
      title: 'Revoke SSH keys and GitHub / AWS tokens',
      description: 'Remove SSH keys and developer tokens generated on the stolen laptop from GitHub, GitLab, AWS, and server SSH authorized_keys.',
      priority: 3,
    },
  ],

  warnings: [
    "Don't unregister your device from your Apple ID or Microsoft Account until you have triggered a remote wipe.",
  ],

  next30Minutes: [
    {
      id: 'notify-employer',
      title: 'Inform your company IT / Security department (if work laptop)',
      description: 'Work laptops must be reported to IT security immediately for corporate network key revocation.',
      priority: 1,
    },
  ],

  next24Hours: [
    {
      id: 'file-police-report-serial',
      title: 'File police complaint with laptop Serial Number',
      description: 'Provide serial number and purchase receipt to local police to get a theft report.',
      priority: 1,
    },
  ],

  next7Days: [
    {
      id: 'insurance-claim-laptop',
      title: 'Submit homeowners or renters insurance claim',
      description: 'File claim with police report copy for property theft coverage.',
      priority: 1,
    },
  ],

  requiredInformation: [
    { id: 'serial-number', item: 'Laptop Serial Number', reason: 'Critical for police report and pawn shop property matches.', example: 'Found on original box, purchase invoice, or Apple ID / Microsoft device portal.' },
  ],

  officialActions: [
    {
      id: 'apple-mac-find',
      title: 'Apple Find My Mac',
      description: 'Official iCloud portal for Mac location and remote erase.',
      destinationName: 'iCloud Find My',
      url: 'https://www.icloud.com/find',
      verifiedDate: '2026-08-01',
      sourceName: 'Apple Inc.',
    },
    {
      id: 'microsoft-device-find',
      title: 'Microsoft Find My Device',
      description: 'Official Microsoft portal to locate and lock Windows laptops.',
      destinationName: 'Microsoft Devices',
      url: 'https://account.microsoft.com/devices',
      verifiedDate: '2026-08-01',
      sourceName: 'Microsoft Corp.',
    },
  ],

  commonlyForgotten: [
    {
      id: 'cloud-drive-sync',
      title: 'Revoke OneDrive / Dropbox / Google Drive local sync tokens',
      description: 'Stops local sync of cloud files.',
      priority: 1,
    },
  ],

  commonMistakes: [
    'Assuming laptop login password protects web passwords saved in browser auto-fill without master password.',
  ],

  relatedEmergencies: [
    { slug: 'account-hacked', title: 'My account was hacked', reason: 'If browser credentials were accessed.', severity: 'critical' },
    { slug: 'phone-lost', title: 'I lost my phone', reason: 'If laptop and phone bag were taken together.', severity: 'high' },
  ],

  sources: [
    { name: 'Apple Support - If your Mac is lost or stolen', url: 'https://support.apple.com/en-us/HT204756' },
  ],
};
