import { useState } from "react";
import { SectionHead } from "./pmUi";

const Faq = () => {
  const [openIndex, setOpenIndex] = useState(0); // First one open by default for engagement

  // Ordered strongest-first: what I do, then the proof, then the objections,
  // then logistics. Availability sits last on purpose — it only matters to
  // someone the first six answers already convinced.
  const faqData = [
    {
      question: "What kind of designer are you?",
      answer:
        "End-to-end product designer. I run discovery and user research, design the interaction and visual layers, build and maintain the design system, and ship the front-end in React/Tailwind. AI-native design is my focus — agentic and conversational UX that models can actually serve.",
    },
    {
      question: "What's your AI work, specifically?",
      answer:
        "On Carter I designed an agentic AI campaign assistant on the Claude API that drafts a campaign from a brief, with human review of every section and per-network spec checks — the clarification, confirmation, and recovery patterns that decide whether an agent feels trustworthy or just fast. Campaign launch went from 1.5 hours to 30 minutes. On Poppins I designed a conversational finance assistant built on two depths of a single voice, each with separate jobs and an explicit list of what it never says, because the tone that works for \"you hit your savings goal\" is unbearable attached to \"you are overdrawn.\" The part I care most about is the unglamorous part: what the interface does when the model is wrong, uncertain, or slow.",
    },
    {
      question: "What design work have you actually shipped?",
      answer:
        "Carter (B2B ad-tech) — design across 12 DSP integrations as one of two designers, an agentic AI campaign assistant, and a multi-DSP launcher unifying 12 workflows into one form; 4.6/5 usability. Atlas (veterinary care) — a 130-clinic network unified under one relational CMS with 6 WCAG 2.1 AA templates and a 0-to-1 no-code site builder; booking conversion up 16%, organic traffic up 41%. Poppins (consumer iOS) — a conversational finance app taken from concept to hi-fi prototypes, then concluded before build when the business case didn't hold. Research, interaction design, and UI on all three.",
    },
    {
      question: "Why did Poppins get killed?",
      answer:
        "Because we couldn't defend the wedge. We'd bet on proactive delivery — money surfacing in the messaging thread people already read. Under scrutiny that didn't hold: a delivery channel is a feature, not a moat, and cheap for a funded incumbent to copy once it's proven. Everything genuinely differentiated lived in voice, sequencing, and interaction quality — real design value, but a fragile business defence. We concluded it before build, so no engineering was spent. What I'd change is the order: we validated the experience exhaustively and the wedge late. Now I go at the assumption that kills the project first.",
    },
    {
      question: "What level of role are you targeting?",
      answer:
        "Product Designer or Senior Product Designer, on scope rather than title. In two and a half years I've taken a 0-to-1 veterinary-care CMS across a 130-clinic network from nothing to launch, led design across 12 DSP integrations on a live retail-media platform as one of two designers, and built the company-wide design system now used by five products. I've also taken a stalled-draft problem to leadership with interviews, session recordings, and SQL rather than taste, and got it prioritised ahead of the roadmap. Read one case study and judge the decisions — that's a fairer test than the date on my CV.",
    },
    {
      question: "What kind of role are you looking for?",
      answer:
        "Product Designer or Senior Product Designer somewhere design owns the problem from research through shipped UI, and AI is part of the product rather than a bolt-on. Company size matters much less to me than that — I've worked small enough to talk to every user directly, and inside an 80+ person org. Bonus if I sit close to engineering.",
    },
    {
      question: "Remote, hybrid, or on-site?",
      answer:
        "All three are on the table. Based in Noida, India, and open to relocation for the right role. Happy to overlap with US or EU hours — the GoDiverse engagement ran fully remote with a UK team.",
    },
    {
      question: "Do you need visa sponsorship?",
      answer:
        "I'm an Indian citizen based in Noida, so roles in India need no sponsorship. For the US, UK, or EU I would need it — better to raise that in the first conversation than to find it at offer stage.",
    },
    {
      question: "How soon can you join?",
      answer:
        "30 days. I'm on a standard notice period and I'll honour it — a clean handover matters. If the role is right, I can start knowledge-transfer conversations immediately.",
    },
  ];

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="scroll-mt-[96px] pb-[64px] lg:pb-[112px]"
    >
      <SectionHead
        index="06"
        label="FAQ"
        title={<span id="faq-heading">Before you reach out.</span>}
        aside="The questions recruiters and hiring managers usually ask first, answered up front so a first call can go straight to the work."
      />

      {/* Hairline rows under one strong rule, as every list on the page. */}
      <div className="mt-[36px] border-b border-v3-border border-t border-t-v3-border-strong">
        {faqData.map((faq, index) => {
          const isOpen = openIndex === index;
          const panelId = `faq-panel-${index}`;
          const buttonId = `faq-button-${index}`;
          return (
            <div key={index} className={`group ${index === 0 ? "" : "border-t border-v3-border"}`}>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="flex w-full items-baseline gap-[16px] py-[18px] text-left"
                onClick={() => toggleFaq(index)}
              >
                <span className="w-[28px] shrink-0 font-mono text-[12px] text-v3-redline-text">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="min-w-px flex-1 font-grotesk text-[17px] font-medium text-v3-text">
                  {faq.question}
                </span>
                <span
                  aria-hidden="true"
                  className={`shrink-0 font-mono text-[18px] leading-none text-v3-text-3 transition-transform duration-200 ${isOpen ? "rotate-45 text-v3-text" : "group-hover:text-v3-text"}`}
                >
                  +
                </span>
              </button>

              {/* `invisible` when closed, not just opacity-0, so a screen
                  reader doesn't read every answer straight through. */}
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? "grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0"}`}
              >
                <div className="overflow-hidden">
                  <p className="max-w-[760px] pb-[22px] pl-[44px] pr-[40px] font-grotesk text-[16px] leading-[1.55] text-v3-text-2">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Faq;