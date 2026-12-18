import { SectionHead } from "./pmUi";

/**
 * 02 — Process. The v3 four-column loop, told from the design seat.
 *
 * Four columns under one strong rule, each divided by a hairline. The last
 * swaps the arrow for a green tick, because step four is where the loop
 * closes rather than hands on. Every proof line is stated in a case study.
 */
const MOVES = [
  {
    n: "01",
    mark: "→",
    name: "Research",
    body: "Interviews and session recordings before any pixels. Find where people stall, and why.",
    proof: "13 interviews · 200+ recordings",
  },
  {
    n: "02",
    mark: "→",
    name: "Define",
    body: "Map the system and the flow, then write down the one call the design has to make.",
    proof: "130 site requests → 6 templates",
  },
  {
    n: "03",
    mark: "→",
    name: "Design",
    body: "Cut the choices, prototype, and test until the answer is obvious to the team.",
    proof: "12 → 3 choices per step · 4.6/5",
  },
  {
    n: "04",
    mark: "✓",
    done: true,
    name: "Ship",
    body: "A component library engineers build from, design QA on every ticket — and the React myself.",
    proof: "+30% shipping velocity",
  },
];

const HowIWork = () => {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="scroll-mt-[96px] pt-[64px] lg:pt-[112px]"
    >
      <SectionHead
        index="02"
        label="Process"
        title={<span id="process-heading">From a vague problem to a shipped interface, in four moves.</span>}
        aside="The same loop runs through every case. Screens are one of the moves, not the whole job."
      />

      <ol className="mt-[36px] flex flex-col border-t border-v3-border-strong sm:flex-row">
        {MOVES.map(({ n, mark, done, name, body, proof }, i) => (
          <li
            key={name}
            className={`flex min-w-px flex-1 flex-col gap-[10px] pb-[24px] pt-[22px] ${
              i === 0
                ? "pr-[22px]"
                : "border-t border-v3-border px-0 sm:border-l sm:border-t-0 sm:px-[22px]"
            }`}
          >
            <p className="flex items-baseline gap-[10px] font-mono text-[13px] whitespace-nowrap">
              <span className="font-medium text-v3-redline-text">{n}</span>
              <span className={done ? "text-[#0f7b4f]" : "text-v3-text-3"}>{mark}</span>
            </p>
            <h3 className="font-grotesk text-v3-h3 text-v3-text">{name}</h3>
            <p className="font-grotesk text-v3-body-s text-v3-text-2">{body}</p>
            <p className="font-mono text-[12.5px] font-medium text-v3-redline-text">{proof}</p>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default HowIWork;
