import {
    AlertTriangle,
    Blocks,
    CheckCircle2,
    Database,
    FileText,
    GitBranch,
    Globe,
    Layers,
    Search,
    Shield,
    Target,
    TrendingUp,
    Zap
} from "lucide-react";

import AtlasTaxonomy from "./AtlasTaxonomy";
import AtlasTemplates from "./AtlasTemplates";
// Assets
import Banner from "../../../assets/atlas/Banner.png";
import Charcount from "../../../assets/atlas/charcount.png";
import Footer from "../../Footer";
import { Link } from "react-router-dom";
import Navbar from "../../Navbar";
import SEO from "../../SEO";
import Sitebuilder from "../../../assets/atlas/Sitebuilder.png";
import Templatemanager from "../../../assets/atlas/Templatemanager.png";


import {
    Badge, StatCard, MetaList, Finding, NextCase, Contents, Reveal, ShortVersion,
} from "./CaseStudyUI";

const AtlasEcosystem = () => {
    return (
        <div className="font-ui text-ink bg-surface">
            <SEO
                title="Atlas: CMS Architecture & 0-to-1 Site Builder — Product Design Case Study"
                description="How I owned the design for a 130-clinic veterinary network — standardizing digital infrastructure, designing a relational CMS, and a 0-to-1 no-code site builder."
                keywords="product design case study, Atlas, veterinary, CMS design, site builder, multi-location, healthcare, design systems, information architecture, phased rollout"
                url="/atlas"
            />
            <Navbar />
            <main id="main">

            {/* ================= HERO ================= */}
            <section className="bg-surface pt-[48px] lg:pt-[72px] pb-24 px-6">
                <div className="max-w-[1240px] mx-auto">
                    {/* Left-aligned, on the page's own margin — the rest of the
                        site never centres a column. */}
                    <div className="max-w-3xl mb-12">
                        <Badge>Veterinary healthcare &middot; 130-clinic network &middot; 0-to-1 Builder</Badge>
                        <h1 className="font-display text-[3.25rem] md:text-7xl font-medium text-ink tracking-[-0.02em] leading-[0.95] mb-6">
                            Atlas <span className="text-ink-faint">Veterinary Network</span>
                        </h1>
                        <p className="text-lg text-ink-muted leading-[1.6] max-w-2xl">
                            Transformed 130 disconnected clinic websites into a unified digital ecosystem — standardized architecture, relational CMS, and a 0-to-1 no-code builder.
                        </p>
                    </div>

                    {/* The thirty-second read. Numbers before the screenshot and
                        before the metadata — the first question is whether the
                        work worked. Labels are verbatim from the Phase 1 outcomes
                        section below; nothing new is claimed up here. */}
                    <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
                        <StatCard value="&uarr; 41%" label="Organic search traffic increase within 6 months." />
                        <StatCard value="&uarr; 16%" label="Booking conversion rate improvement." />
                        <StatCard value="&uarr; 74%" label="Pages successfully indexed by Google." />
                        <StatCard value="100+" label="Clinics launched under the new architecture." />
                    </div>

                    <img src={Banner} alt="Atlas Digital Ecosystem" className="mt-14 rounded-sm w-full object-cover border border-line" />

                    <ShortVersion
                        className="mt-14"
                        rows={[
                            {
                                k: "The problem",
                                v: (
                                    <>
                                        130 clinic websites with no shared architecture &mdash; duplicate content
                                        across sister clinics, pet owners in crisis unable to find hours or a
                                        phone number, and <span className="text-ink font-medium">every content
                                        change gated behind an IT ticket</span>.
                                    </>
                                ),
                            },
                            {
                                k: "The call",
                                v: (
                                    <>
                                        Not one template, and not 130 bespoke ones. Map every clinic to one of{" "}
                                        <span className="text-ink font-medium">5 clinical archetypes</span>, plus a
                                        sixth for the parent brand &mdash; so a newly acquired clinic onboards in
                                        days instead of months.
                                    </>
                                ),
                            },
                            {
                                k: "What I owned",
                                v: (
                                    <>
                                        Design across all three phases &mdash; standardisation, the relational CMS,
                                        and the 0-to-1 no-code builder.{" "}
                                        <span className="text-ink font-medium">Sole designer</span> on an 8-person
                                        team with 2 PMs.
                                    </>
                                ),
                            },
                            {
                                k: "The outcome",
                                v: (
                                    <>
                                        Organic traffic <span className="mark text-ink font-medium">up 41%</span>,
                                        booking conversion <span className="mark text-ink font-medium">up 16%</span>,
                                        indexed pages <span className="mark text-ink font-medium">up 74%</span>, and{" "}
                                        <span className="mark text-ink font-medium">100+ clinics</span> launched on
                                        the new architecture.
                                    </>
                                ),
                            },
                        ]}
                    />

                    <Contents
                        className="mt-14 max-w-3xl"
                        items={[
                            { to: "role", label: "How I owned it" },
                            { to: "phase-1", label: "Phase 1 — Standardisation" },
                            { to: "phase-2", label: "Phase 2 — Relational CMS" },
                            { to: "phase-3", label: "Phase 3 — Site builder" },
                            { to: "reflection", label: "The real story" },
                        ]}
                    />

                    {/* Company, platform, duration, tools — real information, but
                        nobody decides from it, so it closes the hero. */}
                    <MetaList
                        className="mt-14"
                        items={[
                            { term: "Company", value: "Shyftlabs" },
                            { term: "My role", value: "Product Designer" },
                            { term: "Platform", value: "Web, CMS, SaaS Builder" },
                            { term: "Duration", value: "3 Phases, Two Stints" },
                        ]}
                    />
                    <p className="mt-8 text-[0.8125rem] text-ink-faint leading-[1.7] max-w-2xl">
                        <span className="text-ink-ghost">Tools &middot; </span>
                        {["Jira", "Figma", "Google Analytics", "Hotjar", "WordPress Audit", "React", "Tailwind CSS"].join(" · ")}
                    </p>
                </div>
            </section>

            {/* ================= WHY I OWNED PRODUCT DECISIONS ================= */}
            <section id="role" className="scroll-mt-24 bg-cream py-20 px-6">
                <div className="max-w-[1240px] mx-auto">
                    <div className="max-w-3xl mb-14">
                        <Badge>How I Owned the Design</Badge>
                        <h2 className="font-display text-4xl md:text-5xl font-medium text-ink leading-tight mb-6 tracking-[-0.025em]">
                            130 clinics. 3 phases.{" "}
                            <span className="text-ink-muted">Sole designer on an 8-person team.</span>
                        </h2>
                        <p className="text-ink-muted text-base leading-relaxed">
                            Atlas needed someone who could understand the <span className="text-ink font-medium">data architecture, design the user experience, and coordinate engineering delivery</span> — simultaneously.
                            I owned the design across all three phases: standardization, CMS architecture, and the 0-to-1 site builder.
                            The build team was <span className="mark text-ink font-medium">8 people with 2 PMs</span>,
                            working in 2-week sprints &mdash; I was the{" "}
                            <span className="text-ink font-medium">only designer on it</span>, which is why the
                            architecture decisions and the interface decisions had to be the same decisions.
                        </p>
                        <p className="text-ink-faint text-sm leading-relaxed mt-4">
                            Timeline note: I led the first stage here for roughly six months, moved to{" "}
                            <Link to="/carter" className="text-ink-soft underline underline-offset-2 hover:text-ink transition-colors">Carter</Link>{" "}
                            while supporting this part-time, then returned full-time as the later phases ramped up.
                        </p>
                    </div>

                    {/* What I Owned — Icon Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                        <div className="border-t border-line pt-5 flex gap-4">
                            <div className="text-ink-faint flex-shrink-0">
                                <FileText size={18} className="text-ink-faint" />
                            </div>
                            <div>
                                <h4 className="text-ink font-semibold text-sm mb-1">Specs &amp; Phased Rollout</h4>
                                <p className="text-ink-muted text-xs leading-relaxed">Wrote design specs for each phase. Defined scope, acceptance criteria, and rollout strategy for every location in the network.</p>
                            </div>
                        </div>
                        <div className="border-t border-line pt-5 flex gap-4">
                            <div className="text-ink-faint flex-shrink-0">
                                <Database size={18} className="text-ink-faint" />
                            </div>
                            <div>
                                <h4 className="text-ink font-semibold text-sm mb-1">Data Architecture</h4>
                                <p className="text-ink-muted text-xs leading-relaxed">Designed the relational taxonomy — services, specialists, locations as connected nodes, not static pages.</p>
                            </div>
                        </div>
                        <div className="border-t border-line pt-5 flex gap-4">
                            <div className="text-ink-faint flex-shrink-0">
                                <Blocks size={18} className="text-ink-faint" />
                            </div>
                            <div>
                                <h4 className="text-ink font-semibold text-sm mb-1">0-to-1 Product</h4>
                                <p className="text-ink-muted text-xs leading-relaxed">Scoped, spec&apos;d, and shipped the no-code site builder from scratch. Zero engineering tickets for custom pages.</p>
                            </div>
                        </div>
                    </div>

                    <p className="text-ink border-l-4 border-accent-ink/40 pl-6 italic font-light text-base max-w-3xl">
                        &ldquo;We&apos;re acquiring clinics faster than we can bring them into the network properly. Our digital infrastructure is a bottleneck to growth.&rdquo;
                        <span className="text-ink-faint not-italic block mt-2 text-sm">&mdash; Atlas Leadership</span>
                    </p>
                </div>
            </section>

            {/* ================= PHASE 1 ================= */}
            <section id="phase-1" className="scroll-mt-24 bg-surface py-20 px-6">
                <div className="max-w-[1240px] mx-auto">

                    {/* Phase Divider */}
                    <div className="flex items-center gap-6 mb-14">
                        <div className="font-mono text-[11px] text-ink-ghost uppercase tracking-[0.04em] whitespace-nowrap">Phase 01</div>
                        <div className="h-px bg-surface-3 flex-grow"></div>
                        <div className="font-mono text-[11px] text-ink-ghost uppercase tracking-[0.04em] whitespace-nowrap">Standardization</div>
                    </div>

                    {/* Concept Vector — Consolidation: chaos → order */}
                    <div className="overflow-x-auto my-6">
<svg className="w-full h-auto max-w-3xl min-w-[560px]" viewBox="0 0 400 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                            <linearGradient id="atlas-lime-grad-01" x1="0" y1="40" x2="400" y2="40" gradientUnits="userSpaceOnUse">
                                <stop stopColor="#5E7000" stopOpacity="0.3" />
                                <stop offset="1" stopColor="#5E7000" stopOpacity="0.05" />
                            </linearGradient>
                            <filter id="atlas-glow-lime-01">
                                <feGaussianBlur stdDeviation="3" result="blur" />
                                <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
                            </filter>
                        </defs>
                        {/* Scattered dots — the clinic network */}
                        {[
                            [15, 12], [22, 58], [35, 30], [42, 65], [50, 18], [28, 42], [60, 50], [18, 38], [45, 8], [55, 62],
                            [10, 52], [38, 20], [48, 45], [25, 70], [58, 35], [32, 55], [12, 25], [52, 28], [40, 72], [20, 48],
                            [65, 15], [30, 10], [8, 60], [46, 38], [55, 5], [36, 48], [14, 34], [50, 55], [22, 15], [42, 32]
                        ].map(([cx, cy], i) => (
                            <circle key={i} cx={cx} cy={cy} r="1.5" fill="#5E7000" fillOpacity={0.35 + Math.random() * 0.35} />
                        ))}
                        {/* Funnel shape */}
                        <path d="M100 5 L160 30 L160 50 L100 75 Z" stroke="#5E7000" strokeOpacity="0.52" strokeWidth="0.5" fill="#5E7000" fillOpacity="0.08" />
                        <line x1="80" y1="40" x2="160" y2="40" stroke="#5E7000" strokeOpacity="0.39" strokeWidth="0.5" strokeDasharray="3 3" />
                        {/* Arrow */}
                        <line x1="160" y1="40" x2="210" y2="40" stroke="#5E7000" strokeOpacity="0.78" strokeWidth="0.5" filter="url(#atlas-glow-lime-01)" />
                        <polygon points="210,37 218,40 210,43" fill="#5E7000" fillOpacity="0.78" />
                        {/* 6 organized template boxes — narrower pitch than five so the
                            row still lands inside the 400-unit viewBox. */}
                        {[0, 1, 2, 3, 4, 5].map((i) => (
                            <rect key={i} x={235 + i * 26} y={25} width="20" height="30" rx="3" stroke="#5E7000" strokeOpacity="0.85" strokeWidth="0.5" fill="#5E7000" fillOpacity="0.13" />
                        ))}
                        {/* Labels */}
                        <text x="30" y="78" fontFamily="monospace" fontSize="7" fill="#5E7000" fillOpacity="1">130 clinics</text>
                        <text x="125" y="78" fontFamily="monospace" fontSize="7" fill="#5E7000" fillOpacity="1">funnel</text>
                        <text x="270" y="78" fontFamily="monospace" fontSize="7" fill="#5E7000" fillOpacity="1">6 templates</text>
                    </svg>
</div>

                    {/* Strategic Bet */}
                    <div className="max-w-3xl mb-14">
                        <Badge>The Strategic Bet</Badge>
                        <h2 className="font-display text-4xl md:text-5xl font-medium text-ink leading-tight mb-6 tracking-[-0.025em]">
                            130 clinics wanted custom.{" "}
                            <span className="text-ink-muted">I standardized to 6 templates.</span>
                        </h2>
                        <Reveal summary="Why six templates and not one, or a hundred">
                            <p className="text-ink-muted text-base leading-relaxed mb-5">
                                The instinct was to move fast &mdash; pick one template, deploy everywhere. I pushed back.
                                A General Practice clinic in rural Montana and a Specialty oncology center in Chicago serve fundamentally different users under different emotional states.
                            </p>
                            <p className="text-ink-muted text-base leading-relaxed">
                                But a bespoke design per clinic was equally unsustainable. The product call: <span className="mark text-ink font-medium">map every clinic to one of 5 clinical archetypes</span> &mdash;
                                GP, Specialty, ER, Hybrid, Multi-Location &mdash; plus a <span className="text-ink font-medium">sixth template for the parent brand site</span> that sits above the network and does a different job: introduce the group, not convert a local visit.
                                Any newly acquired clinic onboarded in days, not months. No custom design work, no IT bottleneck.
                            </p>
                        </Reveal>
                    </div>

                    {/* Discovery */}
                    <div className="border-t border-line pt-6 max-w-4xl mb-14 flex flex-col md:flex-row gap-4 md:gap-6">
                        <div className="text-ink-faint flex-shrink-0">
                            <Search size={20} className="text-ink-faint" />
                        </div>
                        <div>
                            <h4 className="text-ink font-semibold mb-3">Discovery</h4>
                            <p className="text-ink-muted text-sm leading-relaxed">
                                Weeks of auditing &mdash; categorizing clinic types, mapping user journeys, running heuristic evaluations on worst-performing sites.
                                Key insight: <span className="text-ink font-medium">the most engaged ER users were elderly pet owners</span>.
                                A 70-year-old whose dog collapsed at 2am can&apos;t parse cluttered navigation.
                                That grounded every decision in <span className="mark text-ink font-medium">WCAG 2.1 AA as a non-negotiable baseline</span> &mdash;
                                high-contrast palettes, generous typography, time-critical info above the fold on every template.
                            </p>
                        </div>
                    </div>

                    {/* Audit Findings */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-14">
                        <Finding value="Zero" title="SEO Governance" icon={<Globe size={18} />}>
                            Duplicate content across sister clinics. Missing schema markup. Google penalizing Atlas for same doctor bios on 40+ pages.
                        </Finding>
                        <Finding value="Critical" title="Emergency Abandonment" icon={<AlertTriangle size={18} />}>
                            Pet owners in crisis couldn&apos;t find hours, address, or phone. Low-contrast text, no mobile optimization. UI as an obstacle.
                        </Finding>
                        <Finding value="Days" title="IT as Gatekeeper" icon={<Shield size={18} />}>
                            Updating clinic hours or adding staff required an IT ticket and days of wait. Local teams had zero autonomy.
                        </Finding>
                    </div>

                    {/* Taxonomy */}
                    <AtlasTaxonomy />

                    {/* Template Architecture */}
                    <div className="mt-20 mb-10 max-w-3xl">
                        <Badge>Product Decision &mdash; Template Architecture</Badge>
                        <h3 className="font-ui text-3xl font-medium text-ink mb-4">
                            Not one template. <span className="text-ink-muted">Five clinical realities.</span>
                        </h3>
                        <p className="text-ink-muted text-base leading-relaxed">
                            After mapping every clinic type, we landed on 6 templates covering the entire Atlas universe &mdash;
                            five clinical archetypes, plus one for the parent brand site.
                            Any newly acquired clinic maps to an archetype within the first week. The templates weren&apos;t rigid &mdash;
                            they were a shared structural skeleton with intentional flex points at the local level.
                        </p>
                    </div>

                    <AtlasTemplates />

                    {/* Phase 1 Outcomes */}
                    <div className="mt-20 border-t border-line pt-10">
                        <Badge>Phase 1 &mdash; Business Outcomes</Badge>
                        <p className="text-ink-muted text-sm mb-10 max-w-2xl">
                            Standardization wasn&apos;t glamorous. But better structure meant better crawlability, better UX, and a data model that could scale.
                        </p>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                            <StatCard value="&uarr; 41%" label="Organic search traffic increase within 6 months." icon={<TrendingUp size={18} className="text-ink" />} />
                            <StatCard value="&uarr; 16%" label="Booking conversion rate improvement." icon={<Target size={18} className="text-ink-faint" />} />
                            <StatCard value="&uarr; 74%" label="Pages successfully indexed by Google." icon={<Globe size={18} className="text-ink-faint" />} />
                            <StatCard value="100+" label="Clinics launched under the new architecture." icon={<Zap size={18} className="text-ink-faint" />} />
                        </div>
                        <p className="text-ink-ghost text-xs mt-6">Figures are internal metrics measured post-launch over the phase window.</p>
                    </div>
                </div>
            </section>

            {/* ================= PHASE 2 ================= */}
            <section id="phase-2" className="scroll-mt-24 bg-cream py-20 px-6">
                <div className="max-w-[1240px] mx-auto">

                    {/* Phase Divider */}
                    <div className="flex items-center gap-6 mb-14">
                        <div className="font-mono text-[11px] text-ink-ghost uppercase tracking-[0.04em] whitespace-nowrap">Phase 02</div>
                        <div className="h-px bg-surface-3 flex-grow"></div>
                        <div className="font-mono text-[11px] text-ink-ghost uppercase tracking-[0.04em] whitespace-nowrap">Relational CMS</div>
                    </div>

                    {/* Phase 02 Vector — relational data model: nodes → connected graph */}
                    <div className="overflow-x-auto my-6">
<svg className="w-full h-auto max-w-3xl min-w-[560px]" viewBox="0 0 400 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                            <radialGradient id="atlas-node-center" cx="50%" cy="50%" r="50%">
                                <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.5" />
                                <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
                            </radialGradient>
                            <filter id="atlas-cms-glow">
                                <feGaussianBlur stdDeviation="3" result="blur" />
                                <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
                            </filter>
                        </defs>
                        {/* Isolated copies — before */}
                        {[0, 1, 2].map((i) => (
                            <circle key={i} cx={18 + i * 22} cy={35} r="9"
                                fill="#ef4444" fillOpacity="0.16" stroke="#ef4444" strokeOpacity="0.65" strokeWidth="0.8" />
                        ))}
                        <text x="14" y="55" fontFamily="monospace" fontSize="6" fill="#101418" fillOpacity="0.82">3 copies</text>
                        <line x1="80" y1="15" x2="80" y2="60" stroke="#101418" strokeOpacity="0.16" strokeWidth="0.5" strokeDasharray="2 3" />
                        {/* Arrow */}
                        <line x1="88" y1="35" x2="120" y2="35" stroke="#3b82f6" strokeOpacity="0.78" strokeWidth="0.8" />
                        <polygon points="120,32 128,35 120,38" fill="#3b82f6" fillOpacity="0.78" />
                        {/* Central record */}
                        <circle cx="160" cy="35" r="14" fill="url(#atlas-node-center)" stroke="#3b82f6" strokeOpacity="0.85" strokeWidth="1.5" filter="url(#atlas-cms-glow)" />
                        <circle cx="160" cy="35" r="4" fill="#3b82f6" fillOpacity="0.85" />
                        <text x="160" y="64" textAnchor="middle" fontFamily="monospace" fontSize="7" fill="#101418" fillOpacity="0.82">1 RECORD</text>
                        {/* Lines to leaf nodes */}
                        {[[210, 15], [230, 35], [210, 55]].map(([nx, ny], i) => (
                            <line key={i} x1="174" y1="35" x2={nx} y2={ny}
                                stroke="#5E7000" strokeOpacity="0.52" strokeWidth="0.7" />
                        ))}
                        {/* Leaf nodes */}
                        {[[210, 15], [230, 35], [210, 55]].map(([nx, ny], i) => (
                            <circle key={i} cx={nx} cy={ny} r="8"
                                fill="#5E7000" fillOpacity="0.13" stroke="#5E7000" strokeOpacity="0.78" strokeWidth="0.8" />
                        ))}
                        <text x="220" y="72" textAnchor="middle" fontFamily="monospace" fontSize="7" fill="#5E7000" fillOpacity="1">cascades</text>
                        {/* Label stack */}
                        {[["SPEC", 260, 22], ["LOC", 292, 35], ["SVC", 260, 48]].map(([label, lx, ly]) => (
                            <text key={label} x={lx} y={ly} textAnchor="middle" fontFamily="monospace" fontSize="6" fill="#101418" fillOpacity="0.82">{label}</text>
                        ))}
                        {/* Benefit callout */}
                        <text x="350" y="28" textAnchor="middle" fontFamily="monospace" fontSize="8" fill="#5E7000" fillOpacity="1" filter="url(#atlas-cms-glow)">0</text>
                        <text x="350" y="40" textAnchor="middle" fontFamily="monospace" fontSize="6" fill="#101418" fillOpacity="0.82">duplicates</text>
                    </svg>
</div>

                    {/* Strategic Bet */}
                    <div className="max-w-3xl mb-14">
                        <Badge>The Strategic Bet</Badge>
                        <h2 className="font-display text-4xl md:text-5xl font-medium text-ink leading-tight mb-6 tracking-[-0.025em]">
                            Build vs. Buy.{" "}
                            <span className="text-ink-muted">Every off-the-shelf CMS failed the test.</span>
                        </h2>
                        <Reveal summary="Why a relational CMS, not a page-based one">
                            <p className="text-ink-muted text-base leading-relaxed mb-5">
                                Templates were live. But keeping them accurate across the whole network was impossible. A specialist practicing across three locations &mdash;
                                under the old system, their bio existed as three separate copy-paste entries. One email change meant three manual updates. Multiplied across hundreds of specialists, this was an SEO crisis &mdash; Google detected near-duplicate content at scale and penalized the entire domain.
                            </p>
                            <p className="text-ink-muted text-base leading-relaxed">
                                WordPress, Contentful, Webflow &mdash; none handled the relational complexity of a multi-tenant veterinary network.
                                The product call: <span className="text-ink font-medium">build a proprietary headless CMS</span> engineered for Atlas&apos;s operational model.
                            </p>
                        </Reveal>
                    </div>

                    {/* What I Said No To */}
                    <div className="border-t border-line pt-6 max-w-4xl mb-14 flex flex-col md:flex-row gap-4 md:gap-6">
                        <div className="text-ink-faint flex-shrink-0">
                            <AlertTriangle size={20} className="text-ink-faint" />
                        </div>
                        <div>
                            <h4 className="text-ink font-semibold mb-3">What I Said No To</h4>
                            <p className="text-ink-muted text-sm leading-relaxed">
                                Stakeholders wanted <span className="text-ink font-medium">per-clinic custom workflows</span> (unsustainable at that scale),
                                <span className="text-ink font-medium"> real-time chat integration</span> (6-month build, unclear adoption),
                                and <span className="text-ink font-medium">patient portal login</span> (compliance risk, out of scope for Phase 2).
                                Each cut went into the PRD&apos;s parking lot with the specific signal that would reopen it.
                            </p>
                        </div>
                    </div>

                    <img loading="lazy" decoding="async" src={Charcount} alt="Atlas Content Architecture" className="rounded-sm w-full border border-line mb-14" />

                    {/* CMS Architecture Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
                        <div className="border-t border-line pt-5 flex gap-4">
                            <div className="text-ink-faint flex-shrink-0">
                                <Database size={18} className="text-ink-faint" />
                            </div>
                            <div>
                                <h4 className="text-ink font-semibold text-sm mb-1">Singular Sources of Truth</h4>
                                <p className="text-ink-muted text-xs leading-relaxed">Every specialist, service, and location as a single data record. Update centrally, cascade instantly to every linked clinic page.</p>
                            </div>
                        </div>
                        <div className="border-t border-line pt-5 flex gap-4">
                            <div className="text-ink-faint flex-shrink-0">
                                <GitBranch size={18} className="text-ink-faint" />
                            </div>
                            <div>
                                <h4 className="text-ink font-semibold text-sm mb-1">Relational Content Linking</h4>
                                <p className="text-ink-muted text-xs leading-relaxed">CMS mapped relationships &mdash; specialists to certifications, services to locations. Google&apos;s schema finally understood Atlas as an interconnected ecosystem.</p>
                            </div>
                        </div>
                        <div className="border-t border-line pt-5 flex gap-4">
                            <div className="text-ink-faint flex-shrink-0">
                                <Blocks size={18} className="text-ink-faint" />
                            </div>
                            <div>
                                <h4 className="text-ink font-semibold text-sm mb-1">Block-Level Architecture</h4>
                                <p className="text-ink-muted text-xs leading-relaxed">Modular block system instead of rigid page forms. Clinics assemble pages from pre-approved blocks &mdash; doctor spotlights, service cards &mdash; without code.</p>
                            </div>
                        </div>
                        <div className="border-t border-line pt-5 flex gap-4">
                            <div className="text-ink-faint flex-shrink-0">
                                <Layers size={18} className="text-ink-faint" />
                            </div>
                            <div>
                                <h4 className="text-ink font-semibold text-sm mb-1">Parent-Child Hierarchy</h4>
                                <p className="text-ink-muted text-xs leading-relaxed">Multi-location groups get parent-child pages. Parent presents unified narrative; child locations inherit brand elements automatically.</p>
                            </div>
                        </div>
                    </div>

                    {/* Branding System */}
                    <div className="max-w-3xl mb-10">
                        <Badge>Product Decision &mdash; Branding System</Badge>
                        <h3 className="font-ui text-3xl font-medium text-ink mb-4">
                            Clinic-level theme customization.{" "}
                            <span className="text-ink-muted">Identity without chaos.</span>
                        </h3>
                        <p className="text-ink-muted text-base leading-relaxed">
                            Newly acquired clinics wanted to keep their legacy identity. The product call: let clinics adjust primary/secondary color palettes within the CMS.
                            The design system auto-mapped choices to WCAG-compliant shades &mdash; <span className="text-ink font-medium">branding freedom without breaking accessibility</span>.
                        </p>
                    </div>

                    {/* Phase 2 Outcomes */}
                    <div className="border-t border-line pt-10">
                        <Badge>Phase 2 &mdash; Business Outcomes</Badge>
                        <p className="text-ink-muted text-sm mb-10 max-w-2xl">
                            The relational CMS collapsed an operational nightmare into a manageable workflow and gave Google the structured data it needed.
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <StatCard value="45%" label="Reduction in user navigational friction via session analysis." icon={<TrendingUp size={18} className="text-ink" />} />
                            <StatCard value="Zero" label="Duplicate content penalties after canonicalization." icon={<CheckCircle2 size={18} className="text-ink-faint" />} />
                            <StatCard value="Hours" label="Time to integrate a newly acquired clinic." icon={<Zap size={18} className="text-ink-faint" />} />
                        </div>
                        <p className="text-ink-ghost text-xs mt-6">Figures are internal metrics measured post-launch over the phase window.</p>
                    </div>
                </div>
            </section>

            {/* ================= PHASE 3 ================= */}
            <section id="phase-3" className="scroll-mt-24 bg-surface py-20 px-6">
                <div className="max-w-[1240px] mx-auto">

                    {/* Phase Divider */}
                    <div className="flex items-center gap-6 mb-14">
                        <div className="font-mono text-[11px] text-ink-ghost uppercase tracking-[0.04em] whitespace-nowrap">Phase 03</div>
                        <div className="h-px bg-surface-3 flex-grow"></div>
                        <div className="font-mono text-[11px] text-ink-ghost uppercase tracking-[0.04em] whitespace-nowrap">0-to-1 Site Builder</div>
                    </div>

                    {/* Phase 03 Vector — sprint backlog clogged → self-serve builder */}
                    <div className="overflow-x-auto my-6">
<svg className="w-full h-auto max-w-3xl min-w-[560px]" viewBox="0 0 400 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                            <linearGradient id="atlas-p3-bar" x1="0" y1="0" x2="1" y2="0">
                                <stop offset="0%" stopColor="#ef4444" stopOpacity="0.3" />
                                <stop offset="100%" stopColor="#ef4444" stopOpacity="0.05" />
                            </linearGradient>
                            <linearGradient id="atlas-p3-win" x1="0" y1="0" x2="1" y2="0">
                                <stop offset="0%" stopColor="#5E7000" stopOpacity="0.3" />
                                <stop offset="100%" stopColor="#5E7000" stopOpacity="0.05" />
                            </linearGradient>
                            <filter id="atlas-p3-glow">
                                <feGaussianBlur stdDeviation="3" result="blur" />
                                <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
                            </filter>
                        </defs>
                        {/* Engineering queue — stacked tickets */}
                        {[0, 1, 2, 3, 4].map((i) => (
                            <rect key={i} x={8} y={8 + i * 13} width={70 - i * 5} height={9} rx="2"
                                fill="url(#atlas-p3-bar)" stroke="#ef4444" strokeOpacity={0.3 - i * 0.04} strokeWidth="0.7" />
                        ))}
                        <text x="40" y="76" textAnchor="middle" fontFamily="monospace" fontSize="7" fill="#101418" fillOpacity="0.82">eng queue</text>
                        {/* Arrow */}
                        <line x1="88" y1="40" x2="130" y2="40" stroke="#101418" strokeOpacity="0.52" strokeWidth="0.8" strokeDasharray="4 3" />
                        <polygon points="130,37 138,40 130,43" fill="#101418" fillOpacity="0.39" />
                        {/* Builder canvas */}
                        <rect x="145" y="12" width="110" height="56" rx="4" fill="none" stroke="#3b82f6" strokeOpacity="0.52" strokeWidth="0.8" />
                        {/* Drag blocks inside */}
                        {[[150, 18, 40, 10], [196, 18, 52, 10], [150, 32, 60, 10], [150, 46, 45, 10]].map(([x, y, w, h], i) => (
                            <rect key={i} x={x} y={y} width={w} height={h} rx="2"
                                fill="#3b82f6" fillOpacity="0.18" stroke="#3b82f6" strokeOpacity="0.52" strokeWidth="0.5" />
                        ))}
                        <text x="200" y="76" textAnchor="middle" fontFamily="monospace" fontSize="7" fill="#101418" fillOpacity="0.82">no-code builder</text>
                        {/* Arrow to outcome */}
                        <line x1="258" y1="40" x2="292" y2="40" stroke="#5E7000" strokeOpacity="0.78" strokeWidth="0.8" />
                        <polygon points="292,37 300,40 292,43" fill="#5E7000" fillOpacity="0.78" />
                        {/* Outcome: 0 tickets */}
                        <circle cx="330" cy="40" r="22" fill="url(#atlas-p3-win)" stroke="#5E7000" strokeOpacity="0.85" strokeWidth="1.2" filter="url(#atlas-p3-glow)" />
                        <text x="330" y="37" textAnchor="middle" fontFamily="monospace" fontSize="12" fill="#5E7000" fillOpacity="1">0</text>
                        <text x="330" y="49" textAnchor="middle" fontFamily="monospace" fontSize="6" fill="#101418" fillOpacity="0.82">tickets</text>
                        <text x="330" y="76" textAnchor="middle" fontFamily="monospace" fontSize="7" fill="#5E7000" fillOpacity="1">100% reduction</text>
                    </svg>
</div>

                    {/* Strategic Bet */}
                    <div className="max-w-3xl mb-14">
                        <Badge>The Strategic Bet</Badge>
                        <h2 className="font-display text-4xl md:text-5xl font-medium text-ink leading-tight mb-6 tracking-[-0.025em]">
                            Templates handled 90%.{" "}
                            <span className="text-ink-muted">The 10% was killing engineering.</span>
                        </h2>
                        <Reveal summary="Why a no-code builder was the right third phase">
                            <p className="text-ink-muted text-base leading-relaxed mb-5">
                                Phase 2 gave clinic teams content independence. But as Atlas grew, so did requests outside the framework &mdash;
                                community vaccination drives, new specialist landing pages, holiday hours. Every request landed in the engineering sprint queue.
                                Turnaround was days, sometimes weeks.
                            </p>
                            <p className="text-ink-muted text-base leading-relaxed">
                                The product call: build a <span className="mark text-ink font-medium">0-to-1 drag-and-drop site builder</span> natively integrated with the CMS.
                                Regional managers could build and publish custom pages &mdash; zero IT approval required. The design system enforced brand and accessibility rules invisibly.
                            </p>
                        </Reveal>
                    </div>

                    <img loading="lazy" decoding="async" src={Sitebuilder} alt="Atlas No-Code Site Builder" className="rounded-sm w-full border border-line mb-14" />

                    {/* Builder Product Decisions */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
                        <div className="border-t border-line pt-5 flex gap-4">
                            <div className="text-ink-faint flex-shrink-0">
                                <Shield size={18} className="text-ink-faint" />
                            </div>
                            <div>
                                <h4 className="text-ink font-semibold text-sm mb-1">Invisible Constraints</h4>
                                <p className="text-ink-muted text-xs leading-relaxed">Every block pre-governed by the design system. Managers choose layout and content &mdash; not colors, not typography. Creative freedom with zero brand violations.</p>
                            </div>
                        </div>
                        <div className="border-t border-line pt-5 flex gap-4">
                            <div className="text-ink-faint flex-shrink-0">
                                <Database size={18} className="text-ink-faint" />
                            </div>
                            <div>
                                <h4 className="text-ink font-semibold text-sm mb-1">Relational Components</h4>
                                <p className="text-ink-muted text-xs leading-relaxed">Drop in a &ldquo;Doctor Card&rdquo; &mdash; photo, bio, credentials auto-populate from the central record. Same relational layer powering the ecosystem.</p>
                            </div>
                        </div>
                    </div>

                    <img loading="lazy" decoding="async" src={Templatemanager} alt="Atlas Template Manager" className="rounded-sm w-full border border-line mb-14" />

                    {/* What didn't work */}
                    <div className="mb-14 border-l-2 border-line-strong pl-5 max-w-3xl">
                        <p className="font-mono text-ink-ghost text-[11px] uppercase tracking-[0.04em] mb-2">What didn&apos;t work first</p>
                        <p className="text-ink-muted text-sm leading-relaxed">
                            First version of the builder gave managers full section reordering. Result: pages with CTAs buried below the fold and hero sections mid-page.
                            Iterated: switched to <span className="text-ink font-medium">fixed structural zones with flexible content blocks inside them</span>. Layout integrity preserved, creative freedom maintained.
                        </p>
                    </div>

                    {/* Phase 3 Outcomes */}
                    <div className="border-t border-line pt-10">
                        <Badge>Phase 3 &mdash; Business Outcomes</Badge>
                        <p className="text-ink-muted text-sm mb-10 max-w-2xl">
                            The site builder changed the power dynamic between central IT and local clinic teams. Marketing finally moved at the speed of marketing.
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <StatCard value="~0" label="Engineering tickets for routine custom pages, once teams self-served." icon={<CheckCircle2 size={18} className="text-ink" />} />
                            <StatCard value="Hours" label="Time to launch a custom marketing campaign." icon={<Zap size={18} className="text-ink-faint" />} />
                            <StatCard value="Zero" label="Brand or accessibility breakages across 50+ pages." icon={<Shield size={18} className="text-ink-faint" />} />
                        </div>
                        <p className="text-ink-ghost text-xs mt-6">Figures are internal metrics measured post-launch over the phase window.</p>
                    </div>
                </div>
            </section>

            {/* ================= CLOSING ================= */}
            <section id="reflection" className="scroll-mt-24 bg-cream py-20 px-6">
                <div className="max-w-[1240px] mx-auto">
                    <div className="max-w-3xl">
                        <Badge>The Real Story</Badge>
                        <h2 className="font-display text-4xl md:text-5xl font-medium text-ink leading-tight mb-8 tracking-[-0.025em]">
                            The layout was never the decision.{" "}
                            <span className="text-ink-muted">The data model was.</span>
                        </h2>
                        <p className="text-ink-muted text-base leading-relaxed mb-5">
                            The most impactful decision wasn&apos;t a layout &mdash; it was the data architecture.
                            Making every specialist, service and location a relational node instead of a static page
                            is what made the CMS possible and what gave the site builder its power.
                        </p>
                        <p className="text-ink-muted text-base leading-relaxed mb-5">
                            The real test came afterwards. The same template model and content architecture were{" "}
                            <span className="text-ink font-medium">reused for a larger network</span> &mdash;
                            without redesigning the system. A structure that only fits the network it was drawn
                            for isn&apos;t architecture; it&apos;s a template. This one held.
                        </p>
                        <p className="text-ink-muted text-base leading-relaxed">
                            Three phases. I wrote the design specs, defined the phased rollout, worked with
                            engineering through delivery, and shipped the design across all of them &mdash; which is
                            what made 130 clinics feel like one ecosystem, and made the next network possible.
                        </p>
                    </div>
                </div>
            </section>

            {/* ================= NEXT CASE STUDY ================= */}
            <NextCase to="/poppins" title="Poppins: A conversational finance app for iOS" />
            </main>
            <Footer />
        </div>
    );
};
export default AtlasEcosystem;
