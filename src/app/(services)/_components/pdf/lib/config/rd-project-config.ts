import {
  describeRdProject,
  type RdProjectRecord,
} from "@/lib/schemas/rd-project/summary";
import { PDFConfig, SectionConfig } from "../types";

const isFilled = (value: string | string[] | undefined) =>
  Array.isArray(value) ? value.length > 0 : Boolean(value);

export const rdProjectPdfConfig: PDFConfig = {
  requestType: "Engineering Project Intake — RD & BP (D1.1)",

  getSections: (data: RdProjectRecord): SectionConfig[] =>
    describeRdProject(data).map((section) => ({
      title: section.title,
      fields: section.fields.map((field) => ({
        label: field.label,
        value: field.value,
        isArray: Array.isArray(field.value),
        condition: isFilled(field.value),
      })),
    })),

  getFooterText: () => {
    // Rendered from live form values, so the date is always today.
    const date = new Date().toLocaleDateString();

    return `IMHOGEN ERM SYSTEM | DOCUMENT ID: D1.1 | UNIFIED DYNAMIC INTAKE • ${date}`;
  },
};
