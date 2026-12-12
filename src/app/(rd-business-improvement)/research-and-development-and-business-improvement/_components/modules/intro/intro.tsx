import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";
import { STAGES } from "../../content";

/** Section 02 — Intro & Framing, with the four RDBI stages as its pillars. */
export function Intro({ className }: { className?: string }) {
  return (
    <section
      aria-label="Structured Engineering. Not Guesswork."
      className={cn("relative w-full bg-accent", className)}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2">
        <div className="flex flex-col gap-6 px-6 py-14 md:p-14 lg:border-r muted-border">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold leading-tight tracking-tight text-balance">
            Structured Engineering. Not Guesswork.
          </h2>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed text-pretty">
            Industrial capability is not built through trial-and-error. Our
            Engineering Design &amp; R&amp;D Division operates under the{" "}
            <span className="text-foreground font-medium">
              IMHOGEN RDBI Framework
            </span>
            —connecting applied research, product design, process engineering,
            manufacturing systems, technical communication, CAD reconstruction,
            and business productivity into one coherent pathway.
          </p>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed text-pretty">
            Engage a single service to solve an immediate bottleneck, or chain
            multiple services from initial feasibility through factory
            deployment.
          </p>
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 border-t lg:border-t-0 muted-border">
          {STAGES.map((stage, idx) => (
            <li
              key={stage.slug}
              className={cn(
                "muted-border",
                idx % 2 === 0 && "sm:border-r",
                idx < STAGES.length - 1 && "border-b",
                idx === STAGES.length - 2 && "sm:border-b-0",
              )}
            >
              <Link
                href={`#${stage.slug}`}
                className="group relative flex h-full flex-col overflow-hidden transition-colors hover:bg-background/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
              >
                {/* Blueprint plate: muted at rest, drafted in colour on hover.
                    It fades out above the text, so nothing sits on top of it. */}
                <span
                  aria-hidden
                  className="relative block aspect-[4/3] [mask-image:linear-gradient(to_bottom,black_45%,transparent)]"
                >
                  <Image
                    src={stage.art}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover object-center opacity-50 grayscale transition duration-700 ease-out group-hover:scale-105 group-hover:opacity-100 group-hover:grayscale-0 group-focus-visible:opacity-100 group-focus-visible:grayscale-0 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                </span>
                <span className="mt-auto flex flex-col gap-3 px-8 pb-8 md:px-10 md:pb-10">
                  <span className="flex flex-wrap gap-1.5">
                    {stage.services.map((service) => (
                      <span
                        key={service.id}
                        className="rounded-full border muted-border bg-background px-2 py-0.5 text-xs font-medium tabular-nums text-muted-foreground"
                      >
                        {service.id}
                      </span>
                    ))}
                  </span>
                  <span className="text-lg font-semibold leading-snug group-hover:text-[#EF7D00] transition-colors">
                    {stage.name}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
