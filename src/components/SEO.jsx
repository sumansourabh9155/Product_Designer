import useSeo from "./useSeo";
import { SITE_NOINDEX, absoluteUrl } from "../seo/site";

/**
 * Per-page SEO for the case studies still on the original design.
 *
 * `url` is accepted as an alias for `canonicalUrl` because several case studies
 * were already passing `url` — under the old component that prop was silently
 * ignored, so those pages shipped with no canonical at all.
 *
 * Both are resolved against the deployment's own domain, so a path or a full
 * URL work equally; see src/seo/site.js for why that matters once the same
 * code serves two hosts.
 */
const SEO = ({
  title,
  description,
  image,
  keywords,
  name,
  canonicalUrl = null,
  url = null,
  noindex = SITE_NOINDEX,
}) => {
  const canonical = canonicalUrl || url;

  useSeo({
    title,
    description,
    keywords,
    canonicalUrl: canonical ? absoluteUrl(canonical) : null,
    ogImage: image ? absoluteUrl(image) : undefined,
    twitterCreator: name,
    noindex: noindex || SITE_NOINDEX,
  });

  return null;
};

export default SEO;
