import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowRight";

import { AcademyLink } from "../../academy-link";

/** Section 09 — Final Conversion Banner (Handoff to Academy Site). */
export function Cta({ className }: { className?: string }) {
  return (
    <section
      aria-label="Ready to run your engineering project like an industry team?"
      className={cn(
        "relative isolate w-full overflow-hidden bg-accent",
        className,
      )}
    >
      {/* CAD wireframe backdrop, faded so the copy stays legible. */}
      <Image
        src="/projects/proof-of-execution/processing-line.webp"
        alt=""
        fill
        sizes="100vw"
        className="-z-10 object-cover object-center opacity-15 grayscale [mask-image:radial-gradient(ellipse_at_center,transparent_25%,black_75%)] dark:opacity-10 dark:invert"
      />

      <div className="flex flex-col items-center gap-6 px-6 py-20 md:py-28 text-center max-w-3xl mx-auto">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold leading-tight tracking-tight text-balance">
          Ready to Run Your Engineering Project Like an Industry Team?
        </h2>
        <p className="text-base md:text-lg text-muted-foreground leading-relaxed text-pretty">
          Create your team charter in 3 minutes, bind your supervisor, and build
          an engineering portfolio employers can verify.
        </p>
        <Button asChild variant="primary" size="standard" className="w-fit">
          <AcademyLink location="final-banner">
            Enter IMHOGEN Academy Studio
            <ArrowRightIcon size={16} weight="light" />
          </AcademyLink>
        </Button>
        <Link
          href="/services/academy-partnership"
          className="group text-sm font-medium text-balance underline-offset-4 hover:underline"
        >
          Partner With Us for Your University Department{" "}
          <ArrowRightIcon
            aria-hidden
            size={14}
            className="inline align-[-2px] transition-transform group-hover:translate-x-0.5"
          />
        </Link>
      </div>
    </section>
  );
}
