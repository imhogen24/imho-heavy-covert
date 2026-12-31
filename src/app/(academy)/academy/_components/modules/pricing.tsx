import { Button } from "@/components/ui/button";

import { AcademyLink } from "../academy-link";
import { ACADEMY_PRICING_URL } from "../content";
import { SectionHead } from "../section-head";

/** Section 08: what a team pays, and how four students share it. */
export function Pricing() {
  return (
    <section aria-label="Transparent student-friendly pricing">
      <SectionHead title="Start Your Project for GHS 0. Pay Only When You Graduate & Lock Your Portfolio.">
        Faculty supervisors never pay. Teams pay with Mobile Money, a card or a
        department voucher.
      </SectionHead>

      <div className="grid border-t muted-border md:grid-cols-3">
        <div className="border-b px-6 py-8 md:border-b-0 md:border-r md:px-10 md:py-12 muted-border">
          <h3 className="font-medium text-muted-foreground">Academy Free</h3>
          <p className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">
            GHS 0
          </p>
          <p className="mt-4 leading-relaxed text-muted-foreground text-pretty">
            Run the engineering phases, keep your minutes and get your
            supervisor&apos;s sign-off.
          </p>
        </div>
        <div className="border-b bg-accent px-6 py-8 md:border-b-0 md:border-r md:px-10 md:py-12 muted-border">
          <h3 className="font-medium text-muted-foreground">
            Closing fee, once per team
          </h3>
          <p className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">
            GHS 200
          </p>
          <p className="mt-4 leading-relaxed text-muted-foreground text-pretty">
            Unlocks the thesis and the portfolio. GHS 320 for two linked
            semesters.
          </p>
          <ul
            aria-label="Split between four students"
            className="mt-6 grid grid-cols-4 gap-1.5 text-center text-sm font-medium"
          >
            {["first", "second", "third", "fourth"].map((student) => (
              <li
                key={student}
                className="rounded-xl bg-primary px-1 py-2.5 leading-tight text-[#1c0f00]"
              >
                GHS 50
              </li>
            ))}
          </ul>
          <p className="mt-2.5 text-sm text-muted-foreground">
            Split between four students
          </p>
        </div>
        <div className="px-6 py-8 md:px-10 md:py-12">
          <h3 className="font-medium text-muted-foreground">
            Capstone Pro and Studio AI
          </h3>
          <p className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">
            <span className="text-lg font-medium tracking-normal text-muted-foreground md:text-xl">
              from{" "}
            </span>
            GHS 400
          </p>
          <p className="mt-4 leading-relaxed text-muted-foreground text-pretty">
            Capstone Pro is GHS 400 to 700 and Studio AI GHS 800 to 1,400. Both
            include the closing fee.
          </p>
        </div>
      </div>

      <div className="border-t px-6 py-8 md:px-10 muted-border">
        <Button
          asChild
          variant="primary"
          size="standard"
          className="px-6 md:px-7"
        >
          <AcademyLink href={ACADEMY_PRICING_URL} location="pricing">
            View Full Pricing &amp; Split-Pay
          </AcademyLink>
        </Button>
      </div>
    </section>
  );
}
