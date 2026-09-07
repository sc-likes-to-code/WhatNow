export type SourceVerificationStatus = 'VERIFIED' | 'NEEDS_REVIEW' | 'OUTDATED' | 'UNVERIFIED';

export type SourceType =
  | 'government'
  | 'police'
  | 'embassy'
  | 'bank'
  | 'payment_authority'
  | 'transport'
  | 'airline'
  | 'regulator'
  | 'identity'
  | 'telecom'
  | 'emergency_service'
  | 'tech_provider'
  | 'security_service';

export interface VerifiedSource {
  id: string;
  name: string;
  organization: string;
  country: string; // 'IN', 'SG', 'US', 'GLOBAL'
  region?: string;
  sourceType: SourceType;
  officialUrl: string;
  description: string;
  applicableScenarios: string[];
  verificationStatus: SourceVerificationStatus;
  lastVerifiedAt: string; // ISO date 'YYYY-MM-DD'
  nextReviewAt?: string;
  priority: number;
  notes?: string;
  version?: number;
}
