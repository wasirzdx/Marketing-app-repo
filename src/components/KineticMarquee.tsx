const MARQUEE_ITEMS = [
  '340% AVG ROAS',
  '50M+ IMPRESSIONS',
  'BRAND ARCHITECTURE',
  'PERFORMANCE MARKETING',
  '-54% BLENDED CAC',
  'CONVERSION ENGINEERING',
];

export function KineticMarquee() {
  return (
    <div
      aria-label="Agency performance metrics"
      className="relative overflow-hidden border-y border-amber-500/15 bg-[#121216]/80 py-3.5 backdrop-blur-md"
    >
      <div className="animate-marquee flex items-center">
        {[0, 1].map((dupIndex) => (
          <div key={dupIndex} className="flex shrink-0 items-center">
            {MARQUEE_ITEMS.map((item, idx) => (
              <div key={`${dupIndex}-${idx}`} className="flex items-center">
                <span className="font-mono text-xs font-medium tracking-[0.18em] text-amber-200/90 sm:text-sm">
                  {item}
                </span>
                <span
                  aria-hidden="true"
                  className="mx-6 text-amber-500/60"
                >
                  •
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
