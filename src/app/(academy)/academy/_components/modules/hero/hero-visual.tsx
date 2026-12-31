import Image from "next/image";

import { cn } from "@/lib/utils";
import { CheckIcon } from "@phosphor-icons/react/dist/ssr/Check";
import { LockSimpleIcon } from "@phosphor-icons/react/dist/ssr/LockSimple";
import { SealCheckIcon } from "@phosphor-icons/react/dist/ssr/SealCheck";

import { PRODUCT_DESIGN_PHASES } from "../../content";

type PhaseState = "approved" | "review" | "locked";

/** Illustrative progress: two gates signed off, the third under review. */
const stateFor = (idx: number): PhaseState =>
  idx < 2 ? "approved" : idx === 2 ? "review" : "locked";

const STATE_LABEL: Record<PhaseState, string> = {
  approved: "CL3 Approved",
  review: "In review",
  locked: "Locked",
};

function WindowBar({ label }: { label: string }) {
  return (
    <div
      aria-hidden
      className="flex items-center gap-3 border-b muted-border px-4 py-2.5"
    >
      <span className="flex gap-1.5">
        <span className="size-2.5 rounded-full bg-border dark:bg-muted" />
        <span className="size-2.5 rounded-full bg-border dark:bg-muted" />
        <span className="size-2.5 rounded-full bg-border dark:bg-muted" />
      </span>
      <span className="mx-auto truncate rounded-md bg-accent px-3 py-0.5 text-xs text-muted-foreground">
        {label}
      </span>
      <span className="w-[42px] shrink-0" />
    </div>
  );
}

/** Stage-gated CAD workspace: the phase rail beside the model. */
export function Workspace() {
  return (
    <figure
      aria-label="Stage-gated workspace for a Product Design project"
      className="overflow-hidden rounded-xl border muted-border bg-background shadow-sm"
    >
      <WindowBar label="Product Design · AC-PD" />
      <div className="grid grid-cols-1 sm:grid-cols-[minmax(0,15rem)_1fr]">
        <ol className="flex flex-col border-b sm:border-b-0 sm:border-r muted-border py-2">
          {PRODUCT_DESIGN_PHASES.map((phase, idx) => {
            const state = stateFor(idx);

            return (
              <li
                key={phase}
                className={cn(
                  "flex items-start gap-3 px-4 py-2",
                  state === "review" && "bg-accent",
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    "mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full border",
                    state === "approved" &&
                      "border-[#EF7D00] bg-[#EF7D00] text-white",
                    state === "review" && "border-[#EF7D00]",
                    state === "locked" &&
                      "border-transparent text-muted-foreground",
                  )}
                >
                  {state === "approved" && (
                    <CheckIcon size={10} weight="bold" />
                  )}
                  {state === "review" && (
                    <span className="size-1.5 rounded-full bg-[#EF7D00]" />
                  )}
                  {state === "locked" && <LockSimpleIcon size={12} />}
                </span>
                <span className="flex min-w-0 flex-col">
                  <span
                    className={cn(
                      "text-xs leading-snug",
                      state === "locked"
                        ? "text-muted-foreground"
                        : "font-medium",
                    )}
                  >
                    {phase}
                  </span>
                  <span className="text-[11px] text-muted-foreground">
                    {STATE_LABEL[state]}
                  </span>
                </span>
              </li>
            );
          })}
        </ol>
        <div className="relative min-h-64 sm:min-h-0">
          <Image
            src="/projects/proof-of-execution/machine-frame.webp"
            alt="CAD assembly of a framed machine in the workspace viewport"
            fill
            priority
            sizes="(min-width: 1024px) 26rem, 100vw"
            className="object-contain p-6"
          />
        </div>
      </div>
    </figure>
  );
}

/** The public portfolio card a team publishes at close-out. */
export function PortfolioPreview() {
  return (
    <figure
      aria-label="Verified public portfolio card"
      className="w-full max-w-sm overflow-hidden rounded-xl border muted-border bg-background shadow-sm"
    >
      <WindowBar label="academy.imhogen.com/p/your-project" />
      <div className="flex flex-col gap-5 p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="text-xs text-muted-foreground">
              Product Design · AC-PD
            </span>
            <span className="text-base font-semibold leading-snug">
              Verified Public Portfolio
            </span>
          </div>
          <SealCheckIcon
            aria-hidden
            size={28}
            weight="fill"
            className="shrink-0 text-[#EF7D00]"
          />
        </div>

        <ul className="flex flex-wrap gap-1.5" aria-label="Verified gates">
          {PRODUCT_DESIGN_PHASES.map((phase, idx) => (
            <li
              key={phase}
              title={phase}
              className="flex items-center gap-1 rounded-full border muted-border px-2 py-0.5 text-[11px] tabular-nums"
            >
              <CheckIcon
                aria-hidden
                size={10}
                weight="bold"
                className="text-[#EF7D00]"
              />
              P{idx + 1}
            </li>
          ))}
        </ul>

        <p className="flex items-center gap-2 border-t muted-border pt-4 text-xs text-muted-foreground">
          <LockSimpleIcon aria-hidden size={14} />
          Read-only vault, locked at close-out
        </p>
      </div>
    </figure>
  );
}
