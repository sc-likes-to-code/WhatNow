import { EmergencyScenario } from '@/types/emergency';
import { RecoveryPlan, RecoveryDocument, RecoveryDeadline, RecoveryFollowUp } from '@/types/recovery';

export const customRecoveryPlans: Record<string, RecoveryPlan> = {
  'passport-lost': {
    scenarioSlug: 'passport-lost',
    hasCustomRecoveryData: true,
    documents: [
      {
        id: 'passport-reissue-app',
        title: 'Reissue of Passport Application (Annexure F / Lost Declaration)',
        description: 'Official application for passport reissue due to loss or theft.',
        issuingAuthority: 'Passport Seva / Ministry of External Affairs',
        requirementLevel: 'REQUIRED',
        sourceId: 'passport-seva-india',
        actionUrl: 'https://passportindia.gov.in',
      },
      {
        id: 'police-fir-lost-report',
        title: 'Police FIR / Lost Document Report',
        description: 'Certified copy of police FIR or online lost report acknowledging passport loss.',
        issuingAuthority: 'Local Police Department',
        requirementLevel: 'REQUIRED',
      },
      {
        id: 'address-identity-proof',
        title: 'Proof of Identity & Address (Aadhaar / Voter ID / Utility Bill)',
        description: 'Supporting identification to establish identity and current address.',
        issuingAuthority: 'Government Authorities',
        requirementLevel: 'REQUIRED',
      },
    ],
    deadlines: [
      {
        id: 'police-report-deadline',
        title: 'File Police Lost Document Report',
        description: 'Report the loss to police as soon as discovered to prevent unauthorized identity misuse.',
        deadlineType: 'USER_DERIVED',
        userDerivedRule: 'Within 24 hours of noticing loss',
      },
      {
        id: 'passport-reissue-submission',
        title: 'Schedule Passport Seva Appointment',
        description: 'Apply for reissue online and book an appointment at the nearest PSK.',
        deadlineType: 'UNKNOWN_VARIABLE',
        sourceId: 'passport-seva-india',
        verificationNote: 'Processing times vary based on normal vs tatkaal scheme — verify on official portal.',
      },
    ],
    followUps: [
      {
        id: 'track-passport-status',
        actionTitle: 'Track Application Status',
        description: 'Monitor dispatch of reissued passport using the ARN tracking tool.',
        targetDepartment: 'Passport Seva Portal',
        isGenericFollowUp: false,
      },
      {
        id: 'update-visa-records',
        actionTitle: 'Update Active Visas / Travel Records',
        description: 'If you hold valid long-term visas, contact the respective foreign embassies regarding visa transfer procedures.',
        targetDepartment: 'Relevant Foreign Embassies',
        isGenericFollowUp: false,
      },
    ],
  },

  'passport-stolen': {
    scenarioSlug: 'passport-stolen',
    hasCustomRecoveryData: true,
    documents: [
      {
        id: 'police-fir-theft',
        title: 'Police FIR for Stolen Passport',
        description: 'Official FIR specifying theft details, date, and location.',
        issuingAuthority: 'Local Police Station',
        requirementLevel: 'REQUIRED',
      },
      {
        id: 'passport-reissue-app',
        title: 'Passport Reissue Application',
        description: 'Application for reissue under stolen passport category.',
        issuingAuthority: 'Passport Seva Portal',
        requirementLevel: 'REQUIRED',
        sourceId: 'passport-seva-india',
        actionUrl: 'https://passportindia.gov.in',
      },
    ],
    deadlines: [
      {
        id: 'file-fir-immediate',
        title: 'Immediate Police FIR Filing',
        description: 'File an FIR immediately to record stolen status and prevent illegal use.',
        deadlineType: 'USER_DERIVED',
        userDerivedRule: 'Immediately (within 12 hours)',
      },
      {
        id: 'embassy-notification',
        title: 'Passport Seva / Authority Registration',
        description: 'Report stolen passport number to prevent fraudulent international travel using your identity.',
        deadlineType: 'UNKNOWN_VARIABLE',
        sourceId: 'passport-seva-india',
      },
    ],
    followUps: [
      {
        id: 'retain-fir-copy',
        actionTitle: 'Keep Certified FIR Copies',
        description: 'Retain physical and digital copies of the FIR for identity verification during replacement.',
        targetDepartment: 'Police / Personal Records',
        isGenericFollowUp: false,
      },
    ],
  },

  'passport-lost-abroad': {
    scenarioSlug: 'passport-lost-abroad',
    hasCustomRecoveryData: true,
    documents: [
      {
        id: 'emergency-certificate-etd',
        title: 'Emergency Certificate (EC) or Emergency Travel Document (ETD)',
        description: 'One-way travel document issued by the embassy for urgent return travel home.',
        issuingAuthority: 'Indian Embassy / Consulate Abroad',
        requirementLevel: 'REQUIRED',
        sourceId: 'passport-seva-india',
      },
      {
        id: 'local-police-report-abroad',
        title: 'Local Police Loss Report',
        description: 'Official document from local foreign police verifying reported loss.',
        issuingAuthority: 'Local Foreign Police Station',
        requirementLevel: 'REQUIRED',
      },
    ],
    deadlines: [
      {
        id: 'embassy-contact-deadline',
        title: 'Contact Nearest Embassy / Consulate',
        description: 'Notify the embassy immediately to begin emergency travel document issuance.',
        deadlineType: 'USER_DERIVED',
        userDerivedRule: 'Same day (prior to scheduled flight)',
      },
      {
        id: 'police-report-abroad-deadline',
        title: 'Report to Local Police Abroad',
        description: 'Obtain a police report required by consular authorities for EC/ETD processing.',
        deadlineType: 'USER_DERIVED',
        userDerivedRule: 'Within 24 hours of loss',
      },
    ],
    followUps: [
      {
        id: 'apply-full-passport-home',
        actionTitle: 'Apply for Full Passport Reissue Upon Return Home',
        description: 'Emergency Certificates are valid for one-way return only; submit a fresh application upon arriving in your home country.',
        targetDepartment: 'Home Country Passport Authority',
        isGenericFollowUp: false,
      },
    ],
  },

  'card-lost': {
    scenarioSlug: 'card-lost',
    hasCustomRecoveryData: true,
    documents: [
      {
        id: 'replacement-card-request',
        title: 'Replacement Debit/Credit Card Request',
        description: 'Formal request to reissue a replacement payment card with a new card number.',
        issuingAuthority: 'Issuing Bank / Financial Institution',
        requirementLevel: 'REQUIRED',
      },
    ],
    deadlines: [
      {
        id: 'card-block-deadline',
        title: 'Immediate Card Block / Deactivation',
        description: 'Block the lost card immediately via mobile banking app, netbanking, or customer care.',
        deadlineType: 'USER_DERIVED',
        userDerivedRule: 'Immediately (within 30 minutes)',
      },
    ],
    followUps: [
      {
        id: 'update-auto-debits',
        actionTitle: 'Update Recurring Bills & Subscriptions',
        description: 'Once replacement card arrives, update card details on recurring utility, streaming, and biller accounts.',
        targetDepartment: 'Issuing Bank / Service Providers',
        isGenericFollowUp: false,
      },
    ],
  },

  'card-stolen': {
    scenarioSlug: 'card-stolen',
    hasCustomRecoveryData: true,
    documents: [
      {
        id: 'bank-dispute-form',
        title: 'Unauthorized Transaction Dispute Form',
        description: 'Official chargeback/dispute claim for transactions made after theft.',
        issuingAuthority: 'Issuing Bank Fraud Division',
        requirementLevel: 'REQUIRED',
        sourceId: 'cybercrime-india',
      },
    ],
    deadlines: [
      {
        id: 'dispute-filing-window',
        title: 'Report Fraudulent Transactions',
        description: 'Report unauthorized transactions to bank to limit financial liability under RBI / regulatory rules.',
        deadlineType: 'VERIFIED_FIXED',
        sourceId: 'cybercrime-india',
        fixedDeadline: 'Within 3 days of transaction for zero liability protection',
        verificationNote: 'Zero liability applies when reported within 3 days — verify exact bank policy.',
      },
    ],
    followUps: [
      {
        id: 'check-bank-statement',
        actionTitle: 'Review Account Statement Daily',
        description: 'Audit card statements for small micro-charges or test transactions made by unauthorized holders.',
        targetDepartment: 'Bank Netbanking / Statements',
        isGenericFollowUp: false,
      },
    ],
  },

  'phone-lost': {
    scenarioSlug: 'phone-lost',
    hasCustomRecoveryData: true,
    documents: [
      {
        id: 'imei-block-request',
        title: 'CEIR Mobile IMEI Block Registration',
        description: 'Registration to block lost phone IMEI across all national cellular networks.',
        issuingAuthority: 'Department of Telecommunications (CEIR)',
        requirementLevel: 'RECOMMENDED',
        sourceId: 'ceir-do-india',
        actionUrl: 'https://ceir.gov.in',
      },
      {
        id: 'duplicate-sim-request',
        title: 'Replacement / Duplicate SIM Application',
        description: 'Re-issue of SIM with identical mobile number.',
        issuingAuthority: 'Mobile Telecom Operator Store',
        requirementLevel: 'REQUIRED',
      },
    ],
    deadlines: [
      {
        id: 'session-revoke-deadline',
        title: 'Revoke Google / Apple Account Sessions',
        description: 'Sign out of active sessions remotely to secure email, photos, and saved passwords.',
        deadlineType: 'USER_DERIVED',
        userDerivedRule: 'Within 1-2 hours of loss',
      },
    ],
    followUps: [
      {
        id: 'restore-2fa-apps',
        actionTitle: 'Re-establish 2FA Authenticator Keys',
        description: 'Set up 2FA backup codes or re-bind authenticator apps on your new replacement device.',
        targetDepartment: 'Security Accounts (Google, Apple, Microsoft)',
        isGenericFollowUp: false,
      },
    ],
  },

  'phone-stolen': {
    scenarioSlug: 'phone-stolen',
    hasCustomRecoveryData: true,
    documents: [
      {
        id: 'stolen-phone-fir',
        title: 'Police Cyber/Stolen Device Complaint',
        description: 'Official police complaint copy required for IMEI blocking and SIM re-issuance.',
        issuingAuthority: 'Local Police Station / Police Portal',
        requirementLevel: 'REQUIRED',
        sourceId: 'ceir-do-india',
      },
    ],
    deadlines: [
      {
        id: 'sim-block-deadline',
        title: 'Block SIM Card via Telecom Operator',
        description: 'Prevent stolen SIM from receiving OTPs for banking or password resets.',
        deadlineType: 'USER_DERIVED',
        userDerivedRule: 'Immediately (within 1 hour)',
      },
    ],
    followUps: [
      {
        id: 'monitor-ceir-status',
        actionTitle: 'Monitor CEIR Unblock / Trace Status',
        description: 'If device is recovered by police, use CEIR portal to unblock IMEI.',
        targetDepartment: 'CEIR Portal',
        isGenericFollowUp: false,
      },
    ],
  },

  'sim-swap-compromised': {
    scenarioSlug: 'sim-swap-compromised',
    hasCustomRecoveryData: true,
    documents: [
      {
        id: 'sim-swap-fraud-report',
        title: 'Telecom & Cyber Crime Fraud Complaint',
        description: 'Official report of unauthorized SIM swap execution.',
        issuingAuthority: 'Telecom Operator & National Cyber Crime Portal',
        requirementLevel: 'REQUIRED',
        sourceId: 'cybercrime-india',
        actionUrl: 'https://cybercrime.gov.in',
      },
    ],
    deadlines: [
      {
        id: 'bank-freeze-deadline',
        title: 'Temporary Freeze of Netbanking & Financial Accounts',
        description: 'Notify bank immediately as attackers receive mobile OTPs during active SIM swap.',
        deadlineType: 'USER_DERIVED',
        userDerivedRule: 'Immediately (within minutes of signal loss)',
      },
    ],
    followUps: [
      {
        id: 'verify-sim-ownership',
        actionTitle: 'Verify Official Telecom Ownership Records',
        description: 'Visit operator retail store in person with government ID to reclaim phone number.',
        targetDepartment: 'Telecom Operator Retail Store',
        isGenericFollowUp: false,
      },
    ],
  },

  'account-hacked': {
    scenarioSlug: 'account-hacked',
    hasCustomRecoveryData: true,
    documents: [
      {
        id: 'account-recovery-form',
        title: 'Account Recovery & Compromise Appeal',
        description: 'Security identification submission to regain ownership of hacked account.',
        issuingAuthority: 'Service Provider (Google / Meta / Microsoft)',
        requirementLevel: 'REQUIRED',
      },
    ],
    deadlines: [
      {
        id: 'password-reset-all',
        title: 'Change Master Passwords & Revoke OAuth Tokens',
        description: 'Reset passwords on linked accounts and revoke active app permissions.',
        deadlineType: 'USER_DERIVED',
        userDerivedRule: 'Immediately',
      },
    ],
    followUps: [
      {
        id: 'check-forwarding-rules',
        actionTitle: 'Audit Email Filters & Auto-Forwarding Rules',
        description: 'Inspect email account settings for malicious auto-forwarding rules created by hackers.',
        targetDepartment: 'Email Service Provider',
        isGenericFollowUp: false,
      },
    ],
  },

  'bank-account-compromised': {
    scenarioSlug: 'bank-account-compromised',
    hasCustomRecoveryData: true,
    documents: [
      {
        id: 'cybercrime-1930-complaint',
        title: 'National Cyber Crime Financial Fraud Complaint (Ack No.)',
        description: 'Official incident acknowledgment from Helpline 1930 / Cyber Crime Portal.',
        issuingAuthority: 'National Cyber Crime Reporting Portal (I4C)',
        requirementLevel: 'REQUIRED',
        sourceId: 'cybercrime-india',
        actionUrl: 'https://cybercrime.gov.in',
      },
    ],
    deadlines: [
      {
        id: 'cybercrime-1930-golden-hour',
        title: 'Report to Cyber Fraud Helpline 1930',
        description: 'Reporting within the "Golden Hour" maximizes chance of freezing funds in destination accounts.',
        deadlineType: 'USER_DERIVED',
        userDerivedRule: 'Within 1-2 hours of incident (Golden Hour)',
        verificationNote: 'Prompt reporting to 1930 enables real-time transaction hold across bank networks.',
      },
    ],
    followUps: [
      {
        id: 'submit-written-dispute-bank',
        actionTitle: 'Submit Written Dispute to Home Branch',
        description: 'Provide police complaint acknowledgment copy to home branch for formal investigation.',
        targetDepartment: 'Bank Branch Manager / Nodal Officer',
        isGenericFollowUp: false,
      },
    ],
  },

  'phishing-link-clicked': {
    scenarioSlug: 'phishing-link-clicked',
    hasCustomRecoveryData: true,
    documents: [],
    deadlines: [
      {
        id: 'credential-reset-deadline',
        title: 'Change Credentials Disclosed on Phishing Page',
        description: 'Change passwords immediately for any accounts entered into the phishing site.',
        deadlineType: 'USER_DERIVED',
        userDerivedRule: 'Immediately (within 15 minutes)',
      },
    ],
    followUps: [
      {
        id: 'run-antivirus-scan',
        actionTitle: 'Run Full Device Malware & Antivirus Scan',
        description: 'If files/attachments were downloaded from the link, scan device for keyloggers or trojans.',
        targetDepartment: 'Device Security Software',
        isGenericFollowUp: false,
      },
    ],
  },

  'car-accident': {
    scenarioSlug: 'car-accident',
    hasCustomRecoveryData: true,
    documents: [
      {
        id: 'motor-insurance-claim-form',
        title: 'Motor Insurance Claim Application',
        description: 'Formal claim filing for vehicle damages or third-party liability.',
        issuingAuthority: 'Auto Insurance Company',
        requirementLevel: 'REQUIRED',
      },
      {
        id: 'accident-fir-spot-memo',
        title: 'Police Accident FIR / Spot Panchnama',
        description: 'Official police document detailing vehicle accident scene, injuries, and property damage.',
        issuingAuthority: 'Traffic / Local Police',
        requirementLevel: 'REQUIRED',
      },
    ],
    deadlines: [
      {
        id: 'insurance-intimation-deadline',
        title: 'Intimate Insurance Provider of Accident',
        description: 'Notify insurance company of accident before moving vehicle for repairs.',
        deadlineType: 'USER_DERIVED',
        userDerivedRule: 'Within 24-48 hours of accident',
        verificationNote: 'Check your specific motor insurance policy for exact claim window limits.',
      },
    ],
    followUps: [
      {
        id: 'surveyor-inspection',
        actionTitle: 'Coordinate Cashless / Surveyor Inspection',
        description: 'Schedule insurance surveyor inspection at authorized garage.',
        targetDepartment: 'Insurance Surveyor & Authorized Garage',
        isGenericFollowUp: false,
      },
    ],
  },

  'luggage-stolen': {
    scenarioSlug: 'luggage-stolen',
    hasCustomRecoveryData: true,
    documents: [
      {
        id: 'property-irregularity-report',
        title: 'Property Irregularity Report (PIR)',
        description: 'Official airline claim document for mishandled or stolen baggage.',
        issuingAuthority: 'Airline Baggage Services Desk',
        requirementLevel: 'REQUIRED',
      },
    ],
    deadlines: [
      {
        id: 'pir-filing-deadline',
        title: 'File Property Irregularity Report (PIR) at Airport',
        description: 'Must be filed before leaving the airport arrival hall.',
        deadlineType: 'USER_DERIVED',
        userDerivedRule: 'Before exiting airport arrival area',
      },
    ],
    followUps: [
      {
        id: 'travel-insurance-claim',
        actionTitle: 'File Travel Insurance Baggage Claim',
        description: 'Submit PIR copy and contents receipts to travel insurer for baggage loss reimbursement.',
        targetDepartment: 'Travel Insurance Provider',
        isGenericFollowUp: false,
      },
    ],
  },

  'vehicle-stolen': {
    scenarioSlug: 'vehicle-stolen',
    hasCustomRecoveryData: true,
    documents: [
      {
        id: 'vehicle-theft-fir',
        title: 'Police FIR for Stolen Vehicle',
        description: 'Official FIR filed under vehicle theft charges.',
        issuingAuthority: 'Local Police Station',
        requirementLevel: 'REQUIRED',
      },
      {
        id: 'rto-theft-intimation',
        title: 'RTO Vehicle Theft Intimation (Form 28/29/30)',
        description: 'Notice to Regional Transport Office to register stolen status on vehicle database.',
        issuingAuthority: 'Regional Transport Office (RTO)',
        requirementLevel: 'REQUIRED',
      },
    ],
    deadlines: [
      {
        id: 'theft-fir-deadline',
        title: 'Immediate FIR Filing for Vehicle Theft',
        description: 'Prompt filing is mandatory for insurance processing and vehicle blacklist registration.',
        deadlineType: 'USER_DERIVED',
        userDerivedRule: 'Within 24 hours of theft discovery',
      },
    ],
    followUps: [
      {
        id: 'untraced-report-insurance',
        actionTitle: 'Obtain Final Untraced Report from Police',
        description: 'If vehicle is not recovered after police investigation window, request Untraced Report for insurance settlement.',
        targetDepartment: 'Police Department & Insurer',
        isGenericFollowUp: false,
      },
    ],
  },

  'home-burglary': {
    scenarioSlug: 'home-burglary',
    hasCustomRecoveryData: true,
    documents: [
      {
        id: 'burglary-fir-panchnama',
        title: 'Burglary Police FIR & Spot Panchnama List',
        description: 'Certified FIR and detailed inventory of stolen valuables verified by police.',
        issuingAuthority: 'Local Police Station',
        requirementLevel: 'REQUIRED',
      },
      {
        id: 'home-insurance-claim',
        title: 'Home / Property Insurance Claim Form',
        description: 'Claim form for stolen home contents and structural break-in damage.',
        issuingAuthority: 'Home Insurance Provider',
        requirementLevel: 'REQUIRED',
      },
    ],
    deadlines: [
      {
        id: 'do-not-disturb-scene',
        title: 'Do Not Disturb Crime Scene & Call Police',
        description: 'Preserve fingerprints and physical evidence until forensic police team inspects.',
        deadlineType: 'USER_DERIVED',
        userDerivedRule: 'Immediately (do not touch disturbed items)',
      },
    ],
    followUps: [
      {
        id: 'secure-locks-repair',
        actionTitle: 'Repair Broken Locks & Secure Doors/Windows',
        description: 'Replace compromised locks and reinforce entry points.',
        targetDepartment: 'Locksmith & Security Provider',
        isGenericFollowUp: false,
      },
    ],
  },

  'driver-licence-lost': {
    scenarioSlug: 'driver-licence-lost',
    hasCustomRecoveryData: true,
    documents: [
      {
        id: 'duplicate-dl-app',
        title: 'Application for Duplicate Driving Licence (Form LLD)',
        description: 'Official application submitted to issuing RTO for duplicate licence.',
        issuingAuthority: 'Regional Transport Office (RTO / Parivahan)',
        requirementLevel: 'REQUIRED',
      },
      {
        id: 'dl-lost-police-report',
        title: 'Police Lost Document Report / Affidavit',
        description: 'Police report confirming lost status of driving licence.',
        issuingAuthority: 'Local Police / Notary',
        requirementLevel: 'REQUIRED',
      },
    ],
    deadlines: [
      {
        id: 'dl-duplicate-application',
        title: 'Submit Duplicate DL Request Online',
        description: 'Apply via Parivahan / local transport portal to receive digital / physical replacement.',
        deadlineType: 'UNKNOWN_VARIABLE',
        verificationNote: 'Check Parivahan portal for state-specific processing times.',
      },
    ],
    followUps: [
      {
        id: 'mparivahan-digital-dl',
        actionTitle: 'Access Digital Licence via mParivahan / DigiLocker',
        description: 'Use official government wallet apps to display valid digital driving licence while replacement physical card processes.',
        targetDepartment: 'DigiLocker / Parivahan',
        isGenericFollowUp: false,
      },
    ],
  },

  'national-id-lost': {
    scenarioSlug: 'national-id-lost',
    hasCustomRecoveryData: true,
    documents: [
      {
        id: 'eaadhaar-reprint-request',
        title: 'Order Aadhaar PVC Card / e-Aadhaar Download',
        description: 'Official reprint request or digital PDF download using registered mobile OTP.',
        issuingAuthority: 'UIDAI (Unique Identification Authority of India)',
        requirementLevel: 'REQUIRED',
        actionUrl: 'https://uidai.gov.in',
      },
    ],
    deadlines: [
      {
        id: 'lock-biometrics-aadhaar',
        title: 'Lock Aadhaar Biometrics Online',
        description: 'Lock fingerprint and iris biometrics via mAadhaar app to prevent unauthorized authentication attempts.',
        deadlineType: 'USER_DERIVED',
        userDerivedRule: 'Same day',
      },
    ],
    followUps: [
      {
        id: 'verify-aadhaar-history',
        actionTitle: 'Check Authentication History',
        description: 'Review recent Aadhaar authentication logs on UIDAI portal to confirm no unauthorized checks took place.',
        targetDepartment: 'UIDAI Portal',
        isGenericFollowUp: false,
      },
    ],
  },

  'investment-scam': {
    scenarioSlug: 'investment-scam',
    hasCustomRecoveryData: true,
    documents: [
      {
        id: 'cybercrime-scam-dossier',
        title: 'Cyber Crime Scam Evidence Dossier',
        description: 'Compiled record of payment transaction receipts, WhatsApp/Telegram chats, bank statements, and scam web links.',
        issuingAuthority: 'Self-Compiled / Cyber Crime Portal',
        requirementLevel: 'REQUIRED',
        sourceId: 'cybercrime-india',
        actionUrl: 'https://cybercrime.gov.in',
      },
    ],
    deadlines: [
      {
        id: 'cybercrime-investment-report',
        title: 'File Financial Fraud Complaint (1930 / cybercrime.gov.in)',
        description: 'Report scam accounts immediately to enable banking system freeze.',
        deadlineType: 'USER_DERIVED',
        userDerivedRule: 'Within 24 hours',
      },
    ],
    followUps: [
      {
        id: 'sebi-rbi-complaint',
        actionTitle: 'File Complaint with Financial Regulators (SEBI SCORES / RBI Ombudsman)',
        description: 'If fraudulent entity claimed to be a regulated broker or fund, notify financial market regulators.',
        targetDepartment: 'SEBI SCORES / RBI Ombudsman',
        isGenericFollowUp: false,
      },
    ],
  },

  'online-shopping-scam': {
    scenarioSlug: 'online-shopping-scam',
    hasCustomRecoveryData: true,
    documents: [
      {
        id: 'shopping-dispute-evidence',
        title: 'E-Commerce Order Details & Payment Proof',
        description: 'Screenshots of fraudulent shopping portal, order confirmation, bank debit proof, and courier tracking.',
        issuingAuthority: 'Self-Compiled / Payment Gateway',
        requirementLevel: 'REQUIRED',
        sourceId: 'cybercrime-india',
      },
    ],
    deadlines: [
      {
        id: 'chargeback-window-merchant',
        title: 'File Card / UPI Chargeback with Payment Provider',
        description: 'Initiate non-delivery or fraud chargeback claim with payment gateway / issuing bank.',
        deadlineType: 'UNKNOWN_VARIABLE',
        verificationNote: 'Chargeback deadlines depend on card network rules (typically 60-120 days from transaction date).',
      },
    ],
    followUps: [
      {
        id: 'consumer-forum-complaint',
        actionTitle: 'File National Consumer Helpline (NCH) Complaint',
        description: 'Register complaint on NCH portal (consumerhelpline.gov.in) if merchant operates in India.',
        targetDepartment: 'National Consumer Helpline',
        isGenericFollowUp: false,
      },
    ],
  },

  'atm-card-retained': {
    scenarioSlug: 'atm-card-retained',
    hasCustomRecoveryData: true,
    documents: [
      {
        id: 'atm-retention-receipt',
        title: 'ATM Slip / Transaction ID Record',
        description: 'Transaction slip or SMS timestamp confirming card retention by machine.',
        issuingAuthority: 'ATM Terminal / Bank',
        requirementLevel: 'RECOMMENDED',
      },
    ],
    deadlines: [
      {
        id: 'card-temp-block',
        title: 'Temporary Card Block / Hotlist',
        description: 'Block or temporarily turn off card in banking app to ensure machine retention was not caused by a skimming trap.',
        deadlineType: 'USER_DERIVED',
        userDerivedRule: 'Immediately (within 15 minutes)',
      },
    ],
    followUps: [
      {
        id: 'contact-branch-atm',
        actionTitle: 'Contact ATM Branch / Bank Customer Care',
        description: 'If ATM is attached to a bank branch, visit branch with government ID to collect retained card or request automated destruction & replacement.',
        targetDepartment: 'ATM Managing Bank Branch',
        isGenericFollowUp: false,
      },
    ],
  },
};

/**
 * Safely retrieves or synthesizes a RecoveryPlan for any given EmergencyScenario.
 * Strictly adheres to non-synthesis rules: never invents fake deadlines, mandatory docs, or fees.
 */
export function getRecoveryPlanForScenario(scenario: EmergencyScenario): RecoveryPlan {
  if (customRecoveryPlans[scenario.slug]) {
    return customRecoveryPlans[scenario.slug];
  }

  // Safe fallback synthesizer for remaining scenarios without custom recovery data
  const fallbackDocuments: RecoveryDocument[] = [];
  const fallbackDeadlines: RecoveryDeadline[] = [];

  // 1. Convert any explicit official actions into non-authoritative candidate doc references
  if (scenario.officialActions && scenario.officialActions.length > 0) {
    scenario.officialActions.forEach((action, idx) => {
      fallbackDocuments.push({
        id: `official-doc-${idx}`,
        title: action.title,
        description: action.description,
        issuingAuthority: action.destinationName || action.sourceName || 'Relevant Authority',
        requirementLevel: 'IF_AVAILABLE',
        actionUrl: action.url,
      });
    });
  }

  // 2. Build non-authoritative safe deadlines
  fallbackDeadlines.push({
    id: 'check-official-deadline',
    title: 'Check Official Source for Specific Deadlines',
    description: 'Timelines for claims, appeals, or filings depend on your specific jurisdiction and provider terms.',
    deadlineType: 'UNKNOWN_VARIABLE',
  });

  // 3. Build safe generic follow-up guidance
  const safeFollowUps: RecoveryFollowUp[] = [
    {
      id: 'generic-ref-num',
      actionTitle: 'Retain Reference Numbers & Incident Report IDs',
      description: 'Keep a safe copy of all case numbers, reference IDs, and representative names.',
      targetDepartment: 'Personal Records',
      isGenericFollowUp: true,
    },
    {
      id: 'generic-monitor',
      actionTitle: 'Monitor Status with Service Provider',
      description: 'Check in regularly on open tickets, claims, or investigation requests.',
      targetDepartment: 'Relevant Provider / Agency',
      isGenericFollowUp: true,
    },
    {
      id: 'generic-receipts',
      actionTitle: 'Keep Receipts & Written Correspondence',
      description: 'Save email threads, official receipts, and fee payment confirmations.',
      targetDepartment: 'Personal Records',
      isGenericFollowUp: true,
    },
    {
      id: 'generic-official-check',
      actionTitle: 'Check Official Source for Next Steps',
      description: 'Review official guidelines from verified authorities before taking further actions.',
      targetDepartment: 'Verified Official Sources',
      isGenericFollowUp: true,
    },
  ];

  return {
    scenarioSlug: scenario.slug,
    hasCustomRecoveryData: false,
    documents: fallbackDocuments,
    deadlines: fallbackDeadlines,
    followUps: safeFollowUps,
  };
}
