import { EmergencyKit } from './kit';
import { RecoveryPlan } from './recovery';

export type SeverityLevel = 'critical' | 'high' | 'moderate' | 'normal';
export type CategoryId = 'personal' | 'money' | 'digital' | 'travel' | 'documents' | 'vehicle';

export interface Category {
  id: CategoryId;
  name: string;
  description: string;
  iconName: string;
  color: string;
}

export interface OfficialLinkItem {
  label: string;
  url: string;
  isOfficialSource?: boolean;
}

export interface ActionItem {
  id: string;
  title: string;
  description: string;
  whyItMatters?: string;
  officialLink?: OfficialLinkItem;
  officialLinks?: OfficialLinkItem[];
  expandableDetails?: string[];
  priority: number; // 1 = highest
}

export interface DecisionChoice {
  id: string;
  label: string;
  nextQuestionId?: string;
  recommendedActionIds?: string[];
  note?: string;
}

export interface DecisionQuestion {
  id: string;
  question: string;
  subtitle?: string;
  choices: DecisionChoice[];
}

export interface OfficialAction {
  id: string;
  title: string;
  description: string;
  destinationName: string;
  url: string;
  verifiedDate: string;
  region?: string;
  sourceName: string;
}

export interface RequiredInfoItem {
  id: string;
  item: string;
  reason: string;
  example?: string;
}

export interface RelatedEmergencyRef {
  slug: string;
  title: string;
  reason: string;
  severity: SeverityLevel;
}

export interface EmergencyScenario {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  reassuringMessage: string;
  category: CategoryId;
  severity: SeverityLevel;
  iconName: string;
  region?: string;
  lastVerified: string;
  
  // Interactive Decision Tree
  questions?: DecisionQuestion[];
  
  // High-priority immediate steps
  immediateActions: ActionItem[];
  
  // Critical warnings
  warnings: string[];
  
  // Structured Timeline
  next30Minutes: ActionItem[];
  next24Hours: ActionItem[];
  next7Days: ActionItem[];
  
  // Resource details
  requiredInformation: RequiredInfoItem[];
  officialActions: OfficialAction[];
  commonlyForgotten: ActionItem[];
  commonMistakes: string[];
  relatedEmergencies: RelatedEmergencyRef[];
  sources: { name: string; url?: string }[];

  // Phase 4: Emergency Kit
  emergencyKit?: EmergencyKit;

  // Phase 5: Documents & Deadline Protection
  recoveryPlan?: RecoveryPlan;
}
