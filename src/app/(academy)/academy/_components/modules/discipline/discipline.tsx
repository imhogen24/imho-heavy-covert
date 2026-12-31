import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import { CheckSquareIcon } from "@phosphor-icons/react/dist/ssr/CheckSquare";

import {
  GOVERNANCE_TRACKS,
  MEETING_TEMPLATES,
  TEAM_ROLES,
} from "../../content";

/** A capstone broken into 2-week sprints: 16 weeks = 8, 32 weeks = 16. */
const CAPSTONES = [
  { weeks: 16, done: 3 },
  { weeks: 32, done: 5 },
];

function RolesPreview() {
  return (
    <ul className="flex flex-wrap gap-2" aria-hidden>
      {TEAM_ROLES.map((role) => (
        <li
          key={role.code}
          title={role.name}
          className="flex size-10 items-center justify-center rounded-full border muted-border bg-background text-xs font-semibold"
        >
          {role.code}
        </li>
      ))}
    </ul>
  );
}

function SprintPreview() {
  return (
    <div className="flex flex-col gap-3" aria-hidden>
      {CAPSTONES.map(({ weeks, done }) => (
        <div key={weeks} className="flex items-center gap-3">
          <span className="w-16 shrink-0 text-xs tabular-nums text-muted-foreground">
            {weeks} weeks
          </span>
          <span className="flex flex-1 gap-1">
            {Array.from({ length: weeks / 2 }, (_, idx) => (
              <span
                key={idx}
                className={cn(
                  "h-2 flex-1 rounded-full",
                  idx < done ? "bg-[#EF7D00]" : "bg-border dark:bg-muted",
                )}
              />
            ))}
          </span>
        </div>
      ))}
    </div>
  );
}

function MinutesPreview() {
  return (
    <ul className="flex flex-col gap-1.5" aria-hidden>
      {MEETING_TEMPLATES.map((name, idx) => (
        <li key={name} className="flex items-center gap-2 text-xs">
          <CheckSquareIcon
            size={14}
            weight={idx < 3 ? "fill" : "regular"}
            className={idx < 3 ? "text-[#EF7D00]" : "text-muted-foreground"}
          />
          {name}
        </li>
      ))}
    </ul>
  );
}

type Card = { title: string; body: string; preview: ReactNode };

const CARDS: Card[] = [
  {
    title: "Structured Team Roles (AC0)",
    body: "Clear accountability across Project Lead (PL), Design Engineer (DE), Analysis Engineer (AN), CAD Specialist (CA), and Test Engineer (TE).",
    preview: <RolesPreview />,
  },
  {
    title: "2-Week Sprint Cycles & L10 Time Tracking",
    body: "Break 16-week or 32-week capstones into measurable deliverables with real-time progress tracking.",
    preview: <SprintPreview />,
  },
  {
    title: "Universal Meeting Minutes & Action Register",
    body: "Built-in templates for Discovery, Kick-Off, Weekly Team Syncs, Technical Gate Reviews, and Supervisor Defenses—so zero decisions are forgotten.",
    preview: <MinutesPreview />,
  },
];

/** Section 05 — Core Pillar 3: Management, Discipline & Governance. */
export function Discipline({ className }: { className?: string }) {
  return (
    <section
      aria-label="Excellent project management and engineering discipline from day one"
      className={cn("relative w-full", className)}
    >
      <div className="flex flex-col items-center gap-5 px-6 py-14 md:py-20 text-center max-w-3xl mx-auto">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold leading-tight tracking-tight text-balance">
          Excellent Project Management and Engineering Discipline From Day One.
        </h2>
        <p className="text-base md:text-lg text-muted-foreground leading-relaxed text-pretty">
          Great engineering is 50% technical insight and 50% execution
          discipline. Academy Studio embeds Linear-style sprint management
          directly into every engineering phase:
        </p>
      </div>

      <ul className="grid grid-cols-1 md:grid-cols-3 border-t muted-border">
        {CARDS.map((card) => (
          <li
            key={card.title}
            className="flex flex-col border-b md:border-b-0 md:border-r last:border-0 muted-border"
          >
            <div className="flex min-h-40 items-center bg-accent px-8 py-8 md:px-10">
              <div className="w-full">{card.preview}</div>
            </div>
            <div className="flex flex-col gap-2 px-8 py-8 md:px-10">
              <h3 className="text-base font-semibold leading-snug">
                {card.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed text-pretty">
                {card.body}
              </p>
            </div>
          </li>
        ))}
      </ul>

      {/* Governance tracks */}
      <div className="flex flex-col items-center gap-5 border-t muted-border px-6 py-12 text-center">
        <h3 className="text-base font-semibold">3 Governance Tracks</h3>
        <ul className="flex flex-wrap justify-center gap-3">
          {GOVERNANCE_TRACKS.map((track) => (
            <li
              key={track.name}
              className="flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 rounded-xl sm:rounded-full border muted-border px-4 py-2 text-sm"
            >
              {track.name}
              {track.code && (
                <span className="font-mono text-[11px] text-[#EF7D00]">
                  {track.code}
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
