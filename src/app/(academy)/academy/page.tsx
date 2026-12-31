import type { Metadata } from "next";

import { SectionSeparator } from "@/components/ui/section-separator";

import { AiCritics } from "./_components/modules/ai-critics";
import { Cta } from "./_components/modules/cta";
import { Discipline } from "./_components/modules/discipline";
import { Hero } from "./_components/modules/hero";
import { Portfolio } from "./_components/modules/portfolio";
import { Pricing } from "./_components/modules/pricing";
import { Problem } from "./_components/modules/problem";
import { Qms } from "./_components/modules/qms";
import { Tracks } from "./_components/modules/tracks";
import { StickyCta } from "./_components/sticky-cta";

export const metadata: Metadata = {
  // The page name already carries the brand; skip the " | IMHO GEN" suffix.
  title: { absolute: "IMHOGEN Academy" },
  description:
    "Academy Studio takes student engineering teams from the first brief to a verified portfolio, one approved phase at a time.",
};

/**
 * Academy pitch page: explains Academy Studio, then hands visitors off to
 * academy.imhogen.com. One machine runs through it, from brief to thesis.
 */
export default function AcademyPage() {
  return (
    <div className="flex min-h-dvh max-w-screen flex-col overflow-x-clip">
      <StickyCta />
      <Hero />
      <Problem />
      <SectionSeparator />
      <Qms />
      <SectionSeparator />
      <Portfolio />
      <SectionSeparator />
      <Discipline />
      <AiCritics />
      <Tracks />
      <SectionSeparator />
      <Pricing />
      <Cta />
    </div>
  );
}
