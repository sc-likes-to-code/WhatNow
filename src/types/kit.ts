export type RequirementLevel = 'REQUIRED' | 'RECOMMENDED' | 'IF_AVAILABLE';

export interface KitDocumentItem {
  id: string;
  name: string;
  description: string;
  requirementLevel: RequirementLevel;
  whyNeeded: string;
  alternatives?: string[];
  sensitiveFlag?: boolean;
}

export interface InformationToCollectItem {
  id: string;
  label: string;
  description: string;
  requirementLevel: RequirementLevel;
  sensitiveFlag?: boolean;
  example?: string;
  placeholder?: string;
}

export interface KitContactRef {
  id: string;
  sourceId: string; // References Phase 3 VerifiedSource id
  purpose: string;
  whenToContact: string;
  priority?: number;
}

export interface TemplateField {
  key: string;
  label: string;
  placeholder?: string;
  sensitive?: boolean;
  required?: boolean;
}

export interface KitTemplateItem {
  id: string;
  title: string;
  type: 'police_report' | 'bank_fraud' | 'lost_document' | 'insurance_claim' | 'general_statement' | 'airline_claim';
  description: string;
  fields: TemplateField[];
  templateText: string; // Factual template text with {{fieldKey}} placeholders
  copyable: boolean;
  printable?: boolean;
}

export interface PreparationStep {
  id: string;
  title: string;
  description: string;
  timing: string;
}

export interface DownloadableResourceItem {
  id: string;
  title: string;
  description: string;
  type: 'printable_checklist' | 'official_portal' | 'pdf_form' | 'action_sheet';
  sourceId?: string;
  officialOnly?: boolean;
  url?: string;
}

export interface ChecklistGroup {
  id: string;
  phase: 'immediate' | '30m' | '24h' | '7d';
  title: string;
  items: Array<{
    id: string;
    text: string;
    note?: string;
  }>;
}

export interface EmergencyKit {
  documents: KitDocumentItem[];
  informationToCollect: InformationToCollectItem[];
  contacts: KitContactRef[];
  templates: KitTemplateItem[];
  preparation: PreparationStep[];
  downloadableResources: DownloadableResourceItem[];
  checklistGroups?: ChecklistGroup[];
}
