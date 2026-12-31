import { AI_CRITICS } from "../content";

const STREAMS = [
  { name: "Feed", in: "1,200.0", out: "" },
  { name: "Product", in: "", out: "1,068.0" },
  { name: "Purge", in: "", out: "122.4" },
] as const;

/** Section 06: AI that checks the work. The one dark band in the middle of the page. */
export function AiCritics() {
  return (
    <section
      aria-label="AI features built to enhance engineering judgment"
      className="bg-[#0d0c0b] text-[#fafafa]"
    >
      <div className="grid gap-x-10 gap-y-5 px-6 pt-16 pb-12 md:px-10 md:pt-24 md:pb-16 lg:grid-cols-12">
        <h2 className="text-3xl md:text-[2.5rem] font-semibold leading-[1.1] tracking-tight text-balance lg:col-span-7">
          AI Features Built to Enhance Engineering Judgment, Never Replace It.
        </h2>
        <p className="text-base md:text-lg leading-relaxed text-white/65 text-pretty lg:col-span-5 lg:pt-1.5">
          Generic chatbots guess. Studio AI reads your engineering tables and
          points at what looks wrong. It only suggests: a person approves every
          phase.
        </p>
      </div>

      <div className="grid border-t border-white/10 lg:grid-cols-12">
        <dl className="border-b border-white/10 lg:col-span-5 lg:border-b-0 lg:border-r">
          {AI_CRITICS.map((critic) => (
            <div
              key={critic.title}
              className="border-b border-white/10 px-6 py-5 last:border-b-0 md:px-10"
            >
              <dt className="font-semibold">{critic.title}</dt>
              <dd className="mt-1 leading-relaxed text-white/65 text-pretty">
                {critic.body}
              </dd>
            </div>
          ))}
        </dl>

        <figure className="flex flex-col justify-center px-6 py-10 md:px-10 md:py-14 lg:col-span-7">
          <table className="w-full text-left tabular-nums md:text-lg">
            <caption className="pb-5 text-left text-lg font-semibold md:text-xl">
              Mass and energy balance
            </caption>
            <thead className="text-sm text-white/65">
              <tr className="border-b border-white/15">
                <th scope="col" className="py-3 font-medium">
                  Stream
                </th>
                <th scope="col" className="py-3 text-right font-medium">
                  In (kg/h)
                </th>
                <th scope="col" className="py-3 text-right font-medium">
                  Out (kg/h)
                </th>
              </tr>
            </thead>
            <tbody>
              {STREAMS.map((stream) => (
                <tr key={stream.name} className="border-b border-white/10">
                  <th scope="row" className="py-3.5 font-normal">
                    {stream.name}
                  </th>
                  <td className="py-3.5 text-right">{stream.in}</td>
                  <td className="py-3.5 text-right">{stream.out}</td>
                </tr>
              ))}
              <tr className="font-semibold">
                <th scope="row" className="py-3.5">
                  Total
                </th>
                <td className="py-3.5 text-right">1,200.0</td>
                <td className="py-3.5 text-right">1,190.4</td>
              </tr>
            </tbody>
          </table>
          <figcaption className="mt-5 border-l-2 border-primary bg-primary/10 px-5 py-4 leading-relaxed">
            <span className="font-semibold">9.6 kg/h is missing.</span>{" "}
            <span className="text-white/75">
              The balance is off by 0.8%, and the limit is 0.5%. Check the purge
              stream.
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
