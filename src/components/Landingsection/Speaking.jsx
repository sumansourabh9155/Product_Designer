import atLectern from "../../assets/events/01-speaking-at-the-podium.jpg";
import colourWorkshop from "../../assets/events/03-colour-psychology-workshop.jpg";
import guestOfHonour from "../../assets/events/06-guest-of-honour.jpg";
import handsOnHelp from "../../assets/events/11-working-the-room.jpg";
import lectureHall from "../../assets/events/07-the-lecture-hall.jpg";
import liveWalkthrough from "../../assets/events/04-teaching-design-on-screen.jpg";
import speakerCertificate from "../../assets/events/05-figma-bootcamp-certificate.jpg";
import { SectionHead } from "./pmUi";

/**
 * 05 — Teaching & building. Figma node 22:1431.
 *
 * Two hairline-ruled columns, then two photo rows. The photos are the files
 * already in src/assets/events — same shots as the Figma placements, at their
 * original resolution rather than re-encoded Figma exports.
 *
 * The design sets exact pixel widths per photo (215 / 381 / 382 / 286 / 540),
 * which are really just aspect ratios on a 1240 row. They're expressed here as
 * flex-grow ratios so the row fills any width and keeps the drawn proportions,
 * instead of locking to 1440 and overflowing everywhere else.
 */
const WORKSHOPS = [
  {
    title: "Psychology of Colours in Graphic Design",
    meta: "SPADE · Lovely Professional University · Sep 2023",
  },
  { title: "Figma Bootcamp", meta: "TechStack · Nov 2022" },
  { title: "Bubble Boot — UI/UX track", meta: "BubbleUp Community · Dec 2022" },
];

const BUILDING = [
  { value: "₹60,000", body: "Profit in month one from a D2C bedsheet brand I founded" },
  {
    value: "1,200+",
    body: "Copies of my Figma Community designs; one landing page replicated 500+ times",
  },
  { value: "1st", body: "Kotlin Hackathon conducted by Google for students" },
];

const ROW_ONE = [
  { src: atLectern, caption: "Presenting at LPU", grow: 215 },
  { src: liveWalkthrough, caption: "Live Figma walkthrough while the lab follows along", grow: 381 },
  { src: handsOnHelp, caption: "Hands-on help during the session", grow: 381 },
  { src: lectureHall, caption: "A full lecture hall", grow: 215 },
];

const ROW_TWO = [
  { src: colourWorkshop, caption: "Psychology of Colours workshop, Sep 2023", grow: 382 },
  { src: guestOfHonour, caption: "Guest of Honour award, TechStack", grow: 286 },
  { src: speakerCertificate, caption: "Speaker certificate, TechStack Figma Bootcamp", grow: 540 },
];

function PhotoRow({ items, ratio }) {
  return (
    <div className="flex flex-col gap-[16px] sm:flex-row">
      {items.map(({ src, caption, grow }) => (
        <figure
          key={caption}
          className="flex min-w-px flex-col gap-[8px]"
          style={{ flex: `${grow} 1 0%` }}
        >
          <img
            src={src}
            alt={caption}
            loading="lazy"
            decoding="async"
            className="w-full object-cover"
            style={{ aspectRatio: ratio }}
          />
          <figcaption className="font-mono text-[12px] leading-[1.45] text-v3-text-2">
            {caption}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

const Speaking = () => {
  return (
    <section
      id="speaking"
      aria-labelledby="speaking-heading"
      className="scroll-mt-[96px] py-[64px] lg:py-[112px]"
    >
      <SectionHead
        index="05"
        label="Teaching &amp; building"
        title={<span id="speaking-heading">I teach this, and I&rsquo;ve run a business.</span>}
        aside="Teaching a room of 200 to use Figma is the fastest way to find out whether you really understand it."
      />

      <div className="mt-[36px] flex flex-col gap-[40px] lg:flex-row lg:gap-[56px]">
        <div className="min-w-px flex-1 border-t border-v3-border-strong pt-[14px]">
          <p className="font-mono text-v3-label uppercase text-v3-text-3">
            Workshops · 150–200 attendees each
          </p>
          {WORKSHOPS.map(({ title, meta }) => (
            <div key={title} className="flex flex-col gap-[4px] border-b border-v3-border py-[14px]">
              <p className="font-grotesk text-[17px] font-semibold text-v3-text">{title}</p>
              <p className="font-mono text-[12px] leading-[1.5] text-v3-text-2">{meta}</p>
            </div>
          ))}
        </div>

        <div className="min-w-px flex-1 border-t border-v3-border-strong pt-[14px]">
          <p className="font-mono text-v3-label uppercase text-v3-text-3">Building</p>
          {BUILDING.map(({ value, body }) => (
            <div key={value} className="flex items-baseline gap-[20px] border-b border-v3-border py-[14px]">
              <p className="w-[110px] shrink-0 font-grotesk text-[24px] font-medium text-v3-text tabular sm:w-[130px]">
                {value}
              </p>
              <p className="min-w-px flex-1 font-grotesk text-v3-body-s text-v3-text-2">{body}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-[36px] flex flex-col gap-[20px]">
        <PhotoRow items={ROW_ONE} ratio="215 / 286" />
        <PhotoRow items={ROW_TWO} ratio="382 / 382" />
      </div>
    </section>
  );
};

export default Speaking;
