"use client";

import { describeRdProject } from "@/lib/schemas/rd-project/summary";
import type { RdProjectFormInput } from "@/lib/schemas/rd-project/z";
import {
  BriefcaseBusiness,
  FolderOpen,
  ListChecks,
  type LucideIcon,
  Settings,
  User,
} from "lucide-react";
import { useWatch } from "react-hook-form";

import { RdProjectPDF } from "../../pdf/docs";
import { FormPreviewDialog, type PreviewSection } from "../shared/form-preview";
import type { RdProjectControl } from "./field";

const SECTION_ICONS = new Map<string, LucideIcon>([
  ["Client Information", User],
  ["Project Overview", BriefcaseBusiness],
  ["Service Selection", ListChecks],
  ["File Attachments", FolderOpen],
]);

/** Live preview of the answers so far, including only the picked services. */
export const RdProjectPreview = ({
  control,
}: {
  control: RdProjectControl;
}) => {
  // SAFETY: useWatch types values as DeepPartial, but useForm is seeded with
  // defaultValues for every field and the preview only displays them.
  const formData = useWatch({ control }) as RdProjectFormInput;

  const sections: PreviewSection[] = describeRdProject(formData).map(
    (section) => ({
      title: section.title,
      icon: SECTION_ICONS.get(section.title) ?? Settings,
      fields: section.fields.map((field) => ({
        label: field.label,
        value: field.value,
        isArray: Array.isArray(field.value),
      })),
    }),
  );

  return (
    <FormPreviewDialog
      sections={sections}
      pdfDocument={<RdProjectPDF data={formData} />}
      fileName="engineering-project-intake"
    />
  );
};
