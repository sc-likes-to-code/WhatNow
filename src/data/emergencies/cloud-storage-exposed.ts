import { EmergencyScenario } from '@/types/emergency';

export const cloudStorageExposedScenario: EmergencyScenario = {
  id: 'cloud-storage-exposed',
  slug: 'cloud-storage-exposed',
  title: 'My cloud storage folder (Google Drive/Dropbox/OneDrive) was made public',
  shortDescription: 'Audit cloud folder sharing permissions, switch access to private, and review access logs.',
  reassuringMessage: 'Cloud storage link exposure can be corrected immediately by changing directory permissions back to Restricted.',
  category: 'digital',
  severity: 'high',
  iconName: 'ShieldAlert',
  lastVerified: '2026-08-20',

  questions: [],

  immediateActions: [
    {
      id: 'change-sharing-restricted',
      title: 'Change link sharing permissions to "Restricted / Off"',
      description: 'Open Google Drive / Dropbox / OneDrive folder settings and select "Restricted - Only people with access can open".',
      whyItMatters: 'Immediately cuts off access for anyone holding the shared public URL.',
      priority: 1,
    },
    {
      id: 'stop-public-publishing',
      title: 'Unpublish web directory / public folder',
      description: 'If published via Google Sites or web hosting, disable the public deployment.',
      priority: 2,
    },
  ],

  warnings: [
    'Do not delete the cloud folder before reviewing sharing audit logs.',
  ],

  next30Minutes: [
    {
      id: 'audit-workspace-admin-logs',
      title: 'Inspect Workspace Audit Log / Sharing History',
      description: 'Review admin logs to see which external email accounts or IP addresses viewed or downloaded files.',
      priority: 1,
    },
  ],

  next24Hours: [
    {
      id: 'rotate-contained-secrets',
      title: 'Rotate any passwords or API keys stored inside the folder',
      description: 'Change credentials for any server keys, passwords, or documents contained within the public folder.',
      priority: 1,
    },
  ],

  next7Days: [
    {
      id: 'enforce-dlp-policies',
      title: 'Enforce Data Loss Prevention (DLP) sharing rules',
      description: 'Enable admin warnings whenever files containing sensitive numbers are shared externally.',
      priority: 1,
    },
  ],

  requiredInformation: [
    { id: 'folder-url', item: 'Shared Folder URL', reason: 'Needed to check web cache status.' },
  ],

  officialActions: [
    {
      id: 'google-drive-security',
      title: 'Google Drive File Sharing Security Guide',
      description: 'Official guide on managing external file sharing permissions.',
      destinationName: 'Google Drive Help',
      url: 'https://support.google.com/drive/answer/2494822',
      verifiedDate: '2026-08-01',
      sourceName: 'Google LLC',
    },
  ],

  commonlyForgotten: [
    { id: 'shared-drives-audit', title: 'Audit Shared Drives and Team Folders', description: 'Check that subfolders inherit restricted permissions.', priority: 1 },
  ],

  commonMistakes: [
    'Leaving "Anyone with the link can view" active on root company directories.',
  ],

  relatedEmergencies: [
    { slug: 'data-breach-personal', title: 'Data breach / leak', reason: 'If files contained confidential data.', severity: 'critical' },
  ],

  sources: [
    { name: 'Google Drive Support - Stop, limit, or change sharing', url: 'https://support.google.com/drive' },
  ],
};
