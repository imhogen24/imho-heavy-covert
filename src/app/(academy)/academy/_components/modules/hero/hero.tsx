import Link from "next/link";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ArrowDownIcon } from "@phosphor-icons/react/dist/ssr/ArrowDown";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowRight";

import { AcademyLink } from "../../academy-link";
import { HERO_CTA_ID } from "../../content";
import { PortfolioPreview, Workspace } from "./hero-visual";

/** Section 01 — Hero & Primary CTA. */
export function Hero({ className }: { className?: string }) {
  return (
    <section
      aria-label="IMHOGEN Academy Studio"
      className={cn("relative w-full", className)}
    >
      <div className="border-b muted-border">
        <div className="flex flex-col items-center gap-6 px-6 py-16 md:py-24 text-center max-w-4xl mx-auto">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight tracking-tight text-balance">
            The Quality Management System &amp; GitHub for Mechanical and
            Chemical Engineering Student Projects.
          </h1>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-3xl text-pretty">
            Stop managing final-year capstones, group co-op builds, and SAE/SPE
            team projects in scattered spreadsheets and chat threads. IMHOGEN
            Academy Studio gives student teams and faculty supervisors a
            disciplined, stage-gated workspace to frame problems, verify
            calculations, lock CAD &amp; process baselines, and publish a
            verified engineering portfolio.
          </p>

          {/* Positioning badge */}
          <ul className="flex flex-wrap justify-center gap-2 text-xs md:text-sm">
            <li className="rounded-full border muted-border px-3.5 py-1.5">
              <span className="font-semibold text-[#EF7D00]">Start Free</span>{" "}
              <span className="text-muted-foreground">(AC0-P6 = GHS 0)</span>
            </li>
            <li className="rounded-full border muted-border px-3.5 py-1.5">
              Faculty Supervisors Always Free Forever
            </li>
          </ul>

          <div id={HERO_CTA_ID} className="flex flex-wrap justify-center gap-3">
            <Button asChild variant="primary" size="standard" className="w-fit">
              <AcademyLink location="hero">
                Launch Academy Studio
                <ArrowRightIcon size={16} weight="light" />
              </AcademyLink>
            </Button>
            <Button
              asChild
              variant="primary-outline"
              size="standard"
              className="w-fit"
            >
              <Link href="#tracks">
                Explore the 4 Engineering Tracks
                <ArrowDownIcon size={16} weight="light" />
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Split composite: the stage-gated workspace a team works in, and
          the verified portfolio it publishes. */}
      <div className="grid grid-cols-1 lg:grid-cols-5 border-b muted-border">
        <div className="lg:col-span-3 bg-accent p-5 md:p-10 border-b lg:border-b-0 lg:border-r muted-border">
          <Workspace />
        </div>
        <div className="lg:col-span-2 flex items-center justify-center p-5 md:p-10">
          <PortfolioPreview />
        </div>
      </div>
    </section>
  );
}
