import { useState } from 'react';
import { ChevronDown, ArrowRight, BrainCircuit, Loader2 } from 'lucide-react';
import {
  RETAINER_TIERS,
  SERVICE_OFFERINGS,
  STUDIO_ASSETS,
} from '../data/agencyData';
import type { StrategyAnalysisResult } from '../types/agency';
import { StudioMedia } from '../components/StudioMedia';

interface ServicesPageProps {
  onSelectTier: (tierName: string) => void;
}

const CATEGORIES = [
  'All Capabilities',
  'Brand Identity & Design',
  'Paid Media & Performance',
  'SEO & Content Ecosystems',
  'Web & Conversion Engineering',
] as const;

export function ServicesPage({ onSelectTier }: ServicesPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All Capabilities');
  const [expandedId, setExpandedId] = useState<string>(SERVICE_OFFERINGS[0].id);
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('annual');

  // Deep-Thinking Campaign Strategy Analyzer state
  const [brandContext, setBrandContext] = useState('');
  const [targetObjective, setTargetObjective] = useState(
    'Scale qualified enterprise pipeline while lowering blended acquisition cost'
  );
  const [monthlyBudget, setMonthlyBudget] = useState('$35,000 / mo');
  const [analyzing, setAnalyzing] = useState(false);
  const [analysisError, setAnalysisError] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<StrategyAnalysisResult | null>(
    null
  );

  const visibleServices =
    selectedCategory === 'All Capabilities'
      ? SERVICE_OFFERINGS
      : SERVICE_OFFERINGS.filter((s) => s.category === selectedCategory);

  const handleAnalyzeStrategy = async (e: React.FormEvent) => {
    e.preventDefault();
    if (brandContext.trim().length < 8) {
      setAnalysisError('Enter a brief description of your brand, product, and market (at least 8 characters).');
      return;
    }

    setAnalyzing(true);
    setAnalysisError(null);

    try {
      const response = await fetch('/api/strategy-analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          brandContext: brandContext.trim(),
          targetObjective,
          monthlyBudget,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate strategic architecture.');
      }
      setAnalysisResult(data.analysis);
    } catch (err) {
      setAnalysisError(
        err instanceof Error
          ? err.message
          : 'Unable to reach strategy endpoint. Verify server connection.'
      );
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="relative pb-24">
      {/* Services Header Banner */}
      <section className="relative overflow-hidden border-b border-zinc-800/80 py-20">
        <div className="absolute inset-0">
          <StudioMedia
            src={STUDIO_ASSETS.servicesAbstract}
            alt="Sculptural obsidian and honey-gold geometric wave architecture"
            className="h-full w-full"
            imgClassName="opacity-45"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#09090B]/70 via-[#09090B]/80 to-[#09090B]"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium tracking-wider text-amber-300">
            Capabilities &amp; Retainer Architecture
          </p>
          <h1
            className="mt-3 max-w-3xl font-display text-3xl font-bold tracking-tight text-zinc-50 sm:text-5xl"
            style={{ textWrap: 'balance' }}
          >
            Modular marketing systems engineered for compounding yield.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-300">
            Inspect our four core growth disciplines, evaluate transparent retainer pods, or run a deep-thinking strategic allocation brief tailored to your unit economics.
          </p>
        </div>
      </section>

      {/* Filterable Service Matrix */}
      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
        <div
          role="tablist"
          aria-label="Filter service capabilities"
          className="flex flex-wrap gap-2 rounded-xl border border-zinc-800/90 bg-[#121216]/80 p-1.5 backdrop-blur-xl"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`shrink-0 whitespace-nowrap rounded-lg px-4 py-2 text-xs font-medium transition-colors duration-150 sm:text-sm ${
                  active
                    ? 'bg-amber-500 text-zinc-950'
                    : 'text-zinc-300 hover:bg-zinc-900 hover:text-zinc-100'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="mt-8 space-y-4">
          {visibleServices.map((service) => {
            const isExpanded = expandedId === service.id;
            return (
              <div
                key={service.id}
                className="overflow-hidden rounded-2xl border border-zinc-800/90 bg-[#121216]/80 backdrop-blur-xl transition-colors hover:border-amber-500/35"
              >
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  onClick={() =>
                    setExpandedId((prev) => (prev === service.id ? '' : service.id))
                  }
                  className="flex w-full items-center justify-between gap-6 px-6 py-6 text-left"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                      <span className="font-mono font-semibold text-amber-300">
                        {service.number}. {service.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{service.cadence}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono text-amber-200">
                        {service.outcomeMetric}
                      </span>
                    </div>
                    <h2 className="mt-2 font-display text-xl font-semibold text-zinc-50 sm:text-2xl">
                      {service.title}
                    </h2>
                  </div>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-amber-300 transition-transform duration-200 ${
                      isExpanded ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isExpanded && (
                  <div className="border-t border-zinc-800/80 px-6 pb-6 pt-5">
                    <p className="max-w-3xl text-sm leading-relaxed text-zinc-300">
                      {service.summary}
                    </p>
                    <h3 className="mt-6 text-xs font-semibold tracking-wider text-zinc-400">
                      Included Deliverables
                    </h3>
                    <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {service.deliverables.map((item) => (
                        <div
                          key={item}
                          className="rounded-xl border border-zinc-800/80 bg-[#09090B]/70 px-4 py-3 text-sm text-zinc-200"
                        >
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Deep-Thinking Strategy Architect (Server-Side Gemini ThinkingLevel.HIGH) */}
      <section className="mx-auto mt-20 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-amber-500/25 bg-[#121216]/90 p-6 backdrop-blur-xl sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-zinc-800/80 pb-6 md:flex-row md:items-center">
            <div>
              <p className="flex items-center gap-2 text-xs font-medium tracking-wider text-amber-300">
                <BrainCircuit className="h-4 w-4" />
                <span>High-Reasoning Growth Architect</span>
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-zinc-50">
                Generate a 90-Day Channel &amp; Budget Allocation Blueprint
              </h2>
            </div>
            <p className="text-xs text-zinc-400">
              Deep-reasoning server analysis tailored to your margin structure
            </p>
          </div>

          <form onSubmit={handleAnalyzeStrategy} className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <label
                htmlFor="strategy-brand"
                className="block text-xs font-medium text-zinc-300"
              >
                Brand, Product &amp; Current Bottleneck
              </label>
              <input
                id="strategy-brand"
                type="text"
                value={brandContext}
                onChange={(e) => setBrandContext(e.target.value)}
                placeholder="e.g. Luxury espresso hardware brand launching $1,400 direct-to-consumer flagship"
                className="mt-1.5 w-full rounded-lg border border-zinc-800 bg-[#09090B] px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-amber-500 focus:outline-none"
              />
            </div>

            <div className="lg:col-span-4">
              <label
                htmlFor="strategy-objective"
                className="block text-xs font-medium text-zinc-300"
              >
                Primary 90-Day Objective
              </label>
              <input
                id="strategy-objective"
                type="text"
                value={targetObjective}
                onChange={(e) => setTargetObjective(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-zinc-800 bg-[#09090B] px-3.5 py-2.5 text-sm text-zinc-100 focus:border-amber-500 focus:outline-none"
              />
            </div>

            <div className="lg:col-span-3 flex flex-col justify-end">
              <label
                htmlFor="strategy-budget"
                className="block text-xs font-medium text-zinc-300"
              >
                Monthly Media + Retainer Budget
              </label>
              <div className="mt-1.5 flex gap-2">
                <select
                  id="strategy-budget"
                  value={monthlyBudget}
                  onChange={(e) => setMonthlyBudget(e.target.value)}
                  className="w-full rounded-lg border border-zinc-800 bg-[#09090B] px-3 py-2.5 text-sm text-zinc-100 focus:border-amber-500 focus:outline-none"
                >
                  <option value="$15,000 / mo">$15,000 / mo</option>
                  <option value="$35,000 / mo">$35,000 / mo</option>
                  <option value="$75,000 / mo">$75,000 / mo</option>
                  <option value="$150,000+ / mo">$150,000+ / mo</option>
                </select>
                <button
                  type="submit"
                  disabled={analyzing}
                  className="inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-amber-500 px-4 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-amber-400 disabled:opacity-60"
                >
                  {analyzing ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Reasoning</span>
                    </>
                  ) : (
                    <span>Analyze</span>
                  )}
                </button>
              </div>
            </div>
          </form>

          {analysisError && (
            <div
              role="alert"
              className="mt-4 rounded-xl border border-red-500/35 bg-red-950/30 px-4 py-3 text-sm text-red-200"
            >
              {analysisError}
            </div>
          )}

          {analysisResult && (
            <div className="mt-8 space-y-6 border-t border-zinc-800/80 pt-6">
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="lg:col-span-8">
                  <p className="text-xs font-semibold tracking-wider text-amber-300">
                    Strategic Thesis
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-200">
                    {analysisResult.executiveSummary}
                  </p>
                </div>
                <div className="rounded-xl border border-amber-500/20 bg-[#09090B]/90 p-4 lg:col-span-4">
                  <p className="text-xs text-zinc-400">Projected 90-Day Lift</p>
                  <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-amber-300">
                    {analysisResult.projectedLiftRange}
                  </p>
                  <p className="mt-2 text-xs text-zinc-400">
                    Risk Control: {analysisResult.riskMitigation}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {analysisResult.channelAllocation.map((ch) => (
                  <div
                    key={ch.channel}
                    className="rounded-xl border border-zinc-800/80 bg-[#09090B]/80 p-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-zinc-100">
                        {ch.channel}
                      </span>
                      <span className="font-mono text-sm font-semibold tabular-nums text-amber-300">
                        {ch.sharePercent}%
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                      {ch.rationale}
                    </p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {analysisResult.ninetyDayRoadmap.map((step) => (
                  <div
                    key={step.phase}
                    className="rounded-xl border border-zinc-800/80 bg-[#09090B]/60 p-4"
                  >
                    <p className="font-mono text-xs text-amber-300">{step.phase}</p>
                    <p className="mt-1 text-sm font-semibold text-zinc-100">
                      {step.focus}
                    </p>
                    <ul className="mt-3 space-y-1.5 text-xs text-zinc-400">
                      {step.keyDeliverables.map((d) => (
                        <li key={d}>· {d}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Tiered Retainer Packages */}
      <section className="mx-auto mt-20 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium tracking-wider text-amber-300">
              Transparent Retainers
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-50">
              Select your deployment velocity.
            </h2>
          </div>

          <div className="inline-flex items-center gap-1 self-start rounded-xl border border-zinc-800 bg-[#121216] p-1">
            <button
              type="button"
              onClick={() => setBillingCycle('monthly')}
              className={`shrink-0 whitespace-nowrap rounded-lg px-4 py-1.5 text-xs font-medium transition-colors ${
                billingCycle === 'monthly'
                  ? 'bg-zinc-800 text-zinc-50'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Monthly Billing
            </button>
            <button
              type="button"
              onClick={() => setBillingCycle('annual')}
              className={`shrink-0 whitespace-nowrap rounded-lg px-4 py-1.5 text-xs font-medium transition-colors ${
                billingCycle === 'annual'
                  ? 'bg-amber-500 text-zinc-950 font-semibold'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Annual (Save 20%)
            </button>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {RETAINER_TIERS.map((tier) => {
            const price =
              billingCycle === 'annual' ? tier.annualMonthlyPrice : tier.monthlyPrice;
            return (
              <div
                key={tier.id}
                className={`flex flex-col justify-between rounded-2xl border p-7 backdrop-blur-xl ${
                  tier.highlighted
                    ? 'border-amber-500/50 bg-[#15151B]'
                    : 'border-zinc-800/90 bg-[#121216]/80'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-xl font-bold text-zinc-50">
                      {tier.name}
                    </h3>
                    {tier.highlighted && (
                      <span className="font-mono text-xs font-medium text-amber-300">
                        Most Selected
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 text-xs text-zinc-400">{tier.audience}</p>

                  <div className="mt-6 flex items-baseline gap-1.5 border-b border-zinc-800/80 pb-6">
                    <span className="font-mono text-3xl font-bold tabular-nums text-zinc-50">
                      ${price.toLocaleString('en-US')}
                    </span>
                    <span className="text-xs text-zinc-400">/ month</span>
                  </div>

                  {/* Concrete Limits Comparison */}
                  <dl className="mt-5 space-y-2.5 text-xs">
                    <div className="flex justify-between gap-4">
                      <dt className="text-zinc-500">Managed Spend</dt>
                      <dd className="font-mono text-right text-zinc-200">{tier.adSpendCap}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-zinc-500">Creative Output</dt>
                      <dd className="font-mono text-right text-zinc-200">
                        {tier.creativeVelocity}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-zinc-500">Dedicated Team</dt>
                      <dd className="text-right text-zinc-200">{tier.dedicatedPod}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-zinc-500">Reporting SLA</dt>
                      <dd className="text-right text-zinc-200">{tier.sla}</dd>
                    </div>
                  </dl>

                  <ul className="mt-6 space-y-2.5 border-t border-zinc-800/80 pt-5 text-sm text-zinc-300">
                    {tier.features.map((feat) => (
                      <li key={feat} className="leading-snug">
                        · {feat}
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectTier(tier.name)}
                  className={`mt-8 inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg px-4 py-3 text-sm font-semibold transition-colors ${
                    tier.highlighted
                      ? 'bg-amber-500 text-zinc-950 hover:bg-amber-400'
                      : 'border border-zinc-700 bg-[#09090B] text-zinc-100 hover:border-amber-500/50 hover:text-amber-300'
                  }`}
                >
                  <span>Deploy {tier.name}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
