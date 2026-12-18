import portrait from "../../assets/Img/suman-hero.jpg";
import { RESUME_PDF } from "../Navbar";
import { Button, Eyebrow } from "./pmUi";

/**
 * Home hero — the v3 hero, with the designer pitch.
 *
 * The portrait is drawn as a Figma selection box: a 1px redline rule around
 * the image, four 7×7 handles on its corners, two redline tags. The handles
 * are real elements rather than a baked-in image, so they stay crisp at any
 * zoom.
 */

// Same GA event the /resume page fires, so a download is counted once however
// the visitor got to it.
const trackResumeDownload = () => {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", "resume_download", {
      file_name: "Suman_Sourabh_Product_Designer_Resume.pdf",
    });
  }
};

const CREDENTIALS = [
  { label: "Now", value: "Product Designer, Shyftlabs" },
  { label: "Before", value: "Raikar · GoDiverse · Kraftbase" },
  { label: "Founder", value: "D2C brand, profitable month 1" },
  { label: "B.Tech", value: "CSE, Machine Learning" },
];

// Every figure here is on the résumé verbatim. Nothing on this site should
// state a number that has to be reconciled with that PDF in an interview.
const PROOF = [
  {
    value: "3×",
    name: "Faster campaign launch",
    note: "AI drafts the campaign; a human approves every section.",
  },
  {
    value: "+30%",
    name: "Shipping velocity",
    note: "A component library engineers build from, not screen fixes.",
  },
  {
    value: "+16%",
    name: "Booking conversion",
    note: "Six templates across a 130-clinic network, not 130 sites.",
  },
  {
    value: "+41%",
    name: "Organic traffic",
    note: "A relational content model behind every clinic page.",
  },
];

/* Offsets are -4px so a 7px square straddles the 1px rule, which is how Figma
   draws a selection handle. */
function Handles() {
  const handle = "absolute size-[7px] border border-v3-redline bg-v3-paper";
  return (
    <>
      <span aria-hidden="true" className={`${handle} -left-[4px] -top-[4px]`} />
      <span aria-hidden="true" className={`${handle} -right-[4px] -top-[4px]`} />
      <span aria-hidden="true" className={`${handle} -bottom-[4px] -left-[4px]`} />
      <span aria-hidden="true" className={`${handle} -bottom-[4px] -right-[4px]`} />
    </>
  );
}

const HeroSection = () => {
  return (
    <section
      aria-label="Introduction"
      data-testid="hero-section"
      className="flex flex-col gap-[40px] pt-[48px] lg:gap-[56px] lg:pt-[72px]"
    >
      <div className="flex flex-col items-start justify-between gap-[48px] lg:flex-row lg:items-center lg:gap-[40px]">

        <div className="flex w-full flex-col items-start gap-[24px] lg:w-[820px]">
          <Eyebrow>Open to Product Designer roles — AI products · design systems</Eyebrow>

          <h1 className="max-w-[800px] font-grotesk text-[40px] font-medium leading-[1.02] tracking-[-1.4px] text-v3-text sm:text-[56px] sm:tracking-[-1.96px] lg:text-v3-display">
            I design <span className="whitespace-nowrap">0-to-1</span> AI products &mdash; and
            ship them end to end myself.
          </h1>

          <p className="max-w-[680px] font-grotesk text-[17px] leading-[1.5] text-v3-text-2 lg:text-v3-body-l">
            A Product Designer with a CS/ML background. I take AI products from user
            research through to a launched, polished interface: interaction design,
            design systems, and the React build itself.
          </p>

          <div className="flex flex-wrap items-start gap-[12px]">
            <Button href="#work">See the work ↓</Button>
            <Button
              variant="secondary"
              href={RESUME_PDF}
              download
              onClick={trackResumeDownload}
            >
              Résumé (PDF)
            </Button>
          </div>

          {/* Mono credential strip: label a tone lighter, value in Regular, so
              each pair reads as one line not two columns. */}
          <dl className="flex w-full flex-wrap gap-x-[22px] gap-y-[6px] font-mono text-[12.5px] text-v3-text-2">
            {CREDENTIALS.map(({ label, value }) => (
              <div key={label} className="flex gap-[8px] whitespace-nowrap">
                <dt className="font-medium text-v3-text-3">{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto w-[280px] shrink-0 pb-[20px] pt-[28px] sm:w-[340px] lg:mx-0">
          <div className="relative border border-v3-redline">
            <img
              src={portrait}
              width="1275"
              height="1400"
              alt="Suman Sourabh, Product Designer"
              className="block aspect-[340/373] w-full object-cover"
            />
            <Handles />

            <span className="absolute -top-[28px] left-0 bg-v3-redline px-[7px] py-[3px] font-mono text-[11px] text-v3-paper">
              suman.sourabh
            </span>
            <span className="absolute -bottom-[20px] left-[110px] whitespace-nowrap bg-v3-redline px-[7px] py-[3px] font-mono text-[11px] text-v3-paper">
              Research → Shipped UI
            </span>
          </div>
        </div>
      </div>

      {/* Proof strip. Strong ink rules top and bottom; hairlines between. */}
      <div className="grid grid-cols-1 border-y border-v3-border-strong sm:grid-cols-2 lg:grid-cols-4">
        {PROOF.map(({ value, name, note }, i) => (
          <div
            key={name}
            className={`flex min-w-px flex-col gap-[6px] py-[24px] pr-[24px] ${
              i === 0 ? "" : "border-t border-v3-border sm:border-t-0"
            } ${i % 2 === 1 ? "sm:border-l sm:pl-[24px]" : ""} ${
              i === 2 ? "sm:border-t lg:border-t-0 lg:border-l lg:pl-[24px]" : ""
            } ${i === 3 ? "sm:border-t lg:border-t-0" : ""}`}
          >
            <p className="font-grotesk text-v3-metric text-v3-text tabular">{value}</p>
            <p className="font-grotesk text-v3-h4 text-v3-text">{name}</p>
            <p className="font-grotesk text-v3-body-s text-v3-text-2">{note}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HeroSection;
