import samira from "../assets/Img/sam.png";
import { Button } from "./Landingsection/pmUi";

/**
 * Contact + footer — the v3 closing band.
 *
 * An off-white band: the ask on the left at H1 size, the testimonial on the
 * right behind a 2px redline rule, and one mono line of colophon under a
 * hairline.
 */
export const EMAIL = "sumansourabh9155@gmail.com";
export const LINKEDIN = "https://www.linkedin.com/in/sumansourabh9155/";

/**
 * The mono colophon strip alone. The Contact page is itself the ask, so it
 * ends on this strip rather than the full band. Exported so the two can never
 * drift. `id="colophon"` is the target of the hero's design-to-code claim.
 */
export const Colophon = ({ className = "" }) => {
  const year = new Date().getFullYear();
  return (
    <div
      id="colophon"
      className={`flex flex-col gap-[8px] font-mono text-[12px] leading-[1.5] text-v3-text-2 sm:flex-row sm:justify-between ${className}`}
    >
      <p>© {year} Suman Sourabh · Noida, India · Remote or relocation · 30-day notice</p>
      <p>Designed in Figma · built by me in React &amp; Tailwind</p>
    </div>
  );
};

const Footer = () => {
  return (
    <footer className="bg-v3-sunk pb-[32px] pt-[64px] font-grotesk lg:pt-[88px]">
      <div className="mx-auto w-full max-w-[1240px] px-[20px] md:px-[32px] lg:px-0">
        <div className="flex flex-col items-start justify-between gap-[40px] lg:flex-row lg:items-end lg:gap-[56px]">

          <div className="flex flex-col items-start gap-[20px]">
            <h2 className="max-w-[640px] font-grotesk text-[34px] font-medium leading-[1.04] tracking-[-1.02px] text-v3-text sm:text-v3-h1">
              Hiring a product designer for AI? Let&rsquo;s talk.
            </h2>

            {/* The address is the affordance — a mail link someone can read,
                copy and trust, rather than a button that hides it. */}
            <a
              href={`mailto:${EMAIL}`}
              className="break-all font-grotesk text-[18px] font-semibold text-v3-text underline decoration-from-font underline-offset-2 hover:decoration-v3-redline sm:text-[22px]"
            >
              {EMAIL}
            </a>

            <div className="flex flex-wrap items-start gap-[12px]">
              <Button href={`mailto:${EMAIL}`}>Email me</Button>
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

          <figure className="flex items-start gap-[18px] border-l-2 border-v3-redline pl-[22px]">
            <img
              src={samira}
              alt="Samira Pujari"
              width="64"
              height="64"
              loading="lazy"
              decoding="async"
              className="size-[64px] shrink-0 object-cover"
            />
            <div className="flex max-w-[400px] flex-col gap-[10px]">
              <blockquote className="font-grotesk text-v3-h4 font-medium leading-[1.35] text-v3-text">
                &ldquo;He is the person who, if he commits, delivers with utmost excellence.&rdquo;
              </blockquote>
              <p className="font-grotesk text-v3-body-s text-v3-text-2">
                &ldquo;Suman worked on our dream project as a Lead. His gift to perfect the
                designs was seen from the very beginning &mdash; from understanding the
                founder&rsquo;s vision to executing the minutest details.&rdquo;
              </p>
              <figcaption className="font-mono text-[12px] leading-[1.5] text-v3-text-2">
                Samira Pujari &mdash; Founder, RaikarsGoodVibes
              </figcaption>
            </div>
          </figure>
        </div>

        <Colophon className="mt-[40px] border-t border-v3-border pt-[20px] lg:mt-[56px]" />
      </div>
    </footer>
  );
};

export default Footer;
