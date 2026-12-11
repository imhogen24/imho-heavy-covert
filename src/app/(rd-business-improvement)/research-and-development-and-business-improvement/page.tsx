import type { Metadata } from "next";
import { SectionSeparator } from "@/components/ui/section-separator";
import { Hero } from "./_components/modules/hero/hero";
import { Intro } from "./_components/modules/intro/intro";
import { Flagships } from "./_components/modules/flagships/flagships";
import { Directory } from "./_components/modules/directory/directory";
import { Guided } from "./_components/modules/guided/guided";
import { Process } from "./_components/modules/process/process";
import { Advantage } from "./_components/modules/advantage/advantage";
import { Cta } from "./_components/modules/cta/cta";

export const metadata: Metadata = {
  title: "Engineering Design & R&D",
};

export default function RdBusinessImprovementPage() {
  return (
    <div className="max-w-screen min-h-dvh flex flex-col overflow-x-hidden">
      <Hero />
      <Intro />
      <Flagships />
      <SectionSeparator />
      <Directory />
      <Guided />
      <SectionSeparator />
      <Process />
      <Advantage />
      <SectionSeparator />
      <Cta />
    </div>
  );
}
