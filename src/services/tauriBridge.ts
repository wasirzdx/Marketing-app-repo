import type {
  BriefStatus,
  CampaignBrief,
  MonthlyScalingPoint,
  RoiInputs,
  RoiProjection,
  SubmissionReceipt,
} from '../types/agency';

interface TauriInternals {
  invoke: <T>(cmd: string, args?: Record<string, unknown>) => Promise<T>;
}

declare global {
  interface Window {
    __TAURI_INTERNALS__?: TauriInternals;
  }
}

const STORAGE_KEY = 'rzdx_marketing_bee_briefs_v1';

const SEED_BRIEFS: CampaignBrief[] = [
  {
    id: 'a7b4f912-8c2d-4f10-9c33-112233445566',
    trackingId: 'RZDX-A7B4F912',
    submittedAt: '2026-11-18T14:22:00.000Z',
    status: 'Active Retainer',
    companyName: 'Aurora Acoustics Ltd.',
    contactName: 'Elena Vance',
    contactEmail: 'elena.vance@aurora-acoustics.com',
    websiteUrl: 'https://aurora-acoustics.com',
    industry: 'Luxury & Consumer Hardware',
    services: ['Brand Identity & Design', 'Paid Media & Performance', 'Web & Conversion Engineering'],
    retainerTier: 'Enterprise Apex',
    monthlyAdSpend: 120000,
    budgetRange: '$50k+ / mo',
    timeline: 'Immediate (Within 2 Weeks)',
    objectives:
      'Launch flagship planar-magnetic wireless headphones across North America and DACH while cutting blended CAC below $68.',
    integrityHash: '9f8e7d6c5b4a39281726354453627180',
  },
  {
    id: 'c3d91044-2a19-4b88-8e11-998877665544',
    trackingId: 'RZDX-C3D91044',
    submittedAt: '2026-11-24T09:45:00.000Z',
    status: 'Proposal Sent',
    companyName: 'Veloce Electric Mobility',
    contactName: 'Marcus Sterling',
    contactEmail: 'm.sterling@veloce-ev.io',
    websiteUrl: 'https://veloce-ev.io',
    industry: 'Automotive & Mobility',
    services: ['Paid Media & Performance', 'SEO & Content Ecosystems'],
    retainerTier: 'Growth Swarm',
    monthlyAdSpend: 85000,
    budgetRange: '$25k – $50k / mo',
    timeline: 'Q1 2027 Launch',
    objectives:
      'Scale refundable vehicle reservation funnel for the GT-R Concept across coastal tier-one metros with unified multi-touch attribution.',
    integrityHash: '4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b',
  },
  {
    id: 'e1f20891-4d7c-4119-a012-445566778899',
    trackingId: 'RZDX-E1F20891',
    submittedAt: '2026-11-29T17:10:00.000Z',
    status: 'Under Review',
    companyName: 'Helios Treasury Systems',
    contactName: 'Sora Takahashi',
    contactEmail: 'stakahashi@heliostreasury.com',
    websiteUrl: 'https://heliostreasury.com',
    industry: 'Enterprise SaaS & FinTech',
    services: ['SEO & Content Ecosystems', 'Web & Conversion Engineering'],
    retainerTier: 'Growth Swarm',
    monthlyAdSpend: 45000,
    budgetRange: '$15k – $25k / mo',
    timeline: '30–60 Days',
    objectives:
      'Rebuild programmatic technical SEO moat and interactive CFO ROI calculator to lift enterprise demo conversions by 2.4x.',
    integrityHash: '1a2b3c4d5e6f708192a3b4c5d6e7f809',
  },
];

export function isTauriRuntime(): boolean {
  return typeof window !== 'undefined' && Boolean(window.__TAURI_INTERNALS__?.invoke);
}

function readLocalBriefs(): CampaignBrief[] {
  if (typeof window === 'undefined') return SEED_BRIEFS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_BRIEFS));
      return [...SEED_BRIEFS];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [...SEED_BRIEFS];
  } catch {
    return [...SEED_BRIEFS];
  }
}

function writeLocalBriefs(briefs: CampaignBrief[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(briefs));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

async function generateFallbackHash(input: string): Promise<string> {
  if (typeof window !== 'undefined' && window.crypto?.subtle) {
    const encoder = new TextEncoder();
    const digest = await window.crypto.subtle.digest('SHA-256', encoder.encode(input));
    return Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  return Math.random().toString(16).slice(2).padEnd(32, '0');
}

function validateBriefLocally(brief: CampaignBrief): void {
  if (brief.companyName.trim().length < 2) {
    throw new Error('Company name must be at least 2 characters.');
  }
  if (brief.contactName.trim().length < 2) {
    throw new Error('Contact name must be at least 2 characters.');
  }
  const email = brief.contactEmail.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error('Please provide a valid work email address.');
  }
  if (brief.services.length === 0) {
    throw new Error('Select at least one service capability.');
  }
  if (!Number.isFinite(brief.monthlyAdSpend) || brief.monthlyAdSpend < 0) {
    throw new Error('Monthly ad spend must be a valid non-negative number.');
  }
  if (brief.objectives.trim().length < 10) {
    throw new Error('Campaign objectives must contain at least 10 characters.');
  }
}

export async function submitCampaignBrief(brief: CampaignBrief): Promise<SubmissionReceipt> {
  if (isTauriRuntime()) {
    return window.__TAURI_INTERNALS__!.invoke<SubmissionReceipt>('submit_campaign_brief', {
      brief,
    });
  }

  validateBriefLocally(brief);

  const now = new Date().toISOString();
  const id =
    typeof crypto !== 'undefined' && crypto.randomUUID
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
  const trackingId = `RZDX-${id.split('-')[0].toUpperCase()}`;
  const integrityHash = await generateFallbackHash(
    `${brief.companyName}|${brief.contactEmail}|${brief.retainerTier}|${brief.monthlyAdSpend}|${now}`
  );

  const storedBrief: CampaignBrief = {
    ...brief,
    id,
    trackingId,
    submittedAt: now,
    status: 'Under Review',
    integrityHash,
  };

  const existing = readLocalBriefs();
  writeLocalBriefs([storedBrief, ...existing]);

  return {
    trackingId,
    submittedAt: now,
    storagePath: 'browser://localStorage/rzdx_marketing_bee_briefs_v1',
    integrityHash,
    brief: storedBrief,
  };
}

export async function getCampaignBriefs(): Promise<CampaignBrief[]> {
  if (isTauriRuntime()) {
    const briefs = await window.__TAURI_INTERNALS__!.invoke<CampaignBrief[]>(
      'get_campaign_briefs'
    );
    return briefs;
  }
  return readLocalBriefs();
}

export function updateLocalBriefStatus(trackingId: string, status: BriefStatus): CampaignBrief[] {
  const briefs = readLocalBriefs().map((b) =>
    b.trackingId === trackingId ? { ...b, status } : b
  );
  writeLocalBriefs(briefs);
  return briefs;
}

export function calculateRoiProjectionSync(inputs: RoiInputs): RoiProjection {
  const spend = Math.max(inputs.monthlyAdSpend, 2500);
  const aov = Math.max(inputs.averageOrderValue, 40);
  const cvr = Math.min(Math.max(inputs.currentConversionRate, 0.4), 15);

  const verticalMultiplierMap: Record<string, number> = {
    'Luxury & Consumer Hardware': 1.32,
    'Automotive & Mobility': 1.28,
    'Enterprise SaaS & FinTech': 1.38,
    'DTC Beauty & Botanicals': 1.24,
  };
  const intensityMultiplierMap: Record<string, number> = {
    'Enterprise Apex': 1.44,
    'Growth Swarm': 1.26,
    'Starter Hive': 1.12,
  };

  const verticalMultiplier = verticalMultiplierMap[inputs.industryVertical] ?? 1.22;
  const intensityMultiplier = intensityMultiplierMap[inputs.serviceIntensity] ?? 1.12;

  const baseRoas = Math.min(2.15 + cvr / 4.2, 3.8);
  const targetRoas = Math.round(baseRoas * verticalMultiplier * intensityMultiplier * 100) / 100;

  const baselineCpa = Math.round((aov / baseRoas) * 1.18 * 100) / 100;
  const projectedCpa = Math.round((aov / targetRoas) * 0.86 * 100) / 100;
  const cpaReductionPct = Math.min(
    Math.max(((baselineCpa - projectedCpa) / baselineCpa) * 100, 12),
    62
  );

  const monthlyCurve: MonthlyScalingPoint[] = [];
  let annualRevenueProjection = 0;
  let annualBaseline = 0;

  for (let m = 1; m <= 12; m++) {
    const ramp = 1.0 - Math.exp(-0.28 * m);
    const compoundingEfficiency = Math.min(1.0 + 0.032 * (m - 1), 1.18);
    const monthRoas = baseRoas + (targetRoas - baseRoas) * ramp * compoundingEfficiency;

    const baselineRev = spend * baseRoas;
    const projectedRev = spend * monthRoas;

    annualBaseline += baselineRev;
    annualRevenueProjection += projectedRev;

    monthlyCurve.push({
      month: m,
      label: `M${String(m).padStart(2, '0')}`,
      baselineRevenue: Math.round(baselineRev),
      projectedRevenue: Math.round(projectedRev),
      cumulativeLift: Math.round(annualRevenueProjection - annualBaseline),
      projectedRoas: Math.round(monthRoas * 100) / 100,
    });
  }

  return {
    projectedRoas: Math.round(targetRoas * 100) / 100,
    projectedCpa,
    baselineCpa,
    cpaReductionPct: Math.round(cpaReductionPct * 10) / 10,
    annualRevenueProjection: Math.round(annualRevenueProjection),
    netRevenueLift: Math.round(annualRevenueProjection - annualBaseline),
    monthlyCurve,
  };
}

export async function calculateRoiProjection(inputs: RoiInputs): Promise<RoiProjection> {
  if (isTauriRuntime()) {
    return window.__TAURI_INTERNALS__!.invoke<RoiProjection>('calculate_roi_projection', {
      inputs,
    });
  }
  return calculateRoiProjectionSync(inputs);
}

function escapeCsvCell(value: string): string {
  if (value.includes(',') || value.includes('"') || value.includes('\n') || value.includes('\r')) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

export function buildBriefsCsv(briefs: CampaignBrief[]): string {
  const header =
    'Tracking ID,Submitted At,Status,Company,Contact Name,Email,Website,Industry,Retainer Tier,Monthly Ad Spend,Budget Range,Timeline,Services,Objectives';
  const rows = briefs.map((b) =>
    [
      escapeCsvCell(b.trackingId ?? ''),
      escapeCsvCell(b.submittedAt ?? ''),
      escapeCsvCell(b.status ?? 'Under Review'),
      escapeCsvCell(b.companyName),
      escapeCsvCell(b.contactName),
      escapeCsvCell(b.contactEmail),
      escapeCsvCell(b.websiteUrl),
      escapeCsvCell(b.industry),
      escapeCsvCell(b.retainerTier),
      String(Math.round(b.monthlyAdSpend)),
      escapeCsvCell(b.budgetRange),
      escapeCsvCell(b.timeline),
      escapeCsvCell(b.services.join(' | ')),
      escapeCsvCell(b.objectives),
    ].join(',')
  );
  return [header, ...rows].join('\n');
}

export async function exportBriefsCsv(): Promise<{ mode: 'tauri' | 'browser'; location: string }> {
  if (isTauriRuntime()) {
    const path = await window.__TAURI_INTERNALS__!.invoke<string>('export_briefs_csv');
    return { mode: 'tauri', location: path };
  }

  const briefs = readLocalBriefs();
  const csv = buildBriefsCsv(briefs);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const filename = `rzdx-campaign-briefs-${new Date().toISOString().slice(0, 10)}.csv`;

  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);

  return { mode: 'browser', location: filename };
}

export function exportBriefsJson(briefs: CampaignBrief[]): string {
  const json = JSON.stringify(briefs, null, 2);
  const blob = new Blob([json], { type: 'application/json;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const filename = `rzdx-campaign-briefs-${new Date().toISOString().slice(0, 10)}.json`;

  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);

  return filename;
}
