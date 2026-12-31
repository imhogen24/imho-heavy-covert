import Image from "next/image";

import { PORTFOLIO_FEATURES } from "../content";
import { AcademyLink } from "../academy-link";
import { SectionHead } from "../section-head";

/** Section 04: the public page a finished project gets. */
export function Portfolio() {
  return (
    <section aria-label="The GitHub for engineering students in mechanical and chemical-biased fields">
      <SectionHead title="The GitHub for Engineering Students in Mechanical and Chemical-Biased Fields.">
        Software developers prove their skill with a GitHub profile. Mechanical,
        mechatronics, process and chemical engineering students now have the
        same proof.
      </SectionHead>

      <div className="grid border-t muted-border lg:grid-cols-12">
        <div className="overflow-hidden border-b bg-accent px-5 pt-8 md:px-10 md:pt-12 lg:col-span-7 lg:border-b-0 lg:border-r lg:pr-0 muted-border">
          <div className="h-[22rem] md:h-[30rem] lg:h-[40rem] lg:w-[46rem]">
            <Image
              src="/academy/portfolio.webp"
              alt="The public page of a finished student project, with its picture, seven approved phases, the team and the supervisor"
              width={2000}
              height={2527}
              sizes="(min-width: 1024px) 736px, 100vw"
              className="w-full rounded-t-xl ring-1 ring-black/10 dark:ring-white/10"
            />
          </div>
        </div>
        <div className="flex flex-col lg:col-span-5">
          <dl className="flex-1">
            {PORTFOLIO_FEATURES.map((feature) => (
              <div
                key={feature.title}
                className="border-b px-6 py-6 md:px-10 muted-border"
              >
                <dt className="text-lg font-semibold tracking-tight">
                  {feature.title}
                </dt>
                <dd className="mt-1.5 leading-relaxed text-muted-foreground text-pretty [overflow-wrap:anywhere]">
                  {feature.body}
                </dd>
              </div>
            ))}
          </dl>
          <p className="px-6 py-6 md:px-10">
            <AcademyLink
              location="portfolio"
              className="inline-block py-1 text-sm font-medium underline decoration-border underline-offset-[6px] transition-colors hover:decoration-foreground"
            >
              Build your portfolio
            </AcademyLink>
          </p>
        </div>
      </div>
    </section>
  );
}
