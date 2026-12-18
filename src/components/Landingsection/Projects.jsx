import { Link } from "react-router-dom";

import thumbAtlas from "../../assets/pm-v3/thumb-atlas.png";
import thumbCarter from "../../assets/pm-v3/thumb-carter.png";
import thumbPoppins from "../../assets/pm-v3/thumb-poppins.png";
import thumbSimfluent from "../../assets/pm-v3/thumb-simfluent.png";
import { SectionHead } from "./pmUi";

/**
 * 01 — Work. The v3 card grid, with the designer case studies.
 *
 * Carter, Atlas and Poppins use the posters exported from the product site's
 * Figma file; their text is decorative and every claim is repeated in the
 * markup underneath. Simfluent's poster is built in the same system; its HTML source sits in
 * src/assets/simfluent/_source.
 *
 * Order: the agentic AI work leads; Poppins is the one project that never
 * shipped; Simfluent is still shipping, so it closes the set.
 */
const CASES = [
  {
    thumb: thumbCarter,
    alt: "Carter — 1.5 hrs struck through and replaced by 30 min; 3× faster to launch a campaign",
    meta: "Carter · Ad-tech · Agentic AI",
    title: "AI drafts the campaign, a human approves every section",
    result: "3× faster launch · 4.6/5 usability · −8% draft abandonment",
    to: "/carter",
  },
  {
    thumb: thumbAtlas,
    alt: "Atlas — 130 bespoke site requests resolved into 6 template archetypes",
    meta: "Atlas · Veterinary healthcare · CMS 0→1",
    title: "Six templates, not 130 custom sites",
    result: "+41% organic traffic · +16% booking conversion",
    to: "/atlas",
  },
  {
    thumb: thumbPoppins,
    alt: "Poppins — a $320 Safe to Spend figure stamped “stopped at v1”",
    meta: "Poppins · Consumer fintech · iOS",
    title: "One Safe to Spend figure that shows its arithmetic",
    result: "Whiteboard to hi-fi · stopped at v1 scope, before engineering",
    to: "/poppins",
  },
  {
    thumb: thumbSimfluent,
    alt: "Simfluent — 5 days stalled in HM screening, and the pipeline board flagging the waiting candidate",
    meta: "Simfluent · HR tech · In progress",
    title: "Making waiting impossible to ignore",
    result: "In active build · systems design and AI-interaction patterns",
    to: "/simfluent",
  },
];

const Projects = () => {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      data-testid="projects-section"
      className="scroll-mt-[96px] pt-[64px] lg:pt-[104px]"
    >
      <SectionHead
        index="01"
        label="Work"
        title={<span id="work-heading">Four products, research to release.</span>}
        aside="Each case covers the problem, the design call, what was traded away, and what moved."
      />

      <div className="mt-[36px] grid gap-x-[28px] gap-y-[48px] md:grid-cols-2">
        {CASES.map(({ thumb, alt, meta, title, result, to }) => (
          <article key={to}>
            {/* The whole card is one link, so it is one tab stop; the
                underlined line stays visible as the affordance. */}
            <Link to={to} className="group flex flex-col gap-[14px] focus:outline-none focus-visible:ring-2 focus-visible:ring-v3-redline">
              <div className="overflow-hidden border border-v3-border bg-v3-sunk">
                <img
                  src={thumb}
                  alt={alt}
                  width="1200"
                  height="750"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[1200/750] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                />
              </div>
              <p className="font-mono text-v3-label uppercase text-v3-text-3">{meta}</p>
              <h3 className="font-grotesk text-v3-h3 text-v3-text">{title}</h3>
              <p className="font-grotesk text-v3-body-s text-v3-text-2">{result}</p>
              <span className="font-grotesk text-[15px] font-medium text-v3-text underline decoration-from-font underline-offset-2 group-hover:decoration-v3-redline">
                Read the case study →
              </span>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Projects;
