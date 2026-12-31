import { cn } from "@/lib/utils";
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowUpRight";

import { AcademyLink } from "../../academy-link";
import { ACADEMY_URL, TRACKS } from "../../content";

/** Section 07 — The 4 Guided Engineering Pathways. */
export function Tracks({ className }: { className?: string }) {
  return (
    <section
      id="tracks"
      aria-label="Four structured pathways"
      className={cn("relative w-full scroll-mt-28", className)}
    >
      <div className="flex flex-col items-center px-6 py-14 md:py-20 text-center max-w-3xl mx-auto">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold leading-tight tracking-tight text-balance">
          Four Structured Pathways Covering Mechanical, Process, and Applied
          R&amp;D Projects.
        </h2>
      </div>

      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t muted-border">
        {TRACKS.map((track) => (
          <li
            key={track.slug}
            className="border-b lg:border-b-0 sm:odd:border-r lg:border-r lg:last:border-r-0 muted-border"
          >
            <AcademyLink
              href={`${ACADEMY_URL}?track=${track.slug}`}
              location={`track-${track.slug}`}
              className="group flex h-full flex-col gap-4 px-8 py-10 transition-colors hover:bg-accent focus-visible:bg-accent focus-visible:outline-none"
            >
              <span className="w-fit rounded-full border muted-border px-2.5 py-0.5 font-mono text-[11px] text-[#EF7D00]">
                {track.code}
              </span>
              <h3 className="text-lg font-semibold leading-snug">
                {track.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed text-pretty">
                {track.body}
              </p>
              <ArrowUpRightIcon
                aria-hidden
                size={20}
                className="mt-auto text-muted-foreground transition-colors group-hover:text-[#EF7D00] group-focus-visible:text-[#EF7D00]"
              />
            </AcademyLink>
          </li>
        ))}
      </ul>
    </section>
  );
}
