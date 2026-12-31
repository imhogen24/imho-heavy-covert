import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowRight";
import { UsersFourIcon } from "@phosphor-icons/react/dist/ssr/UsersFour";

import { AcademyLink } from "../../academy-link";
import {
  ACADEMY_PRICING_URL,
  PRICE_TIERS,
  SPLIT_PAY_METHODS,
} from "../../content";

/** Section 08 — Transparent Student-Friendly Pricing (Option A). */
export function Pricing({ className }: { className?: string }) {
  return (
    <section
      aria-label="Transparent student-friendly pricing"
      className={cn("relative w-full", className)}
    >
      <div className="flex flex-col items-center px-6 py-14 md:py-20 text-center max-w-3xl mx-auto">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold leading-tight tracking-tight text-balance">
          Start Your Project for GHS 0. Pay Only When You Graduate &amp; Lock
          Your Portfolio.
        </h2>
      </div>

      {/* Three-tier summary strip */}
      <ul className="grid grid-cols-1 md:grid-cols-3 border-t muted-border">
        {PRICE_TIERS.map((tier) => (
          <li
            key={tier.name}
            className="flex flex-col gap-3 px-8 py-10 md:px-10 border-b md:border-b-0 md:border-r last:border-0 muted-border"
          >
            <h3 className="text-sm font-medium text-muted-foreground">
              {tier.name}
            </h3>
            <p className="text-3xl font-bold tracking-tight tabular-nums">
              {tier.price}
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed text-pretty">
              {tier.body}
            </p>
          </li>
        ))}
      </ul>

      {/* Free supervisor seats and split-pay, then the hand-off */}
      <div className="flex flex-col items-center gap-8 border-t muted-border bg-accent px-6 py-12">
        <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:justify-center">
          <p className="flex flex-wrap items-center gap-x-2 gap-y-0.5 rounded-xl sm:rounded-full border muted-border bg-background px-4 py-2 text-sm">
            <span className="font-medium">Faculty Supervisors (CL3):</span>
            <span className="font-semibold text-[#EF7D00]">
              GHS 0 Free Forever
            </span>
          </p>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-xl sm:rounded-full border muted-border bg-background px-4 py-2 text-sm">
            <span className="flex items-center gap-2 font-medium">
              <UsersFourIcon aria-hidden size={18} className="text-[#EF7D00]" />
              4-way Split-Pay
            </span>
            <span className="text-muted-foreground">
              {SPLIT_PAY_METHODS.join(" · ")}
            </span>
          </p>
        </div>

        <Button asChild variant="primary" size="standard" className="w-fit">
          <AcademyLink href={ACADEMY_PRICING_URL} location="pricing">
            View Full Pricing &amp; Split-Pay
            <ArrowRightIcon size={16} weight="light" />
          </AcademyLink>
        </Button>
      </div>
    </section>
  );
}
