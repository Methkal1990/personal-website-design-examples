import Link from "next/link";

/* ─── Palette Constants ─── */
const BG = "#e0e5ec";
const SHADOW_DARK = "#a3b1c6";
const SHADOW_LIGHT = "#ffffff";
const ACCENT = "#6c63ff";
const TEXT_DARK = "#2d3436";
const TEXT_SECONDARY = "#636e72";

/* ─── Shared Shadow Strings ─── */
const raised = `8px 8px 16px ${SHADOW_DARK}, -8px -8px 16px ${SHADOW_LIGHT}`;
const raisedSm = `4px 4px 8px ${SHADOW_DARK}, -4px -4px 8px ${SHADOW_LIGHT}`;
const raisedLg = `12px 12px 24px ${SHADOW_DARK}, -12px -12px 24px ${SHADOW_LIGHT}`;
const pressed = `inset 8px 8px 16px ${SHADOW_DARK}, inset -8px -8px 16px ${SHADOW_LIGHT}`;
const pressedSm = `inset 4px 4px 8px ${SHADOW_DARK}, inset -4px -4px 8px ${SHADOW_LIGHT}`;
const pressedLg = `inset 6px 6px 12px ${SHADOW_DARK}, inset -6px -6px 12px ${SHADOW_LIGHT}`;

/* ─── Type Definitions ─── */
interface NeuCardProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

interface NeuCircleProps {
  children?: React.ReactNode;
  size?: number;
  variant?: "raised" | "pressed";
  className?: string;
  style?: React.CSSProperties;
}

interface NeuPillProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

interface NeuInputProps {
  placeholder?: string;
  type?: string;
  className?: string;
  style?: React.CSSProperties;
}

interface StatCircleProps {
  value: string;
  label: string;
  style?: React.CSSProperties;
}

interface ProjectCardProps {
  title: string;
  description: string;
  tags: string[];
  delay: number;
  style?: React.CSSProperties;
}

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  delay: number;
  style?: React.CSSProperties;
}

interface ProgressBarProps {
  percentage: number;
  label: string;
  style?: React.CSSProperties;
}

/* ─── Helper Components ─── */

function NeuCard({ children, className = "", style }: NeuCardProps) {
  return (
    <div
      className={`${className}`}
      style={{
        background: BG,
        borderRadius: 24,
        boxShadow: raised,
        border: "none",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function NeuCircle({ children, size = 80, variant = "raised", className = "", style }: NeuCircleProps) {
  return (
    <div
      className={`flex items-center justify-center ${className}`}
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        background: BG,
        boxShadow: variant === "raised" ? raised : pressed,
        border: "none",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function NeuPill({ children, className = "", style }: NeuPillProps) {
  return (
    <span
      className={`inline-flex items-center ${className}`}
      style={{
        background: BG,
        borderRadius: 50,
        boxShadow: raisedSm,
        border: "none",
        padding: "8px 20px",
        fontSize: 14,
        color: TEXT_DARK,
        ...style,
      }}
    >
      {children}
    </span>
  );
}

function NeuInput({ placeholder = "", type = "text", className = "", style }: NeuInputProps) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      className={`outline-none w-full ${className}`}
      style={{
        background: BG,
        borderRadius: 16,
        boxShadow: pressed,
        border: "none",
        padding: "14px 20px",
        fontSize: 15,
        color: TEXT_DARK,
        fontFamily: "var(--font-inter)",
        ...style,
      }}
    />
  );
}

function StatCircle({ value, label, style }: StatCircleProps) {
  return (
    <div className="flex flex-col items-center gap-3" style={style}>
      <NeuCircle size={100} variant="raised">
        <span
          style={{
            fontFamily: "var(--font-quicksand)",
            fontWeight: 700,
            fontSize: 26,
            color: ACCENT,
          }}
        >
          {value}
        </span>
      </NeuCircle>
      <span
        style={{
          fontFamily: "var(--font-inter)",
          fontSize: 13,
          color: TEXT_SECONDARY,
          textAlign: "center",
          maxWidth: 100,
        }}
      >
        {label}
      </span>
    </div>
  );
}

function ProjectCard({ title, description, tags, delay, style }: ProjectCardProps) {
  return (
    <div
      className="animate-fade-up"
      style={{
        animationDelay: `${delay}ms`,
        ...style,
      }}
    >
      <NeuCard className="p-0 overflow-hidden" style={{ borderRadius: 20 }}>
        {/* Image placeholder - inset into card */}
        <div
          style={{
            margin: 16,
            height: 160,
            borderRadius: 16,
            background: BG,
            boxShadow: pressedLg,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke={SHADOW_DARK} strokeWidth="1.5">
            <rect x="3" y="3" width="18" height="18" rx="4" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <path d="M21 15l-5-5L5 21" />
          </svg>
        </div>
        <div className="px-6 pb-6 pt-2">
          <h3
            style={{
              fontFamily: "var(--font-quicksand)",
              fontWeight: 700,
              fontSize: 20,
              color: TEXT_DARK,
              marginBottom: 8,
            }}
          >
            {title}
          </h3>
          <p
            style={{
              fontFamily: "var(--font-inter)",
              fontSize: 14,
              color: TEXT_SECONDARY,
              lineHeight: 1.6,
              marginBottom: 16,
            }}
          >
            {description}
          </p>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <NeuPill
                key={tag}
                style={{
                  padding: "5px 14px",
                  fontSize: 12,
                  color: TEXT_SECONDARY,
                  boxShadow: raisedSm,
                }}
              >
                {tag}
              </NeuPill>
            ))}
          </div>
        </div>
      </NeuCard>
    </div>
  );
}

function ServiceCard({ icon, title, description, delay, style }: ServiceCardProps) {
  return (
    <div
      className="animate-fade-up"
      style={{ animationDelay: `${delay}ms`, ...style }}
    >
      <NeuCard className="flex flex-col items-center text-center p-8">
        <NeuCircle size={72} variant="raised" style={{ marginBottom: 20 }}>
          {icon}
        </NeuCircle>
        <h3
          style={{
            fontFamily: "var(--font-quicksand)",
            fontWeight: 700,
            fontSize: 18,
            color: TEXT_DARK,
            marginBottom: 10,
          }}
        >
          {title}
        </h3>
        <p
          style={{
            fontFamily: "var(--font-inter)",
            fontSize: 14,
            color: TEXT_SECONDARY,
            lineHeight: 1.7,
          }}
        >
          {description}
        </p>
      </NeuCard>
    </div>
  );
}

function ProgressBar({ percentage, label, style }: ProgressBarProps) {
  return (
    <div className="w-full" style={style}>
      <div className="flex justify-between mb-2">
        <span
          style={{
            fontFamily: "var(--font-inter)",
            fontSize: 13,
            color: TEXT_SECONDARY,
          }}
        >
          {label}
        </span>
        <span
          style={{
            fontFamily: "var(--font-quicksand)",
            fontSize: 13,
            fontWeight: 700,
            color: TEXT_DARK,
          }}
        >
          {percentage}%
        </span>
      </div>
      <div
        style={{
          height: 12,
          borderRadius: 10,
          background: BG,
          boxShadow: pressedSm,
          overflow: "hidden",
          padding: 2,
        }}
      >
        <div
          style={{
            width: `${percentage}%`,
            height: "100%",
            borderRadius: 8,
            background: `linear-gradient(135deg, ${ACCENT}, #8b83ff)`,
            boxShadow: `2px 2px 4px ${SHADOW_DARK}`,
            transition: "width 0.8s ease",
          }}
        />
      </div>
    </div>
  );
}

function ToggleSwitch({ style }: { style?: React.CSSProperties }) {
  return (
    <div
      style={{
        width: 56,
        height: 28,
        borderRadius: 14,
        background: BG,
        boxShadow: pressedSm,
        display: "flex",
        alignItems: "center",
        padding: 3,
        ...style,
      }}
    >
      <div
        style={{
          width: 22,
          height: 22,
          borderRadius: "50%",
          background: ACCENT,
          boxShadow: `2px 2px 4px ${SHADOW_DARK}`,
          marginLeft: 24,
        }}
      />
    </div>
  );
}

/* ─── Data ─── */

const projects = [
  {
    title: "AI Content Studio",
    description: "An AI-powered content generation platform that helps creators produce high-quality articles, social media posts, and newsletters effortlessly.",
    tags: ["Next.js", "OpenAI", "Tailwind"],
  },
  {
    title: "SmartChat Widget",
    description: "Embeddable chatbot widget with RAG capabilities, letting businesses deploy intelligent customer support on any website in minutes.",
    tags: ["React", "LangChain", "Pinecone"],
  },
  {
    title: "DataFlow Pipeline",
    description: "Visual data pipeline builder that automates ETL workflows using natural language instructions and AI-assisted transformations.",
    tags: ["Python", "FastAPI", "GPT-4"],
  },
  {
    title: "VoiceAssist Pro",
    description: "Real-time voice assistant SDK for mobile apps with multilingual support, emotion detection, and contextual awareness.",
    tags: ["Swift", "Whisper", "TensorFlow"],
  },
];

const services = [
  {
    title: "AI Strategy Consulting",
    description: "Helping businesses identify high-impact AI opportunities, build roadmaps, and implement solutions that drive measurable results.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={ACCENT} strokeWidth="2">
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
      </svg>
    ),
  },
  {
    title: "Custom AI Development",
    description: "End-to-end design and engineering of bespoke AI products, from prototype to production-ready systems deployed at scale.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={ACCENT} strokeWidth="2">
        <path d="M16 18l6-6-6-6" />
        <path d="M8 6l-6 6 6 6" />
        <line x1="14" y1="4" x2="10" y2="20" />
      </svg>
    ),
  },
  {
    title: "Newsletter & Content",
    description: "Weekly insights on AI trends, practical tutorials, and deep dives into how to leverage the latest models for real-world applications.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={ACCENT} strokeWidth="2">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
  },
  {
    title: "Technical Workshops",
    description: "Hands-on training sessions for engineering teams covering LLMs, RAG architectures, prompt engineering, and AI-first product design.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={ACCENT} strokeWidth="2">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
];

/* ─── Main Page Component ─── */

export default function NeomorphismPage() {
  return (
    <div
      style={{
        background: `linear-gradient(145deg, #e2e7ee, #dde2e9, #e0e5ec)`,
        minHeight: "100vh",
        color: TEXT_DARK,
      }}
    >
      {/* ── Back Navigation ── */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-5"
        style={{ background: `${BG}ee` }}
      >
        <Link
          href="/"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            background: BG,
            borderRadius: 50,
            boxShadow: raisedSm,
            padding: "8px 18px",
            textDecoration: "none",
            color: TEXT_DARK,
            fontFamily: "var(--font-quicksand)",
            fontWeight: 600,
            fontSize: 14,
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Back
        </Link>
        <div className="flex items-center gap-4">
          <ToggleSwitch />
          <NeuCircle size={36} variant="raised" style={{ boxShadow: raisedSm }}>
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: ACCENT,
              }}
            />
          </NeuCircle>
        </div>
      </nav>

      {/* ══════════════════════════════════════════════════════════
          SECTION 1 — HERO
          ══════════════════════════════════════════════════════════ */}
      <section
        className="min-h-screen flex flex-col items-center justify-center px-6"
        style={{ paddingTop: 80 }}
      >
        {/* Profile Circle - Inset */}
        <div
          className="animate-scale-in"
          style={{ animationDelay: "100ms" }}
        >
          <NeuCircle size={160} variant="pressed" style={{ marginBottom: 40, boxShadow: pressedLg }}>
            <div
              style={{
                width: 130,
                height: 130,
                borderRadius: "50%",
                background: BG,
                boxShadow: raisedSm,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke={SHADOW_DARK} strokeWidth="1.5">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </div>
          </NeuCircle>
        </div>

        {/* Name - Embossed */}
        <h1
          className="animate-scale-in"
          style={{
            fontFamily: "var(--font-quicksand)",
            fontWeight: 700,
            fontSize: "clamp(48px, 8vw, 80px)",
            color: BG,
            textShadow: `2px 2px 4px ${SHADOW_DARK}, -2px -2px 4px ${SHADOW_LIGHT}, 0 0 0 ${TEXT_DARK}`,
            letterSpacing: -1,
            marginBottom: 12,
            WebkitTextStroke: `0.5px ${TEXT_DARK}`,
            animationDelay: "200ms",
          }}
        >
          Methkal
        </h1>

        {/* Subtitle */}
        <p
          className="animate-scale-in"
          style={{
            fontFamily: "var(--font-inter)",
            fontSize: "clamp(16px, 2.5vw, 22px)",
            color: TEXT_SECONDARY,
            marginBottom: 12,
            textAlign: "center",
            animationDelay: "300ms",
          }}
        >
          Software Engineer & AI Consultant
        </p>

        {/* Decorative Divider */}
        <div
          className="animate-scale-in"
          style={{
            width: 60,
            height: 4,
            borderRadius: 2,
            background: ACCENT,
            marginBottom: 36,
            boxShadow: `0 2px 8px ${ACCENT}44`,
            animationDelay: "350ms",
          }}
        />

        {/* CTA Buttons */}
        <div
          className="flex flex-wrap gap-5 justify-center animate-scale-in"
          style={{ animationDelay: "400ms" }}
        >
          <a
            href="#projects"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              background: BG,
              borderRadius: 50,
              boxShadow: raised,
              padding: "14px 32px",
              textDecoration: "none",
              color: TEXT_DARK,
              fontFamily: "var(--font-quicksand)",
              fontWeight: 700,
              fontSize: 16,
              border: "none",
              cursor: "pointer",
              transition: "box-shadow 0.25s ease",
            }}
          >
            View Projects
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
          <a
            href="#contact"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              background: ACCENT,
              borderRadius: 50,
              boxShadow: `6px 6px 12px ${SHADOW_DARK}, -4px -4px 10px ${SHADOW_LIGHT}`,
              padding: "14px 32px",
              textDecoration: "none",
              color: "#ffffff",
              fontFamily: "var(--font-quicksand)",
              fontWeight: 700,
              fontSize: 16,
              border: "none",
              cursor: "pointer",
            }}
          >
            Get in Touch
          </a>
        </div>

        {/* Scroll indicator */}
        <div
          className="animate-float mt-16"
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 8,
          }}
        >
          <NeuCircle size={44} variant="raised" style={{ boxShadow: raisedSm }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={TEXT_SECONDARY} strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7" />
            </svg>
          </NeuCircle>
          <span
            style={{
              fontFamily: "var(--font-inter)",
              fontSize: 11,
              color: TEXT_SECONDARY,
              letterSpacing: 2,
              textTransform: "uppercase",
            }}
          >
            Scroll
          </span>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 2 — ABOUT
          ══════════════════════════════════════════════════════════ */}
      <section className="px-6 py-24 max-w-5xl mx-auto" id="about">
        <div className="animate-fade-up">
          <NeuCard className="p-10 md:p-14">
            {/* Section Tag */}
            <NeuPill style={{ marginBottom: 24, fontSize: 12, color: ACCENT, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase" as const }}>
              About Me
            </NeuPill>

            <h2
              style={{
                fontFamily: "var(--font-quicksand)",
                fontWeight: 700,
                fontSize: "clamp(28px, 4vw, 38px)",
                color: TEXT_DARK,
                marginBottom: 20,
              }}
            >
              Building the future with AI
            </h2>

            <div className="grid md:grid-cols-2 gap-10">
              <div>
                <p
                  style={{
                    fontFamily: "var(--font-inter)",
                    fontSize: 15,
                    color: TEXT_SECONDARY,
                    lineHeight: 1.8,
                    marginBottom: 16,
                  }}
                >
                  I am a Software Engineer and AI Consultant passionate about leveraging artificial intelligence to solve real-world problems. I specialize in building AI-powered products that are not just technically impressive, but also practical, scalable, and designed to deliver genuine business value.
                </p>
                <p
                  style={{
                    fontFamily: "var(--font-inter)",
                    fontSize: 15,
                    color: TEXT_SECONDARY,
                    lineHeight: 1.8,
                    marginBottom: 24,
                  }}
                >
                  From running a weekly AI newsletter read by thousands, to providing hands-on consulting for startups and enterprises, my work sits at the intersection of engineering craft and AI innovation. I believe AI should augment human creativity, not replace it.
                </p>

                {/* Progress Bars - Skills */}
                <div className="flex flex-col gap-5">
                  <ProgressBar label="AI / Machine Learning" percentage={95} />
                  <ProgressBar label="Full-Stack Development" percentage={90} />
                  <ProgressBar label="Product Strategy" percentage={85} />
                </div>
              </div>

              <div>
                <p
                  style={{
                    fontFamily: "var(--font-inter)",
                    fontSize: 15,
                    color: TEXT_SECONDARY,
                    lineHeight: 1.8,
                    marginBottom: 32,
                  }}
                >
                  Whether it is architecting a RAG pipeline, fine-tuning language models, building full-stack AI products with Next.js, or advising leadership teams on an AI-first strategy, I bring both depth of technical expertise and a product-minded approach to every engagement.
                </p>

                {/* Stats Circles */}
                <div className="flex justify-around flex-wrap gap-6">
                  <StatCircle value="8+" label="Years of Experience" />
                  <StatCircle value="50+" label="Projects Completed" />
                  <StatCircle value="5K+" label="Newsletter Subscribers" />
                </div>
              </div>
            </div>

            {/* Decorative toggle row */}
            <div className="flex items-center gap-6 mt-10 pt-8" style={{ borderTop: "none" }}>
              <div
                style={{
                  flex: 1,
                  height: 2,
                  borderRadius: 1,
                  background: BG,
                  boxShadow: `inset 1px 1px 2px ${SHADOW_DARK}, inset -1px -1px 2px ${SHADOW_LIGHT}`,
                }}
              />
              <ToggleSwitch />
              <NeuCircle size={32} variant="pressed" style={{ boxShadow: pressedSm }}>
                <div style={{ width: 6, height: 6, borderRadius: "50%", background: ACCENT }} />
              </NeuCircle>
              <ToggleSwitch />
              <div
                style={{
                  flex: 1,
                  height: 2,
                  borderRadius: 1,
                  background: BG,
                  boxShadow: `inset 1px 1px 2px ${SHADOW_DARK}, inset -1px -1px 2px ${SHADOW_LIGHT}`,
                }}
              />
            </div>
          </NeuCard>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 3 — PROJECTS
          ══════════════════════════════════════════════════════════ */}
      <section className="px-6 py-24 max-w-6xl mx-auto" id="projects">
        <div className="text-center mb-14 animate-fade-up">
          <NeuPill style={{ marginBottom: 16, fontSize: 12, color: ACCENT, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase" as const }}>
            Portfolio
          </NeuPill>
          <h2
            style={{
              fontFamily: "var(--font-quicksand)",
              fontWeight: 700,
              fontSize: "clamp(28px, 4vw, 38px)",
              color: TEXT_DARK,
              marginBottom: 12,
            }}
          >
            Featured Projects
          </h2>
          <p
            style={{
              fontFamily: "var(--font-inter)",
              fontSize: 16,
              color: TEXT_SECONDARY,
              maxWidth: 520,
              margin: "0 auto",
              lineHeight: 1.7,
            }}
          >
            A selection of AI-powered products and tools I have designed, built, and shipped.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <ProjectCard
              key={project.title}
              title={project.title}
              description={project.description}
              tags={project.tags}
              delay={i * 100 + 100}
            />
          ))}
        </div>

        {/* View More Button */}
        <div className="flex justify-center mt-12 animate-fade-up" style={{ animationDelay: "600ms" }}>
          <a
            href="#"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              background: BG,
              borderRadius: 50,
              boxShadow: raised,
              padding: "14px 36px",
              textDecoration: "none",
              color: TEXT_DARK,
              fontFamily: "var(--font-quicksand)",
              fontWeight: 600,
              fontSize: 15,
              border: "none",
            }}
          >
            View All Projects
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 4 — SERVICES
          ══════════════════════════════════════════════════════════ */}
      <section className="px-6 py-24 max-w-5xl mx-auto" id="services">
        <div className="text-center mb-14 animate-fade-up">
          <NeuPill style={{ marginBottom: 16, fontSize: 12, color: ACCENT, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase" as const }}>
            Services
          </NeuPill>
          <h2
            style={{
              fontFamily: "var(--font-quicksand)",
              fontWeight: 700,
              fontSize: "clamp(28px, 4vw, 38px)",
              color: TEXT_DARK,
              marginBottom: 12,
            }}
          >
            How I Can Help
          </h2>
          <p
            style={{
              fontFamily: "var(--font-inter)",
              fontSize: 16,
              color: TEXT_SECONDARY,
              maxWidth: 480,
              margin: "0 auto",
              lineHeight: 1.7,
            }}
          >
            From strategy to execution, I partner with teams to bring AI-first products and workflows to life.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-8">
          {services.map((service, i) => (
            <ServiceCard
              key={service.title}
              icon={service.icon}
              title={service.title}
              description={service.description}
              delay={i * 120 + 100}
            />
          ))}
        </div>

        {/* Decorative divider with neumorphic elements */}
        <div className="flex items-center justify-center gap-5 mt-16 animate-fade-up" style={{ animationDelay: "600ms" }}>
          <NeuCircle size={12} variant="raised" style={{ boxShadow: `2px 2px 4px ${SHADOW_DARK}, -2px -2px 4px ${SHADOW_LIGHT}` }} />
          <div
            style={{
              width: 100,
              height: 3,
              borderRadius: 2,
              background: BG,
              boxShadow: pressedSm,
            }}
          />
          <NeuCircle size={20} variant="raised" style={{ boxShadow: raisedSm }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: ACCENT }} />
          </NeuCircle>
          <div
            style={{
              width: 100,
              height: 3,
              borderRadius: 2,
              background: BG,
              boxShadow: pressedSm,
            }}
          />
          <NeuCircle size={12} variant="raised" style={{ boxShadow: `2px 2px 4px ${SHADOW_DARK}, -2px -2px 4px ${SHADOW_LIGHT}` }} />
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 5 — NEWSLETTER
          ══════════════════════════════════════════════════════════ */}
      <section className="px-6 py-24 max-w-3xl mx-auto" id="newsletter">
        <div className="animate-fade-up">
          <NeuCard className="p-10 md:p-14 text-center">
            <NeuPill style={{ marginBottom: 24, fontSize: 12, color: ACCENT, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase" as const }}>
              Newsletter
            </NeuPill>

            <h2
              style={{
                fontFamily: "var(--font-quicksand)",
                fontWeight: 700,
                fontSize: "clamp(26px, 4vw, 36px)",
                color: TEXT_DARK,
                marginBottom: 12,
              }}
            >
              Stay Ahead in AI
            </h2>

            <p
              style={{
                fontFamily: "var(--font-inter)",
                fontSize: 15,
                color: TEXT_SECONDARY,
                lineHeight: 1.7,
                maxWidth: 440,
                margin: "0 auto 32px auto",
              }}
            >
              Weekly insights on AI trends, practical tutorials, tools, and strategies. Join thousands of engineers and founders who read every edition.
            </p>

            {/* Email Input - Pressed into surface */}
            <div className="max-w-md mx-auto mb-4">
              <NeuInput
                placeholder="Your email address"
                type="email"
                style={{
                  textAlign: "center",
                  fontSize: 16,
                  padding: "16px 24px",
                  borderRadius: 20,
                  boxShadow: pressed,
                }}
              />
            </div>

            {/* Subscribe Button - Raised */}
            <div className="mb-10">
              <button
                type="button"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  background: ACCENT,
                  borderRadius: 50,
                  boxShadow: `6px 6px 12px ${SHADOW_DARK}, -4px -4px 10px ${SHADOW_LIGHT}`,
                  padding: "14px 36px",
                  color: "#ffffff",
                  fontFamily: "var(--font-quicksand)",
                  fontWeight: 700,
                  fontSize: 16,
                  border: "none",
                  cursor: "pointer",
                  marginTop: 16,
                }}
              >
                Subscribe
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
            </div>

            {/* Newsletter Stats as Neumorphic Circles */}
            <div className="flex justify-center flex-wrap gap-8">
              <div className="flex flex-col items-center gap-2">
                <NeuCircle size={64} variant="raised" style={{ boxShadow: raisedSm }}>
                  <span
                    style={{
                      fontFamily: "var(--font-quicksand)",
                      fontWeight: 700,
                      fontSize: 18,
                      color: ACCENT,
                    }}
                  >
                    5K
                  </span>
                </NeuCircle>
                <span style={{ fontFamily: "var(--font-inter)", fontSize: 11, color: TEXT_SECONDARY }}>
                  Subscribers
                </span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <NeuCircle size={64} variant="raised" style={{ boxShadow: raisedSm }}>
                  <span
                    style={{
                      fontFamily: "var(--font-quicksand)",
                      fontWeight: 700,
                      fontSize: 18,
                      color: ACCENT,
                    }}
                  >
                    120
                  </span>
                </NeuCircle>
                <span style={{ fontFamily: "var(--font-inter)", fontSize: 11, color: TEXT_SECONDARY }}>
                  Editions
                </span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <NeuCircle size={64} variant="raised" style={{ boxShadow: raisedSm }}>
                  <span
                    style={{
                      fontFamily: "var(--font-quicksand)",
                      fontWeight: 700,
                      fontSize: 18,
                      color: ACCENT,
                    }}
                  >
                    58%
                  </span>
                </NeuCircle>
                <span style={{ fontFamily: "var(--font-inter)", fontSize: 11, color: TEXT_SECONDARY }}>
                  Open Rate
                </span>
              </div>
            </div>

            {/* Decorative toggles */}
            <div className="flex items-center justify-center gap-4 mt-10">
              <div
                style={{
                  width: 60,
                  height: 3,
                  borderRadius: 2,
                  background: BG,
                  boxShadow: pressedSm,
                }}
              />
              <NeuCircle size={10} variant="raised" style={{ boxShadow: `2px 2px 3px ${SHADOW_DARK}, -2px -2px 3px ${SHADOW_LIGHT}` }} />
              <NeuCircle size={10} variant="raised" style={{ boxShadow: `2px 2px 3px ${SHADOW_DARK}, -2px -2px 3px ${SHADOW_LIGHT}` }} />
              <NeuCircle size={10} variant="raised" style={{ boxShadow: `2px 2px 3px ${SHADOW_DARK}, -2px -2px 3px ${SHADOW_LIGHT}` }} />
              <div
                style={{
                  width: 60,
                  height: 3,
                  borderRadius: 2,
                  background: BG,
                  boxShadow: pressedSm,
                }}
              />
            </div>
          </NeuCard>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 6 — CONTACT
          ══════════════════════════════════════════════════════════ */}
      <section className="px-6 py-24 max-w-5xl mx-auto" id="contact">
        <div className="text-center mb-14 animate-fade-up">
          <NeuPill style={{ marginBottom: 16, fontSize: 12, color: ACCENT, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase" as const }}>
            Contact
          </NeuPill>
          <h2
            style={{
              fontFamily: "var(--font-quicksand)",
              fontWeight: 700,
              fontSize: "clamp(28px, 4vw, 38px)",
              color: TEXT_DARK,
              marginBottom: 12,
            }}
          >
            Let&apos;s Work Together
          </h2>
          <p
            style={{
              fontFamily: "var(--font-inter)",
              fontSize: 16,
              color: TEXT_SECONDARY,
              maxWidth: 480,
              margin: "0 auto",
              lineHeight: 1.7,
            }}
          >
            Have a project in mind or want to explore how AI can transform your business? I would love to hear from you.
          </p>
        </div>

        {/* Contact Links - Pill Buttons Row */}
        <div className="flex flex-wrap justify-center gap-4 mb-14 animate-fade-up" style={{ animationDelay: "100ms" }}>
          {[
            {
              label: "Email",
              icon: (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              ),
            },
            {
              label: "LinkedIn",
              icon: (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              ),
            },
            {
              label: "GitHub",
              icon: (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                </svg>
              ),
            },
            {
              label: "Twitter / X",
              icon: (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="4" y1="4" x2="20" y2="20" />
                  <line x1="20" y1="4" x2="4" y2="20" />
                </svg>
              ),
            },
          ].map((link) => (
            <a
              key={link.label}
              href="#"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: BG,
                borderRadius: 50,
                boxShadow: raised,
                padding: "12px 24px",
                textDecoration: "none",
                color: TEXT_DARK,
                fontFamily: "var(--font-inter)",
                fontWeight: 500,
                fontSize: 14,
                border: "none",
              }}
            >
              {link.icon}
              {link.label}
            </a>
          ))}
        </div>

        {/* Contact Form */}
        <div className="animate-fade-up" style={{ animationDelay: "200ms" }}>
          <NeuCard className="p-8 md:p-12 max-w-2xl mx-auto">
            <div className="grid sm:grid-cols-2 gap-5 mb-5">
              <NeuInput placeholder="Your name" />
              <NeuInput placeholder="Your email" type="email" />
            </div>
            <div className="mb-5">
              <textarea
                placeholder="Your message..."
                rows={5}
                className="outline-none w-full resize-none"
                style={{
                  background: BG,
                  borderRadius: 16,
                  boxShadow: pressed,
                  border: "none",
                  padding: "14px 20px",
                  fontSize: 15,
                  color: TEXT_DARK,
                  fontFamily: "var(--font-inter)",
                }}
              />
            </div>

            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-3">
                <ToggleSwitch />
                <span
                  style={{
                    fontFamily: "var(--font-inter)",
                    fontSize: 13,
                    color: TEXT_SECONDARY,
                  }}
                >
                  Subscribe to newsletter
                </span>
              </div>
              <button
                type="button"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  background: ACCENT,
                  borderRadius: 50,
                  boxShadow: `6px 6px 12px ${SHADOW_DARK}, -4px -4px 10px ${SHADOW_LIGHT}`,
                  padding: "14px 32px",
                  color: "#ffffff",
                  fontFamily: "var(--font-quicksand)",
                  fontWeight: 700,
                  fontSize: 15,
                  border: "none",
                  cursor: "pointer",
                }}
              >
                Send Message
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="22" y1="2" x2="11" y2="13" />
                  <polygon points="22 2 15 22 11 13 2 9 22 2" />
                </svg>
              </button>
            </div>
          </NeuCard>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          FOOTER
          ══════════════════════════════════════════════════════════ */}
      <footer className="px-6 py-16 max-w-5xl mx-auto">
        {/* Soft Divider */}
        <div
          style={{
            height: 2,
            borderRadius: 1,
            background: BG,
            boxShadow: `inset 1px 1px 2px ${SHADOW_DARK}, inset -1px -1px 2px ${SHADOW_LIGHT}`,
            marginBottom: 40,
          }}
        />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <NeuCircle size={40} variant="raised" style={{ boxShadow: raisedSm }}>
              <span
                style={{
                  fontFamily: "var(--font-quicksand)",
                  fontWeight: 700,
                  fontSize: 18,
                  color: ACCENT,
                }}
              >
                M
              </span>
            </NeuCircle>
            <span
              style={{
                fontFamily: "var(--font-quicksand)",
                fontWeight: 700,
                fontSize: 18,
                color: TEXT_DARK,
              }}
            >
              Methkal
            </span>
          </div>

          {/* Footer Nav */}
          <div className="flex items-center gap-2">
            {["About", "Projects", "Services", "Newsletter", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                style={{
                  background: BG,
                  borderRadius: 30,
                  boxShadow: raisedSm,
                  padding: "6px 14px",
                  textDecoration: "none",
                  color: TEXT_SECONDARY,
                  fontFamily: "var(--font-inter)",
                  fontSize: 12,
                  fontWeight: 500,
                }}
              >
                {item}
              </a>
            ))}
          </div>

          {/* Copyright */}
          <p
            style={{
              fontFamily: "var(--font-inter)",
              fontSize: 12,
              color: TEXT_SECONDARY,
            }}
          >
            &copy; 2025 Methkal. All rights reserved.
          </p>
        </div>

        {/* Decorative footer elements */}
        <div className="flex items-center justify-center gap-3 mt-10">
          <NeuCircle size={8} variant="raised" style={{ boxShadow: `1px 1px 3px ${SHADOW_DARK}, -1px -1px 3px ${SHADOW_LIGHT}` }} />
          <NeuCircle size={8} variant="raised" style={{ boxShadow: `1px 1px 3px ${SHADOW_DARK}, -1px -1px 3px ${SHADOW_LIGHT}` }} />
          <NeuCircle size={12} variant="raised" style={{ boxShadow: `2px 2px 4px ${SHADOW_DARK}, -2px -2px 4px ${SHADOW_LIGHT}` }}>
            <div style={{ width: 4, height: 4, borderRadius: "50%", background: ACCENT }} />
          </NeuCircle>
          <NeuCircle size={8} variant="raised" style={{ boxShadow: `1px 1px 3px ${SHADOW_DARK}, -1px -1px 3px ${SHADOW_LIGHT}` }} />
          <NeuCircle size={8} variant="raised" style={{ boxShadow: `1px 1px 3px ${SHADOW_DARK}, -1px -1px 3px ${SHADOW_LIGHT}` }} />
        </div>
      </footer>
    </div>
  );
}
