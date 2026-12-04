import { HelmetProvider } from "react-helmet-async";

import useSeo from "./useSeo";
import { SITE_NOINDEX, SITE_URL, absoluteUrl } from "../seo/site";

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Suman Sourabh",
  url: SITE_URL,
  jobTitle: "Product Designer",
  description:
    "Product Designer with a CS/ML background — designing 0-to-1 AI products end-to-end across AdTech and veterinary healthcare, building design systems, and shipping the UI in React.",
  sameAs: [
    "https://www.linkedin.com/in/sumansourabh9155/",
    "https://github.com/sumansourabh9155",
  ],
  // Stated because the resume and the FAQ both state it. Schema should only
  // ever assert what the page itself says.
  address: {
    "@type": "PostalAddress",
    addressLocality: "Noida",
    addressRegion: "Uttar Pradesh",
    addressCountry: "IN",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Lovely Professional University",
  },
  knowsAbout: [
    "Product Design",
    "UX Design",
    "Interaction Design",
    "Design Systems",
    "User Research",
    "Usability Testing",
    "AI-Native Design",
    "Accessibility",
    "Figma",
    "React",
  ],
};

const caseStudiesItemList = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Product Design Case Studies",
  description:
    "Product design case studies covering the user problem, the design decisions made, and the measured outcomes.",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      item: {
        "@type": "CreativeWork",
        name: "Carter — Ad Platform Redesign & 0-to-1 DSP Launch",
        url: absoluteUrl("/carter"),
        description:
          "Fixing a broken activation funnel on a B2B retail media platform, then launching a 0-to-1 demand-side platform.",
        about: "AdTech / Retail Media",
      },
    },
    {
      "@type": "ListItem",
      position: 2,
      item: {
        "@type": "CreativeWork",
        name: "Poppins — Conversational Finance App for iOS",
        url: absoluteUrl("/poppins"),
        description:
          "Designing an iOS conversational finance assistant around one explainable Safe to Spend figure and a two-voice system — and the decision to stop at v1 scope.",
        about: "iOS / Consumer Fintech",
      },
    },
    {
      "@type": "ListItem",
      position: 3,
      item: {
        "@type": "CreativeWork",
        name: "Atlas — CMS Architecture & 0-to-1 Site Builder",
        url: absoluteUrl("/atlas"),
        description:
          "Unifying a 130-clinic network under a relational CMS with a phased rollout and a no-code site builder.",
        about: "Veterinary healthcare / Enterprise CMS",
      },
    },
  ],
};

const SeoHead = ({
  title = "Suman Sourabh | Product Designer — AI-Native UX, Design Systems, 0-to-1",
  description = "Product Designer with a CS/ML background — end-to-end design of 0-to-1 AI products across AdTech and veterinary healthcare, design systems, and shipping the UI in React.",
  keywords = "product designer, ui/ux designer, product design portfolio, design systems, interaction design, AI-native design, UX research, usability testing, Figma, React",
  /**
   * A site-relative path ("/carter"), not an absolute URL. Pages used to
   * hard-code the full domain, which is exactly what breaks under two
   * hosts: this site would declare the apex as its canonical and de-index
   * itself in favour of a page that no longer has the same content.
   */
  canonicalUrl = "/",
  ogImage = "/og-image.png",
  includeSchemas = ["person", "caseStudies"],
  // useSeo has always supported this; the wrapper was dropping it silently, so
  // no page could opt out of indexing.
  // Inherits the deployment's own setting, so this host noindexes without
  // any page having to opt in. See src/seo/site.js.
  noindex = SITE_NOINDEX,
}) => {
  const schemaMap = {
    person: personSchema,
    caseStudies: caseStudiesItemList,
  };

  useSeo({
    title,
    description,
    keywords,
    canonicalUrl: absoluteUrl(canonicalUrl),
    ogImage: absoluteUrl(ogImage),
    noindex: noindex || SITE_NOINDEX,
    jsonLd: includeSchemas.map((key) => schemaMap[key]).filter(Boolean),
  });

  return null;
};

export { SeoHead, HelmetProvider };
export default SeoHead;
