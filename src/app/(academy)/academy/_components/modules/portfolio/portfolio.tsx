import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowRight";

import { AcademyLink } from "../../academy-link";
import { PORTFOLIO_FEATURES } from "../../content";
import { PortfolioCard } from "./portfolio-card";

/** Section 04 — Core Pillar 2: GitHub for Mechanical & Chemical Engineers. */
export function Portfolio({ className }: { className?: string }) {
  return (
    <section
      aria-label="The GitHub for engineering students in mechanical and chemical-biased fields"
      className={cn("relative w-full", className)}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2">
        <div className="flex flex-col gap-6 px-8 py-14 md:px-10 md:py-20 border-b lg:border-b-0 lg:border-r muted-border">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold leading-tight tracking-tight text-balance">
            The GitHub for Engineering Students in Mechanical and
            Chemical-Biased Fields.
          </h2>
          <p className="text-base text-muted-foreground leading-relaxed text-pretty">
            Software developers prove their skill with a GitHub profile.
            Mechanical, Mechatronics, Process, and Chemical engineering students
            now have the same verifiable proof:
          </p>
          <ul className="flex flex-col gap-5">
            {PORTFOLIO_FEATURES.map((feature) => (
              <li key={feature.title} className="flex flex-col gap-1">
                <h3 className="text-sm md:text-base font-semibold leading-snug break-words">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed text-pretty">
                  {feature.body}
                </p>
              </li>
            ))}
          </ul>
          <Button asChild variant="primary" size="standard" className="w-fit">
            <AcademyLink location="portfolio">
              Launch Academy Studio
              <ArrowRightIcon size={16} weight="light" />
            </AcademyLink>
          </Button>
        </div>

        <div className="flex items-center justify-center bg-accent px-5 py-12 md:px-10">
          <PortfolioCard />
        </div>
      </div>
    </section>
  );
}
