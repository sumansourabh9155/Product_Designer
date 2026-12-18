import { Link } from "react-router-dom";

/**
 * Shared atoms for the rebuilt pages, matching the "Components · PM v3" frame.
 *
 * Everything is sized in px rather than Tailwind's rem scale, because the
 * design is specified in px and this project sets `font-size: 14px` on the
 * root — `p-6` is 21px here, not 24px. Using px keeps the build honest against
 * the design instead of 0.875×-ing every gap.
 */

function buttonClass(variant) {
  const base =
    "inline-flex h-[48px] items-center justify-center rounded-[4px] px-[22px] " +
    "font-grotesk text-[15px] font-medium whitespace-nowrap transition-colors " +
    "focus:outline-none focus-visible:ring-2 focus-visible:ring-v3-redline focus-visible:ring-offset-2";
  return variant === "secondary"
    ? `${base} border border-v3-border-strong text-v3-text hover:bg-v3-text hover:text-v3-paper`
    : `${base} bg-v3-inverse text-v3-paper hover:bg-[#26262a]`;
}

/* Renders as <Link>, <a> or <button> depending on what it's given — the design
   draws one control, not one element, and a button that navigates is a link. */
export function Button({ variant = "primary", to, href, children, className = "", ...rest }) {
  const cls = `${buttonClass(variant)} ${className}`;
  if (to) return <Link to={to} className={cls} {...rest}>{children}</Link>;
  if (href) return <a href={href} className={cls} {...rest}>{children}</a>;
  return <button type="button" className={cls} {...rest}>{children}</button>;
}

/* An 8px redline square and a tracked-out mono label — the most repeated mark
   in the design. `items-start` with a nudged square, not `items-center`:
   these labels wrap at 390, and centring would float the square against the
   middle of a two-line block instead of its first line. */
export function Eyebrow({ children, className = "", tone = "default" }) {
  const text = tone === "inverse" ? "text-v3-on-inverse-muted" : "text-v3-text-2";
  return (
    <div className={`flex items-start gap-[10px] ${className}`}>
      <span aria-hidden="true" className="mt-[5px] size-[8px] shrink-0 bg-v3-redline" />
      <p className={`font-mono text-v3-label uppercase ${text} lg:whitespace-nowrap`}>
        {children}
      </p>
    </div>
  );
}

/* "01 — Work": the index in the redline cut, the name in secondary ink, so it
   reads as one label in two tones. */
export function SectionLabel({ index, children, className = "", tone = "default" }) {
  const nameTone = tone === "inverse" ? "text-v3-on-inverse-muted" : "text-v3-text-2";
  const idxTone = tone === "inverse" ? "text-v3-redline-on-dark" : "text-v3-redline-text";
  return (
    <p className={`font-mono text-v3-label uppercase whitespace-nowrap ${className}`}>
      {index && <span className={idxTone}>{index}</span>}
      <span className={nameTone}>{index ? ` — ${children}` : children}</span>
    </p>
  );
}

/* The numbered label, a 42px statement, and an optional 380px aside pinned to
   the heading's baseline. The aside drops under the title below lg, where
   there is no room for a second column. */
export function SectionHead({ index, label, title, aside, tone = "default", className = "" }) {
  const titleTone = tone === "inverse" ? "text-v3-on-inverse" : "text-v3-text";
  const asideTone = tone === "inverse" ? "text-v3-on-inverse-muted" : "text-v3-text-2";
  return (
    <div className={`flex flex-col items-start justify-between gap-[16px] lg:flex-row lg:items-end ${className}`}>
      <div className="flex max-w-[760px] flex-col items-start gap-[14px]">
        <SectionLabel index={index} tone={tone}>{label}</SectionLabel>
        <h2 className={`font-grotesk text-[32px] font-medium leading-[1.08] tracking-[-0.8px] sm:text-v3-h2 ${titleTone}`}>
          {title}
        </h2>
      </div>
      {aside && (
        <p className={`font-grotesk text-v3-body-s lg:w-[380px] lg:shrink-0 ${asideTone}`}>
          {aside}
        </p>
      )}
    </div>
  );
}

/* 1440 artboard with 100px margins gives a 1240 content column; the design
   steps to 20px gutters at 390 and 32 at 768. */
export function Container({ children, className = "" }) {
  return (
    <div className={`mx-auto w-full max-w-[1240px] px-[20px] md:px-[32px] lg:px-0 ${className}`}>
      {children}
    </div>
  );
}
