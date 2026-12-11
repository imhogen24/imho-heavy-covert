import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ArrowDownIcon } from "@phosphor-icons/react/dist/ssr/ArrowDown";
import { KanbanIcon } from "@phosphor-icons/react/dist/ssr/Kanban";

/** Section 01 — Hero. */
export function Hero({ className }: { className?: string }) {
  return (
    <section
      aria-label="Engineering Ideas into Impact"
      className={cn("relative w-full", className)}
    >
      <div className="border-b muted-border">
        <div className="flex flex-col items-center gap-6 px-6 py-16 md:py-24 text-center max-w-3xl mx-auto">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight tracking-tight text-balance">
            Engineering Ideas into Impact.
          </h1>
          <p className="text-lg md:text-xl font-medium text-balance">
            From Concept to Commissioning—and Everything Around It.
          </p>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl text-pretty">
            Whether you need to validate a technical problem, engineer custom
            machinery or processing lines, digitize legacy assets, or improve
            operational productivity, we provide the complete industrial
            pathway.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button asChild variant="primary" size="standard" className="w-fit">
              <Link href="/start-project">
                <KanbanIcon size={20} weight="light" />
                Start Your Project
              </Link>
            </Button>
            <Button
              asChild
              variant="primary-outline"
              size="standard"
              className="w-fit"
            >
              <Link href="#find-your-service">
                Find Your Service
                <ArrowDownIcon size={16} weight="light" />
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Split visual: the same processing skid as a CAD model and as a
          commissioned line. */}
      <div className="grid grid-cols-1 lg:grid-cols-2 border-b muted-border">
        <div className="relative aspect-[4/3] border-b lg:border-b-0 lg:border-r muted-border">
          <Image
            src="/rd/skid-cad.webp"
            alt="CAD model of a stainless-steel processing skid with three tanks"
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-contain p-6 md:p-10"
          />
        </div>
        <div className="relative aspect-[4/3]">
          <Image
            src="/rd/skid-commissioned.webp"
            alt="The same processing skid installed on a factory floor"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
