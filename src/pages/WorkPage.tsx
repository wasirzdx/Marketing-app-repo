import { useState } from 'react';
import { X, ArrowUpRight } from 'lucide-react';
import { CASE_STUDIES, STUDIO_ASSETS, type CaseStudy } from '../data/agencyData';
import type { PageRoute } from '../types/agency';
import { StudioMedia } from '../components/StudioMedia';

interface WorkPageProps {
  onNavigate: (route: PageRoute) => void;
}

const WORK_FILTERS = [
  'All Work',
  'Brand Identity & Design',
  'Paid Media & Performance',
  'SEO & Content Ecosystems',
  'Web & Conversion Engineering',
] as const;

export function WorkPage({ onNavigate }: WorkPageProps) {
  const [filter, setFilter] = useState<string>('All Work');
  const [activeStudy, setActiveStudy] = useState<CaseStudy | null>(null);

  const filteredStudies =
    filter === 'All Work'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((cs) => cs.category === filter);

  return (
    <div className="relative pb-24">
      {/* Portfolio Header */}
      <section className="relative overflow-hidden border-b border-zinc-800/80 py-20">
        <div className="absolute inset-0">
          <StudioMedia
            src={STUDIO_ASSETS.workStudio}
            alt="Commercial studio production lighting setup"
            className="h-full w-full"
            imgClassName="opacity-40"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#09090B]/70 via-[#09090B]/80 to-[#09090B]"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium tracking-wider text-amber-300">
            Selected Case Studies
          </p>
          <h1
            className="mt-3 max-w-3xl font-display text-3xl font-bold tracking-tight text-zinc-50 sm:text-5xl"
            style={{ textWrap: 'balance' }}
          >
            Commercial launches measured in contribution margin, not vanity impressions.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-300">
            Select any engagement below to inspect the baseline bottleneck, strategic intervention, and audited before-and-after metrics.
          </p>
        </div>
      </section>

      {/* Filter Bar & Bento Case Grid */}
      <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        <div
          role="tablist"
          aria-label="Filter case studies by discipline"
          className="flex flex-wrap gap-2 rounded-xl border border-zinc-800/90 bg-[#121216]/80 p-1.5 backdrop-blur-xl"
        >
          {WORK_FILTERS.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setFilter(cat)}
                className={`shrink-0 whitespace-nowrap rounded-lg px-4 py-2 text-xs font-medium transition-colors duration-150 sm:text-sm ${
                  active
                    ? 'bg-amber-500 text-zinc-950'
                    : 'text-zinc-300 hover:bg-zinc-900 hover:text-zinc-100'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredStudies.map((cs, index) => {
            const spanClass = index === 0 ? 'lg:col-span-2' : '';
            return (
              <button
                key={cs.id}
                type="button"
                onClick={() => setActiveStudy(cs)}
                className={`${spanClass} group flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-800/90 bg-[#121216]/85 text-left backdrop-blur-xl transition-colors duration-150 hover:border-amber-500/45`}
              >
                <div className={index === 0 ? 'aspect-[16/9] w-full' : 'aspect-[4/3] w-full'}>
                  <StudioMedia
                    src={cs.image}
                    alt={`${cs.client} — ${cs.industry}`}
                    code={cs.plateCode}
                    title={cs.client}
                    className="h-full w-full"
                    imgClassName="transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                      <span>{cs.industry}</span>
                      <span aria-hidden="true">·</span>
                      <span>{cs.year}</span>
                      <span aria-hidden="true">·</span>
                      <span>{cs.region}</span>
                    </div>
                    <h2 className="mt-2 font-display text-xl font-bold text-zinc-50">
                      {cs.client}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                      {cs.headline}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-zinc-800/80 pt-4 font-mono text-xs tabular-nums">
                    <div className="flex items-center gap-4">
                      <span className="font-semibold text-amber-300">
                        {cs.primaryBadge}
                      </span>
                      <span className="text-zinc-300">{cs.secondaryBadge}</span>
                    </div>
                    <span className="text-zinc-400 transition-colors group-hover:text-amber-300">
                      Read Dossier →
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Case Study Detail Modal / Drawer */}
      {activeStudy && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          onClick={() => setActiveStudy(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-amber-500/30 bg-[#121216] p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-zinc-800 pb-5">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                  <span className="font-mono text-amber-300">{activeStudy.plateCode}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeStudy.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeStudy.region}</span>
                </div>
                <h2
                  id="case-study-modal-title"
                  className="mt-2 font-display text-2xl font-bold text-zinc-50 sm:text-3xl"
                >
                  {activeStudy.client}
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close case study details"
                onClick={() => setActiveStudy(null)}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-[#09090B] text-zinc-300 hover:border-amber-500/40 hover:text-amber-300"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {activeStudy.image && (
              <div className="mt-6 overflow-hidden rounded-xl border border-zinc-800">
                <StudioMedia
                  src={activeStudy.image}
                  alt={activeStudy.client}
                  className="aspect-[16/9] w-full"
                />
              </div>
            )}

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {activeStudy.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-xl border border-zinc-800 bg-[#09090B] p-4"
                >
                  <p className="text-xs text-zinc-400">{m.label}</p>
                  <div className="mt-2 flex items-baseline justify-between gap-2">
                    <span className="font-mono text-xl font-bold tabular-nums text-amber-300">
                      {m.after}
                    </span>
                    <span className="font-mono text-xs tabular-nums text-emerald-400">
                      {m.delta}
                    </span>
                  </div>
                  <p className="mt-1 font-mono text-[11px] tabular-nums text-zinc-500">
                    Baseline: {m.before}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 space-y-5 text-sm leading-relaxed text-zinc-300">
              <div>
                <h3 className="text-xs font-semibold tracking-wider text-zinc-400">
                  01. The Challenge
                </h3>
                <p className="mt-1.5">{activeStudy.challenge}</p>
              </div>
              <div>
                <h3 className="text-xs font-semibold tracking-wider text-zinc-400">
                  02. Strategic Architecture
                </h3>
                <p className="mt-1.5">{activeStudy.strategy}</p>
              </div>
              <div>
                <h3 className="text-xs font-semibold tracking-wider text-zinc-400">
                  03. Creative &amp; Engineering Execution
                </h3>
                <p className="mt-1.5">{activeStudy.creativeExecution}</p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-800 pt-5">
              <button
                type="button"
                onClick={() => setActiveStudy(null)}
                className="rounded-lg border border-zinc-700 px-4 py-2 text-sm font-medium text-zinc-300 hover:border-zinc-500 hover:text-zinc-100"
              >
                Close Dossier
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveStudy(null);
                  onNavigate('/contact');
                }}
                className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-amber-400"
              >
                <span>Build Similar Campaign</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
