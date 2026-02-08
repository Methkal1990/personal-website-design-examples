import Link from "next/link";

function Placeholder({ label, className }: { label: string; className?: string }) {
  return (
    <div className={`flex items-center justify-center bg-[#0d0d0d] border border-[#00ff41]/30 ${className || ""}`}>
      <span className="text-xs tracking-widest uppercase text-[#00ff41]/50 font-mono">&lt;{label}&gt;</span>
    </div>
  );
}

function SectionHeader({ tag, title }: { tag: string; title: string }) {
  return (
    <div className="mb-10">
      <p
        className="text-[#00ff41]/60 text-xs tracking-[0.3em] uppercase mb-2"
        style={{ fontFamily: "var(--font-share-tech-mono)" }}
      >
        [{tag}]
      </p>
      <h2
        className="text-2xl md:text-4xl font-bold text-[#00ff41] hover:animate-glitch"
        style={{
          fontFamily: "var(--font-orbitron)",
          textShadow: "0 0 10px #00ff41, 0 0 20px #00ff41, 0 0 40px #00ff41",
        }}
      >
        {title}
      </h2>
      <div className="mt-3 h-px bg-gradient-to-r from-[#00ff41] via-[#00ff41]/40 to-transparent" />
    </div>
  );
}

function NeonDivider() {
  return (
    <div className="w-full py-8 flex items-center justify-center gap-2">
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#00ff41]/40 to-[#00ff41]/20" />
      <span className="text-[#00ff41]/30 text-xs" style={{ fontFamily: "var(--font-share-tech-mono)" }}>
        &#x2588;&#x2588;&#x2588;
      </span>
      <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#00ff41]/40 to-[#00ff41]/20" />
    </div>
  );
}

const projects = [
  {
    name: "NEURAL_FORGE",
    status: "ACTIVE",
    description: "AI-powered code generation engine. Transforms natural language specifications into production-ready modules.",
    tech: ["Python", "LLMs", "FastAPI", "Docker"],
    color: "#00ff41",
  },
  {
    name: "SYNTH_MIND",
    status: "ACTIVE",
    description: "Autonomous AI agent framework for complex multi-step reasoning and task execution across domains.",
    tech: ["TypeScript", "LangChain", "Next.js", "Redis"],
    color: "#00ffff",
  },
  {
    name: "DATA_PULSE",
    status: "BETA",
    description: "Real-time analytics dashboard with AI-driven anomaly detection and predictive intelligence overlays.",
    tech: ["React", "D3.js", "Python", "PostgreSQL"],
    color: "#ff00ff",
  },
  {
    name: "VOID_SEARCH",
    status: "DEV",
    description: "Semantic search engine using vector embeddings and RAG pipelines for knowledge-dense corpora.",
    tech: ["Embeddings", "Pinecone", "Next.js", "OpenAI"],
    color: "#00ff41",
  },
];

const services = [
  {
    label: "AI_STRATEGY_CONSULTING",
    detail: "End-to-end AI strategy and roadmap development for organizations seeking to integrate intelligent systems.",
  },
  {
    label: "LLM_INTEGRATION",
    detail: "Custom LLM fine-tuning, prompt engineering, and deployment pipelines for production-grade AI applications.",
  },
  {
    label: "FULL_STACK_DEVELOPMENT",
    detail: "Architecture and development of scalable web applications with AI-native features and real-time capabilities.",
  },
  {
    label: "TECHNICAL_ADVISORY",
    detail: "Fractional CTO services, code audits, and technical due diligence for AI-focused startups and ventures.",
  },
  {
    label: "WORKSHOP_TRAINING",
    detail: "Hands-on workshops on AI engineering, prompt design, and building with modern LLM toolchains.",
  },
];

export default function CyberpunkPage() {
  return (
    <div
      className="relative min-h-screen bg-[#0a0a0a] text-[#00ff41] overflow-hidden"
      style={{ fontFamily: "var(--font-share-tech-mono)" }}
    >
      {/* ===== SCANLINE OVERLAY ===== */}
      <div
        className="fixed inset-0 pointer-events-none z-50"
        style={{
          background:
            "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,255,65,0.03) 2px, rgba(0,255,65,0.03) 4px)",
        }}
      />

      {/* ===== CRT VIGNETTE OVERLAY ===== */}
      <div
        className="fixed inset-0 pointer-events-none z-40"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.6) 100%)",
        }}
      />

      {/* ===== GRID BACKGROUND ===== */}
      <div
        className="fixed inset-0 pointer-events-none z-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(#00ff41 1px, transparent 1px), linear-gradient(90deg, #00ff41 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* ===== TOP BAR ===== */}
      <nav className="relative z-30 border-b border-[#00ff41]/20 bg-[#0a0a0a]/90 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link
            href="/"
            className="text-[#00ff41] text-sm hover:text-[#00ffff] transition-colors"
            style={{ fontFamily: "var(--font-share-tech-mono)" }}
          >
            <span className="text-[#00ff41]/50">root@methkal:~$</span> cd ../
            <span className="ml-1 text-[#00ffff]">[ BACK ]</span>
          </Link>
          <div className="hidden md:flex items-center gap-6 text-xs text-[#00ff41]/50">
            <span>SYS.STATUS: <span className="text-[#00ff41]">ONLINE</span></span>
            <span className="animate-blink">&#x2588;</span>
            <span>v3.0.77</span>
          </div>
        </div>
      </nav>

      {/* ============================================================ */}
      {/* HERO — TERMINAL BOOT SEQUENCE                                */}
      {/* ============================================================ */}
      <section className="relative z-10 min-h-[90vh] flex items-center justify-center px-6">
        <div className="max-w-4xl w-full">
          {/* Terminal Window */}
          <div className="border border-[#00ff41]/30 bg-[#0a0a0a]/80 backdrop-blur-sm">
            {/* Title Bar */}
            <div className="flex items-center gap-2 px-4 py-2 border-b border-[#00ff41]/20 bg-[#0d0d0d]">
              <div className="w-3 h-3 rounded-full bg-[#ff5f56] border border-[#ff5f56]/50" />
              <div className="w-3 h-3 rounded-full bg-[#ffbd2e] border border-[#ffbd2e]/50" />
              <div className="w-3 h-3 rounded-full bg-[#27c93f] border border-[#27c93f]/50" />
              <span className="ml-3 text-[10px] text-[#00ff41]/40 tracking-widest uppercase">
                methkal_terminal_v3.0 -- bash -- 120x40
              </span>
            </div>

            {/* Terminal Body */}
            <div className="p-6 md:p-10 space-y-4 text-sm md:text-base">
              <p className="text-[#00ff41]/50">
                <span className="text-[#00ffff]">[BOOT]</span> INITIALIZING SYSTEM...
              </p>
              <p className="text-[#00ff41]/50">
                <span className="text-[#00ffff]">[LOAD]</span> Loading neural networks... <span className="text-[#00ff41]">OK</span>
              </p>
              <p className="text-[#00ff41]/50">
                <span className="text-[#00ffff]">[LOAD]</span> Mounting knowledge base... <span className="text-[#00ff41]">OK</span>
              </p>
              <p className="text-[#00ff41]/50">
                <span className="text-[#00ffff]">[LOAD]</span> Establishing data links... <span className="text-[#00ff41]">OK</span>
              </p>
              <p className="text-[#00ff41]/40">
                <span className="text-[#ff00ff]">[WARN]</span> Creativity module: OVERDRIVE
              </p>
              <p className="text-[#00ff41]/50">
                <span className="text-[#00ffff]">[INIT]</span> All systems nominal. Welcome.
              </p>

              <div className="pt-6 border-t border-[#00ff41]/10">
                <p className="text-[#00ff41]/40 text-xs tracking-[0.2em] mb-4">
                  &gt; IDENTITY LOADED
                </p>
                <h1
                  className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tight text-[#00ff41] mb-4 animate-pulse-glow"
                  style={{
                    fontFamily: "var(--font-orbitron)",
                    textShadow:
                      "0 0 10px #00ff41, 0 0 20px #00ff41, 0 0 40px #00ff41, 0 0 80px #00ff41",
                  }}
                >
                  METHKAL
                </h1>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-base md:text-lg">
                  <span className="text-[#00ffff]">&gt;</span>
                  <span
                    className="text-[#00ffff]"
                    style={{
                      textShadow: "0 0 8px #00ffff, 0 0 16px #00ffff",
                    }}
                  >
                    SOFTWARE ENGINEER
                  </span>
                  <span className="text-[#00ff41]/30">//</span>
                  <span
                    className="text-[#ff00ff]"
                    style={{
                      textShadow: "0 0 8px #ff00ff, 0 0 16px #ff00ff",
                    }}
                  >
                    AI ARCHITECT
                  </span>
                  <span className="text-[#00ff41]/30">//</span>
                  <span
                    className="text-[#00ff41]"
                    style={{
                      textShadow: "0 0 8px #00ff41, 0 0 16px #00ff41",
                    }}
                  >
                    CONSULTANT
                  </span>
                  <span className="animate-blink text-[#00ff41]">&#x2588;</span>
                </div>
              </div>

              <div className="pt-6 flex flex-col sm:flex-row gap-4 text-sm">
                <Link
                  href="#projects"
                  className="border border-[#00ff41]/50 px-6 py-3 text-center text-[#00ff41] hover:bg-[#00ff41]/10 hover:border-[#00ff41] transition-all hover:shadow-[0_0_20px_rgba(0,255,65,0.3)]"
                >
                  &gt; VIEW_PROJECTS
                </Link>
                <Link
                  href="#contact"
                  className="border border-[#ff00ff]/50 px-6 py-3 text-center text-[#ff00ff] hover:bg-[#ff00ff]/10 hover:border-[#ff00ff] transition-all hover:shadow-[0_0_20px_rgba(255,0,255,0.3)]"
                >
                  &gt; INIT_CONTACT
                </Link>
              </div>
            </div>
          </div>

          {/* Decorative line under terminal */}
          <div className="mt-6 flex items-center gap-2 text-[10px] text-[#00ff41]/20 tracking-widest">
            <span>&#x2500;&#x2500;&#x2500;&#x2500;</span>
            <span>END_BOOT_SEQUENCE</span>
            <span className="flex-1 border-b border-dashed border-[#00ff41]/10" />
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* ABOUT — TERMINAL OUTPUT                                      */}
      {/* ============================================================ */}
      <section className="relative z-10 py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <SectionHeader tag="0x01" title="ABOUT.SYS" />

          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-1">
              <Placeholder label="AVATAR_RENDER" className="h-64 md:h-full" />
            </div>

            <div className="md:col-span-2 space-y-4">
              <div className="border border-[#00ff41]/20 bg-[#0d0d0d]/80 p-6 space-y-3 text-sm leading-relaxed">
                <p className="text-[#00ff41]/40 text-xs">
                  root@methkal:~$ cat ./about.txt
                </p>
                <div className="border-t border-[#00ff41]/10 pt-3">
                  <p className="text-[#00ff41]/80">
                    <span className="text-[#00ffff]">&gt;</span> Software engineer with deep focus on artificial intelligence and its real-world applications. I architect systems that bridge the gap between cutting-edge AI research and production-grade software.
                  </p>
                </div>
                <p className="text-[#00ff41]/80">
                  <span className="text-[#ff00ff]">&gt;</span> Building at the intersection of AI and engineering, I help organizations integrate intelligent systems into their core infrastructure. From LLM-powered applications to autonomous agent frameworks, I turn complex AI capabilities into reliable, scalable products.
                </p>
                <p className="text-[#00ff41]/80">
                  <span className="text-[#00ffff]">&gt;</span> When I am not consulting or building, I write a newsletter dissecting the latest in AI engineering, sharing frameworks, insights, and practical techniques with a growing community of builders.
                </p>
              </div>

              {/* Stats Row */}
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: "PROJECTS", value: "20+", color: "#00ff41" },
                  { label: "CLIENTS", value: "15+", color: "#00ffff" },
                  { label: "SUBSCRIBERS", value: "2K+", color: "#ff00ff" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="border border-[#00ff41]/20 bg-[#0d0d0d] p-4 text-center"
                  >
                    <p
                      className="text-2xl font-bold"
                      style={{
                        fontFamily: "var(--font-orbitron)",
                        color: stat.color,
                        textShadow: `0 0 10px ${stat.color}, 0 0 20px ${stat.color}`,
                      }}
                    >
                      {stat.value}
                    </p>
                    <p className="text-[8px] tracking-[0.2em] text-[#00ff41]/40 mt-1">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Tech Stack */}
              <div className="border border-[#00ff41]/20 bg-[#0d0d0d]/80 p-4">
                <p className="text-[10px] text-[#00ff41]/40 tracking-[0.2em] mb-3">
                  &gt; LOADED_MODULES:
                </p>
                <div className="flex flex-wrap gap-2">
                  {["Python", "TypeScript", "React", "Next.js", "Node.js", "LangChain", "OpenAI", "FastAPI", "PostgreSQL", "Docker", "AWS", "Vercel"].map((tech) => (
                    <span
                      key={tech}
                      className="border border-[#00ff41]/30 bg-[#00ff41]/5 px-3 py-1 text-[10px] tracking-wider text-[#00ff41]/70 hover:bg-[#00ff41]/10 hover:text-[#00ff41] hover:border-[#00ff41]/60 transition-all cursor-default"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <NeonDivider />

      {/* ============================================================ */}
      {/* PROJECTS — NEON-BORDERED CARDS                               */}
      {/* ============================================================ */}
      <section id="projects" className="relative z-10 py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <SectionHeader tag="0x02" title="PROJECTS.EXE" />

          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project) => (
              <div
                key={project.name}
                className="group border bg-[#0d0d0d]/80 p-6 transition-all duration-300 hover:translate-y-[-2px]"
                style={{
                  borderColor: `${project.color}33`,
                  boxShadow: `inset 0 0 30px ${project.color}08`,
                }}
              >
                {/* Project Header */}
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3
                      className="text-lg font-bold tracking-wide mb-1 group-hover:animate-glitch"
                      style={{
                        fontFamily: "var(--font-orbitron)",
                        color: project.color,
                        textShadow: `0 0 8px ${project.color}, 0 0 16px ${project.color}`,
                      }}
                    >
                      {project.name}
                    </h3>
                    <p className="text-[10px] tracking-[0.2em] text-[#00ff41]/30">
                      CLASSIFICATION: {project.name.replace("_", "-")}
                    </p>
                  </div>
                  <span
                    className="text-[9px] tracking-[0.15em] px-3 py-1 border animate-pulse-glow"
                    style={{
                      color: project.color,
                      borderColor: `${project.color}66`,
                      textShadow: `0 0 6px ${project.color}`,
                    }}
                  >
                    [{project.status}]
                  </span>
                </div>

                {/* Image Placeholder */}
                <Placeholder label={`${project.name}_PREVIEW`} className="h-36 mb-4" />

                {/* Description */}
                <p className="text-sm text-[#00ff41]/60 leading-relaxed mb-4">
                  <span className="text-[#00ffff]">&gt;</span> {project.description}
                </p>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-[9px] tracking-wider px-2 py-0.5 border"
                      style={{
                        color: `${project.color}99`,
                        borderColor: `${project.color}30`,
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Action */}
                <div className="border-t pt-3" style={{ borderColor: `${project.color}15` }}>
                  <Link
                    href="#"
                    className="text-xs tracking-widest transition-all hover:tracking-[0.3em]"
                    style={{
                      color: project.color,
                      textShadow: `0 0 6px ${project.color}`,
                    }}
                  >
                    &gt; ACCESS_REPO &#x2192;
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <p className="text-xs text-[#00ff41]/30 tracking-[0.2em]">
              &#x2500;&#x2500; DISPLAYING 4 OF 20+ ARCHIVED PROJECTS &#x2500;&#x2500;
            </p>
          </div>
        </div>
      </section>

      <NeonDivider />

      {/* ============================================================ */}
      {/* SERVICES — TERMINAL LIST WITH SCANLINE                       */}
      {/* ============================================================ */}
      <section id="services" className="relative z-10 py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <SectionHeader tag="0x03" title="SERVICES.DAT" />

          <div className="border border-[#00ffff]/20 bg-[#0d0d0d]/80 relative overflow-hidden">
            {/* Scanline effect inside this panel */}
            <div
              className="absolute inset-0 pointer-events-none animate-scanline opacity-10"
              style={{
                background:
                  "linear-gradient(transparent 0%, rgba(0,255,255,0.15) 50%, transparent 100%)",
                height: "30%",
              }}
            />

            <div className="p-6 md:p-8 space-y-0 divide-y divide-[#00ffff]/10">
              {services.map((service, i) => (
                <div
                  key={service.label}
                  className="group py-6 first:pt-0 last:pb-0"
                >
                  <div className="flex items-start gap-4">
                    <span
                      className="text-[#00ffff] text-lg flex-shrink-0 mt-0.5 group-hover:animate-pulse-glow"
                      style={{
                        textShadow: "0 0 8px #00ffff, 0 0 16px #00ffff",
                      }}
                    >
                      &gt;
                    </span>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-[#00ffff]/30 text-xs">
                          [{String(i + 1).padStart(2, "0")}]
                        </span>
                        <h3
                          className="text-sm md:text-base font-bold tracking-wider text-[#00ffff] group-hover:animate-glitch"
                          style={{
                            fontFamily: "var(--font-orbitron)",
                            textShadow: "0 0 6px #00ffff, 0 0 12px #00ffff",
                          }}
                        >
                          {service.label}
                        </h3>
                      </div>
                      <p className="text-sm text-[#00ff41]/50 leading-relaxed pl-9">
                        {service.detail}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom bar */}
            <div className="border-t border-[#00ffff]/20 bg-[#0d0d0d] px-6 py-3 flex items-center justify-between text-[10px] text-[#00ffff]/30 tracking-widest">
              <span>&gt; {services.length} SERVICES LOADED</span>
              <span>RATE: NEGOTIABLE</span>
            </div>
          </div>

          <div className="mt-6 text-center">
            <Link
              href="#contact"
              className="inline-block border border-[#00ffff]/40 px-8 py-3 text-sm text-[#00ffff] tracking-widest hover:bg-[#00ffff]/10 hover:border-[#00ffff] transition-all hover:shadow-[0_0_30px_rgba(0,255,255,0.2)]"
              style={{
                textShadow: "0 0 6px #00ffff",
              }}
            >
              &gt; REQUEST_CONSULTATION
            </Link>
          </div>
        </div>
      </section>

      <NeonDivider />

      {/* ============================================================ */}
      {/* NEWSLETTER — SUBSCRIBE TO DATA_STREAM                        */}
      {/* ============================================================ */}
      <section id="newsletter" className="relative z-10 py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <SectionHeader tag="0x04" title="DATA_STREAM" />

          <div className="border border-[#ff00ff]/30 bg-[#0d0d0d]/80 p-8 md:p-12 text-center relative overflow-hidden">
            {/* Background glow */}
            <div
              className="absolute inset-0 opacity-5"
              style={{
                background:
                  "radial-gradient(ellipse at center, #ff00ff 0%, transparent 70%)",
              }}
            />

            <div className="relative z-10">
              <p className="text-[10px] tracking-[0.4em] text-[#ff00ff]/40 mb-4">
                &#x2588; INCOMING TRANSMISSION &#x2588;
              </p>
              <h3
                className="text-xl md:text-3xl font-bold text-[#ff00ff] mb-3 animate-pulse-glow"
                style={{
                  fontFamily: "var(--font-orbitron)",
                  textShadow: "0 0 10px #ff00ff, 0 0 20px #ff00ff, 0 0 40px #ff00ff",
                }}
              >
                SUBSCRIBE TO DATA_STREAM
              </h3>
              <p className="text-sm text-[#00ff41]/50 max-w-lg mx-auto mb-8 leading-relaxed">
                <span className="text-[#ff00ff]">&gt;</span> Weekly intelligence drops on AI engineering, system design, and the future of machine cognition. Straight to your inbox. No spam. No noise.
              </p>

              {/* Email Form */}
              <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <div className="flex-1 relative">
                  <input
                    type="email"
                    placeholder="your@email.exe"
                    className="w-full bg-[#0a0a0a] border border-[#ff00ff]/40 text-[#ff00ff] px-4 py-3 text-sm tracking-wider placeholder:text-[#ff00ff]/20 focus:outline-none focus:border-[#ff00ff] focus:shadow-[0_0_20px_rgba(255,0,255,0.2)] transition-all"
                    style={{ fontFamily: "var(--font-share-tech-mono)" }}
                  />
                </div>
                <button
                  type="button"
                  className="border border-[#ff00ff] bg-[#ff00ff]/10 text-[#ff00ff] px-6 py-3 text-sm tracking-widest hover:bg-[#ff00ff]/20 hover:shadow-[0_0_30px_rgba(255,0,255,0.3)] transition-all"
                  style={{
                    fontFamily: "var(--font-orbitron)",
                    textShadow: "0 0 6px #ff00ff",
                  }}
                >
                  SUBSCRIBE
                </button>
              </div>

              <p className="mt-6 text-[10px] text-[#00ff41]/20 tracking-[0.2em]">
                &gt; 2,000+ NODES CONNECTED TO THE STREAM
              </p>
            </div>
          </div>
        </div>
      </section>

      <NeonDivider />

      {/* ============================================================ */}
      {/* CONTACT — MATRIX-STYLE NEON LINKS                            */}
      {/* ============================================================ */}
      <section id="contact" className="relative z-10 py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <SectionHeader tag="0x05" title="CONTACT.SH" />

          <div className="grid md:grid-cols-2 gap-8">
            {/* Left — Terminal message */}
            <div className="border border-[#00ff41]/20 bg-[#0d0d0d]/80 p-6">
              <p className="text-[10px] text-[#00ff41]/40 tracking-[0.2em] mb-4">
                root@methkal:~$ cat ./contact_info.log
              </p>
              <div className="space-y-4 text-sm">
                <p className="text-[#00ff41]/70">
                  <span className="text-[#00ffff]">&gt;</span> Ready to build something that matters? Whether you need an AI strategy, a technical co-pilot, or a full-stack engineering partner, I am online and ready.
                </p>
                <p className="text-[#00ff41]/70">
                  <span className="text-[#ff00ff]">&gt;</span> Open for consulting engagements, advisory roles, and select project collaborations. Response time: typically under 24 hours.
                </p>
                <div className="border-t border-[#00ff41]/10 pt-4 mt-4">
                  <p className="text-[10px] text-[#00ff41]/30 tracking-[0.2em] mb-3">
                    &gt; SECURE_CHANNELS:
                  </p>
                  <div className="space-y-2">
                    {[
                      { label: "EMAIL", value: "hello@methkal.dev", color: "#00ff41", href: "mailto:hello@methkal.dev" },
                      { label: "GITHUB", value: "github.com/methkal", color: "#00ffff", href: "https://github.com/methkal" },
                      { label: "X/TWITTER", value: "@methkal", color: "#ff00ff", href: "https://x.com/methkal" },
                      { label: "LINKEDIN", value: "linkedin.com/in/methkal", color: "#00ffff", href: "https://linkedin.com/in/methkal" },
                    ].map((ch) => (
                      <Link
                        key={ch.label}
                        href={ch.href}
                        className="flex items-center gap-3 group/link py-1"
                      >
                        <span className="text-[10px] tracking-[0.15em] w-20" style={{ color: `${ch.color}66` }}>
                          [{ch.label}]
                        </span>
                        <span
                          className="text-sm transition-all group-hover/link:tracking-wider"
                          style={{
                            color: ch.color,
                            textShadow: `0 0 6px ${ch.color}`,
                          }}
                        >
                          {ch.value}
                        </span>
                        <span
                          className="ml-auto text-xs opacity-0 group-hover/link:opacity-100 transition-opacity"
                          style={{ color: ch.color }}
                        >
                          &#x2192;
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right — Contact Form (terminal-style) */}
            <div className="border border-[#00ff41]/20 bg-[#0d0d0d]/80 p-6">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-2 h-2 rounded-full bg-[#00ff41] animate-pulse-glow" />
                <p className="text-[10px] text-[#00ff41]/40 tracking-[0.2em]">
                  TRANSMISSION_FORM v2.1
                </p>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] text-[#00ff41]/40 tracking-[0.2em] mb-1">
                    &gt; IDENTIFIER:
                  </label>
                  <input
                    type="text"
                    placeholder="Your name"
                    className="w-full bg-[#0a0a0a] border border-[#00ff41]/30 text-[#00ff41] px-4 py-2.5 text-sm tracking-wider placeholder:text-[#00ff41]/15 focus:outline-none focus:border-[#00ff41] focus:shadow-[0_0_15px_rgba(0,255,65,0.15)] transition-all"
                    style={{ fontFamily: "var(--font-share-tech-mono)" }}
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-[#00ff41]/40 tracking-[0.2em] mb-1">
                    &gt; COMM_ADDRESS:
                  </label>
                  <input
                    type="email"
                    placeholder="your@email.exe"
                    className="w-full bg-[#0a0a0a] border border-[#00ff41]/30 text-[#00ff41] px-4 py-2.5 text-sm tracking-wider placeholder:text-[#00ff41]/15 focus:outline-none focus:border-[#00ff41] focus:shadow-[0_0_15px_rgba(0,255,65,0.15)] transition-all"
                    style={{ fontFamily: "var(--font-share-tech-mono)" }}
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-[#00ff41]/40 tracking-[0.2em] mb-1">
                    &gt; MESSAGE_PAYLOAD:
                  </label>
                  <textarea
                    rows={5}
                    placeholder="Transmit your message..."
                    className="w-full bg-[#0a0a0a] border border-[#00ff41]/30 text-[#00ff41] px-4 py-2.5 text-sm tracking-wider placeholder:text-[#00ff41]/15 focus:outline-none focus:border-[#00ff41] focus:shadow-[0_0_15px_rgba(0,255,65,0.15)] transition-all resize-none"
                    style={{ fontFamily: "var(--font-share-tech-mono)" }}
                  />
                </div>
                <button
                  type="button"
                  className="w-full border border-[#00ff41] bg-[#00ff41]/10 text-[#00ff41] px-6 py-3 text-sm tracking-[0.2em] hover:bg-[#00ff41]/20 hover:shadow-[0_0_30px_rgba(0,255,65,0.25)] transition-all"
                  style={{
                    fontFamily: "var(--font-orbitron)",
                    textShadow: "0 0 6px #00ff41",
                  }}
                >
                  &gt; TRANSMIT_MESSAGE
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* FOOTER                                                       */}
      {/* ============================================================ */}
      <footer className="relative z-10 border-t border-[#00ff41]/15 bg-[#0a0a0a]/90 py-12 px-6">
        <div className="max-w-6xl mx-auto">
          {/* ASCII Art Divider */}
          <div className="text-center mb-8">
            <pre
              className="text-[#00ff41]/15 text-[8px] md:text-[10px] leading-tight inline-block"
              style={{ fontFamily: "var(--font-share-tech-mono)" }}
            >
{`  ___  ___ ___ _____ _  _ _  __  _   _
 |  \\/  || __|_   _| || | |/ / /_\\ | |
 | |\\/| || _|  | | | __ | ' < / _ \\| |__
 |_|  |_||___| |_| |_||_|_|\\_\\/_/ \\_\\____|`}
            </pre>
          </div>

          <div className="grid md:grid-cols-3 gap-8 text-center md:text-left mb-8">
            {/* Nav Links */}
            <div>
              <p className="text-[10px] text-[#00ff41]/30 tracking-[0.2em] mb-3">&gt; NAVIGATION</p>
              <div className="space-y-1">
                {["#projects", "#services", "#newsletter", "#contact"].map((href) => (
                  <Link
                    key={href}
                    href={href}
                    className="block text-xs text-[#00ff41]/40 hover:text-[#00ff41] transition-colors"
                  >
                    &gt; {href.replace("#", "").toUpperCase()}
                  </Link>
                ))}
              </div>
            </div>

            {/* Status */}
            <div>
              <p className="text-[10px] text-[#00ff41]/30 tracking-[0.2em] mb-3">&gt; SYSTEM_STATUS</p>
              <div className="space-y-1 text-xs text-[#00ff41]/40">
                <p>UPTIME: <span className="text-[#00ff41]/60">99.97%</span></p>
                <p>LATENCY: <span className="text-[#00ffff]/60">12ms</span></p>
                <p>THREAT_LEVEL: <span className="text-[#ff00ff]/60">NOMINAL</span></p>
                <p>FRAMEWORK: <span className="text-[#00ff41]/60">NEXT.JS</span></p>
              </div>
            </div>

            {/* Legal */}
            <div>
              <p className="text-[10px] text-[#00ff41]/30 tracking-[0.2em] mb-3">&gt; LEGAL_NOTICE</p>
              <p className="text-xs text-[#00ff41]/25 leading-relaxed">
                All systems, designs, and content are the intellectual property of Methkal. Unauthorized access to these systems is prohibited under digital statute 77-C.
              </p>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="border-t border-[#00ff41]/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-[10px] text-[#00ff41]/20 tracking-[0.15em]">
              &copy; 2077 METHKAL // ALL RIGHTS RESERVED // BUILT IN THE GRID
            </p>
            <div className="flex items-center gap-3 text-[10px] text-[#00ff41]/20">
              <span>SECTOR: 7G</span>
              <span className="text-[#00ff41]/10">|</span>
              <span>NODE: PRIMARY</span>
              <span className="text-[#00ff41]/10">|</span>
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00ff41] animate-pulse-glow" />
                CONNECTED
              </span>
            </div>
          </div>

          {/* Final terminal line */}
          <div className="mt-8 text-center">
            <p className="text-[10px] text-[#00ff41]/15 tracking-[0.3em]">
              root@methkal:~$ <span className="animate-blink">&#x2588;</span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
