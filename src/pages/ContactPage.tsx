import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Loader2 } from 'lucide-react';
import { submitCampaignBrief } from '../services/tauriBridge';
import type { CampaignBrief, PageRoute, SubmissionReceipt } from '../types/agency';

interface ContactPageProps {
  prefillSpend?: number;
  prefillTier?: string;
  onNavigate: (route: PageRoute) => void;
}

const SERVICE_OPTIONS = [
  'Brand Identity & Design',
  'Paid Media & Performance',
  'SEO & Content Ecosystems',
  'Web & Conversion Engineering',
];

const TIER_OPTIONS = ['Starter Hive', 'Growth Swarm', 'Enterprise Apex'];

const TIMELINES = [
  'Immediate (Within 2 Weeks)',
  '30–60 Days',
  'Q1 2027 Launch',
  'Exploratory Planning',
];

const INDUSTRIES = [
  'Luxury & Consumer Hardware',
  'Automotive & Mobility',
  'Enterprise SaaS & FinTech',
  'DTC Beauty & Botanicals',
  'Architectural & Industrial',
];

export function ContactPage({
  prefillSpend,
  prefillTier,
  onNavigate,
}: ContactPageProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [services, setServices] = useState<string[]>([
    'Brand Identity & Design',
    'Paid Media & Performance',
  ]);
  const [retainerTier, setRetainerTier] = useState<string>(
    prefillTier || 'Growth Swarm'
  );
  const [monthlyAdSpend, setMonthlyAdSpend] = useState<number>(
    prefillSpend || 45000
  );
  const [timeline, setTimeline] = useState<string>(TIMELINES[0]);
  const [industry, setIndustry] = useState<string>(INDUSTRIES[0]);

  const [companyName, setCompanyName] = useState('');
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [objectives, setObjectives] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<SubmissionReceipt | null>(null);

  useEffect(() => {
    if (prefillTier) setRetainerTier(prefillTier);
    if (prefillSpend) setMonthlyAdSpend(prefillSpend);
  }, [prefillTier, prefillSpend]);

  const derivedBudgetRange =
    monthlyAdSpend >= 100000
      ? '$50k+ / mo'
      : monthlyAdSpend >= 40000
      ? '$25k – $50k / mo'
      : '$10k – $25k / mo';

  const toggleService = (service: string) => {
    setError(null);
    setServices((prev) =>
      prev.includes(service)
        ? prev.filter((item) => item !== service)
        : [...prev, service]
    );
  };

  const validateStepOne = () => {
    if (services.length === 0) {
      setError('Select at least one service capability to proceed.');
      return false;
    }
    setError(null);
    return true;
  };

  const validateStepThree = () => {
    if (companyName.trim().length < 2) {
      setError('Please enter your company name.');
      return false;
    }
    if (contactName.trim().length < 2) {
      setError('Please enter your full name.');
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail.trim())) {
      setError('Please enter a valid work email address.');
      return false;
    }
    if (objectives.trim().length < 10) {
      setError('Describe your campaign goals in at least 10 characters.');
      return false;
    }
    setError(null);
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStepThree()) return;

    setSubmitting(true);
    setError(null);

    const payload: CampaignBrief = {
      companyName: companyName.trim(),
      contactName: contactName.trim(),
      contactEmail: contactEmail.trim(),
      websiteUrl: websiteUrl.trim() || 'https://',
      industry,
      services,
      retainerTier,
      monthlyAdSpend,
      budgetRange: derivedBudgetRange,
      timeline,
      objectives: objectives.trim(),
    };

    try {
      const result = await submitCampaignBrief(payload);
      setReceipt(result);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Unable to submit campaign brief.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (receipt) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-amber-500/35 bg-[#121216]/90 p-8 backdrop-blur-xl sm:p-10">
          <div className="flex items-center gap-3 text-amber-300">
            <CheckCircle2 className="h-7 w-7 shrink-0" />
            <span className="font-mono text-sm font-semibold">
              Campaign Brief Persisted
            </span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-bold text-zinc-50">
            Brief {receipt.trackingId} is locked in our queue.
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-zinc-300">
            Thank you, {receipt.brief.contactName}. Our principal pod will review your objectives for{' '}
            <strong className="text-zinc-100">{receipt.brief.companyName}</strong> and respond with an initial growth audit within one business day.
          </p>

          <dl className="mt-8 grid grid-cols-1 gap-4 rounded-xl border border-zinc-800 bg-[#09090B] p-5 text-xs sm:grid-cols-2">
            <div>
              <dt className="text-zinc-500">Tracking Identifier</dt>
              <dd className="mt-1 font-mono text-sm font-semibold text-amber-300">
                {receipt.trackingId}
              </dd>
            </div>
            <div>
              <dt className="text-zinc-500">Selected Retainer Pod</dt>
              <dd className="mt-1 font-mono text-sm text-zinc-100">
                {receipt.brief.retainerTier}
              </dd>
            </div>
            <div>
              <dt className="text-zinc-500">Monthly Ad Spend</dt>
              <dd className="mt-1 font-mono text-sm tabular-nums text-zinc-100">
                ${receipt.brief.monthlyAdSpend.toLocaleString('en-US')} / mo
              </dd>
            </div>
            <div>
              <dt className="text-zinc-500">SHA-256 Integrity Digest</dt>
              <dd className="mt-1 truncate font-mono text-[11px] text-zinc-400">
                {receipt.integrityHash}
              </dd>
            </div>
          </dl>

          <div className="mt-8 flex flex-wrap gap-4">
            <button
              type="button"
              onClick={() => onNavigate('/portal')}
              className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-amber-400"
            >
              <span>Inspect in Client Portal</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                setReceipt(null);
                setStep(1);
                setCompanyName('');
                setObjectives('');
              }}
              className="rounded-lg border border-zinc-700 px-5 py-2.5 text-sm font-medium text-zinc-300 hover:border-zinc-500 hover:text-zinc-100"
            >
              Submit Another Brief
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-10">
        <p className="text-xs font-medium tracking-wider text-amber-300">
          Project Estimator &amp; Campaign Brief
        </p>
        <h1
          className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl"
          style={{ textWrap: 'balance' }}
        >
          Scope your growth swarm in three structured steps.
        </h1>
      </div>

      {/* Stepper Header */}
      <div className="mb-8 grid grid-cols-3 gap-3">
        {[
          { num: 1, label: '01. Capabilities & Pod' },
          { num: 2, label: '02. Spend & Timeline' },
          { num: 3, label: '03. Brand & Goals' },
        ].map((item) => {
          const active = step === item.num;
          const completed = step > item.num;
          return (
            <button
              key={item.num}
              type="button"
              onClick={() => {
                if (item.num < step) setStep(item.num as 1 | 2 | 3);
              }}
              className={`rounded-xl border px-4 py-3 text-left font-mono text-xs transition-colors ${
                active
                  ? 'border-amber-500 bg-amber-500/12 text-amber-200'
                  : completed
                  ? 'border-zinc-700 bg-[#121216] text-zinc-200'
                  : 'border-zinc-800/80 bg-[#0D0D11] text-zinc-500'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-zinc-800/90 bg-[#121216]/85 p-6 backdrop-blur-xl sm:p-8"
      >
        {step === 1 && (
          <div className="space-y-8">
            <div>
              <h2 className="font-display text-xl font-semibold text-zinc-50">
                Select required service tracks
              </h2>
              <p className="mt-1 text-xs text-zinc-400">
                Choose one or more disciplines for your engagement.
              </p>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {SERVICE_OPTIONS.map((service) => {
                  const selected = services.includes(service);
                  return (
                    <button
                      key={service}
                      type="button"
                      onClick={() => toggleService(service)}
                      className={`rounded-xl border p-4 text-left text-sm font-medium transition-colors ${
                        selected
                          ? 'border-amber-500 bg-amber-500/12 text-amber-200'
                          : 'border-zinc-800 bg-[#09090B] text-zinc-300 hover:border-zinc-700'
                      }`}
                    >
                      {service}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <h2 className="font-display text-xl font-semibold text-zinc-50">
                Retainer deployment tier
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {TIER_OPTIONS.map((tier) => {
                  const selected = retainerTier === tier;
                  return (
                    <button
                      key={tier}
                      type="button"
                      onClick={() => setRetainerTier(tier)}
                      className={`rounded-xl border px-4 py-3.5 text-left text-sm font-medium transition-colors ${
                        selected
                          ? 'border-amber-500 bg-amber-500 text-zinc-950 font-semibold'
                          : 'border-zinc-800 bg-[#09090B] text-zinc-300 hover:border-zinc-700'
                      }`}
                    >
                      {tier}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex justify-end border-t border-zinc-800 pt-6">
              <button
                type="button"
                onClick={() => {
                  if (validateStepOne()) setStep(2);
                }}
                className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-6 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-amber-400"
              >
                <span>Continue to Budget &amp; Timeline</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-8">
            <div>
              <div className="flex items-center justify-between">
                <label
                  htmlFor="brief-spend"
                  className="font-display text-lg font-semibold text-zinc-50"
                >
                  Planned Monthly Media Ad Spend
                </label>
                <span className="font-mono text-xl font-bold tabular-nums text-amber-300">
                  ${monthlyAdSpend.toLocaleString('en-US')} / mo
                </span>
              </div>
              <input
                id="brief-spend"
                type="range"
                min={5000}
                max={250000}
                step={5000}
                value={monthlyAdSpend}
                onChange={(e) => setMonthlyAdSpend(Number(e.target.value))}
                className="mt-4 h-2 w-full cursor-pointer appearance-none rounded-lg bg-zinc-800 accent-amber-500"
              />
              <div className="mt-2 flex justify-between font-mono text-xs tabular-nums text-zinc-500">
                <span>$5,000 / mo</span>
                <span>Estimated Bracket: {derivedBudgetRange}</span>
                <span>$250,000 / mo</span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="brief-timeline"
                  className="block text-sm font-medium text-zinc-200"
                >
                  Target Launch Window
                </label>
                <select
                  id="brief-timeline"
                  value={timeline}
                  onChange={(e) => setTimeline(e.target.value)}
                  className="mt-2 w-full rounded-lg border border-zinc-800 bg-[#09090B] px-3.5 py-2.5 text-sm text-zinc-100 focus:border-amber-500 focus:outline-none"
                >
                  {TIMELINES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="brief-industry"
                  className="block text-sm font-medium text-zinc-200"
                >
                  Primary Industry Vertical
                </label>
                <select
                  id="brief-industry"
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  className="mt-2 w-full rounded-lg border border-zinc-800 bg-[#09090B] px-3.5 py-2.5 text-sm text-zinc-100 focus:border-amber-500 focus:outline-none"
                >
                  {INDUSTRIES.map((ind) => (
                    <option key={ind} value={ind}>
                      {ind}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-zinc-800 pt-6">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 px-4 py-2.5 text-sm font-medium text-zinc-300 hover:border-zinc-500 hover:text-zinc-100"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back</span>
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-6 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-amber-400"
              >
                <span>Continue to Company Details</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="brief-company"
                  className="block text-xs font-medium text-zinc-300"
                >
                  Company / Brand Name *
                </label>
                <input
                  id="brief-company"
                  type="text"
                  required
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="e.g. Kronos Audio Labs"
                  className="mt-1.5 w-full rounded-lg border border-zinc-800 bg-[#09090B] px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-amber-500 focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="brief-name"
                  className="block text-xs font-medium text-zinc-300"
                >
                  Your Full Name *
                </label>
                <input
                  id="brief-name"
                  type="text"
                  required
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  placeholder="e.g. Jordan Mercer"
                  className="mt-1.5 w-full rounded-lg border border-zinc-800 bg-[#09090B] px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-amber-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="brief-email"
                  className="block text-xs font-medium text-zinc-300"
                >
                  Work Email *
                </label>
                <input
                  id="brief-email"
                  type="email"
                  required
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  placeholder="jordan@company.com"
                  className="mt-1.5 w-full rounded-lg border border-zinc-800 bg-[#09090B] px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-amber-500 focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="brief-website"
                  className="block text-xs font-medium text-zinc-300"
                >
                  Website URL
                </label>
                <input
                  id="brief-website"
                  type="url"
                  value={websiteUrl}
                  onChange={(e) => setWebsiteUrl(e.target.value)}
                  placeholder="https://company.com"
                  className="mt-1.5 w-full rounded-lg border border-zinc-800 bg-[#09090B] px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-amber-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="brief-objectives"
                className="block text-xs font-medium text-zinc-300"
              >
                Strategic Objectives &amp; Target KPIs *
              </label>
              <textarea
                id="brief-objectives"
                rows={4}
                required
                value={objectives}
                onChange={(e) => setObjectives(e.target.value)}
                placeholder="Share your launch timeline, current CAC/ROAS benchmarks, and primary revenue goals..."
                className="mt-1.5 w-full rounded-lg border border-zinc-800 bg-[#09090B] px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-amber-500 focus:outline-none"
              />
            </div>

            <div className="flex items-center justify-between border-t border-zinc-800 pt-6">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 px-4 py-2.5 text-sm font-medium text-zinc-300 hover:border-zinc-500 hover:text-zinc-100"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back</span>
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-6 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-amber-400 disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Submitting Brief</span>
                  </>
                ) : (
                  <>
                    <span>Submit Campaign Brief</span>
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="mt-5 rounded-xl border border-red-500/35 bg-red-950/30 px-4 py-3 text-sm text-red-200"
          >
            {error}
          </div>
        )}
      </form>
    </div>
  );
}
