import { Link } from "react-router-dom";

import thumbAtlas from "../../../assets/pm-v3/thumb-atlas.png";
import thumbCarter from "../../../assets/pm-v3/thumb-carter.png";
import thumbPoppins from "../../../assets/pm-v3/thumb-poppins.png";
import thumbSimfluent from "../../../assets/pm-v3/thumb-simfluent.png";
import thumbGodiverse from "../../../assets/Godiverse/Banner.png";

const THUMBS = {
  "/carter": thumbCarter,
  "/atlas": thumbAtlas,
  "/poppins": thumbPoppins,
  "/simfluent": thumbSimfluent,
  "/GoDiverse": thumbGodiverse,
};

/**
 * The shared vocabulary for every case study, in the v3 language of the
 * product site: Schibsted Grotesk for everything structural, IBM Plex Mono for
 * tracked-out labels, strong ink rules over hairlines, and a single redline
 * accent. Same component API as before, so all five studies inherit it.
 *
 * Sized in px where it matters: this project sets `font-size: 14px` on the
 * root, so Tailwind's rem scale is 0.875× of the design.
 */

/* ── Eyebrow ─────────────────────────────────────────────────────────────
   Still exported as `Badge` so the call sites don't all have to move. Was a
   lime chip in monospace wrapped in [ brackets ]; six of those per page is a
   terminal UI, not a portfolio. */
export const Badge = ({ children }) => (
  <p className="mb-[18px] font-mono text-v3-label uppercase text-v3-redline-text">
    {children}
  </p>
);

/* A marker inside a chapter — quieter again, so a decision doesn't read as a
   chapter of its own. */
export const SubLabel = ({ children }) => (
  <p className="mb-[14px] font-mono text-v3-label uppercase text-v3-text-3">
    {children}
  </p>
);

/* ── Section head ────────────────────────────────────────────────────────
   Eyebrow + h2 + intro: the trio that opens nearly every section. The one
   place on these pages the serif is set large enough to earn its keep. */
export const SectionHead = ({ label, title, children, className = "" }) => (
  <div className={`max-w-3xl ${className}`}>
    {label && <Badge>{label}</Badge>}
    <h2 className="font-grotesk text-[32px] font-medium leading-[1.08] tracking-[-0.8px] text-v3-text sm:text-v3-h2 [text-wrap:balance]">
      {title}
    </h2>
    {children && <div className="mt-6">{children}</div>}
  </div>
);

/* ── Figures ─────────────────────────────────────────────────────────────
   `rounded-sm`, not `rounded-2xl`: these are screenshots of rectangular
   software, and a 16px radius clips the corners of the UI being shown. */
export const Figure = ({ src, alt, caption, className = "" }) => (
  <figure className={`my-12 ${className}`}>
    <img
      loading="lazy"
      decoding="async"
      src={src}
      alt={alt}
      className="w-full rounded-[4px] border border-v3-border bg-v3-sunk"
    />
    {caption && (
      <figcaption className="mt-[10px] max-w-[840px] font-mono text-[12px] leading-[1.5] text-v3-text-2">
        {caption}
      </figcaption>
    )}
  </figure>
);

/* ── Cards ───────────────────────────────────────────────────────────────
   Hairline above, not a box around. The icon survives as a small neutral
   glyph — it still helps the eye find the start of each block, which is what
   it was for, but six icon colours on one page was colour-coding nothing. */
export const IconCard = ({ icon, title, children }) => (
  <div className="border-t border-v3-border-strong pt-[16px]">
    {icon && <div className="mb-[10px] text-v3-redline-text">{icon}</div>}
    <h4 className="mb-[6px] font-grotesk text-v3-h4 text-v3-text">
      {title}
    </h4>
    <p className="font-grotesk text-v3-body-s text-v3-text-2">{children}</p>
  </div>
);

/* A number that matters. Sans and tabular, not serif: these are figures to be
   read and compared, and the lining numerals in a display serif are harder
   work at a glance than Inter's.

   Set at display size. Everything on these pages lives between 11px and 28px,
   so at 2rem an outcome was the same weight as a card title and the eye had no
   reason to stop. A result is the thing a recruiter is scanning for — it gets
   its own register, and a full-ink rule above it rather than a hairline. */
export const StatCard = ({ value, label, icon }) => (
  <div className="border-t border-v3-border-strong pt-[20px]">
    {icon && <div className="mb-[12px] text-v3-redline-text">{icon}</div>}
    <p className="font-grotesk text-v3-metric text-v3-text tabular">
      {value}
    </p>
    <p className="mt-[10px] max-w-[28ch] font-grotesk text-v3-body-s text-v3-text-2">{label}</p>
  </div>
);

/* ── Decision block ──────────────────────────────────────────────────────
   Sans: this is the analytical layer, and a decision title is an argument,
   not a chapter. `tone` is still accepted at the call sites and deliberately
   ignored — it carried the per-decision tile colour this pass removes. */
export const Decision = ({ n, icon, title, children, collapsible = false, open = false }) => {
  const head = (
    <>
      <div className="mb-[14px] flex items-center gap-[10px]">
        {icon && <span className="text-v3-text-3">{icon}</span>}
        <span className="font-mono text-v3-label uppercase text-v3-text-2 tabular">
          <span className="text-v3-redline-text">{String(n).padStart(2, "0")}</span> — Decision
        </span>
      </div>
      <h3 className="mb-[16px] max-w-[840px] font-grotesk text-[22px] font-semibold leading-[1.25] tracking-[-0.22px] text-v3-text sm:text-[28px] sm:tracking-[-0.42px] [text-wrap:balance]">
        {title}
      </h3>
    </>
  );

  // A run of seven decisions is ten screens of scrolling, and the titles are
  // already the argument — "AI drafts, humans decide", "time is a first-class
  // citizen". Collapsed, the whole section becomes a readable list of calls
  // made, and the evidence for any one of them is a click away.
  //
  // The first is left open so the pattern is obvious: a reader can see what is
  // behind one before deciding whether to open the rest.
  if (!collapsible) {
    return (
      <div className="mb-20">
        {head}
        {children}
      </div>
    );
  }

  return (
    <div className="mb-[28px] border-t border-v3-border-strong pt-[22px]">
      {head}
      <details className="group" open={open}>
        <summary className="reveal-summary flex items-center justify-between gap-5 cursor-pointer py-2 text-left">
          <span className="font-grotesk text-[15px] font-medium text-v3-text underline decoration-from-font underline-offset-2 group-hover:decoration-v3-redline">
            <span className="group-open:hidden">Read the detail</span>
            <span className="hidden group-open:inline">Hide the detail</span>
          </span>
          <span
            aria-hidden="true"
            className="shrink-0 text-ink-faint text-lg leading-none transition-transform duration-200 group-open:rotate-45 group-hover:text-ink"
          >
            +
          </span>
        </summary>
        <div className="pt-4">{children}</div>
      </details>
    </div>
  );
};

/* ── Project metadata ────────────────────────────────────────────────────
   Role, company, users, status. Was four bordered boxes in a row; a
   definition list says the same thing without opening on a dashboard. */
export const MetaList = ({ items, className = "", cols = "md:grid-cols-4" }) => (
  <dl
    className={`grid grid-cols-2 ${cols} gap-x-[20px] gap-y-[20px] border-t border-v3-border-strong pt-[18px] ${className}`}
  >
    {items.map(({ term, value }) => (
      <div key={term}>
        <dt className="mb-[6px] font-mono text-v3-label uppercase text-v3-text-3">
          {term}
        </dt>
        <dd className="font-grotesk text-v3-body-s text-v3-text">{value}</dd>
      </div>
    ))}
  </dl>
);

/* ── A finding worth flagging ────────────────────────────────────────────
   Replaces the filled red cards. Three red panels in a row on a white page
   read as an error state rather than as research, so the severity is carried
   by a weighted rule instead — the only 2px rule on the page.

   The three-part hierarchy is the one these blocks already had: the figure
   ("0", "12", "Zero", "Stalled drafts"), the subject it belongs to, and the
   explanation. Sans and tabular, because half of them are numerals and they
   are meant to be compared down the row. */
export const Finding = ({ value, title, icon, children }) => (
  // A lighter rule than StatCard's, and a smaller figure. These are the
  // problems; they set up the outcomes rather than competing with them.
  <div className="border-t-2 border-v3-redline pt-[16px]">
    {icon && <div className="mb-[10px] text-v3-text-3">{icon}</div>}
    <p className="mb-[8px] font-grotesk text-[30px] font-medium leading-[1.05] tracking-[-0.9px] text-v3-text tabular [text-wrap:balance]">
      {value}
    </p>
    <h4 className="mb-[6px] font-grotesk text-v3-h4 text-v3-text">
      {title}
    </h4>
    <p className="font-grotesk text-v3-body-s text-v3-text-2">{children}</p>
  </div>
);

/* A quiet aside — an admission, a caveat, a note to the reader. */
export const Note = ({ label, children, className = "" }) => (
  <div className={`max-w-[840px] bg-v3-sunk px-[20px] py-[16px] ${className}`}>
    {label && (
      <p className="mb-[6px] font-mono text-v3-label uppercase text-v3-text-3">
        {label}
      </p>
    )}
    <p className="font-grotesk text-[16px] leading-[1.55] text-v3-text">{children}</p>
  </div>
);

/* ── The short version ───────────────────────────────────────────────────
   Problem, call, ownership, outcome — the whole arc before any detail, for
   the reader who gets one screen and decides from it. Carter had this block
   and the other four didn't; it is the single most useful thing on the page
   for someone scanning, so it is a component now rather than one page's good
   idea.

   `rows` is a plain list so each study can name its own fourth row: a
   shipped project ends on "The outcome", one that was stopped ends on
   "Why it stopped", and neither has to pretend to be the other. */
export const ShortVersion = ({ rows, label = "The short version", className = "" }) => (
  <div className={`w-full ${className}`}>
    <p className="mb-[12px] font-mono text-v3-label uppercase text-v3-text-2">{label}</p>
    <dl className="w-full bg-v3-sunk px-[20px] py-[8px] sm:px-[28px]">
      {rows.map((row, i) => (
        <div
          key={row.k}
          className={`flex flex-col gap-[4px] py-[16px] sm:flex-row sm:gap-[24px] ${
            i === rows.length - 1 ? "" : "border-b border-v3-border"
          }`}
        >
          <dt
            className={`font-mono text-v3-label uppercase sm:w-[160px] sm:shrink-0 sm:pt-[3px] ${
              i === 2 ? "text-v3-redline-text" : "text-v3-text-3"
            }`}
          >
            {row.k}
          </dt>
          <dd className="min-w-px flex-1 font-grotesk text-[16px] leading-[1.55] text-v3-text">{row.v}</dd>
        </div>
      ))}
    </dl>
  </div>
);

/* ── Contents ────────────────────────────────────────────────────────────
   A case study that runs to 1,800 words needs a way in other than scrolling.
   Anchors, not state: they survive a page reload, they can be linked to
   directly, and they work with the browser's own back button. */
export const Contents = ({ items, className = "" }) => (
  <nav aria-label="On this page" className={`border-t border-v3-border-strong pt-[16px] ${className}`}>
    <p className="mb-[14px] font-mono text-v3-label uppercase text-v3-text-3">
      On this page
    </p>
    <ol className="flex flex-wrap gap-x-[28px] gap-y-[10px]">
      {items.map(({ to, label }, i) => (
        <li key={to} className="flex items-baseline gap-[8px]">
          <span className="font-mono text-[12px] text-v3-redline-text tabular">
            {String(i + 1).padStart(2, "0")}
          </span>
          <a
            href={`#${to}`}
            className="font-grotesk text-[15px] font-medium text-v3-text underline decoration-from-font underline-offset-2 hover:decoration-v3-redline"
          >
            {label}
          </a>
        </li>
      ))}
    </ol>
  </nav>
);

/* ── Progressive disclosure ──────────────────────────────────────────────
   The reasoning behind a decision is the part that proves the work was
   thought through — and the part a recruiter scanning for thirty seconds
   will never read. Collapsed, it stops being a wall and starts being an
   offer: here is the call, open it if you want to see the working.

   A native <details> rather than React state, on purpose:
     · it works with JavaScript disabled, which matters on a site that
       currently renders nothing without it
     · the content stays in the DOM, so it is still indexed and still
       reachable by the browser's own find-in-page
     · keyboard and screen-reader behaviour comes free and correct

   The marker is a rotating plus, which reads as "more" in a page that has
   no other icons. */
export const Reveal = ({ summary, children, className = "" }) => (
  <details className={`group border-t border-v3-border ${className}`}>
    <summary className="reveal-summary flex items-center justify-between gap-5 cursor-pointer py-4 text-left">
      <span className="font-grotesk text-[15px] font-medium text-v3-text-2 transition-colors group-hover:text-v3-text">
        {summary}
      </span>
      <span
        aria-hidden="true"
        className="shrink-0 text-ink-faint text-lg leading-none transition-transform duration-200 group-open:rotate-45 group-hover:text-ink"
      >
        +
      </span>
    </summary>
    <div className="pb-8 -mt-1">{children}</div>
  </details>
);

/* ── End-of-page link to the next study ──────────────────────────────────
   The v3 next-case card: a strong rule, the mono kicker, the next title at H2
   size with an underlined affordance, and the case's poster beside it. */
export const NextCase = ({ to, title }) => {
  const thumb = THUMBS[to];
  return (
    <section className="bg-v3-paper px-[20px] pb-[56px] pt-[56px] md:px-[32px] lg:px-0 lg:pb-[72px] lg:pt-[72px]">
      <div className="mx-auto max-w-[1240px]">
        <Link
          to={to}
          className="group flex flex-col items-start gap-[24px] border-t border-v3-border-strong pt-[32px] lg:flex-row lg:items-center lg:justify-between lg:gap-[80px]"
        >
          <div className="flex max-w-[640px] flex-col gap-[14px]">
            <p className="font-mono text-v3-label uppercase text-v3-text-2">Next case study</p>
            <p className="font-grotesk text-[30px] font-medium leading-[1.08] tracking-[-0.75px] text-v3-text sm:text-v3-h2 [text-wrap:balance]">
              {title}
            </p>
            <p className="font-grotesk text-[16px] font-medium text-v3-text underline decoration-from-font underline-offset-4 group-hover:decoration-v3-redline">
              Read the case study →
            </p>
          </div>
          {thumb && (
            <img
              src={thumb}
              alt=""
              loading="lazy"
              decoding="async"
              className="w-full rounded-[4px] border border-v3-border object-cover lg:w-[480px] lg:shrink-0"
              style={{ aspectRatio: "480 / 300" }}
            />
          )}
        </Link>
      </div>
    </section>
  );
};
