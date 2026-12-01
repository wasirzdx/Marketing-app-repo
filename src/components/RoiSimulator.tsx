import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  calculateRoiProjection,
  calculateRoiProjectionSync,
  isTauriRuntime,
} from '../services/tauriBridge';
import type { RoiInputs, RoiProjection } from '../types/agency';

interface RoiSimulatorProps {
  onLaunchWithConfig?: (spend: number, tier: string) => void;
}

const VERTICALS = [
  'Luxury & Consumer Hardware',
  'Automotive & Mobility',
  'Enterprise SaaS & FinTech',
  'DTC Beauty & Botanicals',
];

const TIERS = ['Starter Hive', 'Growth Swarm', 'Enterprise Apex'];

export function RoiSimulator({ onLaunchWithConfig }: RoiSimulatorProps) {
  const [inputs, setInputs] = useState<RoiInputs>({
    monthlyAdSpend: 45000,
    averageOrderValue: 320,
    currentConversionRate: 2.4,
    industryVertical: VERTICALS[0],
    serviceIntensity: 'Growth Swarm',
  });

  const [projection, setProjection] = useState<RoiProjection>(() =>
    calculateRoiProjectionSync({
      monthlyAdSpend: 45000,
      averageOrderValue: 320,
      currentConversionRate: 2.4,
      industryVertical: VERTICALS[0],
      serviceIntensity: 'Growth Swarm',
    })
  );

  useEffect(() => {
    let active = true;
    calculateRoiProjection(inputs).then((result) => {
      if (active) setProjection(result);
    });
    return () => {
      active = false;
    };
  }, [inputs]);

  const maxRev = Math.max(
    ...projection.monthlyCurve.map((p) => p.projectedRevenue),
    1
  );

  const chartWidth = 640;
  const chartHeight = 200;
  const padX = 20;
  const padY = 18;
  const innerW = chartWidth - padX * 2;
  const innerH = chartHeight - padY * 2;

  const projectedPoints = projection.monthlyCurve
    .map((pt, idx) => {
      const x = padX + (idx / Math.max(projection.monthlyCurve.length - 1, 1)) * innerW;
      const y = padY + innerH - (pt.projectedRevenue / maxRev) * innerH;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  const baselinePoints = projection.monthlyCurve
    .map((pt, idx) => {
      const x = padX + (idx / Math.max(projection.monthlyCurve.length - 1, 1)) * innerW;
      const y = padY + innerH - (pt.baselineRevenue / maxRev) * innerH;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  const areaPolygon = `${padX},${padY + innerH} ${projectedPoints} ${
    padX + innerW
  },${padY + innerH}`;

  const formatCurrency = (val: number) =>
    new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(val);

  return (
    <div className="rounded-2xl border border-amber-500/20 bg-[#121216]/85 p-6 backdrop-blur-xl sm:p-8">
      <div className="flex flex-col justify-between gap-4 border-b border-zinc-800/80 pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-medium tracking-wider text-amber-300">
            Interactive Growth Modeler · {isTauriRuntime() ? 'Native Rust Engine' : 'Deterministic Projection'}
          </p>
          <h3 className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-zinc-50">
            12-Month Revenue &amp; ROAS Simulation
          </h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {TIERS.map((tier) => {
            const active = inputs.serviceIntensity === tier;
            return (
              <button
                key={tier}
                type="button"
                onClick={() => setInputs((prev) => ({ ...prev, serviceIntensity: tier }))}
                className={`shrink-0 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-150 ${
                  active
                    ? 'bg-amber-500 text-zinc-950'
                    : 'border border-zinc-800 bg-[#09090B] text-zinc-300 hover:border-amber-500/40 hover:text-zinc-100'
                }`}
              >
                {tier}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Controls Column */}
        <div className="space-y-6 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between text-sm">
              <label htmlFor="roi-spend" className="font-medium text-zinc-200">
                Monthly Ad Spend
              </label>
              <span className="font-mono text-sm font-semibold tabular-nums text-amber-300">
                {formatCurrency(inputs.monthlyAdSpend)}
              </span>
            </div>
            <input
              id="roi-spend"
              type="range"
              min={5000}
              max={250000}
              step={5000}
              value={inputs.monthlyAdSpend}
              onChange={(e) =>
                setInputs((prev) => ({ ...prev, monthlyAdSpend: Number(e.target.value) }))
              }
              className="mt-2.5 h-2 w-full cursor-pointer appearance-none rounded-lg bg-zinc-800 accent-amber-500"
            />
            <div className="mt-1 flex justify-between font-mono text-[11px] tabular-nums text-zinc-500">
              <span>$5k</span>
              <span>$125k</span>
              <span>$250k</span>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-sm">
              <label htmlFor="roi-aov" className="font-medium text-zinc-200">
                Average Order / Contract Value
              </label>
              <span className="font-mono text-sm font-semibold tabular-nums text-amber-300">
                {formatCurrency(inputs.averageOrderValue)}
              </span>
            </div>
            <input
              id="roi-aov"
              type="range"
              min={60}
              max={2500}
              step={20}
              value={inputs.averageOrderValue}
              onChange={(e) =>
                setInputs((prev) => ({ ...prev, averageOrderValue: Number(e.target.value) }))
              }
              className="mt-2.5 h-2 w-full cursor-pointer appearance-none rounded-lg bg-zinc-800 accent-amber-500"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-sm">
              <label htmlFor="roi-cvr" className="font-medium text-zinc-200">
                Current Funnel Conversion Rate
              </label>
              <span className="font-mono text-sm font-semibold tabular-nums text-amber-300">
                {inputs.currentConversionRate.toFixed(1)}%
              </span>
            </div>
            <input
              id="roi-cvr"
              type="range"
              min={0.6}
              max={8.0}
              step={0.2}
              value={inputs.currentConversionRate}
              onChange={(e) =>
                setInputs((prev) => ({
                  ...prev,
                  currentConversionRate: Number(e.target.value),
                }))
              }
              className="mt-2.5 h-2 w-full cursor-pointer appearance-none rounded-lg bg-zinc-800 accent-amber-500"
            />
          </div>

          <div>
            <label
              htmlFor="roi-vertical"
              className="block text-sm font-medium text-zinc-200"
            >
              Industry Vertical
            </label>
            <select
              id="roi-vertical"
              value={inputs.industryVertical}
              onChange={(e) =>
                setInputs((prev) => ({ ...prev, industryVertical: e.target.value }))
              }
              className="mt-2 w-full rounded-lg border border-zinc-800 bg-[#09090B] px-3.5 py-2.5 text-sm text-zinc-100 focus:border-amber-500 focus:outline-none"
            >
              {VERTICALS.map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Output Metrics & SVG Scaling Curve */}
        <div className="flex flex-col justify-between gap-6 lg:col-span-7">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="rounded-xl border border-zinc-800/90 bg-[#09090B]/90 p-4">
              <p className="text-xs text-zinc-400">Projected ROAS</p>
              <p className="mt-1.5 font-mono text-2xl font-semibold tabular-nums text-amber-300">
                {projection.projectedRoas.toFixed(2)}x
              </p>
            </div>
            <div className="rounded-xl border border-zinc-800/90 bg-[#09090B]/90 p-4">
              <p className="text-xs text-zinc-400">Projected CPA</p>
              <p className="mt-1.5 font-mono text-2xl font-semibold tabular-nums text-zinc-50">
                ${projection.projectedCpa.toFixed(0)}
              </p>
              <p className="mt-0.5 font-mono text-[11px] tabular-nums text-emerald-400">
                -{projection.cpaReductionPct.toFixed(1)}% vs baseline
              </p>
            </div>
            <div className="rounded-xl border border-zinc-800/90 bg-[#09090B]/90 p-4">
              <p className="text-xs text-zinc-400">12-Mo Revenue</p>
              <p className="mt-1.5 font-mono text-xl font-semibold tabular-nums text-zinc-50 sm:text-2xl">
                {formatCurrency(projection.annualRevenueProjection)}
              </p>
            </div>
            <div className="rounded-xl border border-zinc-800/90 bg-[#09090B]/90 p-4">
              <p className="text-xs text-zinc-400">Net Growth Lift</p>
              <p className="mt-1.5 font-mono text-xl font-semibold tabular-nums text-amber-200 sm:text-2xl">
                +{formatCurrency(projection.netRevenueLift)}
              </p>
            </div>
          </div>

          {/* 12-Month Scaling Curve SVG */}
          <div className="rounded-xl border border-zinc-800/90 bg-[#09090B]/90 p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-400">
              <span>12-Month Compounding Revenue Trajectory</span>
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1.5">
                  <span className="h-0.5 w-4 bg-amber-400" />
                  <span>RZDX Swarm Curve</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-0.5 w-4 border-t border-dashed border-zinc-500" />
                  <span>Static Baseline</span>
                </span>
              </div>
            </div>

            <svg
              viewBox={`0 0 ${chartWidth} ${chartHeight}`}
              className="h-44 w-full overflow-visible"
              role="img"
              aria-label="12-month projected revenue curve compared to static baseline"
            >
              <defs>
                <linearGradient id="amberCurveFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.32" />
                  <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.01" />
                </linearGradient>
              </defs>

              {[0.25, 0.5, 0.75].map((ratio) => {
                const y = padY + innerH * ratio;
                return (
                  <line
                    key={ratio}
                    x1={padX}
                    y1={y}
                    x2={padX + innerW}
                    y2={y}
                    stroke="rgba(255,255,255,0.06)"
                    strokeWidth="1"
                  />
                );
              })}

              <polygon points={areaPolygon} fill="url(#amberCurveFill)" />
              <polyline
                points={baselinePoints}
                fill="none"
                stroke="#71717A"
                strokeWidth="1.5"
                strokeDasharray="5 5"
              />
              <polyline
                points={projectedPoints}
                fill="none"
                stroke="#F59E0B"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {projection.monthlyCurve.map((pt, idx) => {
                const x =
                  padX +
                  (idx / Math.max(projection.monthlyCurve.length - 1, 1)) * innerW;
                const y = padY + innerH - (pt.projectedRevenue / maxRev) * innerH;
                return (
                  <g key={pt.month}>
                    <circle cx={x} cy={y} r="3" fill="#FDE68A" />
                    {(idx === 0 || idx === 5 || idx === 11) && (
                      <text
                        x={x}
                        y={chartHeight - 2}
                        textAnchor="middle"
                        className="fill-zinc-500 font-mono text-[10px]"
                      >
                        {pt.label}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>

          {onLaunchWithConfig && (
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs text-zinc-400">
                Lock this budget and tier directly into your campaign brief.
              </p>
              <button
                type="button"
                onClick={() =>
                  onLaunchWithConfig(inputs.monthlyAdSpend, inputs.serviceIntensity)
                }
                className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-amber-400"
              >
                <span>Build Brief With This Forecast</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
