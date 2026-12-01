import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  AGENCY_TIMELINE,
  LEADERSHIP_TEAM,
  STUDIO_ASSETS,
  type LeadershipMember,
} from '../data/agencyData';
import type { PageRoute } from '../types/agency';
import { StudioMedia } from '../components/StudioMedia';

interface AboutPageProps {
  onNavigate: (route: PageRoute) => void;
}

function LeadershipCard({ member }: { member: LeadershipMember }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-py * 8).toFixed(2)),
      ry: Number((px * 8).toFixed(2)),
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      style={{
        transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className="flex flex-col justify-between rounded-2xl border border-zinc-800/90 bg-[#121216]/85 p-6 backdrop-blur-xl hover:border-amber-500/40"
    >
      <div>
        <div className="flex items-center justify-between gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-amber-500/30 bg-gradient-to-br from-amber-500/20 to-[#09090B] font-display text-base font-bold text-amber-200">
            {member.monogram}
          </div>
          <span className="font-mono text-xs text-zinc-500">{member.specialty}</span>
        </div>

        <h3 className="mt-5 font-display text-xl font-bold text-zinc-50">
          {member.name}
        </h3>
        <p className="mt-0.5 text-xs font-medium text-amber-300">{member.role}</p>
        <p className="mt-4 text-sm leading-relaxed text-zinc-400">{member.bio}</p>
      </div>

      <p className="mt-6 border-t border-zinc-800/80 pt-4 font-mono text-xs text-zinc-300">
        {member.trackRecord}
      </p>
    </div>
  );
}

const CORE_VALUES = [
  {
    number: '01',
    title: 'Deterministic Attribution',
    body: 'Every creative concept and media dollar maps directly to net contribution margin—never blurred behind blended platform dashboards.',
  },
  {
    number: '02',
    title: 'Swarm Velocity',
    body: 'Brand strategists, motion directors, and frontend engineers sit inside the same pod, compressing campaign cycles from weeks to 72 hours.',
  },
  {
    number: '03',
    title: 'Craft as Conversion Leverage',
    body: 'High-trust typography, disciplined motion, and sub-second page speeds lower customer acquisition cost before a single bid adjusts.',
  },
  {
    number: '04',
    title: 'Zero-Fluff Governance',
    body: 'Clients own their ad accounts, creative source files, and cryptographic brief telemetry inside our native desktop and web portal.',
  },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  const [activeYear, setActiveYear] = useState<string>(
    AGENCY_TIMELINE[AGENCY_TIMELINE.length - 1].year
  );

  const selectedMilestone =
    AGENCY_TIMELINE.find((m) => m.year === activeYear) ?? AGENCY_TIMELINE[0];

  return (
    <div className="relative pb-24">
      {/* About Header */}
      <section className="relative overflow-hidden border-b border-zinc-800/80 py-20">
        <div className="absolute inset-0">
          <StudioMedia
            src={STUDIO_ASSETS.aboutWorkspace}
            alt="RZDX MARKETING BEE modern architectural dark glass workspace at twilight"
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
            Agency Culture &amp; Engineering Ethos
          </p>
          <h1
            className="mt-3 max-w-3xl font-display text-3xl font-bold tracking-tight text-zinc-50 sm:text-5xl"
            style={{ textWrap: 'balance' }}
          >
            Precision of Rust, Strategy of a Swarm.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-300">
            Traditional agencies separate high-craft branding from quantitative media engineering. RZDX MARKETING BEE was founded to fuse systems software rigor with luxury commercial direction.
          </p>
        </div>
      </section>

      {/* Origin Story + Core Values */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl">
              Why we built an agency on systems engineering principles.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-400">
              Most growth campaigns fail in the seam between departments: the brand studio designs assets that don’t convert on mobile feeds, while performance buyers scale ugly templates that erode brand equity.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-zinc-400">
              Our Zurich, New York, and Singapore studios operate as tight four-person pods backed by native Rust ROI modeling and edge-rendered web architecture—ensuring beauty and unit economics reinforce one another.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {CORE_VALUES.map((val) => (
              <div
                key={val.number}
                className="rounded-2xl border border-zinc-800/90 bg-[#121216]/80 p-6 backdrop-blur-xl"
              >
                <span className="font-mono text-xs font-semibold text-amber-300">
                  {val.number}
                </span>
                <h3 className="mt-2 font-display text-lg font-semibold text-zinc-50">
                  {val.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {val.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Agency Timeline */}
      <section className="mx-auto mt-20 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-zinc-800/90 bg-[#121216]/80 p-6 backdrop-blur-xl sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-zinc-800/80 pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium tracking-wider text-amber-300">
                Evolution Timeline
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-bold text-zinc-50">
                Five years of compounding infrastructure
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {AGENCY_TIMELINE.map((m) => {
                const active = m.year === activeYear;
                return (
                  <button
                    key={m.year}
                    type="button"
                    onClick={() => setActiveYear(m.year)}
                    className={`shrink-0 whitespace-nowrap rounded-lg px-4 py-2 font-mono text-xs font-semibold tabular-nums transition-colors ${
                      active
                        ? 'bg-amber-500 text-zinc-950'
                        : 'border border-zinc-800 bg-[#09090B] text-zinc-300 hover:border-amber-500/40'
                    }`}
                  >
                    {m.year}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center">
            <div className="md:col-span-4">
              <p className="font-mono text-4xl font-bold tabular-nums text-amber-300">
                {selectedMilestone.year}
              </p>
              <h3 className="mt-2 font-display text-xl font-bold text-zinc-50">
                {selectedMilestone.title}
              </h3>
            </div>
            <div className="md:col-span-8">
              <p className="text-base font-medium text-zinc-200">
                {selectedMilestone.summary}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                {selectedMilestone.detail}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team Grid */}
      <section className="mx-auto mt-20 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium tracking-wider text-amber-300">
              Principal Leadership
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-50">
              Architects leading every client swarm.
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/contact')}
            className="inline-flex shrink-0 items-center gap-1.5 self-start whitespace-nowrap rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-amber-400 sm:self-auto"
          >
            <span>Book Discovery Session</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {LEADERSHIP_TEAM.map((member) => (
            <LeadershipCard key={member.id} member={member} />
          ))}
        </div>
      </section>
    </div>
  );
}
