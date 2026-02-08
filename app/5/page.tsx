import Link from "next/link";

/* ─────────────── Inline Components ─────────────── */

function ArtDecoDivider() {
  return (
    <div className="flex items-center justify-center gap-4 py-8">
      <div className="h-px flex-1 bg-[#d4af37]/30" />
      <div className="w-3 h-3 rotate-45 border border-[#d4af37]" />
      <div className="w-2 h-2 rotate-45 bg-[#d4af37]" />
      <div className="w-3 h-3 rotate-45 border border-[#d4af37]" />
      <div className="h-px flex-1 bg-[#d4af37]/30" />
    </div>
  );
}

function ArtDecoWingDivider() {
  return (
    <div className="flex items-center justify-center gap-3 py-6">
      <div className="h-px w-16 bg-[#d4af37]/40" />
      <div className="h-px w-10 bg-[#d4af37]/60" />
      <div className="w-2 h-2 rotate-45 bg-[#d4af37]" />
      <div className="w-4 h-4 rotate-45 border-2 border-[#d4af37] flex items-center justify-center">
        <div className="w-1.5 h-1.5 rotate-45 bg-[#d4af37]" />
      </div>
      <div className="w-2 h-2 rotate-45 bg-[#d4af37]" />
      <div className="h-px w-10 bg-[#d4af37]/60" />
      <div className="h-px w-16 bg-[#d4af37]/40" />
    </div>
  );
}

function CornerOrnament({ position }: { position: "tl" | "tr" | "bl" | "br" }) {
  const base = "absolute w-6 h-6 border-[#d4af37]";
  const positions = {
    tl: "top-0 left-0 border-t-2 border-l-2",
    tr: "top-0 right-0 border-t-2 border-r-2",
    bl: "bottom-0 left-0 border-b-2 border-l-2",
    br: "bottom-0 right-0 border-b-2 border-r-2",
  };
  return <div className={`${base} ${positions[position]}`} />;
}

function GoldFrame({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`relative border border-[#d4af37]/40 p-8 ${className || ""}`}>
      <CornerOrnament position="tl" />
      <CornerOrnament position="tr" />
      <CornerOrnament position="bl" />
      <CornerOrnament position="br" />
      {/* Inner double border */}
      <div className="absolute inset-3 border border-[#d4af37]/15 pointer-events-none" />
      {children}
    </div>
  );
}

function Placeholder({ label, className }: { label: string; className?: string }) {
  return (
    <div
      className={`flex items-center justify-center bg-[#1b2838] border-2 border-[#d4af37]/30 ${className || ""}`}
    >
      <span className="text-xs tracking-[0.3em] uppercase text-[#d4af37]/50">
        {label}
      </span>
    </div>
  );
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <div className="text-center mb-12">
      <div className="flex items-center justify-center gap-4 mb-4">
        <div className="h-px w-12 bg-[#d4af37]/50" />
        <div className="w-1.5 h-1.5 rotate-45 bg-[#d4af37]" />
        <div className="h-px w-12 bg-[#d4af37]/50" />
      </div>
      <h2
        className="text-4xl md:text-5xl tracking-[0.2em] uppercase text-[#d4af37]"
        style={{ fontFamily: "var(--font-poiret)" }}
      >
        {children}
      </h2>
      <div className="flex items-center justify-center gap-4 mt-4">
        <div className="h-px w-12 bg-[#d4af37]/50" />
        <div className="w-1.5 h-1.5 rotate-45 bg-[#d4af37]" />
        <div className="h-px w-12 bg-[#d4af37]/50" />
      </div>
    </div>
  );
}

/* ─────────────── Page ─────────────── */

export default function ArtDecoPage() {
  return (
    <div
      className="min-h-screen text-[#f0e6d3] relative overflow-hidden"
      style={{
        fontFamily: "var(--font-raleway)",
        background: "#0d1b2a",
      }}
    >
      {/* ═══════ Background Sunburst Pattern ═══════ */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.04]"
        style={{
          background:
            "conic-gradient(from 0deg at 50% 50%, transparent, #d4af37 3%, transparent 6%, transparent, #d4af37 9%, transparent 12%, transparent, #d4af37 15%, transparent 18%, transparent, #d4af37 21%, transparent 24%, transparent, #d4af37 27%, transparent 30%, transparent, #d4af37 33%, transparent 36%, transparent, #d4af37 39%, transparent 42%, transparent, #d4af37 45%, transparent 48%, transparent, #d4af37 51%, transparent 54%, transparent, #d4af37 57%, transparent 60%, transparent, #d4af37 63%, transparent 66%, transparent, #d4af37 69%, transparent 72%, transparent, #d4af37 75%, transparent 78%, transparent, #d4af37 81%, transparent 84%, transparent, #d4af37 87%, transparent 90%, transparent, #d4af37 93%, transparent 96%)",
        }}
      />

      {/* ═══════ Geometric Side Lines ═══════ */}
      <div className="fixed top-0 left-8 w-px h-full bg-[#d4af37]/10 pointer-events-none" />
      <div className="fixed top-0 left-12 w-px h-full bg-[#d4af37]/5 pointer-events-none" />
      <div className="fixed top-0 right-8 w-px h-full bg-[#d4af37]/10 pointer-events-none" />
      <div className="fixed top-0 right-12 w-px h-full bg-[#d4af37]/5 pointer-events-none" />

      {/* ═══════ Top Navigation ═══════ */}
      <nav className="relative z-10 flex items-center justify-between px-8 py-6 max-w-7xl mx-auto animate-fade-in">
        <Link
          href="/"
          className="text-[#d4af37] text-sm tracking-[0.3em] uppercase hover:text-[#f0e6d3] transition-colors duration-300"
          style={{ fontFamily: "var(--font-raleway)" }}
        >
          &larr; Back
        </Link>
        <div className="hidden md:flex items-center gap-8">
          {["About", "Projects", "Services", "Newsletter", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-xs tracking-[0.3em] uppercase text-[#d4af37]/70 hover:text-[#d4af37] transition-colors duration-300"
              style={{ fontFamily: "var(--font-raleway)" }}
            >
              {item}
            </a>
          ))}
        </div>
        <div className="w-20" />
      </nav>

      {/* ═══════════════════════════════════════════════
           SECTION 1 — HERO: Grand Entrance
      ═══════════════════════════════════════════════ */}
      <section className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 text-center">
        {/* Hero sunburst accent */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.06]"
          style={{
            background:
              "conic-gradient(from 0deg at 50% 40%, transparent, #d4af37 3%, transparent 6%)",
          }}
        />

        {/* Top ornate frame */}
        <div className="flex items-center gap-3 mb-8 animate-fade-in">
          <div className="h-px w-20 md:w-40 bg-[#d4af37]/50" />
          <div className="flex gap-2">
            <div className="w-2 h-2 rotate-45 border border-[#d4af37]" />
            <div className="w-2 h-2 rotate-45 bg-[#d4af37]" />
            <div className="w-2 h-2 rotate-45 border border-[#d4af37]" />
          </div>
          <div className="h-px w-20 md:w-40 bg-[#d4af37]/50" />
        </div>

        {/* Subtitle above name */}
        <p
          className="text-xs md:text-sm tracking-[0.5em] uppercase text-[#d4af37]/70 mb-6 animate-fade-up"
          style={{ fontFamily: "var(--font-raleway)" }}
        >
          Software Engineer &bull; AI Visionary &bull; Consultant
        </p>

        {/* Grand name with shimmer */}
        <h1
          className="text-7xl sm:text-8xl md:text-9xl lg:text-[10rem] tracking-[0.15em] uppercase leading-none animate-shimmer"
          style={{
            fontFamily: "var(--font-poiret)",
            background: "linear-gradient(90deg, #d4af37, #f0e6d3, #d4af37, #8b7536, #d4af37)",
            backgroundSize: "200% auto",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          Methkal
        </h1>

        {/* Decorative double line */}
        <div className="flex flex-col items-center gap-1 my-8 animate-fade-up">
          <div className="h-px w-48 md:w-80 bg-[#d4af37]/60" />
          <div className="h-px w-32 md:w-60 bg-[#d4af37]/30" />
        </div>

        {/* Tagline */}
        <p
          className="text-lg md:text-xl tracking-[0.2em] text-[#f0e6d3]/80 max-w-2xl animate-fade-up"
          style={{
            fontFamily: "var(--font-raleway)",
            animationDelay: "0.2s",
          }}
        >
          Crafting the future with artificial intelligence.
          <br />
          Where engineering precision meets creative ambition.
        </p>

        {/* CTA buttons */}
        <div
          className="flex flex-col sm:flex-row gap-4 mt-12 animate-fade-up"
          style={{ animationDelay: "0.4s" }}
        >
          <a
            href="#projects"
            className="px-10 py-4 border-2 border-[#d4af37] text-[#d4af37] text-sm tracking-[0.3em] uppercase hover:bg-[#d4af37] hover:text-[#0d1b2a] transition-all duration-500"
            style={{ fontFamily: "var(--font-raleway)" }}
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="px-10 py-4 bg-[#d4af37] text-[#0d1b2a] text-sm tracking-[0.3em] uppercase hover:bg-[#f0e6d3] transition-all duration-500"
            style={{ fontFamily: "var(--font-raleway)" }}
          >
            Get in Touch
          </a>
        </div>

        {/* Bottom ornate frame */}
        <div className="flex items-center gap-3 mt-16 animate-fade-in">
          <div className="h-px w-20 md:w-40 bg-[#d4af37]/50" />
          <div className="flex gap-2">
            <div className="w-2 h-2 rotate-45 border border-[#d4af37]" />
            <div className="w-2 h-2 rotate-45 bg-[#d4af37]" />
            <div className="w-2 h-2 rotate-45 border border-[#d4af37]" />
          </div>
          <div className="h-px w-20 md:w-40 bg-[#d4af37]/50" />
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 flex flex-col items-center gap-2 animate-fade-in" style={{ animationDelay: "1s" }}>
          <span className="text-[10px] tracking-[0.4em] uppercase text-[#d4af37]/40">Scroll</span>
          <div className="w-px h-8 bg-[#d4af37]/30" />
          <div className="w-1.5 h-1.5 rotate-45 bg-[#d4af37]/40" />
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
           SECTION 2 — ABOUT
      ═══════════════════════════════════════════════ */}
      <section id="about" className="relative z-10 py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <ArtDecoDivider />
          <SectionHeading>About</SectionHeading>

          <GoldFrame className="animate-fade-up">
            <div className="flex flex-col md:flex-row gap-10 items-center">
              <Placeholder label="Portrait" className="w-48 h-64 shrink-0" />
              <div className="space-y-6">
                <p
                  className="text-lg leading-relaxed text-[#f0e6d3]/90"
                  style={{ fontFamily: "var(--font-raleway)" }}
                >
                  I am <span className="text-[#d4af37] font-semibold">Methkal</span>, a software
                  engineer driven by an unyielding passion for artificial intelligence. In a world
                  racing toward the future, I stand at the intersection of engineering mastery and
                  creative innovation.
                </p>
                <p
                  className="text-base leading-relaxed text-[#f0e6d3]/70"
                  style={{ fontFamily: "var(--font-raleway)" }}
                >
                  From building cutting-edge AI products to advising organizations on their AI
                  strategy, I bring a meticulous, detail-oriented approach to every endeavor. My
                  newsletter reaches minds eager to understand the evolving AI landscape, and my
                  projects push the boundaries of what intelligent systems can achieve.
                </p>
                <div className="flex gap-6 pt-4">
                  <div className="text-center">
                    <div
                      className="text-3xl text-[#d4af37]"
                      style={{ fontFamily: "var(--font-poiret)" }}
                    >
                      5+
                    </div>
                    <div className="text-[10px] tracking-[0.3em] uppercase text-[#f0e6d3]/50 mt-1">
                      Years Exp.
                    </div>
                  </div>
                  <div className="w-px bg-[#d4af37]/20" />
                  <div className="text-center">
                    <div
                      className="text-3xl text-[#d4af37]"
                      style={{ fontFamily: "var(--font-poiret)" }}
                    >
                      20+
                    </div>
                    <div className="text-[10px] tracking-[0.3em] uppercase text-[#f0e6d3]/50 mt-1">
                      AI Projects
                    </div>
                  </div>
                  <div className="w-px bg-[#d4af37]/20" />
                  <div className="text-center">
                    <div
                      className="text-3xl text-[#d4af37]"
                      style={{ fontFamily: "var(--font-poiret)" }}
                    >
                      1K+
                    </div>
                    <div className="text-[10px] tracking-[0.3em] uppercase text-[#f0e6d3]/50 mt-1">
                      Subscribers
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </GoldFrame>

          <ArtDecoWingDivider />
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
           SECTION 3 — PROJECTS
      ═══════════════════════════════════════════════ */}
      <section id="projects" className="relative z-10 py-24 px-6">
        {/* Section background accent */}
        <div className="absolute inset-0 bg-[#1b2838]/40 pointer-events-none" />

        <div className="relative max-w-6xl mx-auto">
          <ArtDecoDivider />
          <SectionHeading>Projects</SectionHeading>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "NeuralForge",
                desc: "An advanced AI model training platform with real-time monitoring, automated hyperparameter tuning, and distributed computing orchestration.",
                tags: ["Python", "PyTorch", "MLOps"],
              },
              {
                title: "SynthMind",
                desc: "Multi-modal AI assistant leveraging large language models with retrieval-augmented generation for enterprise knowledge management.",
                tags: ["LLM", "RAG", "TypeScript"],
              },
              {
                title: "DataLoom",
                desc: "Intelligent data pipeline framework that automates ETL workflows with AI-driven anomaly detection and schema inference.",
                tags: ["Data Eng.", "Streaming", "Go"],
              },
              {
                title: "VoxAI",
                desc: "Voice-first AI interface enabling natural language interactions with complex databases and business intelligence tools.",
                tags: ["Speech AI", "NLP", "React"],
              },
            ].map((project, i) => (
              <div
                key={project.title}
                className="group relative animate-fade-up"
                style={{ animationDelay: `${i * 0.15}s` }}
              >
                {/* Outer border */}
                <div className="border border-[#d4af37]/30 p-1 hover:border-[#d4af37]/60 transition-colors duration-500">
                  {/* Inner border */}
                  <div className="border border-[#d4af37]/15 p-6 bg-[#0d1b2a]/80 relative">
                    <CornerOrnament position="tl" />
                    <CornerOrnament position="tr" />
                    <CornerOrnament position="bl" />
                    <CornerOrnament position="br" />

                    <Placeholder label={project.title} className="w-full h-40 mb-6" />

                    <h3
                      className="text-2xl tracking-[0.15em] uppercase text-[#d4af37] mb-3"
                      style={{ fontFamily: "var(--font-poiret)" }}
                    >
                      {project.title}
                    </h3>

                    <div className="h-px w-12 bg-[#d4af37]/40 mb-4" />

                    <p
                      className="text-sm leading-relaxed text-[#f0e6d3]/70 mb-6"
                      style={{ fontFamily: "var(--font-raleway)" }}
                    >
                      {project.desc}
                    </p>

                    <div className="flex flex-wrap gap-3">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] tracking-[0.2em] uppercase px-3 py-1 border border-[#d4af37]/30 text-[#d4af37]/80"
                          style={{ fontFamily: "var(--font-raleway)" }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Hover gold line at bottom */}
                    <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#d4af37] group-hover:w-full transition-all duration-700" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <ArtDecoWingDivider />
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
           SECTION 4 — SERVICES
      ═══════════════════════════════════════════════ */}
      <section id="services" className="relative z-10 py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <ArtDecoDivider />
          <SectionHeading>Services</SectionHeading>

          <GoldFrame className="animate-fade-up">
            <div className="space-y-8">
              {[
                {
                  title: "AI Strategy Consulting",
                  desc: "Bespoke guidance on integrating artificial intelligence into your organization. From roadmap development to implementation oversight, I ensure your AI initiatives deliver measurable results.",
                },
                {
                  title: "Custom AI Development",
                  desc: "End-to-end design and engineering of AI-powered products, including LLM applications, computer vision systems, recommendation engines, and intelligent automation workflows.",
                },
                {
                  title: "Technical Advisory",
                  desc: "Expert counsel for startups and enterprises navigating the AI landscape. Architecture reviews, technology selection, team building, and investor-ready technical due diligence.",
                },
                {
                  title: "AI Workshops & Training",
                  desc: "Bespoke training programs for engineering teams seeking to elevate their AI and machine learning capabilities, from foundational concepts to advanced deployment patterns.",
                },
                {
                  title: "Newsletter & Thought Leadership",
                  desc: "A curated weekly dispatch on the frontiers of AI research, emerging tools, and industry trends. Building an informed community of forward-thinking technologists.",
                },
              ].map((service, i) => (
                <div
                  key={service.title}
                  className="flex gap-6 group"
                >
                  {/* Gold diamond bullet */}
                  <div className="flex flex-col items-center pt-1 shrink-0">
                    <div className="w-3 h-3 rotate-45 bg-[#d4af37] group-hover:scale-125 transition-transform duration-300" />
                    {i < 4 && <div className="w-px flex-1 bg-[#d4af37]/20 mt-2" />}
                  </div>

                  <div className="pb-6">
                    <h3
                      className="text-xl tracking-[0.15em] uppercase text-[#d4af37] mb-2"
                      style={{ fontFamily: "var(--font-poiret)" }}
                    >
                      {service.title}
                    </h3>
                    <p
                      className="text-sm leading-relaxed text-[#f0e6d3]/70"
                      style={{ fontFamily: "var(--font-raleway)" }}
                    >
                      {service.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </GoldFrame>

          <ArtDecoWingDivider />
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
           SECTION 5 — NEWSLETTER
      ═══════════════════════════════════════════════ */}
      <section id="newsletter" className="relative z-10 py-24 px-6">
        <div className="absolute inset-0 bg-[#1b2838]/40 pointer-events-none" />

        <div className="relative max-w-3xl mx-auto text-center">
          <ArtDecoDivider />
          <SectionHeading>Join the Inner Circle</SectionHeading>

          <div className="animate-fade-up">
            <GoldFrame>
              {/* Sunburst accent inside card */}
              <div
                className="absolute inset-0 pointer-events-none opacity-[0.03]"
                style={{
                  background:
                    "conic-gradient(from 0deg at 50% 50%, transparent, #d4af37 3%, transparent 6%)",
                }}
              />

              <div className="relative space-y-6">
                <div className="flex justify-center mb-4">
                  <div
                    className="text-6xl animate-shimmer"
                    style={{
                      fontFamily: "var(--font-poiret)",
                      background:
                        "linear-gradient(90deg, #d4af37, #f0e6d3, #d4af37, #8b7536, #d4af37)",
                      backgroundSize: "200% auto",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    &#9830;
                  </div>
                </div>

                <p
                  className="text-base leading-relaxed text-[#f0e6d3]/80 max-w-lg mx-auto"
                  style={{ fontFamily: "var(--font-raleway)" }}
                >
                  Receive exclusive dispatches on the cutting edge of AI &mdash; curated insights,
                  research breakdowns, and strategic perspectives delivered directly to your inbox.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto pt-4">
                  <input
                    type="email"
                    placeholder="YOUR EMAIL ADDRESS"
                    className="flex-1 px-6 py-4 bg-transparent border-2 border-[#d4af37]/50 text-[#f0e6d3] text-xs tracking-[0.2em] placeholder-[#d4af37]/30 focus:border-[#d4af37] focus:outline-none transition-colors duration-300"
                    style={{ fontFamily: "var(--font-raleway)" }}
                  />
                  <button
                    className="px-8 py-4 bg-[#d4af37] text-[#0d1b2a] text-xs tracking-[0.3em] uppercase font-semibold hover:bg-[#f0e6d3] transition-all duration-500"
                    style={{ fontFamily: "var(--font-raleway)" }}
                  >
                    Subscribe
                  </button>
                </div>

                <p className="text-[10px] tracking-[0.2em] uppercase text-[#d4af37]/30 pt-2">
                  No spam &bull; Unsubscribe anytime &bull; Weekly dispatch
                </p>
              </div>
            </GoldFrame>
          </div>

          <ArtDecoWingDivider />
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
           SECTION 6 — CONTACT
      ═══════════════════════════════════════════════ */}
      <section id="contact" className="relative z-10 py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <ArtDecoDivider />
          <SectionHeading>Contact</SectionHeading>

          <div className="animate-fade-up">
            <GoldFrame>
              <div className="grid md:grid-cols-2 gap-10">
                {/* Contact info */}
                <div className="space-y-8">
                  <p
                    className="text-base leading-relaxed text-[#f0e6d3]/80"
                    style={{ fontFamily: "var(--font-raleway)" }}
                  >
                    I welcome inquiries regarding consultancy engagements, collaborative
                    opportunities, and speaking invitations. Every project begins with a
                    conversation.
                  </p>

                  <div className="space-y-6">
                    {[
                      { label: "Email", value: "hello@methkal.dev" },
                      { label: "Location", value: "Available Worldwide" },
                      { label: "Response", value: "Within 24 Hours" },
                    ].map((item) => (
                      <div key={item.label} className="flex items-start gap-4">
                        <div className="w-2 h-2 rotate-45 bg-[#d4af37] mt-1.5 shrink-0" />
                        <div>
                          <div
                            className="text-[10px] tracking-[0.3em] uppercase text-[#d4af37]/60 mb-1"
                            style={{ fontFamily: "var(--font-raleway)" }}
                          >
                            {item.label}
                          </div>
                          <div
                            className="text-sm text-[#f0e6d3]/90"
                            style={{ fontFamily: "var(--font-raleway)" }}
                          >
                            {item.value}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Social links */}
                  <div className="flex gap-6 pt-4">
                    {["GitHub", "LinkedIn", "Twitter"].map((social) => (
                      <a
                        key={social}
                        href="#"
                        className="text-xs tracking-[0.2em] uppercase text-[#d4af37]/60 hover:text-[#d4af37] transition-colors duration-300 border-b border-[#d4af37]/20 hover:border-[#d4af37]/60 pb-1"
                        style={{ fontFamily: "var(--font-raleway)" }}
                      >
                        {social}
                      </a>
                    ))}
                  </div>
                </div>

                {/* Contact form */}
                <div className="space-y-5">
                  <div>
                    <label
                      className="text-[10px] tracking-[0.3em] uppercase text-[#d4af37]/60 block mb-2"
                      style={{ fontFamily: "var(--font-raleway)" }}
                    >
                      Name
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 bg-transparent border border-[#d4af37]/30 text-[#f0e6d3] text-sm focus:border-[#d4af37] focus:outline-none transition-colors duration-300"
                      style={{ fontFamily: "var(--font-raleway)" }}
                    />
                  </div>

                  <div>
                    <label
                      className="text-[10px] tracking-[0.3em] uppercase text-[#d4af37]/60 block mb-2"
                      style={{ fontFamily: "var(--font-raleway)" }}
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      className="w-full px-4 py-3 bg-transparent border border-[#d4af37]/30 text-[#f0e6d3] text-sm focus:border-[#d4af37] focus:outline-none transition-colors duration-300"
                      style={{ fontFamily: "var(--font-raleway)" }}
                    />
                  </div>

                  <div>
                    <label
                      className="text-[10px] tracking-[0.3em] uppercase text-[#d4af37]/60 block mb-2"
                      style={{ fontFamily: "var(--font-raleway)" }}
                    >
                      Message
                    </label>
                    <textarea
                      rows={4}
                      className="w-full px-4 py-3 bg-transparent border border-[#d4af37]/30 text-[#f0e6d3] text-sm focus:border-[#d4af37] focus:outline-none transition-colors duration-300 resize-none"
                      style={{ fontFamily: "var(--font-raleway)" }}
                    />
                  </div>

                  <button
                    className="w-full py-4 border-2 border-[#d4af37] text-[#d4af37] text-xs tracking-[0.3em] uppercase hover:bg-[#d4af37] hover:text-[#0d1b2a] transition-all duration-500"
                    style={{ fontFamily: "var(--font-raleway)" }}
                  >
                    Send Message
                  </button>
                </div>
              </div>
            </GoldFrame>
          </div>

          <ArtDecoDivider />
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
           FOOTER — Geometric Grand Finale
      ═══════════════════════════════════════════════ */}
      <footer className="relative z-10 py-16 px-6 border-t border-[#d4af37]/20">
        {/* Geometric footer pattern */}
        <div className="absolute top-0 left-0 w-full overflow-hidden">
          <div className="flex justify-center -mt-px">
            {Array.from({ length: 40 }).map((_, i) => (
              <div
                key={i}
                className="w-4 h-4 -mt-2 rotate-45 border-t border-r border-[#d4af37]/15"
                style={{ marginLeft: i > 0 ? "-1px" : "0" }}
              />
            ))}
          </div>
        </div>

        <div className="max-w-4xl mx-auto text-center space-y-6">
          {/* Footer name */}
          <h2
            className="text-3xl tracking-[0.3em] uppercase animate-shimmer"
            style={{
              fontFamily: "var(--font-poiret)",
              background:
                "linear-gradient(90deg, #d4af37, #f0e6d3, #d4af37, #8b7536, #d4af37)",
              backgroundSize: "200% auto",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Methkal
          </h2>

          <ArtDecoWingDivider />

          {/* Footer navigation */}
          <div className="flex flex-wrap justify-center gap-8">
            {["About", "Projects", "Services", "Newsletter", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-[10px] tracking-[0.3em] uppercase text-[#d4af37]/50 hover:text-[#d4af37] transition-colors duration-300"
                style={{ fontFamily: "var(--font-raleway)" }}
              >
                {item}
              </a>
            ))}
          </div>

          {/* Decorative bottom element */}
          <div className="flex items-center justify-center gap-3 pt-6">
            <div className="h-px w-8 bg-[#d4af37]/20" />
            <div className="w-1 h-1 rotate-45 bg-[#d4af37]/40" />
            <div className="h-px w-4 bg-[#d4af37]/30" />
            <div className="w-1.5 h-1.5 rotate-45 border border-[#d4af37]/40" />
            <div className="h-px w-4 bg-[#d4af37]/30" />
            <div className="w-1 h-1 rotate-45 bg-[#d4af37]/40" />
            <div className="h-px w-8 bg-[#d4af37]/20" />
          </div>

          <p
            className="text-[10px] tracking-[0.2em] uppercase text-[#d4af37]/25 pt-2"
            style={{ fontFamily: "var(--font-raleway)" }}
          >
            &copy; {new Date().getFullYear()} Methkal. All rights reserved. Crafted with precision.
          </p>
        </div>
      </footer>
    </div>
  );
}
