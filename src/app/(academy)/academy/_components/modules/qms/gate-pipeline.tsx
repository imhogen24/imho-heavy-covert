"use client";

import { useState } from "react";

import { cn } from "@/lib/utils";
import { ArrowClockwiseIcon } from "@phosphor-icons/react/dist/ssr/ArrowClockwise";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowRight";
import { CheckIcon } from "@phosphor-icons/react/dist/ssr/Check";
import { LockSimpleIcon } from "@phosphor-icons/react/dist/ssr/LockSimple";

import { GATED_PHASES } from "../../content";

/** Each gate moves Lock -> Review -> CL3 Approved (sheet media note). */
const GATE_STEPS = ["Lock", "Review", "CL3 Approved"] as const;

const LAST_STEP = GATE_STEPS.length - 1;

const LAST_PHASE = GATED_PHASES.length - 1;

/**
 * Interactive stage-gate pipeline. A phase opens only after the one before
 * it reaches CL3 Approved, so the demo can't skip ahead.
 */
export function GatePipeline() {
  const [phase, setPhase] = useState(0);
  const [step, setStep] = useState(0);

  const done = phase === LAST_PHASE && step === LAST_STEP;

  const advance = () => {
    if (done) {
      setPhase(0);
      setStep(0);
    } else if (step < LAST_STEP) {
      setStep(step + 1);
    } else {
      setPhase(phase + 1);
      setStep(0);
    }
  };

  const stateOf = (idx: number) =>
    idx < phase || (idx === phase && step === LAST_STEP)
      ? "approved"
      : idx === phase
        ? "active"
        : "locked";

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-8">
      {/* Phase rail */}
      <ol className="grid grid-cols-1 gap-3 sm:grid-cols-5">
        {GATED_PHASES.map((name, idx) => {
          const state = stateOf(idx);

          return (
            <li
              key={name}
              className={cn(
                "flex items-center gap-3 rounded-lg border px-3 py-3 transition-colors duration-300 sm:flex-col sm:items-start sm:gap-2",
                // Not muted-border: that unlayered class would override the
                // orange and dashed borders below.
                state === "locked" &&
                  "border-dashed border-foreground/20 text-muted-foreground",
                state === "approved" && "border-foreground/10 bg-background",
                state === "active" && "border-[#EF7D00] bg-background",
              )}
            >
              <span
                aria-hidden
                className={cn(
                  "flex size-6 shrink-0 items-center justify-center rounded-full border",
                  state === "approved" &&
                    "border-[#EF7D00] bg-[#EF7D00] text-white",
                  state === "active" && "border-[#EF7D00] text-[#EF7D00]",
                  state === "locked" && "muted-border",
                )}
              >
                {state === "approved" && <CheckIcon size={12} weight="bold" />}
                {state === "active" && (
                  <span className="size-2 rounded-full bg-[#EF7D00]" />
                )}
                {state === "locked" && <LockSimpleIcon size={12} />}
              </span>
              <span className="flex flex-col">
                <span className="text-sm font-medium leading-snug">{name}</span>
                <span className="text-xs text-muted-foreground">
                  {state === "approved"
                    ? "CL3 Approved"
                    : state === "active"
                      ? GATE_STEPS[step]
                      : "Locked"}
                </span>
              </span>
            </li>
          );
        })}
      </ol>

      {/* The open gate's three steps, and the control that moves it on */}
      <div className="flex flex-col items-center gap-5 sm:flex-row sm:justify-between">
        <ol
          aria-label={`${GATED_PHASES[phase]} gate`}
          className="flex flex-wrap items-center justify-center gap-2"
        >
          {GATE_STEPS.map((label, idx) => (
            <li key={label} className="flex items-center gap-2">
              {idx > 0 && (
                <ArrowRightIcon
                  aria-hidden
                  size={12}
                  className={cn(
                    "transition-colors duration-300",
                    idx <= step ? "text-[#EF7D00]" : "text-muted-foreground",
                  )}
                />
              )}
              <span
                aria-current={idx === step ? "step" : undefined}
                className={cn(
                  "rounded-full border px-3 py-1 text-xs font-medium transition-colors duration-300",
                  idx < step && "border-[#EF7D00] text-[#EF7D00]",
                  idx === step &&
                    "border-[#EF7D00] bg-background text-foreground",
                  idx > step && "muted-border text-muted-foreground",
                )}
              >
                {label}
              </span>
            </li>
          ))}
        </ol>

        <button
          type="button"
          onClick={advance}
          className="inline-flex h-10 items-center gap-2 rounded-md border muted-border bg-background px-4 text-sm font-medium transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
        >
          {done ? (
            <>
              <ArrowClockwiseIcon aria-hidden size={16} />
              Start over
            </>
          ) : (
            "Advance gate"
          )}
        </button>
      </div>

      <p aria-live="polite" className="sr-only">
        {GATED_PHASES[phase]}: {GATE_STEPS[step]}
      </p>
    </div>
  );
}
