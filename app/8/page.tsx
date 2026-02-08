import Link from "next/link";

/* ================================================================
   UTILITY COMPONENTS
   ================================================================ */

function TechCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`relative bg-[#1e1e1e] p-6 ${className || ""}`}>
      <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-[#3b82f6]/50" />
      <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-[#3b82f6]/50" />
      <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-[#3b82f6]/50" />
      <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-[#3b82f6]/50" />
      {children}
    </div>
  );
}

function Placeholder({
  label,
  className,
}: {
  label: string;
  className?: string;
}) {
  return (
    <div
      className={`flex items-center justify-center bg-[#1a1a1a] border border-[#3b82f6]/20 ${className || ""}`}
    >
      <span className="text-xs tracking-widest uppercase text-[#3b82f6]/40 font-mono">
        [{label}]
      </span>
    </div>
  );
}

function SectionLabel({ id, title }: { id: string; title: string }) {
  return (
    <div className="flex items-center gap-3 mb-8">
      <span
        className="text-[10px] tracking-[0.3em] text-[#3b82f6]/60 uppercase"
        style={{ fontFamily: "var(--font-ibm-plex-mono)" }}
      >
        {id}
      </span>
      <div className="h-px flex-1 bg-[#3b82f6]/10" />
      <h2
        className="text-xl tracking-[0.15em] uppercase text-[#9ca3af]"
        style={{ fontFamily: "var(--font-chakra-petch)" }}
      >
        {title}
      </h2>
      <div className="h-px flex-1 bg-[#3b82f6]/10" />
    </div>
  );
}

function StatusDot({ active = true }: { active?: boolean }) {
  return (
    <span
      className={`inline-block w-1.5 h-1.5 rounded-full ${active ? "bg-green-500" : "bg-[#6b7280]"}`}
    />
  );
}

function DataRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-[#3b82f6]/5">
      <span
        className="text-[11px] tracking-[0.2em] uppercase text-[#6b7280]"
        style={{ fontFamily: "var(--font-ibm-plex-mono)" }}
      >
        {label}
      </span>
      <span
        className="text-sm text-[#9ca3af]"
        style={{ fontFamily: "var(--font-ibm-plex-mono)" }}
      >
        {value}
      </span>
    </div>
  );
}

/* ================================================================
   PAGE COMPONENT
   ================================================================ */

export default function DarkIndustrialPage() {
  return (
    <div
      className="min-h-screen bg-[#121212] text-[#9ca3af] selection:bg-[#3b82f6] selection:text-white"
      style={{
        fontFamily: "var(--font-ibm-plex-mono)",
        backgroundImage:
          "linear-gradient(rgba(59,130,246,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.03) 1px, transparent 1px)",
        backgroundSize: "40px 40px",
      }}
    >
      {/* ============================================================
          NAVIGATION BAR
          ============================================================ */}
      <div className="border-b border-[#3b82f6]/10 px-6 py-3 flex items-center justify-between">
        <Link
          href="/"
          className="text-xs tracking-[0.2em] uppercase text-[#3b82f6] hover:text-[#3b82f6]/70 transition-colors"
          style={{ fontFamily: "var(--font-ibm-plex-mono)" }}
        >
          &larr; BACK
        </Link>
        <div className="flex items-center gap-4">
          <span className="text-[10px] tracking-[0.2em] text-[#6b7280] hidden sm:inline">
            SYS.STATUS:
          </span>
          <StatusDot active />
          <span className="text-[10px] tracking-[0.2em] text-green-500/70 hidden sm:inline">
            ONLINE
          </span>
        </div>
      </div>

      {/* ============================================================
          HERO SECTION
          ============================================================ */}
      <section className="px-6 py-20 md:py-32 max-w-5xl mx-auto animate-fade-up">
        <div className="grid md:grid-cols-[1fr_auto] gap-12 items-start">
          <div>
            {/* Coordinates line */}
            <div className="flex items-center gap-3 mb-6">
              <StatusDot active />
              <span
                className="text-[10px] tracking-[0.3em] text-[#6b7280] uppercase"
                style={{ fontFamily: "var(--font-ibm-plex-mono)" }}
              >
                LOC_00.00 // ACTIVE INSTANCE
              </span>
            </div>

            {/* Name */}
            <h1
              className="text-5xl md:text-7xl font-bold tracking-tight text-white leading-none mb-2"
              style={{ fontFamily: "var(--font-chakra-petch)" }}
            >
              METHKAL
            </h1>
            <div className="h-px w-24 bg-[#3b82f6]/50 mb-6" />

            {/* Subtitle */}
            <p
              className="text-sm tracking-[0.15em] text-[#6b7280] uppercase mb-8 max-w-md"
              style={{ fontFamily: "var(--font-ibm-plex-mono)" }}
            >
              Software Engineer // AI Specialist // Systems Architect
            </p>

            {/* Status readout */}
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-[#3b82f6]/40">&#9632;</span>
                <span className="text-[11px] tracking-[0.15em] text-[#6b7280]">
                  FIELD: Artificial Intelligence &amp; Software Engineering
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-[#3b82f6]/40">&#9632;</span>
                <span className="text-[11px] tracking-[0.15em] text-[#6b7280]">
                  MODE: Consultancy &amp; Product Development
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-[#3b82f6]/40">&#9632;</span>
                <span className="text-[11px] tracking-[0.15em] text-[#6b7280]">
                  OUTPUT: AI Projects, Newsletter, Advisory
                </span>
              </div>
            </div>
          </div>

          {/* Hero visual placeholder */}
          <Placeholder label="IDENT_IMG" className="w-48 h-48 hidden md:flex" />
        </div>
      </section>

      {/* ============================================================
          ABOUT / DATA READOUT
          ============================================================ */}
      <section className="px-6 py-16 max-w-5xl mx-auto animate-fade-up">
        <SectionLabel id="SECTION_01" title="About" />

        <div className="grid md:grid-cols-2 gap-8">
          <TechCard>
            <div className="flex items-center gap-2 mb-4">
              <StatusDot active />
              <span
                className="text-[10px] tracking-[0.3em] uppercase text-[#3b82f6]/60"
                style={{ fontFamily: "var(--font-ibm-plex-mono)" }}
              >
                PROFILE_DATA
              </span>
            </div>
            <DataRow label="DESIGNATION" value="Software Engineer" />
            <DataRow label="SPECIALIZATION" value="Artificial Intelligence" />
            <DataRow label="OPERATION_MODE" value="Consultancy + Build" />
            <DataRow label="STATUS" value="Active" />
            <DataRow label="AVAILABILITY" value="Open" />
          </TechCard>

          <TechCard>
            <div className="flex items-center gap-2 mb-4">
              <StatusDot active />
              <span
                className="text-[10px] tracking-[0.3em] uppercase text-[#3b82f6]/60"
                style={{ fontFamily: "var(--font-ibm-plex-mono)" }}
              >
                BIO_READOUT
              </span>
            </div>
            <p
              className="text-sm leading-relaxed text-[#9ca3af] mb-4"
              style={{ fontFamily: "var(--font-ibm-plex-mono)" }}
            >
              I build intelligent systems at the intersection of software
              engineering and artificial intelligence. My work spans from
              architecting AI-powered products to advising organizations on
              their AI strategy and implementation.
            </p>
            <p
              className="text-sm leading-relaxed text-[#9ca3af]"
              style={{ fontFamily: "var(--font-ibm-plex-mono)" }}
            >
              Through my newsletter and open-source projects, I share
              insights on emerging AI technologies, engineering best
              practices, and the systems-level thinking required to ship
              production-grade AI.
            </p>
          </TechCard>
        </div>
      </section>

      {/* ============================================================
          PROJECTS
          ============================================================ */}
      <section className="px-6 py-16 max-w-5xl mx-auto animate-fade-up">
        <SectionLabel id="SECTION_02" title="Projects" />

        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              id: "PRJ_001",
              name: "AI Agent Framework",
              desc: "Modular framework for building autonomous AI agents with tool-use capabilities and memory systems.",
              status: "ACTIVE",
              statusActive: true,
              tags: ["LLM", "AGENTS", "PYTHON"],
            },
            {
              id: "PRJ_002",
              name: "Neural Search Engine",
              desc: "Semantic search infrastructure powered by vector embeddings and retrieval-augmented generation.",
              status: "ACTIVE",
              statusActive: true,
              tags: ["RAG", "VECTORS", "SEARCH"],
            },
            {
              id: "PRJ_003",
              name: "ML Pipeline Orchestrator",
              desc: "End-to-end machine learning pipeline management with automated training, evaluation, and deployment.",
              status: "IN_DEV",
              statusActive: true,
              tags: ["MLOPS", "INFRA", "AUTOMATION"],
            },
            {
              id: "PRJ_004",
              name: "Data Dashboard Toolkit",
              desc: "Real-time analytics dashboard framework with customizable widgets and data source integrations.",
              status: "STABLE",
              statusActive: true,
              tags: ["ANALYTICS", "UI", "DATA"],
            },
            {
              id: "PRJ_005",
              name: "Voice Interface SDK",
              desc: "Speech-to-text and conversational AI toolkit for building voice-enabled applications.",
              status: "BETA",
              statusActive: true,
              tags: ["SPEECH", "NLP", "SDK"],
            },
            {
              id: "PRJ_006",
              name: "Code Review Bot",
              desc: "Automated code review system using LLMs to detect bugs, suggest improvements, and enforce standards.",
              status: "ACTIVE",
              statusActive: true,
              tags: ["DEVTOOLS", "LLM", "CI/CD"],
            },
          ].map((project) => (
            <TechCard key={project.id}>
              {/* Header */}
              <div className="flex items-center justify-between mb-3">
                <span
                  className="text-[10px] tracking-[0.2em] text-[#3b82f6]/50"
                  style={{ fontFamily: "var(--font-ibm-plex-mono)" }}
                >
                  {project.id}
                </span>
                <div className="flex items-center gap-1.5">
                  <StatusDot active={project.statusActive} />
                  <span
                    className="text-[9px] tracking-[0.15em] text-[#6b7280]"
                    style={{ fontFamily: "var(--font-ibm-plex-mono)" }}
                  >
                    {project.status}
                  </span>
                </div>
              </div>

              {/* Image placeholder */}
              <Placeholder label={project.id} className="h-28 mb-4" />

              {/* Project name */}
              <h3
                className="text-base font-semibold text-white tracking-wide mb-2"
                style={{ fontFamily: "var(--font-chakra-petch)" }}
              >
                {project.name}
              </h3>

              {/* Description */}
              <p
                className="text-xs leading-relaxed text-[#6b7280] mb-4"
                style={{ fontFamily: "var(--font-ibm-plex-mono)" }}
              >
                {project.desc}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[9px] tracking-[0.15em] px-2 py-0.5 border border-[#3b82f6]/15 text-[#3b82f6]/50"
                    style={{ fontFamily: "var(--font-ibm-plex-mono)" }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </TechCard>
          ))}
        </div>
      </section>

      {/* ============================================================
          SERVICES
          ============================================================ */}
      <section className="px-6 py-16 max-w-5xl mx-auto animate-fade-up">
        <SectionLabel id="SECTION_03" title="Services" />

        <div className="grid md:grid-cols-2 gap-6">
          {[
            {
              svcId: "SVC_001",
              title: "AI Strategy Consulting",
              desc: "End-to-end guidance on AI adoption: from opportunity identification and feasibility analysis to architecture design, vendor evaluation, and implementation roadmap.",
              specs: ["Assessment", "Architecture", "Roadmap"],
            },
            {
              svcId: "SVC_002",
              title: "Custom AI Development",
              desc: "Design and build bespoke AI solutions — intelligent agents, NLP pipelines, recommendation engines, and computer vision systems tailored to your domain.",
              specs: ["LLM Apps", "Agents", "ML Models"],
            },
            {
              svcId: "SVC_003",
              title: "Technical Advisory",
              desc: "Fractional CTO and technical advisor services for startups and growth-stage companies navigating complex engineering decisions and AI integration.",
              specs: ["Architecture", "Team Build", "Review"],
            },
            {
              svcId: "SVC_004",
              title: "AI Workshops & Training",
              desc: "Hands-on workshops for engineering teams covering LLM application development, prompt engineering, RAG systems, and production AI best practices.",
              specs: ["Workshops", "Training", "Mentorship"],
            },
          ].map((service) => (
            <TechCard key={service.svcId} className="group">
              {/* Service ID header */}
              <div className="flex items-center gap-3 mb-4">
                <span
                  className="text-[10px] tracking-[0.3em] text-[#3b82f6]/50"
                  style={{ fontFamily: "var(--font-ibm-plex-mono)" }}
                >
                  {service.svcId}
                </span>
                <div className="h-px flex-1 bg-[#3b82f6]/10" />
                <StatusDot active />
              </div>

              {/* Title */}
              <h3
                className="text-lg font-semibold text-white tracking-wide mb-3"
                style={{ fontFamily: "var(--font-chakra-petch)" }}
              >
                {service.title}
              </h3>

              {/* Description */}
              <p
                className="text-xs leading-relaxed text-[#6b7280] mb-5"
                style={{ fontFamily: "var(--font-ibm-plex-mono)" }}
              >
                {service.desc}
              </p>

              {/* Spec tags */}
              <div className="flex items-center gap-2">
                <span
                  className="text-[9px] tracking-[0.2em] text-[#3b82f6]/30 uppercase"
                  style={{ fontFamily: "var(--font-ibm-plex-mono)" }}
                >
                  SPEC:
                </span>
                {service.specs.map((spec) => (
                  <span
                    key={spec}
                    className="text-[9px] tracking-[0.1em] px-2 py-0.5 bg-[#3b82f6]/5 text-[#3b82f6]/40 border border-[#3b82f6]/10"
                    style={{ fontFamily: "var(--font-ibm-plex-mono)" }}
                  >
                    {spec}
                  </span>
                ))}
              </div>
            </TechCard>
          ))}
        </div>
      </section>

      {/* ============================================================
          NEWSLETTER
          ============================================================ */}
      <section className="px-6 py-16 max-w-5xl mx-auto animate-fade-up">
        <SectionLabel id="SECTION_04" title="Newsletter" />

        <TechCard className="max-w-2xl mx-auto">
          <div className="flex items-center gap-2 mb-6">
            <StatusDot active />
            <span
              className="text-[10px] tracking-[0.3em] uppercase text-[#3b82f6]/60"
              style={{ fontFamily: "var(--font-ibm-plex-mono)" }}
            >
              SUBSCRIBE TO FEED
            </span>
          </div>

          <h3
            className="text-2xl font-bold text-white tracking-wide mb-3"
            style={{ fontFamily: "var(--font-chakra-petch)" }}
          >
            INTELLIGENCE FEED
          </h3>

          <p
            className="text-xs leading-relaxed text-[#6b7280] mb-8 max-w-md"
            style={{ fontFamily: "var(--font-ibm-plex-mono)" }}
          >
            Periodic transmissions on AI engineering, system architecture,
            and the technologies shaping the next era of software. No noise.
            Signal only.
          </p>

          {/* Input row */}
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1 relative">
              <span
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[10px] text-[#3b82f6]/30"
                style={{ fontFamily: "var(--font-ibm-plex-mono)" }}
              >
                &gt;
              </span>
              <input
                type="email"
                placeholder="ENTER_EMAIL_ADDRESS"
                className="w-full bg-[#1a1a1a] border border-[#3b82f6]/15 px-7 py-3 text-xs tracking-[0.1em] text-[#9ca3af] placeholder:text-[#6b7280]/40 focus:outline-none focus:border-[#3b82f6]/40 transition-colors"
                style={{ fontFamily: "var(--font-ibm-plex-mono)" }}
              />
            </div>
            <button
              className="px-6 py-3 bg-[#3b82f6]/10 border border-[#3b82f6]/30 text-[#3b82f6] text-xs tracking-[0.2em] uppercase hover:bg-[#3b82f6]/20 hover:border-[#3b82f6]/50 transition-all cursor-pointer"
              style={{ fontFamily: "var(--font-ibm-plex-mono)" }}
            >
              SUBSCRIBE
            </button>
          </div>

          {/* Footer note */}
          <div className="mt-4 flex items-center gap-2">
            <span className="text-[9px] text-[#6b7280]/40">&#9632;</span>
            <span
              className="text-[9px] tracking-[0.15em] text-[#6b7280]/40"
              style={{ fontFamily: "var(--font-ibm-plex-mono)" }}
            >
              FREQUENCY: BI-WEEKLY // FORMAT: LONG-FORM ANALYSIS
            </span>
          </div>
        </TechCard>
      </section>

      {/* ============================================================
          CONTACT / FOOTER
          ============================================================ */}
      <footer className="px-6 py-16 max-w-5xl mx-auto animate-fade-up">
        <SectionLabel id="SECTION_05" title="Contact" />

        <TechCard className="mb-12">
          <div className="grid md:grid-cols-3 gap-8">
            {/* Location data */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <StatusDot active />
                <span
                  className="text-[10px] tracking-[0.3em] uppercase text-[#3b82f6]/60"
                  style={{ fontFamily: "var(--font-ibm-plex-mono)" }}
                >
                  COORDINATES
                </span>
              </div>
              <DataRow label="NODE" value="methkal.dev" />
              <DataRow label="PROTOCOL" value="HTTPS" />
              <DataRow label="REGION" value="Global" />
            </div>

            {/* Channels */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <StatusDot active />
                <span
                  className="text-[10px] tracking-[0.3em] uppercase text-[#3b82f6]/60"
                  style={{ fontFamily: "var(--font-ibm-plex-mono)" }}
                >
                  CHANNELS
                </span>
              </div>
              <div className="space-y-2">
                {["GitHub", "X / Twitter", "LinkedIn"].map((channel) => (
                  <div
                    key={channel}
                    className="flex items-center gap-2 py-1.5 border-b border-[#3b82f6]/5"
                  >
                    <span className="text-[10px] text-[#3b82f6]/30">
                      &#9654;
                    </span>
                    <span
                      className="text-xs text-[#9ca3af] hover:text-[#3b82f6] transition-colors cursor-pointer"
                      style={{ fontFamily: "var(--font-ibm-plex-mono)" }}
                    >
                      {channel}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Direct contact */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <StatusDot active />
                <span
                  className="text-[10px] tracking-[0.3em] uppercase text-[#3b82f6]/60"
                  style={{ fontFamily: "var(--font-ibm-plex-mono)" }}
                >
                  DIRECT_LINK
                </span>
              </div>
              <p
                className="text-xs leading-relaxed text-[#6b7280] mb-4"
                style={{ fontFamily: "var(--font-ibm-plex-mono)" }}
              >
                For consultancy inquiries, project collaborations, or
                speaking engagements — initiate contact through any
                available channel.
              </p>
              <div className="flex items-center gap-2">
                <span
                  className="text-[9px] tracking-[0.2em] text-[#3b82f6]/40"
                  style={{ fontFamily: "var(--font-ibm-plex-mono)" }}
                >
                  RESPONSE_TIME:
                </span>
                <span
                  className="text-[9px] tracking-[0.15em] text-[#9ca3af]"
                  style={{ fontFamily: "var(--font-ibm-plex-mono)" }}
                >
                  &lt; 48H
                </span>
              </div>
            </div>
          </div>
        </TechCard>

        {/* Footer bar */}
        <div className="border-t border-[#3b82f6]/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span
              className="text-[10px] tracking-[0.2em] text-[#6b7280]/40"
              style={{ fontFamily: "var(--font-ibm-plex-mono)" }}
            >
              &copy; 2025 METHKAL
            </span>
            <span className="text-[#3b82f6]/20">|</span>
            <span
              className="text-[10px] tracking-[0.2em] text-[#6b7280]/40"
              style={{ fontFamily: "var(--font-ibm-plex-mono)" }}
            >
              ALL SYSTEMS NOMINAL
            </span>
          </div>
          <div className="flex items-center gap-2">
            <StatusDot active />
            <span
              className="text-[9px] tracking-[0.2em] text-[#6b7280]/40"
              style={{ fontFamily: "var(--font-ibm-plex-mono)" }}
            >
              BUILD V8.0 // DARK_INDUSTRIAL
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
