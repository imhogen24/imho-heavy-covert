import { z } from "zod";

import {
  email,
  nameText,
  optionalText,
  phoneNumber,
  requiredText,
} from "@/lib/schemas/fields/z";
import { ProjectFilesSchema } from "@/lib/schemas/uploads/z";

import {
  BUDGET_OPTIONS,
  FILE_LINKS_FIELD,
  type FieldDef,
  S07_REDESIGN_FLAG,
  S07_REDESIGN_YES,
  SEQUENCE_OPTIONS,
  SERVICE_IDS,
  SERVICES,
  type ServiceId,
  TIMELINE_OPTIONS,
} from "./fields";

/** An optional dropdown or radio: "" is the untouched state. */
const optionalChoice = (options: readonly [string, ...string[]]) =>
  z.enum(options).or(z.literal("")).optional();

const CHOOSE_ONE = "Please choose an option";

const fieldSchema = (field: FieldDef) => {
  switch (field.kind) {
    case "text":
    case "textarea":
      // Any non-blank answer counts: a volume of "5" is a valid answer.
      return field.required
        ? z
            .string()
            .trim()
            .min(1, { error: `${field.label} is required` })
            .max(field.max, {
              error: `Response cannot exceed ${field.max} characters`,
            })
        : optionalText(field.max);
    case "select":
    case "radio":
      return field.required
        ? z.enum(field.options, { error: CHOOSE_ONE })
        : optionalChoice(field.options);
    case "checkboxes": {
      const picks = z.array(z.enum(field.options));

      return field.required
        ? picks.min(1, { error: "Select at least one option" })
        : picks;
    }
  }
};

/** Strict per-service schemas, checked only for the services picked in F-11. */
// SAFETY: built by mapping over SERVICE_IDS, so every service id has an entry.
const MODULE_SCHEMAS = Object.fromEntries(
  SERVICE_IDS.map((id) => [
    id,
    z.object(
      Object.fromEntries(
        SERVICES[id].fields.map((field) => [field.key, fieldSchema(field)]),
      ),
    ),
  ]),
) as Record<ServiceId, z.ZodObject>;

export type ModuleAnswers = Record<string, string | string[]>;

const ServiceIdSchema = z.enum(SERVICE_IDS);

/**
 * The form keeps every service's answers, so unticking a service and ticking
 * it again doesn't lose what was typed. Only the picked services are
 * validated and kept in the parsed result.
 */
export const RdProjectSchema = z
  .object({
    // LAYER 1 — SHARED CLIENT & PROJECT CORE (F-01 – F-09)
    clientOrgName: nameText("Organization / Client Name", 150),
    clientContactTitle: nameText("Contact Person & Title", 120),
    clientEmail: email,
    clientPhone: phoneNumber,
    projectSiteLocation: requiredText(
      2,
      300,
      "Physical Address / Project Site Location is required",
    ),
    projectTitle: nameText("Project Title / Name", 150),
    projectObjective: requiredText(
      10,
      2000,
      "Please share at least 10 characters on the objective or problem to solve",
    ),
    budgetRange: optionalChoice(BUDGET_OPTIONS),
    targetTimeline: optionalChoice(TIMELINE_OPTIONS),

    // LAYER 2 — DYNAMIC SERVICE SELECTOR (F-11 – F-12)
    relatedServiceIds: z
      .array(ServiceIdSchema)
      .min(1, { error: "Select at least one service" }),
    workflowSequenceMode: optionalChoice(SEQUENCE_OPTIONS),

    // LAYER 3 — CONDITIONAL SERVICE MODULES (F-13 – F-46)
    serviceDetails: z.partialRecord(
      ServiceIdSchema,
      z.record(z.string(), z.union([z.string(), z.array(z.string())])),
    ),

    // LAYER 4 — ATTACHMENTS & TERMS (F-47 – F-49)
    projectAttachments: ProjectFilesSchema,
    projectFileLinks: optionalText(FILE_LINKS_FIELD.max),
    // Not `z.literal(true)`: the checkbox defaults to false, so the form input
    // type has to stay `boolean`.
    termsAccepted: z.boolean().refine((value) => value === true, {
      error: "You must agree to the terms of agreement",
    }),
  })
  .superRefine((data, ctx) => {
    const picked = new Set(data.relatedServiceIds);

    // F-43 "Yes" ticks S02 in the form; a request that unticks it again
    // can't be scoped, so ask for S02 or a "No" answer.
    if (
      picked.has("S07") &&
      !picked.has("S02") &&
      data.serviceDetails.S07?.s07_redesign_flag === S07_REDESIGN_YES
    ) {
      ctx.addIssue({
        code: "custom",
        message:
          "A redesign is scoped under S02 – Product Design & Development. Tick S02, or choose “No” if you only need a faithful reconstruction.",
        path: ["serviceDetails", "S07", "s07_redesign_flag"],
      });
    }

    for (const id of picked) {
      const result = MODULE_SCHEMAS[id].safeParse(
        data.serviceDetails[id] ?? {},
      );

      if (result.success) continue;

      for (const issue of result.error.issues) {
        ctx.addIssue({
          code: "custom",
          message: issue.message,
          path: ["serviceDetails", id, ...issue.path],
        });
      }
    }
  })
  .transform((data) => {
    const services = SERVICE_IDS.filter((id) =>
      data.relatedServiceIds.includes(id),
    );

    const serviceDetails: Partial<Record<ServiceId, ModuleAnswers>> = {};

    for (const id of services) {
      // Already validated above, so this parse cannot throw. Unanswered
      // optional fields are dropped rather than stored as "".
      const answers = MODULE_SCHEMAS[id].parse(data.serviceDetails[id] ?? {});

      serviceDetails[id] = Object.fromEntries(
        Object.entries(answers).filter(
          (entry): entry is [string, string | string[]] =>
            entry[1] !== undefined && entry[1] !== "",
        ),
      );
    }

    return {
      ...data,
      relatedServiceIds: services,
      // F-12 only applies when services are combined.
      workflowSequenceMode:
        services.length > 1
          ? data.workflowSequenceMode || undefined
          : undefined,
      budgetRange: data.budgetRange || undefined,
      targetTimeline: data.targetTimeline || undefined,
      projectFileLinks: data.projectFileLinks?.trim() || undefined,
      serviceDetails,
      flags:
        serviceDetails.S07?.s07_redesign_flag === S07_REDESIGN_YES
          ? [S07_REDESIGN_FLAG]
          : [],
    };
  });

export type RdProjectFormData = z.output<typeof RdProjectSchema>;

/**
 * Form-input shape: fields with a zod `.default()` are optional before parsing.
 * `useForm` needs this as its input generic, with the parsed type as its output.
 */
export type RdProjectFormInput = z.input<typeof RdProjectSchema>;
