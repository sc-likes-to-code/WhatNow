export type ReportStatus = 'OPEN' | 'UNDER_REVIEW' | 'RESOLVED' | 'DISMISSED';

export type ReportIssueType =
  | 'broken_link'
  | 'outdated_procedure'
  | 'incorrect_region'
  | 'wrong_authority'
  | 'missing_source'
  | 'other';

export interface OutdatedInfoReport {
  id: string;
  scenarioSlug: string;
  sourceId?: string;
  issueType: ReportIssueType;
  details: string;
  submittedAt: string;
  status: ReportStatus;
  userCountry?: string;
}
