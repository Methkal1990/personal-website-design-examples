import Link from "next/link";

/* ─── palette ───────────────────────────────────────────────── */
const C = {
  cream: "#f5f0e8",
  sepia: "#2c2418",
  brown: "#8b7355",
  terracotta: "#c4956a",
  tan: "#e8d5b7",
  amber: "#d4a574",
  white: "#ffffff",
  tape1: "#c4956a",
  tape2: "#8b7355",
  tape3: "#d4a574",
  tape4: "#b8a08a",
} as const;

/* ─── helper types ──────────────────────────────────────────── */
interface PolaroidFrameProps {
  children: React.ReactNode;
  caption?: string;
  rotation?: number;
  className?: string;
  style?: React.CSSProperties;
  captionSub?: string;
}

interface WashiTapeProps {
  color?: string;
  rotation?: number;
  width?: number;
  className?: string;
  style?: React.CSSProperties;
}

interface PhotoCornerProps {
  position: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  style?: React.CSSProperties;
}

interface PlaceholderProps {
  width?: number;
  height?: number;
  label?: string;
  className?: string;
  style?: React.CSSProperties;
}

interface VintageCardProps {
  children: React.ReactNode;
  rotation?: number;
  className?: string;
  style?: React.CSSProperties;
}

interface VintageButtonProps {
  children: React.ReactNode;
  href?: string;
  className?: string;
  style?: React.CSSProperties;
}

interface SectionHeadingProps {
  children: React.ReactNode;
  style?: React.CSSProperties;
}

/* ─── PolaroidFrame ─────────────────────────────────────────── */
function PolaroidFrame({
  children,
  caption,
  rotation = 0,
  className = "",
  style,
  captionSub,
}: PolaroidFrameProps) {
  return (
    <div
      className={`relative inline-block animate-develop ${className}`}
      style={{
        background: C.white,
        padding: "12px 12px 48px 12px",
        boxShadow: "4px 6px 20px rgba(44, 36, 24, 0.25), 1px 1px 6px rgba(44, 36, 24, 0.1)",
        transform: `rotate(${rotation}deg)`,
        ...style,
      }}
    >
      {children}
      {caption && (
        <div
          className="absolute bottom-0 left-0 right-0 text-center"
          style={{
            fontFamily: "var(--font-sacramento)",
            fontSize: "1.35rem",
            color: C.sepia,
            padding: "6px 12px 10px",
            height: "48px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <span>{caption}</span>
          {captionSub && (
            <span
              style={{
                fontFamily: "var(--font-montserrat)",
                fontSize: "0.6rem",
                letterSpacing: "0.08em",
                color: C.brown,
                marginTop: "2px",
              }}
            >
              {captionSub}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

/* ─── WashiTape ─────────────────────────────────────────────── */
function WashiTape({
  color = C.tape1,
  rotation = -5,
  width = 120,
  className = "",
  style,
}: WashiTapeProps) {
  return (
    <div
      className={`pointer-events-none ${className}`}
      style={{
        width: `${width}px`,
        height: "18px",
        background: color,
        opacity: 0.55,
        transform: `rotate(${rotation}deg)`,
        borderRadius: "2px",
        boxShadow: "0 1px 3px rgba(44, 36, 24, 0.15)",
        ...style,
      }}
    />
  );
}

/* ─── PhotoCorner ───────────────────────────────────────────── */
function PhotoCorner({ position, style }: PhotoCornerProps) {
  const size = 18;
  const posMap: Record<string, React.CSSProperties> = {
    "top-left": {
      top: -1,
      left: -1,
      borderTop: `${size}px solid ${C.tan}`,
      borderRight: `${size}px solid transparent`,
    },
    "top-right": {
      top: -1,
      right: -1,
      borderTop: `${size}px solid ${C.tan}`,
      borderLeft: `${size}px solid transparent`,
    },
    "bottom-left": {
      bottom: -1,
      left: -1,
      borderBottom: `${size}px solid ${C.tan}`,
      borderRight: `${size}px solid transparent`,
    },
    "bottom-right": {
      bottom: -1,
      right: -1,
      borderBottom: `${size}px solid ${C.tan}`,
      borderLeft: `${size}px solid transparent`,
    },
  };

  return (
    <div
      className="absolute"
      style={{
        width: 0,
        height: 0,
        ...posMap[position],
        ...style,
      }}
    />
  );
}

/* ─── Placeholder (sepia image area) ────────────────────────── */
function Placeholder({
  width = 280,
  height = 200,
  label = "",
  className = "",
  style,
}: PlaceholderProps) {
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden ${className}`}
      style={{
        width: `${width}px`,
        height: `${height}px`,
        background: `linear-gradient(135deg, ${C.tan} 0%, ${C.amber} 50%, ${C.brown}44 100%)`,
        filter: "sepia(30%)",
        ...style,
      }}
    >
      {/* Film grain texture inside placeholder */}
      <div
        className="absolute inset-0 animate-grain pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.15'/%3E%3C/svg%3E")`,
          backgroundSize: "128px 128px",
          opacity: 0.2,
        }}
      />
      {/* Camera icon */}
      <div style={{ color: C.sepia, opacity: 0.3, fontSize: "2rem" }}>
        <svg
          width="40"
          height="40"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" />
          <circle cx="12" cy="13" r="4" />
        </svg>
      </div>
      {label && (
        <span
          className="absolute bottom-2 right-3"
          style={{
            fontFamily: "var(--font-sacramento)",
            fontSize: "0.9rem",
            color: C.sepia,
            opacity: 0.5,
          }}
        >
          {label}
        </span>
      )}
    </div>
  );
}

/* ─── VintageCard ───────────────────────────────────────────── */
function VintageCard({
  children,
  rotation = 0,
  className = "",
  style,
}: VintageCardProps) {
  return (
    <div
      className={`relative ${className}`}
      style={{
        background: `linear-gradient(145deg, ${C.cream}, ${C.tan}55)`,
        border: `1px solid ${C.tan}`,
        borderRadius: "2px",
        padding: "24px",
        boxShadow: "2px 3px 12px rgba(44, 36, 24, 0.12)",
        transform: `rotate(${rotation}deg)`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/* ─── VintageButton ─────────────────────────────────────────── */
function VintageButton({
  children,
  href,
  className = "",
  style,
}: VintageButtonProps) {
  const inner = (
    <span
      className={`inline-block cursor-pointer ${className}`}
      style={{
        fontFamily: "var(--font-montserrat)",
        fontSize: "0.75rem",
        fontWeight: 600,
        letterSpacing: "0.14em",
        textTransform: "uppercase" as const,
        color: C.cream,
        background: C.sepia,
        padding: "12px 28px",
        border: `2px solid ${C.brown}`,
        boxShadow: `3px 3px 0px ${C.brown}`,
        transition: "all 0.2s ease",
        ...style,
      }}
    >
      {children}
    </span>
  );
  if (href) {
    return <a href={href}>{inner}</a>;
  }
  return inner;
}

/* ─── SectionHeading ────────────────────────────────────────── */
function SectionHeading({ children, style }: SectionHeadingProps) {
  return (
    <h2
      className="text-center animate-fade-up"
      style={{
        fontFamily: "var(--font-sacramento)",
        fontSize: "clamp(2.8rem, 6vw, 4.5rem)",
        color: C.sepia,
        marginBottom: "12px",
        ...style,
      }}
    >
      {children}
    </h2>
  );
}

/* ─── Film Grain Overlay ────────────────────────────────────── */
function FilmGrain() {
  return (
    <div
      className="fixed inset-0 pointer-events-none z-50 animate-grain"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E")`,
        backgroundSize: "256px 256px",
        opacity: 0.04,
        mixBlendMode: "multiply",
      }}
    />
  );
}

/* ─── Decorative scattered mini-polaroid ────────────────────── */
function MiniPolaroid({
  rotation = 0,
  className = "",
  style,
}: {
  rotation?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={`absolute pointer-events-none opacity-20 ${className}`}
      style={{
        width: "80px",
        height: "96px",
        background: C.white,
        padding: "6px 6px 24px 6px",
        boxShadow: "2px 3px 10px rgba(44, 36, 24, 0.15)",
        transform: `rotate(${rotation}deg)`,
        ...style,
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          background: `linear-gradient(135deg, ${C.tan}, ${C.amber}88)`,
          filter: "sepia(40%)",
        }}
      />
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   PAGE
   ═══════════════════════════════════════════════════════════════ */
export default function VintagePhotographyPage() {
  const projects = [
    {
      name: "AI Content Studio",
      caption: "where words come alive",
      description:
        "An AI-powered content generation platform that helps creators produce high-quality articles, social posts, and marketing copy in seconds.",
      rotation: -3,
      tape: C.tape1,
    },
    {
      name: "Neural Search Engine",
      caption: "finding the unfindable",
      description:
        "Semantic search infrastructure that understands meaning, not just keywords. Built for enterprise knowledge bases and documentation.",
      rotation: 2,
      tape: C.tape2,
    },
    {
      name: "VoiceFlow AI",
      caption: "conversations reimagined",
      description:
        "Conversational AI platform enabling businesses to build intelligent voice and chat assistants without writing code.",
      rotation: -1,
      tape: C.tape3,
    },
    {
      name: "DataLens Analytics",
      caption: "seeing the invisible",
      description:
        "AI-driven analytics dashboard that transforms raw data into actionable insights with natural language querying.",
      rotation: 4,
      tape: C.tape4,
    },
  ];

  const services = [
    {
      title: "AI Strategy Consulting",
      description:
        "Helping businesses identify where AI can create the most impact. From roadmap to implementation, I guide teams through the entire AI adoption journey.",
      rotation: -2,
    },
    {
      title: "Custom AI Development",
      description:
        "Building bespoke AI solutions tailored to your specific needs — from fine-tuned models to full-stack AI applications.",
      rotation: 1.5,
    },
    {
      title: "AI Product Advisory",
      description:
        "For startups and product teams looking to integrate AI into existing products or build AI-first experiences that users love.",
      rotation: -1,
    },
    {
      title: "Workshops & Training",
      description:
        "Hands-on workshops for engineering teams to get up to speed with the latest AI tools, frameworks, and best practices.",
      rotation: 2.5,
    },
  ];

  const socials = [
    { name: "Twitter / X", handle: "@methkal", href: "#" },
    { name: "LinkedIn", handle: "methkal", href: "#" },
    { name: "GitHub", handle: "methkal", href: "#" },
    { name: "Newsletter", handle: "subscribe", href: "#newsletter" },
  ];

  return (
    <div
      className="relative min-h-screen overflow-x-hidden"
      style={{
        background: C.cream,
        color: C.sepia,
        fontFamily: "var(--font-montserrat)",
      }}
    >
      {/* Global film-grain overlay */}
      <FilmGrain />

      {/* Paper texture (subtle gradient noise) */}
      <div
        className="fixed inset-0 pointer-events-none z-40"
        style={{
          backgroundImage: `radial-gradient(ellipse at 20% 50%, ${C.tan}22 0%, transparent 70%), radial-gradient(ellipse at 80% 20%, ${C.amber}18 0%, transparent 60%)`,
          opacity: 0.6,
        }}
      />

      {/* Back link */}
      <div className="fixed top-6 left-6 z-50">
        <Link
          href="/"
          className="inline-flex items-center gap-2 group"
          style={{
            fontFamily: "var(--font-sacramento)",
            fontSize: "1.3rem",
            color: C.brown,
            textDecoration: "none",
          }}
        >
          <span
            style={{
              display: "inline-block",
              transition: "transform 0.3s",
            }}
          >
            &larr;
          </span>{" "}
          back home
        </Link>
      </div>

      {/* ═══════ HERO SECTION ═══════ */}
      <section
        className="relative flex flex-col items-center justify-center min-h-screen px-6 overflow-hidden"
        style={{ background: C.cream }}
      >
        {/* Background scattered mini-polaroids */}
        <MiniPolaroid rotation={-15} style={{ top: "8%", left: "5%" }} />
        <MiniPolaroid rotation={22} style={{ top: "12%", right: "8%" }} />
        <MiniPolaroid rotation={-8} style={{ bottom: "18%", left: "10%" }} />
        <MiniPolaroid rotation={35} style={{ bottom: "15%", right: "12%" }} />
        <MiniPolaroid rotation={12} style={{ top: "40%", left: "3%" }} />
        <MiniPolaroid rotation={-25} style={{ top: "35%", right: "5%" }} />

        {/* Decorative washi tape strips */}
        <div className="absolute top-16 right-20 hidden md:block">
          <WashiTape color={C.tape1} rotation={-12} width={100} />
        </div>
        <div className="absolute bottom-32 left-16 hidden md:block">
          <WashiTape color={C.tape3} rotation={8} width={80} />
        </div>
        <div className="absolute top-1/3 right-10 hidden lg:block">
          <WashiTape color={C.tape2} rotation={-20} width={60} />
        </div>

        {/* Main title */}
        <div className="relative z-10 text-center animate-fade-up">
          <h1
            style={{
              fontFamily: "var(--font-sacramento)",
              fontSize: "clamp(4rem, 12vw, 9rem)",
              color: C.sepia,
              lineHeight: 1,
              marginBottom: "8px",
              textShadow: `2px 2px 4px ${C.brown}33`,
            }}
          >
            Methkal
          </h1>

          {/* Thin decorative line */}
          <div
            className="mx-auto"
            style={{
              width: "120px",
              height: "1px",
              background: `linear-gradient(90deg, transparent, ${C.brown}, transparent)`,
              marginBottom: "32px",
            }}
          />
        </div>

        {/* Hero polaroid */}
        <div className="relative z-10 animate-develop" style={{ animationDelay: "0.3s" }}>
          <PolaroidFrame
            rotation={2}
            caption="Software Engineer & AI Consultant"
            style={{ maxWidth: "340px" }}
          >
            <Placeholder width={316} height={240} label="est. 2024" />
            <PhotoCorner position="top-left" />
            <PhotoCorner position="top-right" />
            <PhotoCorner position="bottom-left" />
            <PhotoCorner position="bottom-right" />
          </PolaroidFrame>

          {/* Washi tape on top of polaroid */}
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-20">
            <WashiTape color={C.tape1} rotation={-3} width={90} />
          </div>
        </div>

        {/* CTA buttons */}
        <div
          className="relative z-10 flex flex-wrap gap-5 justify-center mt-12 animate-fade-up"
          style={{ animationDelay: "0.6s" }}
        >
          <VintageButton href="#projects">View My Work</VintageButton>
          <VintageButton
            href="#contact"
            style={{
              background: "transparent",
              color: C.sepia,
              border: `2px solid ${C.sepia}`,
              boxShadow: `3px 3px 0px ${C.tan}`,
            }}
          >
            Get In Touch
          </VintageButton>
        </div>

        {/* Scroll hint */}
        <div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-float"
          style={{
            fontFamily: "var(--font-sacramento)",
            fontSize: "1.1rem",
            color: C.brown,
            opacity: 0.6,
          }}
        >
          scroll down &darr;
        </div>
      </section>

      {/* ═══════ ABOUT SECTION ═══════ */}
      <section className="relative py-28 px-6" id="about">
        <div className="max-w-5xl mx-auto">
          <SectionHeading>About Me</SectionHeading>

          {/* Thin ornamental line under heading */}
          <div
            className="mx-auto mb-16"
            style={{
              width: "80px",
              height: "1px",
              background: `linear-gradient(90deg, transparent, ${C.brown}, transparent)`,
            }}
          />

          <div className="flex flex-col lg:flex-row items-center lg:items-start gap-12">
            {/* Profile polaroid */}
            <div className="relative flex-shrink-0 animate-develop" style={{ animationDelay: "0.2s" }}>
              <PolaroidFrame rotation={-2} caption="that's me!" style={{ maxWidth: "300px" }}>
                <Placeholder width={276} height={320} label="portrait" />
                <PhotoCorner position="top-left" />
                <PhotoCorner position="top-right" />
                <PhotoCorner position="bottom-left" />
                <PhotoCorner position="bottom-right" />
              </PolaroidFrame>

              {/* Washi tape attaching the polaroid */}
              <div className="absolute -top-2 left-8 z-20">
                <WashiTape color={C.tape2} rotation={-8} width={70} />
              </div>
              <div className="absolute -top-2 right-6 z-20">
                <WashiTape color={C.tape3} rotation={5} width={65} />
              </div>
            </div>

            {/* Bio card */}
            <div className="flex-1 animate-fade-up" style={{ animationDelay: "0.3s" }}>
              <VintageCard rotation={0.5}>
                {/* Aged paper lines */}
                <div
                  className="absolute top-0 left-0 right-0 h-1"
                  style={{ background: `linear-gradient(90deg, ${C.terracotta}44, transparent)` }}
                />

                <p
                  style={{
                    fontFamily: "var(--font-montserrat)",
                    fontSize: "1rem",
                    lineHeight: 1.8,
                    color: C.sepia,
                    marginBottom: "16px",
                  }}
                >
                  Hello! I&apos;m Methkal — a software engineer and AI consultant who is
                  deeply passionate about the transformative power of artificial intelligence.
                  I spend my days building AI-powered products, helping businesses understand
                  and leverage AI, and exploring the frontier of what&apos;s possible with
                  modern machine learning.
                </p>
                <p
                  style={{
                    fontFamily: "var(--font-montserrat)",
                    fontSize: "1rem",
                    lineHeight: 1.8,
                    color: C.sepia,
                    marginBottom: "16px",
                  }}
                >
                  Whether it&apos;s crafting intelligent search systems, building conversational
                  AI, or advising startups on their AI strategy — I love working at the
                  intersection of technology and human experience. I also run a newsletter
                  where I share insights on AI trends, tools, and practical applications.
                </p>
                <p
                  style={{
                    fontFamily: "var(--font-montserrat)",
                    fontSize: "0.9rem",
                    lineHeight: 1.8,
                    color: C.brown,
                    fontStyle: "italic",
                  }}
                >
                  &ldquo;Every photograph tells a story. Every line of code creates a new
                  possibility.&rdquo;
                </p>
              </VintageCard>

              {/* Stats as handwritten notes with washi tape */}
              <div className="flex flex-wrap gap-6 mt-10">
                {[
                  { label: "Years Building", value: "8+" },
                  { label: "AI Projects", value: "30+" },
                  { label: "Happy Clients", value: "50+" },
                  { label: "Newsletter Readers", value: "2k+" },
                ].map((stat, i) => (
                  <div key={stat.label} className="relative animate-fade-up" style={{ animationDelay: `${0.4 + i * 0.1}s` }}>
                    <WashiTape
                      color={[C.tape1, C.tape2, C.tape3, C.tape4][i]}
                      rotation={[-5, 3, -2, 6][i]}
                      width={55}
                      style={{ position: "absolute", top: "-9px", left: "50%", transform: `translateX(-50%) rotate(${[-5, 3, -2, 6][i]}deg)` }}
                    />
                    <div
                      className="text-center pt-4 pb-2 px-5"
                      style={{
                        background: `${C.cream}ee`,
                        border: `1px dashed ${C.tan}`,
                        minWidth: "100px",
                      }}
                    >
                      <div
                        style={{
                          fontFamily: "var(--font-sacramento)",
                          fontSize: "2.2rem",
                          color: C.terracotta,
                          lineHeight: 1,
                        }}
                      >
                        {stat.value}
                      </div>
                      <div
                        style={{
                          fontFamily: "var(--font-montserrat)",
                          fontSize: "0.65rem",
                          letterSpacing: "0.1em",
                          textTransform: "uppercase" as const,
                          color: C.brown,
                          marginTop: "4px",
                        }}
                      >
                        {stat.label}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════ PROJECTS SECTION ═══════ */}
      <section className="relative py-28 px-6" id="projects">
        {/* Background texture variation */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `linear-gradient(180deg, transparent 0%, ${C.tan}22 50%, transparent 100%)`,
          }}
        />

        <div className="relative max-w-6xl mx-auto">
          <SectionHeading>My Work</SectionHeading>
          <p
            className="text-center mb-16 animate-fade-up"
            style={{
              fontFamily: "var(--font-montserrat)",
              fontSize: "0.85rem",
              color: C.brown,
              letterSpacing: "0.08em",
              animationDelay: "0.1s",
            }}
          >
            A collection of AI-powered projects I&apos;ve brought to life
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-20">
            {projects.map((project, i) => (
              <div
                key={project.name}
                className="flex flex-col items-center animate-fade-up"
                style={{ animationDelay: `${0.2 + i * 0.15}s` }}
              >
                {/* Polaroid photo */}
                <PolaroidFrame
                  rotation={project.rotation}
                  caption={project.caption}
                >
                  <Placeholder
                    width={280}
                    height={200}
                    label={`project ${i + 1}`}
                  />
                  <PhotoCorner position="top-left" />
                  <PhotoCorner position="top-right" />
                </PolaroidFrame>

                {/* Description note card attached with washi tape */}
                <div className="relative mt-6 w-full max-w-xs">
                  {/* Washi tape connecting card */}
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
                    <WashiTape
                      color={project.tape}
                      rotation={[-2, 4, -5, 2][i]}
                      width={70}
                    />
                  </div>
                  <VintageCard rotation={project.rotation * -0.3}>
                    <h3
                      style={{
                        fontFamily: "var(--font-sacramento)",
                        fontSize: "1.8rem",
                        color: C.sepia,
                        marginBottom: "8px",
                      }}
                    >
                      {project.name}
                    </h3>
                    <p
                      style={{
                        fontFamily: "var(--font-montserrat)",
                        fontSize: "0.8rem",
                        lineHeight: 1.7,
                        color: C.brown,
                      }}
                    >
                      {project.description}
                    </p>
                  </VintageCard>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ SERVICES SECTION ═══════ */}
      <section className="relative py-28 px-6" id="services">
        <div className="max-w-5xl mx-auto">
          <SectionHeading>What I Do</SectionHeading>
          <p
            className="text-center mb-16 animate-fade-up"
            style={{
              fontFamily: "var(--font-montserrat)",
              fontSize: "0.85rem",
              color: C.brown,
              letterSpacing: "0.08em",
              animationDelay: "0.1s",
            }}
          >
            Services crafted with care and expertise
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {services.map((service, i) => (
              <div
                key={service.title}
                className="relative animate-fade-up"
                style={{ animationDelay: `${0.2 + i * 0.12}s` }}
              >
                {/* Push-pin / tape decoration */}
                <div className="absolute -top-3 left-8 z-10">
                  <WashiTape
                    color={[C.tape1, C.tape3, C.tape2, C.tape4][i]}
                    rotation={[-4, 6, -2, 8][i]}
                    width={60}
                  />
                </div>

                {/* Index card */}
                <div
                  className="relative"
                  style={{
                    background: C.white,
                    border: `1px solid ${C.tan}`,
                    borderRadius: "1px",
                    padding: "32px 28px 28px",
                    boxShadow: "3px 4px 14px rgba(44, 36, 24, 0.1)",
                    transform: `rotate(${service.rotation}deg)`,
                  }}
                >
                  {/* Lined paper effect */}
                  <div
                    className="absolute inset-0 pointer-events-none overflow-hidden"
                    style={{ opacity: 0.07 }}
                  >
                    {Array.from({ length: 12 }).map((_, li) => (
                      <div
                        key={li}
                        className="w-full"
                        style={{
                          height: "1px",
                          background: C.sepia,
                          marginTop: li === 0 ? "40px" : "24px",
                        }}
                      />
                    ))}
                  </div>

                  {/* Left margin line */}
                  <div
                    className="absolute top-0 bottom-0 pointer-events-none"
                    style={{
                      left: "20px",
                      width: "1px",
                      background: `${C.terracotta}22`,
                    }}
                  />

                  {/* Service number stamp */}
                  <div
                    className="absolute top-3 right-4"
                    style={{
                      fontFamily: "var(--font-sacramento)",
                      fontSize: "2rem",
                      color: C.terracotta,
                      opacity: 0.3,
                    }}
                  >
                    0{i + 1}
                  </div>

                  <h3
                    style={{
                      fontFamily: "var(--font-sacramento)",
                      fontSize: "2rem",
                      color: C.sepia,
                      marginBottom: "12px",
                      lineHeight: 1.2,
                    }}
                  >
                    {service.title}
                  </h3>
                  <p
                    style={{
                      fontFamily: "var(--font-montserrat)",
                      fontSize: "0.82rem",
                      lineHeight: 1.75,
                      color: C.brown,
                    }}
                  >
                    {service.description}
                  </p>

                  {/* Bottom-right amber accent */}
                  <div
                    className="absolute bottom-0 right-0"
                    style={{
                      width: "40px",
                      height: "40px",
                      background: `linear-gradient(135deg, transparent 50%, ${C.amber}22 50%)`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ NEWSLETTER SECTION ═══════ */}
      <section className="relative py-28 px-6" id="newsletter">
        {/* Postcard background */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `linear-gradient(180deg, transparent 0%, ${C.tan}33 20%, ${C.tan}33 80%, transparent 100%)`,
          }}
        />

        <div className="relative max-w-2xl mx-auto">
          {/* Top washi tape border */}
          <div className="flex justify-center gap-4 mb-2">
            <WashiTape color={C.tape1} rotation={-2} width={100} />
            <WashiTape color={C.tape3} rotation={3} width={100} />
            <WashiTape color={C.tape2} rotation={-1} width={100} />
          </div>

          <div
            className="relative animate-fade-up"
            style={{
              background: C.white,
              border: `2px solid ${C.tan}`,
              padding: "48px 36px",
              boxShadow: "4px 6px 20px rgba(44, 36, 24, 0.12)",
            }}
          >
            {/* Postcard stamp decoration (top right) */}
            <div
              className="absolute top-4 right-4"
              style={{
                width: "60px",
                height: "72px",
                border: `2px dashed ${C.terracotta}55`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexDirection: "column",
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-sacramento)",
                  fontSize: "0.8rem",
                  color: C.terracotta,
                  opacity: 0.6,
                  textAlign: "center",
                  lineHeight: 1.2,
                }}
              >
                stamp
                <br />
                here
              </div>
            </div>

            {/* Postcard divider */}
            <div
              className="absolute top-8 bottom-8 right-1/3 hidden md:block"
              style={{
                width: "1px",
                background: `${C.tan}88`,
              }}
            />

            <SectionHeading style={{ textAlign: "left", marginBottom: "8px" }}>
              Write to Me
            </SectionHeading>

            <p
              className="mb-8"
              style={{
                fontFamily: "var(--font-montserrat)",
                fontSize: "0.85rem",
                lineHeight: 1.7,
                color: C.brown,
                maxWidth: "400px",
              }}
            >
              Subscribe to my newsletter for weekly insights on AI trends,
              practical tutorials, and behind-the-scenes of building AI
              products. No spam — just thoughtful letters.
            </p>

            {/* Email form */}
            <div className="flex flex-col sm:flex-row gap-3" style={{ maxWidth: "440px" }}>
              <div className="relative flex-1">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="w-full outline-none"
                  style={{
                    fontFamily: "var(--font-montserrat)",
                    fontSize: "0.85rem",
                    color: C.sepia,
                    background: `${C.cream}`,
                    border: `1px solid ${C.tan}`,
                    borderBottom: `2px solid ${C.brown}`,
                    padding: "12px 16px",
                    borderRadius: "1px",
                  }}
                />
                {/* Lined paper underline effect */}
                <div
                  className="absolute bottom-0 left-0 right-0"
                  style={{ height: "1px", background: C.brown, opacity: 0.2 }}
                />
              </div>
              <button
                className="flex-shrink-0 cursor-pointer"
                style={{
                  fontFamily: "var(--font-montserrat)",
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  letterSpacing: "0.15em",
                  textTransform: "uppercase" as const,
                  color: C.cream,
                  background: C.terracotta,
                  border: `2px solid ${C.brown}`,
                  padding: "12px 24px",
                  boxShadow: `2px 2px 0px ${C.brown}`,
                  transition: "all 0.2s ease",
                }}
              >
                Subscribe
              </button>
            </div>

            {/* Handwritten note */}
            <p
              className="mt-6"
              style={{
                fontFamily: "var(--font-sacramento)",
                fontSize: "1.1rem",
                color: C.terracotta,
                opacity: 0.7,
              }}
            >
              p.s. — I read every reply
            </p>

            {/* Address lines (postcard style) */}
            <div className="hidden md:block absolute right-8 bottom-12">
              {[0, 1, 2].map((l) => (
                <div
                  key={l}
                  style={{
                    width: "120px",
                    height: "1px",
                    background: C.tan,
                    marginTop: l === 0 ? 0 : "20px",
                  }}
                />
              ))}
            </div>
          </div>

          {/* Bottom washi tape border */}
          <div className="flex justify-center gap-4 mt-2">
            <WashiTape color={C.tape4} rotation={2} width={100} />
            <WashiTape color={C.tape1} rotation={-4} width={100} />
            <WashiTape color={C.tape3} rotation={1} width={100} />
          </div>
        </div>
      </section>

      {/* ═══════ CONTACT / FOOTER ═══════ */}
      <section className="relative py-28 px-6" id="contact">
        <div className="max-w-4xl mx-auto">
          <SectionHeading>Let&apos;s Connect</SectionHeading>

          <div
            className="mx-auto mb-16"
            style={{
              width: "80px",
              height: "1px",
              background: `linear-gradient(90deg, transparent, ${C.brown}, transparent)`,
            }}
          />

          {/* Social links as vintage paper strips */}
          <div className="flex flex-wrap justify-center gap-6 mb-20">
            {socials.map((social, i) => (
              <a
                key={social.name}
                href={social.href}
                className="relative block no-underline animate-fade-up"
                style={{ animationDelay: `${0.15 + i * 0.1}s` }}
              >
                {/* Tape at top */}
                <div className="absolute -top-2 left-1/2 -translate-x-1/2 z-10">
                  <WashiTape
                    color={[C.tape1, C.tape2, C.tape3, C.tape4][i]}
                    rotation={[-3, 5, -2, 4][i]}
                    width={50}
                  />
                </div>

                <div
                  className="pt-4 pb-3 px-6 text-center"
                  style={{
                    background: C.white,
                    border: `1px solid ${C.tan}`,
                    boxShadow: "2px 3px 8px rgba(44, 36, 24, 0.1)",
                    transform: `rotate(${[-1, 2, -1.5, 1][i]}deg)`,
                    minWidth: "140px",
                    transition: "transform 0.3s ease, box-shadow 0.3s ease",
                  }}
                >
                  <div
                    style={{
                      fontFamily: "var(--font-sacramento)",
                      fontSize: "1.5rem",
                      color: C.sepia,
                      lineHeight: 1,
                    }}
                  >
                    {social.name}
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--font-montserrat)",
                      fontSize: "0.65rem",
                      letterSpacing: "0.08em",
                      color: C.brown,
                      marginTop: "4px",
                    }}
                  >
                    {social.handle}
                  </div>
                </div>
              </a>
            ))}
          </div>

          {/* Final polaroid — "The End" */}
          <div className="flex justify-center animate-develop" style={{ animationDelay: "0.5s" }}>
            <PolaroidFrame rotation={-3} caption="fin." style={{ maxWidth: "220px" }}>
              <div
                className="flex items-center justify-center"
                style={{
                  width: "196px",
                  height: "160px",
                  background: `linear-gradient(135deg, ${C.tan}, ${C.amber}66)`,
                  filter: "sepia(20%)",
                }}
              >
                {/* Vintage camera SVG */}
                <svg
                  width="56"
                  height="56"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke={C.sepia}
                  strokeWidth="1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ opacity: 0.35 }}
                >
                  <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" />
                  <circle cx="12" cy="13" r="4" />
                  <circle cx="12" cy="13" r="1.5" />
                </svg>
              </div>
              <PhotoCorner position="top-left" />
              <PhotoCorner position="bottom-right" />
            </PolaroidFrame>
          </div>
        </div>
      </section>

      {/* ═══════ FOOTER ═══════ */}
      <footer
        className="relative py-12 px-6"
        style={{ background: C.cream }}
      >
        {/* Divider */}
        <div
          className="max-w-md mx-auto mb-8"
          style={{
            height: "1px",
            background: `linear-gradient(90deg, transparent, ${C.tan}, transparent)`,
          }}
        />

        <div className="text-center">
          <p
            style={{
              fontFamily: "var(--font-sacramento)",
              fontSize: "1.6rem",
              color: C.brown,
              marginBottom: "8px",
            }}
          >
            Methkal
          </p>
          <p
            style={{
              fontFamily: "var(--font-montserrat)",
              fontSize: "0.7rem",
              letterSpacing: "0.1em",
              color: C.brown,
              opacity: 0.6,
            }}
          >
            &copy; {new Date().getFullYear()} Methkal. All rights reserved.
          </p>
          <p
            className="mt-3"
            style={{
              fontFamily: "var(--font-montserrat)",
              fontSize: "0.6rem",
              letterSpacing: "0.08em",
              color: C.brown,
              opacity: 0.4,
            }}
          >
            Crafted with warmth and nostalgia
          </p>
        </div>

        {/* Tiny decorative washi tapes at bottom corners */}
        <div className="absolute bottom-4 left-6 hidden md:block">
          <WashiTape color={C.tape1} rotation={-15} width={50} />
        </div>
        <div className="absolute bottom-4 right-6 hidden md:block">
          <WashiTape color={C.tape3} rotation={12} width={50} />
        </div>
      </footer>
    </div>
  );
}
