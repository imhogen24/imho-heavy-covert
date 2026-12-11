/**
 * The unified RD & BP project intake (D1.1), as defined in the
 * "IMHOGEN_Dynamic_Project_Intake_Form_v1" sheet. Labels, options, and
 * helper text are copied from the sheet verbatim; keys are the sheet's
 * ERM_Field_Mapping names so stored answers line up with the ERM.
 *
 * The form, its validation, the preview/PDF, and the emails are all derived
 * from this file, so a wording change here reaches every one of them.
 */

export const SERVICE_IDS = [
  "S01",
  "S02",
  "S03",
  "S04",
  "S05",
  "S06",
  "S07",
  "S08",
] as const;

export type ServiceId = (typeof SERVICE_IDS)[number];

type Options = readonly [string, ...string[]];

type FieldBase = {
  /** Sheet Field_ID, e.g. "F-13". */
  id: string;
  /** ERM field name; the answer is stored under this key. */
  key: string;
  label: string;
  required: boolean;
  /** Shown under the label (choice fields) or as the placeholder (text). */
  helper?: string;
};

export type FieldDef = FieldBase &
  (
    | {
        kind: "text" | "textarea";
        max: number;
        placeholder?: string;
        inputType?: "email" | "tel";
      }
    | { kind: "select" | "radio" | "checkboxes"; options: Options }
  );

type Service = {
  /** F-11 checkbox wording, without the flagship tag. */
  name: string;
  /** The tag F-11 puts in front of the flagships. */
  flagship?: "Flagship Tier 1" | "Flagship Tier 3";
  /** The Layer 3 section heading for this service's questions. */
  moduleHeading: string;
  fields: readonly FieldDef[];
};

export const SERVICES: Record<ServiceId, Service> = {
  S01: {
    name: "Engineering Research & Applied R&D",
    moduleHeading: "S01: Engineering Research & Applied R&D",
    fields: [
      {
        id: "F-13",
        key: "s01_problem_context",
        kind: "textarea",
        label: "Unresolved Problem or Technical Situation",
        max: 2000,
        required: true,
        placeholder:
          "Describe the technical unknown, failure, or hypothesis you need investigated",
      },
      {
        id: "F-14",
        key: "s01_research_focus",
        kind: "checkboxes",
        label: "Primary Investigation Focus",
        options: [
          "Material behaviour & selection",
          "Technology & market benchmarking",
          "User & operating environment research",
          "Prior-art / literature review",
          "Root-cause / failure investigation",
        ],
        required: true,
        helper: "Select all research dimensions required",
      },
      {
        id: "F-15",
        key: "s01_experiment_scope",
        kind: "radio",
        label: "Preliminary Experiments or Simulations Needed?",
        options: [
          "Yes — Physical lab/field experiments",
          "Yes — Engineering simulation",
          "Both",
          "No — Desk research & feasibility only",
        ],
        required: true,
        helper: "Determines whether simplified test setups are required",
      },
      {
        id: "F-16",
        key: "s01_deliverables",
        kind: "checkboxes",
        label: "Desired Research Deliverable",
        options: [
          "Technical Feasibility Assessment",
          "Problem & Requirement Definition",
          "Experimental / Simulation Report",
          "Proof-of-Concept Recommendation",
        ],
        required: true,
        helper: "Select expected outputs to inform next engineering decisions",
      },
    ],
  },
  S02: {
    name: "Custom Product Design & Development",
    flagship: "Flagship Tier 1",
    moduleHeading: "S02: Product Design & Development (Flagship)",
    fields: [
      {
        id: "F-17",
        key: "s02_product_scale",
        kind: "select",
        label: "Product / Equipment Type & Scale",
        options: [
          "Individual Component",
          "Integrated Assembly",
          "Complete Machine / Equipment",
          "Multi-Subsystem Product",
        ],
        required: true,
        helper: "Select the physical complexity of the product",
      },
      {
        id: "F-18",
        key: "s02_material_input",
        kind: "textarea",
        label: "Material Inputs & Properties",
        max: 2000,
        required: true,
        placeholder: "e.g., Fresh cassava tubers, 65% moisture, abrasive",
      },
      {
        id: "F-19",
        key: "s02_energy_info",
        kind: "text",
        label: "Energy & Information Available",
        max: 500,
        required: true,
        placeholder: "e.g., 3-phase 415V grid power; basic load-cell telemetry",
      },
      {
        id: "F-20",
        key: "s02_transformation_output",
        kind: "textarea",
        label: "Required Transformation & Target Output",
        max: 2000,
        required: true,
        placeholder: "e.g., Peel and grate at 500 kg/hr with <5% waste",
      },
      {
        id: "F-21",
        key: "s02_environment_human",
        kind: "textarea",
        label: "Operational Environment & Human System",
        max: 2000,
        required: false,
        placeholder:
          "e.g., Semi-sheltered rural shed; operated by 2 trained technicians",
      },
      {
        id: "F-22",
        key: "s02_build_scope",
        kind: "radio",
        label: "Physical Prototyping / Fabrication Interest",
        options: [
          "Engineering Design Package only (CAD, BOM, Drawings)",
          "Design + Physical Prototype Testing (SW12)",
          "Full Turnkey Fabrication (Separate Agreement)",
        ],
        required: true,
        helper: "Clarifies boundary between S02 engineering and physical build",
      },
    ],
  },
  S03: {
    name: "Turnkey Process Design & Optimization",
    flagship: "Flagship Tier 1",
    moduleHeading: "S03: Process Design & Optimization (Flagship)",
    fields: [
      {
        id: "F-23",
        key: "s03_engagement_type",
        kind: "radio",
        label: "Process Engagement Type",
        options: [
          "New Processing Line / Factory Design",
          "Existing Process Optimization & Bottleneck Removal",
          "Both",
        ],
        required: true,
        helper: "Are we designing a new line or improving an existing one?",
      },
      {
        id: "F-24",
        key: "s03_sector",
        kind: "select",
        label: "Industry Sector & Transformation Focus",
        options: [
          "Agro-Processing",
          "Food & Beverage Processing",
          "Mining & Minerals",
          "Materials / Chemical Processing",
          "General Industrial Manufacturing",
          "Other",
        ],
        required: true,
        helper: "Select primary transformation sector",
      },
      {
        id: "F-25",
        key: "s03_meb_inputs",
        kind: "textarea",
        label: "Feedstock Inputs, Target Capacity & By-Products",
        max: 2000,
        required: true,
        placeholder:
          "e.g., 2 tons/hr raw palm fruit → CPO + kernel; manage effluent",
      },
      {
        id: "F-26",
        key: "s03_deliverables",
        kind: "checkboxes",
        label: "Process Deliverables Required",
        options: [
          "Block / Process Flow Diagrams (BFD/PFD)",
          "Material & Energy Balances (MEB)",
          "P&IDs & Control Requirements",
          "Process Equipment Specs & Utilities",
          "Facility / Factory Spatial Layout",
          "Bottleneck & Capacity Audit",
        ],
        required: true,
        helper: "Select required process engineering outputs",
      },
      {
        id: "F-27",
        key: "s03_turnkey_flag",
        kind: "radio",
        label: "Turnkey Construction / Installation Interest",
        options: [
          "Process Engineering & Layout Package only",
          "Full Turnkey Line Delivery (Separate Fabrication/Install Agreement)",
        ],
        required: true,
        helper: "Sets clear expectation on physical construction scope",
      },
    ],
  },
  S04: {
    name: "Manufacturing Systems",
    moduleHeading: "S04: Manufacturing Systems",
    fields: [
      {
        id: "F-28",
        key: "s04_product_pkg_status",
        kind: "select",
        label: "Status of Product Engineering Package",
        options: [
          "Complete (3D CAD, 2D Drawings & BOM ready)",
          "Partial (Sketches or samples only)",
          "Being developed under S02 in this request",
        ],
        required: true,
        helper: "If S02 is also selected, choose the third option",
      },
      {
        id: "F-29",
        key: "s04_target_volume",
        kind: "text",
        label: "Target Production / Assembly Volume",
        max: 500,
        required: true,
        placeholder: "e.g., 200 units per month with 4-person assembly cell",
      },
      {
        id: "F-30",
        key: "s04_existing_equip",
        kind: "textarea",
        label: "Existing Machines & Workshop Capabilities",
        max: 2000,
        required: false,
        placeholder: "List equipment you already own or plan to use",
      },
      {
        id: "F-31",
        key: "s04_deliverables",
        kind: "checkboxes",
        label: "Manufacturing System Outputs Needed",
        options: [
          "Manufacturability Assessment (DFM/DFA)",
          "Manufacturing Process Routes & Sequences",
          "Workstation & Equipment Layouts",
          "Tooling, Jig & Fixture Specifications",
          "Quality & Inspection Plans",
        ],
        required: true,
        helper: "Select required manufacturing engineering deliverables",
      },
    ],
  },
  S05: {
    name: "Engineering Design Method & System Design",
    moduleHeading: "S05: Engineering Design Method & System Design",
    fields: [
      {
        id: "F-32",
        key: "s05_org_profile",
        kind: "text",
        label: "Organization's Product Lines & Engineering Team Size",
        max: 500,
        required: true,
        placeholder:
          "e.g., Agricultural machinery manufacturer, 6 design engineers",
      },
      {
        id: "F-33",
        key: "s05_pain_points",
        kind: "textarea",
        label: "Current Design Bottlenecks & Inconsistencies",
        max: 2000,
        required: true,
        placeholder: "Describe where engineering time or quality is being lost",
      },
      {
        id: "F-34",
        key: "s05_deliverables",
        kind: "checkboxes",
        label: "Target System Deliverables",
        options: [
          "Custom Product-Development Workflow & Standards",
          "Engineering Calculation Libraries & Models",
          "Reusable Product / Component CAD Modules",
          "Automated Requirement-to-Design Tools",
          "Engineering Knowledge Database & Templates",
        ],
        required: true,
        helper: "Select the system assets your organization needs built",
      },
    ],
  },
  S06: {
    name: "Technical Communication & Graphics",
    moduleHeading: "S06: Technical Communication & Graphics",
    fields: [
      {
        id: "F-35",
        key: "s06_source_inputs",
        kind: "checkboxes",
        label: "Existing Technical Materials Supplied",
        options: [
          "3D CAD Models / Assemblies",
          "2D Engineering Drawings",
          "Research / Test Data & Calculations",
          "Photographs & Physical Samples",
          "Draft Notes / Outlines",
        ],
        required: true,
        helper: "S06 organizes and presents existing technical outputs",
      },
      {
        id: "F-36",
        key: "s06_deliverables",
        kind: "checkboxes",
        label: "Required Publication / Communication Format",
        options: [
          "Engineering / Technical Reports",
          "Product Catalogues & Technical Brochures",
          "User Manuals & Standard Operating Procedures (SOPs)",
          "Technical Illustrations & Exploded Views",
          "Stakeholder / Investor Presentations",
          "Patent-Supporting Technical Documentation",
        ],
        required: true,
        helper: "Select all deliverables needed",
      },
      {
        id: "F-37",
        key: "s06_audience_std",
        kind: "text",
        label: "Target Audience & Brand / Formatting Standard",
        max: 500,
        required: false,
        placeholder: "Specify any house style guide or submission standard",
      },
    ],
  },
  S07: {
    name: "Engineering Drafting & Reverse Engineering (CAD)",
    flagship: "Flagship Tier 3",
    moduleHeading: "S07: CAD-Enabled Design & Building (Flagship)",
    fields: [
      {
        id: "F-38",
        key: "s07_input_type",
        kind: "select",
        label: "Primary Input Material Type",
        options: [
          "Physical Part / Machine (Requires metrology/scanning)",
          "Legacy 2D Drawings / PDFs (Conversion to 3D CAD)",
          "Hand Sketches / Concepts (Engineering detailing)",
          "Existing 3D Models (Needs 2D drawings / BOM extraction)",
          "Photographs & Visual References",
        ],
        required: true,
        helper: "Select the primary input you are providing",
      },
      {
        id: "F-39",
        key: "s07_asset_desc",
        kind: "textarea",
        label: "Asset Condition & Dimensional Complexity",
        max: 2000,
        required: true,
        placeholder:
          "Describe the part/assembly condition and any missing geometry",
      },
      {
        id: "F-40",
        key: "s07_services_req",
        kind: "checkboxes",
        label: "Drafting & Reconstruction Services Required",
        options: [
          "3D Parametric Solid Modeling (STEP/IGES)",
          "2D Manufacturing Drawings (GD&T)",
          "General Arrangement / Assembly Drawings",
          "Exploded Views for Manuals",
          "Automated BOM Extraction",
          "Fabrication / CAM Files (DXF / G-Code)",
          "Realistic Product Renderings",
        ],
        required: true,
        helper: "Select all required CAD deliverables",
      },
      {
        id: "F-41",
        key: "s07_drafting_std",
        kind: "radio",
        label: "Drafting Standard",
        options: ["ISO", "ASME", "No Preference"],
        required: true,
        helper: "Select engineering drawing standard",
      },
      {
        id: "F-42",
        key: "s07_output_formats",
        kind: "checkboxes",
        label: "Preferred Output File Formats",
        options: ["PDF", "DWG", "DXF", "STEP", "Native CAD", "IGES", "PNG/JPG"],
        required: true,
        helper: "Select all file formats required on delivery",
      },
      {
        id: "F-43",
        key: "s07_redesign_flag",
        kind: "radio",
        label: "Is Substantial Redesign Needed?",
        options: [
          "No — Faithful digital reconstruction only",
          "Yes — Needs redesign/new performance (Auto-flag S02)",
        ],
        required: true,
        helper: "Substantial redesign is scoped under S02",
      },
    ],
  },
  S08: {
    name: "Productivity & Business Support",
    moduleHeading: "S08: Productivity & Business Support",
    fields: [
      {
        id: "F-44",
        key: "s08_focus_areas",
        kind: "checkboxes",
        label: "Primary Improvement Focus",
        options: [
          "Equipment & Capacity Utilization",
          "Material, Energy & Waste Reduction",
          "Cost Structure, Margin & Break-Even Analysis",
          "Operational & Business KPI Frameworks",
          "Workforce Capability & Skills Gap Planning",
        ],
        required: true,
        helper: "Select all areas you want assessed",
      },
      {
        id: "F-45",
        key: "s08_data_readiness",
        kind: "checkboxes",
        label: "Operational & Financial Data Available",
        options: [
          "Production Logs / Output Records",
          "Equipment Downtime & Maintenance Logs",
          "Cost, Pricing & Margin Data",
          "Staffing & Shift Schedules",
          "None yet — need assessment framework",
        ],
        required: true,
        helper: "Indicates data readiness for engineering-informed analysis",
      },
      {
        id: "F-46",
        key: "s08_business_goals",
        kind: "textarea",
        label: "Key Operational Bottlenecks or Commercial Goals",
        max: 2000,
        required: true,
        placeholder:
          "Describe the business performance targets you want to hit",
      },
    ],
  },
};

/** F-11 lists the flagships first. */
export const SERVICE_ORDER: readonly ServiceId[] = [
  "S02",
  "S03",
  "S07",
  "S01",
  "S04",
  "S05",
  "S06",
  "S08",
];

/**
 * Layer 1 (F-01 – F-09), always shown. The phone placeholder follows the
 * E.164 format the validator accepts rather than the sheet's spaced example.
 */
export const CLIENT_FIELDS = {
  clientOrgName: {
    id: "F-01",
    key: "client_org_name",
    kind: "text",
    label: "Organization / Client Name",
    max: 150,
    required: true,
    placeholder: "e.g., Kumasi Agro-Processing Ltd",
  },
  clientContactTitle: {
    id: "F-02",
    key: "client_contact_title",
    kind: "text",
    label: "Contact Person & Title",
    max: 120,
    required: true,
    placeholder: "e.g., Kwame Mensah — Operations Director",
  },
  clientEmail: {
    id: "F-03",
    key: "client_email",
    kind: "text",
    inputType: "email",
    label: "Email Address",
    max: 254,
    required: true,
    placeholder: "name@company.com",
  },
  clientPhone: {
    id: "F-04",
    key: "client_phone",
    kind: "text",
    inputType: "tel",
    label: "Phone Number (WhatsApp Preferred)",
    max: 16,
    required: true,
    placeholder: "+233241234567",
  },
  projectSiteLocation: {
    id: "F-05",
    key: "project_site_location",
    kind: "text",
    label: "Physical Address / Project Site Location",
    max: 300,
    required: true,
    placeholder: "e.g., Suame Industrial Area, Kumasi, Ghana",
  },
} as const satisfies Record<string, FieldDef>;

export const PROJECT_FIELDS = {
  projectTitle: {
    id: "F-06",
    key: "project_title",
    kind: "text",
    label: "Project Title / Name",
    max: 150,
    required: true,
    placeholder: "Short descriptive title for your project",
  },
  projectObjective: {
    id: "F-07",
    key: "project_objective",
    kind: "textarea",
    label: "Primary Objective / Problem to Solve",
    max: 2000,
    required: true,
    placeholder:
      "Describe what you want to achieve or the challenge you are facing",
  },
  budgetRange: {
    id: "F-08",
    key: "budget_range",
    kind: "select",
    label: "Budget Expectations / Constraints",
    options: [
      "Under GHS 25K",
      "GHS 25K–100K",
      "GHS 100K–250K",
      "GHS 250K+",
      "Not Yet Defined",
    ],
    required: false,
    helper: "Helps align scope recommendations with capital constraints",
  },
  targetTimeline: {
    id: "F-09",
    key: "target_timeline",
    kind: "select",
    label: "Target Delivery Timeline",
    options: [
      "Urgent (< 1 month)",
      "Standard (1–3 months)",
      "Phased (3–6 months)",
      "Flexible / Long-Term",
    ],
    required: false,
    helper: "Select your desired completion window",
  },
} as const satisfies Record<string, FieldDef>;

/** F-08 */
export const BUDGET_OPTIONS = PROJECT_FIELDS.budgetRange.options;

/** F-09 */
export const TIMELINE_OPTIONS = PROJECT_FIELDS.targetTimeline.options;

/**
 * F-10 options. The sheet lists them in S01–S08 order, so each option points
 * at the service in the same position; picking one ticks it in F-11.
 */
export const STARTING_POINT_LABELS = [
  "Unresolved problem or idea",
  "Established product requirements",
  "New or existing transformation process",
  "Defined product package needing manufacturing",
  "Informal/scattered engineering practices",
  "Existing technical info needing publication",
  "Physical part or legacy drawing to digitize",
  "Active operation seeking productivity/margin gains",
] as const;

export const serviceForStartingPoint = (
  label: string,
): ServiceId | undefined => {
  const index = STARTING_POINT_LABELS.findIndex((option) => option === label);

  return index === -1 ? undefined : SERVICE_IDS[index];
};

/** F-10, an optional helper that ticks the matching service in F-11. */
export const STARTING_POINT_FIELD = {
  id: "F-10",
  key: "entry_starting_point",
  kind: "select",
  label: "What stage are you starting from?",
  options: STARTING_POINT_LABELS,
  required: false,
  helper: "Optional helper that highlights matching RDBI services below",
} as const satisfies FieldDef;

/** F-12, shown only when more than one service is selected. */
export const SEQUENCE_FIELD = {
  id: "F-12",
  key: "workflow_sequence_mode",
  kind: "radio",
  label: "How should selected services be sequenced?",
  options: [
    "Sequential (one feeds the next, e.g. S01 → S02 → S04)",
    "Parallel (execute concurrently)",
    "Advise me during Technical Discovery",
  ],
  required: false,
  helper: "Clarifies handoffs when combining multiple services",
} as const satisfies FieldDef;

export const SEQUENCE_OPTIONS = SEQUENCE_FIELD.options;

/** F-28's third option; set automatically when S02 and S04 are both picked. */
export const S04_PACKAGE_FROM_S02 = "Being developed under S02 in this request";

/** F-43's "Yes" option, which flags the request for S02 scoping. */
export const S07_REDESIGN_YES =
  "Yes — Needs redesign/new performance (Auto-flag S02)";

/** Flag stored on a submission whose S07 answer asks for redesign. */
export const S07_REDESIGN_FLAG = "S07_REDESIGN_NEEDS_S02";

export const serviceLabel = (id: ServiceId) => `${id} – ${SERVICES[id].name}`;
