import { Link } from "react-router-dom";

import Footer from "../components/Footer";
import Navbar, { RESUME_PDF } from "../components/Navbar";
import SeoHead from "../components/SeoHead";
import { Button, Container, SectionHead } from "../components/Landingsection/pmUi";
import portrait from "../assets/Img/suman.jpg";

/**
 * About / résumé — the v3 About layout, carrying the designer résumé.
 *
 * Story and at-a-glance panel, the proof strip, the path so far, then
 * numbered bands: what I'm looking for, experience, toolkit, beyond the day
 * job. Every figure is on the PDF verbatim and links to the case study it
 * came from.
 */
const LINKEDIN = "https://www.linkedin.com/in/sumansourabh9155/";

const FACTS = [
  { k: "Experience", v: "2.5 years · ad-tech, veterinary healthcare, recruiting, fintech" },
  { k: "Education", v: "B.Tech CSE, Machine Learning · LPU, 2020–2024" },
  { k: "Looking for", v: "Product Designer · Senior Product Designer" },
  { k: "Work style", v: "Remote, hybrid or relocation · US/EU overlap fine" },
  { k: "Notice", v: "30 days" },
  { k: "Visa", v: "None needed in India; sponsorship for US, UK, EU" },
];

const PROOF = [
  { value: "4.6/5", label: "Usability score", where: "Carter", to: "/carter" },
  { value: "3×", label: "Faster campaign launch", where: "Carter", to: "/carter" },
  { value: "+16%", label: "Booking conversion", where: "Atlas", to: "/atlas" },
  { value: "+30%", label: "Shipping velocity", where: "Design system", to: "/carter" },
];

const PATH = [
  { year: "2022", name: "Teaching", body: "Figma Bootcamp and Bubble Boot workshops" },
  { year: "2023", name: "First teams", body: "Kraftbase design intern; led a 5-person team at Raikar" },
  { year: "2024", name: "Shyftlabs", body: "Product Designer: Atlas, then Carter, then both" },
  { year: "2025", name: "Consulting", body: "GoDiverse, a UK supplier-diversity platform" },
  { year: "Now", name: "Next", body: "Product design for AI products, close to engineering", now: true },
];

const FIT = [
  {
    k: "The role",
    v: "Product Designer or Senior Product Designer. I’d judge it on scope, not title.",
  },
  {
    k: "The team",
    v: "Design owns the problem from research through shipped UI, and sits close to engineering.",
  },
  {
    k: "The product",
    v: "AI is part of the product rather than a bolt-on — agentic and conversational work especially.",
  },
];

const ROLES = [
  {
    company: "Shyftlabs",
    when: "Jan 2024 – Present · Noida",
    title: "Product Designer · retail media and platforms portfolio",
    points: [
      "Design system: architected the company-wide component library — tokens, variables, states and documentation — adopted across Carter, Atlas, Simfluent, Tonal and SkipTheGroomer; +30% shipping velocity and less design-code drift.",
      "Carter: led design across 12 DSP integrations as 1 of 2 designers in an 80+ person org; 4.6/5 in usability testing.",
      "Carter: designed an agentic AI campaign assistant on the Claude API that drafts from a brief, with human review of every section and per-network spec checks; launch 1.5 h → 30 min.",
      "Carter: found why campaigns stalled in draft through interviews, session recordings and SQL funnels; rebuilt the form as a short guided flow, cutting draft abandonment 8%.",
      "Atlas: solo-designed 6 WCAG 2.1 AA templates for a 130-clinic network, a relational CMS and a 0-to-1 no-code site builder; +16% booking conversion, +41% organic traffic.",
    ],
  },
  {
    company: "GoDiverse",
    when: "Oct – Nov 2025 · UK, remote",
    title: "UI/UX Consultant",
    points: [
      "Designed the supplier onboarding flow for a UK supplier-diversity SaaS platform, and a one-page sales brochure used to pitch corporate brands.",
    ],
  },
  {
    company: "Raikar",
    when: "Aug 2023 – Feb 2024 · E-commerce",
    title: "Product Consultant",
    points: [
      "Owned brand identity, UX/UI and development (React, PHP, Oracle SQL) for an e-commerce launch, leading a 5-person team from concept to live storefront.",
    ],
  },
  {
    company: "Kraftbase",
    when: "Jun – Aug 2023 · Remote",
    title: "UI/UX Design Intern",
    points: [
      "Shipped 20+ designs across client brands: mobile-app wireframes and mockups, marketing websites, and design-to-development handoffs.",
    ],
  },
];

const SKILLS = [
  {
    k: "Product design",
    v: "End-to-end design · interaction design · information architecture · user research · usability testing · prototyping · WCAG 2.1 AA",
  },
  {
    k: "Design systems",
    v: "Component library architecture · design tokens · Figma variables · documentation & governance · design-to-code parity",
  },
  {
    k: "AI-native",
    v: "Agentic & conversational UX · human-AI patterns: clarification, confirmation, recovery, approval gates · prompt design",
  },
  {
    k: "Engineering",
    v: "React · Tailwind · HTML/CSS · Python & SQL for research analytics · REST API literacy",
  },
];

const TOOLS = ["Figma", "Sketch", "Miro", "Jira", "Linear", "Claude Code", "Cursor", "Lovable"];

const ACHIEVEMENTS = [
  { value: "1,200+", body: "Copies of my Figma Community designs; one landing page replicated 500+ times" },
  { value: "3", body: "Public design seminars at LPU, 150–200 attendees each, with hands-on Figma practice" },
  { value: "1st", body: "Kotlin Hackathon conducted by Google for students" },
  { value: "₹60,000", body: "Profit in month one from a D2C bedsheet brand I founded" },
];

// The résumé download is the highest-intent action on the site. Guarded so it
// is a no-op in dev, where GA never loads.
const trackDownload = () => {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", "resume_download", {
      file_name: "Suman_Sourabh_Product_Designer_Resume.pdf",
    });
  }
};

const Resume = () => {
  return (
    <div className="min-h-screen bg-v3-paper font-grotesk text-v3-text">
      <SeoHead
        title="Resume: Suman Sourabh — Product Designer | B2B SaaS & AI Products"
        description="Product Designer with 2.5+ years of end-to-end design, from 0-to-1 builds to scaling live platforms, across B2B SaaS, agentic AI, and conversational products in AdTech, veterinary healthcare, and CMS."
        keywords="resume, product designer, interaction designer, ui/ux designer, shyftlabs, 0-to-1 products, design systems, AI-native design, agentic UX, React, experience"
        canonicalUrl="/resume"
      />
      <Navbar />

      <main id="main">
        <Container className="pt-[48px] lg:pt-[72px]">
          <div className="flex flex-col items-start justify-between gap-[36px] lg:flex-row lg:gap-[40px]">
            {/* Story */}
            <div className="flex max-w-[740px] flex-col items-start gap-[22px]">
              <p className="font-mono text-v3-label uppercase text-v3-redline-text">About</p>
              <h1 className="max-w-[720px] font-grotesk text-[36px] font-medium leading-[1.04] tracking-[-1.08px] text-v3-text sm:text-v3-h1">
                An engineer who designs, and ships what he designs.
              </h1>
              <p className="max-w-[700px] font-grotesk text-v3-body-l text-v3-text-2">
                I trained as a computer science engineer with a machine-learning
                specialisation, and moved into design because I kept watching teams build
                the wrong thing well: nobody had checked the problem first.
              </p>
              <p className="max-w-[700px] font-grotesk text-v3-body-l text-v3-text-2">
                At Shyftlabs I own end-to-end design for the retail-media and platforms
                portfolio — research, flows, systems and launch — embedded with
                engineering through implementation.
              </p>
              <p className="max-w-[700px] font-grotesk text-v3-body-l text-v3-text">
                2.5+ years across B2B SaaS, agentic AI and conversational products. Rare
                edge: I ship what I design.
              </p>
              <div className="flex flex-wrap items-start gap-[12px]">
                <Button href={RESUME_PDF} download onClick={trackDownload}>
                  Résumé (PDF)
                </Button>
                <Button
                  variant="secondary"
                  href={LINKEDIN}
                  target="_blank"
                  rel="me noopener noreferrer"
                >
                  LinkedIn ↗
                </Button>
              </div>
            </div>

            {/* At a glance */}
            <aside className="flex w-full flex-col gap-[18px] rounded-[4px] bg-v3-sunk p-[22px] sm:p-[28px] lg:w-[400px] lg:shrink-0">
              <div className="flex items-end gap-[16px]">
                <img
                  src={portrait}
                  alt="Suman Sourabh"
                  width="96"
                  height="128"
                  loading="eager"
                  decoding="async"
                  className="h-[128px] w-[96px] shrink-0 object-cover"
                />
                <div className="flex flex-col gap-[4px]">
                  <p className="font-grotesk text-[20px] font-semibold text-v3-text">
                    Suman Sourabh
                  </p>
                  <p className="font-mono text-[12px] leading-[1.5] text-v3-text-2">
                    Product Designer · Noida, India
                  </p>
                </div>
              </div>

              <dl className="border-t border-v3-border-strong">
                {FACTS.map(({ k, v }) => (
                  <div
                    key={k}
                    className="flex flex-col gap-[2px] border-b border-v3-border py-[11px] sm:flex-row sm:gap-[16px]"
                  >
                    <dt className="font-mono text-v3-label uppercase text-v3-text-3 sm:w-[100px] sm:shrink-0">
                      {k}
                    </dt>
                    <dd className="min-w-px flex-1 font-grotesk text-v3-body-s text-v3-text">
                      {v}
                    </dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>

          {/* Proof strip — each figure links to the case study it came from. */}
          <div className="mt-[48px] grid grid-cols-2 border-y border-v3-border-strong lg:mt-[56px] lg:grid-cols-4">
            {PROOF.map(({ value, label, where, to }, i) => (
              <Link
                key={label}
                to={to}
                className={`group flex min-w-px flex-col gap-[6px] py-[22px] pr-[20px] ${
                  i % 2 === 1 ? "border-l border-v3-border pl-[20px]" : ""
                } ${i >= 2 ? "border-t border-v3-border lg:border-t-0" : ""} ${
                  i === 2 ? "lg:border-l lg:pl-[20px]" : ""
                }`}
              >
                <p className="font-grotesk text-v3-metric text-v3-text tabular">{value}</p>
                <p className="font-grotesk text-v3-body-s text-v3-text-2">{label}</p>
                <p className="font-mono text-[12px] text-v3-text-3 underline decoration-transparent underline-offset-2 transition-colors group-hover:text-v3-text group-hover:decoration-v3-redline">
                  {where} →
                </p>
              </Link>
            ))}
          </div>

          {/* The path so far */}
          <div className="mt-[48px] flex flex-col gap-[16px] lg:mt-[56px]">
            <p className="font-mono text-v3-label uppercase text-v3-text-3">The path so far</p>
            <ol className="grid grid-cols-2 gap-x-[16px] border-t border-v3-border-strong sm:grid-cols-3 lg:grid-cols-5">
              {PATH.map(({ year, name, body, now }) => (
                <li key={year} className="flex flex-col gap-[6px] pb-[18px] pr-[16px] pt-[16px]">
                  <span
                    aria-hidden="true"
                    className={`size-[9px] ${now ? "bg-v3-redline" : "bg-v3-border-strong"}`}
                  />
                  <p
                    className={`font-mono text-[13px] ${
                      now ? "font-medium text-v3-redline-text" : "text-v3-text-2"
                    }`}
                  >
                    {year}
                  </p>
                  <p className="font-grotesk text-v3-h4 text-v3-text">{name}</p>
                  <p className="font-grotesk text-v3-body-s text-v3-text-2">{body}</p>
                </li>
              ))}
            </ol>
          </div>
        </Container>

        {/* 01 — What I'm looking for */}
        <Container className="pt-[64px] lg:pt-[104px]">
          <SectionHead
            index="01"
            label="What I’m looking for"
            title={
              <span id="looking-for-heading">
                A design role where the hard part is the problem, not the pixels.
              </span>
            }
            className="max-w-[820px]"
          />
          <div className="mt-[36px] flex flex-col border-t border-v3-border-strong sm:flex-row">
            {FIT.map(({ k, v }, i) => (
              <div
                key={k}
                className={`flex min-w-px flex-1 flex-col gap-[8px] pb-[24px] pt-[20px] ${
                  i === 0
                    ? "sm:pr-[24px]"
                    : "border-t border-v3-border sm:border-l sm:border-t-0 sm:px-[24px]"
                }`}
              >
                <h3 className="font-grotesk text-v3-h3 text-v3-text">{k}</h3>
                <p className="font-grotesk text-[16px] leading-[1.55] text-v3-text-2">{v}</p>
              </div>
            ))}
          </div>
        </Container>

        {/* 02 — Experience */}
        <Container className="pt-[64px] lg:pt-[104px]">
          <SectionHead
            index="02"
            label="Experience"
            title={<span id="experience-heading">Where the work shipped.</span>}
            aside="Full detail is in the résumé. Each line here is an outcome, not a duty."
          />
          <div className="mt-[36px] border-t border-v3-border-strong">
            {ROLES.map(({ company, when, title, points }) => (
              <article
                key={company}
                className="flex flex-col gap-[10px] border-b border-v3-border py-[24px] sm:flex-row sm:gap-[40px]"
              >
                <div className="flex flex-col gap-[6px] sm:w-[220px] sm:shrink-0 lg:w-[300px]">
                  <h3 className="font-grotesk text-v3-h4 text-v3-text">{company}</h3>
                  <p className="font-mono text-[12px] leading-[1.5] text-v3-text-2">{when}</p>
                </div>
                <div className="flex min-w-px flex-1 flex-col gap-[8px]">
                  <p className="font-grotesk text-v3-h4 text-v3-text">{title}</p>
                  <ul className="flex flex-col gap-[8px]">
                    {points.map((p) => (
                      <li
                        key={p}
                        className="flex gap-[10px] font-grotesk text-v3-body-s text-v3-text-2"
                      >
                        <span aria-hidden="true" className="shrink-0 text-v3-text-3">
                          —
                        </span>
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </Container>

        {/* 03 — Toolkit */}
        <Container className="pt-[64px] lg:pt-[104px]">
          <SectionHead
            index="03"
            label="Toolkit"
            title={
              <span id="toolkit-heading">Design judgement, with the skills to build it myself.</span>
            }
          />
          <div className="mt-[36px] flex flex-col border-t border-v3-border-strong lg:flex-row">
            {SKILLS.map(({ k, v }, i) => (
              <div
                key={k}
                className={`flex min-w-px flex-1 flex-col gap-[8px] pb-[20px] pt-[20px] ${
                  i === 0
                    ? "lg:pr-[20px]"
                    : "border-t border-v3-border lg:border-l lg:border-t-0 lg:px-[20px]"
                }`}
              >
                <p className="font-mono text-v3-label uppercase text-v3-redline-text">{k}</p>
                <p className="font-grotesk text-v3-body-s text-v3-text">{v}</p>
              </div>
            ))}
          </div>

          <div className="mt-[28px] flex flex-wrap items-center gap-[8px]">
            <p className="font-mono text-v3-label uppercase text-v3-text-2">Tools</p>
            {TOOLS.map((t) => (
              <span
                key={t}
                className="border border-v3-border px-[9px] py-[5px] font-mono text-[12.5px] text-v3-text-2"
              >
                {t}
              </span>
            ))}
          </div>
        </Container>

        {/* 04 — Beyond the day job */}
        <Container className="py-[64px] lg:py-[104px]">
          <SectionHead
            index="04"
            label="Beyond the day job"
            title={<span id="beyond-heading">Teaching, community, and one small business.</span>}
          />
          <div className="mt-[36px] border-t border-v3-border-strong">
            {ACHIEVEMENTS.map(({ value, body }) => (
              <div key={value} className="flex items-baseline gap-[20px] border-b border-v3-border py-[14px]">
                <p className="w-[110px] shrink-0 font-grotesk text-[24px] font-medium text-v3-text tabular sm:w-[130px]">
                  {value}
                </p>
                <p className="min-w-px flex-1 font-grotesk text-v3-body-s text-v3-text-2">{body}</p>
              </div>
            ))}
          </div>
        </Container>
      </main>

      <Footer />
    </div>
  );
};

export default Resume;
