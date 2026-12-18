import "../App.css";
import DecisionLog from "../components/Landingsection/DecisionLog";
import HeroSection from "../components/Landingsection/HeroSection";
import HowIWork from "../components/Landingsection/HowIWork";
import Navbar from "../components/Navbar";
import SeoHead from "../components/SeoHead";
import { Container } from "../components/Landingsection/pmUi";

// These were code-split, so the initial payload was Navbar + Hero and each
// section streamed in on scroll.
//
// They are static imports now, because the page is pre-rendered to HTML at
// build time and `renderToString` cannot resolve a `React.lazy` boundary — it
// emits the Suspense fallback instead. Pre-rendering a lazy landing page gives
// crawlers an empty grey box where the case studies should be, which is the
// exact problem the pre-render exists to fix.
//
// The cost is about 10 KB gzipped added to the first load. The gain is that
// the page arrives complete, with no request waterfall behind it — so this is
// very likely faster in practice as well as readable without JavaScript.
import Projects from "../components/Landingsection/Projects";
import DesignShowcase from "../components/Landingsection/DesignShowcase";
import Speaking from "../components/Landingsection/Speaking";
import Faq from "../components/Landingsection/Faq";
import Footer from "../components/Footer";

const LandingPage = () => {
  return (
    <div className="bg-v3-paper font-grotesk text-v3-text">
      <SeoHead
        title="Suman Sourabh | Product Designer — AI-Native UX, Design Systems, 0-to-1"
        description="Product Designer with a CS/ML background. I bring AI-native UX, design systems, and end-to-end product design—research to shipped UI—to early-to-mid-stage SaaS teams."
        canonicalUrl="/"
      />

      {/* Lets a keyboard or screen-reader user jump the header, which is
          otherwise five stops before the first word of content. */}
      {/* Parked above the viewport and slid down on focus. The sr-only /
          focus:not-sr-only pair fought this one over `position` and left the
          link clipped to 1px even while focused — a transform has nothing to
          argue with. */}
      <a
        href="#main"
        className="fixed top-3 left-3 z-[60] -translate-y-[300%] focus:translate-y-0 transition-transform
          bg-v3-inverse text-v3-paper px-5 py-2.5 rounded-[4px] text-sm font-medium"
      >
        Skip to content
      </a>

      <Navbar />

      {/* One <main> per page, so the boundary between chrome and content is
          explicit. There was none — and the hero was a second role="banner"
          alongside the header's implicit one, which is invalid. */}
      <main id="main" className="bg-v3-paper font-grotesk text-v3-text">
        <Container>
          <HeroSection />
          <Projects />
          <HowIWork />
          <DesignShowcase />
        </Container>

        {/* Full-bleed: the inverse band runs edge to edge and carries its own
            1240 column, so it can't sit inside the page container. The
            testimonial now lives in the footer band. */}
        <DecisionLog />

        <Container>
          <Speaking />
          <Faq />
        </Container>
      </main>

      <Footer />
    </div>
  );
};

export default LandingPage;
