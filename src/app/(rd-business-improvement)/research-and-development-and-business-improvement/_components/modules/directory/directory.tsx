import Image from "next/image";

import { cn } from "@/lib/utils";
import { STAGES, serviceAnchor, type DirectoryService } from "../../content";

const ENTRY_ROWS: { label: string; key: keyof DirectoryService }[] = [
  { label: "Start here if", key: "startHere" },
  { label: "What we do", key: "whatWeDo" },
  { label: "Key Deliverables", key: "deliverables" },
  { label: "Scope Boundary", key: "scopeBoundary" },
];

function ServiceEntry({ service }: { service: DirectoryService }) {
  return (
    <article
      id={serviceAnchor(service.id)}
      className="flex flex-col gap-6 p-8 lg:p-10 scroll-mt-24"
    >
      <h3 className="flex flex-col gap-1">
        <span className="text-sm font-semibold tabular-nums text-[#EF7D00]">
          {service.id}
        </span>
        <span className="text-lg md:text-xl font-semibold leading-snug">
          {service.name}
        </span>
      </h3>

      <dl className="grid grid-cols-1 md:grid-cols-[10rem_1fr] gap-x-8 gap-y-4">
        {ENTRY_ROWS.map(({ label, key }) => {
          const value = service[key];

          if (!value) return null;

          return (
            <div key={key} className="contents">
              <dt className="text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground md:pt-1">
                {label}
              </dt>
              <dd className="text-sm leading-relaxed text-pretty">{value}</dd>
            </div>
          );
        })}
      </dl>
    </article>
  );
}

/** Sections 04–07 — the RDBI directory, one block per stage. */
export function Directory({ className }: { className?: string }) {
  return (
    <section
      id="find-your-service"
      aria-label="RDBI Service Directory"
      className={cn(
        "relative w-full border-t muted-border scroll-mt-24",
        className,
      )}
    >
      {STAGES.map((stage, idx) => (
        <div
          key={stage.slug}
          id={stage.slug}
          className={cn(
            "grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] scroll-mt-24",
            idx > 0 && "border-t muted-border",
          )}
        >
          <div className="border-b lg:border-b-0 lg:border-r muted-border bg-accent">
            <div className="flex flex-col gap-3 p-8 lg:p-10 lg:sticky lg:top-20">
              <span className="flex flex-wrap gap-1.5">
                {stage.services.map((service) => (
                  <a
                    key={service.id}
                    href={`#${serviceAnchor(service.id)}`}
                    className="rounded-full border muted-border bg-background px-2 py-0.5 text-xs font-medium tabular-nums text-muted-foreground hover:text-foreground"
                  >
                    {service.id}
                  </a>
                ))}
              </span>
              <h2 className="text-xl md:text-2xl font-bold leading-tight tracking-tight text-balance">
                {stage.heading}
              </h2>
              {/* Blueprint plate for the stage, dissolving into the panel. */}
              <div
                aria-hidden
                className="relative mt-4 aspect-[4/3] lg:aspect-square w-full [mask-image:radial-gradient(closest-side,black_65%,transparent)]"
              >
                <Image
                  src={stage.art}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col divide-y divide-border dark:divide-muted">
            {stage.services.map((service) => (
              <ServiceEntry key={service.id} service={service} />
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
