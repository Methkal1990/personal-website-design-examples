import Link from "next/link";

/* ─── palette ─── */
const DEEP_BLACK = "#0a0a1a";
const DARK_BLUE = "#1a1a3e";
const NEBULA_PURPLE = "#7b68ee";
const STAR_CYAN = "#00d4ff";
const SUPERNOVA_ORANGE = "#ff6b35";
const STAR_WHITE = "#e8e8ff";

/* ─── deterministic pseudo-random helpers ─── */
function seededValue(i: number, salt: number, mod: number): number {
  return ((i * 7919 + salt) * 104729) % mod;
}

function starX(i: number): number {
  return seededValue(i, 104729, 10000) / 100;
}

function starY(i: number): number {
  return seededValue(i, 56453, 10000) / 100;
}

function starSize(i: number): number {
  const v = seededValue(i, 31337, 100);
  if (v < 60) return 1;
  if (v < 85) return 1.5;
  if (v < 95) return 2;
  return 2.5;
}

function starOpacity(i: number): number {
  return 0.3 + (seededValue(i, 77773, 70) / 100);
}

/* ─── helper components ─── */

function StarField({
  count = 200,
  className = "",
  style,
}: {
  count?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  const stars = Array.from({ length: count }, (_, i) => ({
    x: starX(i),
    y: starY(i),
    size: starSize(i),
    opacity: starOpacity(i),
    delay: seededValue(i, 99991, 5000),
  }));

  const boxShadows = stars
    .map(
      (s) =>
        `${s.x}vw ${s.y}vh ${s.size < 2 ? 0 : 1}px ${s.size / 2}px rgba(232,232,255,${s.opacity})`
    )
    .join(", ");

  return (
    <div
      className={`absolute inset-0 ${className}`}
      style={{
        ...style,
      }}
    >
      <div
        className="absolute"
        style={{
          width: "1px",
          height: "1px",
          boxShadow: boxShadows,
        }}
      />
    </div>
  );
}

function NebulaBlob({
  color,
  size,
  top,
  left,
  opacity = 0.3,
  style,
  className = "",
}: {
  color: string;
  size: number;
  top: string;
  left: string;
  opacity?: number;
  style?: React.CSSProperties;
  className?: string;
}) {
  return (
    <div
      className={`absolute rounded-full pointer-events-none ${className}`}
      style={{
        width: `${size}px`,
        height: `${size}px`,
        top,
        left,
        background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
        filter: "blur(60px)",
        opacity,
        ...style,
      }}
    />
  );
}

function Planet({
  size,
  colorFrom,
  colorTo,
  className = "",
  style,
  children,
}: {
  size: number;
  colorFrom: string;
  colorTo: string;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}) {
  return (
    <div
      className={`relative rounded-full ${className}`}
      style={{
        width: `${size}px`,
        height: `${size}px`,
        background: `radial-gradient(circle at 35% 30%, ${colorFrom}, ${colorTo} 70%, #0a0a1a)`,
        boxShadow: `inset -${size / 5}px -${size / 5}px ${size / 3}px rgba(0,0,0,0.6), 0 0 ${size / 3}px ${colorFrom}40`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function OrbitRing({
  size,
  color = STAR_CYAN,
  className = "",
  style,
}: {
  size: number;
  color?: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={`absolute rounded-full border animate-rotate-slow ${className}`}
      style={{
        width: `${size}px`,
        height: `${size}px`,
        borderColor: `${color}30`,
        borderWidth: "1px",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        ...style,
      }}
    />
  );
}

function ConstellationDot({
  top,
  left,
  style,
}: {
  top: string;
  left: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className="absolute rounded-full"
      style={{
        width: "4px",
        height: "4px",
        top,
        left,
        background: STAR_WHITE,
        boxShadow: `0 0 6px ${STAR_CYAN}`,
        ...style,
      }}
    />
  );
}

function ConstellationLine({
  x1,
  y1,
  x2,
  y2,
  style,
}: {
  x1: string;
  y1: string;
  x2: string;
  y2: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ ...style }}
    >
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={`${STAR_CYAN}25`}
        strokeWidth="1"
        strokeDasharray="4 6"
      />
    </svg>
  );
}

function GlowText({
  children,
  className = "",
  glowColor = STAR_CYAN,
  style,
}: {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
  style?: React.CSSProperties;
}) {
  return (
    <span
      className={className}
      style={{
        textShadow: `0 0 20px ${glowColor}80, 0 0 40px ${glowColor}40, 0 0 60px ${glowColor}20`,
        ...style,
      }}
    >
      {children}
    </span>
  );
}

function StatusDot({
  color = "#00ff88",
  style,
}: {
  color?: string;
  style?: React.CSSProperties;
}) {
  return (
    <span
      className="inline-block rounded-full animate-pulse-glow"
      style={{
        width: "8px",
        height: "8px",
        background: color,
        boxShadow: `0 0 8px ${color}`,
        ...style,
      }}
    />
  );
}

function TelemetryStat({
  label,
  value,
  style,
}: {
  label: string;
  value: string;
  style?: React.CSSProperties;
}) {
  return (
    <div className="text-center" style={style}>
      <div
        className="text-2xl font-bold tracking-wider"
        style={{
          fontFamily: "var(--font-exo-2), monospace",
          color: STAR_CYAN,
          textShadow: `0 0 10px ${STAR_CYAN}60`,
        }}
      >
        {value}
      </div>
      <div
        className="text-xs uppercase tracking-widest mt-1"
        style={{
          fontFamily: "var(--font-manrope)",
          color: `${STAR_WHITE}80`,
        }}
      >
        {label}
      </div>
    </div>
  );
}

function SectionHeading({
  children,
  subtitle,
  style,
}: {
  children: React.ReactNode;
  subtitle?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div className="text-center mb-16 animate-fade-up" style={style}>
      <div
        className="text-xs uppercase tracking-[0.4em] mb-3"
        style={{
          fontFamily: "var(--font-manrope)",
          color: `${STAR_CYAN}90`,
        }}
      >
        {subtitle}
      </div>
      <h2
        className="text-4xl md:text-5xl font-bold tracking-wide"
        style={{
          fontFamily: "var(--font-exo-2)",
          color: STAR_WHITE,
          textShadow: `0 0 30px ${NEBULA_PURPLE}50`,
        }}
      >
        {children}
      </h2>
      <div
        className="mx-auto mt-4"
        style={{
          width: "60px",
          height: "2px",
          background: `linear-gradient(90deg, transparent, ${STAR_CYAN}, transparent)`,
        }}
      />
    </div>
  );
}

function SignalWave({ style }: { style?: React.CSSProperties }) {
  return (
    <div className="flex items-center justify-center gap-1 my-4" style={style}>
      {Array.from({ length: 20 }, (_, i) => {
        const height = 4 + seededValue(i, 12345, 24);
        return (
          <div
            key={i}
            className="animate-pulse-glow"
            style={{
              width: "2px",
              height: `${height}px`,
              background: `linear-gradient(to top, ${STAR_CYAN}, ${NEBULA_PURPLE})`,
              opacity: 0.5 + seededValue(i, 54321, 50) / 100,
              animationDelay: `${i * 0.15}s`,
              borderRadius: "1px",
            }}
          />
        );
      })}
    </div>
  );
}

/* ─── project data ─── */
const projects = [
  {
    codename: "PROJECT ATLAS",
    status: "active",
    statusColor: "#00ff88",
    description:
      "AI-powered analytics platform that transforms raw business data into actionable intelligence. Real-time dashboards with predictive modeling.",
    tags: ["Python", "LLMs", "React", "Data Pipelines"],
    featured: true,
  },
  {
    codename: "SIGNAL CORE",
    status: "active",
    statusColor: "#00ff88",
    description:
      "Newsletter platform delivering weekly AI insights, industry trends, and practical implementation guides to 5K+ subscribers.",
    tags: ["Next.js", "AI", "Content"],
    featured: false,
  },
  {
    codename: "NEBULA CHAT",
    status: "deployed",
    statusColor: STAR_CYAN,
    description:
      "Conversational AI assistant built for enterprise customer support. Multi-language, context-aware, with seamless human handoff.",
    tags: ["OpenAI", "LangChain", "TypeScript"],
    featured: false,
  },
  {
    codename: "QUANTUM FORGE",
    status: "in-dev",
    statusColor: SUPERNOVA_ORANGE,
    description:
      "AI consultancy toolkit automating business workflow analysis, generating optimization reports, and ROI projections for AI adoption.",
    tags: ["AI Agents", "Python", "Automation"],
    featured: false,
  },
];

const services = [
  {
    name: "AI Strategy",
    description:
      "End-to-end AI adoption roadmaps tailored to your business goals and infrastructure.",
    color: NEBULA_PURPLE,
    size: 130,
  },
  {
    name: "Custom AI Products",
    description:
      "Design and build bespoke AI-powered applications, from chatbots to data pipelines.",
    color: STAR_CYAN,
    size: 120,
  },
  {
    name: "LLM Integration",
    description:
      "Integrate large language models into existing systems for automation and intelligence.",
    color: SUPERNOVA_ORANGE,
    size: 110,
  },
  {
    name: "AI Workshops",
    description:
      "Hands-on training sessions for teams looking to understand and leverage AI technology.",
    color: "#00ff88",
    size: 115,
  },
];

/* ─── main page ─── */
export default function CosmicPage() {
  return (
    <div
      className="relative min-h-screen overflow-hidden"
      style={{
        background: DEEP_BLACK,
        color: STAR_WHITE,
        fontFamily: "var(--font-manrope)",
      }}
    >
      {/* ─── back nav ─── */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 px-6 py-4 flex items-center justify-between"
        style={{
          background: `linear-gradient(to bottom, ${DEEP_BLACK}, transparent)`,
        }}
      >
        <Link
          href="/"
          className="flex items-center gap-2 text-sm tracking-wider uppercase transition-colors duration-300 hover:opacity-80"
          style={{ color: STAR_CYAN, fontFamily: "var(--font-exo-2)" }}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path
              d="M10 12L6 8L10 4"
              stroke={STAR_CYAN}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Return to Base
        </Link>
        <div className="flex items-center gap-2">
          <StatusDot color={STAR_CYAN} />
          <span
            className="text-xs tracking-widest uppercase"
            style={{ color: `${STAR_WHITE}70` }}
          >
            System Online
          </span>
        </div>
      </nav>

      {/* ═══════════════════════════════════════════════════ */}
      {/* HERO SECTION                                       */}
      {/* ═══════════════════════════════════════════════════ */}
      <section
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{ background: DEEP_BLACK }}
      >
        {/* starfield layers */}
        <StarField count={250} style={{ opacity: 0.8 }} />
        <StarField count={100} style={{ opacity: 0.5, transform: "translate(10px, 10px)" }} />

        {/* nebula effects */}
        <NebulaBlob
          color={NEBULA_PURPLE}
          size={600}
          top="-10%"
          left="-10%"
          opacity={0.2}
        />
        <NebulaBlob
          color={STAR_CYAN}
          size={500}
          top="30%"
          left="60%"
          opacity={0.12}
        />
        <NebulaBlob
          color={SUPERNOVA_ORANGE}
          size={350}
          top="60%"
          left="10%"
          opacity={0.08}
        />
        <NebulaBlob
          color={NEBULA_PURPLE}
          size={400}
          top="70%"
          left="80%"
          opacity={0.15}
        />

        {/* planet decoration — right side */}
        <div
          className="absolute hidden lg:block"
          style={{ right: "8%", top: "20%" }}
        >
          <div className="relative animate-float" style={{ animationDuration: "8s" }}>
            <Planet
              size={160}
              colorFrom={NEBULA_PURPLE}
              colorTo="#2a1a5e"
            />
            <OrbitRing size={240} color={STAR_CYAN} />
            <OrbitRing
              size={300}
              color={NEBULA_PURPLE}
              style={{ animationDuration: "30s", animationDirection: "reverse" }}
            />
            {/* tiny moon */}
            <div
              className="absolute animate-orbit"
              style={{
                width: "12px",
                height: "12px",
                borderRadius: "50%",
                background: `radial-gradient(circle at 40% 35%, ${STAR_WHITE}, #555)`,
                top: "20%",
                left: "85%",
                boxShadow: `0 0 6px ${STAR_WHITE}40`,
              }}
            />
          </div>
        </div>

        {/* small planet — left side */}
        <div
          className="absolute hidden md:block"
          style={{ left: "5%", bottom: "20%" }}
        >
          <div className="animate-float" style={{ animationDuration: "10s", animationDelay: "2s" }}>
            <Planet size={60} colorFrom={SUPERNOVA_ORANGE} colorTo="#5a2a10" />
            <OrbitRing size={100} color={SUPERNOVA_ORANGE} style={{ animationDuration: "15s" }} />
          </div>
        </div>

        {/* constellation lines */}
        <ConstellationLine x1="10%" y1="15%" x2="25%" y2="25%" />
        <ConstellationLine x1="25%" y1="25%" x2="20%" y2="40%" />
        <ConstellationLine x1="75%" y1="70%" x2="85%" y2="60%" />
        <ConstellationLine x1="85%" y1="60%" x2="90%" y2="75%" />
        <ConstellationDot top="15%" left="10%" />
        <ConstellationDot top="25%" left="25%" />
        <ConstellationDot top="40%" left="20%" />
        <ConstellationDot top="70%" left="75%" />
        <ConstellationDot top="60%" left="85%" />
        <ConstellationDot top="75%" left="90%" />

        {/* hero content */}
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <div
            className="text-xs tracking-[0.5em] uppercase mb-6 animate-fade-up"
            style={{
              color: `${STAR_CYAN}90`,
              fontFamily: "var(--font-exo-2)",
              animationDelay: "0.2s",
            }}
          >
            Software Engineer &bull; AI Consultant &bull; Builder
          </div>

          <h1
            className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-wider mb-6 animate-fade-up"
            style={{
              fontFamily: "var(--font-exo-2)",
              animationDelay: "0.4s",
            }}
          >
            <GlowText glowColor={STAR_CYAN}>
              <span
                style={{
                  background: `linear-gradient(135deg, ${STAR_WHITE} 0%, ${STAR_CYAN} 50%, ${NEBULA_PURPLE} 100%)`,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                METHKAL
              </span>
            </GlowText>
          </h1>

          <p
            className="text-lg md:text-xl mb-10 max-w-2xl mx-auto animate-fade-up leading-relaxed"
            style={{
              color: `${STAR_WHITE}b0`,
              fontFamily: "var(--font-manrope)",
              animationDelay: "0.6s",
            }}
          >
            Navigating the frontier of artificial intelligence. Building
            AI-powered products, guiding businesses into the age of
            intelligence, and sharing discoveries along the way.
          </p>

          <div
            className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up"
            style={{ animationDelay: "0.8s" }}
          >
            <a
              href="#contact"
              className="px-8 py-4 text-sm uppercase tracking-[0.3em] font-semibold transition-all duration-300 hover:scale-105"
              style={{
                fontFamily: "var(--font-exo-2)",
                background: `linear-gradient(135deg, ${STAR_CYAN}, ${NEBULA_PURPLE})`,
                color: DEEP_BLACK,
                borderRadius: "4px",
                boxShadow: `0 0 20px ${STAR_CYAN}40, inset 0 1px 0 rgba(255,255,255,0.2)`,
              }}
            >
              Initiate Contact
            </a>
            <a
              href="#projects"
              className="px-8 py-4 text-sm uppercase tracking-[0.3em] font-semibold transition-all duration-300 hover:scale-105"
              style={{
                fontFamily: "var(--font-exo-2)",
                border: `1px solid ${STAR_CYAN}60`,
                color: STAR_CYAN,
                borderRadius: "4px",
                background: `${STAR_CYAN}08`,
                boxShadow: `0 0 15px ${STAR_CYAN}15`,
              }}
            >
              Explore Missions
            </a>
          </div>

          {/* scroll indicator */}
          <div
            className="absolute bottom-10 left-1/2 animate-float"
            style={{ transform: "translateX(-50%)", animationDuration: "3s" }}
          >
            <div
              className="flex flex-col items-center gap-2"
              style={{ color: `${STAR_WHITE}50` }}
            >
              <span className="text-xs tracking-widest uppercase">Scroll</span>
              <svg width="16" height="24" viewBox="0 0 16 24" fill="none">
                <rect
                  x="1"
                  y="1"
                  width="14"
                  height="22"
                  rx="7"
                  stroke={`${STAR_WHITE}40`}
                  strokeWidth="1"
                />
                <circle cx="8" cy="8" r="2" fill={STAR_CYAN} className="animate-pulse-glow" />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════ */}
      {/* ABOUT SECTION                                      */}
      {/* ═══════════════════════════════════════════════════ */}
      <section
        className="relative py-32 px-6"
        style={{ background: DEEP_BLACK }}
        id="about"
      >
        <StarField count={80} style={{ opacity: 0.4 }} />
        <NebulaBlob color={NEBULA_PURPLE} size={400} top="10%" left="70%" opacity={0.1} />

        <div className="max-w-5xl mx-auto relative z-10">
          <SectionHeading subtitle="// mission briefing">
            ABOUT
          </SectionHeading>

          <div
            className="rounded-lg p-8 md:p-12 animate-fade-up relative overflow-hidden"
            style={{
              background: `linear-gradient(135deg, ${DARK_BLUE}e0, ${DEEP_BLACK}e0)`,
              border: `1px solid ${NEBULA_PURPLE}25`,
              boxShadow: `0 0 40px ${NEBULA_PURPLE}10, inset 0 0 40px ${DEEP_BLACK}80`,
            }}
          >
            {/* orbit ring decoration */}
            <div className="absolute -right-20 -top-20">
              <OrbitRing size={200} color={NEBULA_PURPLE} />
            </div>

            <div className="flex flex-col md:flex-row gap-10 items-center md:items-start">
              {/* profile — styled as planet/visor */}
              <div className="flex-shrink-0 relative">
                <div
                  className="rounded-full flex items-center justify-center"
                  style={{
                    width: "140px",
                    height: "140px",
                    background: `radial-gradient(circle at 35% 30%, ${DARK_BLUE}, ${DEEP_BLACK})`,
                    border: `2px solid ${STAR_CYAN}40`,
                    boxShadow: `0 0 30px ${STAR_CYAN}20, inset 0 0 40px ${NEBULA_PURPLE}20`,
                  }}
                >
                  {/* helmet visor reflection */}
                  <div
                    className="rounded-full"
                    style={{
                      width: "100px",
                      height: "100px",
                      background: `linear-gradient(135deg, ${STAR_CYAN}20, ${NEBULA_PURPLE}30, transparent)`,
                      border: `1px solid ${STAR_CYAN}30`,
                    }}
                  />
                </div>
                <div
                  className="absolute -bottom-2 -right-2 rounded-full animate-pulse-glow"
                  style={{
                    width: "20px",
                    height: "20px",
                    background: STAR_CYAN,
                    boxShadow: `0 0 10px ${STAR_CYAN}`,
                  }}
                />
              </div>

              {/* bio */}
              <div className="flex-1">
                <h3
                  className="text-2xl font-bold mb-4"
                  style={{
                    fontFamily: "var(--font-exo-2)",
                    color: STAR_WHITE,
                  }}
                >
                  Commander Methkal
                </h3>
                <p
                  className="leading-relaxed mb-4"
                  style={{
                    color: `${STAR_WHITE}b0`,
                    fontFamily: "var(--font-manrope)",
                    fontSize: "1.05rem",
                  }}
                >
                  Software Engineer and AI Consultant on a mission to push the
                  boundaries of artificial intelligence. I am passionate about
                  building AI-powered products that solve real problems, helping
                  businesses adopt and leverage AI strategically, and sharing
                  knowledge through my newsletter and consultancy practice.
                </p>
                <p
                  className="leading-relaxed"
                  style={{
                    color: `${STAR_WHITE}90`,
                    fontFamily: "var(--font-manrope)",
                    fontSize: "1.05rem",
                  }}
                >
                  From crafting intelligent automation to designing LLM-driven
                  experiences, every project is a new expedition into the
                  unknown. My goal: make AI accessible and impactful for
                  everyone.
                </p>
              </div>
            </div>

            {/* telemetry stats */}
            <div
              className="mt-10 pt-8 grid grid-cols-2 md:grid-cols-4 gap-6"
              style={{
                borderTop: `1px solid ${STAR_CYAN}15`,
              }}
            >
              <TelemetryStat label="Years in Orbit" value="8+" />
              <TelemetryStat label="Missions Completed" value="50+" />
              <TelemetryStat label="AI Systems Built" value="30+" />
              <TelemetryStat label="Transmissions Sent" value="200+" />
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════ */}
      {/* PROJECTS SECTION                                   */}
      {/* ═══════════════════════════════════════════════════ */}
      <section
        className="relative py-32 px-6"
        style={{ background: DEEP_BLACK }}
        id="projects"
      >
        <StarField count={100} style={{ opacity: 0.35 }} />
        <NebulaBlob color={STAR_CYAN} size={500} top="20%" left="-10%" opacity={0.08} />
        <NebulaBlob color={SUPERNOVA_ORANGE} size={350} top="60%" left="75%" opacity={0.06} />

        <div className="max-w-6xl mx-auto relative z-10">
          <SectionHeading subtitle="// classified files">
            MISSIONS LOG
          </SectionHeading>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((project, idx) => (
              <div
                key={project.codename}
                className={`relative rounded-lg p-6 md:p-8 transition-all duration-300 hover:scale-[1.02] animate-fade-up ${
                  project.featured ? "md:col-span-2" : ""
                }`}
                style={{
                  background: project.featured
                    ? `linear-gradient(135deg, ${DARK_BLUE}f0, ${NEBULA_PURPLE}15, ${DARK_BLUE}f0)`
                    : `linear-gradient(135deg, ${DARK_BLUE}e0, ${DEEP_BLACK}e0)`,
                  border: project.featured
                    ? `1px solid ${NEBULA_PURPLE}40`
                    : `1px solid ${DARK_BLUE}80`,
                  boxShadow: project.featured
                    ? `0 0 30px ${NEBULA_PURPLE}15`
                    : `0 0 20px ${DEEP_BLACK}80`,
                  animationDelay: `${idx * 0.15}s`,
                }}
              >
                {/* featured badge */}
                {project.featured && (
                  <div
                    className="absolute top-4 right-4 px-3 py-1 rounded-full text-xs uppercase tracking-widest"
                    style={{
                      background: `${SUPERNOVA_ORANGE}20`,
                      color: SUPERNOVA_ORANGE,
                      border: `1px solid ${SUPERNOVA_ORANGE}40`,
                      fontFamily: "var(--font-exo-2)",
                    }}
                  >
                    Featured Mission
                  </div>
                )}

                {/* nebula bg for featured */}
                {project.featured && (
                  <NebulaBlob
                    color={NEBULA_PURPLE}
                    size={300}
                    top="-20%"
                    left="60%"
                    opacity={0.1}
                  />
                )}

                {/* status + codename */}
                <div className="flex items-center gap-3 mb-4">
                  <StatusDot color={project.statusColor} />
                  <span
                    className="text-xs uppercase tracking-widest"
                    style={{
                      color: project.statusColor,
                      fontFamily: "var(--font-exo-2)",
                    }}
                  >
                    {project.status}
                  </span>
                </div>

                <h3
                  className="text-xl md:text-2xl font-bold mb-3 tracking-wide"
                  style={{
                    fontFamily: "var(--font-exo-2)",
                    color: STAR_WHITE,
                  }}
                >
                  {project.codename}
                </h3>

                <p
                  className="mb-5 leading-relaxed"
                  style={{
                    color: `${STAR_WHITE}90`,
                    fontFamily: "var(--font-manrope)",
                    fontSize: project.featured ? "1.05rem" : "0.95rem",
                  }}
                >
                  {project.description}
                </p>

                {/* tech tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full text-xs tracking-wider"
                      style={{
                        background: `${STAR_CYAN}10`,
                        color: `${STAR_CYAN}c0`,
                        border: `1px solid ${STAR_CYAN}20`,
                        fontFamily: "var(--font-exo-2)",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* decorative corner lines */}
                <div
                  className="absolute top-0 left-0"
                  style={{
                    width: "30px",
                    height: "30px",
                    borderTop: `1px solid ${STAR_CYAN}30`,
                    borderLeft: `1px solid ${STAR_CYAN}30`,
                    borderTopLeftRadius: "8px",
                  }}
                />
                <div
                  className="absolute bottom-0 right-0"
                  style={{
                    width: "30px",
                    height: "30px",
                    borderBottom: `1px solid ${STAR_CYAN}30`,
                    borderRight: `1px solid ${STAR_CYAN}30`,
                    borderBottomRightRadius: "8px",
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════ */}
      {/* SERVICES SECTION                                   */}
      {/* ═══════════════════════════════════════════════════ */}
      <section
        className="relative py-32 px-6"
        style={{ background: DEEP_BLACK }}
        id="services"
      >
        <StarField count={70} style={{ opacity: 0.3 }} />
        <NebulaBlob color={NEBULA_PURPLE} size={500} top="40%" left="50%" opacity={0.08} />

        {/* large orbit ring behind */}
        <div
          className="absolute animate-rotate-slow"
          style={{
            width: "800px",
            height: "800px",
            borderRadius: "50%",
            border: `1px solid ${NEBULA_PURPLE}10`,
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            animationDuration: "60s",
          }}
        />
        <div
          className="absolute animate-rotate-slow"
          style={{
            width: "600px",
            height: "600px",
            borderRadius: "50%",
            border: `1px dashed ${STAR_CYAN}08`,
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            animationDuration: "45s",
            animationDirection: "reverse",
          }}
        />

        <div className="max-w-6xl mx-auto relative z-10">
          <SectionHeading subtitle="// operational capabilities">
            CAPABILITIES
          </SectionHeading>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, idx) => (
              <div
                key={service.name}
                className="flex flex-col items-center text-center animate-fade-up transition-all duration-300 hover:scale-105"
                style={{ animationDelay: `${idx * 0.15}s` }}
              >
                {/* planetary body */}
                <div className="relative mb-6">
                  <Planet
                    size={service.size}
                    colorFrom={service.color}
                    colorTo={DEEP_BLACK}
                    className="animate-float"
                    style={{ animationDelay: `${idx * 1.5}s`, animationDuration: "7s" }}
                  />
                  <OrbitRing
                    size={service.size + 50}
                    color={service.color}
                    style={{ animationDuration: `${20 + idx * 5}s` }}
                  />
                  {/* tiny orbiting dot */}
                  <div
                    className="absolute animate-orbit"
                    style={{
                      width: "6px",
                      height: "6px",
                      borderRadius: "50%",
                      background: service.color,
                      boxShadow: `0 0 6px ${service.color}`,
                      top: "10%",
                      left: "90%",
                      animationDuration: `${8 + idx * 2}s`,
                    }}
                  />
                </div>

                <h3
                  className="text-lg font-bold tracking-wide mb-3"
                  style={{
                    fontFamily: "var(--font-exo-2)",
                    color: service.color,
                    textShadow: `0 0 15px ${service.color}40`,
                  }}
                >
                  {service.name}
                </h3>

                <p
                  className="text-sm leading-relaxed"
                  style={{
                    color: `${STAR_WHITE}90`,
                    fontFamily: "var(--font-manrope)",
                  }}
                >
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════ */}
      {/* NEWSLETTER SECTION                                 */}
      {/* ═══════════════════════════════════════════════════ */}
      <section
        className="relative py-32 px-6"
        style={{ background: DEEP_BLACK }}
        id="newsletter"
      >
        <StarField count={60} style={{ opacity: 0.3 }} />
        <NebulaBlob color={STAR_CYAN} size={400} top="20%" left="60%" opacity={0.08} />

        <div className="max-w-3xl mx-auto relative z-10">
          <SectionHeading subtitle="// incoming signal">
            TRANSMISSION
          </SectionHeading>

          {/* terminal card */}
          <div
            className="rounded-lg p-8 md:p-12 animate-fade-up relative overflow-hidden"
            style={{
              background: `linear-gradient(180deg, ${DARK_BLUE}d0, ${DEEP_BLACK}f0)`,
              border: `1px solid ${STAR_CYAN}20`,
              boxShadow: `0 0 40px ${STAR_CYAN}08, inset 0 0 60px ${DEEP_BLACK}80`,
            }}
          >
            {/* terminal header bar */}
            <div
              className="flex items-center gap-2 mb-6 pb-4"
              style={{ borderBottom: `1px solid ${STAR_CYAN}15` }}
            >
              <div
                className="rounded-full"
                style={{ width: "8px", height: "8px", background: "#ff5f57" }}
              />
              <div
                className="rounded-full"
                style={{ width: "8px", height: "8px", background: "#ffbd2e" }}
              />
              <div
                className="rounded-full"
                style={{ width: "8px", height: "8px", background: "#28c840" }}
              />
              <span
                className="ml-3 text-xs tracking-widest uppercase"
                style={{ color: `${STAR_WHITE}50`, fontFamily: "var(--font-exo-2)" }}
              >
                comm_terminal_v2.4
              </span>
            </div>

            {/* signal wave */}
            <SignalWave />

            <div className="text-center mb-8">
              <p
                className="text-lg leading-relaxed mb-2"
                style={{
                  color: `${STAR_WHITE}c0`,
                  fontFamily: "var(--font-manrope)",
                }}
              >
                Receive weekly transmissions on AI breakthroughs, practical
                implementation guides, and dispatches from the frontier of
                machine intelligence.
              </p>
              <p
                className="text-sm"
                style={{
                  color: `${STAR_CYAN}80`,
                  fontFamily: "var(--font-exo-2)",
                }}
              >
                Join 5,000+ engineers and founders already receiving the signal.
              </p>
            </div>

            {/* input */}
            <div className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
              <div className="flex-1 relative">
                <input
                  type="email"
                  placeholder="enter.your@coordinates.com"
                  className="w-full px-4 py-3 rounded text-sm outline-none transition-all duration-300 focus:scale-[1.01]"
                  style={{
                    background: `${DEEP_BLACK}e0`,
                    border: `1px solid ${STAR_CYAN}30`,
                    color: STAR_WHITE,
                    fontFamily: "var(--font-exo-2)",
                    boxShadow: `0 0 15px ${STAR_CYAN}10`,
                  }}
                />
                {/* cyan glow accent on focus (purely decorative static) */}
                <div
                  className="absolute inset-0 rounded pointer-events-none"
                  style={{
                    boxShadow: `inset 0 0 20px ${STAR_CYAN}05`,
                  }}
                />
              </div>
              <button
                className="px-6 py-3 rounded text-sm uppercase tracking-[0.2em] font-semibold transition-all duration-300 hover:scale-105 whitespace-nowrap"
                style={{
                  background: `linear-gradient(135deg, ${STAR_CYAN}, ${NEBULA_PURPLE})`,
                  color: DEEP_BLACK,
                  fontFamily: "var(--font-exo-2)",
                  boxShadow: `0 0 20px ${STAR_CYAN}30`,
                }}
              >
                Subscribe to Transmission
              </button>
            </div>

            {/* signal wave bottom */}
            <SignalWave />

            {/* decorative blinking cursor */}
            <div className="mt-4 flex items-center justify-center gap-2">
              <span
                className="text-xs tracking-widest"
                style={{ color: `${STAR_CYAN}50`, fontFamily: "var(--font-exo-2)" }}
              >
                awaiting_input
              </span>
              <span
                className="animate-blink inline-block"
                style={{
                  width: "8px",
                  height: "14px",
                  background: STAR_CYAN,
                  opacity: 0.6,
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════ */}
      {/* CONTACT / FOOTER SECTION                           */}
      {/* ═══════════════════════════════════════════════════ */}
      <section
        className="relative py-32 px-6"
        style={{ background: DEEP_BLACK }}
        id="contact"
      >
        <StarField count={90} style={{ opacity: 0.3 }} />
        <NebulaBlob color={NEBULA_PURPLE} size={450} top="30%" left="20%" opacity={0.07} />
        <NebulaBlob color={STAR_CYAN} size={300} top="50%" left="70%" opacity={0.06} />

        <div className="max-w-4xl mx-auto relative z-10 text-center">
          <SectionHeading subtitle="// open channel">
            ESTABLISH CONTACT
          </SectionHeading>

          <p
            className="text-lg leading-relaxed max-w-2xl mx-auto mb-12 animate-fade-up"
            style={{
              color: `${STAR_WHITE}a0`,
              fontFamily: "var(--font-manrope)",
              animationDelay: "0.2s",
            }}
          >
            Ready to launch your next AI mission? Whether you need a strategic
            advisor, a hands-on builder, or a thought partner, I am here to
            help you navigate the cosmos of possibility.
          </p>

          {/* signal beacon links */}
          <div
            className="flex flex-wrap justify-center gap-6 mb-16 animate-fade-up"
            style={{ animationDelay: "0.4s" }}
          >
            {[
              { label: "Email", href: "mailto:hello@methkal.dev", icon: "M" },
              { label: "Twitter / X", href: "#", icon: "X" },
              { label: "LinkedIn", href: "#", icon: "in" },
              { label: "GitHub", href: "#", icon: "GH" },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="group flex flex-col items-center gap-3 transition-all duration-300 hover:scale-110"
              >
                {/* beacon icon */}
                <div
                  className="rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300"
                  style={{
                    width: "56px",
                    height: "56px",
                    background: `${DARK_BLUE}e0`,
                    border: `1px solid ${STAR_CYAN}30`,
                    color: STAR_CYAN,
                    fontFamily: "var(--font-exo-2)",
                    boxShadow: `0 0 15px ${STAR_CYAN}10`,
                  }}
                >
                  {link.icon}
                </div>
                <span
                  className="text-xs tracking-widest uppercase"
                  style={{
                    color: `${STAR_WHITE}70`,
                    fontFamily: "var(--font-exo-2)",
                  }}
                >
                  {link.label}
                </span>
              </a>
            ))}
          </div>

          {/* CTA button */}
          <div className="animate-fade-up" style={{ animationDelay: "0.6s" }}>
            <a
              href="mailto:hello@methkal.dev"
              className="inline-block px-10 py-4 text-sm uppercase tracking-[0.3em] font-semibold transition-all duration-300 hover:scale-105"
              style={{
                fontFamily: "var(--font-exo-2)",
                background: `linear-gradient(135deg, ${SUPERNOVA_ORANGE}, ${NEBULA_PURPLE})`,
                color: STAR_WHITE,
                borderRadius: "4px",
                boxShadow: `0 0 25px ${SUPERNOVA_ORANGE}30`,
              }}
            >
              Launch Transmission
            </a>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer
        className="relative py-12 px-6 overflow-hidden"
        style={{
          background: DEEP_BLACK,
          borderTop: `1px solid ${DARK_BLUE}60`,
        }}
      >
        {/* constellation line pattern */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          style={{ opacity: 0.15 }}
        >
          {Array.from({ length: 12 }, (_, i) => {
            const x1 = seededValue(i, 11111, 100);
            const x2 = seededValue(i, 22222, 100);
            const y1 = seededValue(i, 33333, 100);
            const y2 = seededValue(i, 44444, 100);
            return (
              <line
                key={i}
                x1={`${x1}%`}
                y1={`${y1}%`}
                x2={`${x2}%`}
                y2={`${y2}%`}
                stroke={STAR_CYAN}
                strokeWidth="0.5"
                strokeDasharray="3 8"
              />
            );
          })}
          {Array.from({ length: 8 }, (_, i) => {
            const cx = seededValue(i, 55555, 100);
            const cy = seededValue(i, 66666, 100);
            return (
              <circle
                key={i}
                cx={`${cx}%`}
                cy={`${cy}%`}
                r="2"
                fill={STAR_CYAN}
                opacity={0.5}
              />
            );
          })}
        </svg>

        <div className="max-w-5xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* logo + rocket */}
            <div className="flex items-center gap-3">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                className="animate-float"
                style={{ animationDuration: "4s" }}
              >
                <path
                  d="M12 2L14 8L20 8L15 12L17 18L12 14L7 18L9 12L4 8L10 8L12 2Z"
                  fill={STAR_CYAN}
                  opacity={0.8}
                />
              </svg>
              <span
                className="text-sm font-bold tracking-wider"
                style={{ fontFamily: "var(--font-exo-2)", color: STAR_WHITE }}
              >
                METHKAL
              </span>
            </div>

            {/* nav links */}
            <div className="flex gap-6">
              {["About", "Projects", "Services", "Newsletter", "Contact"].map(
                (item) => (
                  <a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    className="text-xs uppercase tracking-widest transition-colors duration-300 hover:opacity-100"
                    style={{
                      color: `${STAR_WHITE}60`,
                      fontFamily: "var(--font-exo-2)",
                    }}
                  >
                    {item}
                  </a>
                )
              )}
            </div>

            {/* satellite decoration */}
            <div className="flex items-center gap-2">
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                className="animate-float"
                style={{ animationDuration: "5s", animationDelay: "1s" }}
              >
                {/* satellite body */}
                <rect
                  x="7"
                  y="7"
                  width="6"
                  height="6"
                  rx="1"
                  fill={NEBULA_PURPLE}
                  opacity={0.8}
                />
                {/* solar panels */}
                <rect
                  x="1"
                  y="8"
                  width="5"
                  height="4"
                  rx="0.5"
                  fill={STAR_CYAN}
                  opacity={0.5}
                />
                <rect
                  x="14"
                  y="8"
                  width="5"
                  height="4"
                  rx="0.5"
                  fill={STAR_CYAN}
                  opacity={0.5}
                />
                {/* antenna */}
                <line
                  x1="10"
                  y1="7"
                  x2="10"
                  y2="3"
                  stroke={STAR_WHITE}
                  strokeWidth="0.8"
                  opacity={0.6}
                />
                <circle
                  cx="10"
                  cy="2"
                  r="1"
                  fill={SUPERNOVA_ORANGE}
                  opacity={0.8}
                />
              </svg>
            </div>
          </div>

          {/* divider */}
          <div
            className="my-8"
            style={{
              height: "1px",
              background: `linear-gradient(90deg, transparent, ${STAR_CYAN}20, ${NEBULA_PURPLE}20, transparent)`,
            }}
          />

          {/* bottom row */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p
              className="text-xs tracking-wider"
              style={{ color: `${STAR_WHITE}40`, fontFamily: "var(--font-manrope)" }}
            >
              &copy; {new Date().getFullYear()} Methkal. All rights reserved
              across the known universe.
            </p>

            <div className="flex items-center gap-2">
              <div
                className="animate-pulse-glow rounded-full"
                style={{
                  width: "4px",
                  height: "4px",
                  background: STAR_CYAN,
                }}
              />
              <span
                className="text-xs tracking-widest"
                style={{
                  color: `${STAR_WHITE}30`,
                  fontFamily: "var(--font-exo-2)",
                }}
              >
                COORDINATES: EARTH // SOL SYSTEM
              </span>
              <div
                className="animate-pulse-glow rounded-full"
                style={{
                  width: "4px",
                  height: "4px",
                  background: STAR_CYAN,
                  animationDelay: "1s",
                }}
              />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
