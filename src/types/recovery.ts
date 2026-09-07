export type RequirementLevel = 
  | 'REQUIRED' 
  | 'RECOMMENDED' 
  | 'IF_AVAILABLE';

export type DeadlineType = 
  | 'VERIFIED_FIXED'     // Explicitly stated by Phase 3 verified source
  | 'USER_DERIVED'       // Calculated from user input (e.g. 24h post-incident)
  | 'UNKNOWN_VARIABLE';  // Variable jurisdiction timeline (no fake dates)

export interface SourceBackedValue {
  value: string;
  currency?: string;
  unit?: string;
  sourceId?: string; // Links to Phase 3 verified source ID
}

export interface RecoveryDocument {
  id: string;
  title: string;
  description: string;
  issuingAuthority: string;
  requirementLevel: RequirementLevel;
  fee?: SourceBackedValue;           // Optional & source-backed only
  estimatedTime?: SourceBackedValue; // Optional & source-backed only
  sourceId?: string;                // Links to Phase 3 verified source ID
  actionUrl?: string;               // Link to official document application page
}

export interface RecoveryDeadline {
  id: string;
  title: string;
  description: string;
  deadlineType: DeadlineType;
  sourceId?: string;                // Mandatory for VERIFIED_FIXED
  fixedDeadline?: string;           // E.g. "Within 30 days of incident"
  userDerivedRule?: string;          // E.g. "24 hours after incident time"
  verificationNote?: string;        // E.g. "File within 30 days — verify that this applies to your situation"
}

export interface RecoveryFollowUp {
  id: string;
  actionTitle: string;
  description: string;
  targetDepartment: string;
  isGenericFollowUp: boolean;      // True if safe fallback item
}

export interface RecoveryPlan {
  scenarioSlug: string;
  hasCustomRecoveryData: boolean;   // True for structured custom data, false for fallback
  documents: RecoveryDocument[];
  deadlines: RecoveryDeadline[];
  followUps: RecoveryFollowUp[];
}
