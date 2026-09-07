import { EmergencyKit, KitDocumentItem, InformationToCollectItem, KitContactRef, KitTemplateItem, PreparationStep, DownloadableResourceItem } from '@/types/kit';
import { EmergencyScenario } from '@/types/emergency';
import { verifiedSources } from '@/data/sources';

export const PASSPORT_EMERGENCY_KIT: EmergencyKit = {
  documents: [
    {
      id: 'passport-copy',
      name: 'Photocopy or Digital Image of Lost Passport',
      description: 'First & last pages of your lost passport showing passport number, issue date, and personal details.',
      requirementLevel: 'REQUIRED',
      whyNeeded: 'Speeds up verification at police stations and embassy consular desks by 80%.',
      alternatives: ['Email backup of passport PDF', 'DigiLocker / Govt digital identity locker'],
      sensitiveFlag: true,
    },
    {
      id: 'secondary-photo-id',
      name: 'Secondary National Identity Document',
      description: 'Government photo ID (Aadhaar, Driver License, National Identity Card, Voter ID).',
      requirementLevel: 'REQUIRED',
      whyNeeded: 'Establishes proof of citizenship and identity when original passport is missing.',
      alternatives: ['Birth Certificate', 'Citizenship Certificate'],
      sensitiveFlag: true,
    },
    {
      id: 'police-report-copy',
      name: 'Official Police Loss Report / FIR Copy',
      description: 'Official police acknowledgement certificate stating document loss or theft.',
      requirementLevel: 'REQUIRED',
      whyNeeded: 'Mandatory prerequisite required by border immigration and embassy consular officers before reissuing travel documents.',
      alternatives: ['Police Loss Slip with official stamp & reference number'],
    },
    {
      id: 'passport-photos',
      name: 'Recent Passport-Size Color Photographs',
      description: '2 to 4 identical photos (35mm x 45mm, white background, matte finish).',
      requirementLevel: 'RECOMMENDED',
      whyNeeded: 'Required for physical issuance of Emergency Certificate (EC) or duplicate passport booklet.',
    },
  ],
  informationToCollect: [
    {
      id: 'passport-number',
      label: 'Lost Passport Number',
      description: 'The 8 or 9 character alphanumeric identifier of lost passport.',
      requirementLevel: 'REQUIRED',
      example: 'Z1234567',
      sensitiveFlag: true,
    },
    {
      id: 'issue-expiry-dates',
      label: 'Date of Issue & Expiry',
      description: 'Date lost passport was issued and validity period.',
      requirementLevel: 'RECOMMENDED',
      example: 'Issued: 15-Jan-2020, Expires: 14-Jan-2030',
    },
    {
      id: 'incident-datetime-location',
      label: 'Exact Date, Time & Location of Loss',
      description: 'Specific airport terminal, street, or venue where passport was lost.',
      requirementLevel: 'REQUIRED',
      example: 'Changi Airport Terminal 3, 06-Sep-2026 at 14:30',
    },
    {
      id: 'police-report-ref',
      label: 'Police FIR / Loss Report Reference Number',
      description: 'Reference code assigned by local law enforcement.',
      requirementLevel: 'RECOMMENDED',
      example: 'FIR-2026-987412',
    },
  ],
  contacts: [
    {
      id: 'passport-seva-contact',
      sourceId: 'passport-seva-india',
      purpose: 'Report lost passport & schedule appointment for reissue',
      whenToContact: 'Immediately after obtaining police loss report',
      priority: 1,
    },
    {
      id: 'singapore-police-contact',
      sourceId: 'singapore-police-ica',
      purpose: 'File official lost property report in Singapore',
      whenToContact: 'First step when passport goes missing abroad',
      priority: 1,
    },
  ],
  templates: [
    {
      id: 'lost-passport-police-statement',
      title: 'Police & Consular Passport Loss Statement',
      type: 'lost_document',
      description: 'Clean, structured declaration to submit to police authorities or embassy consular officers.',
      fields: [
        { key: 'fullName', label: 'Full Name (as in passport)', required: true },
        { key: 'passportNo', label: 'Passport Number', sensitive: true, required: true },
        { key: 'issuingCountry', label: 'Issuing Country', required: true },
        { key: 'dateOfLoss', label: 'Date & Time of Loss', required: true },
        { key: 'locationOfLoss', label: 'Exact Location / Venue', required: true },
        { key: 'circumstances', label: 'Brief Circumstances of Loss/Theft', required: true },
      ],
      templateText: `STATEMENT OF PASSPORT LOSS / THEFT

Date: {{currentDate}}

To: The Authority / Officer-in-Charge

I, {{fullName}}, holder of {{issuingCountry}} Passport No. {{passportNo}}, hereby report the loss of my original passport document.

INCIDENT DETAILS:
- Date & Time: {{dateOfLoss}}
- Location: {{locationOfLoss}}
- Circumstances: {{circumstances}}

I request the issuance of an official Police Loss Report / Consular Emergency Travel Document to facilitate identity verification and emergency travel.

Declarant Signature: _______________________
Full Name: {{fullName}}`,
      copyable: true,
      printable: true,
    },
  ],
  preparation: [
    {
      id: 'prep-photo-copies',
      title: 'Gather digital backups of identity documents',
      description: 'Check email attachments, cloud drive, or smartphone photos for passport copies.',
      timing: 'Before filing police report',
    },
    {
      id: 'prep-police-visit',
      title: 'Locate nearest tourist police or local station',
      description: 'Ask hotel concierge or airport lost & found for local police jurisdiction.',
      timing: 'Immediately',
    },
  ],
  downloadableResources: [
    {
      id: 'passport-action-sheet',
      title: 'Print Passport Emergency Action Sheet',
      description: 'Printable emergency checklist & contact sheet for embassy and police visits.',
      type: 'printable_checklist',
    },
  ],
};

export const CARD_STOLEN_EMERGENCY_KIT: EmergencyKit = {
  documents: [
    {
      id: 'bank-account-proof',
      name: 'Bank Account Number / Card Last 4 Digits Reference',
      description: 'Account statement, banking app screenshot, or passbook showing account identifier.',
      requirementLevel: 'REQUIRED',
      whyNeeded: 'Bank telephone representatives require exact account verification before blocking cards.',
      sensitiveFlag: true,
    },
    {
      id: 'govt-photo-id',
      name: 'Government Photo ID',
      description: 'Aadhaar, Passport, Driver License, or Voter Card.',
      requirementLevel: 'REQUIRED',
      whyNeeded: 'Required for in-person branch verification and issuing replacement payment cards.',
    },
  ],
  informationToCollect: [
    {
      id: 'card-last-four',
      label: 'Stolen Card Last 4 Digits',
      description: 'The last 4 digits printed on card face.',
      requirementLevel: 'REQUIRED',
      example: '4321',
      sensitiveFlag: true,
    },
    {
      id: 'bank-customer-care-no',
      label: 'Bank 24x7 Emergency Hotline',
      description: 'Toll-free number printed behind card or on official bank portal.',
      requirementLevel: 'REQUIRED',
      example: '1800-11-2211',
    },
    {
      id: 'fraudulent-txn-details',
      label: 'Date, Time & Amount of Unauthorized Charges',
      description: 'Details of any SMS alerts received for unauthorized transactions.',
      requirementLevel: 'RECOMMENDED',
      example: 'Rs 15,000 at 14:05 IST on 06-Sep-2026',
    },
    {
      id: 'bank-ack-ref',
      label: 'Bank Card Block Reference Number',
      description: 'Confirmation code provided by customer service agent upon blocking.',
      requirementLevel: 'REQUIRED',
      example: 'BLK-99882211',
    },
  ],
  contacts: [
    {
      id: 'rbi-cms-contact',
      sourceId: 'rbi-cms-india',
      purpose: 'Escalate unauthorized transaction disputes & banking grievances',
      whenToContact: 'If bank fails to credit unauthorized transactions within zero-liability period',
      priority: 1,
    },
    {
      id: 'cybercrime-1930-contact',
      sourceId: 'cybercrime-india',
      purpose: 'Report financial fraud and freeze fraudster bank accounts (Helpline 1930)',
      whenToContact: 'Within 2 hours of unauthorized card transactions',
      priority: 1,
    },
  ],
  templates: [
    {
      id: 'bank-card-dispute-notice',
      title: 'Written Bank Card Block & Fraud Dispute Notice',
      type: 'bank_fraud',
      description: 'Official letter template to submit to bank branch/ombudsman disputing fraudulent charges.',
      fields: [
        { key: 'accountHolderName', label: 'Account Holder Full Name', required: true },
        { key: 'bankName', label: 'Bank Name', required: true },
        { key: 'cardLastFour', label: 'Card Last 4 Digits', sensitive: true, required: true },
        { key: 'blockRefNo', label: 'Card Block Confirmation Ref No.', required: true },
        { key: 'fraudAmount', label: 'Total Unauthorized Amount Disputed', required: true },
        { key: 'incidentDate', label: 'Date of Theft / Loss', required: true },
      ],
      templateText: `FORMAL NOTICE OF CARD BLOCK & FRAUD DISPUTE

To: The Branch Manager / Fraud Control Department
Bank: {{bankName}}

Account Holder Name: {{accountHolderName}}
Card Number (Last 4 Digits): XXXX-XXXX-XXXX-{{cardLastFour}}
Card Block Reference Code: {{blockRefNo}}

I hereby confirm that my payment card was stolen/compromised on {{incidentDate}}. I immediately called customer care and blocked the card under Reference Code {{blockRefNo}}.

DISPUTED FRAUDULENT TRANSACTIONS:
Total Amount: {{fraudAmount}}

As per Reserve Bank of India Zero Liability Guidelines for unauthorized electronic transactions reported promptly, I request an immediate shadow credit / reversal of these fraudulent transactions to my account.

Sincerely,

Signature: _______________________
Name: {{accountHolderName}}`,
      copyable: true,
      printable: true,
    },
  ],
  preparation: [
    {
      id: 'prep-check-sms',
      title: 'Review recent transaction SMS alerts',
      description: 'Note down exact merchant names, timestamps, and amounts of unauthorized transactions.',
      timing: 'Before calling bank',
    },
  ],
  downloadableResources: [
    {
      id: 'card-stolen-checklist',
      title: 'Print Card Fraud Protection Sheet',
      description: 'Printable emergency checklist & dispute template.',
      type: 'printable_checklist',
    },
  ],
};

export const PHONE_STOLEN_EMERGENCY_KIT: EmergencyKit = {
  documents: [
    {
      id: 'device-invoice',
      name: 'Phone Invoice / Purchase Receipt',
      description: 'Bill showing purchase date, phone model, and serial/IMEI number.',
      requirementLevel: 'RECOMMENDED',
      whyNeeded: 'Required by CEIR portal and police to verify device ownership.',
    },
    {
      id: 'govt-id-sim',
      name: 'Government ID for SIM Reissuance',
      description: 'Aadhaar, Passport, or Driver License registered with mobile carrier.',
      requirementLevel: 'REQUIRED',
      whyNeeded: 'Required at mobile operator retail store to issue duplicate SIM card.',
    },
  ],
  informationToCollect: [
    {
      id: 'imei-numbers',
      label: '15-Digit IMEI Number(s)',
      description: 'Unique hardware identification code (IMEI 1 and IMEI 2 for dual SIM).',
      requirementLevel: 'REQUIRED',
      example: '356789012345678',
      sensitiveFlag: true,
    },
    {
      id: 'mobile-number',
      label: 'Stolen Mobile Number',
      description: '10-digit phone number assigned to stolen SIM card.',
      requirementLevel: 'REQUIRED',
      example: '+91 9876543210',
    },
    {
      id: 'carrier-name',
      label: 'Mobile Operator / Carrier',
      description: 'Telecom service provider name (Airtel, Jio, Vi, AT&T, Verizon).',
      requirementLevel: 'REQUIRED',
      example: 'Airtel',
    },
    {
      id: 'police-ack-no',
      label: 'Police Loss / Theft Report Number',
      description: 'Reference number from police complaint or online lost report.',
      requirementLevel: 'REQUIRED',
      example: 'CEIR-POL-887711',
    },
  ],
  contacts: [
    {
      id: 'ceir-portal-contact',
      sourceId: 'ceir-do-india',
      purpose: 'Block IMEI hardware across all telecom networks in India',
      whenToContact: 'After obtaining police report copy',
      priority: 1,
    },
    {
      id: 'apple-find-my-contact',
      sourceId: 'apple-find-my',
      purpose: 'Locate, mark lost, or remote erase Apple iPhone',
      whenToContact: 'Immediately from web browser (icloud.com/find)',
      priority: 1,
    },
    {
      id: 'google-find-my-contact',
      sourceId: 'google-find-my',
      purpose: 'Locate, secure, or remote wipe Android device',
      whenToContact: 'Immediately from web browser (google.com/android/find)',
      priority: 1,
    },
  ],
  templates: [
    {
      id: 'phone-theft-police-report',
      title: 'Stolen Phone Police Report & CEIR Complaint Template',
      type: 'police_report',
      description: 'Template for online lost property portal or police station complaint.',
      fields: [
        { key: 'ownerName', label: 'Owner Full Name', required: true },
        { key: 'mobileNo', label: 'Stolen Mobile Number', required: true },
        { key: 'imeiNumber', label: 'IMEI 1 Number', sensitive: true, required: true },
        { key: 'deviceMakeModel', label: 'Phone Brand & Model (e.g., iPhone 15 Pro, Samsung S24)', required: true },
        { key: 'theftLocation', label: 'Place & Time of Theft', required: true },
      ],
      templateText: `STOLEN MOBILE PHONE REPORT

Date: {{currentDate}}

To: The Station House Officer / Digital Crime Cell

Subject: Complaint regarding theft of mobile phone (IMEI: {{imeiNumber}})

I, {{ownerName}}, wish to report the theft/loss of my smartphone.

DEVICE & SUBSCRIBER DETAILS:
- Mobile Number: {{mobileNo}}
- Device Make & Model: {{deviceMakeModel}}
- IMEI Number: {{imeiNumber}}
- Date, Time & Location of Theft: {{theftLocation}}

I request you to register this report, issue an official acknowledgment slip, and initiate IMEI blacklisting via the Central Equipment Identity Register (CEIR).

Signature: _______________________
Complainant Name: {{ownerName}}`,
      copyable: true,
      printable: true,
    },
  ],
  preparation: [
    {
      id: 'prep-find-imei',
      title: 'Locate your 15-digit IMEI number',
      description: 'Check phone purchase box, invoice, Google Find My settings, or Google Dashboard.',
      timing: 'First 10 minutes',
    },
    {
      id: 'prep-remote-wipe',
      title: 'Trigger remote lock from browser',
      description: 'Log into icloud.com/find or google.com/android/find and mark device as lost.',
      timing: 'Immediately',
    },
  ],
  downloadableResources: [
    {
      id: 'phone-stolen-checklist',
      title: 'Print Phone Theft Emergency Kit',
      description: 'Printable checklist for carrier, bank, and police actions.',
      type: 'printable_checklist',
    },
  ],
};

/**
 * Returns a custom EmergencyKit for high-value scenarios, or synthesizes a generic kit from scenario metadata.
 */
export function getEmergencyKitForScenario(scenario: EmergencyScenario): EmergencyKit {
  if (scenario.emergencyKit) {
    return scenario.emergencyKit;
  }

  // Pre-configured kits
  if (scenario.slug.includes('passport')) return PASSPORT_EMERGENCY_KIT;
  if (scenario.slug.includes('card') || scenario.slug.includes('bank') || scenario.slug.includes('upi')) return CARD_STOLEN_EMERGENCY_KIT;
  if (scenario.slug.includes('phone') || scenario.slug.includes('sim') || scenario.slug.includes('laptop')) return PHONE_STOLEN_EMERGENCY_KIT;

  // Synthesize clean generic kit from scenario metadata
  const docItems: KitDocumentItem[] = (scenario.requiredInformation || []).map((req, idx) => ({
    id: req.id || `doc-${idx}`,
    name: req.item,
    description: req.reason,
    requirementLevel: 'RECOMMENDED',
    whyNeeded: req.reason,
    alternatives: req.example ? [req.example] : undefined,
  }));

  const infoItems: InformationToCollectItem[] = (scenario.requiredInformation || []).map((req, idx) => ({
    id: `info-${req.id || idx}`,
    label: req.item,
    description: req.reason,
    requirementLevel: 'RECOMMENDED',
    example: req.example,
  }));

  const prepSteps: PreparationStep[] = (scenario.next30Minutes || []).slice(0, 3).map((act, idx) => ({
    id: `prep-${act.id || idx}`,
    title: act.title,
    description: act.description,
    timing: 'Next 30 Minutes',
  }));

  const templateItems: KitTemplateItem[] = [
    {
      id: `${scenario.slug}-general-statement`,
      title: `${scenario.title} — Preparation Statement`,
      type: 'general_statement',
      description: 'Standard declaration template to organize incident information.',
      fields: [
        { key: 'fullName', label: 'Full Name', required: true },
        { key: 'dateTimeLocation', label: 'Date, Time & Location', required: true },
        { key: 'incidentDetails', label: 'Incident Summary Details', required: true },
        { key: 'referenceNumber', label: 'Reference / Case Number (if any)', required: false },
      ],
      templateText: `WHATNOW STATEMENT PREPARATION: ${scenario.title.toUpperCase()}

Date: {{currentDate}}

Complainant Name: {{fullName}}
Incident Date/Time & Location: {{dateTimeLocation}}
Reference / Case Number: {{referenceNumber}}

STATEMENT OF INCIDENT:
{{incidentDetails}}

Declarant Signature: _______________________
Name: {{fullName}}`,
      copyable: true,
      printable: true,
    },
  ];

  return {
    documents: docItems.length > 0 ? docItems : [
      {
        id: 'generic-id',
        name: 'Government Issued Photo ID',
        description: 'Aadhaar, Passport, Driver License, or Voter ID',
        requirementLevel: 'RECOMMENDED',
        whyNeeded: 'Establishes identity during official complaint registration.',
      },
    ],
    informationToCollect: infoItems.length > 0 ? infoItems : [
      {
        id: 'generic-datetime',
        label: 'Exact Date, Time & Location',
        description: 'Specific timestamp and location of incident occurrence',
        requirementLevel: 'RECOMMENDED',
        example: '06-Sep-2026 at 14:00',
      },
    ],
    contacts: [],
    templates: templateItems,
    preparation: prepSteps,
    downloadableResources: [
      {
        id: `${scenario.slug}-printable-kit`,
        title: `Print ${scenario.title} Action Sheet`,
        description: 'Printable emergency checklist & reference sheet.',
        type: 'printable_checklist',
      },
    ],
  };
}
