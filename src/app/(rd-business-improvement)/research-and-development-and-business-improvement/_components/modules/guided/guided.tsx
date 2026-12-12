import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowRight";
import { ArrowUpIcon } from "@phosphor-icons/react/dist/ssr/ArrowUp";
import {
  GUIDED_PROMPTS,
  serviceAnchor,
  serviceIcon,
  startProjectHref,
} from "../../content";

/** Section 08 — Guided Navigation (Start With What You Have). */
export function Guided({ className }: { className?: string }) {
  return (
    <section
      aria-label="Not Sure Which Service Fits? Start With What You Have."
      className={cn("relative w-full border-t muted-border", className)}
    >
      <div className="border-b muted-border">
        <div className="flex flex-col items-center gap-4 px-6 py-14 md:py-20 text-center max-w-2xl mx-auto">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold leading-tight tracking-tight text-balance">
            Not Sure Which Service Fits? Start With What You Have.
          </h2>
        </div>
      </div>

      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border dark:bg-muted">
        {GUIDED_PROMPTS.map((item) => (
          <li
            key={item.id}
            className="flex flex-col justify-between gap-8 bg-background p-8"
          >
            <div className="flex flex-col gap-5">
              <Image
                src={serviceIcon(item.id)}
                alt=""
                width={192}
                height={192}
                sizes="48px"
                className="size-12"
              />
              <p className="text-base font-medium leading-snug text-pretty">
                &ldquo;{item.prompt}&rdquo;
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <a
                href={`#${serviceAnchor(item.id)}`}
                className="group flex flex-col gap-0.5 text-sm"
              >
                <span className="inline-flex items-center gap-1 font-semibold tabular-nums text-[#EF7D00]">
                  {item.id}
                  <ArrowUpIcon
                    size={12}
                    className="opacity-0 transition-opacity group-hover:opacity-100"
                  />
                </span>
                <span className="text-muted-foreground group-hover:text-foreground transition-colors">
                  {item.name}
                </span>
              </a>
              <Link
                href={startProjectHref(item.id)}
                className="inline-flex w-fit items-center gap-1.5 text-sm font-medium underline-offset-4 hover:underline"
              >
                Start with {item.id}
                <ArrowRightIcon size={14} />
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
