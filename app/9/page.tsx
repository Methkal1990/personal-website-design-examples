import Link from "next/link";

/* ──────────────────────────────────────────────
   Helper: Gradient Orb — decorative blurred orb
   ────────────────────────────────────────────── */
function GradientOrb({
  colors,
  size,
  className,
}: {
  colors: string;
  size: number;
  className?: string;
}) {
  return (
    <div
      className={`absolute rounded-full blur-3xl opacity-30 pointer-events-none ${className || ""}`}
      style={{ width: size, height: size, background: colors }}
    />
  );
}

/* ──────────────────────────────────────────────
   Helper: Image Placeholder
   ────────────────────────────────────────────── */
function Placeholder({
  label,
  className,
}: {
  label: string;
  className?: string;
}) {
  return (
    <div
      className={`flex items-center justify-center bg-gradient-to-br from-[#a855f7]/10 to-[#06b6d4]/10 rounded-2xl ${className || ""}`}
    >
      <span className="text-sm text-[#a855f7]/40">{label}</span>
    </div>
  );
}

/* ──────────────────────────────────────────────
   Helper: Glass Card
   ────────────────────────────────────────────── */
function GlassCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-3xl shadow-[0_8px_60px_rgba(168,85,247,0.15)] ${className || ""}`}
      style={{
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        background: "rgba(255,255,255,0.7)",
        border: "1px solid rgba(255,255,255,0.3)",
      }}
    >
      {children}
    </div>
  );
}

/* ──────────────────────────────────────────────
   Data
   ────────────────────────────────────────────── */
const projects = [
  {
    title: "AI Writing Assistant",
    description:
      "An intelligent writing companion powered by large language models that helps craft, edit, and refine content with contextual understanding.",
    tags: ["LLM", "NLP", "React"],
    gradient: "from-[#a855f7] to-[#ec4899]",
  },
  {
    title: "Semantic Search Engine",
    description:
      "Vector-based search platform that understands meaning, not just keywords. Built on embeddings and retrieval-augmented generation.",
    tags: ["Embeddings", "RAG", "Python"],
    gradient: "from-[#06b6d4] to-[#3b82f6]",
  },
  {
    title: "Vision Analytics Dashboard",
    description:
      "Real-time computer vision dashboard that processes video feeds and surfaces insights using multimodal AI models.",
    tags: ["Computer Vision", "Streaming", "Next.js"],
    gradient: "from-[#ec4899] to-[#f0abfc]",
  },
  {
    title: "Autonomous Agent Framework",
    description:
      "A modular framework for building autonomous AI agents that can plan, reason, and execute multi-step tasks with tool use.",
    tags: ["Agents", "Tool Use", "TypeScript"],
    gradient: "from-[#3b82f6] to-[#06b6d4]",
  },
];

const services = [
  {
    title: "AI Strategy & Consulting",
    description:
      "Helping teams identify where AI creates real value. From opportunity mapping to implementation roadmaps, I guide organizations through the AI landscape.",
    icon: "~",
    gradient: "from-[#a855f7] to-[#3b82f6]",
  },
  {
    title: "Custom AI Development",
    description:
      "End-to-end development of AI-powered products. Fine-tuned models, RAG pipelines, intelligent agents, and production-grade ML systems.",
    icon: "><",
    gradient: "from-[#06b6d4] to-[#ec4899]",
  },
  {
    title: "Technical Workshops",
    description:
      "Hands-on sessions for engineering teams on LLMs, prompt engineering, embeddings, and building with the latest AI tooling.",
    icon: "[]",
    gradient: "from-[#ec4899] to-[#f0abfc]",
  },
];

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Newsletter", href: "#newsletter" },
  { label: "Contact", href: "#contact" },
];

/* ──────────────────────────────────────────────
   Page Component
   ────────────────────────────────────────────── */
export default function AuroraPage() {
  return (
    <div
      className="min-h-screen bg-[#fafafa] text-gray-900 selection:bg-[#a855f7] selection:text-white overflow-hidden"
      style={{ fontFamily: "var(--font-dm-sans)" }}
    >
      {/* =============================================
          GLOBAL FLOATING ORBS
          ============================================= */}
      <GradientOrb
        colors="radial-gradient(circle, #a855f7, #ec4899)"
        size={600}
        className="top-[-200px] left-[-150px] animate-float"
      />
      <GradientOrb
        colors="radial-gradient(circle, #06b6d4, #3b82f6)"
        size={500}
        className="top-[300px] right-[-200px] animate-rotate-slow"
      />
      <GradientOrb
        colors="radial-gradient(circle, #ec4899, #f0abfc)"
        size={400}
        className="top-[900px] left-[-100px] animate-float"
      />
      <GradientOrb
        colors="radial-gradient(circle, #3b82f6, #06b6d4)"
        size={550}
        className="top-[1600px] right-[-150px] animate-rotate-slow"
      />
      <GradientOrb
        colors="radial-gradient(circle, #f0abfc, #a855f7)"
        size={350}
        className="top-[2400px] left-[10%] animate-float"
      />
      <GradientOrb
        colors="radial-gradient(circle, #06b6d4, #ec4899)"
        size={450}
        className="top-[3200px] right-[5%] animate-rotate-slow"
      />
      <GradientOrb
        colors="radial-gradient(circle, #a855f7, #3b82f6)"
        size={380}
        className="top-[4000px] left-[-80px] animate-float"
      />

      {/* =============================================
          BACK LINK
          ============================================= */}
      <div className="relative z-50 px-6 py-3">
        <Link
          href="/"
          className="text-sm text-gray-500 hover:text-[#a855f7] transition-colors duration-300"
          style={{ fontFamily: "var(--font-dm-sans)" }}
        >
          &larr; Back to versions
        </Link>
      </div>

      {/* =============================================
          HERO SECTION
          ============================================= */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden">
        {/* Hero gradient background */}
        <div
          className="absolute inset-0 -z-10"
          style={{
            background:
              "linear-gradient(135deg, #a855f7 0%, #06b6d4 25%, #ec4899 50%, #3b82f6 75%, #f0abfc 100%)",
            opacity: 0.07,
          }}
        />

        {/* Additional hero orbs */}
        <div
          className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full blur-3xl opacity-20 animate-float"
          style={{
            background: "radial-gradient(circle, #a855f7, transparent)",
          }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full blur-3xl opacity-15 animate-rotate-slow"
          style={{
            background: "radial-gradient(circle, #06b6d4, transparent)",
          }}
        />

        {/* Glassmorphism Nav */}
        <nav className="absolute top-16 left-1/2 -translate-x-1/2 z-40 animate-fade-in">
          <div
            className="flex items-center gap-1 sm:gap-6 px-4 sm:px-8 py-3 rounded-full shadow-[0_8px_60px_rgba(168,85,247,0.12)]"
            style={{
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              background: "rgba(255,255,255,0.7)",
              border: "1px solid rgba(255,255,255,0.3)",
            }}
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-gray-600 hover:text-[#a855f7] transition-colors duration-300 px-2 py-1"
                style={{ fontFamily: "var(--font-dm-sans)" }}
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>

        {/* Hero Content */}
        <div className="relative z-10 text-center max-w-4xl mx-auto animate-fade-up">
          <div className="mb-6">
            <span
              className="inline-block px-5 py-2 rounded-full text-sm font-medium text-[#a855f7] mb-8"
              style={{
                backdropFilter: "blur(10px)",
                WebkitBackdropFilter: "blur(10px)",
                background: "rgba(168,85,247,0.08)",
                border: "1px solid rgba(168,85,247,0.15)",
              }}
            >
              Software Engineer &middot; AI Builder &middot; Consultant
            </span>
          </div>
          <h1
            className="text-6xl sm:text-7xl md:text-8xl font-bold tracking-tight mb-6"
            style={{
              fontFamily: "var(--font-sora)",
              background:
                "linear-gradient(135deg, #a855f7 0%, #06b6d4 40%, #ec4899 70%, #3b82f6 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Methkal
          </h1>
          <p className="text-xl sm:text-2xl text-gray-500 max-w-2xl mx-auto leading-relaxed mb-10">
            Building at the intersection of{" "}
            <span className="text-[#a855f7] font-medium">artificial intelligence</span>{" "}
            and{" "}
            <span className="text-[#06b6d4] font-medium">elegant software</span>.
            Turning complex ideas into products that feel like magic.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#projects"
              className="px-8 py-3.5 rounded-full text-white font-medium text-sm transition-all duration-300 hover:shadow-[0_8px_40px_rgba(168,85,247,0.35)] hover:scale-105"
              style={{
                background:
                  "linear-gradient(135deg, #a855f7, #06b6d4)",
              }}
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="px-8 py-3.5 rounded-full font-medium text-sm text-gray-600 hover:text-[#a855f7] transition-all duration-300 hover:scale-105"
              style={{
                backdropFilter: "blur(10px)",
                WebkitBackdropFilter: "blur(10px)",
                background: "rgba(255,255,255,0.6)",
                border: "1px solid rgba(168,85,247,0.2)",
              }}
            >
              Get in Touch
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-float">
          <div className="w-6 h-10 rounded-full border-2 border-[#a855f7]/30 flex items-start justify-center p-1.5">
            <div className="w-1.5 h-3 rounded-full bg-[#a855f7]/40" />
          </div>
        </div>
      </section>

      {/* =============================================
          ABOUT SECTION
          ============================================= */}
      <section id="about" className="relative py-32 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16 animate-fade-up">
            <span className="text-sm font-medium text-[#a855f7] tracking-wider uppercase">
              About
            </span>
            <h2
              className="text-4xl sm:text-5xl font-bold mt-3"
              style={{
                fontFamily: "var(--font-sora)",
                background: "linear-gradient(135deg, #a855f7, #06b6d4)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              A bit about me
            </h2>
          </div>

          <div className="grid md:grid-cols-5 gap-8 items-center">
            {/* Photo placeholder */}
            <div className="md:col-span-2 animate-fade-up">
              <div className="relative">
                <div
                  className="absolute inset-0 rounded-3xl -rotate-3"
                  style={{
                    background:
                      "linear-gradient(135deg, #a855f7, #06b6d4, #ec4899)",
                    opacity: 0.15,
                  }}
                />
                <Placeholder
                  label="Portrait"
                  className="h-80 relative z-10"
                />
              </div>
            </div>

            {/* Bio */}
            <div className="md:col-span-3 animate-fade-up">
              <GlassCard className="p-8 sm:p-10">
                <p className="text-lg text-gray-600 leading-relaxed mb-6">
                  I am a software engineer deeply passionate about the
                  transformative potential of artificial intelligence. For
                  years, I have been immersed in building AI-powered
                  products -- from intelligent assistants and semantic
                  search engines to autonomous agent frameworks.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed mb-6">
                  Beyond building, I provide{" "}
                  <span className="text-[#a855f7] font-medium">
                    consultancy services
                  </span>{" "}
                  to teams navigating the AI landscape, write a{" "}
                  <span className="text-[#06b6d4] font-medium">newsletter</span>{" "}
                  exploring the cutting edge of AI, and constantly
                  experiment with new ideas at the frontier of what is
                  possible.
                </p>
                <div className="flex flex-wrap gap-3">
                  {[
                    "TypeScript",
                    "Python",
                    "React",
                    "Next.js",
                    "LLMs",
                    "RAG",
                    "AI Agents",
                    "ML Ops",
                  ].map((skill) => (
                    <span
                      key={skill}
                      className="px-4 py-1.5 rounded-full text-sm text-[#a855f7] font-medium"
                      style={{
                        background: "rgba(168,85,247,0.06)",
                        border: "1px solid rgba(168,85,247,0.12)",
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </GlassCard>
            </div>
          </div>
        </div>
      </section>

      {/* =============================================
          PROJECTS SECTION
          ============================================= */}
      <section id="projects" className="relative py-32 px-6">
        {/* Section background gradient */}
        <div
          className="absolute inset-0 -z-10"
          style={{
            background:
              "linear-gradient(180deg, transparent 0%, rgba(168,85,247,0.03) 30%, rgba(6,182,212,0.03) 70%, transparent 100%)",
          }}
        />

        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-up">
            <span className="text-sm font-medium text-[#06b6d4] tracking-wider uppercase">
              Projects
            </span>
            <h2
              className="text-4xl sm:text-5xl font-bold mt-3"
              style={{
                fontFamily: "var(--font-sora)",
                background: "linear-gradient(135deg, #06b6d4, #ec4899)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              What I have been building
            </h2>
            <p className="text-gray-500 mt-4 max-w-xl mx-auto">
              A selection of AI projects exploring the boundaries of what
              intelligent systems can do.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-8">
            {projects.map((project, i) => (
              <div key={project.title} className="animate-fade-up">
                <GlassCard className="overflow-hidden group hover:shadow-[0_12px_80px_rgba(168,85,247,0.2)] transition-all duration-500 hover:-translate-y-1">
                  {/* Gradient accent top */}
                  <div
                    className={`h-1.5 bg-gradient-to-r ${project.gradient}`}
                  />
                  {/* Image placeholder */}
                  <Placeholder
                    label={`Project ${i + 1}`}
                    className="h-48 mx-6 mt-6"
                  />
                  <div className="p-6 pt-5">
                    <h3
                      className="text-xl font-bold mb-2"
                      style={{ fontFamily: "var(--font-sora)" }}
                    >
                      {project.title}
                    </h3>
                    <p className="text-gray-500 text-sm leading-relaxed mb-4">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs px-3 py-1 rounded-full font-medium text-[#a855f7]/70"
                          style={{
                            background: "rgba(168,85,247,0.06)",
                            border: "1px solid rgba(168,85,247,0.1)",
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </GlassCard>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =============================================
          SERVICES SECTION
          ============================================= */}
      <section id="services" className="relative py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-up">
            <span className="text-sm font-medium text-[#ec4899] tracking-wider uppercase">
              Services
            </span>
            <h2
              className="text-4xl sm:text-5xl font-bold mt-3"
              style={{
                fontFamily: "var(--font-sora)",
                background: "linear-gradient(135deg, #ec4899, #a855f7)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              How I can help
            </h2>
            <p className="text-gray-500 mt-4 max-w-xl mx-auto">
              From strategy to hands-on engineering, I help teams unlock the
              power of AI.
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-8">
            {services.map((service) => (
              <div key={service.title} className="animate-fade-up">
                <GlassCard className="p-8 h-full hover:shadow-[0_12px_80px_rgba(168,85,247,0.2)] transition-all duration-500 hover:-translate-y-1 relative overflow-hidden">
                  {/* Gradient accent */}
                  <div
                    className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${service.gradient}`}
                  />
                  {/* Icon */}
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center text-white text-lg font-bold mb-6"
                    style={{
                      background: `linear-gradient(135deg, ${service.gradient.includes("a855f7") ? "#a855f7" : "#06b6d4"}, ${service.gradient.includes("ec4899") ? "#ec4899" : "#3b82f6"})`,
                    }}
                  >
                    {service.icon}
                  </div>
                  <h3
                    className="text-xl font-bold mb-3"
                    style={{ fontFamily: "var(--font-sora)" }}
                  >
                    {service.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    {service.description}
                  </p>
                </GlassCard>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =============================================
          NEWSLETTER SECTION
          ============================================= */}
      <section id="newsletter" className="relative py-32 px-6 overflow-hidden">
        {/* Rich gradient background */}
        <div
          className="absolute inset-0 -z-10"
          style={{
            background:
              "linear-gradient(135deg, rgba(168,85,247,0.06) 0%, rgba(6,182,212,0.06) 33%, rgba(236,72,153,0.06) 66%, rgba(59,130,246,0.06) 100%)",
          }}
        />
        {/* Decorative orbs for this section */}
        <div
          className="absolute top-10 right-[10%] w-64 h-64 rounded-full blur-3xl opacity-20 animate-float pointer-events-none"
          style={{
            background: "radial-gradient(circle, #a855f7, transparent)",
          }}
        />
        <div
          className="absolute bottom-10 left-[10%] w-48 h-48 rounded-full blur-3xl opacity-20 animate-rotate-slow pointer-events-none"
          style={{
            background: "radial-gradient(circle, #06b6d4, transparent)",
          }}
        />

        <div className="max-w-2xl mx-auto text-center relative z-10">
          <div className="animate-fade-up">
            <span className="text-sm font-medium text-[#3b82f6] tracking-wider uppercase">
              Newsletter
            </span>
            <h2
              className="text-4xl sm:text-5xl font-bold mt-3 mb-4"
              style={{
                fontFamily: "var(--font-sora)",
                background: "linear-gradient(135deg, #3b82f6, #a855f7, #ec4899)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Stay in the loop
            </h2>
            <p className="text-gray-500 mb-10 max-w-lg mx-auto">
              Weekly insights on AI engineering, emerging tools, and building
              intelligent products. Join a growing community of builders
              and thinkers.
            </p>
          </div>

          <div className="animate-fade-up">
            <GlassCard className="p-8 sm:p-10">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1 relative">
                  <input
                    type="email"
                    placeholder="you@example.com"
                    className="w-full px-6 py-3.5 rounded-full text-sm text-gray-700 outline-none placeholder:text-gray-400 transition-all duration-300 focus:shadow-[0_0_30px_rgba(168,85,247,0.15)]"
                    style={{
                      backdropFilter: "blur(10px)",
                      WebkitBackdropFilter: "blur(10px)",
                      background: "rgba(255,255,255,0.8)",
                      border: "1px solid rgba(168,85,247,0.15)",
                    }}
                  />
                </div>
                <button
                  className="px-8 py-3.5 rounded-full text-white font-medium text-sm transition-all duration-300 hover:shadow-[0_8px_40px_rgba(168,85,247,0.35)] hover:scale-105 shrink-0"
                  style={{
                    background:
                      "linear-gradient(135deg, #a855f7, #06b6d4)",
                  }}
                >
                  Subscribe
                </button>
              </div>
              <p className="text-xs text-gray-400 mt-4">
                No spam, ever. Unsubscribe at any time.
              </p>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* =============================================
          CONTACT SECTION
          ============================================= */}
      <section id="contact" className="relative py-32 px-6 overflow-hidden">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16 animate-fade-up">
            <span className="text-sm font-medium text-[#f0abfc] tracking-wider uppercase">
              Contact
            </span>
            <h2
              className="text-4xl sm:text-5xl font-bold mt-3"
              style={{
                fontFamily: "var(--font-sora)",
                background: "linear-gradient(135deg, #f0abfc, #a855f7, #06b6d4)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Let us connect
            </h2>
            <p className="text-gray-500 mt-4 max-w-lg mx-auto">
              Have a project in mind, need AI guidance, or just want to talk
              about the future of technology? I would love to hear from you.
            </p>
          </div>

          <div className="animate-fade-up">
            <GlassCard className="p-10 sm:p-14 relative overflow-hidden">
              {/* Subtle gradient decoration inside card */}
              <div
                className="absolute top-0 right-0 w-64 h-64 rounded-full blur-3xl opacity-10 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle, #a855f7, transparent)",
                }}
              />
              <div
                className="absolute bottom-0 left-0 w-48 h-48 rounded-full blur-3xl opacity-10 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle, #06b6d4, transparent)",
                }}
              />

              <div className="relative z-10 grid sm:grid-cols-2 gap-10">
                {/* Left: Contact info */}
                <div>
                  <h3
                    className="text-2xl font-bold mb-6"
                    style={{ fontFamily: "var(--font-sora)" }}
                  >
                    Get in touch
                  </h3>
                  <div className="space-y-5">
                    <div>
                      <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">
                        Email
                      </p>
                      <p className="text-gray-700 font-medium">
                        hello@methkal.dev
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">
                        Social
                      </p>
                      <div className="flex gap-4">
                        {["Twitter / X", "GitHub", "LinkedIn"].map(
                          (platform) => (
                            <span
                              key={platform}
                              className="text-sm text-gray-600 hover:text-[#a855f7] cursor-pointer transition-colors duration-300"
                            >
                              {platform}
                            </span>
                          )
                        )}
                      </div>
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">
                        Location
                      </p>
                      <p className="text-gray-700 font-medium">
                        Available worldwide, remotely
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right: Quick form */}
                <div className="space-y-4">
                  <div>
                    <input
                      type="text"
                      placeholder="Your name"
                      className="w-full px-5 py-3 rounded-2xl text-sm text-gray-700 outline-none placeholder:text-gray-400 transition-all duration-300 focus:shadow-[0_0_30px_rgba(168,85,247,0.12)]"
                      style={{
                        background: "rgba(255,255,255,0.6)",
                        border: "1px solid rgba(168,85,247,0.12)",
                      }}
                    />
                  </div>
                  <div>
                    <input
                      type="email"
                      placeholder="Your email"
                      className="w-full px-5 py-3 rounded-2xl text-sm text-gray-700 outline-none placeholder:text-gray-400 transition-all duration-300 focus:shadow-[0_0_30px_rgba(168,85,247,0.12)]"
                      style={{
                        background: "rgba(255,255,255,0.6)",
                        border: "1px solid rgba(168,85,247,0.12)",
                      }}
                    />
                  </div>
                  <div>
                    <textarea
                      placeholder="Tell me about your project..."
                      rows={4}
                      className="w-full px-5 py-3 rounded-2xl text-sm text-gray-700 outline-none placeholder:text-gray-400 resize-none transition-all duration-300 focus:shadow-[0_0_30px_rgba(168,85,247,0.12)]"
                      style={{
                        background: "rgba(255,255,255,0.6)",
                        border: "1px solid rgba(168,85,247,0.12)",
                      }}
                    />
                  </div>
                  <button
                    className="w-full px-8 py-3.5 rounded-2xl text-white font-medium text-sm transition-all duration-300 hover:shadow-[0_8px_40px_rgba(168,85,247,0.35)] hover:scale-[1.02]"
                    style={{
                      background:
                        "linear-gradient(135deg, #a855f7, #ec4899)",
                    }}
                  >
                    Send Message
                  </button>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* =============================================
          FOOTER
          ============================================= */}
      <footer className="relative py-16 px-6">
        <div
          className="absolute inset-0 -z-10"
          style={{
            background:
              "linear-gradient(180deg, transparent, rgba(168,85,247,0.03))",
          }}
        />
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <span
                className="text-xl font-bold"
                style={{
                  fontFamily: "var(--font-sora)",
                  background: "linear-gradient(135deg, #a855f7, #06b6d4)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Methkal
              </span>
            </div>
            <div className="flex items-center gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm text-gray-400 hover:text-[#a855f7] transition-colors duration-300"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
          <div className="mt-10 pt-8 text-center" style={{ borderTop: "1px solid rgba(168,85,247,0.1)" }}>
            <p className="text-sm text-gray-400">
              &copy; {new Date().getFullYear()} Methkal. Crafted with care and
              a love for AI.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
