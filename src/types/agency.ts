export type PageRoute = '/' | '/services' | '/work' | '/about' | '/contact' | '/portal';

export type BriefStatus = 'Under Review' | 'Proposal Sent' | 'Active Retainer' | 'Archived';

export interface CampaignBrief {
  id?: string;
  trackingId?: string;
  submittedAt?: string;
  status?: BriefStatus;
  companyName: string;
  contactName: string;
  contactEmail: string;
  websiteUrl: string;
  industry: string;
  services: string[];
  retainerTier: string;
  monthlyAdSpend: number;
  budgetRange: string;
  timeline: string;
  objectives: string;
  integrityHash?: string;
}

export interface SubmissionReceipt {
  trackingId: string;
  submittedAt: string;
  storagePath: string;
  integrityHash: string;
  brief: CampaignBrief;
}

export interface RoiInputs {
  monthlyAdSpend: number;
  averageOrderValue: number;
  currentConversionRate: number;
  industryVertical: string;
  serviceIntensity: string;
}

export interface MonthlyScalingPoint {
  month: number;
  label: string;
  baselineRevenue: number;
  projectedRevenue: number;
  cumulativeLift: number;
  projectedRoas: number;
}

export interface RoiProjection {
  projectedRoas: number;
  projectedCpa: number;
  baselineCpa: number;
  cpaReductionPct: number;
  annualRevenueProjection: number;
  netRevenueLift: number;
  monthlyCurve: MonthlyScalingPoint[];
}

export interface StrategyAnalysisResult {
  executiveSummary: string;
  channelAllocation: Array<{
    channel: string;
    sharePercent: number;
    rationale: string;
  }>;
  ninetyDayRoadmap: Array<{
    phase: string;
    focus: string;
    keyDeliverables: string[];
  }>;
  projectedLiftRange: string;
  riskMitigation: string;
}
