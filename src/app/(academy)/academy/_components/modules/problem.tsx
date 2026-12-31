import { PROBLEMS } from "../content";
import { SectionHead } from "../section-head";

/** Section 02: why group projects fail, each point beside what changes. */
export function Problem() {
  return (
    <section
      aria-label="Why group projects fail"
      className="border-t muted-border"
    >
      <SectionHead title="Brilliant Engineering Students Fail Execution When There Is No System.">
        Across university capstones and group{" "}
        <span className="whitespace-nowrap">co-op</span> engineering design
        projects, teams rarely fail from lack of talent. They fail from lack of
        structure.
      </SectionHead>

      <div className="border-t muted-border">
        <div
          aria-hidden
          className="hidden bg-accent text-sm font-medium md:grid md:grid-cols-2"
        >
          <p className="border-r px-10 py-3.5 text-muted-foreground muted-border">
            Without a system
          </p>
          <p className="px-10 py-3.5">In Academy Studio</p>
        </div>
        <ul>
          {PROBLEMS.map(({ without, withAcademy }) => (
            <li
              key={without}
              className="grid border-t muted-border first:border-t-0 md:grid-cols-2 md:first:border-t"
            >
              <p className="px-6 pt-6 text-muted-foreground text-pretty md:border-r md:px-10 md:py-7 md:text-lg muted-border">
                {without}
              </p>
              <p className="px-6 pt-2 pb-6 font-medium text-pretty md:px-10 md:py-7 md:text-lg">
                {withAcademy}
              </p>
            </li>
          ))}
        </ul>
      </div>

      <p className="border-t px-6 py-14 text-2xl font-medium leading-snug tracking-tight text-pretty md:px-10 md:py-20 md:text-[2rem] muted-border">
        Software engineers have GitHub.{" "}
        <span className="text-muted-foreground">
          Mechanical and chemical engineering students need a structured Quality
          Management System built for physical and process design.
        </span>
      </p>
    </section>
  );
}
