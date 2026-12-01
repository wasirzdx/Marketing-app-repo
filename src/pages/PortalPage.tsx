import { useEffect, useMemo, useState } from 'react';
import {
  Download,
  Lock,
  Search,
  Unlock,
  X,
  FileJson,
  Plus,
} from 'lucide-react';
import {
  exportBriefsCsv,
  exportBriefsJson,
  getCampaignBriefs,
  isTauriRuntime,
  updateLocalBriefStatus,
} from '../services/tauriBridge';
import type { BriefStatus, CampaignBrief, PageRoute } from '../types/agency';

interface PortalPageProps {
  onNavigate: (route: PageRoute) => void;
}

const STATUS_OPTIONS: BriefStatus[] = [
  'Under Review',
  'Proposal Sent',
  'Active Retainer',
  'Archived',
];

const ANALYTICS_SERIES = [
  { label: 'Jun', spend: 145, revenue: 460 },
  { label: 'Jul', spend: 162, revenue: 540 },
  { label: 'Aug', spend: 185, revenue: 635 },
  { label: 'Sep', spend: 210, revenue: 745 },
  { label: 'Oct', spend: 235, revenue: 860 },
  { label: 'Nov', spend: 250, revenue: 945 },
];

export function PortalPage({ onNavigate }: PortalPageProps) {
  const [unlocked, setUnlocked] = useState(true);
  const [passcodeInput, setPasscodeInput] = useState('');
  const [passcodeError, setPasscodeError] = useState<string | null>(null);

  const [briefs, setBriefs] = useState<CampaignBrief[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [selectedBrief, setSelectedBrief] = useState<CampaignBrief | null>(null);
  const [exportNotice, setExportNotice] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    getCampaignBriefs()
      .then((rows) => {
        if (active) setBriefs(rows);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const filteredBriefs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return briefs.filter((b) => {
      const matchesStatus =
        statusFilter === 'All' || (b.status ?? 'Under Review') === statusFilter;
      const matchesSearch =
        !q ||
        b.companyName.toLowerCase().includes(q) ||
        b.contactName.toLowerCase().includes(q) ||
        (b.trackingId ?? '').toLowerCase().includes(q) ||
        b.industry.toLowerCase().includes(q);
      return matchesStatus && matchesSearch;
    });
  }, [briefs, searchQuery, statusFilter]);

  const totalMonthlySpend = useMemo(
    () => briefs.reduce((sum, b) => sum + (b.monthlyAdSpend || 0), 0),
    [briefs]
  );

  const activeRetainerCount = useMemo(
    () => briefs.filter((b) => b.status === 'Active Retainer').length,
    [briefs]
  );

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcodeInput.trim().toUpperCase() === 'RZDX-2026') {
      setPasscodeError(null);
      setUnlocked(true);
    } else {
      setPasscodeError('Invalid workspace key. Use RZDX-2026 or Quick Demo Access.');
    }
  };

  const handleExportCsv = async () => {
    try {
      const result = await exportBriefsCsv();
      setExportNotice(
        result.mode === 'tauri'
          ? `Exported CSV to desktop path: ${result.location}`
          : `Downloaded CSV report: ${result.location}`
      );
    } catch (err) {
      setExportNotice(
        err instanceof Error ? err.message : 'Failed to export CSV.'
      );
    }
  };

  const handleExportJson = () => {
    const filename = exportBriefsJson(filteredBriefs);
    setExportNotice(`Downloaded JSON archive: ${filename}`);
  };

  const handleStatusChange = (trackingId: string, status: BriefStatus) => {
    const updated = updateLocalBriefStatus(trackingId, status);
    setBriefs(updated);
    if (selectedBrief?.trackingId === trackingId) {
      setSelectedBrief({ ...selectedBrief, status });
    }
  };

  if (!unlocked) {
    return (
      <div className="mx-auto max-w-md px-4 py-24 sm:px-6">
        <div className="rounded-2xl border border-amber-500/25 bg-[#121216]/90 p-8 backdrop-blur-xl">
          <div className="flex items-center gap-2.5 text-amber-300">
            <Lock className="h-5 w-5" />
            <span className="font-mono text-xs font-semibold tracking-wider">
              Protected Agency Portal
            </span>
          </div>
          <h1 className="mt-3 font-display text-2xl font-bold text-zinc-50">
            Unlock Client &amp; Lead Workspace
          </h1>
          <p className="mt-2 text-sm text-zinc-400">
            Enter workspace key <span className="font-mono text-amber-300">RZDX-2026</span> or launch demo access to inspect submitted briefs and live attribution charts.
          </p>

          <form onSubmit={handleUnlock} className="mt-6 space-y-4">
            <input
              type="password"
              value={passcodeInput}
              onChange={(e) => setPasscodeInput(e.target.value)}
              placeholder="Enter workspace passcode (RZDX-2026)"
              className="w-full rounded-lg border border-zinc-800 bg-[#09090B] px-3.5 py-2.5 font-mono text-sm text-zinc-100 focus:border-amber-500 focus:outline-none"
            />
            {passcodeError && (
              <p className="text-xs text-red-300">{passcodeError}</p>
            )}
            <div className="flex flex-col gap-2.5 sm:flex-row">
              <button
                type="submit"
                className="flex-1 rounded-lg bg-amber-500 px-4 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-amber-400"
              >
                Unlock Portal
              </button>
              <button
                type="button"
                onClick={() => setUnlocked(true)}
                className="flex-1 rounded-lg border border-zinc-700 px-4 py-2.5 text-sm font-medium text-zinc-200 hover:border-amber-500/40"
              >
                Demo Access
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Portal Top Bar */}
      <div className="flex flex-col justify-between gap-4 border-b border-zinc-800/80 pb-6 md:flex-row md:items-center">
        <div>
          <p className="font-mono text-xs text-amber-300">
            Agency Workspace · {isTauriRuntime() ? 'Tauri Desktop Store' : 'Browser Persistent Store'}
          </p>
          <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-zinc-50">
            Client &amp; Campaign Brief Portal
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-700 bg-[#121216] px-3.5 py-2 text-xs font-medium text-zinc-200 hover:border-amber-500/40 hover:text-amber-200"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Export CSV</span>
          </button>
          <button
            type="button"
            onClick={handleExportJson}
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-700 bg-[#121216] px-3.5 py-2 text-xs font-medium text-zinc-200 hover:border-amber-500/40 hover:text-amber-200"
          >
            <FileJson className="h-3.5 w-3.5" />
            <span>Export JSON</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/contact')}
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-amber-500 px-3.5 py-2 text-xs font-semibold text-zinc-950 hover:bg-amber-400"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>New Brief</span>
          </button>
          <button
            type="button"
            onClick={() => setUnlocked(false)}
            aria-label="Lock agency portal"
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-800 px-3 py-2 text-xs text-zinc-400 hover:text-zinc-200"
          >
            <Unlock className="h-3.5 w-3.5" />
            <span>Lock</span>
          </button>
        </div>
      </div>

      {exportNotice && (
        <div
          role="status"
          className="mt-4 flex items-center justify-between rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-2.5 text-xs text-amber-200"
        >
          <span>{exportNotice}</span>
          <button
            type="button"
            onClick={() => setExportNotice(null)}
            className="text-amber-300 hover:text-amber-100"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* KPI Summary Row */}
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-zinc-800/90 bg-[#121216]/85 p-5">
          <p className="text-xs text-zinc-400">Submitted Briefs</p>
          <p className="mt-1.5 font-mono text-2xl font-bold tabular-nums text-zinc-50">
            {briefs.length}
          </p>
        </div>
        <div className="rounded-xl border border-zinc-800/90 bg-[#121216]/85 p-5">
          <p className="text-xs text-zinc-400">Pipeline Managed Spend</p>
          <p className="mt-1.5 font-mono text-2xl font-bold tabular-nums text-amber-300">
            ${totalMonthlySpend.toLocaleString('en-US')}/mo
          </p>
        </div>
        <div className="rounded-xl border border-zinc-800/90 bg-[#121216]/85 p-5">
          <p className="text-xs text-zinc-400">Active Retainers</p>
          <p className="mt-1.5 font-mono text-2xl font-bold tabular-nums text-zinc-50">
            {activeRetainerCount}
          </p>
        </div>
        <div className="rounded-xl border border-zinc-800/90 bg-[#121216]/85 p-5">
          <p className="text-xs text-zinc-400">Blended Portfolio ROAS</p>
          <p className="mt-1.5 font-mono text-2xl font-bold tabular-nums text-emerald-400">
            3.78x
          </p>
        </div>
      </div>

      {/* Live Portfolio Attribution Chart */}
      <div className="mt-8 rounded-2xl border border-zinc-800/90 bg-[#121216]/85 p-6 backdrop-blur-xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-semibold text-zinc-50">
              6-Month Managed Media vs. Attributed Revenue ($K)
            </h2>
            <p className="text-xs text-zinc-400">
              Aggregated cohort performance across active agency retainers
            </p>
          </div>
          <div className="flex items-center gap-5 text-xs text-zinc-400">
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-zinc-600" />
              <span>Ad Spend</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-amber-500" />
              <span>Attributed Revenue</span>
            </span>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-6 items-end gap-4 h-44 pt-4">
          {ANALYTICS_SERIES.map((pt) => {
            const spendH = Math.round((pt.spend / 1000) * 100);
            const revH = Math.round((pt.revenue / 1000) * 100);
            return (
              <div key={pt.label} className="flex h-full flex-col justify-end gap-2">
                <div className="flex flex-1 items-end justify-center gap-1.5">
                  <div
                    style={{ height: `${spendH}%` }}
                    title={`Spend: $${pt.spend}K`}
                    className="w-4 rounded-t bg-zinc-700 sm:w-6"
                  />
                  <div
                    style={{ height: `${revH}%` }}
                    title={`Revenue: $${pt.revenue}K`}
                    className="w-4 rounded-t bg-amber-500 sm:w-6"
                  />
                </div>
                <div className="text-center font-mono text-xs tabular-nums text-zinc-400">
                  {pt.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Filter & Search Bar + Briefs Table */}
      <div className="mt-8 rounded-2xl border border-zinc-800/90 bg-[#121216]/85 backdrop-blur-xl">
        <div className="flex flex-col justify-between gap-4 border-b border-zinc-800 p-5 sm:flex-row sm:items-center">
          <div className="relative w-full sm:max-w-xs">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search company, contact, or ID..."
              className="w-full rounded-lg border border-zinc-800 bg-[#09090B] py-2 pl-9 pr-3 text-xs text-zinc-100 placeholder:text-zinc-500 focus:border-amber-500 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {['All', ...STATUS_OPTIONS].map((status) => {
              const active = statusFilter === status;
              return (
                <button
                  key={status}
                  type="button"
                  onClick={() => setStatusFilter(status)}
                  className={`shrink-0 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? 'bg-amber-500 text-zinc-950'
                      : 'bg-[#09090B] text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {status}
                </button>
              );
            })}
          </div>
        </div>

        {loading ? (
          <div className="space-y-3 p-6">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="h-11 animate-pulse rounded-lg bg-zinc-900"
              />
            ))}
          </div>
        ) : filteredBriefs.length === 0 ? (
          <div className="p-12 text-center">
            <p className="text-sm font-medium text-zinc-300">
              No campaign briefs match your current filter.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="mt-4 rounded-lg bg-amber-500 px-4 py-2 text-xs font-semibold text-zinc-950 hover:bg-amber-400"
            >
              Submit New Campaign Brief
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-zinc-800/80 text-xs text-zinc-400">
                  <th className="px-5 py-3.5 font-medium">Tracking ID</th>
                  <th className="px-5 py-3.5 font-medium">Company</th>
                  <th className="px-5 py-3.5 font-medium">Contact</th>
                  <th className="px-5 py-3.5 font-medium">Tier</th>
                  <th className="px-5 py-3.5 font-medium text-right">Monthly Spend</th>
                  <th className="px-5 py-3.5 font-medium">Status</th>
                  <th className="px-5 py-3.5 font-medium text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/60">
                {filteredBriefs.map((brief) => (
                  <tr
                    key={brief.trackingId ?? brief.companyName}
                    className="transition-colors hover:bg-zinc-900/60"
                  >
                    <td className="whitespace-nowrap px-5 py-3.5 font-mono text-xs text-amber-300">
                      {brief.trackingId}
                    </td>
                    <td className="px-5 py-3.5">
                      <p className="font-medium text-zinc-100">{brief.companyName}</p>
                      <p className="text-xs text-zinc-500">{brief.industry}</p>
                    </td>
                    <td className="px-5 py-3.5 text-xs text-zinc-300">
                      <p>{brief.contactName}</p>
                      <p className="text-zinc-500">{brief.contactEmail}</p>
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-xs text-zinc-200">
                      {brief.retainerTier}
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-right font-mono text-xs tabular-nums text-zinc-100">
                      ${brief.monthlyAdSpend.toLocaleString('en-US')}
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5">
                      <select
                        aria-label={`Update status for ${brief.companyName}`}
                        value={brief.status ?? 'Under Review'}
                        onChange={(e) =>
                          handleStatusChange(
                            brief.trackingId ?? '',
                            e.target.value as BriefStatus
                          )
                        }
                        className="rounded-md border border-zinc-800 bg-[#09090B] px-2.5 py-1 text-xs text-zinc-200 focus:border-amber-500 focus:outline-none"
                      >
                        {STATUS_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-right">
                      <button
                        type="button"
                        onClick={() => setSelectedBrief(brief)}
                        className="text-xs font-medium text-amber-300 hover:text-amber-200"
                      >
                        Inspect
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Brief Detail Drawer */}
      {selectedBrief && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
          onClick={() => setSelectedBrief(null)}
        >
          <div
            className="h-full w-full max-w-lg overflow-y-auto border-l border-amber-500/25 bg-[#121216] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between border-b border-zinc-800 pb-5">
              <div>
                <p className="font-mono text-xs text-amber-300">
                  {selectedBrief.trackingId}
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold text-zinc-50">
                  {selectedBrief.companyName}
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close brief inspector"
                onClick={() => setSelectedBrief(null)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 text-zinc-300 hover:border-amber-500/40"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <dl className="mt-6 space-y-4 text-sm">
              <div>
                <dt className="text-xs text-zinc-500">Primary Contact</dt>
                <dd className="mt-0.5 text-zinc-200">
                  {selectedBrief.contactName} ({selectedBrief.contactEmail})
                </dd>
              </div>
              <div>
                <dt className="text-xs text-zinc-500">Retainer &amp; Media Spend</dt>
                <dd className="mt-0.5 font-mono text-zinc-100">
                  {selectedBrief.retainerTier} · $
                  {selectedBrief.monthlyAdSpend.toLocaleString('en-US')}/mo
                </dd>
              </div>
              <div>
                <dt className="text-xs text-zinc-500">Timeline &amp; Industry</dt>
                <dd className="mt-0.5 text-zinc-200">
                  {selectedBrief.timeline} · {selectedBrief.industry}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-zinc-500">Requested Services</dt>
                <dd className="mt-1.5 flex flex-wrap gap-2">
                  {selectedBrief.services.map((s) => (
                    <span
                      key={s}
                      className="rounded-md border border-zinc-800 bg-[#09090B] px-2.5 py-1 text-xs text-zinc-300"
                    >
                      {s}
                    </span>
                  ))}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-zinc-500">Campaign Objectives</dt>
                <dd className="mt-1.5 rounded-xl border border-zinc-800 bg-[#09090B] p-4 text-sm leading-relaxed text-zinc-300">
                  {selectedBrief.objectives}
                </dd>
              </div>
              {selectedBrief.integrityHash && (
                <div>
                  <dt className="text-xs text-zinc-500">Integrity Hash</dt>
                  <dd className="mt-0.5 break-all font-mono text-[11px] text-zinc-500">
                    {selectedBrief.integrityHash}
                  </dd>
                </div>
              )}
            </dl>
          </div>
        </div>
      )}
    </div>
  );
}
