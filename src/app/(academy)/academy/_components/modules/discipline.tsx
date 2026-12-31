import Image from "next/image";

import { MANAGEMENT_FEATURES } from "../content";
import { FeatureStrip } from "../feature-strip";
import { SectionHead } from "../section-head";

/** Section 05: planning and team discipline, shown by a real project calendar. */
export function Discipline() {
  return (
    <section aria-label="Excellent project management and engineering discipline from day one">
      <SectionHead title="Excellent Project Management and Engineering Discipline From Day One.">
        Great engineering is 50% technical insight and 50% execution discipline.
        Academy Studio builds the second half into every phase.
      </SectionHead>

      <div className="overflow-hidden border-t bg-accent pt-8 pl-5 md:px-10 md:pt-12 muted-border">
        <Image
          src="/academy/calendar.webp"
          alt="The calendar of a 16 week project: seven phases with their weeks and target dates, up to the defence"
          width={2000}
          height={1326}
          sizes="(min-width: 1088px) 1008px, 180vw"
          className="w-[44rem] max-w-none rounded-tl-xl ring-1 ring-black/10 md:w-full md:rounded-t-xl dark:ring-white/10"
        />
      </div>
      <FeatureStrip features={MANAGEMENT_FEATURES} />
      <p className="border-t px-6 py-6 text-muted-foreground md:px-10 muted-border">
        Made for university courses, student associations such as SAE and SPE,
        and independent student teams.
      </p>
    </section>
  );
}
