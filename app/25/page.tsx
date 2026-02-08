import Link from "next/link";

/* ================================================================
   PALETTE — Glitch / Digital Corruption
   ================================================================ */
const C = {
  bg:       "#0a0a0a",
  cardBg:   "#1a1a2e",
  red:      "#ff0000",
  cyan:     "#00ffff",
  green:    "#00ff00",
  white:    "#ffffff",
  magenta:  "#ff00ff",
  dimWhite: "#888888",
  darkLine: "#111122",
};

/* ================================================================
   SHARED INLINE STYLE FRAGMENTS
   ================================================================ */
const rgbSplit = `text-shadow: -3px 0 ${C.red}, 3px 0 ${C.cyan};`;

const corruptedStripes = `repeating-linear-gradient(
  0deg,
  ${C.red}18 0px, ${C.red}18 2px,
  transparent 2px, transparent 6px,
  ${C.cyan}18 6px, ${C.cyan}18 8px,
  transparent 8px, transparent 14px,
  ${C.green}12 14px, ${C.green}12 15px,
  transparent 15px, transparent 20px,
  ${C.magenta}10 20px, ${C.magenta}10 21px,
  transparent 21px, transparent 28px
)`;

const heavyCorruptedStripes = `repeating-linear-gradient(
  0deg,
  ${C.red}44 0px, ${C.red}44 3px,
  transparent 3px, transparent 5px,
  ${C.cyan}44 5px, ${C.cyan}44 7px,
  transparent 7px, transparent 9px,
  ${C.green}33 9px, ${C.green}33 11px,
  transparent 11px, transparent 14px,
  ${C.magenta}22 14px, ${C.magenta}22 16px,
  transparent 16px, transparent 20px
)`;

const scanlineOverlay = `repeating-linear-gradient(
  0deg,
  transparent 0px,
  transparent 2px,
  rgba(0,0,0,0.15) 2px,
  rgba(0,0,0,0.15) 4px
)`;

/* ================================================================
   BINARY / HEX DATA — Decorative
   ================================================================ */
const BINARY_STREAM = "01001101 01000101 01010100 01001000 01001011 01000001 01001100 ";
const HEX_STREAM = "0x4D455448 0x4B414C 0xFF00FF 0x00FFFF 0xDEAD 0xBEEF 0xC0DE 0xFACE ";
const DATA_FRAGMENT = "ERR::0x7F >> SEGFAULT >> CORRUPTION_DETECTED >> BUFFER_OVERFLOW >> ";
const GLITCH_CHARS = "\u2588\u2591\u2592\u2593\u2588\u2591\u2592\u2593\u2588\u2591\u2592\u2593";

/* ================================================================
   HELPER COMPONENTS
   ================================================================ */

/** Text with RGB channel separation — red left, cyan right */
function GlitchText({
  children,
  className = "",
  style,
  as: Tag = "span",
  intense = false,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  as?: "span" | "h1" | "h2" | "h3" | "p" | "div";
  intense?: boolean;
}) {
  const offset = intense ? 4 : 2;
  return (
    <Tag
      className={`animate-rgb-shift ${className}`}
      style={{
        textShadow: `-${offset}px 0 ${C.red}, ${offset}px 0 ${C.cyan}`,
        ...style,
      }}
    >
      {children}
    </Tag>
  );
}

/** A corrupted data block — random colored stripe patterns */
function CorruptedBlock({
  height = 40,
  className = "",
  style,
}: {
  height?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={`w-full overflow-hidden ${className}`}
      style={{
        height,
        background: heavyCorruptedStripes,
        opacity: 0.6,
        ...style,
      }}
    />
  );
}

/** Decorative scrolling binary/hex text (static display) */
function DataStream({
  text = BINARY_STREAM,
  className = "",
  style,
}: {
  text?: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  const repeated = text.repeat(6);
  return (
    <div
      className={`overflow-hidden whitespace-nowrap ${className}`}
      style={{
        fontFamily: "var(--font-fira-code), monospace",
        fontSize: "10px",
        letterSpacing: "0.05em",
        color: `${C.green}44`,
        userSelect: "none",
        ...style,
      }}
    >
      {repeated}
    </div>
  );
}

/** TV static / grain noise overlay */
function StaticNoise({
  opacity = 0.08,
  className = "",
  style,
}: {
  opacity?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={`absolute inset-0 pointer-events-none animate-grain ${className}`}
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
        backgroundSize: "128px 128px",
        opacity,
        mixBlendMode: "overlay",
        ...style,
      }}
    />
  );
}

/** Profile placeholder with RGB split border effect */
function Placeholder({
  size = 200,
  className = "",
  style,
}: {
  size?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div className={`relative ${className}`} style={{ width: size, height: size, ...style }}>
      {/* Red channel border — offset left */}
      <div
        className="absolute inset-0 border-2 rounded"
        style={{
          borderColor: C.red,
          transform: "translate(-4px, -2px)",
        }}
      />
      {/* Green channel border — offset down */}
      <div
        className="absolute inset-0 border-2 rounded"
        style={{
          borderColor: C.green,
          transform: "translate(0px, 3px)",
        }}
      />
      {/* Cyan channel border — offset right */}
      <div
        className="absolute inset-0 border-2 rounded"
        style={{
          borderColor: C.cyan,
          transform: "translate(4px, -1px)",
        }}
      />
      {/* Inner content */}
      <div
        className="absolute inset-0 flex items-center justify-center rounded"
        style={{
          background: `${C.cardBg}cc`,
          border: `1px solid ${C.white}22`,
        }}
      >
        <div style={{ fontFamily: "var(--font-fira-code), monospace", color: C.dimWhite, fontSize: 12, textAlign: "center" }}>
          <div style={{ fontSize: 32, marginBottom: 4 }}>{GLITCH_CHARS.slice(0, 4)}</div>
          <div>AVATAR.dat</div>
          <div style={{ color: `${C.red}88`, fontSize: 10 }}>CORRUPTED</div>
        </div>
      </div>
    </div>
  );
}

/** A grid that intentionally has offset/displaced cells */
function BrokenGrid({
  children,
  className = "",
  style,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={`grid grid-cols-1 md:grid-cols-2 gap-6 ${className}`}
      style={style}
    >
      {children}
    </div>
  );
}

/** Scanline overlay — thin horizontal lines */
function ScanLines({
  className = "",
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={`absolute inset-0 pointer-events-none ${className}`}
      style={{
        background: scanlineOverlay,
        zIndex: 2,
        ...style,
      }}
    />
  );
}

/** Section wrapper with consistent padding and fade-up */
function Section({
  children,
  className = "",
  style,
  id,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  id?: string;
}) {
  return (
    <section
      id={id}
      className={`relative px-4 md:px-8 lg:px-16 py-20 md:py-28 overflow-hidden animate-fade-up ${className}`}
      style={{
        background: C.bg,
        ...style,
      }}
    >
      <ScanLines />
      {children}
    </section>
  );
}

/** Corrupted CTA button with offset borders */
function GlitchButton({
  children,
  href = "#",
  className = "",
  style,
}: {
  children: React.ReactNode;
  href?: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <a
      href={href}
      className={`relative inline-block group ${className}`}
      style={style}
    >
      {/* Red offset border */}
      <div
        className="absolute inset-0"
        style={{
          border: `1px solid ${C.red}88`,
          transform: "translate(-3px, -2px)",
        }}
      />
      {/* Cyan offset border */}
      <div
        className="absolute inset-0"
        style={{
          border: `1px solid ${C.cyan}88`,
          transform: "translate(3px, 2px)",
        }}
      />
      {/* Main button */}
      <div
        className="relative px-6 py-3"
        style={{
          background: `${C.cardBg}dd`,
          border: `1px solid ${C.white}33`,
          fontFamily: "var(--font-fira-code), monospace",
          fontSize: 14,
          color: C.white,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
        }}
      >
        {children}
      </div>
    </a>
  );
}

/* ================================================================
   PROJECT DATA
   ================================================================ */
const PROJECTS = [
  {
    title: "A1_AGENT.exe",
    description: "Autonomous AI agent framework for complex task orchestration and multi-step reasoning workflows.",
    tags: ["Python", "LLM", "Agents", "RAG"],
    offset: { x: -3, y: 2 },
    accentColor: C.red,
  },
  {
    title: "N3UR4L_SEARCH",
    description: "Semantic search engine leveraging vector embeddings and neural retrieval for enterprise knowledge bases.",
    tags: ["TypeScript", "Embeddings", "Vector DB"],
    offset: { x: 2, y: -2 },
    accentColor: C.cyan,
  },
  {
    title: "D4TA_P1PEL1NE",
    description: "Real-time data pipeline connecting AI models to business workflows with automated monitoring.",
    tags: ["Go", "Kafka", "ML Ops"],
    offset: { x: -1, y: 3 },
    accentColor: C.green,
  },
  {
    title: "CH4T_C0R3",
    description: "Custom conversational AI system with fine-tuned models, guardrails, and enterprise integration.",
    tags: ["React", "Next.js", "OpenAI", "Fine-tuning"],
    offset: { x: 3, y: -1 },
    accentColor: C.magenta,
  },
];

/* ================================================================
   SERVICES DATA
   ================================================================ */
const SERVICES = [
  {
    title: "AI Strategy Consulting",
    prefix: "> service --type",
    description: "Assess your organization's AI readiness and develop a comprehensive strategy for integration that drives real business outcomes.",
  },
  {
    title: "Custom AI Development",
    prefix: "> build --model",
    description: "Design and build bespoke AI solutions — from fine-tuned LLMs to autonomous agents — tailored to your specific use case.",
  },
  {
    title: "AI Product Architecture",
    prefix: "> architect --ai",
    description: "Architect AI-native products from the ground up, ensuring scalable, reliable, and cost-effective ML infrastructure.",
  },
  {
    title: "AI Integration & Automation",
    prefix: "> integrate --pipe",
    description: "Connect AI capabilities into your existing workflows: chatbots, document processing, intelligent search, and more.",
  },
  {
    title: "AI Workshops & Training",
    prefix: "> train --team",
    description: "Upskill your engineering and product teams on practical AI/ML techniques, prompt engineering, and responsible AI practices.",
  },
];

/* ================================================================
   STAT READOUTS
   ================================================================ */
const STATS = [
  { label: "YEARS_EXP", value: "8+", hex: "0x08" },
  { label: "AI_PROJECTS", value: "50+", hex: "0x32" },
  { label: "CLIENTS", value: "30+", hex: "0x1E" },
  { label: "UPTIME", value: "99.9%", hex: "0x3E7" },
];

/* ================================================================
   MAIN PAGE
   ================================================================ */
export default function GlitchPage() {
  return (
    <main
      className="relative min-h-screen"
      style={{
        background: C.bg,
        color: C.white,
        fontFamily: "var(--font-fira-code), monospace",
      }}
    >
      {/* ─── Global Scanline Overlay ─── */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background: scanlineOverlay,
          zIndex: 50,
          opacity: 0.3,
        }}
      />

      {/* ─── Back Link ─── */}
      <div className="fixed top-4 left-4 z-50">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-3 py-1.5 text-xs uppercase tracking-widest"
          style={{
            fontFamily: "var(--font-fira-code), monospace",
            color: C.cyan,
            border: `1px solid ${C.cyan}44`,
            background: `${C.bg}ee`,
          }}
        >
          <span style={{ color: C.red }}>&lt;</span>
          BACK
          <span style={{ color: C.red }}>/&gt;</span>
        </Link>
      </div>

      {/* ============================================================
          HERO — Full-height, heavy corruption
          ============================================================ */}
      <section
        className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
        style={{ background: C.bg }}
      >
        {/* Static noise layer */}
        <StaticNoise opacity={0.12} />

        {/* Scanlines */}
        <ScanLines />

        {/* Top data stream */}
        <div className="absolute top-8 left-0 right-0">
          <DataStream text={BINARY_STREAM} style={{ color: `${C.green}33` }} />
        </div>

        {/* Bottom data stream */}
        <div className="absolute bottom-12 left-0 right-0">
          <DataStream text={HEX_STREAM} style={{ color: `${C.red}33` }} />
        </div>

        {/* Corrupted stripe band — horizontal across middle */}
        <div
          className="absolute left-0 right-0"
          style={{
            top: "45%",
            height: 60,
            background: heavyCorruptedStripes,
            opacity: 0.35,
            transform: "skewY(-1deg)",
          }}
        />

        {/* Scattered corrupted blocks */}
        <div
          className="absolute"
          style={{ top: "15%", left: "5%", width: 120, height: 30 }}
        >
          <CorruptedBlock height={30} style={{ opacity: 0.4 }} />
        </div>
        <div
          className="absolute"
          style={{ top: "70%", right: "8%", width: 90, height: 20 }}
        >
          <CorruptedBlock height={20} style={{ opacity: 0.35 }} />
        </div>
        <div
          className="absolute"
          style={{ bottom: "25%", left: "12%", width: 150, height: 15 }}
        >
          <CorruptedBlock height={15} style={{ opacity: 0.3 }} />
        </div>
        <div
          className="absolute hidden md:block"
          style={{ top: "30%", right: "15%", width: 100, height: 25 }}
        >
          <CorruptedBlock height={25} style={{ opacity: 0.3 }} />
        </div>

        {/* Decorative hex data — left side */}
        <div
          className="absolute hidden lg:block text-left"
          style={{
            top: "20%",
            left: "3%",
            fontFamily: "var(--font-fira-code), monospace",
            fontSize: 10,
            color: `${C.cyan}22`,
            lineHeight: 1.8,
            maxWidth: 180,
            userSelect: "none",
          }}
        >
          {DATA_FRAGMENT.split(" >> ").map((frag, i) => (
            <div key={i}>{frag}</div>
          ))}
        </div>

        {/* Decorative binary data — right side */}
        <div
          className="absolute hidden lg:block text-right"
          style={{
            bottom: "20%",
            right: "3%",
            fontFamily: "var(--font-fira-code), monospace",
            fontSize: 10,
            color: `${C.red}22`,
            lineHeight: 1.8,
            maxWidth: 200,
            userSelect: "none",
          }}
        >
          {BINARY_STREAM.split(" ").slice(0, 7).map((b, i) => (
            <div key={i}>{b}</div>
          ))}
        </div>

        {/* ── Main Hero Content ── */}
        <div className="relative z-10 text-center px-4 animate-fade-up">
          {/* Small pre-title glitch */}
          <div
            className="mb-4 text-xs tracking-[0.5em] uppercase"
            style={{ color: `${C.cyan}99` }}
          >
            {`{ SYSTEM.LOAD("IDENTITY") }`}
          </div>

          {/* METHKAL — massive glitch title */}
          <GlitchText
            as="h1"
            intense
            className="animate-glitch"
            style={{
              fontFamily: "var(--font-silkscreen), monospace",
              fontSize: "clamp(3rem, 12vw, 9rem)",
              fontWeight: 700,
              letterSpacing: "0.15em",
              lineHeight: 1,
              color: C.white,
              marginBottom: 16,
            }}
          >
            METHKAL
          </GlitchText>

          {/* Role subtitle */}
          <div
            className="mt-4 mb-2"
            style={{
              fontFamily: "var(--font-fira-code), monospace",
              fontSize: "clamp(0.85rem, 2vw, 1.15rem)",
              color: `${C.white}cc`,
              letterSpacing: "0.2em",
            }}
          >
            <span style={{ color: C.red }}>SOFTWARE ENGINEER</span>
            <span style={{ color: `${C.white}44`, margin: "0 12px" }}>&&</span>
            <span style={{ color: C.cyan }}>AI CONSULTANT</span>
          </div>

          {/* Tagline */}
          <p
            className="mt-2 max-w-xl mx-auto"
            style={{
              fontFamily: "var(--font-fira-code), monospace",
              fontSize: 13,
              color: `${C.white}66`,
              lineHeight: 1.8,
            }}
          >
            Building AI-powered products. Helping businesses leverage
            artificial intelligence. Breaking the digital boundary.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-wrap justify-center gap-6 mt-10">
            <GlitchButton href="#projects">
              <span style={{ color: C.green }}>[</span> PR0J3CTS <span style={{ color: C.green }}>]</span>
            </GlitchButton>
            <GlitchButton href="#contact">
              <span style={{ color: C.magenta }}>[</span> C0NT4CT <span style={{ color: C.magenta }}>]</span>
            </GlitchButton>
          </div>
        </div>

        {/* Glitch blocks at very bottom */}
        <div className="absolute bottom-0 left-0 right-0">
          <CorruptedBlock height={4} style={{ opacity: 0.6 }} />
          <div style={{ height: 2, background: C.bg }} />
          <CorruptedBlock height={2} style={{ opacity: 0.4 }} />
        </div>
      </section>

      {/* ============================================================
          ABOUT — Broken layout, offset elements
          ============================================================ */}
      <Section id="about">
        <div className="max-w-5xl mx-auto relative z-10">
          {/* Section heading */}
          <GlitchText
            as="h2"
            intense
            style={{
              fontFamily: "var(--font-silkscreen), monospace",
              fontSize: "clamp(1.8rem, 5vw, 3rem)",
              letterSpacing: "0.12em",
              color: C.white,
              marginBottom: 40,
            }}
          >
            AB0UT_M3
          </GlitchText>

          <div className="flex flex-col md:flex-row gap-12 items-start">
            {/* Profile placeholder with RGB split border */}
            <div style={{ transform: "translate(-3px, 5px)" }}>
              <Placeholder size={220} />
            </div>

            {/* Bio text */}
            <div className="flex-1" style={{ transform: "translate(2px, -3px)" }}>
              <p
                className="mb-6"
                style={{
                  fontFamily: "var(--font-fira-code), monospace",
                  fontSize: 14,
                  color: `${C.white}cc`,
                  lineHeight: 1.9,
                  borderLeft: `2px solid ${C.cyan}44`,
                  paddingLeft: 16,
                }}
              >
                I am a software engineer and AI consultant passionate about artificial intelligence
                and its transformative potential. I build AI-powered products, help businesses
                integrate machine learning into their workflows, and share insights through my
                newsletter. My work spans autonomous agents, semantic search, data pipelines,
                and conversational AI systems.
              </p>
              <p
                className="mb-6"
                style={{
                  fontFamily: "var(--font-fira-code), monospace",
                  fontSize: 14,
                  color: `${C.white}99`,
                  lineHeight: 1.9,
                  borderLeft: `2px solid ${C.red}33`,
                  paddingLeft: 16,
                }}
              >
                I believe AI should be practical, accessible, and ethically deployed. Whether
                consulting for startups or enterprises, I focus on delivering real, measurable
                value rather than hype. Every project is an opportunity to push boundaries.
              </p>

              {/* Corrupted divider */}
              <CorruptedBlock height={6} className="my-8" style={{ opacity: 0.5 }} />

              {/* Stats — corrupted data readouts */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
                {STATS.map((stat, i) => (
                  <div
                    key={stat.label}
                    className="relative p-4"
                    style={{
                      background: `${C.cardBg}aa`,
                      border: `1px solid ${C.white}11`,
                      transform: `translate(${i % 2 === 0 ? -2 : 2}px, ${i < 2 ? -1 : 1}px)`,
                    }}
                  >
                    {/* Tiny corrupted accent */}
                    <div
                      className="absolute top-0 right-0 w-6 h-1"
                      style={{ background: i % 2 === 0 ? C.red : C.cyan, opacity: 0.5 }}
                    />
                    <div
                      className="text-xs mb-1 uppercase tracking-widest"
                      style={{ color: `${C.white}55`, fontFamily: "var(--font-fira-code), monospace", fontSize: 9 }}
                    >
                      {stat.label}
                    </div>
                    <GlitchText
                      as="div"
                      style={{
                        fontFamily: "var(--font-silkscreen), monospace",
                        fontSize: 28,
                        fontWeight: 700,
                        color: C.white,
                      }}
                    >
                      {stat.value}
                    </GlitchText>
                    <div
                      style={{
                        fontFamily: "var(--font-fira-code), monospace",
                        fontSize: 9,
                        color: `${C.green}55`,
                        marginTop: 4,
                      }}
                    >
                      {stat.hex}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Decorative data stream at bottom of about */}
        <div className="mt-16">
          <DataStream text={DATA_FRAGMENT} style={{ color: `${C.magenta}22` }} />
        </div>
      </Section>

      {/* ============================================================
          PROJECTS — Broken grid, leetspeak heading
          ============================================================ */}
      <Section id="projects" style={{ background: `${C.cardBg}33` }}>
        <div className="max-w-5xl mx-auto relative z-10">
          <GlitchText
            as="h2"
            intense
            style={{
              fontFamily: "var(--font-silkscreen), monospace",
              fontSize: "clamp(1.8rem, 5vw, 3rem)",
              letterSpacing: "0.12em",
              color: C.white,
              marginBottom: 12,
            }}
          >
            PR0J3CTS
          </GlitchText>
          <p
            className="mb-12"
            style={{
              fontFamily: "var(--font-fira-code), monospace",
              fontSize: 12,
              color: `${C.white}55`,
            }}
          >
            {`// Selected works from the corrupted archive`}
          </p>

          <BrokenGrid>
            {PROJECTS.map((project, i) => (
              <div
                key={project.title}
                className="relative group"
                style={{
                  transform: `translate(${project.offset.x}px, ${project.offset.y}px)`,
                }}
              >
                {/* Offset border ghost */}
                <div
                  className="absolute inset-0"
                  style={{
                    border: `1px solid ${project.accentColor}33`,
                    transform: `translate(${i % 2 === 0 ? 4 : -4}px, ${i < 2 ? 3 : -3}px)`,
                  }}
                />

                {/* Card body */}
                <div
                  className="relative p-6"
                  style={{
                    background: `${C.cardBg}cc`,
                    border: `1px solid ${C.white}11`,
                  }}
                >
                  {/* Top corrupted band on some cards */}
                  {i % 2 === 0 && (
                    <div
                      className="absolute top-0 left-0 right-0 h-1"
                      style={{ background: heavyCorruptedStripes, opacity: 0.5 }}
                    />
                  )}

                  {/* Project number */}
                  <div
                    className="text-xs mb-3"
                    style={{
                      fontFamily: "var(--font-fira-code), monospace",
                      color: `${project.accentColor}88`,
                    }}
                  >
                    {`[${String(i).padStart(2, "0")}]`}
                  </div>

                  {/* Title */}
                  <GlitchText
                    as="h3"
                    style={{
                      fontFamily: "var(--font-silkscreen), monospace",
                      fontSize: 18,
                      fontWeight: 700,
                      color: C.white,
                      marginBottom: 8,
                    }}
                  >
                    {project.title}
                  </GlitchText>

                  {/* Description */}
                  <p
                    style={{
                      fontFamily: "var(--font-fira-code), monospace",
                      fontSize: 12,
                      color: `${C.white}88`,
                      lineHeight: 1.7,
                      marginBottom: 12,
                    }}
                  >
                    {project.description}
                  </p>

                  {/* Tags as code fragments */}
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-block px-2 py-0.5"
                        style={{
                          fontFamily: "var(--font-fira-code), monospace",
                          fontSize: 10,
                          color: `${project.accentColor}cc`,
                          background: `${project.accentColor}11`,
                          border: `1px solid ${project.accentColor}22`,
                          letterSpacing: "0.05em",
                        }}
                      >
                        {`<${tag}/>`}
                      </span>
                    ))}
                  </div>

                  {/* Bottom corrupted band on other cards */}
                  {i % 2 !== 0 && (
                    <div
                      className="absolute bottom-0 left-0 right-0 h-1"
                      style={{ background: heavyCorruptedStripes, opacity: 0.4 }}
                    />
                  )}
                </div>
              </div>
            ))}
          </BrokenGrid>
        </div>

        {/* Binary stream decoration */}
        <div className="mt-16">
          <DataStream text={BINARY_STREAM} style={{ color: `${C.cyan}22` }} />
        </div>
      </Section>

      {/* ============================================================
          SERVICES — Terminal/code style entries
          ============================================================ */}
      <Section id="services">
        <div className="max-w-4xl mx-auto relative z-10">
          <GlitchText
            as="h2"
            intense
            style={{
              fontFamily: "var(--font-silkscreen), monospace",
              fontSize: "clamp(1.8rem, 5vw, 3rem)",
              letterSpacing: "0.12em",
              color: C.white,
              marginBottom: 12,
            }}
          >
            S3RV1C3S
          </GlitchText>
          <p
            className="mb-12"
            style={{
              fontFamily: "var(--font-fira-code), monospace",
              fontSize: 12,
              color: `${C.white}55`,
            }}
          >
            {`// Available modules for deployment`}
          </p>

          <div className="space-y-6">
            {SERVICES.map((service, i) => (
              <div key={service.title}>
                <div
                  className="relative p-5"
                  style={{
                    background: `${C.cardBg}88`,
                    borderLeft: `3px solid ${i % 2 === 0 ? C.red : C.cyan}`,
                    transform: `translateX(${i % 2 === 0 ? -2 : 2}px)`,
                  }}
                >
                  {/* Terminal prefix */}
                  <div
                    className="text-xs mb-2"
                    style={{
                      fontFamily: "var(--font-fira-code), monospace",
                      color: `${C.green}88`,
                    }}
                  >
                    {service.prefix}
                  </div>

                  {/* Service title */}
                  <GlitchText
                    as="h3"
                    style={{
                      fontFamily: "var(--font-silkscreen), monospace",
                      fontSize: 16,
                      fontWeight: 700,
                      color: C.white,
                      marginBottom: 6,
                    }}
                  >
                    {service.title}
                  </GlitchText>

                  {/* Description */}
                  <p
                    style={{
                      fontFamily: "var(--font-fira-code), monospace",
                      fontSize: 12,
                      color: `${C.white}88`,
                      lineHeight: 1.7,
                    }}
                  >
                    {service.description}
                  </p>

                  {/* Accent line at right */}
                  <div
                    className="absolute top-0 right-0 h-full w-0.5"
                    style={{
                      background: `${i % 2 === 0 ? C.red : C.cyan}22`,
                    }}
                  />
                </div>

                {/* Corrupted pixel block between items */}
                {i < SERVICES.length - 1 && (
                  <div className="flex items-center gap-2 py-2">
                    <div
                      className="flex-1 h-px"
                      style={{ background: `${C.white}0a` }}
                    />
                    <div
                      style={{
                        fontFamily: "var(--font-fira-code), monospace",
                        fontSize: 8,
                        color: `${C.red}33`,
                        userSelect: "none",
                      }}
                    >
                      {GLITCH_CHARS.slice(0, 6)}
                    </div>
                    <div
                      className="flex-1 h-px"
                      style={{ background: `${C.white}0a` }}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Corrupted block decoration */}
        <div className="mt-16">
          <CorruptedBlock height={8} style={{ opacity: 0.3 }} />
        </div>
      </Section>

      {/* ============================================================
          NEWSLETTER — Subscribe with heavy glitch
          ============================================================ */}
      <Section id="newsletter" style={{ background: `${C.cardBg}22` }}>
        <div className="max-w-3xl mx-auto relative z-10 text-center">
          {/* Background data stream decoration */}
          <div
            className="absolute inset-0 flex flex-col justify-center opacity-[0.04] overflow-hidden pointer-events-none"
            style={{ userSelect: "none" }}
          >
            {Array.from({ length: 20 }).map((_, i) => (
              <div
                key={i}
                style={{
                  fontFamily: "var(--font-fira-code), monospace",
                  fontSize: 10,
                  color: C.green,
                  whiteSpace: "nowrap",
                  lineHeight: 2,
                }}
              >
                {BINARY_STREAM.repeat(3)}
              </div>
            ))}
          </div>

          <GlitchText
            as="h2"
            intense
            className="animate-glitch"
            style={{
              fontFamily: "var(--font-silkscreen), monospace",
              fontSize: "clamp(1.8rem, 5vw, 3rem)",
              letterSpacing: "0.12em",
              color: C.white,
              marginBottom: 12,
            }}
          >
            SUBSCR1B3
          </GlitchText>
          <p
            className="mb-8"
            style={{
              fontFamily: "var(--font-fira-code), monospace",
              fontSize: 13,
              color: `${C.white}88`,
              lineHeight: 1.8,
            }}
          >
            Get AI insights, project updates, and corrupted transmissions
            delivered to your inbox. No spam. Unsubscribe anytime.
          </p>

          {/* Email input styled as corrupted terminal prompt */}
          <div className="relative max-w-md mx-auto">
            {/* RGB offset borders on the form container */}
            <div
              className="absolute inset-0"
              style={{
                border: `1px solid ${C.red}44`,
                transform: "translate(-2px, -1px)",
                pointerEvents: "none",
              }}
            />
            <div
              className="absolute inset-0"
              style={{
                border: `1px solid ${C.cyan}44`,
                transform: "translate(2px, 1px)",
                pointerEvents: "none",
              }}
            />

            <div
              className="relative flex"
              style={{
                background: `${C.bg}ee`,
                border: `1px solid ${C.white}22`,
              }}
            >
              {/* Terminal prompt indicator */}
              <div
                className="flex items-center px-3"
                style={{
                  fontFamily: "var(--font-fira-code), monospace",
                  fontSize: 13,
                  color: C.green,
                  borderRight: `1px solid ${C.white}11`,
                }}
              >
                {`>`}
              </div>

              {/* Input */}
              <input
                type="email"
                placeholder="enter_email@corrupted.io"
                className="flex-1 px-4 py-3.5 bg-transparent outline-none"
                style={{
                  fontFamily: "var(--font-fira-code), monospace",
                  fontSize: 13,
                  color: C.white,
                }}
              />

              {/* Subscribe button */}
              <button
                type="button"
                className="relative px-5 py-3.5"
                style={{
                  fontFamily: "var(--font-fira-code), monospace",
                  fontSize: 12,
                  color: C.bg,
                  background: C.cyan,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  fontWeight: 700,
                  border: "none",
                  cursor: "pointer",
                }}
              >
                SEND
              </button>
            </div>

            {/* Status text */}
            <div
              className="mt-3 text-left"
              style={{
                fontFamily: "var(--font-fira-code), monospace",
                fontSize: 10,
                color: `${C.green}55`,
              }}
            >
              {`> STATUS: AWAITING_INPUT | ENCRYPTION: AES-256 | CHANNEL: SECURE`}
            </div>
          </div>
        </div>

        {/* Corrupted stripe at bottom */}
        <div className="mt-16">
          <CorruptedBlock height={4} style={{ opacity: 0.4 }} />
        </div>
      </Section>

      {/* ============================================================
          CONTACT / FOOTER
          ============================================================ */}
      <section
        id="contact"
        className="relative px-4 md:px-8 lg:px-16 py-20 md:py-28 overflow-hidden"
        style={{ background: C.bg }}
      >
        <ScanLines />
        <StaticNoise opacity={0.06} />

        <div className="max-w-4xl mx-auto relative z-10">
          <GlitchText
            as="h2"
            intense
            style={{
              fontFamily: "var(--font-silkscreen), monospace",
              fontSize: "clamp(1.8rem, 5vw, 3rem)",
              letterSpacing: "0.12em",
              color: C.white,
              marginBottom: 12,
            }}
          >
            C0NT4CT
          </GlitchText>
          <p
            className="mb-12"
            style={{
              fontFamily: "var(--font-fira-code), monospace",
              fontSize: 12,
              color: `${C.white}55`,
            }}
          >
            {`// Establish connection through available channels`}
          </p>

          {/* Social / Contact links as code entries */}
          <div className="space-y-3 mb-16">
            {[
              { label: "EMAIL", value: "hello@methkal.dev", prefix: "mailto:", color: C.red },
              { label: "GITHUB", value: "github.com/methkal", prefix: "https://", color: C.white },
              { label: "TWITTER", value: "twitter.com/methkal", prefix: "https://", color: C.cyan },
              { label: "LINKEDIN", value: "linkedin.com/in/methkal", prefix: "https://", color: C.magenta },
            ].map((link, i) => (
              <a
                key={link.label}
                href={`${link.prefix}${link.value}`}
                className="flex items-center gap-4 p-3 group"
                style={{
                  background: `${C.cardBg}44`,
                  borderLeft: `2px solid ${link.color}44`,
                  transform: `translateX(${i % 2 === 0 ? -1 : 1}px)`,
                  textDecoration: "none",
                }}
              >
                <span
                  className="text-xs"
                  style={{
                    fontFamily: "var(--font-fira-code), monospace",
                    color: `${C.green}88`,
                    minWidth: 20,
                  }}
                >
                  {`>`}
                </span>
                <span
                  className="text-xs uppercase tracking-widest"
                  style={{
                    fontFamily: "var(--font-fira-code), monospace",
                    color: `${link.color}88`,
                    minWidth: 80,
                  }}
                >
                  {link.label}
                </span>
                <span
                  className="text-sm"
                  style={{
                    fontFamily: "var(--font-fira-code), monospace",
                    color: `${C.white}aa`,
                  }}
                >
                  {link.value}
                </span>
              </a>
            ))}
          </div>

          {/* ─── Footer ─── */}
          <footer className="relative">
            {/* Corrupted horizontal stripes */}
            <CorruptedBlock height={6} className="mb-8" style={{ opacity: 0.5 }} />

            {/* ERROR 200: SUCCESS */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8">
              <GlitchText
                as="div"
                style={{
                  fontFamily: "var(--font-silkscreen), monospace",
                  fontSize: 14,
                  color: C.green,
                }}
              >
                ERROR 200: SUCCESS
              </GlitchText>

              <div
                style={{
                  fontFamily: "var(--font-fira-code), monospace",
                  fontSize: 11,
                  color: `${C.white}44`,
                }}
              >
                {`/* ALL SYSTEMS NOMINAL */`}
              </div>
            </div>

            {/* Copyright in monospace */}
            <div
              className="text-center mb-6"
              style={{
                fontFamily: "var(--font-fira-code), monospace",
                fontSize: 11,
                color: `${C.white}44`,
              }}
            >
              &copy; {new Date().getFullYear()} METHKAL. All rights reserved.
              <br />
              <span style={{ color: `${C.red}33` }}>
                Built with corrupted data and broken pixels.
              </span>
            </div>

            {/* Data streams */}
            <div className="space-y-1 mb-6">
              <DataStream text={HEX_STREAM} style={{ color: `${C.red}22` }} />
              <DataStream text={BINARY_STREAM} style={{ color: `${C.cyan}22` }} />
              <DataStream text={DATA_FRAGMENT} style={{ color: `${C.green}22` }} />
            </div>

            {/* Final dramatic glitch line */}
            <div className="relative overflow-hidden" style={{ height: 40 }}>
              <div
                className="absolute inset-0"
                style={{ background: heavyCorruptedStripes, opacity: 0.4 }}
              />
              <div
                className="absolute inset-0 flex items-center justify-center animate-rgb-shift"
                style={{
                  fontFamily: "var(--font-silkscreen), monospace",
                  fontSize: 12,
                  color: C.white,
                  textShadow: `-4px 0 ${C.red}, 4px 0 ${C.cyan}`,
                  letterSpacing: "0.3em",
                }}
              >
                {`>>> END_OF_TRANSMISSION <<<`}
              </div>
            </div>

            {/* Bottom corrupted stripes */}
            <div className="mt-4">
              <CorruptedBlock height={3} style={{ opacity: 0.6 }} />
              <div style={{ height: 1, background: C.bg }} />
              <CorruptedBlock height={2} style={{ opacity: 0.3 }} />
              <div style={{ height: 1, background: C.bg }} />
              <CorruptedBlock height={1} style={{ opacity: 0.2 }} />
            </div>
          </footer>
        </div>
      </section>
    </main>
  );
}
