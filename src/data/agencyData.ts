export const STUDIO_ASSETS = {
  heroWarroom: '/src/assets/images/hero_agency_warroom_1796148608710.jpg',
  servicesAbstract: '/src/assets/images/services_abstract_amber_1796148610196.jpg',
  workStudio: '/src/assets/images/work_commercial_studio_1796148610174.jpg',
  aboutWorkspace: '/src/assets/images/about_glass_workspace_1796148611395.jpg',
  caseLuxuryAudio: '/src/assets/images/case_study_luxury_audio_1796148610598.jpg',
  caseEvMobility: '/src/assets/images/case_study_ev_mobility_1796148611722.jpg',
} as const;

export interface ServiceOffering {
  id: string;
  number: string;
  category:
    | 'Brand Identity & Design'
    | 'Paid Media & Performance'
    | 'SEO & Content Ecosystems'
    | 'Web & Conversion Engineering';
  title: string;
  summary: string;
  outcomeMetric: string;
  deliverables: string[];
  cadence: string;
}

export const SERVICE_OFFERINGS: ServiceOffering[] = [
  {
    id: 'brand-architecture',
    number: '01',
    category: 'Brand Identity & Design',
    title: 'Brand Identity & Visual Systems',
    summary:
      'Complete brand architecture, modular design tokens, commercial art direction, and launch packaging engineered to command category pricing power.',
    outcomeMetric: '+38% Avg Price Realization',
    deliverables: [
      'Positioning thesis, verbal identity & executive narrative deck',
      'Multi-surface visual identity, bespoke typography & component tokens',
      'Commercial 3D product renders & studio art direction playbook',
      'Interactive Figma-to-production brand specification vault',
    ],
    cadence: '4–6 Week Foundation Sprint',
  },
  {
    id: 'paid-media',
    number: '02',
    category: 'Paid Media & Performance',
    title: 'Paid Media & Swarm Acquisition',
    summary:
      'Full-funnel creative testing and algorithmic bid management across Meta, Google Search/Shopping, YouTube, and TikTok with server-side CAPI attribution.',
    outcomeMetric: '340% Avg Blended ROAS',
    deliverables: [
      'Weekly creative iteration sprints (12–24 motion & static variants)',
      'Server-side conversion tracking & incrementality holdout modeling',
      'Cross-channel budget pacing across Meta, Google Ads & TikTok',
      'Automated margin-aware bid rules tied to net contribution profit',
    ],
    cadence: 'Continuous Weekly Sprints',
  },
  {
    id: 'seo-ecosystems',
    number: '03',
    category: 'SEO & Content Ecosystems',
    title: 'Technical SEO & Authority Moat',
    summary:
      'Programmatic search architecture, schema engineering, and high-intent editorial hubs built to capture non-branded commercial demand at zero marginal CPC.',
    outcomeMetric: '+240% Organic Pipeline in 6 Mo',
    deliverables: [
      'Crawl budget optimization, Core Web Vitals & Schema.org graphs',
      'Bottom-of-funnel comparison matrices & programmatic landing hubs',
      'Executive thought-leadership & digital PR link velocity program',
      'AI search citation optimization & structured entity mapping',
    ],
    cadence: 'Bi-Weekly Publishing & Audits',
  },
  {
    id: 'web-conversion',
    number: '04',
    category: 'Web & Conversion Engineering',
    title: 'Web & Conversion Engineering',
    summary:
      'Sub-second React & edge-rendered landing experiences, interactive ROI configurators, and checkout funnel telemetry built for maximum conversion yield.',
    outcomeMetric: '-54% Cost Per Acquisition',
    deliverables: [
      'Custom React/TypeScript storefront & high-velocity landing funnels',
      'Multivariate split testing on hero offers, pricing tables & checkout',
      'Interactive product configurators & automated CRM lead routing',
      'Real-time session telemetry & 99+ Lighthouse performance tuning',
    ],
    cadence: '2-Week Deployment Cycles',
  },
];

export interface RetainerTier {
  id: string;
  name: string;
  audience: string;
  monthlyPrice: number;
  annualMonthlyPrice: number;
  adSpendCap: string;
  creativeVelocity: string;
  dedicatedPod: string;
  sla: string;
  highlighted?: boolean;
  features: string[];
}

export const RETAINER_TIERS: RetainerTier[] = [
  {
    id: 'starter-hive',
    name: 'Starter Hive',
    audience: 'For seed & Series A product launches',
    monthlyPrice: 8500,
    annualMonthlyPrice: 6800,
    adSpendCap: 'Up to $40k / mo managed spend',
    creativeVelocity: '8 ad concepts / month',
    dedicatedPod: '2 specialists + Growth Lead',
    sla: 'Bi-weekly telemetry & sprint sync',
    features: [
      'Single-channel paid acquisition (Meta or Google)',
      'Core landing page & conversion audit',
      'Server-side pixel & GA4 attribution setup',
      'Monthly executive performance readout',
    ],
  },
  {
    id: 'growth-swarm',
    name: 'Growth Swarm',
    audience: 'For scaling DTC & B2B revenue teams',
    monthlyPrice: 16500,
    annualMonthlyPrice: 13200,
    adSpendCap: 'Up to $150k / mo managed spend',
    creativeVelocity: '24 ad concepts + 2 landing builds / mo',
    dedicatedPod: '4-person full-stack growth pod',
    sla: 'Weekly war-room sprint + Slack bridge',
    highlighted: true,
    features: [
      'Multi-channel Meta, Google, TikTok & YouTube buying',
      'Custom React conversion pages & A/B experimentation',
      'Technical SEO & high-intent editorial cluster',
      'Custom Looker / Client Portal attribution dashboard',
    ],
  },
  {
    id: 'enterprise-apex',
    name: 'Enterprise Apex',
    audience: 'For category leaders & global launches',
    monthlyPrice: 28000,
    annualMonthlyPrice: 22400,
    adSpendCap: 'Unlimited global ad spend',
    creativeVelocity: 'Unlimited studio + motion production',
    dedicatedPod: '6-person embedded creative & eng pod',
    sla: 'Daily optimization + Tauri desktop telemetry',
    features: [
      'Full brand architecture + global commercial shoots',
      'Multi-market localization across NA, EMEA & APAC',
      'Bespoke interactive web apps & ROI configurators',
      'Executive board reporting & incrementality testing',
    ],
  },
];

export interface CaseStudy {
  id: string;
  client: string;
  category:
    | 'Brand Identity & Design'
    | 'Paid Media & Performance'
    | 'SEO & Content Ecosystems'
    | 'Web & Conversion Engineering';
  industry: string;
  year: string;
  region: string;
  headline: string;
  primaryBadge: string;
  secondaryBadge: string;
  image?: string;
  plateAccent: string;
  plateCode: string;
  challenge: string;
  strategy: string;
  creativeExecution: string;
  metrics: Array<{ label: string; before: string; after: string; delta: string }>;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'aurora-acoustics',
    client: 'Aurora Acoustics',
    category: 'Brand Identity & Design',
    industry: 'Luxury Consumer Hardware',
    year: '2026',
    region: 'North America & DACH',
    headline: 'Re-architecting a flagship planar-magnetic headphone launch to $4.2M in 90 days.',
    primaryBadge: '+412% Revenue',
    secondaryBadge: '-54% CAC',
    image: STUDIO_ASSETS.caseLuxuryAudio,
    plateAccent: 'from-amber-500/20 via-zinc-900 to-[#09090B]',
    plateCode: 'AUR-01',
    challenge:
      'Aurora Acoustics possessed class-leading acoustic engineering, yet its legacy storefront looked utilitarian and struggled to justify a $690 retail price point against legacy audio incumbents.',
    strategy:
      'We stripped back generic spec sheets and rebuilt the brand around tactile industrial luxury—pairing dark basalt studio photography, interactive acoustic frequency visualizers, and sequenced pre-order scarcity.',
    creativeExecution:
      'Produced 32 modular 4K product films, rebuilt the React PDP with sub-300ms checkout transitions, and deployed creator seeding across audiophile engineering channels.',
    metrics: [
      { label: '90-Day Launch Revenue', before: '$820K', after: '$4.20M', delta: '+412%' },
      { label: 'Blended Acquisition Cost', before: '$148', after: '$68', delta: '-54%' },
      { label: 'Product Page Conversion', before: '1.6%', after: '4.3%', delta: '+169%' },
    ],
  },
  {
    id: 'veloce-electric',
    client: 'Veloce Electric',
    category: 'Paid Media & Performance',
    industry: 'Automotive & Mobility',
    year: '2026',
    region: 'United States & UK',
    headline: 'Scaling refundable EV grand-tourer reservations with precision geo-fenced media.',
    primaryBadge: '+318% Pipeline',
    secondaryBadge: '$18.4M Orders',
    image: STUDIO_ASSETS.caseEvMobility,
    plateAccent: 'from-amber-400/20 via-stone-900 to-[#09090B]',
    plateCode: 'VEL-02',
    challenge:
      'High-ticket EV reservation funnels suffer severe drop-off between initial configurator interest and refundable deposit completion when generic automotive display ads drive unqualified traffic.',
    strategy:
      'Implemented server-side CRM feedback loops tying Meta and YouTube ad cohorts directly to verified deposit completions, shifting budget away from impressions toward high-intent configurator sessions.',
    creativeExecution:
      'Shot architectural concrete pavilion launch spots and built an interactive range-and-lease telemetry widget directly inside the reservation flow.',
    metrics: [
      { label: 'Qualified Reservations', before: '142 / mo', after: '594 / mo', delta: '+318%' },
      { label: 'Cost Per Deposit', before: '$1,120', after: '$410', delta: '-63%' },
      { label: 'Configurator Completion', before: '21%', after: '58%', delta: '+176%' },
    ],
  },
  {
    id: 'kestrel-robotics',
    client: 'Kestrel Robotics',
    category: 'Web & Conversion Engineering',
    industry: 'Industrial Automation',
    year: '2025',
    region: 'Global Enterprise',
    headline: 'Engineering an interactive warehouse ROI simulator that cut enterprise sales cycles in half.',
    primaryBadge: '+245% SQLs',
    secondaryBadge: '-41% Sales Cycle',
    plateAccent: 'from-amber-500/25 via-zinc-900 to-[#09090B]',
    plateCode: 'KST-03',
    challenge:
      'Procurement directors spent months requesting custom spreadsheets before scheduling a pilot with Kestrel Robotics.',
    strategy:
      'Replaced gated static PDFs with an interactive throughput & payback calculator connected directly to engineering calendar routing.',
    creativeExecution:
      'Delivered a minimalist dark-mode specification microsite, isometric CAD motion diagrams, and instant PDF proposal exports.',
    metrics: [
      { label: 'Sales-Qualified Leads', before: '18 / mo', after: '62 / mo', delta: '+245%' },
      { label: 'Median Sales Cycle', before: '112 Days', after: '66 Days', delta: '-41%' },
      { label: 'Demo Show Rate', before: '61%', after: '89%', delta: '+46%' },
    ],
  },
  {
    id: 'solvay-botanicals',
    client: 'Solvay Botanicals',
    category: 'Paid Media & Performance',
    industry: 'Clinical Skincare DTC',
    year: '2025',
    region: 'North America',
    headline: 'Turning high-churn paid social clicks into a 4.9x blended ROAS subscription engine.',
    primaryBadge: '4.9x ROAS',
    secondaryBadge: '+186% LTV',
    plateAccent: 'from-amber-300/20 via-neutral-900 to-[#09090B]',
    plateCode: 'SLV-04',
    challenge:
      'Rising Meta CPMs eroded first-order profitability while subscription retention stalled at 45 days.',
    strategy:
      'Restructured acquisition around diagnostic regimen bundles and synchronized post-purchase replenishment SMS/email sequences.',
    creativeExecution:
      'Produced dermatologist-backed clinical efficacy shorts and streamlined a 2-step refill subscription portal.',
    metrics: [
      { label: 'Blended Ad ROAS', before: '2.3x', after: '4.9x', delta: '+113%' },
      { label: '6-Month Customer LTV', before: '$142', after: '$406', delta: '+186%' },
      { label: 'Subscription Opt-In', before: '19%', after: '47%', delta: '+147%' },
    ],
  },
  {
    id: 'helios-fintech',
    client: 'Helios Treasury',
    category: 'SEO & Content Ecosystems',
    industry: 'Enterprise FinTech',
    year: '2026',
    region: 'US & Europe',
    headline: 'Capturing 520% more organic CFO signups through programmatic treasury benchmarks.',
    primaryBadge: '+520% Organic',
    secondaryBadge: '0.4s Page Load',
    plateAccent: 'from-amber-500/20 via-slate-900 to-[#09090B]',
    plateCode: 'HLS-05',
    challenge:
      'Helios was spending $95/click on competitive B2B search terms with an outdated CMS weighing down Core Web Vitals.',
    strategy:
      'Built 180 programmatic multi-entity cash-management guides paired with live yield calculators and structured JSON-LD schema.',
    creativeExecution:
      'Migrated marketing architecture to an edge-cached React stack and published quarterly CFO liquidity research reports.',
    metrics: [
      { label: 'Organic Demo Signups', before: '35 / mo', after: '217 / mo', delta: '+520%' },
      { label: 'Largest Contentful Paint', before: '3.4s', after: '0.4s', delta: '-88%' },
      { label: 'Top-3 Non-Brand Keywords', before: '24', after: '198', delta: '+725%' },
    ],
  },
  {
    id: 'monolith-arch',
    client: 'Monolith Glass',
    category: 'SEO & Content Ecosystems',
    industry: 'Architectural Materials',
    year: '2025',
    region: 'EMEA & North America',
    headline: 'Building an architect specification moat generating $4.8M in commercial project pipeline.',
    primaryBadge: '$4.8M Pipeline',
    secondaryBadge: '+290% Search Share',
    plateAccent: 'from-amber-400/20 via-zinc-900 to-[#09090B]',
    plateCode: 'MNL-06',
    challenge:
      'Commercial architects struggled to find acoustic and thermal glazing specs online, forcing manual rep inquiries.',
    strategy:
      'Indexed every BIM/CAD datasheet into a searchable specification library optimized for architectural procurement queries.',
    creativeExecution:
      'Designed dark-slate structural specimen cards, interactive thermal U-value comparisons, and instant sample kit ordering.',
    metrics: [
      { label: 'Qualified Spec Pipeline', before: '$1.1M', after: '$4.8M', delta: '+336%' },
      { label: 'Organic Search Share', before: '11%', after: '43%', delta: '+290%' },
      { label: 'Sample Kit Requests', before: '28 / mo', after: '114 / mo', delta: '+307%' },
    ],
  },
];

export interface LeadershipMember {
  id: string;
  name: string;
  role: string;
  specialty: string;
  monogram: string;
  bio: string;
  trackRecord: string;
}

export const LEADERSHIP_TEAM: LeadershipMember[] = [
  {
    id: 'r-zander',
    name: 'Rafe Zander',
    role: 'Founder & Chief Architect',
    specialty: 'Systems Growth & Rust Telemetry',
    monogram: 'RZ',
    bio: 'Former staff performance systems engineer who founded RZDX MARKETING BEE to replace agency guesswork with deterministic attribution and precision design.',
    trackRecord: 'Scaled $180M+ in tracked client revenue across 40+ product launches.',
  },
  {
    id: 'd-korsak',
    name: 'Daria Korsak',
    role: 'Executive Creative Director',
    specialty: 'Luxury Brand & Industrial Art Direction',
    monogram: 'DK',
    bio: 'Led global hardware and mobility identity programs in Zurich and New York before shaping RZDX’s signature obsidian-and-amber editorial craft.',
    trackRecord: 'Three-time Red Dot & D&AD commercial direction honoree.',
  },
  {
    id: 'x-chen',
    name: 'Xavier Chen',
    role: 'Head of Performance Swarm',
    specialty: 'Algorithmic Paid Media & Incrementality',
    monogram: 'XC',
    bio: 'Architects cross-platform creative testing engines and Bayesian holdout experiments across Meta, Google, and programmatic video.',
    trackRecord: 'Maintained 3.4x+ blended ROAS across $65M in managed annual spend.',
  },
  {
    id: 'm-alvarez',
    name: 'Mira Alvarez',
    role: 'VP of Conversion Engineering',
    specialty: 'Edge Web & Checkout Optimization',
    monogram: 'MA',
    bio: 'Leads frontend engineering and technical SEO infrastructure, turning sluggish marketing sites into sub-second revenue instruments.',
    trackRecord: 'Delivered +142% median lift in landing page conversion rates.',
  },
];

export interface TimelineMilestone {
  year: string;
  title: string;
  summary: string;
  detail: string;
}

export const AGENCY_TIMELINE: TimelineMilestone[] = [
  {
    year: '2021',
    title: 'Zero-Fluff Origins in Zurich',
    summary: 'Founded as a two-person technical growth & brand consultancy.',
    detail:
      'Built custom server-side attribution pipelines for European hardware startups tired of opaque agency retainer fees.',
  },
  {
    year: '2022',
    title: 'The Hive Pod Model',
    summary: 'Unified creative direction and media buying into autonomous 4-person swarms.',
    detail:
      'Eliminated the handoff lag between brand designers and performance buyers—cutting creative turnaround from 3 weeks to 72 hours.',
  },
  {
    year: '2024',
    title: 'New York & Singapore Studios',
    summary: 'Expanded into 24-hour global campaign coverage across NA, EMEA, and APAC.',
    detail:
      'Surpassed $50M in annual managed ad spend with dedicated commercial production stages in Brooklyn and Marina Bay.',
  },
  {
    year: '2026',
    title: 'Native Rust Desktop Telemetry',
    summary: 'Shipped the RZDX Tauri v2 client for offline-resilient brief management & ROI modeling.',
    detail:
      'Gave enterprise CMOs deterministic local ROI simulation, cryptographic brief integrity, and zero-latency campaign governance.',
  },
];

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
  outcome: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote:
      'Before RZDX, our agency burned six figures on generic lifestyle ads with zero incrementality proof. Within eight weeks of rebuilding our brand architecture and CAPI pipeline, our cost per acquisition dropped by 54% while launch revenue crossed $4.2M.',
    name: 'Elena Vance',
    role: 'Chief Marketing Officer',
    company: 'Aurora Acoustics Ltd.',
    outcome: '+412% Launch Revenue in 90 Days',
  },
  {
    id: 't2',
    quote:
      'They operate like a software engineering team wrapped inside a luxury design house. Replacing our static spec PDFs with their interactive ROI simulator doubled our enterprise demo velocity in one quarter.',
    name: 'Sora Takahashi',
    role: 'VP of Revenue',
    company: 'Helios Treasury Systems',
    outcome: '+520% Organic Demo Pipeline',
  },
  {
    id: 't3',
    quote:
      'Our reservation funnel used to leak qualified buyers at the deposit screen. RZDX re-engineered the configurator UX and tied Meta bidding directly to completed deposits, cutting deposit CPA by 63%.',
    name: 'Marcus Sterling',
    role: 'Head of Global Growth',
    company: 'Veloce Electric Mobility',
    outcome: '$18.4M Reservation Orders',
  },
];

export const PARTNER_LOGOS = [
  'AURORA ACOUSTICS',
  'VELOCE MOBILITY',
  'KESTREL ROBOTICS',
  'HELIOS TREASURY',
  'SOLVAY BOTANICALS',
  'MONOLITH GLASS',
];
