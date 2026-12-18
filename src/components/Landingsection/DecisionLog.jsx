import { SectionHead } from "./pmUi";

/**
 * 04 — Decision log. The one inverse band on the page, full-bleed, with its
 * own 1240 column inside.
 *
 * Built as a real <table>: it is tabular data with a header row, and a grid
 * of divs would read to a screen reader as eighteen unrelated fragments. Below
 * sm the table switches to stacked blocks.
 *
 * Every row is a call made in one of the case studies, with the alternative
 * the case study itself names as rejected.
 */
const ROWS = [
  {
    n: "01",
    decision: "AI drafts; a human approves every section",
    where: "Carter",
    rejected: "AI auto-fills spend amounts",
    outcome: "Launch 1.5 h → 30 min · 3× faster",
  },
  {
    n: "02",
    decision: "A component library, not screen fixes",
    where: "Carter · Atlas · Simfluent",
    rejected: "Redesign screen by screen",
    outcome: "+30% shipping velocity",
  },
  {
    n: "03",
    decision: "A guided form: 3 choices per step, not 12",
    where: "Carter",
    rejected: "Expose every setting up front",
    outcome: "4.6/5 usability · −8% draft abandonment",
  },
  {
    n: "04",
    decision: "Five clinical archetypes plus a brand template",
    where: "Atlas",
    rejected: "130 bespoke clinic sites",
    outcome: "+16% bookings · +41% organic",
  },
  {
    n: "05",
    decision: "One Safe to Spend figure that shows its arithmetic",
    where: "Poppins",
    rejected: "Lead with net worth",
    outcome: "Concluded at v1, before engineering spend",
  },
  {
    n: "06",
    decision: "Elapsed time as data, not metadata",
    where: "Simfluent",
    rejected: "Hiring tracked in inboxes and spreadsheets",
    outcome: "In active build",
  },
];

const DecisionLog = () => {
  return (
    <section
      id="decisions"
      aria-labelledby="decisions-heading"
      className="scroll-mt-[96px] bg-v3-inverse py-[64px] font-grotesk lg:py-[88px]"
    >
      <div className="mx-auto w-full max-w-[1240px] px-[20px] md:px-[32px] lg:px-0">
        <SectionHead
          index="04"
          label="Decision log"
          tone="inverse"
          title={<span id="decisions-heading">The design calls, and what we said no to.</span>}
          aside="Good design is mostly choosing what not to show. Each row comes from one of the cases above."
        />

        <table className="mt-[32px] w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-[#6e6f74]">
              <th scope="col" className="pb-[12px] pr-[24px] font-mono text-v3-label uppercase text-v3-on-inverse-muted sm:w-[470px]">
                Decision
              </th>
              <th scope="col" className="hidden pb-[12px] pr-[24px] font-mono text-v3-label uppercase text-v3-on-inverse-muted sm:table-cell sm:w-[310px]">
                Rejected
              </th>
              <th scope="col" className="hidden pb-[12px] font-mono text-v3-label uppercase text-v3-on-inverse-muted sm:table-cell">
                Outcome
              </th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map(({ n, decision, where, rejected, outcome }) => (
              <tr key={n} className="border-b border-v3-border-inverse align-baseline">
                <td className="py-[18px] pr-[24px]">
                  <p className="flex gap-[12px]">
                    <span className="font-mono text-[12px] text-v3-redline-on-dark">{n}</span>
                    <span className="font-grotesk text-[16px] font-medium text-v3-on-inverse">
                      {decision}
                    </span>
                  </p>
                  <p className="pl-[24px] font-mono text-[11.5px] text-v3-on-inverse-muted">{where}</p>

                  {/* Stacked restatement for narrow screens, where the other
                      two columns are hidden rather than squeezed. */}
                  <dl className="mt-[10px] pl-[24px] sm:hidden">
                    <dt className="font-mono text-[11px] uppercase tracking-[0.44px] text-v3-on-inverse-muted">Rejected</dt>
                    <dd className="font-grotesk text-[15px] leading-[1.45] text-v3-on-inverse-muted">{rejected}</dd>
                    <dt className="mt-[8px] font-mono text-[11px] uppercase tracking-[0.44px] text-v3-on-inverse-muted">Outcome</dt>
                    <dd className="font-grotesk text-[15px] leading-[1.45] text-v3-on-inverse">{outcome}</dd>
                  </dl>
                </td>
                <td className="hidden py-[18px] pr-[24px] font-grotesk text-[15px] leading-[1.45] text-v3-on-inverse-muted sm:table-cell">
                  {rejected}
                </td>
                <td className="hidden py-[18px] font-grotesk text-[15px] leading-[1.45] text-v3-on-inverse sm:table-cell">
                  {outcome}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default DecisionLog;
