import Image from "next/image";

import { cn } from "@/lib/utils";

type Flagship = {
  tier: string;
  title: string;
  body: string;
  note?: string;
  idealFor: string;
  image: { src: string; alt: string };
};

/** Section 03 — the three flagship offers, under their directory names. */
const FLAGSHIPS: Flagship[] = [
  {
    tier: "Tier 1 Flagship — S02",
    title: "Product Design & Development",
    body: "Turn complex problems into robust physical realities. Starting from established requirements, we engineer bespoke industrial machinery, components, and equipment systems—covering functional design, form design, 3D parametric CAD, engineering analysis, and Bills of Materials (BOM).",
    idealFor: "Startups and enterprises needing proprietary equipment.",
    image: {
      src: "/projects/proof-of-execution/mixer-column.webp",
      alt: "CAD model of a custom industrial mixer",
    },
  },
  {
    tier: "Tier 1 Flagship — S03",
    title: "Process Design & Optimization",
    body: "Scale up with mathematical predictability. We design complete interconnected transformation processes and factory workflows—delivering Block & Process Flow Diagrams, Material & Energy Balances, P&IDs, and facility layouts.",
    note: "Packages range from standard lines at GHS 150K to fully automated facilities.",
    idealFor: "Agro-processing, mining, and large-scale manufacturing.",
    image: {
      src: "/projects/proof-of-execution/processing-line.webp",
      alt: "CAD model of a processing line with control skid and three tanks",
    },
  },
  {
    tier: "Tier 3 Fast-Track Flagship — S07",
    title: "CAD-Enabled Design & Building",
    body: "Digitize, standardize, and optimize existing assets. Bring us a physical part, legacy 2D drawing, sketch, or non-native file, and we reconstruct medium- to high-fidelity 3D parametric CAD models, ISO/ASME 2D manufacturing drawings, DXF/CAM files, and realistic renderings.",
    idealFor: "Fabricators, maintenance teams, and patent filings.",
    image: {
      src: "/projects/proof-of-execution/machine-frame.webp",
      alt: "Detailed CAD assembly of a framed industrial machine",
    },
  },
];

export function Flagships({ className }: { className?: string }) {
  return (
    <section
      aria-label="Our Flagship Engineering Solutions"
      className={cn("relative w-full border-t muted-border", className)}
    >
      <div className="border-b muted-border">
        <div className="flex flex-col items-center gap-4 px-6 py-14 md:py-20 text-center max-w-2xl mx-auto">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold leading-tight tracking-tight">
            Our Flagship Engineering Solutions
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3">
        {FLAGSHIPS.map((flagship, idx) => (
          <article
            key={flagship.title}
            className={cn(
              "flex flex-col",
              idx < FLAGSHIPS.length - 1 &&
                "border-b md:border-b-0 md:border-r muted-border",
            )}
          >
            <div className="relative aspect-[4/3] border-b muted-border">
              <Image
                src={flagship.image.src}
                alt={flagship.image.alt}
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-contain p-8"
              />
            </div>

            <div className="flex flex-1 flex-col gap-5 p-8 lg:p-10">
              <div className="flex flex-col gap-2">
                <span className="text-xs font-medium uppercase tracking-[0.14em] text-[#EF7D00]">
                  {flagship.tier}
                </span>
                <h3 className="text-lg font-semibold leading-snug">
                  {flagship.title}
                </h3>
              </div>

              <p className="text-sm text-muted-foreground leading-relaxed">
                {flagship.body}
              </p>

              {flagship.note && (
                <p className="text-sm leading-relaxed">{flagship.note}</p>
              )}

              <p className="text-sm">
                <span className="text-muted-foreground">Ideal for: </span>
                <span className="font-medium">{flagship.idealFor}</span>
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
