import { useRef } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import {
  CASE_STUDIES,
  PARTNER_LOGOS,
  SERVICE_OFFERINGS,
  STUDIO_ASSETS,
  TESTIMONIALS,
} from '../data/agencyData';
import type { PageRoute } from '../types/agency';
import { AmbientHiveCanvas } from '../components/AmbientHiveCanvas';
import { KineticMarquee } from '../components/KineticMarquee';
import { RoiSimulator } from '../components/RoiSimulator';
import { StudioMedia } from '../components/StudioMedia';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
  onLaunchWithConfig: (spend: number, tier: string) => void;
}

export function HomePage({ onNavigate, onLaunchWithConfig }: HomePageProps) {
  const roiSectionRef = useRef<HTMLElement | null>(null);

  const scrollToRoi = () => {
    roiSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="relative">
      {/* Full-Viewport Hero */}
      <section className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden bg-[#09090B]">
        <div className="absolute inset-0">
          <StudioMedia
            src={STUDIO_ASSETS.heroWarroom}
            alt="RZDX MARKETING BEE executive campaign war room"
            className="h-full w-full"
            imgClassName="opacity-45 scale-[1.02]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#09090B]/70 via-[#09090B]/75 to-[#09090B]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#09090B] via-[#09090B]/70 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-1/4 h-96 w-96 rounded-full bg-amber-500/12 blur-[120px]"
          />
        </div>

        <AmbientHiveCanvas intensity="hero" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl"
          >
            <p className="text-sm font-medium text-amber-300">
              Brand Architecture · Paid Acquisition · Conversion Engineering
            </p>
            <h1
              className="mt-4 font-display font-bold tracking-tight text-zinc-50"
              style={{
                fontSize: 'clamp(2.35rem, 4.4vw, 4rem)',
                lineHeight: 1.06,
                textWrap: 'balance',
              }}
            >
              Precision growth architecture built for brands that refuse average.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
              RZDX MARKETING BEE unifies luxury commercial direction, algorithmic media buying, and sub-second web engineering into one autonomous growth swarm.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-amber-500 px-6 py-3 text-sm font-semibold text-zinc-950 transition-colors duration-150 hover:bg-amber-400"
              >
                <span>Launch Campaign</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={scrollToRoi}
                className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-amber-500/35 bg-[#121216]/75 px-5 py-3 text-sm font-medium text-amber-200 backdrop-blur-md transition-colors duration-150 hover:border-amber-400 hover:text-amber-100"
              >
                <span>Calculate Your Growth Potential</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>

          {/* Quantitative Proof Strip */}
          <div className="mt-16 grid grid-cols-2 gap-4 border-t border-zinc-800/80 pt-8 sm:grid-cols-4">
            <div>
              <p className="font-mono text-2xl font-semibold tabular-nums text-amber-300 sm:text-3xl">
                340%
              </p>
              <p className="mt-1 text-xs text-zinc-400">Median Blended ROAS</p>
            </div>
            <div>
              <p className="font-mono text-2xl font-semibold tabular-nums text-zinc-50 sm:text-3xl">
                $180M+
              </p>
              <p className="mt-1 text-xs text-zinc-400">Tracked Client Revenue</p>
            </div>
            <div>
              <p className="font-mono text-2xl font-semibold tabular-nums text-zinc-50 sm:text-3xl">
                -54%
              </p>
              <p className="mt-1 text-xs text-zinc-400">Average Acquisition Cost Drop</p>
            </div>
            <div>
              <p className="font-mono text-2xl font-semibold tabular-nums text-amber-200 sm:text-3xl">
                72h
              </p>
              <p className="mt-1 text-xs text-zinc-400">Creative Testing Turnaround</p>
            </div>
          </div>
        </div>
      </section>

      <KineticMarquee />

      {/* Trusted-By Enterprise Partner Strip */}
      <section className="border-b border-zinc-800/70 bg-[#09090B] py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-medium tracking-wider text-zinc-400">
            Trusted by category leaders across hardware, mobility &amp; fintech
          </p>
          <div className="mt-6 grid grid-cols-2 items-center gap-6 text-center sm:grid-cols-3 lg:grid-cols-6">
            {PARTNER_LOGOS.map((brand) => (
              <div
                key={brand}
                className="font-display text-xs font-semibold tracking-[0.18em] text-zinc-400 transition-colors hover:text-amber-300 sm:text-sm"
              >
                {brand}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Agency Pillars (Asymmetric Bento Grid) */}
      <section className="relative py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-wider text-amber-300">
                Integrated Capabilities
              </p>
              <h2
                className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Four disciplines operating as one deterministic revenue engine.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/services')}
              className="inline-flex shrink-0 items-center gap-1.5 self-start whitespace-nowrap text-sm font-medium text-amber-300 transition-colors hover:text-amber-200 md:self-auto"
            >
              <span>Explore Full Service Matrix</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-12">
            {SERVICE_OFFERINGS.map((service, index) => {
              const spanClass =
                index === 0 || index === 3 ? 'lg:col-span-7' : 'lg:col-span-5';
              return (
                <div
                  key={service.id}
                  className={`${spanClass} group flex flex-col justify-between rounded-2xl border border-zinc-800/90 bg-[#121216]/80 p-7 backdrop-blur-xl transition-colors duration-200 hover:border-amber-500/35`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-mono text-xs font-semibold text-amber-400">
                        {service.number}. {service.category}
                      </span>
                      <span className="font-mono text-xs tabular-nums text-zinc-400">
                        {service.cadence}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-zinc-50 sm:text-2xl">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                      {service.summary}
                    </p>
                  </div>

                  <div className="mt-8 flex items-center justify-between border-t border-zinc-800/80 pt-4">
                    <span className="font-mono text-sm font-semibold tabular-nums text-amber-200">
                      {service.outcomeMetric}
                    </span>
                    <button
                      type="button"
                      onClick={() => onNavigate('/services')}
                      className="text-xs font-medium text-zinc-300 transition-colors group-hover:text-amber-300"
                    >
                      Inspect Deliverables →
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive ROI Preview Engine */}
      <section ref={roiSectionRef} className="relative border-y border-zinc-800/70 bg-[#0B0B0E] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RoiSimulator onLaunchWithConfig={onLaunchWithConfig} />
        </div>
      </section>

      {/* Proof of Impact: Featured Case Studies + Attributable Testimonials */}
      <section className="relative py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-medium tracking-wider text-amber-300">
                Verified Client Outcomes
              </p>
              <h2
                className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Recent launches backed by audited attribution.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/work')}
              className="inline-flex shrink-0 items-center gap-1.5 self-start whitespace-nowrap text-sm font-medium text-amber-300 transition-colors hover:text-amber-200 md:self-auto"
            >
              <span>View All 6 Case Studies</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {CASE_STUDIES.slice(0, 2).map((cs) => (
              <button
                key={cs.id}
                type="button"
                onClick={() => onNavigate('/work')}
                className="group overflow-hidden rounded-2xl border border-zinc-800/90 bg-[#121216]/85 text-left transition-colors hover:border-amber-500/40"
              >
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <StudioMedia
                    src={cs.image}
                    alt={`${cs.client} campaign showcase`}
                    code={cs.plateCode}
                    title={cs.client}
                    className="h-full w-full"
                    imgClassName="transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 text-xs text-zinc-400">
                    <span>{cs.industry}</span>
                    <span aria-hidden="true">·</span>
                    <span>{cs.region}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono text-amber-300">{cs.primaryBadge}</span>
                  </div>
                  <h3 className="mt-2 font-display text-xl font-semibold text-zinc-50">
                    {cs.client}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {cs.headline}
                  </p>
                </div>
              </button>
            ))}
          </div>

          {/* Client Testimonials */}
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <blockquote
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-zinc-800/80 bg-[#121216]/70 p-6 backdrop-blur-xl"
              >
                <div>
                  <p className="font-mono text-xs font-medium text-amber-300">
                    {item.outcome}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>
                <footer className="mt-6 border-t border-zinc-800/70 pt-4">
                  <p className="text-sm font-semibold text-zinc-100">{item.name}</p>
                  <p className="text-xs text-zinc-400">
                    {item.role}, {item.company}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
