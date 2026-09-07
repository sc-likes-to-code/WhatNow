import { EmergencyScenario } from '@/types/emergency';

export const documentLostScenario: EmergencyScenario = {
  id: 'document-lost',
  slug: 'document-lost',
  title: 'I lost an important document or ID',
  shortDescription: 'Report lost driver licenses, social security cards, birth certificates, or deeds, and obtain official replacements.',
  reassuringMessage: 'Take a calm step back. Physical documents can always be replaced by issuing authorities once identity is confirmed.',
  category: 'documents',
  severity: 'high',
  iconName: 'FileText',
  lastVerified: '2026-08-10',

  questions: [
    {
      id: 'doc-category',
      question: 'What document was lost or stolen?',
      choices: [
        { id: 'license', label: 'Driver License / State ID' },
        { id: 'tax-id', label: 'SSN / PAN / National Identity Card' },
        { id: 'deed-cert', label: 'Birth Certificate / Property Deed / Marriage License' },
      ],
    },
  ],

  immediateActions: [
    {
      id: 'file-lost-property-report',
      title: 'File an online Lost Property Police Report',
      description: 'Obtain an official police case number recording the loss of identity documents.',
      whyItMatters: 'Establishes a legal record in case someone attempts identity theft or loan fraud using your stolen document.',
      priority: 1,
    },
    {
      id: 'freeze-credit-bureaus',
      title: 'Place a Fraud Alert on major Credit Bureaus',
      description: 'Contact Equifax, Experian, TransUnion (USA) or CIBIL / Experian (India) to place a free initial fraud alert.',
      priority: 2,
    },
  ],

  warnings: [
    "Don't use third-party paid 'document replacement' websites charging $50-$100 fees—only use official government department websites (.gov).",
  ],

  next30Minutes: [
    {
      id: 'check-digital-vaults',
      title: 'Check digital document lockers (DigiLocker / Apple Wallet / State DMV App)',
      description: 'Access legally valid digital copies stored on official government mobile apps.',
      priority: 1,
    },
  ],

  next24Hours: [
    {
      id: 'apply-dmv-replacement',
      title: 'Order replacement license/ID on DMV / Transport portal',
      description: 'Log into your state driver services website to order a duplicate license delivered by mail.',
      priority: 1,
    },
  ],

  next7Days: [
    {
      id: 'request-certified-vital-record',
      title: 'Request certified copy from Vital Statistics Office',
      description: 'Order duplicate birth or marriage certificate from official state vital records registry.',
      priority: 1,
    },
  ],

  requiredInformation: [
    { id: 'doc-number', item: 'Document Number (if recorded in records)', reason: 'Speeds up verification on state databases.' },
    { id: 'police-ack', item: 'Police Complaint Acknowledgment Copy', reason: 'Waives duplicate issue fees in some jurisdictions.' },
  ],

  officialActions: [
    {
      id: 'usa-gov-replace-docs',
      title: 'USA.gov Official Document Replacement Guide',
      description: 'Federal guide for replacing lost US vital records, SSN, and licenses.',
      destinationName: 'USA.gov Document Guide',
      url: 'https://www.usa.gov/replace-vital-documents',
      verifiedDate: '2026-08-01',
      region: 'USA',
      sourceName: 'US Government',
    },
    {
      id: 'digilocker-india',
      title: 'DigiLocker Official Portal (India)',
      description: 'Ministry of Electronics & IT digital document access.',
      destinationName: 'DigiLocker Portal',
      url: 'https://www.digilocker.gov.in',
      verifiedDate: '2026-08-01',
      region: 'India',
      sourceName: 'Government of India',
    },
  ],

  commonlyForgotten: [
    {
      id: 'freeze-credit-file',
      title: 'Freeze Credit File at Credit Bureaus',
      description: 'Completely blocks new credit account openings.',
      priority: 1,
    },
  ],

  commonMistakes: [
    'Paying fraudulent middleman sites for free government replacement forms.',
  ],

  relatedEmergencies: [
    { slug: 'passport-lost', title: 'I lost my passport', reason: 'If passport was lost alongside ID.', severity: 'critical' },
    { slug: 'driving-licence-expired', title: "My driver's license expired", reason: 'If renewal is needed.', severity: 'moderate' },
  ],

  sources: [
    { name: 'USA.gov Official Document Replacement', url: 'https://www.usa.gov' },
  ],
};
