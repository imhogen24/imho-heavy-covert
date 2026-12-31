import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowUpRight";

import { AcademyLink } from "../academy-link";
import { ACADEMY_URL, TRACKS } from "../content";
import { SectionHead } from "../section-head";

/** Section 07: the four tracks; each one opens Academy with its track chosen. */
export function Tracks() {
  return (
    <section
      id="tracks"
      aria-label="Four structured pathways"
      className="scroll-mt-28"
    >
      <SectionHead title="Four Structured Pathways Covering Mechanical, Process, and Applied R&D Projects." />

      <ul className="grid border-t muted-border sm:grid-cols-2">
        {TRACKS.map((track) => (
          <li
            key={track.slug}
            className="border-b last:border-b-0 sm:odd:border-r sm:nth-[3]:border-b-0 muted-border"
          >
            <AcademyLink
              href={`${ACADEMY_URL}?track=${track.slug}`}
              location={`track-${track.slug}`}
              className="group flex h-full flex-col px-6 py-8 transition-colors hover:bg-accent focus-visible:bg-accent focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary md:min-h-64 md:px-10 md:py-10"
            >
              <span className="flex items-start justify-between gap-4">
                <span className="text-sm text-muted-foreground">
                  {track.note}
                </span>
                <ArrowUpRightIcon
                  aria-hidden
                  size={22}
                  className="shrink-0 text-muted-foreground transition-colors group-hover:text-primary group-focus-visible:text-primary"
                />
              </span>
              <h3 className="mt-6 text-2xl font-semibold tracking-tight md:mt-auto md:pt-8 md:text-[1.75rem]">
                {track.title}
              </h3>
              <p className="mt-2 max-w-[42ch] leading-relaxed text-muted-foreground text-pretty">
                {track.body}
              </p>
            </AcademyLink>
          </li>
        ))}
      </ul>
    </section>
  );
}
