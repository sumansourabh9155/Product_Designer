import atlasTemplates from "../../assets/atlas/Templatemanager.png";
import carterFlow from "../../assets/pm-v3/craft-carter-flow.png";
import carterSystem from "../../assets/pm-v3/craft-carter-system.png";
import keploy from "../../assets/Project/kploy.webp";
import payment from "../../assets/Project/payment.webp";
import shopping from "../../assets/Project/shopping.webp";
import { SectionHead } from "./pmUi";

/**
 * 03 — Craft. The v3 plates: two wide, then a four-up row, then the chips.
 *
 * The two Carter plates are collages exported from the product site's Figma
 * file; the other four are the files already in the repo.
 */
const ROW_ONE = [
  { src: carterSystem, caption: "Carter — the design system and the dashboard built on it" },
  { src: carterFlow, caption: "Carter — guided flow components and the optimisation view" },
];

const ROW_TWO = [
  { src: atlasTemplates, caption: "Atlas — template manager" },
  { src: shopping, caption: "Shopping app — marketing site" },
  { src: keploy, caption: "Keploy — dev-tool landing page" },
  { src: payment, caption: "Payment flow — mobile UI" },
];

const CHIPS = ["Figma", "Design tokens", "Storybook", "React", "Tailwind", "Claude API", "Python"];

function Plate({ src, caption, ratio }) {
  return (
    <figure className="flex min-w-px flex-1 flex-col gap-[8px]">
      <img
        src={src}
        alt={caption}
        loading="lazy"
        decoding="async"
        className="w-full border border-v3-border object-cover"
        style={{ aspectRatio: ratio }}
      />
      {/* Allowed to wrap below 1440 rather than be clipped. */}
      <figcaption className="font-mono text-[12px] leading-[1.5] text-v3-text-2">
        {caption}
      </figcaption>
    </figure>
  );
}

const DesignShowcase = () => {
  return (
    <section
      id="craft"
      aria-labelledby="craft-heading"
      data-testid="design-showcase-section"
      className="scroll-mt-[96px] py-[64px] lg:py-[112px]"
    >
      {/* The old anchor, kept so existing links to /#design-gallery land. */}
      <span id="design-gallery" aria-hidden="true" />

      <SectionHead
        index="03"
        label="Craft"
        title={<span id="craft-heading">The interface, up close.</span>}
        aside="Systems first, screens second: every plate here is built from components engineers ship from."
      />

      <div className="mt-[28px] flex flex-col gap-[16px] sm:flex-row">
        {ROW_ONE.map((p) => (
          <Plate key={p.caption} {...p} ratio="612 / 256" />
        ))}
      </div>

      <div className="mt-[28px] grid grid-cols-1 gap-[16px] sm:grid-cols-2 lg:grid-cols-4">
        {ROW_TWO.map((p) => (
          <Plate key={p.caption} {...p} ratio="295 / 199" />
        ))}
      </div>

      <div className="mt-[28px] flex flex-wrap items-center gap-[8px]">
        <p className="font-mono text-v3-label uppercase text-v3-text-2 whitespace-nowrap">
          Toolkit
        </p>
        {CHIPS.map((c) => (
          <span
            key={c}
            className="border border-v3-border px-[9px] py-[5px] font-mono text-[12.5px] text-v3-text-2 whitespace-nowrap"
          >
            {c}
          </span>
        ))}
      </div>
    </section>
  );
};

export default DesignShowcase;
