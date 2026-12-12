import {
  FILE_LINKS_FIELD,
  S07_REDESIGN_FLAG,
  SERVICE_IDS,
  SERVICES,
  type ServiceId,
  serviceLabel,
} from "./fields";

/**
 * What the preview, PDF, and admin email need from a submission. Both the
 * form values and a stored `rd_project_submissions` row fit this shape.
 */
export type RdProjectRecord = {
  clientOrgName?: string;
  clientContactTitle?: string;
  clientEmail?: string;
  clientPhone?: string;
  projectSiteLocation?: string;
  projectTitle?: string;
  projectObjective?: string;
  budgetRange?: string | null;
  targetTimeline?: string | null;
  relatedServiceIds?: readonly string[];
  workflowSequenceMode?: string | null;
  serviceDetails?: Partial<
    Record<string, Record<string, string | string[] | undefined> | undefined>
  >;
  flags?: readonly string[] | null;
  projectFileLinks?: string | null;
};

export type SummaryField = {
  label: string;
  value: string | string[] | undefined;
};

export type SummarySection = { title: string; fields: SummaryField[] };

/** The picked services, in S01–S08 order, ignoring anything unknown. */
export const pickedServices = (record: RdProjectRecord): ServiceId[] =>
  SERVICE_IDS.filter((id) => record.relatedServiceIds?.includes(id));

const FLAG_NOTES = new Map([
  [
    S07_REDESIGN_FLAG,
    "Client requests substantial redesign under S07 — scope it under S02.",
  ],
]);

/**
 * The submission as titled sections of label/value pairs. Only the picked
 * services get a section, and F-12 shows only when services are combined.
 */
export const describeRdProject = (
  record: RdProjectRecord,
): SummarySection[] => {
  const services = pickedServices(record);

  const sections: SummarySection[] = [
    {
      title: "Client Information",
      fields: [
        { label: "Organization / Client Name", value: record.clientOrgName },
        { label: "Contact Person & Title", value: record.clientContactTitle },
        { label: "Email Address", value: record.clientEmail },
        {
          label: "Phone Number (WhatsApp Preferred)",
          value: record.clientPhone,
        },
        {
          label: "Physical Address / Project Site Location",
          value: record.projectSiteLocation,
        },
      ],
    },
    {
      title: "Project Overview",
      fields: [
        { label: "Project Title / Name", value: record.projectTitle },
        {
          label: "Primary Objective / Problem to Solve",
          value: record.projectObjective,
        },
        {
          label: "Budget Expectations / Constraints",
          value: record.budgetRange ?? undefined,
        },
        {
          label: "Target Delivery Timeline",
          value: record.targetTimeline ?? undefined,
        },
      ],
    },
    {
      title: "Service Selection",
      fields: [
        {
          label: "Selected IMHOGEN Services",
          value: services.map(serviceLabel),
        },
        {
          label: "How should selected services be sequenced?",
          value:
            services.length > 1
              ? (record.workflowSequenceMode ?? undefined)
              : undefined,
        },
      ],
    },
  ];

  for (const id of services) {
    const answers = record.serviceDetails?.[id] ?? {};

    sections.push({
      title: SERVICES[id].moduleHeading,
      fields: SERVICES[id].fields.map((field) => ({
        label: field.label,
        value: answers[field.key],
      })),
    });
  }

  if (record.projectFileLinks) {
    sections.push({
      title: "File Attachments",
      fields: [
        { label: FILE_LINKS_FIELD.label, value: record.projectFileLinks },
      ],
    });
  }

  const notes = (record.flags ?? []).map(
    (flag) => FLAG_NOTES.get(flag) ?? flag,
  );

  if (notes.length > 0) {
    sections.push({
      title: "Routing Flags",
      fields: [{ label: "For the team", value: notes }],
    });
  }

  return sections;
};
