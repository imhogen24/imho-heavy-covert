/**
 * Words of the Academy pitch page. The nine sections, their headlines, buttons and links
 * come from Daniel's sheet "IMHOGEN_Academy_Website_Pitch_Content_v1" (WEB-ACAD-001).
 * The sheet's internal codes (AC0-P6, CL3, AI-01, DEPT_ADMIN) are left out: a visitor
 * cannot know them.
 */

export const ACADEMY_URL = "https://academy.imhogen.com/";

export const ACADEMY_PRICING_URL = "https://academy.imhogen.com/pricing";

/** Analytics event the sheet names for outbound clicks to the Academy app. */
export const ACADEMY_CTA_EVENT = "academy_pitch_cta_click";

/** The hero button row; the sticky bar appears once it scrolls away. */
export const HERO_CTA_ID = "academy-hero-cta";

export const PROBLEMS = [
  {
    without:
      "Jumping straight into 3D CAD or fabrication without locked specifications",
    withAcademy: "CAD opens only after the specifications are approved",
  },
  {
    without:
      "Lost design decisions, unrecorded minutes and unverified hand calculations",
    withAcademy:
      "Decisions, minutes and calculations sit in one place, each with a name on it",
  },
  {
    without:
      "Thesis panic when parts lists, drawings and test logs contradict each other",
    withAcademy:
      "The thesis is put together from phases your supervisor already approved",
  },
  {
    without: "Graduating with a static PDF and no proof of how you work",
    withAcademy:
      "A public page shows employers what you built and who approved it",
  },
] as const;

/** The seven phases of the product design track, each with the machine at that point. */
export const PHASES = [
  {
    name: "Brief and specifications",
    body: "What the machine must do, how big it may be and what it may cost.",
    image: "/academy/phase-1-brief.webp",
    alt: "An empty glowing box with the written brief lying inside it",
  },
  {
    name: "Concepts",
    body: "Several ways to do it, compared and scored before one is chosen.",
    image: "/academy/phase-2-concepts.webp",
    alt: "A plain clay model of the machine",
  },
  {
    name: "Layout and calculations",
    body: "Shafts, belts and bearings sized by hand, with every formula on record.",
    image: "/academy/phase-3-layout.webp",
    alt: "The machine as glass, with its moving parts and main dimensions visible",
  },
  {
    name: "Simulation",
    body: "Stress and heat checked against the hand calculations.",
    image: "/academy/phase-4-simulation.webp",
    alt: "The machine with a simulation glowing where the load is highest",
  },
  {
    name: "Parts list and drawings",
    body: "Every part drawn, numbered and ready for the workshop.",
    image: "/academy/phase-5-parts.webp",
    alt: "The machine taken apart into its separate parts",
  },
  {
    name: "Prototype and tests",
    body: "The machine is built, run with real cassava and measured.",
    image: "/academy/phase-6-prototype.webp",
    alt: "The finished machine peeling and grating cassava",
  },
  {
    name: "Thesis and closing",
    body: "The approved phases become the thesis and the portfolio.",
    image: "/academy/phase-7-thesis.webp",
    alt: "A bound thesis with the machine on its cover",
  },
] as const;

export type Feature = { title: string; body: string };

export const QMS_FEATURES: Feature[] = [
  {
    title: "Stage gates nobody can skip",
    body: "CAD, simulation, equipment sizing and testing stay locked until the specifications pass.",
  },
  {
    title: "Specs and balances, checked",
    body: "Open specifications, weightings that miss 100% and mass and energy balances off by more than 0.5% are caught early.",
  },
  {
    title: "No self-approval",
    body: "A faculty supervisor, an SAE or SPE chapter patron, or an IMHOGEN mentor signs off every phase.",
  },
];

export const PORTFOLIO_FEATURES: Feature[] = [
  {
    title: "A locked record",
    body: "Calculations, CAD, flow diagrams, HAZOP registers and test logs are versioned, then locked when the project closes.",
  },
  {
    title: "One link for your CV",
    body: "Your project gets its own page at academy.imhogen.com/p/your-project, with every approved phase on it.",
  },
  {
    title: "A thesis ready to defend",
    body: "The approved phases export as one engineering thesis, with no copying and pasting.",
  },
  {
    title: "Private stays private",
    body: "Reviews and team conversations never appear on the public page.",
  },
];

export const MANAGEMENT_FEATURES: Feature[] = [
  {
    title: "Clear team roles",
    body: "A project lead, design engineer, analysis engineer, CAD specialist and test engineer. Everyone knows what is theirs.",
  },
  {
    title: "Two-week sprints",
    body: "A 16 or 32 week capstone becomes short pieces of work with dates, so a team sees early when it falls behind.",
  },
  {
    title: "Minutes and actions",
    body: "Templates for kick-offs, weekly syncs, gate reviews and supervisor defenses. No decision is forgotten.",
  },
];

export const AI_CRITICS: Feature[] = [
  {
    title: "Specifications",
    body: "Flags vague words such as “strong” or “cheap”, and missing units.",
  },
  {
    title: "Concepts",
    body: "Suggests options for each function and checks that the weights add up.",
  },
  {
    title: "Confidence",
    body: "Flags confident claims with no calculation or test behind them.",
  },
  {
    title: "Faults",
    body: "Warns about low safety factors, balances that do not close and critical hazards.",
  },
  {
    title: "Thesis",
    body: "Drafts chapters and defense slides from the approved phases.",
  },
];

export type Track = {
  slug: string;
  title: string;
  note: string;
  body: string;
};

export const TRACKS: Track[] = [
  {
    slug: "ac-pd",
    title: "Product Design",
    note: "7 phases",
    body: "From the design brief through concepts, calculations, simulation, drawings and prototype tests to the thesis.",
  },
  {
    slug: "ac-pr-a",
    title: "Improving a Process",
    note: "5 phases",
    body: "Value stream maps, equipment effectiveness, bottleneck removal, facility layout and standard work.",
  },
  {
    slug: "ac-pr-b",
    title: "New Process Line",
    note: "6 phases",
    body: "Flow diagrams, mass and energy balances, equipment and utility sizing, P&IDs and HAZOP.",
  },
  {
    slug: "ac-rd",
    title: "Research & Applied R&D",
    note: "8 phases",
    body: "Problem framing, field baseline, prior art, benchmarking, feasibility, designed experiments and a proof of concept.",
  },
];
