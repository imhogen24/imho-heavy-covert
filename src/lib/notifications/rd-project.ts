import type { Resend } from "resend";

import RdProjectConfirmationEmail from "@/components/emails/rd-project/rd-project-confirmation";
import RdProjectFormEmail, {
  type RdProjectFormEmailProps,
} from "@/components/emails/rd-project/rd-project-template";
import { serviceLabel } from "@/lib/schemas/rd-project/fields";
import { pickedServices } from "@/lib/schemas/rd-project/summary";

type EmailPayload = Parameters<Resend["emails"]["send"]>[0];

export type RdProjectEmailSource = RdProjectFormEmailProps & {
  clientOrgName: string;
  clientContactTitle: string;
  clientEmail: string;
  projectTitle: string;
};

/**
 * The admin notification and client confirmation for one project request.
 * Built from the stored row, so the first send and the retry cron
 * (`retry.ts`) produce the same emails.
 */
export const rdProjectEmails = (row: RdProjectEmailSource) => {
  const services = pickedServices(row);

  return {
    admin: {
      from: `Project Intake <imhogen@admin.imhogen.com>`,
      to: ["imhogen22@gmail.com"],
      subject: `New Project Request ${row.requestId} (${services.join(", ")}) from ${row.clientOrgName}`,
      react: RdProjectFormEmail(row),
    },
    confirmation: {
      from: `Confirmation <imhogen@admin.imhogen.com>`,
      to: [row.clientEmail],
      subject: `Project Request Received — IMHO GEN (${row.requestId})`,
      react: RdProjectConfirmationEmail({
        clientContactTitle: row.clientContactTitle,
        projectTitle: row.projectTitle,
        requestId: row.requestId,
        services: services.map(serviceLabel),
      }),
    },
  } satisfies { admin: EmailPayload; confirmation: EmailPayload };
};
