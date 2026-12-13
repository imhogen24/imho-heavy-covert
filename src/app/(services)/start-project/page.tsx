import type { Metadata } from "next";
import { KanbanIcon } from "@phosphor-icons/react/dist/ssr/Kanban";

import { SERVICE_IDS, type ServiceId } from "@/lib/schemas/rd-project/fields";
import { RdProjectForm } from "../_components/modules/rd-project/form";
import ServiceHero from "../_components/service-hero";

export const metadata: Metadata = {
  title: "Start Your Project",
  description:
    "One intake form for all eight IMHO GEN engineering services — single or combined.",
  alternates: { canonical: "/start-project" },
};

/** `?service=S02,S03` pre-ticks those services; unknown ids are ignored. */
const servicesFrom = (param: string | string[] | undefined): ServiceId[] => {
  const requested = [param]
    .flat()
    .flatMap((value) => value?.split(",") ?? [])
    .map((value) => value.trim().toUpperCase());

  return SERVICE_IDS.filter((id) => requested.includes(id));
};

export default async function StartProjectPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string | string[] }>;
}) {
  const { service } = await searchParams;

  return (
    <div className="max-w-screen min-h-dvh flex flex-col">
      <div className="grid grid-cols-3 relative h-fit w-full border-b muted-border">
        <div className="h-60 w-full border-r border-dashed muted-border"></div>
        <div className="h-60 w-full border-r border-dashed muted-border"></div>
        <div className="hidden lg:flex justify-center items-center h-60 w-full bg-neutral-100 dark:bg-neutral-900">
          <KanbanIcon size={96} weight="thin" className="dark:opacity-25" />
        </div>

        <ServiceHero
          title="Engineering Project Intake"
          subtitle="Our unified dynamic intake form adapts to the exact service—or combination of services—your project requires. Select one or multiple services and complete only the relevant technical prompts."
        />
      </div>
      <div className="flex flex-1 flex-row w-full justify-between">
        <div className="hidden relative lg:grid grid-cols-1 w-28 border-r muted-border border-dashed min-h-full"></div>
        <div className="w-full">
          <RdProjectForm initialServices={servicesFrom(service)} />
        </div>
        <div className="hidden relative lg:grid grid-cols-1 w-28 border-l muted-border border-dashed min-h-full"></div>
      </div>
    </div>
  );
}
