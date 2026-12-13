import { cn } from "@/lib/utils";
import type { ServiceId } from "@/lib/schemas/rd-project/fields";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowRight";

const STEPS = [
  {
    title: "The Intake",
    body: "You define the problem—your starting point, raw materials, existing assets, or operational goals.",
  },
  {
    title: "The Synthesis",
    body: "Our engineers conduct a structured Needs Assessment (S01 where required) to define physical, environmental, and business constraints.",
  },
  {
    title: "The Virtual Build",
    body: "We design, model, and stress-test the solution in 3D CAD and process simulations (S02/S03/S04/S07) before capital is spent on fabrication.",
  },
  {
    title: "The Physical Reality",
    body: "Where fabrication and deployment are scoped, we execute heavy-duty build, quality assurance, and commissioning—supported by documentation (S06) and operational optimization (S08).",
  },
];

const EXAMPLE_CHAIN: { id: ServiceId; name: string }[] = [
  { id: "S01", name: "Research" },
  { id: "S02", name: "Product Design" },
  { id: "S04", name: "Manufacturing Systems" },
];

/** Section 09 — Integrated Process & Multi-Service Workflows. */
export function Process({ className }: { className?: string }) {
  return (
    <section
      aria-label="How We Turn Messy Inputs into Industrial Outputs"
      className={cn("relative w-full border-t muted-border", className)}
    >
      <div className="border-b muted-border">
        <div className="flex flex-col items-center gap-4 px-6 py-14 md:py-20 text-center max-w-2xl mx-auto">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold leading-tight tracking-tight text-balance">
            How We Turn Messy Inputs into Industrial Outputs
          </h2>
        </div>
      </div>

      {/* Timeline: a rail with a node per stage, so order reads without
          step numbers. */}
      <ol className="relative grid grid-cols-1 lg:grid-cols-4 gap-10 lg:gap-8 px-8 py-14 md:px-10 lg:py-16">
        <span
          aria-hidden
          className="absolute left-[2.3rem] md:left-[2.8rem] top-16 bottom-16 w-px bg-border dark:bg-muted lg:left-10 lg:right-10 lg:top-[4.3rem] lg:bottom-auto lg:h-px lg:w-auto"
        />
        {STEPS.map((step) => (
          <li key={step.title} className="relative flex lg:flex-col gap-5 pl-0">
            <span
              aria-hidden
              className="relative z-10 mt-1 size-3 shrink-0 rounded-full border-2 border-[#EF7D00] bg-background lg:mt-0"
            />
            <div className="flex flex-col gap-2">
              <h3 className="text-lg font-semibold leading-snug">
                {step.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed text-pretty">
                {step.body}
              </p>
            </div>
          </li>
        ))}
      </ol>

      <div className="border-t muted-border bg-accent">
        <div className="flex flex-col items-center gap-6 px-6 py-12 text-center max-w-3xl mx-auto">
          <p className="text-base leading-relaxed text-pretty">
            <span className="font-semibold">Multi-Service Note:</span> Projects
            can engage a single service or combine multiple RDBI services in one
            seamless workflow (e.g., S01 Research → S02 Product Design → S04
            Manufacturing Systems).
          </p>
          <ol
            aria-hidden
            className="flex flex-wrap items-center justify-center gap-2"
          >
            {EXAMPLE_CHAIN.map((link, idx) => (
              <li key={link.id} className="flex items-center gap-2">
                {idx > 0 && (
                  <ArrowRightIcon size={14} className="text-[#EF7D00]" />
                )}
                <span className="rounded-full border muted-border bg-background px-3 py-1 text-xs font-medium">
                  <span className="tabular-nums text-[#EF7D00]">{link.id}</span>{" "}
                  {link.name}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
