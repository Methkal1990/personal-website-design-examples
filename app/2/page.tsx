import Link from "next/link";

function Placeholder({ label, className }: { label: string; className?: string }) {
  return (
    <div className={`flex items-center justify-center bg-[#e8e0d6] ${className || ""}`}>
      <span className="text-xs tracking-[0.3em] uppercase text-[#8a7a6a]">{label}</span>
    </div>
  );
}

function Rule() {
  return <hr className="border-t border-[#d4ccc2] my-0" />;
}

function SmallCaps({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={`text-[11px] tracking-[0.35em] uppercase text-[#8a7a6a] ${className || ""}`}
      style={{ fontFamily: "var(--font-source-serif)" }}
    >
      {children}
    </span>
  );
}

export default function LuxuryEditorial() {
  return (
    <div className="min-h-screen bg-[#f5f0eb] text-[#1a1a1a]" style={{ fontFamily: "var(--font-source-serif)" }}>

      {/* ── Back to Versions ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#f5f0eb]/90 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-8 py-4 flex items-center justify-between">
          <Link
            href="/"
            className="text-[11px] tracking-[0.3em] uppercase text-[#8a7a6a] hover:text-[#c4a47c] transition-colors duration-300"
            style={{ fontFamily: "var(--font-source-serif)" }}
          >
            &larr; Back to versions
          </Link>
          <span
            className="text-[11px] tracking-[0.3em] uppercase text-[#8a7a6a]"
            style={{ fontFamily: "var(--font-source-serif)" }}
          >
            No. 02 &mdash; Editorial
          </span>
        </div>
        <div className="border-b border-[#d4ccc2]" />
      </nav>

      {/* ════════════════════════════════════════════
          SECTION 1 — HERO
      ════════════════════════════════════════════ */}
      <section className="min-h-screen flex flex-col justify-center relative px-8 pt-24 pb-16">
        <div className="max-w-7xl mx-auto w-full">
          {/* Top decorative line */}
          <div className="animate-fade-in mb-16">
            <Rule />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
            {/* Name & Title */}
            <div className="lg:col-span-8">
              <p
                className="animate-fade-up text-[11px] tracking-[0.4em] uppercase text-[#c4a47c] mb-8"
                style={{ fontFamily: "var(--font-source-serif)", animationDelay: "0.1s" }}
              >
                Software Engineer &bull; AI Consultant &bull; Builder
              </p>
              <h1
                className="animate-fade-up text-[clamp(3.5rem,8vw,9rem)] leading-[0.9] tracking-[-0.02em] text-[#1a1a1a] mb-8"
                style={{ fontFamily: "var(--font-playfair)", animationDelay: "0.2s" }}
              >
                Methkal
              </h1>
              <div
                className="animate-fade-up w-24 h-[1px] bg-[#c4a47c] mb-8"
                style={{ animationDelay: "0.35s" }}
              />
              <p
                className="animate-fade-up text-lg leading-relaxed text-[#2c2c2c] max-w-xl"
                style={{ animationDelay: "0.45s" }}
              >
                Crafting intelligent software at the intersection of engineering
                and artificial intelligence. Helping organizations navigate the
                future through thoughtful consultancy, writing, and purposeful creation.
              </p>
            </div>

            {/* Hero Image Placeholder */}
            <div
              className="lg:col-span-4 animate-fade-up"
              style={{ animationDelay: "0.5s" }}
            >
              <Placeholder label="Portrait" className="aspect-[3/4] w-full" />
            </div>
          </div>

          {/* Bottom decorative line */}
          <div className="animate-fade-in mt-20" style={{ animationDelay: "0.6s" }}>
            <Rule />
          </div>

          {/* Scroll indicator */}
          <div
            className="animate-fade-up flex justify-center mt-12"
            style={{ animationDelay: "0.8s" }}
          >
            <span className="text-[10px] tracking-[0.4em] uppercase text-[#8a7a6a]">
              Scroll to explore
            </span>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          SECTION 2 — ABOUT
      ════════════════════════════════════════════ */}
      <section className="py-32 px-8">
        <div className="max-w-7xl mx-auto">
          {/* Section Label */}
          <div className="mb-20 animate-fade-up">
            <SmallCaps>About</SmallCaps>
            <div className="mt-4">
              <Rule />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
            {/* Left Column — Pull Quote */}
            <div className="lg:col-span-5 animate-fade-up" style={{ animationDelay: "0.15s" }}>
              <blockquote className="relative">
                <span className="absolute -top-8 -left-4 text-[6rem] leading-none text-[#c4a47c]/30" style={{ fontFamily: "var(--font-playfair)" }}>
                  &ldquo;
                </span>
                <p
                  className="text-[clamp(1.5rem,3vw,2.25rem)] leading-[1.3] tracking-[-0.01em] text-[#1a1a1a] italic"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  I believe the most profound technology disappears into elegance
                  &mdash; invisible, intuitive, and deeply human.
                </p>
              </blockquote>

              <div className="mt-16">
                <Placeholder label="Studio" className="aspect-[4/3] w-full" />
              </div>
            </div>

            {/* Right Column — Bio */}
            <div className="lg:col-span-7 animate-fade-up" style={{ animationDelay: "0.3s" }}>
              <h2
                className="text-[clamp(2rem,4vw,3.5rem)] leading-[1.1] tracking-[-0.02em] mb-10"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                The Pursuit of<br />
                Intelligent Craft
              </h2>

              <div className="space-y-6 text-[#2c2c2c] text-base leading-[1.85]">
                <p>
                  With a deep foundation in software engineering and an unwavering
                  fascination with artificial intelligence, I have dedicated my career
                  to building systems that think, adapt, and create genuine value.
                  My work lives at the crossroads of rigorous engineering and creative
                  problem-solving.
                </p>
                <p>
                  As a consultant, I partner with organizations ranging from ambitious
                  startups to established enterprises, guiding them through the
                  complexities of AI adoption with clarity and conviction. Every
                  engagement is approached with the same philosophy: technology should
                  serve human intent, never the reverse.
                </p>
                <p>
                  Beyond client work, I maintain a regular newsletter exploring the
                  evolving landscape of AI &mdash; its technical foundations, ethical
                  dimensions, and transformative potential. I also dedicate significant
                  time to building my own AI projects, driven by a restless curiosity
                  and the conviction that the best way to understand the future is to
                  actively construct it.
                </p>
              </div>

              <div className="mt-12 flex items-center gap-8">
                <div>
                  <span
                    className="text-4xl font-light text-[#c4a47c]"
                    style={{ fontFamily: "var(--font-playfair)" }}
                  >
                    8+
                  </span>
                  <p className="text-[11px] tracking-[0.2em] uppercase text-[#8a7a6a] mt-1">
                    Years in Engineering
                  </p>
                </div>
                <div className="w-[1px] h-12 bg-[#d4ccc2]" />
                <div>
                  <span
                    className="text-4xl font-light text-[#c4a47c]"
                    style={{ fontFamily: "var(--font-playfair)" }}
                  >
                    50+
                  </span>
                  <p className="text-[11px] tracking-[0.2em] uppercase text-[#8a7a6a] mt-1">
                    Projects Delivered
                  </p>
                </div>
                <div className="w-[1px] h-12 bg-[#d4ccc2]" />
                <div>
                  <span
                    className="text-4xl font-light text-[#c4a47c]"
                    style={{ fontFamily: "var(--font-playfair)" }}
                  >
                    AI
                  </span>
                  <p className="text-[11px] tracking-[0.2em] uppercase text-[#8a7a6a] mt-1">
                    Core Passion
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          SECTION 3 — PROJECTS
      ════════════════════════════════════════════ */}
      <section className="py-32 px-8 bg-[#1a1a1a] text-[#f5f0eb]">
        <div className="max-w-7xl mx-auto">
          {/* Section Label */}
          <div className="mb-20 animate-fade-up">
            <SmallCaps className="!text-[#8a7a6a]">Selected Work</SmallCaps>
            <div className="mt-4">
              <hr className="border-t border-[#333] my-0" />
            </div>
          </div>

          <h2
            className="animate-fade-up text-[clamp(2rem,4vw,3.5rem)] leading-[1.1] tracking-[-0.02em] mb-20"
            style={{ fontFamily: "var(--font-playfair)", animationDelay: "0.1s" }}
          >
            Projects that Define<br />
            the Practice
          </h2>

          {/* Project Grid — Editorial Magazine Layout */}
          <div className="space-y-24">
            {/* Project 1 — Feature (Full Width) */}
            <article className="animate-fade-up grid grid-cols-1 lg:grid-cols-12 gap-12 items-start" style={{ animationDelay: "0.15s" }}>
              <div className="lg:col-span-7">
                <Placeholder label="Project One" className="aspect-[16/10] w-full !bg-[#2c2c2c]" />
              </div>
              <div className="lg:col-span-5 lg:pt-8">
                <SmallCaps className="!text-[#6a6056]">01 &mdash; AI Platform</SmallCaps>
                <h3
                  className="text-3xl leading-[1.15] tracking-[-0.01em] mt-4 mb-5"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  Autonomous Research Agent
                </h3>
                <p className="text-[#9a958e] leading-[1.8] text-[15px] mb-6">
                  An intelligent research assistant that autonomously gathers, synthesizes,
                  and presents information from diverse sources. Built with advanced LLM
                  orchestration, retrieval-augmented generation, and a refined interface
                  designed for deep knowledge work.
                </p>
                <div className="flex flex-wrap gap-3">
                  {["LLMs", "RAG", "Python", "Next.js"].map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] tracking-[0.25em] uppercase text-[#6a6056] border border-[#3a3a3a] px-3 py-1.5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>

            <hr className="border-t border-[#333]" />

            {/* Project 2 & 3 — Two Column */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              <article className="animate-fade-up" style={{ animationDelay: "0.1s" }}>
                <Placeholder label="Project Two" className="aspect-[4/3] w-full !bg-[#2c2c2c] mb-8" />
                <SmallCaps className="!text-[#6a6056]">02 &mdash; Developer Tool</SmallCaps>
                <h3
                  className="text-2xl leading-[1.2] tracking-[-0.01em] mt-4 mb-4"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  AI Code Review Pipeline
                </h3>
                <p className="text-[#9a958e] leading-[1.8] text-[15px]">
                  An automated code review system that leverages large language models
                  to provide contextual, nuanced feedback on pull requests. Integrates
                  seamlessly into existing CI/CD workflows with zero friction.
                </p>
              </article>

              <article className="animate-fade-up" style={{ animationDelay: "0.25s" }}>
                <Placeholder label="Project Three" className="aspect-[4/3] w-full !bg-[#2c2c2c] mb-8" />
                <SmallCaps className="!text-[#6a6056]">03 &mdash; Data Intelligence</SmallCaps>
                <h3
                  className="text-2xl leading-[1.2] tracking-[-0.01em] mt-4 mb-4"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  Predictive Analytics Engine
                </h3>
                <p className="text-[#9a958e] leading-[1.8] text-[15px]">
                  A sophisticated analytics platform that transforms raw enterprise data
                  into actionable foresight. Features custom ML pipelines, interactive
                  dashboards, and automated insight generation for decision-makers.
                </p>
              </article>
            </div>

            <hr className="border-t border-[#333]" />

            {/* Project 4 — Reversed Feature */}
            <article className="animate-fade-up grid grid-cols-1 lg:grid-cols-12 gap-12 items-start" style={{ animationDelay: "0.1s" }}>
              <div className="lg:col-span-5 lg:pt-8 lg:order-1">
                <SmallCaps className="!text-[#6a6056]">04 &mdash; Open Source</SmallCaps>
                <h3
                  className="text-3xl leading-[1.15] tracking-[-0.01em] mt-4 mb-5"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  Neural Document Parser
                </h3>
                <p className="text-[#9a958e] leading-[1.8] text-[15px] mb-6">
                  An open-source library for intelligent document understanding.
                  Extracts structured data from complex PDFs, images, and handwritten
                  notes using vision-language models. Adopted by teams across research
                  and industry.
                </p>
                <div className="flex flex-wrap gap-3">
                  {["Vision AI", "OCR", "Python", "Open Source"].map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] tracking-[0.25em] uppercase text-[#6a6056] border border-[#3a3a3a] px-3 py-1.5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="lg:col-span-7 lg:order-2">
                <Placeholder label="Project Four" className="aspect-[16/10] w-full !bg-[#2c2c2c]" />
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          SECTION 4 — SERVICES
      ════════════════════════════════════════════ */}
      <section className="py-32 px-8">
        <div className="max-w-7xl mx-auto">
          {/* Section Label */}
          <div className="mb-20 animate-fade-up">
            <SmallCaps>Services</SmallCaps>
            <div className="mt-4">
              <Rule />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            {/* Left — Headline */}
            <div className="lg:col-span-5 animate-fade-up" style={{ animationDelay: "0.1s" }}>
              <h2
                className="text-[clamp(2rem,4vw,3.5rem)] leading-[1.1] tracking-[-0.02em] mb-8"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                How I Can<br />
                Help You
              </h2>
              <p className="text-[#2c2c2c] leading-[1.8] text-base max-w-md">
                Every engagement begins with deep listening and ends with
                measurable impact. My approach is collaborative, rigorous,
                and always grounded in real-world outcomes.
              </p>
            </div>

            {/* Right — Service List */}
            <div className="lg:col-span-7">
              {[
                {
                  title: "AI Strategy & Consulting",
                  description:
                    "Comprehensive guidance on integrating artificial intelligence into your organization. From identifying high-impact use cases to building roadmaps and evaluating vendors, I help you make confident decisions in a rapidly evolving landscape.",
                },
                {
                  title: "Custom AI Development",
                  description:
                    "End-to-end development of bespoke AI solutions tailored to your specific challenges. Whether it's natural language processing, computer vision, or predictive modeling, every system is engineered for reliability, performance, and elegance.",
                },
                {
                  title: "Technical Architecture Review",
                  description:
                    "In-depth analysis of your existing technical infrastructure with focused recommendations for improvement. I evaluate system design, scalability bottlenecks, and AI-readiness with the precision of someone who builds these systems daily.",
                },
                {
                  title: "Workshops & Team Training",
                  description:
                    "Tailored sessions designed to elevate your team's understanding of AI technologies and best practices. From foundational concepts to advanced implementation patterns, delivered with clarity and practical focus.",
                },
                {
                  title: "Newsletter & Content Collaboration",
                  description:
                    "Partnership opportunities for brands and publications seeking authoritative, well-crafted content on AI and software engineering. Thoughtful analysis that respects your audience's intelligence.",
                },
              ].map((service, i) => (
                <div
                  key={service.title}
                  className="animate-fade-up"
                  style={{ animationDelay: `${0.1 + i * 0.1}s` }}
                >
                  <div className="py-10 first:pt-0">
                    <div className="flex items-start gap-6">
                      {/* Gold Accent Marker */}
                      <div className="flex-shrink-0 mt-2">
                        <div className="w-2 h-2 bg-[#c4a47c] rounded-full" />
                      </div>
                      <div>
                        <h3
                          className="text-xl tracking-[-0.01em] mb-3"
                          style={{ fontFamily: "var(--font-playfair)" }}
                        >
                          {service.title}
                        </h3>
                        <p className="text-[#8a7a6a] leading-[1.8] text-[15px]">
                          {service.description}
                        </p>
                      </div>
                    </div>
                  </div>
                  {i < 4 && <Rule />}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          SECTION 5 — NEWSLETTER
      ════════════════════════════════════════════ */}
      <section className="py-32 px-8 bg-[#1a1a1a] text-[#f5f0eb]">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-12 animate-fade-up">
            <SmallCaps className="!text-[#6a6056]">The Newsletter</SmallCaps>
          </div>

          <h2
            className="animate-fade-up text-[clamp(2rem,5vw,4rem)] leading-[1.1] tracking-[-0.02em] mb-8"
            style={{ fontFamily: "var(--font-playfair)", animationDelay: "0.1s" }}
          >
            Dispatches on AI,<br />
            Engineering & Craft
          </h2>

          <p
            className="animate-fade-up text-[#9a958e] leading-[1.85] text-base max-w-2xl mx-auto mb-14"
            style={{ animationDelay: "0.2s" }}
          >
            A curated exploration of artificial intelligence, software engineering, and the
            art of building meaningful technology. No noise, no hype &mdash; just considered
            perspective delivered to your inbox with care. Join a community of thoughtful
            practitioners and curious minds.
          </p>

          <div
            className="animate-fade-up max-w-lg mx-auto"
            style={{ animationDelay: "0.35s" }}
          >
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 border-b border-[#444] pb-3">
                <span className="text-[#6a6056] text-sm">your@email.com</span>
              </div>
              <button
                className="px-8 py-3 bg-[#c4a47c] text-[#1a1a1a] text-[11px] tracking-[0.3em] uppercase hover:bg-[#d4b48c] transition-colors duration-300"
                style={{ fontFamily: "var(--font-source-serif)" }}
              >
                Subscribe
              </button>
            </div>
            <p className="text-[10px] tracking-[0.15em] text-[#555] mt-6 uppercase">
              Thoughtful content, delivered monthly. Unsubscribe anytime.
            </p>
          </div>

          {/* Decorative Elements */}
          <div className="mt-20 flex justify-center gap-16 animate-fade-up" style={{ animationDelay: "0.45s" }}>
            <div>
              <span
                className="text-3xl text-[#c4a47c]/60"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                2k+
              </span>
              <p className="text-[10px] tracking-[0.25em] uppercase text-[#555] mt-2">Subscribers</p>
            </div>
            <div className="w-[1px] h-12 bg-[#333]" />
            <div>
              <span
                className="text-3xl text-[#c4a47c]/60"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                48
              </span>
              <p className="text-[10px] tracking-[0.25em] uppercase text-[#555] mt-2">Editions</p>
            </div>
            <div className="w-[1px] h-12 bg-[#333]" />
            <div>
              <span
                className="text-3xl text-[#c4a47c]/60"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                45%
              </span>
              <p className="text-[10px] tracking-[0.25em] uppercase text-[#555] mt-2">Open Rate</p>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          SECTION 6 — CONTACT
      ════════════════════════════════════════════ */}
      <section className="py-32 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20 animate-fade-up">
            <SmallCaps>Contact</SmallCaps>
            <div className="mt-4">
              <Rule />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            {/* Left — CTA */}
            <div className="lg:col-span-7 animate-fade-up" style={{ animationDelay: "0.1s" }}>
              <h2
                className="text-[clamp(2rem,5vw,4.5rem)] leading-[1.05] tracking-[-0.02em] mb-10"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Let&rsquo;s Create<br />
                Something<br />
                Remarkable
              </h2>
              <p className="text-[#2c2c2c] leading-[1.85] text-base max-w-lg mb-12">
                Whether you have a specific project in mind or simply wish to explore
                possibilities, I welcome the conversation. Every great collaboration
                begins with a single exchange.
              </p>
              <a
                href="mailto:hello@methkal.dev"
                className="inline-flex items-center gap-4 group"
              >
                <span
                  className="text-lg text-[#1a1a1a] group-hover:text-[#c4a47c] transition-colors duration-300"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  hello@methkal.dev
                </span>
                <span className="w-8 h-[1px] bg-[#c4a47c] group-hover:w-14 transition-all duration-300" />
              </a>
            </div>

            {/* Right — Details */}
            <div className="lg:col-span-5 lg:pt-4 animate-fade-up" style={{ animationDelay: "0.25s" }}>
              <div className="space-y-12">
                <div>
                  <SmallCaps>Connect</SmallCaps>
                  <div className="mt-5 space-y-4">
                    {[
                      { label: "GitHub", href: "https://github.com/methkal" },
                      { label: "LinkedIn", href: "https://linkedin.com/in/methkal" },
                      { label: "X / Twitter", href: "https://x.com/methkal" },
                    ].map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between group py-2"
                      >
                        <span className="text-[#2c2c2c] group-hover:text-[#c4a47c] transition-colors duration-300">
                          {link.label}
                        </span>
                        <svg
                          className="w-4 h-4 text-[#c4a47c] opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={1.5}
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25"
                          />
                        </svg>
                      </a>
                    ))}
                  </div>
                </div>

                <Rule />

                <div>
                  <SmallCaps>Availability</SmallCaps>
                  <p className="mt-5 text-[#2c2c2c] leading-[1.8] text-[15px]">
                    Currently accepting select consulting engagements and
                    collaboration inquiries. Response time is typically
                    within 48 hours.
                  </p>
                  <div className="mt-4 flex items-center gap-2">
                    <div className="w-2 h-2 bg-[#c4a47c] rounded-full animate-pulse" />
                    <span className="text-[11px] tracking-[0.2em] uppercase text-[#8a7a6a]">
                      Open to new projects
                    </span>
                  </div>
                </div>

                <Rule />

                <div>
                  <SmallCaps>Based In</SmallCaps>
                  <p className="mt-5 text-[#2c2c2c] text-[15px]">
                    Working globally, available remotely.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          FOOTER
      ════════════════════════════════════════════ */}
      <footer className="px-8 py-16 border-t border-[#d4ccc2]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <span
            className="text-2xl tracking-[-0.02em] text-[#1a1a1a]"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Methkal
          </span>
          <span className="text-[10px] tracking-[0.3em] uppercase text-[#8a7a6a]">
            &copy; {new Date().getFullYear()} &mdash; All rights reserved
          </span>
        </div>
      </footer>
    </div>
  );
}
