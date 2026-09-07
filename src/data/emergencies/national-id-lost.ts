import { EmergencyScenario } from '@/types/emergency';

export const nationalIdLostScenario: EmergencyScenario = {
  id: 'national-id-lost',
  slug: 'national-id-lost',
  title: 'I lost my national ID / Aadhaar / SSN card',
  shortDescription: 'Lock biometric data, freeze e-KYC authentication, and request a duplicate national identification document.',
  reassuringMessage: 'Losing a primary national ID card requires swift identity protection, but locking your biometric authentication prevents unauthorized financial or telecommunication registrations.',
  category: 'documents',
  severity: 'high',
  iconName: 'FileText',
  lastVerified: '2026-08-20',

  questions: [
    {
      id: 'id-type',
      question: 'Which national identity card was lost?',
      subtitle: 'Different identification authorities provide specific lock & duplicate request portals.',
      choices: [
        { id: 'aadhaar', label: 'Aadhaar Card (India)', note: 'Use UIDAI portal or mAadhaar app to lock biometrics & Aadhaar number.' },
        { id: 'ssn-national', label: 'SSN / National ID Card', note: 'Contact your national identity registry to flag lost status.' },
      ],
    },
  ],

  immediateActions: [
    {
      id: 'lock-biometrics',
      title: 'Lock biometrics & e-KYC authentication',
      description: 'Log into your national ID portal (e.g., UIDAI for Aadhaar) and enable Biometric Lock and Virtual ID mode.',
      whyItMatters: 'Prevents identity thieves from using your lost ID number for SIM card registration or unauthorized bank account opening.',
      priority: 1,
    },
    {
      id: 'file-loss-report',
      title: 'File an online lost document report',
      description: 'Submit a lost property declaration on your police department online portal to receive an official Loss Report acknowledgement.',
      whyItMatters: 'Establishes legal proof of the exact time your document went missing in case fraudulent activity occurs later.',
      priority: 2,
    },
  ],

  warnings: [
    'Do not share your full national ID number on social media or public online forums.',
    'Beware of fraudulent third-party agencies charging fees to "locate" your lost ID card.',
  ],

  next30Minutes: [
    {
      id: 'check-linked-banks',
      title: 'Check linked bank accounts & credit reports',
      description: 'Ensure no unauthorized credit inquiries or bank account openings were attempted using your ID number.',
      priority: 1,
    },
  ],

  next24Hours: [
    {
      id: 'order-reprint',
      title: 'Order official PVC / replacement ID card',
      description: 'Request a duplicate PVC physical card download/reprint from the official government identity portal.',
      priority: 1,
    },
  ],

  next7Days: [
    {
      id: 'update-digilocker',
      title: 'Verify digital ID wallet documents',
      description: 'Ensure your official digital document wallet (e.g. DigiLocker) reflects valid verified credentials.',
      priority: 1,
    },
  ],

  requiredInformation: [
    { id: 'id-number', item: '12-digit National ID / Aadhaar Number', reason: 'Needed to authenticate and order duplicate card.' },
  ],

  officialActions: [
    {
      id: 'uidai-portal',
      title: 'Official UIDAI Aadhaar Portal',
      description: 'Lock biometrics, generate Virtual ID, and order PVC card reprint.',
      destinationName: 'UIDAI Official Portal',
      url: 'https://myaadhaar.uidai.gov.in',
      verifiedDate: '2026-08-01',
      sourceName: 'Unique Identification Authority of India',
    },
  ],

  commonlyForgotten: [
    { id: 'notify-employer', title: 'Inform HR/Employer if ID was registered for payroll', description: 'Update payroll compliance if ID card replacement changes registered details.', priority: 1 },
  ],

  commonMistakes: [
    'Not locking biometric authentication after losing a physical Aadhaar or smart ID card.',
  ],

  relatedEmergencies: [
    { slug: 'wallet-lost', title: 'I lost my wallet', reason: 'If your national ID was inside a lost wallet.', severity: 'high' },
    { slug: 'identity-theft', title: 'Someone stole my identity', reason: 'If suspicious accounts were opened in your name.', severity: 'critical' },
  ],

  sources: [
    { name: 'UIDAI Official Guidelines on Lost Aadhaar', url: 'https://uidai.gov.in' },
  ],
};
