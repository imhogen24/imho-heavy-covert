import { cn } from "@/lib/utils";

import { QMS_FEATURES } from "../../content";
import { GatePipeline } from "./gate-pipeline";

/** Section 03 — Core Pillar 1: QMS for Student & Co-Op Design Projects. */
export function Qms({ className }: { className?: string }) {
  return (
    <section
      aria-label="A Quality Management System for student and group co-op engineering design projects"
      className={cn("relative w-full", className)}
    >
      <div className="flex flex-col items-center gap-5 px-6 py-14 md:py-20 text-center max-w-3xl mx-auto">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold leading-tight tracking-tight text-balance">
          A Real{" "}
          <span className="text-[#EF7D00]">
            Quality Management System for Student and Group{" "}
            <span className="whitespace-nowrap">Co-Op</span> Engineering Design
            Projects.
          </span>
        </h2>
        <p className="text-base md:text-lg text-muted-foreground leading-relaxed text-pretty">
          Built on IMHOGEN&apos;s industrial RDBI methodology, ISO/IEC/IEEE
          29148, ASME V&amp;V 10, and NASA NPR 7123.1B review discipline,
          Academy Studio turns every group project into a controlled engineering
          pipeline:
        </p>
      </div>

      <div className="border-y muted-border bg-accent px-5 py-10 md:px-10 md:py-14">
        <GatePipeline />
      </div>

      <ul className="grid grid-cols-1 md:grid-cols-3">
        {QMS_FEATURES.map((feature) => (
          <li
            key={feature.title}
            className="flex flex-col gap-2 px-8 py-10 md:px-10 border-b md:border-b-0 md:border-r last:border-0 muted-border"
          >
            <h3 className="text-base font-semibold leading-snug">
              {feature.title}
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed text-pretty">
              {feature.body}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
