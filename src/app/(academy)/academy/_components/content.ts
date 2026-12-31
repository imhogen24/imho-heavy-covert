/**
 * Copy for the Academy pitch page, from Daniel's
 * "IMHOGEN_Academy_Website_Pitch_Content_v1" sheet (WEB-ACAD-001, v1.0).
 * The page pitches Academy Studio and hands visitors off to the app.
 */

export const ACADEMY_URL = "https://academy.imhogen.com/";

export const ACADEMY_PRICING_URL = "https://academy.imhogen.com/pricing";

/** Analytics event the sheet names for outbound clicks to the Academy app. */
export const ACADEMY_CTA_EVENT = "academy_pitch_cta_click";

/** The hero button row; the sticky CTA bar appears once it scrolls away. */
export const HERO_CTA_ID = "academy-hero-cta";

/** Product Design track phases (AC-PD), used by the hero workspace mockup. */
export const PRODUCT_DESIGN_PHASES = [
  "Design Brief & 0 TBD Master Specs",
  "Morphological Synthesis",
  "Math Modeling",
  "ASME V&V 10 FEA",
  "EDDMS CAD/BOM",
  "Prototype Testing",
  "Thesis Handover",
] as const;

export const PROBLEMS = [
  "Jumping straight into 3D CAD or workshop fabrication without locked specifications",
  "Lost design decisions, unrecorded meeting minutes, and unverified hand calculations",
  "Last-minute thesis panic when BOMs, drawings, and test logs contradict each other",
  "Graduating with a static PDF report instead of verifiable proof of engineering discipline",
] as const;

export type Feature = { title: string; body: string };

export const QMS_FEATURES: Feature[] = [
  {
    title: "Non-Bypassable Stage Gates (CL3)",
    body: "Downstream phases (CAD, FEA, Equipment Sizing, Testing) stay locked until upstream specs pass.",
  },
  {
    title: "Automated Spec & Balance Linters",
    body: "Enforces 0 TBD specifications, 100% morphological weighting, ±0.5% Mass & Energy Balance closure, and EDDMS 7-gate drawing QA.",
  },
  {
    title: "Zero Self-Approval Integrity",
    body: "Verified Faculty Supervisors (University Courses), Chapter Patrons (SAE/SPE Associations), or IMHOGEN Mentors review and sign off every gate.",
  },
];

/** Phases named in the stage-gate feature, in pipeline order. */
export const GATED_PHASES = [
  "Specs",
  "CAD",
  "FEA",
  "Equipment Sizing",
  "Testing",
] as const;

export const PORTFOLIO_FEATURES: Feature[] = [
  {
    title: "Immutable Read-Only Project Vault",
    body: "Every approved calculation, 3D CAD tree, PFD/P&ID, HAZOP register, and test log is versioned and locked at close-out.",
  },
  {
    title:
      "Public Verified Portfolio Link (academy.imhogen.com/p/your-project)",
    body: "Share a clean, employer-ready URL on your CV and LinkedIn—complete with supervisor-verified gate badges.",
  },
  {
    title: "Clean Giesecke-Style Thesis & TDP Export",
    body: "Compile frozen phase snapshots into a defense-ready engineering thesis PDF without manual copy-paste formatting.",
  },
  {
    title: "Privacy Protected",
    body: "Internal peer-review critiques and team chat remain private while your verified technical portfolio shines.",
  },
];

export const TEAM_ROLES = [
  { code: "PL", name: "Project Lead" },
  { code: "DE", name: "Design Engineer" },
  { code: "AN", name: "Analysis Engineer" },
  { code: "CA", name: "CAD Specialist" },
  { code: "TE", name: "Test Engineer" },
] as const;

export const MEETING_TEMPLATES = [
  "Discovery",
  "Kick-Off",
  "Weekly Team Syncs",
  "Technical Gate Reviews",
  "Supervisor Defenses",
] as const;

export const GOVERNANCE_TRACKS = [
  { name: "University Courses", code: "DEPT_ADMIN" },
  { name: "Student Associations like SAE/SPE", code: "ASSOC_ADMIN" },
  { name: "Independent Student Teams", code: null },
] as const;

export const AI_CRITICS = [
  {
    code: "AI-01",
    title: "Spec Linter & PRISMA Critic",
    body: "Flags vague adjectives ('strong', 'cheap'), missing units, and premature solution bias in P1.",
  },
  {
    code: "AI-02",
    title: "Function-to-Morphology Advisor",
    body: "Proposes candidate organs and verifies 100% weighting across morphological matrices.",
  },
  {
    code: "AI-03",
    title: "Believe & Risk Calibrator",
    body: "Flags high-confidence claims that lack cited calculations or test evidence.",
  },
  {
    code: "AI-04",
    title: "Resident Fault-Warning Critic",
    body: "Alerts teams on FoS < 2.0, MEB imbalance > 0.5%, Critical HAZOP risks, or ISO 17025 uncertainty > 3.5%.",
  },
  {
    code: "AI-05",
    title: "Thesis & Defense Synthesizer",
    body: "Compiles your frozen, supervisor-approved snapshots into structured Giesecke/IEEE thesis chapters and defense slides.",
  },
] as const;

export type Track = {
  slug: string;
  title: string;
  code: string;
  body: string;
};

export const TRACKS: Track[] = [
  {
    slug: "ac-pd",
    title: "Product Design",
    code: "AC-PD | 7 Phases",
    body: "From Design Brief & 0 TBD Master Specs through Morphological Synthesis, Math Modeling, ASME V&V 10 FEA, EDDMS CAD/BOM, Prototype Testing, and Thesis Handover.",
  },
  {
    slug: "ac-pr-a",
    title: "Improving a Process",
    code: "AC-PR Track A | Brownfield",
    body: "Gemba VSM, downtime-inclusive OEE, Theory of Constraints bottleneck removal, SLP facility layout, and Visual Standard Work.",
  },
  {
    slug: "ac-pr-b",
    title: "New Process Line",
    code: "AC-PR Track B | Greenfield",
    body: "BFD/PFD synthesis, ±0.5% Mass & Energy Balances, Equipment & Utility Sizing, ISA-5.1 P&IDs, and 5×5 IEC 61882 HAZOP.",
  },
  {
    slug: "ac-rd",
    title: "Research & Applied R&D",
    code: "AC-RD | 8 Phases",
    body: "Problem Framing, ISO 10012 Field Baseline, PRISMA 2020 Prior-Art, MCDA Benchmarking, NASA TRL Feasibility, 2^k DOE Testing, and TRL 4 PoC.",
  },
];

export type PriceTier = {
  name: string;
  price: string;
  body: string;
};

export const PRICE_TIERS: PriceTier[] = [
  {
    name: "Academy Free Workspace (AC0-P6)",
    price: "GHS 0",
    body: "GHS 0 to onboard, run all engineering phases, log meeting minutes, and get supervisor sign-off.",
  },
  {
    name: "Close-Out & Portfolio Unlock (P7/P8)",
    price: "GHS 200 / 320",
    body: "One-time team fee of GHS 200 (1-Semester) or GHS 320 (2-Semester Linked)—split equally across 4 teammates (GHS 50/student) via Mobile Money, Card, or Dept. Voucher.",
  },
  {
    name: "Capstone Pro & Studio AI",
    price: "GHS 400–1,400",
    body: "Optional upgrades (GHS 400-700 / GHS 800-1,400) for clean thesis compilation and full AI-01..AI-05 critics.",
  },
];

export const SPLIT_PAY_METHODS = ["MTN MoMo", "Telecel", "Card"] as const;
