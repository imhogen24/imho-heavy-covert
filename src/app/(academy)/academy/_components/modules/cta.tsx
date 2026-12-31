import Image from "next/image";
import Link from "next/link";

import { AcademyLink } from "../academy-link";

/** Section 09: the hand-off to Academy, beside the thesis the machine became. */
export function Cta() {
  return (
    <section
      aria-label="Ready to run your engineering project like an industry team?"
      className="grid items-center overflow-hidden bg-[#0d0c0b] text-[#fafafa] lg:grid-cols-12"
    >
      <div className="px-6 pt-16 pb-6 md:px-10 md:pt-24 lg:col-span-7 lg:py-28 lg:pr-0">
        <h2 className="text-[2.125rem] md:text-5xl font-semibold leading-[1.08] tracking-[-0.03em] text-pretty">
          Ready to Run Your Engineering Project Like an Industry Team?
        </h2>
        <p className="mt-5 max-w-[32rem] text-base md:text-lg leading-relaxed text-white/65 text-pretty">
          Create your team charter, invite your supervisor, and build an
          engineering portfolio employers can verify.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          <AcademyLink
            location="final-banner"
            className="inline-flex h-12 items-center whitespace-nowrap rounded-full bg-white px-6 md:px-7 text-sm font-medium text-black transition-colors hover:bg-white/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Enter IMHOGEN Academy Studio
          </AcademyLink>
          <Link
            href="/services/academy-partnership"
            className="py-2 text-sm font-medium underline decoration-white/30 underline-offset-[6px] transition-colors hover:decoration-white"
          >
            Partner With Us for Your University Department
          </Link>
        </div>
      </div>
      <div className="flex justify-center px-6 lg:col-span-5 lg:px-0">
        <Image
          src="/academy/phase-7-thesis.webp"
          alt="The bound thesis, with the machine on its cover"
          width={1040}
          height={1040}
          sizes="(min-width: 1024px) 480px, 90vw"
          className="h-auto w-full max-w-[24rem] lg:max-w-[30rem]"
        />
      </div>
    </section>
  );
}
