"use client";

import { useState } from "react";

import { cn } from "@/lib/utils";
import { LockSimpleIcon } from "@phosphor-icons/react/dist/ssr/LockSimple";
import { SealCheckIcon } from "@phosphor-icons/react/dist/ssr/SealCheck";

/** Vault contents per discipline, drawn from the vault feature's list. */
const PROJECTS = {
  Mechanical: {
    track: "Product Design · AC-PD",
    artifacts: ["Approved calculations", "3D CAD tree", "Test log"],
  },
  Chemical: {
    track: "New Process Line · AC-PR Track B",
    artifacts: ["Approved calculations", "PFD/P&ID", "HAZOP register"],
  },
} as const;

type Discipline = keyof typeof PROJECTS;

const DISCIPLINES: Discipline[] = ["Mechanical", "Chemical"];

/** Public verified portfolio card, switchable between disciplines. */
export function PortfolioCard() {
  const [discipline, setDiscipline] = useState<Discipline>("Mechanical");
  const project = PROJECTS[discipline];

  return (
    <figure
      aria-label="Public verified portfolio card"
      className="w-full max-w-md overflow-hidden rounded-xl border muted-border bg-background shadow-sm"
    >
      <div className="flex items-center gap-3 border-b muted-border px-4 py-2.5">
        <LockSimpleIcon
          aria-hidden
          size={12}
          className="shrink-0 text-muted-foreground"
        />
        <span className="truncate text-xs text-muted-foreground">
          academy.imhogen.com/p/your-project
        </span>
      </div>

      <div className="flex flex-col gap-6 p-5 md:p-6">
        {/* Discipline badge doubles as the switch: plain toggle buttons, so
            Tab and Enter/Space work without custom key handling. */}
        <div
          role="group"
          aria-label="Project discipline"
          className="flex w-fit rounded-full border muted-border p-0.5"
        >
          {DISCIPLINES.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={discipline === name}
              onClick={() => setDiscipline(name)}
              className={cn(
                "rounded-full px-3 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
                discipline === name
                  ? "bg-accent text-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {name}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-1">
          <span className="text-xs text-muted-foreground">{project.track}</span>
          <span className="text-lg font-semibold leading-snug">
            Verified Public Portfolio
          </span>
        </div>

        <ul aria-live="polite" className="flex flex-col">
          {project.artifacts.map((artifact) => (
            <li
              key={artifact}
              className="flex items-center justify-between gap-4 border-t muted-border py-3 text-sm"
            >
              <span>{artifact}</span>
              <span className="flex shrink-0 items-center gap-1 text-xs text-[#EF7D00]">
                <SealCheckIcon aria-hidden size={14} weight="fill" />
                Supervisor-verified
              </span>
            </li>
          ))}
        </ul>

        <p className="flex items-center gap-2 rounded-md bg-accent px-3 py-2 text-xs text-muted-foreground">
          <LockSimpleIcon aria-hidden size={14} />
          Versioned and locked at close-out
        </p>
      </div>
    </figure>
  );
}
