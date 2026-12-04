/**
 * Where this build thinks it lives.
 *
 * The same codebase ships to two hosts — the product portfolio on the apex
 * domain, the design portfolio on its own subdomain — so the domain cannot be
 * a constant in the source. Every absolute URL the pages emit (canonical,
 * og:url, JSON-LD, the sitemap) resolves against this one value, set per
 * deployment as VITE_SITE_URL.
 *
 * Getting this wrong is not cosmetic. A canonical tag pointing at the other
 * host tells Google "don't index me, index that one instead", and Google
 * obeys — the second site would simply never rank. That was the state of
 * things when the domain was hard-coded in eleven files.
 *
 * The fallback is this branch's own host rather than localhost: a build that
 * somehow ships without the variable set should still emit valid absolute
 * URLs for the site it is, not `http://localhost:5173/carter` inside a
 * canonical tag — and above all not the apex domain, which would hand the
 * product site a canonical for a page it does not have.
 *
 * This is the one line that differs from the same file on `main`, where the
 * fallback is the apex. Each branch defaults to the host it deploys to.
 */
const RAW = import.meta.env?.VITE_SITE_URL || "https://design.sumansourabh.com";

// A trailing slash would double up on every join below.
export const SITE_URL = RAW.replace(/\/+$/, "");

/**
 * Keeps a secondary deployment out of the search index without forking the
 * codebase.
 *
 * Both hosts serve the same case studies under the same paths, so left alone
 * Google picks one version and drops the other — and which one it picks is
 * not up to us. Marking the secondary deployment noindex makes that choice
 * explicit; the site still works perfectly for anyone sent the link.
 *
 * Compared as a string, not coerced: Vite only ever hands over strings, and
 * `Boolean("false")` is `true` — which would quietly de-index production.
 */
export const SITE_NOINDEX = String(import.meta.env?.VITE_NOINDEX ?? "") === "true";

/** Resolve a site-relative path to an absolute URL. Absolute input passes through. */
export function absoluteUrl(pathOrUrl = "/") {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  return `${SITE_URL}${pathOrUrl.startsWith("/") ? "" : "/"}${pathOrUrl}`;
}
