import Link from "next/link";

/* ─────────────────────────────────────────────────────────
   VERSION 10 — SWISS / INTERNATIONAL TYPOGRAPHIC STYLE
   Inspired by Josef Müller-Brockmann, grid authority,
   type AS the design. Every line is deliberate.
   ───────────────────────────────────────────────────────── */

/* ── Helper: Section Header with giant typographic number ── */
function SectionHeader({ number, title }: { number: string; title: string }) {
  return (
    <div className="relative mb-16">
      <span
        className="absolute -top-8 -left-4 text-[12rem] font-bold leading-none text-[#f0f0f0] select-none pointer-events-none"
        style={{ fontFamily: "var(--font-bebas-neue)" }}
      >
        {number}
      </span>
      <div className="relative">
        <div className="h-px bg-black mb-4" />
        <h2
          className="text-xs tracking-[0.3em] uppercase text-[#333]"
          style={{ fontFamily: "var(--font-barlow)" }}
        >
          {title}
        </h2>
      </div>
    </div>
  );
}

/* ── Helper: Image / visual placeholder ── */
function Placeholder({ label, className }: { label: string; className?: string }) {
  return (
    <div className={`flex items-center justify-center bg-[#f5f5f5] ${className || ""}`}>
      <span className="text-xs tracking-[0.2em] uppercase text-[#999]">{label}</span>
    </div>
  );
}

/* ── Helper: Red accent block (pure Swiss design element) ── */
function RedBlock({ className }: { className?: string }) {
  return <div className={`bg-[#ff0000] ${className || ""}`} />;
}

/* ── Helper: Grid line (horizontal rule) ── */
function Rule({ className }: { className?: string }) {
  return <div className={`h-px bg-black ${className || ""}`} />;
}

/* ── Project card ── */
function ProjectCard({
  title,
  description,
  tags,
  index,
}: {
  title: string;
  description: string;
  tags: string[];
  index: number;
}) {
  return (
    <div className="animate-fade-up group" style={{ animationDelay: `${index * 100}ms` }}>
      <div className="border-t border-black pt-6 pb-8">
        <div className="flex items-start gap-4 mb-4">
          <RedBlock className="w-2 h-2 mt-2 shrink-0" />
          <h3
            className="text-2xl tracking-tight text-black"
            style={{ fontFamily: "var(--font-bebas-neue)" }}
          >
            {title}
          </h3>
        </div>
        <p
          className="text-sm leading-relaxed text-[#333] ml-6 mb-4"
          style={{ fontFamily: "var(--font-barlow)" }}
        >
          {description}
        </p>
        <div className="flex flex-wrap gap-3 ml-6">
          {tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] tracking-[0.2em] uppercase text-[#666] border border-[#ddd] px-3 py-1"
              style={{ fontFamily: "var(--font-barlow)" }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Service item ── */
function ServiceItem({
  title,
  description,
  index,
}: {
  title: string;
  description: string;
  index: number;
}) {
  return (
    <div className="animate-fade-up flex gap-5" style={{ animationDelay: `${index * 80}ms` }}>
      <div className="mt-[7px] shrink-0">
        <div className="w-3 h-3 bg-[#ff0000]" />
      </div>
      <div>
        <h3
          className="text-lg tracking-tight text-black mb-1"
          style={{ fontFamily: "var(--font-bebas-neue)" }}
        >
          {title}
        </h3>
        <p
          className="text-sm leading-relaxed text-[#555]"
          style={{ fontFamily: "var(--font-barlow)" }}
        >
          {description}
        </p>
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════════════════════
   PAGE COMPONENT
   ════════════════════════════════════════════════════════════ */

export default function SwissTypographicPage() {
  const projects = [
    {
      title: "AI Research Agent",
      description:
        "Autonomous research agent that ingests, summarizes, and synthesizes academic papers using multi-step retrieval and LLM reasoning chains.",
      tags: ["LLM", "RAG", "Agents", "Python"],
    },
    {
      title: "Neural Search Platform",
      description:
        "Semantic search engine built on vector embeddings with real-time indexing, hybrid BM25 + dense retrieval, and sub-100ms query latency.",
      tags: ["Embeddings", "Search", "TypeScript", "Rust"],
    },
    {
      title: "Predictive Analytics Dashboard",
      description:
        "End-to-end ML pipeline delivering forecasting models through an interactive dashboard with automated retraining and drift detection.",
      tags: ["ML Ops", "React", "Python", "AWS"],
    },
    {
      title: "Conversational AI Framework",
      description:
        "Modular framework for building production-grade conversational assistants with tool use, memory persistence, and evaluation harnesses.",
      tags: ["NLP", "Agents", "Open Source", "TypeScript"],
    },
  ];

  const services = [
    {
      title: "AI Strategy & Architecture",
      description:
        "Technical roadmaps for integrating large language models and machine learning systems into your product. From proof-of-concept to production deployment.",
    },
    {
      title: "LLM Application Development",
      description:
        "Custom-built AI applications — RAG pipelines, agent systems, fine-tuning workflows, and evaluation frameworks tailored to your domain.",
    },
    {
      title: "Technical Due Diligence",
      description:
        "Independent assessment of AI/ML systems for investors and leadership teams. Architecture reviews, capability audits, and risk analysis.",
    },
    {
      title: "Team Augmentation & Mentoring",
      description:
        "Embedded engineering support for teams building AI-first products. Hands-on code, architecture guidance, and knowledge transfer.",
    },
    {
      title: "Workshop & Training Programs",
      description:
        "Structured programs covering LLM fundamentals, prompt engineering, agent design patterns, and production ML best practices.",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-black" style={{ fontFamily: "var(--font-barlow)" }}>
      {/* ── Grid overlay (subtle structural lines) ── */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-[0.03]">
        <div className="h-full max-w-7xl mx-auto grid grid-cols-12">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="border-l border-black last:border-r" />
          ))}
        </div>
      </div>

      {/* ── Content layer ── */}
      <div className="relative z-10">
        {/* ════════════════════════════════════════════════
            NAVIGATION BAR
            ════════════════════════════════════════════════ */}
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
            <div className="flex items-center justify-between h-14 border-b border-black">
              <Link
                href="/"
                className="text-[10px] tracking-[0.3em] uppercase text-[#333] hover:text-[#ff0000] transition-colors"
                style={{ fontFamily: "var(--font-barlow)" }}
              >
                &larr; Back
              </Link>
              <span
                className="text-[10px] tracking-[0.3em] uppercase text-[#999]"
                style={{ fontFamily: "var(--font-barlow)" }}
              >
                Version 10 &mdash; Swiss Typographic
              </span>
            </div>
          </div>
        </nav>

        {/* ════════════════════════════════════════════════
            01 — HERO
            Massive "METHKAL" filling viewport width.
            Red accent block. Role in smaller Barlow type.
            ════════════════════════════════════════════════ */}
        <section className="min-h-screen flex flex-col justify-center pt-14">
          <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 w-full">
            {/* Top rule */}
            <Rule className="mb-8" />

            {/* Compact info row */}
            <div className="flex items-center gap-6 mb-8 animate-fade-up">
              <RedBlock className="w-10 h-10 shrink-0" />
              <div>
                <p
                  className="text-[10px] tracking-[0.4em] uppercase text-[#999] mb-1"
                  style={{ fontFamily: "var(--font-barlow)" }}
                >
                  Software Engineer &amp; AI Consultant
                </p>
                <p
                  className="text-[10px] tracking-[0.25em] uppercase text-[#ccc]"
                  style={{ fontFamily: "var(--font-barlow)" }}
                >
                  Building intelligent systems
                </p>
              </div>
            </div>

            {/* THE NAME — viewport-dominant typography */}
            <div className="animate-fade-up" style={{ animationDelay: "150ms" }}>
              <h1
                className="text-[clamp(5rem,18vw,16rem)] leading-[0.85] tracking-tight text-black -ml-2"
                style={{ fontFamily: "var(--font-bebas-neue)" }}
              >
                METH
                <br />
                <span className="flex items-center">
                  KAL
                  <RedBlock className="w-6 h-6 md:w-10 md:h-10 ml-4 inline-block shrink-0" />
                </span>
              </h1>
            </div>

            {/* Sub-info */}
            <div
              className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-up"
              style={{ animationDelay: "300ms" }}
            >
              <div className="md:col-span-1">
                <Rule className="mb-4" />
                <p className="text-[10px] tracking-[0.3em] uppercase text-[#999]">
                  AI &middot; Engineering &middot; Consultancy
                </p>
              </div>
              <div className="md:col-span-1">
                <Rule className="mb-4" />
                <p className="text-[10px] tracking-[0.3em] uppercase text-[#999]">
                  Newsletter &middot; Projects &middot; Research
                </p>
              </div>
              <div className="md:col-span-1">
                <Rule className="mb-4" />
                <p className="text-[10px] tracking-[0.3em] uppercase text-[#999]">
                  Available for Select Engagements
                </p>
              </div>
            </div>

            {/* Bottom rule */}
            <Rule className="mt-16" />
          </div>

          {/* Scroll indicator */}
          <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 w-full mt-auto pb-8">
            <p
              className="text-[10px] tracking-[0.3em] uppercase text-[#ccc] animate-fade-up"
              style={{ animationDelay: "500ms" }}
            >
              Scroll &darr;
            </p>
          </div>
        </section>

        {/* ════════════════════════════════════════════════
            02 — ABOUT
            Asymmetric two-column layout. Giant "01".
            ════════════════════════════════════════════════ */}
        <section className="py-32">
          <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
              {/* Left — narrow info column */}
              <div className="md:col-span-4 lg:col-span-3">
                <SectionHeader number="01" title="About" />
                <Placeholder label="Portrait" className="w-full aspect-[3/4] mt-12" />
              </div>

              {/* Right — wide content column */}
              <div className="md:col-span-8 lg:col-span-9 md:pt-24">
                <div className="animate-fade-up">
                  <Rule className="mb-8" />
                  <p
                    className="text-3xl md:text-4xl leading-tight tracking-tight text-black mb-8"
                    style={{ fontFamily: "var(--font-bebas-neue)" }}
                  >
                    I build systems that think.
                  </p>
                  <div className="space-y-5 max-w-2xl">
                    <p className="text-sm leading-relaxed text-[#333]">
                      I am a software engineer specializing in artificial intelligence — from large
                      language models and autonomous agents to production ML infrastructure. My work
                      sits at the intersection of rigorous engineering and frontier AI research.
                    </p>
                    <p className="text-sm leading-relaxed text-[#333]">
                      Through consultancy, I help organizations navigate the complexity of adopting
                      AI at scale. Through my newsletter, I distill the signal from the noise in a
                      fast-moving field. Through my projects, I push the boundary of what
                      intelligent software can do.
                    </p>
                    <p className="text-sm leading-relaxed text-[#333]">
                      My approach is grounded in precision: clean architectures, measurable outcomes,
                      and systems designed to endure. No hype — only what works.
                    </p>
                  </div>

                  {/* Stats row */}
                  <div className="grid grid-cols-3 gap-6 mt-12">
                    {[
                      { value: "8+", label: "Years in Software" },
                      { value: "30+", label: "AI Projects Shipped" },
                      { value: "5K+", label: "Newsletter Readers" },
                    ].map((stat) => (
                      <div key={stat.label}>
                        <Rule className="mb-3" />
                        <p
                          className="text-4xl tracking-tight text-black mb-1"
                          style={{ fontFamily: "var(--font-bebas-neue)" }}
                        >
                          {stat.value}
                        </p>
                        <p className="text-[10px] tracking-[0.2em] uppercase text-[#999]">
                          {stat.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════════════════
            03 — PROJECTS
            Strict grid. Red accent dots. Giant "02".
            ════════════════════════════════════════════════ */}
        <section className="py-32 bg-white">
          <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
              {/* Left column */}
              <div className="md:col-span-4 lg:col-span-3">
                <SectionHeader number="02" title="Projects" />
                <p className="text-sm leading-relaxed text-[#555] mt-12 max-w-xs">
                  Selected work across autonomous agents, search systems, ML infrastructure, and
                  open-source tooling.
                </p>
                <RedBlock className="w-full h-1 mt-8" />
              </div>

              {/* Right column — project cards */}
              <div className="md:col-span-8 lg:col-span-9 md:pt-24">
                <div className="space-y-2">
                  {projects.map((project, i) => (
                    <ProjectCard
                      key={project.title}
                      title={project.title}
                      description={project.description}
                      tags={project.tags}
                      index={i}
                    />
                  ))}
                </div>

                {/* Project visuals grid */}
                <div className="grid grid-cols-2 gap-4 mt-12">
                  <Placeholder label="Project Visual 01" className="aspect-[4/3]" />
                  <Placeholder label="Project Visual 02" className="aspect-[4/3]" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════════════════
            04 — SERVICES
            Clean list. Red square bullets. Giant "03".
            ════════════════════════════════════════════════ */}
        <section className="py-32">
          <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
              {/* Left column */}
              <div className="md:col-span-4 lg:col-span-3">
                <SectionHeader number="03" title="Services" />
                <div className="mt-12 space-y-3">
                  <p className="text-sm text-[#555] leading-relaxed max-w-xs">
                    I work with startups, scale-ups, and enterprise teams building AI-first
                    products. Engagements range from strategic advisory to hands-on engineering.
                  </p>
                </div>
              </div>

              {/* Right column — service items */}
              <div className="md:col-span-8 lg:col-span-9 md:pt-24">
                <Rule className="mb-10" />
                <div className="space-y-8">
                  {services.map((service, i) => (
                    <ServiceItem
                      key={service.title}
                      title={service.title}
                      description={service.description}
                      index={i}
                    />
                  ))}
                </div>

                {/* Pricing note */}
                <div className="mt-16 border-t border-black pt-6">
                  <div className="flex items-start gap-4">
                    <RedBlock className="w-2 h-8 mt-1 shrink-0" />
                    <div>
                      <p
                        className="text-lg tracking-tight text-black mb-1"
                        style={{ fontFamily: "var(--font-bebas-neue)" }}
                      >
                        Engagement Models
                      </p>
                      <p className="text-sm text-[#555] max-w-lg">
                        Project-based, retainer, or embedded team arrangements. All engagements
                        begin with a structured discovery phase. Reach out to discuss scope and
                        availability.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════════════════
            05 — NEWSLETTER
            Clean input. Red submit. Giant "04". Strict alignment.
            ════════════════════════════════════════════════ */}
        <section className="py-32 bg-[#f5f5f5]">
          <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
              {/* Left column */}
              <div className="md:col-span-4 lg:col-span-3">
                <SectionHeader number="04" title="Newsletter" />
              </div>

              {/* Right column */}
              <div className="md:col-span-8 lg:col-span-9 md:pt-24">
                <div className="animate-fade-up">
                  <Rule className="mb-8" />
                  <p
                    className="text-3xl md:text-4xl tracking-tight text-black mb-4"
                    style={{ fontFamily: "var(--font-bebas-neue)" }}
                  >
                    The Signal
                  </p>
                  <p className="text-sm leading-relaxed text-[#555] max-w-lg mb-10">
                    A curated newsletter on artificial intelligence — cutting through hype to deliver
                    what matters. Research breakdowns, engineering insights, and strategic
                    perspectives on the future of AI. Published weekly.
                  </p>

                  {/* Subscribe form */}
                  <div className="max-w-xl">
                    <div className="flex flex-col sm:flex-row gap-3">
                      <input
                        type="email"
                        placeholder="Your email address"
                        className="flex-1 bg-white border border-black px-5 py-3 text-sm tracking-wide text-black placeholder:text-[#bbb] focus:outline-none focus:ring-1 focus:ring-[#ff0000]"
                        style={{ fontFamily: "var(--font-barlow)" }}
                      />
                      <button
                        type="button"
                        className="bg-[#ff0000] text-white px-8 py-3 text-xs tracking-[0.3em] uppercase hover:bg-[#cc0000] transition-colors shrink-0"
                        style={{ fontFamily: "var(--font-barlow)" }}
                      >
                        Subscribe
                      </button>
                    </div>
                    <p className="text-[10px] tracking-[0.15em] text-[#999] mt-3 uppercase">
                      No spam. Unsubscribe anytime. Join 5,000+ readers.
                    </p>
                  </div>

                  {/* Recent topics */}
                  <div className="mt-14">
                    <Rule className="mb-4" />
                    <p
                      className="text-xs tracking-[0.3em] uppercase text-[#333] mb-6"
                      style={{ fontFamily: "var(--font-barlow)" }}
                    >
                      Recent Topics
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {[
                        "Reasoning Models & Chain-of-Thought Scaling",
                        "Building Production RAG Pipelines",
                        "The Case for Smaller, Specialized Models",
                        "Agent Architectures That Actually Work",
                      ].map((topic) => (
                        <div key={topic} className="flex items-start gap-3">
                          <RedBlock className="w-1.5 h-1.5 mt-[6px] shrink-0" />
                          <p className="text-sm text-[#555]">{topic}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════════════════
            06 — CONTACT
            Essential info only. Final red accent block.
            Giant "05". Strict grid.
            ════════════════════════════════════════════════ */}
        <section className="py-32">
          <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
              {/* Left column */}
              <div className="md:col-span-4 lg:col-span-3">
                <SectionHeader number="05" title="Contact" />
                <RedBlock className="w-16 h-16 mt-12" />
              </div>

              {/* Right column */}
              <div className="md:col-span-8 lg:col-span-9 md:pt-24">
                <div className="animate-fade-up">
                  <Rule className="mb-8" />
                  <p
                    className="text-3xl md:text-4xl tracking-tight text-black mb-4"
                    style={{ fontFamily: "var(--font-bebas-neue)" }}
                  >
                    Let&apos;s Build Something
                  </p>
                  <p className="text-sm leading-relaxed text-[#555] max-w-lg mb-12">
                    Interested in working together? I am selective about engagements to ensure
                    maximum impact. Reach out with details about your project and timeline.
                  </p>

                  {/* Contact grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    {[
                      { label: "Email", value: "hello@methkal.dev", href: "mailto:hello@methkal.dev" },
                      { label: "GitHub", value: "github.com/methkal", href: "https://github.com/methkal" },
                      { label: "LinkedIn", value: "linkedin.com/in/methkal", href: "https://linkedin.com/in/methkal" },
                      { label: "Twitter / X", value: "@methkal", href: "https://x.com/methkal" },
                    ].map((item) => (
                      <div key={item.label}>
                        <Rule className="mb-3" />
                        <p className="text-[10px] tracking-[0.3em] uppercase text-[#999] mb-2">
                          {item.label}
                        </p>
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-black hover:text-[#ff0000] transition-colors"
                        >
                          {item.value}
                        </a>
                      </div>
                    ))}
                  </div>

                  {/* Availability */}
                  <div className="mt-16">
                    <Rule className="mb-4" />
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-[#ff0000] rounded-full animate-pulse" />
                      <p className="text-[10px] tracking-[0.3em] uppercase text-[#333]">
                        Currently accepting new engagements &mdash; Q1 2026
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════════════════
            FOOTER
            Minimal. Precise. Final grid.
            ════════════════════════════════════════════════ */}
        <footer className="py-16 bg-black text-white">
          <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
            {/* Top rule in white */}
            <div className="h-px bg-white/20 mb-12" />

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
              {/* Name block */}
              <div className="md:col-span-6">
                <p
                  className="text-6xl md:text-8xl tracking-tight leading-none text-white/10"
                  style={{ fontFamily: "var(--font-bebas-neue)" }}
                >
                  METHKAL
                </p>
              </div>

              {/* Info block */}
              <div className="md:col-span-3">
                <p className="text-[10px] tracking-[0.3em] uppercase text-white/40 mb-3">
                  Navigation
                </p>
                {["About", "Projects", "Services", "Newsletter", "Contact"].map((item) => (
                  <p key={item} className="text-xs text-white/60 mb-1.5 hover:text-[#ff0000] transition-colors cursor-pointer">
                    {item}
                  </p>
                ))}
              </div>

              <div className="md:col-span-3">
                <p className="text-[10px] tracking-[0.3em] uppercase text-white/40 mb-3">
                  Connect
                </p>
                <p className="text-xs text-white/60 mb-1.5">hello@methkal.dev</p>
                <p className="text-xs text-white/60 mb-1.5">GitHub</p>
                <p className="text-xs text-white/60 mb-1.5">LinkedIn</p>
                <p className="text-xs text-white/60 mb-1.5">Twitter / X</p>
              </div>
            </div>

            {/* Bottom bar */}
            <div className="h-px bg-white/20 mt-12 mb-6" />
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <p className="text-[10px] tracking-[0.2em] uppercase text-white/30">
                &copy; {new Date().getFullYear()} Methkal. All rights reserved.
              </p>
              <div className="flex items-center gap-3">
                <RedBlock className="w-4 h-1" />
                <p className="text-[10px] tracking-[0.2em] uppercase text-white/30">
                  Swiss Typographic Style
                </p>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
