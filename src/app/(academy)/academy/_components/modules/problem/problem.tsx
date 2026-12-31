import { cn } from "@/lib/utils";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowRight";
import { CheckIcon } from "@phosphor-icons/react/dist/ssr/Check";
import { XIcon } from "@phosphor-icons/react/dist/ssr/X";

import { PROBLEMS } from "../../content";

/** The project artifacts named in the problem list, as loose files... */
const SCATTERED = [
  { label: "Hand calcs", tilt: "-rotate-3 translate-y-1" },
  { label: "3D CAD", tilt: "rotate-2 -translate-y-1" },
  { label: "Meeting minutes", tilt: "-rotate-1 translate-y-2" },
  { label: "BOM", tilt: "rotate-3" },
  { label: "Drawings", tilt: "-rotate-2 -translate-y-1" },
  { label: "Test logs", tilt: "rotate-1 translate-y-1" },
];

/** ...and the same artifacts once a stage-gate pipeline orders them. */
const PIPELINE = [
  "Locked specs",
  "Hand calcs",
  "3D CAD",
  "Drawings & BOM",
  "Test logs",
];

/** Section 02 — The Problem (Why Group Projects Fail). */
export function Problem({ className }: { className?: string }) {
  return (
    <section
      aria-label="Why group projects fail"
      className={cn("relative w-full", className)}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Copy */}
        <div className="flex flex-col gap-6 px-8 py-14 md:px-10 md:py-20 border-b lg:border-b-0 lg:border-r muted-border">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold leading-tight tracking-tight text-balance">
            Brilliant Engineering Students Fail Execution When There Is No
            System.
          </h2>
          <p className="text-base text-muted-foreground leading-relaxed text-pretty">
            Across university capstones and group co-op engineering design
            projects, teams rarely fail from lack of talent—they fail from lack
            of structure:
          </p>
          <ul className="flex flex-col gap-4">
            {PROBLEMS.map((problem) => (
              <li key={problem} className="flex gap-3">
                <span
                  aria-hidden
                  className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border muted-border text-muted-foreground"
                >
                  <XIcon size={10} weight="bold" />
                </span>
                <span className="text-sm md:text-base leading-relaxed text-pretty">
                  {problem}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Before / after contrast */}
        <div className="flex flex-col">
          <figure className="flex flex-1 flex-col gap-6 px-8 py-10 md:px-10 border-b muted-border">
            <figcaption className="text-sm font-medium text-muted-foreground">
              Scattered Files &amp; Rework
            </figcaption>
            <ul
              aria-hidden
              className="flex flex-wrap content-center justify-center gap-x-3 gap-y-5 py-4 flex-1"
            >
              {SCATTERED.map((file) => (
                <li
                  key={file.label}
                  className={cn(
                    "rounded-md border border-dashed muted-border bg-background px-3 py-1.5 text-xs text-muted-foreground",
                    file.tilt,
                  )}
                >
                  {file.label}
                </li>
              ))}
            </ul>
          </figure>
          <figure className="flex flex-1 flex-col gap-6 bg-accent px-8 py-10 md:px-10">
            <figcaption className="text-sm font-medium">
              Structured Stage-Gate Pipeline
            </figcaption>
            <ol
              aria-hidden
              className="flex flex-wrap items-center justify-center gap-x-1.5 gap-y-3 py-4 flex-1"
            >
              {PIPELINE.map((step, idx) => (
                <li key={step} className="flex items-center gap-1.5">
                  {idx > 0 && (
                    <ArrowRightIcon size={12} className="text-[#EF7D00]" />
                  )}
                  <span className="flex items-center gap-1.5 rounded-md border muted-border bg-background px-3 py-1.5 text-xs font-medium">
                    <CheckIcon
                      size={10}
                      weight="bold"
                      className="text-[#EF7D00]"
                    />
                    {step}
                  </span>
                </li>
              ))}
            </ol>
          </figure>
        </div>
      </div>

      {/* Bottom line */}
      <div className="border-t muted-border">
        <p className="mx-auto max-w-3xl px-6 py-12 md:py-16 text-center text-lg md:text-xl font-medium leading-relaxed text-balance">
          Software engineers have GitHub. Mechanical and chemical engineering
          students need a structured{" "}
          <span className="text-[#EF7D00]">Quality Management System</span>{" "}
          built for physical and process design.
        </p>
      </div>
    </section>
  );
}
