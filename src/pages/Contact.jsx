import { useState } from "react";

import Navbar from "../components/Navbar";
import SeoHead from "../components/SeoHead";
import samira from "../assets/Img/sam.png";
import { Colophon, EMAIL, LINKEDIN } from "../components/Footer";
import { Button, Container } from "../components/Landingsection/pmUi";

/**
 * Contact — the v3 contact page, with the designer pitch.
 *
 * The pitch and the details on the left, the form in a sunk panel on the
 * right, and the mono colophon under it.
 *
 * This page ends on <Colophon /> rather than the shared <Footer />: the footer
 * is itself a contact band, so using it here would print the ask twice on the one page that is already the ask. The
 * design does the same.
 *
 * The Web3Forms submit is the one that was already wired up — the redesign
 * changes what the form looks like, not where it posts.
 */
const DETAILS = [
  { k: "Email", v: EMAIL, href: `mailto:${EMAIL}` },
  { k: "LinkedIn", v: "linkedin.com/in/sumansourabh9155", href: LINKEDIN, external: true },
  { k: "Availability", v: "Open to Product Designer roles · 30-day notice" },
  { k: "Location", v: "Noida, India · remote or relocation" },
];

const SUBJECTS = [
  "Full-time design role",
  "Contract or consulting",
  "Something else",
];

/* One box style for input, select and textarea, so the three controls on this
   form are visibly the same control at different heights. */
const BOX =
  "w-full rounded-[4px] border border-v3-border bg-v3-paper px-[14px] font-grotesk text-[15px] " +
  "text-v3-text placeholder:text-v3-text-3 transition-colors " +
  "focus:outline-none focus:border-v3-border-strong " +
  "focus-visible:ring-2 focus-visible:ring-v3-redline focus-visible:ring-offset-2";

const LABEL = "font-mono text-v3-label uppercase text-v3-text-2";

function Field({ label, htmlFor, children, className = "" }) {
  return (
    <div className={`flex min-w-px flex-col gap-[8px] ${className}`}>
      <label htmlFor={htmlFor} className={LABEL}>
        {label}
      </label>
      {children}
    </div>
  );
}

const Contact = () => {
  const [formStatus, setFormStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (event) => {
    event.preventDefault();
    setFormStatus(null);
    setLoading(true);

    const formData = new FormData(event.target);
    formData.append("access_key", "6dedb7c3-a069-4cfc-a71f-b28dc83fee6c");

    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: json,
      });
      const result = await res.json();
      if (result.success) {
        setFormStatus({
          type: "success",
          message: "Message sent. I'll get back to you within 24 hours.",
        });
        event.target.reset();
      } else {
        setFormStatus({ type: "error", message: "Something went wrong. Please try again." });
      }
    } catch {
      setFormStatus({ type: "error", message: "Network error. Please check your connection." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-v3-paper font-grotesk text-v3-text">
      <SeoHead
        title="Contact Suman Sourabh | Product Designer — AI & 0-to-1 Products"
        description="Hiring a product designer for AI products or design systems? Full-time roles first, contract work if the problem is right. Reply within 24 hours."
        keywords="contact, product designer, hire product designer, ui/ux designer, AI-native design, design systems"
        canonicalUrl="/contact"
      />
      <Navbar />

      <main id="main">
        <Container className="pb-[64px] pt-[48px] lg:pb-[104px] lg:pt-[72px]">
          <div className="flex flex-col items-start justify-between gap-[40px] lg:flex-row lg:gap-[40px]">
            {/* Pitch — node 14:764 */}
            <div className="flex w-full flex-col items-start gap-[28px] lg:w-[540px] lg:shrink-0">
              <p className="font-mono text-v3-label uppercase text-v3-redline-text">Contact</p>
              <h1 className="font-grotesk text-[36px] font-medium leading-[1.04] tracking-[-1.08px] text-v3-text sm:text-v3-h1">
                Hiring a product designer for AI? Let&rsquo;s talk.
              </h1>
              <p className="max-w-[500px] font-grotesk text-v3-body-l text-v3-text-2">
                Full-time design roles first; contract work if the problem is right. I reply
                within 24 hours.
              </p>

              <dl className="w-full border-t border-v3-border-strong">
                {DETAILS.map(({ k, v, href, external }) => (
                  <div
                    key={k}
                    className="flex flex-col gap-[2px] border-b border-v3-border py-[14px] sm:flex-row sm:items-baseline sm:gap-[24px]"
                  >
                    <dt className="font-mono text-v3-label uppercase text-v3-text-3 sm:w-[120px] sm:shrink-0">
                      {k}
                    </dt>
                    <dd className="min-w-px font-grotesk text-[16px] text-v3-text">
                      {href ? (
                        <a
                          href={href}
                          {...(external
                            ? { target: "_blank", rel: "me noopener noreferrer" }
                            : {})}
                          className="break-all font-medium underline decoration-from-font underline-offset-2 hover:decoration-v3-redline"
                        >
                          {v}
                        </a>
                      ) : (
                        v
                      )}
                    </dd>
                  </div>
                ))}
              </dl>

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
                <div className="flex max-w-[340px] flex-col gap-[10px]">
                  <blockquote className="font-grotesk text-v3-h4 font-medium leading-[1.35] text-v3-text">
                    &ldquo;He is the person who, if he commits, delivers with utmost
                    excellence.&rdquo;
                  </blockquote>
                  <figcaption className="font-mono text-[12px] leading-[1.5] text-v3-text-2">
                    Samira Pujari &mdash; Founder, RaikarsGoodVibes
                  </figcaption>
                </div>
              </figure>
            </div>

            {/* Form — node 14:786 */}
            <div className="w-full rounded-[4px] bg-v3-sunk p-[24px] sm:p-[32px] lg:w-[600px] lg:shrink-0 lg:p-[40px]">
              <h2 className="font-grotesk text-v3-h3 text-v3-text">Send a message</h2>

              {formStatus && (
                <p
                  role="status"
                  aria-live="polite"
                  className={`mt-[20px] border-l-2 py-[2px] pl-[14px] font-grotesk text-v3-body-s ${
                    formStatus.type === "success"
                      ? "border-v3-border-strong text-v3-text"
                      : "border-[#b42318] text-[#b42318]"
                  }`}
                >
                  {formStatus.message}
                </p>
              )}

              <form onSubmit={onSubmit} className="mt-[20px] flex flex-col gap-[20px]">
                <div className="flex flex-col gap-[20px] sm:flex-row sm:gap-[16px]">
                  <Field label="Name*" htmlFor="c-name" className="flex-1">
                    <input
                      id="c-name"
                      type="text"
                      name="name"
                      required
                      autoComplete="name"
                      placeholder="Your name"
                      className={`${BOX} h-[48px]`}
                    />
                  </Field>
                  <Field label="Email*" htmlFor="c-email" className="flex-1">
                    <input
                      id="c-email"
                      type="email"
                      name="email"
                      required
                      autoComplete="email"
                      placeholder="you@company.com"
                      className={`${BOX} h-[48px]`}
                    />
                  </Field>
                </div>

                <Field label="Company & role (optional)" htmlFor="c-company">
                  <input
                    id="c-company"
                    type="text"
                    name="company"
                    autoComplete="organization"
                    placeholder="e.g. Acme · Senior Product Designer"
                    className={`${BOX} h-[48px]`}
                  />
                </Field>

                <Field label="Subject*" htmlFor="c-subject">
                  {/* `appearance-none` strips the platform arrow so the control
                      matches the inputs; the ▾ the design draws is added back
                      as a non-interactive overlay. */}
                  <div className="relative">
                    <select
                      id="c-subject"
                      name="subject"
                      required
                      defaultValue=""
                      className={`${BOX} h-[48px] cursor-pointer appearance-none pr-[34px]`}
                    >
                      <option value="" disabled>
                        Choose one
                      </option>
                      {SUBJECTS.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-[14px] top-1/2 -translate-y-1/2 font-grotesk text-[15px] text-v3-text-2"
                    >
                      ▾
                    </span>
                  </div>
                </Field>

                <Field label="Message*" htmlFor="c-message">
                  <textarea
                    id="c-message"
                    name="message"
                    required
                    rows="5"
                    placeholder="Role, team, and what you’d want me to own"
                    className={`${BOX} h-[150px] resize-y py-[14px] leading-[1.5]`}
                  />
                </Field>

                <div className="flex flex-wrap items-center justify-between gap-[16px]">
                  <p className="font-mono text-[12px] text-v3-text-2">* required</p>
                  <Button type="submit" disabled={loading} className="disabled:opacity-60">
                    {loading ? "Sending…" : "Send message →"}
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </Container>
      </main>

      <footer className="bg-v3-sunk py-[24px]">
        <Container>
          <Colophon />
        </Container>
      </footer>
    </div>
  );
};

export default Contact;
