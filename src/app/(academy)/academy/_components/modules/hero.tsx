import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";

import { AcademyLink } from "../academy-link";
import { HERO_CTA_ID } from "../content";

/** Section 01: the headline, and the machine standing on the workspace it came from. */
export function Hero() {
  return (
    <section aria-label="IMHOGEN Academy Studio" className="overflow-hidden">
      <div className="grid lg:grid-cols-12">
        <div className="px-6 pt-14 pb-4 md:px-10 md:pt-20 lg:col-span-7 lg:pb-20 lg:pr-0">
          <h1 className="text-[2.125rem] md:text-5xl lg:text-[3.25rem] font-semibold leading-[1.06] tracking-[-0.03em] text-pretty">
            The Quality Management System &amp; GitHub for Mechanical and
            Chemical Engineering Student Projects.
          </h1>
          <p className="mt-6 max-w-[34rem] text-base md:text-lg leading-relaxed text-muted-foreground text-pretty">
            Stop managing capstones,{" "}
            <span className="whitespace-nowrap">co-op</span> builds and SAE/SPE
            projects in scattered spreadsheets and chat threads. Academy Studio
            takes your team from the first brief to a verified engineering
            portfolio.
          </p>
          <div
            id={HERO_CTA_ID}
            className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4"
          >
            <Button
              asChild
              variant="primary"
              size="standard"
              className="px-6 md:px-7"
            >
              <AcademyLink location="hero">Launch Academy Studio</AcademyLink>
            </Button>
            <Link
              href="#tracks"
              className="py-2 text-sm font-medium underline decoration-border underline-offset-[6px] transition-colors hover:decoration-foreground"
            >
              Explore the 4 Engineering Tracks
            </Link>
          </div>
          <p className="mt-6 text-sm text-muted-foreground">
            Free to start. Always free for faculty supervisors.
          </p>
        </div>

        {/* Its feet stand on the edge of the window below. */}
        <div className="relative z-10 flex items-end justify-center px-8 lg:col-span-5 lg:px-0 lg:pr-6">
          <Image
            src="/academy/machine-finished.webp"
            alt="A cassava peeling and grating machine, designed by a student team"
            width={915}
            height={994}
            priority
            sizes="(min-width: 1024px) 470px, 80vw"
            className="-mb-6 h-auto w-[78%] max-w-[22rem] md:-mb-9 lg:w-full lg:max-w-[29rem]"
          />
        </div>
      </div>

      <div className="px-3 md:px-10">
        <Image
          src="/academy/workspace.webp"
          alt="The project in Academy Studio: its seven phases, the first one approved, with dates and the team"
          width={2000}
          height={986}
          priority
          sizes="(min-width: 1088px) 1008px, 100vw"
          className="h-[15rem] w-full rounded-t-xl object-cover object-left-top ring-1 ring-black/10 md:h-auto dark:ring-white/10"
        />
      </div>
    </section>
  );
}
