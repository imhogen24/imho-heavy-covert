import { cn } from "@/lib/utils";
import { ShieldCheckIcon } from "@phosphor-icons/react/dist/ssr/ShieldCheck";
import { WarningIcon } from "@phosphor-icons/react/dist/ssr/Warning";

import { AI_CRITICS } from "../../content";

/** Illustrative balance with 0.8% closure error, so AI-04 has a reason to flag it. */
const BALANCE = [
  { stream: "Feed", into: "1,200.0", out: "—" },
  { stream: "Product", into: "—", out: "1,068.0" },
  { stream: "Purge", into: "—", out: "122.4" },
];

function FaultWarning() {
  return (
    <figure
      aria-label="AI-04 flags a mass and energy balance that does not close"
      className="w-full max-w-md overflow-hidden rounded-xl border muted-border bg-background shadow-sm"
    >
      <div className="border-b muted-border px-4 py-2.5 text-xs font-medium">
        Mass &amp; Energy Balance
      </div>
      <table className="w-full text-xs tabular-nums">
        <thead className="text-muted-foreground">
          <tr className="border-b muted-border">
            <th scope="col" className="px-4 py-2 text-left font-medium">
              Stream
            </th>
            <th scope="col" className="px-4 py-2 text-right font-medium">
              In (kg/h)
            </th>
            <th scope="col" className="px-4 py-2 text-right font-medium">
              Out (kg/h)
            </th>
          </tr>
        </thead>
        <tbody>
          {BALANCE.map((row) => (
            <tr key={row.stream} className="border-b muted-border">
              <th scope="row" className="px-4 py-2 text-left font-normal">
                {row.stream}
              </th>
              <td className="px-4 py-2 text-right">{row.into}</td>
              <td className="px-4 py-2 text-right">{row.out}</td>
            </tr>
          ))}
          <tr className="border-b muted-border font-medium">
            <th scope="row" className="px-4 py-2 text-left font-medium">
              Total
            </th>
            <td className="px-4 py-2 text-right">1,200.0</td>
            <td className="px-4 py-2 text-right">1,190.4</td>
          </tr>
          <tr className="bg-[#EF7D00]/10">
            <th scope="row" className="px-4 py-2 text-left font-medium">
              Closure
            </th>
            <td
              colSpan={2}
              className="px-4 py-2 text-right font-semibold text-[#EF7D00]"
            >
              0.80%
            </td>
          </tr>
        </tbody>
      </table>

      {/* The critic's callout sits under the table, never over it. */}
      <figcaption className="m-4 flex gap-3 rounded-lg border border-[#EF7D00]/40 p-3">
        <WarningIcon
          aria-hidden
          size={18}
          weight="fill"
          className="mt-0.5 shrink-0 text-[#EF7D00]"
        />
        <span className="flex flex-col gap-1">
          <span className="text-xs font-semibold">
            AI-04 Resident Fault-Warning Critic
          </span>
          <span className="text-xs text-muted-foreground">
            MEB imbalance &gt; 0.5%
          </span>
          <span className="mt-1 w-fit rounded-full border muted-border px-2 py-0.5 text-[11px]">
            Pending Suggestion
          </span>
        </span>
      </figcaption>
    </figure>
  );
}

/** Section 06 — Core Pillar 4: JSON-First AI Critics That Enhance Rigor. */
export function AiCritics({ className }: { className?: string }) {
  return (
    <section
      aria-label="AI features built to enhance engineering judgment"
      className={cn("relative w-full", className)}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2">
        <div className="flex flex-col gap-6 px-8 py-14 md:px-10 md:py-20 border-b lg:border-b-0 lg:border-r muted-border">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold leading-tight tracking-tight text-balance">
            AI Features Built to Enhance Engineering Judgment—Never Replace It.
          </h2>
          <p className="text-base text-muted-foreground leading-relaxed text-pretty">
            Generic chatbots guess. IMHOGEN Studio AI reads your structured
            engineering tables and acts as a resident technical critic:
          </p>
          <ul className="flex flex-col gap-5">
            {AI_CRITICS.map((critic) => (
              <li key={critic.code} className="flex gap-4">
                <span className="mt-0.5 h-fit shrink-0 rounded-md border muted-border px-1.5 py-0.5 font-mono text-[11px] text-[#EF7D00]">
                  {critic.code}
                </span>
                <span className="flex flex-col gap-1">
                  <h3 className="text-sm md:text-base font-semibold leading-snug">
                    {critic.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed text-pretty">
                    {critic.body}
                  </p>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-center justify-center bg-accent px-5 py-12 md:px-10">
          <FaultWarning />
        </div>
      </div>

      {/* Sheet dev note: say plainly that AI never approves a gate. */}
      <p className="flex items-center justify-center gap-3 border-t muted-border px-6 py-8 text-center text-sm md:text-base font-medium text-balance">
        <ShieldCheckIcon
          aria-hidden
          size={22}
          className="shrink-0 text-[#EF7D00]"
        />
        AI outputs Pending Suggestions only; it never auto-approves CL3 gates.
      </p>
    </section>
  );
}
