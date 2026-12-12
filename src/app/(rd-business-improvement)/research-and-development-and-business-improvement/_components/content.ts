/**
 * Page copy from the "IMHOGEN_RD_BP_Website_Content_v2" sheet (WEB-RDBI-001),
 * kept verbatim. The directory names here are the ones used everywhere on
 * the site (Daniel, 11 Dec 2026: "stick strictly to the names under the
 * service directory").
 */

import type { ServiceId } from "@/lib/schemas/rd-project/fields";

export type DirectoryService = {
  id: ServiceId;
  name: string;
  startHere: string;
  whatWeDo?: string;
  deliverables: string;
  scopeBoundary: string;
};

export type DirectoryStage = {
  /** Anchor for links into the stage. */
  slug: string;
  /** Short name, used where the four stages are listed together. */
  name: string;
  heading: string;
  /** Blueprint drawing for the stage (Daniel's "4 Pillars of RDBI" set). */
  image: { src: string; alt: string };
  services: DirectoryService[];
};

export const STAGES: DirectoryStage[] = [
  {
    slug: "validate-and-define",
    name: "Validate & Define",
    heading: "Before the Flagships — Validate & Define",
    image: {
      src: "/rd/stages/validate-and-define.webp",
      alt: "Blueprint drawing of a checkmark on a drafting grid",
    },
    services: [
      {
        id: "S01",
        name: "Engineering Research & Applied R&D",
        startHere:
          "You have an unresolved technical problem, operating challenge, or idea, but lack established engineering requirements.",
        whatWeDo:
          "Problem investigation and definition, technical/literature and user research, data collection, and preliminary experiments or simulations.",
        deliverables:
          "Research & technical investigation reports, problem statements, requirement definitions, technical feasibility assessments, and preliminary test/simulation results.",
        scopeBoundary:
          "Establishes evidence-based requirements; does not include detailed final product/process design, full-scale prototyping, or physical fabrication unless separately agreed.",
      },
    ],
  },
  {
    slug: "engineer-and-reconstruct",
    name: "Engineer & Reconstruct",
    heading: "The Flagships — Engineer & Reconstruct",
    image: {
      src: "/rd/stages/engineer-and-reconstruct.webp",
      alt: "Blueprint drawing of a drafting compass on a drafting grid",
    },
    services: [
      {
        id: "S02",
        name: "Product Design & Development (Flagship)",
        startHere:
          "You have established product requirements and need a physical product, component, or machine engineered.",
        deliverables:
          "Function structures, morphological matrices, 3D parametric CAD models, engineering simulations, component/assembly drawings, and Bills of Materials (BOM).",
        scopeBoundary:
          "Covers product engineering and documentation; physical fabrication, installation, and commissioning are scoped separately.",
      },
      {
        id: "S03",
        name: "Process Design & Optimization (Flagship)",
        startHere:
          "You need to design a new transformation process or eliminate bottlenecks and waste in an existing processing line.",
        deliverables:
          "Block/Process Flow Diagrams (BFD/PFD), Material & Energy Balances (MEB), P&IDs, equipment specifications, and factory layouts.",
        scopeBoundary:
          "Designs interconnected transformation processes; individual machine mechanical design belongs to S02, and physical construction/installation is separately agreed.",
      },
      {
        id: "S07",
        name: "CAD-Enabled Design & Building (Flagship)",
        startHere:
          "You have an existing physical part, machine, photograph, or legacy drawing requiring digital reconstruction.",
        deliverables:
          "Reconstructed 3D parametric models, 2D manufacturing drawings (ISO/ASME), DXF/CAM files, and realistic renderings.",
        scopeBoundary:
          "Reconstructs existing systems; substantial redesign belongs to S02, and physical manufacturing is excluded unless agreed.",
      },
    ],
  },
  {
    slug: "product-to-production",
    name: "Product to Production",
    heading: "Bridging Product to Production — Manufacture",
    image: {
      src: "/rd/stages/product-to-production.webp",
      alt: "Blueprint drawing of a machine on a drafting grid",
    },
    services: [
      {
        id: "S04",
        name: "Manufacturing Systems",
        startHere:
          "You already have a defined product engineering package (drawings, 3D CAD, BOM) and need a structured system to manufacture or assemble it.",
        whatWeDo:
          "Manufacturability assessment, manufacturing process route planning, workstation and equipment layouts, quality/inspection planning, and tooling/fixture specification.",
        deliverables:
          "Manufacturing system design reports, process routes, assembly plans, workstation layouts, tooling/fixture requirements, and quality/inspection plans.",
        scopeBoundary:
          "Designs the manufacturing/assembly workflow for a defined product (distinct from S03 general transformation processes); detailed mechanical design of custom tooling transfers to S02, and physical fabrication/production management is excluded unless agreed.",
      },
    ],
  },
  {
    slug: "scale-document-optimize",
    name: "Scale, Document & Optimize",
    heading: "Scale, Document & Optimize — Sustain & Grow",
    image: {
      src: "/rd/stages/scale-document-optimize.webp",
      alt: "Blueprint drawing of a monitor with a rising chart on a drafting grid",
    },
    services: [
      {
        id: "S05",
        name: "Engineering Design Method & System Design",
        startHere:
          "Your organization repeatedly designs products and needs to turn scattered engineering knowledge into a standardized, repeatable system.",
        deliverables:
          "Customized product-development workflows, engineering calculation libraries, reusable product/component modules, and analytical/automated design tools.",
        scopeBoundary:
          "Builds your internal engineering design system rather than executing standalone individual product designs.",
      },
      {
        id: "S06",
        name: "Technical Communication & Graphics",
        startHere:
          "You already have technical outputs (CAD, drawings, research, photos) and need them turned into publication-ready documents or visuals.",
        deliverables:
          "Engineering reports, product catalogues, technical brochures, SOPs/manuals, technical illustrations, presentations, and patent-supporting documentation.",
        scopeBoundary:
          "Communicates and presents existing technical information; does not generate original engineering designs or provide legal patent advice/prosecution.",
      },
      {
        id: "S08",
        name: "Productivity & Business Support",
        startHere:
          "You have an active operation and want engineering-informed analysis to improve resource utilization, margins, and workforce capability.",
        deliverables:
          "Productivity & capacity assessments, cost/margin and break-even analyses, KPI frameworks, workforce capability plans, and improvement toolkits.",
        scopeBoundary:
          "Engineering-informed operational and business consultancy; excludes statutory financial auditing, legal advisory, or direct financing.",
      },
    ],
  },
];

/** Section 08 — "Start With What You Have". */
export const GUIDED_PROMPTS: {
  prompt: string;
  id: ServiceId;
  name: string;
}[] = [
  {
    prompt: "I have a technical problem or idea, but need evidence first",
    id: "S01",
    name: "Engineering Research & Applied R&D",
  },
  {
    prompt: "I need a custom machine, component, or physical product designed",
    id: "S02",
    name: "Product Design & Development",
  },
  {
    prompt: "I need to design or optimize a processing line or factory flow",
    id: "S03",
    name: "Process Design & Optimization",
  },
  {
    prompt: "I have a product design and need a system to manufacture it",
    id: "S04",
    name: "Manufacturing Systems",
  },
  {
    prompt: "I have an existing part, machine, or legacy drawing to digitize",
    id: "S07",
    name: "CAD-Enabled Design & Building",
  },
  {
    prompt: "My team needs repeatable design methods & calculation tools",
    id: "S05",
    name: "Engineering Design Method & System Design",
  },
  {
    prompt:
      "I need professional reports, manuals, catalogues, or patent graphics",
    id: "S06",
    name: "Technical Communication & Graphics",
  },
  {
    prompt:
      "I want to improve operational productivity, resource use, and margins",
    id: "S08",
    name: "Productivity & Business Support",
  },
];

/** Daniel's icon for a service (RDBI GRAPHIC IMAGE-05…12, in S01–S08 order). */
export const serviceIcon = (id: ServiceId) =>
  `/rd/services/${id.toLowerCase()}.webp`;

/** Anchor id of a service card in the directory. */
export const serviceAnchor = (id: ServiceId) => id.toLowerCase();

/** The unified intake with these services pre-ticked. */
export const startProjectHref = (...ids: ServiceId[]) =>
  `/start-project?service=${ids.join(",")}`;
