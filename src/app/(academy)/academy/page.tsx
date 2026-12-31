import type { Metadata } from "next";
import { SectionSeparator } from "@/components/ui/section-separator";
import { Hero } from "./_components/modules/hero/hero";
import { StickyCta } from "./_components/modules/hero/sticky-cta";
import { Problem } from "./_components/modules/problem/problem";
import { Qms } from "./_components/modules/qms/qms";
import { Portfolio } from "./_components/modules/portfolio/portfolio";
import { Discipline } from "./_components/modules/discipline/discipline";
import { AiCritics } from "./_components/modules/ai/ai-critics";
import { Tracks } from "./_components/modules/tracks/tracks";
import { Pricing } from "./_components/modules/pricing/pricing";
import { Cta } from "./_components/modules/cta/cta";

export const metadata: Metadata = {
  // The page name already carries the brand; skip the " | IMHO GEN" suffix.
  title: { absolute: "IMHOGEN Academy" },
  description:
    "IMHOGEN Academy Studio gives student teams and faculty supervisors a disciplined, stage-gated workspace to frame problems, verify calculations, lock CAD & process baselines, and publish a verified engineering portfolio.",
};

/**
 * Academy pitch page: explains Academy Studio, then hands visitors off to
 * academy.imhogen.com. Content: Daniel's WEB-ACAD-001 sheet, sections 01–09.
 */
export default function AcademyPage() {
  return (
    <div className="max-w-screen min-h-dvh flex flex-col overflow-x-hidden">
      <StickyCta />
      <Hero />
      <Problem />
      <SectionSeparator />
      <Qms />
      <SectionSeparator />
      <Portfolio />
      <SectionSeparator />
      <Discipline />
      <SectionSeparator />
      <AiCritics />
      <SectionSeparator />
      <Tracks />
      <SectionSeparator />
      <Pricing />
      <SectionSeparator />
      <Cta />
    </div>
  );
}
