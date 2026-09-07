import { EmergencyScenario } from '@/types/emergency';

export const dataBreachPersonalScenario: EmergencyScenario = {
  id: 'data-breach-personal',
  slug: 'data-breach-personal',
  title: 'My private files or sensitive data was leaked / published',
  shortDescription: 'Revoke public link sharing, request search engine URL de-indexing, and contain exposure of sensitive files.',
  reassuringMessage: 'Accidentally making private files or data public requires immediate access revocation and search index removal. Follow these steps to contain the leak.',
  category: 'digital',
  severity: 'critical',
  iconName: 'ShieldAlert',
  lastVerified: '2026-08-20',

  questions: [],

  immediateActions: [
    {
      id: 'revoke-public-link',
      title: 'Revoke public link access & switch permissions to Private',
      description: 'Open the cloud drive (Google Drive, Dropbox, OneDrive, AWS S3) or publishing site and immediately set access to "Restricted / Private".',
      whyItMatters: 'Instantly stops any new visitor from viewing or downloading the exposed document.',
      priority: 1,
    },
    {
      id: 'request-google-removal',
      title: 'Submit urgent removal request to Google Search & Bing',
      description: 'Use the Google Remove Select Personally Identifiable Info (PII) tool to request cache deletion of the published URL.',
      whyItMatters: 'Prevents search engines from serving cached copies or thumbnails of sensitive data in web search results.',
      priority: 2,
    },
  ],

  warnings: [
    'Do not delete the original document file if you need to inspect access logs or audit who downloaded it.',
    'Beware of extortion emails claiming "We have downloaded your leaked file"—verify claims before communicating.',
  ],

  next30Minutes: [
    {
      id: 'audit-download-logs',
      title: 'Inspect cloud access / download logs',
      description: 'Check Google Workspace or cloud admin logs to see how many IP addresses accessed or downloaded the link while public.',
      priority: 1,
    },
  ],

  next24Hours: [
    {
      id: 'rotate-exposed-credentials',
      title: 'Rotate any passwords or API keys contained in the leaked file',
      description: 'If the leaked document contained passwords, secret keys, or financial numbers, change those credentials immediately.',
      priority: 1,
    },
  ],

  next7Days: [
    {
      id: 'notify-affected-parties',
      title: 'Notify affected individuals (if personal data of others was exposed)',
      description: 'If the file contained private information of clients, friends, or family, inform them transparently as required by privacy laws (GDPR/DPDP).',
      priority: 1,
    },
  ],

  requiredInformation: [
    { id: 'leaked-url', item: 'Exposed Public URL', reason: 'Needed to submit search engine cache de-indexing requests.' },
  ],

  officialActions: [
    {
      id: 'google-pii-removal',
      title: 'Google Search Personal Data Removal Portal',
      description: 'Official portal to request removal of sensitive personal information from Google Search.',
      destinationName: 'Google Removal Portal',
      url: 'https://support.google.com/websearch/troubleshooter/3111061',
      verifiedDate: '2026-08-01',
      sourceName: 'Google LLC',
    },
  ],

  commonlyForgotten: [
    { id: 'web-archive-take-down', title: 'Check Wayback Machine / Internet Archive', description: 'Submit a takedown request to archive.org if the page was crawled.', priority: 1 },
  ],

  commonMistakes: [
    'Leaving credentials active after exposing a file containing plain-text passwords or secret keys.',
  ],

  relatedEmergencies: [
    { slug: 'account-hacked', title: 'My account was hacked', reason: 'If leak resulted from account takeover.', severity: 'critical' },
    { slug: 'email-compromised', title: 'Email compromised', reason: 'If email account was involved.', severity: 'high' },
  ],

  sources: [
    { name: 'Google Search Help - Remove sensitive personal information', url: 'https://support.google.com/websearch' },
  ],
};
