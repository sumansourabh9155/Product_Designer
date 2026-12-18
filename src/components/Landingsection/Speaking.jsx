import atLectern from "../../assets/events/01-speaking-at-the-podium.jpg";
import colourWorkshop from "../../assets/events/03-colour-psychology-workshop.jpg";
import guestOfHonour from "../../assets/events/06-guest-of-honour.jpg";
import handsOnHelp from "../../assets/events/11-working-the-room.jpg";
import lectureHall from "../../assets/events/07-the-lecture-hall.jpg";
import liveWalkthrough from "../../assets/events/04-teaching-design-on-screen.jpg";
import speakerCertificate from "../../assets/events/05-figma-bootcamp-certificate.jpg";
import bubbleLineup from "../../assets/events/08-bubble-boot-lineup.jpg";
import { SectionHead } from "./pmUi";

/**
 * 05 — Teaching & building. Figma node 22:1431.
 *
 * Two hairline-ruled columns, then a uniform contact sheet: 8 tiles, 4 across,
 * all 4:3. Photos fill their tile (object-cover); posters and certificates sit
 * whole on a sunk ground (object-contain) so their text stays readable.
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

const GALLERY = [
  { src: atLectern, fit: "cover", caption: "Presenting at LPU" },
  { src: colourWorkshop, fit: "contain", caption: "Psychology of Colours, Sep 2023" },
  { src: liveWalkthrough, fit: "cover", caption: "Live Figma walkthrough" },
  { src: guestOfHonour, fit: "contain", caption: "Guest of Honour, TechStack" },
  { src: handsOnHelp, fit: "cover", caption: "Hands-on help in the lab" },
  { src: bubbleLineup, fit: "contain", caption: "Bubble Boot, UI/UX track" },
  { src: lectureHall, fit: "cover", caption: "A full lecture hall" },
  { src: speakerCertificate, fit: "contain", caption: "Speaker certificate, Figma Bootcamp" },
];

function Gallery() {
  return (
    <div className="grid grid-cols-2 gap-x-[12px] gap-y-[20px] md:grid-cols-4 md:gap-x-[16px]">
      {GALLERY.map(({ src, fit, caption }) => (
        <figure key={caption} className="flex min-w-px flex-col gap-[8px]">
          <div className="aspect-[4/3] overflow-hidden rounded-[4px] border border-v3-border bg-v3-sunk">
            <img
              src={src}
              alt={caption}
              loading="lazy"
              decoding="async"
              className={`h-full w-full ${fit === "contain" ? "object-contain p-[10px]" : "object-cover"}`}
            />
          </div>
          <figcaption className="font-mono text-[12px] leading-[1.45] text-v3-text-2">{caption}</figcaption>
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

      <div className="mt-[36px]">
        <Gallery />
      </div>
    </section>
  );
};

export default Speaking;
