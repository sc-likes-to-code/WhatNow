import { EmergencyScenario } from '@/types/emergency';

export const birthCertificateLostScenario: EmergencyScenario = {
  id: 'birth-certificate-lost',
  slug: 'birth-certificate-lost',
  title: 'I lost my birth certificate or vital records',
  shortDescription: 'Request an official certified copy of your birth certificate from your municipal or state vital statistics registrar.',
  reassuringMessage: 'Vital statistics departments maintain permanent digital records of birth registrations, making certified copy re-issuance straightforward.',
  category: 'documents',
  severity: 'moderate',
  iconName: 'FileText',
  lastVerified: '2026-08-20',

  questions: [],

  immediateActions: [
    {
      id: 'locate-registration-details',
      title: 'Gather birth registration details & place of birth',
      description: 'Note your exact birth registration number, full legal name at birth, parent names, hospital, and municipal district.',
      whyItMatters: 'Vital records searches require exact municipal registry parameters.',
      priority: 1,
    },
    {
      id: 'apply-vital-records',
      title: 'Apply for certified copy at Municipal / State Registry',
      description: 'Submit an online or in-person application to the Civil Registration System (CRS) or Department of Health Vital Statistics.',
      whyItMatters: 'Only government-issued certified copies with official embossed seals are valid for passports and visas.',
      priority: 2,
    },
  ],

  warnings: [
    'Do not laminate original vital record documents if prohibited by local issuing authorities.',
    'Do not use uncertified photocopies for passport or visa applications.',
  ],

  next30Minutes: [
    {
      id: 'check-digital-vault',
      title: 'Check DigiLocker or digital document vault',
      description: 'Verify if a digital birth certificate is already stored in your verified government wallet.',
      priority: 1,
    },
  ],

  next24Hours: [
    {
      id: 'pay-certification-fee',
      title: 'Pay official duplicate copy processing fee',
      description: 'Complete the government fee payment for physical certified copy delivery.',
      priority: 1,
    },
  ],

  next7Days: [
    {
      id: 'receive-vital-record',
      title: 'Collect certified birth certificate and store securely',
      description: 'Store your new certified birth record in a fireproof document pouch.',
      priority: 1,
    },
  ],

  requiredInformation: [
    { id: 'birth-reg-no', item: 'Birth Registration Certificate Number', reason: 'Required to look up municipal records.' },
  ],

  officialActions: [
    {
      id: 'crs-portal',
      title: 'Civil Registration System (CRS)',
      description: 'Official government portal for birth and death certificate issuance.',
      destinationName: 'CRS Org Portal',
      url: 'https://crsorgi.gov.in',
      verifiedDate: '2026-08-01',
      sourceName: 'Registrar General of India',
    },
  ],

  commonlyForgotten: [
    { id: 'apostille-needs', title: 'Request apostille / legalisation if travelling abroad', description: 'If needed for foreign visa processing, request apostille attestation.', priority: 1 },
  ],

  commonMistakes: [
    'Applying at the wrong municipal district office where the birth was not originally registered.',
  ],

  relatedEmergencies: [
    { slug: 'document-lost', title: 'I lost an important document', reason: 'General document loss guidance.', severity: 'moderate' },
  ],

  sources: [
    { name: 'Civil Registration System Official Portal', url: 'https://crsorgi.gov.in' },
  ],
};
