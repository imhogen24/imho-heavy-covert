"use client";

import { useState } from "react";
import Image from "next/image";
import {
  CheckCircleIcon,
  CircleHalfIcon,
  LockSimpleIcon,
} from "@phosphor-icons/react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

import { PHASES } from "../content";

const STATES = {
  approved: { label: "Approved", Icon: CheckCircleIcon },
  review: { label: "In review", Icon: CircleHalfIcon },
  locked: { label: "Locked", Icon: LockSimpleIcon },
} as const;

function stateOf(index: number, approved: number): keyof typeof STATES {
  if (index < approved) return "approved";

  return index === approved ? "review" : "locked";
}

/**
 * The machine at each phase. A locked phase cannot be opened: approving the one in
 * review is the only way forward, as in Academy itself.
 */
export function PhaseStage() {
  const [approved, setApproved] = useState(2);
  const [shown, setShown] = useState(2);
  const isDone = approved === PHASES.length;

  function moveOn() {
    const next = isDone ? 0 : approved + 1;

    setApproved(next);
    setShown(Math.min(next, PHASES.length - 1));
  }

  return (
    <div className="grid border-t muted-border lg:grid-cols-12">
      <div className="relative order-first aspect-square overflow-hidden border-b bg-accent sm:aspect-[4/3] lg:order-last lg:col-span-7 lg:aspect-auto lg:min-h-[38rem] lg:border-b-0 lg:border-l muted-border">
        {PHASES.map((phase, index) => (
          <Image
            key={phase.image}
            src={phase.image}
            alt={index === shown ? phase.alt : ""}
            aria-hidden={index !== shown}
            fill
            sizes="(min-width: 1024px) 634px, 100vw"
            className={cn(
              "object-contain p-4 transition-opacity duration-500 motion-reduce:transition-none lg:p-8",
              index === shown ? "opacity-100" : "opacity-0",
            )}
          />
        ))}
      </div>

      <div className="flex flex-col lg:col-span-5">
        <div className="flex items-center justify-between gap-4 border-b px-6 py-4 md:px-10 muted-border">
          <p aria-live="polite" className="text-sm text-muted-foreground">
            {approved} of {PHASES.length} approved
          </p>
          <Button
            type="button"
            variant="primary"
            size="standard"
            className="px-6"
            onClick={moveOn}
          >
            {isDone ? "Start again" : "Approve phase"}
          </Button>
        </div>
        <ol className="flex flex-1 flex-col">
          {PHASES.map((phase, index) => {
            const state = stateOf(index, approved);
            const { label, Icon } = STATES[state];

            return (
              <li
                key={phase.name}
                className="flex flex-1 border-b last:border-b-0 muted-border"
              >
                <button
                  type="button"
                  disabled={state === "locked"}
                  onClick={() => setShown(index)}
                  aria-current={index === shown ? "step" : undefined}
                  className={cn(
                    "w-full px-6 py-4 text-left transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary md:px-10",
                    state === "locked"
                      ? "text-muted-foreground"
                      : "hover:bg-accent focus-visible:bg-accent",
                  )}
                >
                  <span className="flex items-center gap-3">
                    <Icon
                      aria-hidden
                      size={20}
                      weight={state === "approved" ? "fill" : "regular"}
                      className={cn(
                        "shrink-0",
                        state !== "locked" && "text-primary",
                      )}
                    />
                    <span className="font-medium">{phase.name}</span>
                    <span className="ml-auto shrink-0 whitespace-nowrap text-sm text-muted-foreground">
                      {label}
                    </span>
                  </span>
                  {index === shown && (
                    <span className="mt-1.5 block pl-8 text-sm leading-relaxed text-muted-foreground">
                      {phase.body}
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
