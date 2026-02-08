import Link from "next/link";

/* ─────────────────────────────────────────────
   Palette — Colorful Paper
   ───────────────────────────────────────────── */
const P = {
  cream: "#f0ebe3",
  red: "#e63946",
  blue: "#457b9d",
  teal: "#2a9d8f",
  orange: "#f4a261",
  dark: "#264653",
  white: "#ffffff",
};

/* Paper texture — very subtle fiber lines */
const paperTexture =
  "repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,0,0,0.015) 3px, rgba(0,0,0,0.015) 4px), " +
  "repeating-linear-gradient(90deg, transparent, transparent 5px, rgba(0,0,0,0.01) 5px, rgba(0,0,0,0.01) 6px)";

const layeredShadow =
  "2px 2px 0px rgba(0,0,0,0.05), 4px 4px 0px rgba(0,0,0,0.04), 6px 6px 12px rgba(0,0,0,0.10)";

const deepShadow =
  "3px 3px 0px rgba(0,0,0,0.06), 6px 6px 0px rgba(0,0,0,0.05), 10px 10px 20px rgba(0,0,0,0.12)";

/* ─────────────────────────────────────────────
   Helper Components
   ───────────────────────────────────────────── */

/* PaperCard ─ card with paper texture and folded corner */
function PaperCard({
  children,
  color = P.cream,
  foldColor,
  foldSize = 28,
  className = "",
  style,
}: {
  children: React.ReactNode;
  color?: string;
  foldColor?: string;
  foldSize?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  const fold = foldColor || darken(color, 20);
  return (
    <div
      className={`relative ${className}`}
      style={{
        backgroundColor: color,
        backgroundImage: paperTexture,
        boxShadow: layeredShadow,
        ...style,
      }}
    >
      {/* Folded corner triangle */}
      <div
        className="absolute top-0 right-0 w-0 h-0"
        style={{
          borderStyle: "solid",
          borderWidth: `0 ${foldSize}px ${foldSize}px 0`,
          borderColor: `transparent ${P.cream} transparent transparent`,
        }}
      />
      <div
        className="absolute top-0 right-0 w-0 h-0"
        style={{
          borderStyle: "solid",
          borderWidth: `${foldSize}px 0 0 ${foldSize}px`,
          borderColor: `${fold} transparent transparent transparent`,
          filter: "brightness(0.85)",
        }}
      />
      {children}
    </div>
  );
}

/* OrigamiCrane ─ geometric angular bird shape */
function OrigamiCrane({
  color = P.dark,
  size = 48,
  className = "",
  style,
}: {
  color?: string;
  size?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      style={style}
    >
      {/* Body */}
      <polygon
        points="8,40 32,16 56,40 32,36"
        fill={color}
        opacity="0.9"
      />
      {/* Left wing */}
      <polygon
        points="8,40 24,28 32,36"
        fill={color}
        opacity="0.7"
      />
      {/* Right wing */}
      <polygon
        points="56,40 40,28 32,36"
        fill={color}
        opacity="0.75"
      />
      {/* Head / neck */}
      <polygon
        points="32,16 26,8 30,18"
        fill={color}
        opacity="0.85"
      />
      {/* Tail */}
      <polygon
        points="32,36 28,52 36,52"
        fill={color}
        opacity="0.65"
      />
      {/* Wing fold lines */}
      <line x1="32" y1="16" x2="20" y2="38" stroke={color} strokeWidth="0.5" opacity="0.4" />
      <line x1="32" y1="16" x2="44" y2="38" stroke={color} strokeWidth="0.5" opacity="0.4" />
      <line x1="32" y1="36" x2="32" y2="52" stroke={color} strokeWidth="0.3" opacity="0.3" />
    </svg>
  );
}

/* OrigamiBoat ─ simple paper boat */
function OrigamiBoat({
  color = P.blue,
  size = 64,
  className = "",
  style,
}: {
  color?: string;
  size?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      width={size}
      height={size * 0.625}
      viewBox="0 0 80 50"
      fill="none"
      className={className}
      style={style}
    >
      {/* Hull */}
      <polygon points="8,36 72,36 60,48 20,48" fill={color} opacity="0.85" />
      {/* Sail left */}
      <polygon points="38,6 38,34 16,34" fill={color} opacity="0.65" />
      {/* Sail right */}
      <polygon points="42,10 42,34 62,34" fill={color} opacity="0.50" />
      {/* Mast */}
      <line x1="40" y1="4" x2="40" y2="36" stroke={color} strokeWidth="1.5" opacity="0.8" />
      {/* Fold crease on hull */}
      <line x1="20" y1="42" x2="60" y2="42" stroke="rgba(0,0,0,0.1)" strokeWidth="0.5" />
      {/* Water line */}
      <path d="M0,46 Q10,42 20,46 Q30,50 40,46 Q50,42 60,46 Q70,50 80,46" stroke={color} strokeWidth="1" opacity="0.3" fill="none" />
    </svg>
  );
}

/* TornEdge ─ SVG wavy/rough edge for torn paper effect */
function TornEdge({
  color = P.cream,
  position = "bottom",
  className = "",
  style,
}: {
  color?: string;
  position?: "top" | "bottom";
  className?: string;
  style?: React.CSSProperties;
}) {
  const path =
    position === "bottom"
      ? "M0,0 L0,12 Q10,8 20,14 Q28,18 36,10 Q42,6 50,16 Q58,22 66,12 Q72,8 80,18 Q88,24 96,14 Q104,6 112,16 Q120,20 128,12 Q136,4 144,14 Q152,20 160,10 Q168,4 176,16 Q184,22 192,14 Q200,8 208,18 Q216,24 224,12 Q232,6 240,16 Q248,20 256,10 L256,0 Z"
      : "M0,24 L0,12 Q10,16 20,10 Q28,6 36,14 Q42,18 50,8 Q58,2 66,12 Q72,16 80,6 Q88,0 96,10 Q104,18 112,8 Q120,4 128,12 Q136,20 144,10 Q152,4 160,14 Q168,20 176,8 Q184,2 192,10 Q200,16 208,6 Q216,0 224,12 Q232,18 240,8 Q248,4 256,14 L256,24 Z";
  return (
    <svg
      viewBox="0 0 256 24"
      preserveAspectRatio="none"
      className={`w-full ${className}`}
      style={{ display: "block", height: "24px", ...style }}
    >
      <path d={path} fill={color} />
    </svg>
  );
}

/* FoldCrease ─ thin diagonal line simulating a paper fold */
function FoldCrease({
  angle = 45,
  className = "",
  style,
}: {
  angle?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={`w-full ${className}`}
      style={{
        height: "1px",
        background: `linear-gradient(${angle}deg, transparent 0%, rgba(0,0,0,0.08) 30%, rgba(0,0,0,0.14) 50%, rgba(0,0,0,0.08) 70%, transparent 100%)`,
        ...style,
      }}
    />
  );
}

/* Placeholder ─ paper-textured placeholder */
function Placeholder({
  color = P.orange,
  width = 120,
  height = 120,
  label = "",
  className = "",
  style,
}: {
  color?: string;
  width?: number;
  height?: number;
  label?: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={`flex items-center justify-center ${className}`}
      style={{
        width,
        height,
        backgroundColor: color,
        backgroundImage: paperTexture,
        boxShadow: layeredShadow,
        ...style,
      }}
    >
      {label && (
        <span
          className="text-xs tracking-wider uppercase opacity-60"
          style={{ color: P.cream, fontFamily: "var(--font-mulish)" }}
        >
          {label}
        </span>
      )}
    </div>
  );
}

/* PaperAirplane ─ simple triangle decoration */
function PaperAirplane({
  color = P.blue,
  size = 40,
  className = "",
  style,
}: {
  color?: string;
  size?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      style={style}
    >
      <polygon points="4,24 44,8 36,24" fill={color} opacity="0.8" />
      <polygon points="4,24 44,40 36,24" fill={color} opacity="0.6" />
      <line x1="4" y1="24" x2="36" y2="24" stroke="rgba(0,0,0,0.1)" strokeWidth="0.5" />
      <line x1="36" y1="24" x2="44" y2="8" stroke="rgba(0,0,0,0.08)" strokeWidth="0.5" />
    </svg>
  );
}

/* Utility: darken a hex color */
function darken(hex: string, amount: number): string {
  const num = parseInt(hex.replace("#", ""), 16);
  const r = Math.max(0, (num >> 16) - amount);
  const g = Math.max(0, ((num >> 8) & 0x00ff) - amount);
  const b = Math.max(0, (num & 0x0000ff) - amount);
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, "0")}`;
}

/* ─────────────────────────────────────────────
   Data
   ───────────────────────────────────────────── */
const projects = [
  {
    name: "AI Newsletter Platform",
    description:
      "Curated weekly AI newsletter reaching thousands of subscribers. Deep dives into the latest developments in artificial intelligence, machine learning, and their practical applications.",
    tags: ["AI/ML", "Content", "Newsletter"],
    color: P.red,
  },
  {
    name: "Smart Automation Suite",
    description:
      "End-to-end AI automation toolkit helping businesses streamline workflows with intelligent agents, document processing, and predictive analytics.",
    tags: ["Python", "LLMs", "Automation"],
    color: P.blue,
  },
  {
    name: "Conversational AI Builder",
    description:
      "A platform for building, training, and deploying custom conversational AI assistants tailored to specific business domains and use cases.",
    tags: ["NLP", "React", "APIs"],
    color: P.teal,
  },
  {
    name: "AI Strategy Consulting",
    description:
      "Helping companies develop and execute AI strategies, from ideation to deployment. Focused on practical, ROI-driven implementations.",
    tags: ["Strategy", "AI", "Consulting"],
    color: P.orange,
  },
];

const services = [
  {
    title: "AI Consulting",
    desc: "Strategic guidance on integrating AI into your business. From use-case identification to architecture design and implementation roadmaps.",
    color: P.teal,
  },
  {
    title: "Custom AI Development",
    desc: "Building bespoke AI-powered applications, from intelligent chatbots to complex data pipelines and ML-driven features.",
    color: P.blue,
  },
  {
    title: "AI Workshops & Training",
    desc: "Hands-on workshops for teams looking to understand and apply AI. Tailored sessions from introductory to advanced topics.",
    color: P.orange,
  },
  {
    title: "Newsletter & Content",
    desc: "Weekly curated insights on AI trends, tools, and strategies. Join thousands of readers staying ahead of the AI curve.",
    color: P.red,
  },
];

const socials = [
  { name: "Twitter / X", handle: "@methkal", color: P.blue },
  { name: "LinkedIn", handle: "methkal", color: P.teal },
  { name: "GitHub", handle: "methkal", color: P.dark },
  { name: "Newsletter", handle: "Subscribe", color: P.orange },
];

/* ─────────────────────────────────────────────
   Page
   ───────────────────────────────────────────── */
export default function OrigamiPage() {
  return (
    <main
      style={{
        backgroundColor: P.cream,
        backgroundImage: paperTexture,
        color: P.dark,
        minHeight: "100vh",
        fontFamily: "var(--font-mulish)",
      }}
    >
      {/* ============ HERO ============ */}
      <section
        className="relative overflow-hidden flex flex-col items-center justify-center"
        style={{
          minHeight: "100vh",
          backgroundColor: P.cream,
          backgroundImage: paperTexture,
        }}
      >
        {/* Back link */}
        <Link
          href="/"
          className="absolute top-6 left-6 z-20 px-4 py-2 text-sm tracking-wide"
          style={{
            fontFamily: "var(--font-mulish)",
            color: P.dark,
            backgroundColor: P.white,
            backgroundImage: paperTexture,
            boxShadow: "2px 2px 6px rgba(0,0,0,0.08)",
            borderRadius: "2px",
          }}
        >
          &larr; Back
        </Link>

        {/* Floating origami cranes */}
        <OrigamiCrane
          color={P.red}
          size={56}
          className="absolute animate-float"
          style={{ top: "8%", left: "12%", animationDelay: "0s", opacity: 0.7 }}
        />
        <OrigamiCrane
          color={P.teal}
          size={42}
          className="absolute animate-float"
          style={{ top: "15%", right: "10%", animationDelay: "1.5s", opacity: 0.6 }}
        />
        <OrigamiCrane
          color={P.blue}
          size={36}
          className="absolute animate-float"
          style={{ top: "60%", left: "8%", animationDelay: "3s", opacity: 0.5 }}
        />
        <OrigamiCrane
          color={P.orange}
          size={50}
          className="absolute animate-float"
          style={{ bottom: "20%", right: "15%", animationDelay: "2s", opacity: 0.6 }}
        />
        <OrigamiCrane
          color={P.dark}
          size={30}
          className="absolute animate-float"
          style={{ top: "35%", right: "30%", animationDelay: "4s", opacity: 0.35 }}
        />

        {/* Geometric paper fold decorations */}
        <div
          className="absolute"
          style={{
            top: "5%",
            right: "5%",
            width: 120,
            height: 120,
            backgroundColor: P.orange,
            opacity: 0.12,
            clipPath: "polygon(50% 0%, 100% 100%, 0% 100%)",
          }}
        />
        <div
          className="absolute"
          style={{
            bottom: "15%",
            left: "5%",
            width: 80,
            height: 80,
            backgroundColor: P.teal,
            opacity: 0.1,
            clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)",
          }}
        />
        <div
          className="absolute"
          style={{
            top: "45%",
            left: "50%",
            width: 60,
            height: 60,
            backgroundColor: P.red,
            opacity: 0.08,
            clipPath: "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)",
          }}
        />

        {/* Main heading */}
        <div className="relative z-10 text-center px-4 animate-fold" style={{ perspective: "800px" }}>
          <h1
            className="text-7xl md:text-9xl tracking-tight mb-4"
            style={{
              fontFamily: "var(--font-gochi-hand)",
              color: P.dark,
              textShadow: "3px 3px 0px rgba(0,0,0,0.08)",
            }}
          >
            Methkal
          </h1>

          {/* Subtitle on colored paper strip */}
          <div
            className="inline-block px-8 py-3 mb-8"
            style={{
              backgroundColor: P.teal,
              backgroundImage: paperTexture,
              color: P.cream,
              boxShadow: "3px 3px 8px rgba(0,0,0,0.12)",
              transform: "rotate(-1deg)",
            }}
          >
            <p
              className="text-lg md:text-xl tracking-wide"
              style={{ fontFamily: "var(--font-mulish)" }}
            >
              Software Engineer &amp; AI Consultant
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 justify-center mt-6">
            <a
              href="#projects"
              className="px-8 py-3 text-base font-medium tracking-wide transition-transform hover:scale-105"
              style={{
                fontFamily: "var(--font-gochi-hand)",
                fontSize: "1.15rem",
                backgroundColor: P.red,
                backgroundImage: paperTexture,
                color: P.cream,
                boxShadow: deepShadow,
                transform: "rotate(1deg)",
              }}
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="px-8 py-3 text-base font-medium tracking-wide transition-transform hover:scale-105"
              style={{
                fontFamily: "var(--font-gochi-hand)",
                fontSize: "1.15rem",
                backgroundColor: P.blue,
                backgroundImage: paperTexture,
                color: P.cream,
                boxShadow: deepShadow,
                transform: "rotate(-1deg)",
              }}
            >
              Get in Touch
            </a>
          </div>
        </div>

        {/* Torn paper edge at bottom */}
        <div className="absolute bottom-0 left-0 w-full">
          <TornEdge color={P.cream} position="bottom" />
        </div>
      </section>

      {/* ============ ABOUT ============ */}
      <section
        id="about"
        className="relative py-24 px-4"
        style={{
          backgroundColor: "#ede6db",
          backgroundImage: paperTexture,
        }}
      >
        <div className="max-w-5xl mx-auto">
          <h2
            className="text-4xl md:text-5xl text-center mb-16 animate-fade-up"
            style={{
              fontFamily: "var(--font-gochi-hand)",
              color: P.dark,
            }}
          >
            About Me
          </h2>

          <div className="flex flex-col lg:flex-row gap-8 items-start">
            {/* Profile placeholder on red paper card */}
            <div className="flex-shrink-0 animate-fold" style={{ animationDelay: "0.2s" }}>
              <PaperCard
                color={P.red}
                foldSize={22}
                className="p-3"
                style={{ transform: "rotate(-2deg)" }}
              >
                <Placeholder
                  color={P.red}
                  width={180}
                  height={200}
                  label="Photo"
                  style={{
                    border: `3px solid ${P.cream}`,
                  }}
                />
              </PaperCard>
            </div>

            {/* Main bio card */}
            <PaperCard
              color={P.orange}
              foldSize={32}
              className="p-8 flex-1 animate-fold"
              style={{ animationDelay: "0.4s", transform: "rotate(0.5deg)" }}
            >
              <h3
                className="text-2xl mb-4"
                style={{ fontFamily: "var(--font-gochi-hand)", color: P.dark }}
              >
                Hello, I&apos;m Methkal
              </h3>
              <p
                className="text-base leading-relaxed mb-4"
                style={{ fontFamily: "var(--font-mulish)", color: P.dark }}
              >
                I&apos;m a Software Engineer and AI Consultant passionate about artificial intelligence,
                building AI-powered products, and helping businesses leverage the transformative potential
                of AI. I believe in making complex technology accessible and practical.
              </p>
              <p
                className="text-base leading-relaxed mb-6"
                style={{ fontFamily: "var(--font-mulish)", color: P.dark }}
              >
                I run a newsletter, provide consultancy services, and build AI projects that push the
                boundaries of what&apos;s possible. My work spans from strategic AI planning to hands-on
                development of intelligent systems.
              </p>

              <FoldCrease angle={2} style={{ marginBottom: "1rem" }} />

              {/* Stats on small paper strips */}
              <div className="flex flex-wrap gap-3 mt-4">
                {[
                  { label: "AI Projects", value: "20+", color: P.teal },
                  { label: "Subscribers", value: "5K+", color: P.red },
                  { label: "Clients", value: "30+", color: P.blue },
                  { label: "Years Exp", value: "8+", color: P.dark },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="px-4 py-2 text-center"
                    style={{
                      backgroundColor: stat.color,
                      backgroundImage: paperTexture,
                      color: P.cream,
                      boxShadow: "2px 2px 6px rgba(0,0,0,0.1)",
                      transform: `rotate(${Math.random() * 4 - 2}deg)`,
                    }}
                  >
                    <div
                      className="text-xl font-bold"
                      style={{ fontFamily: "var(--font-gochi-hand)" }}
                    >
                      {stat.value}
                    </div>
                    <div className="text-xs uppercase tracking-wider opacity-80" style={{ fontFamily: "var(--font-mulish)" }}>
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </PaperCard>
          </div>

          {/* Origami boat decoration */}
          <div className="flex justify-end mt-8 pr-12">
            <OrigamiBoat
              color={P.blue}
              size={80}
              className="animate-float"
              style={{ animationDelay: "1s", opacity: 0.55 }}
            />
          </div>
        </div>
      </section>

      {/* Torn edge transition */}
      <TornEdge color="#ede6db" position="bottom" />

      {/* ============ PROJECTS ============ */}
      <section
        id="projects"
        className="relative py-24 px-4"
        style={{
          backgroundColor: P.cream,
          backgroundImage: paperTexture,
        }}
      >
        <div className="max-w-6xl mx-auto">
          <h2
            className="text-4xl md:text-5xl text-center mb-6 animate-fade-up"
            style={{
              fontFamily: "var(--font-gochi-hand)",
              color: P.dark,
            }}
          >
            Projects
          </h2>
          <p
            className="text-center mb-16 text-base opacity-70"
            style={{ fontFamily: "var(--font-mulish)", color: P.dark }}
          >
            Each project, carefully folded into existence
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {projects.map((project, i) => (
              <div
                key={project.name}
                className="animate-fold"
                style={{ animationDelay: `${i * 0.15}s` }}
              >
                <PaperCard
                  color={project.color}
                  foldSize={26}
                  className="p-7"
                  style={{
                    transform: `rotate(${i % 2 === 0 ? -1 : 1}deg)`,
                    minHeight: 200,
                  }}
                >
                  <h3
                    className="text-2xl mb-3"
                    style={{
                      fontFamily: "var(--font-gochi-hand)",
                      color: P.cream,
                      textShadow: "1px 1px 2px rgba(0,0,0,0.15)",
                    }}
                  >
                    {project.name}
                  </h3>
                  <p
                    className="text-sm leading-relaxed mb-5 opacity-90"
                    style={{ fontFamily: "var(--font-mulish)", color: P.cream }}
                  >
                    {project.description}
                  </p>

                  <FoldCrease angle={0} style={{ marginBottom: "0.75rem", opacity: 0.3 }} />

                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 text-xs uppercase tracking-wider"
                        style={{
                          backgroundColor: "rgba(255,255,255,0.2)",
                          backgroundImage: paperTexture,
                          color: P.cream,
                          fontFamily: "var(--font-mulish)",
                          boxShadow: "1px 1px 3px rgba(0,0,0,0.08)",
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </PaperCard>
              </div>
            ))}
          </div>

          {/* Origami crane between cards */}
          <div className="flex justify-center mt-12">
            <OrigamiCrane
              color={P.teal}
              size={64}
              className="animate-float"
              style={{ animationDelay: "0.5s", opacity: 0.5 }}
            />
          </div>
        </div>
      </section>

      {/* ============ SERVICES ============ */}
      <section
        id="services"
        className="relative py-24 px-4"
        style={{
          backgroundColor: "#e8e2d8",
          backgroundImage: paperTexture,
        }}
      >
        <TornEdge color={P.cream} position="top" style={{ position: "absolute", top: 0, left: 0 }} />

        <div className="max-w-4xl mx-auto pt-8">
          <h2
            className="text-4xl md:text-5xl text-center mb-6 animate-fade-up"
            style={{
              fontFamily: "var(--font-gochi-hand)",
              color: P.dark,
            }}
          >
            Services
          </h2>
          <p
            className="text-center mb-16 text-base opacity-70"
            style={{ fontFamily: "var(--font-mulish)", color: P.dark }}
          >
            Layers of expertise, stacked with care
          </p>

          <div className="flex flex-col gap-6 relative">
            {services.map((service, i) => (
              <div
                key={service.title}
                className="animate-fold"
                style={{ animationDelay: `${i * 0.15}s` }}
              >
                <div
                  className="relative p-6 md:p-8"
                  style={{
                    backgroundColor: service.color,
                    backgroundImage: paperTexture,
                    boxShadow: `${2 + i * 2}px ${2 + i * 2}px ${8 + i * 4}px rgba(0,0,0,${0.08 + i * 0.02})`,
                    transform: `rotate(${i % 2 === 0 ? -0.5 : 0.5}deg)`,
                    marginLeft: `${i * 8}px`,
                    zIndex: i,
                  }}
                >
                  {/* Folded corner */}
                  <div
                    className="absolute top-0 right-0 w-0 h-0"
                    style={{
                      borderStyle: "solid",
                      borderWidth: "0 22px 22px 0",
                      borderColor: `transparent #e8e2d8 transparent transparent`,
                    }}
                  />

                  <h3
                    className="text-xl md:text-2xl mb-2"
                    style={{
                      fontFamily: "var(--font-gochi-hand)",
                      color: P.cream,
                      textShadow: "1px 1px 2px rgba(0,0,0,0.12)",
                    }}
                  >
                    {service.title}
                  </h3>
                  <p
                    className="text-sm leading-relaxed opacity-90"
                    style={{ fontFamily: "var(--font-mulish)", color: P.cream }}
                  >
                    {service.desc}
                  </p>

                  {i < services.length - 1 && (
                    <FoldCrease
                      angle={180}
                      className="mt-4"
                      style={{ opacity: 0.2 }}
                    />
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Paper airplane decoration */}
          <div className="flex justify-end mt-10 pr-8">
            <PaperAirplane
              color={P.red}
              size={52}
              className="animate-float"
              style={{
                animationDelay: "1.5s",
                opacity: 0.6,
                transform: "rotate(-15deg)",
              }}
            />
          </div>
        </div>
      </section>

      {/* ============ NEWSLETTER ============ */}
      <section
        id="newsletter"
        className="relative py-24 px-4"
        style={{
          backgroundColor: P.cream,
          backgroundImage: paperTexture,
        }}
      >
        <div className="max-w-2xl mx-auto">
          {/* Envelope shape */}
          <div
            className="relative p-10 md:p-14 animate-fold"
            style={{
              backgroundColor: P.white,
              backgroundImage: paperTexture,
              boxShadow: deepShadow,
              clipPath:
                "polygon(0% 8%, 50% 0%, 100% 8%, 100% 100%, 0% 100%)",
            }}
          >
            {/* Envelope flap detail */}
            <div
              className="absolute top-0 left-0 w-full"
              style={{
                height: "80px",
                background: `linear-gradient(180deg, ${P.blue}22 0%, transparent 100%)`,
                clipPath: "polygon(0% 0%, 50% 60%, 100% 0%)",
              }}
            />

            {/* Diagonal fold lines on envelope */}
            <div
              className="absolute top-0 left-0 w-full h-full pointer-events-none"
              style={{ overflow: "hidden" }}
            >
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: "1px",
                  background: "linear-gradient(90deg, transparent, rgba(0,0,0,0.06), transparent)",
                  transform: "rotate(22deg)",
                  transformOrigin: "top left",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  right: 0,
                  width: "100%",
                  height: "1px",
                  background: "linear-gradient(90deg, transparent, rgba(0,0,0,0.06), transparent)",
                  transform: "rotate(-22deg)",
                  transformOrigin: "top right",
                }}
              />
            </div>

            <div className="text-center relative z-10 pt-6">
              <h2
                className="text-4xl md:text-5xl mb-4"
                style={{
                  fontFamily: "var(--font-gochi-hand)",
                  color: P.dark,
                }}
              >
                Subscribe
              </h2>
              <p
                className="text-base mb-8 opacity-70"
                style={{ fontFamily: "var(--font-mulish)", color: P.dark }}
              >
                Get weekly AI insights delivered like a hand-folded letter
              </p>

              {/* Email input on white paper strip */}
              <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
                <div
                  className="w-full sm:w-auto flex-1"
                  style={{
                    backgroundColor: P.cream,
                    backgroundImage: paperTexture,
                    boxShadow: "inset 1px 1px 4px rgba(0,0,0,0.06), 2px 2px 6px rgba(0,0,0,0.06)",
                    padding: "12px 16px",
                    maxWidth: 320,
                  }}
                >
                  <span
                    className="text-sm opacity-50"
                    style={{ fontFamily: "var(--font-mulish)", color: P.dark }}
                  >
                    your.email@example.com
                  </span>
                </div>

                {/* Subscribe button */}
                <div
                  className="px-8 py-3 text-center cursor-pointer transition-transform hover:scale-105"
                  style={{
                    backgroundColor: P.teal,
                    backgroundImage: paperTexture,
                    color: P.cream,
                    fontFamily: "var(--font-gochi-hand)",
                    fontSize: "1.1rem",
                    boxShadow: layeredShadow,
                  }}
                >
                  Subscribe
                </div>
              </div>
            </div>

            {/* Origami crane decoration */}
            <div className="absolute bottom-4 right-6">
              <OrigamiCrane
                color={P.orange}
                size={36}
                className="animate-float"
                style={{ animationDelay: "2s", opacity: 0.4 }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ============ CONTACT / FOOTER ============ */}
      <section
        id="contact"
        className="relative pt-20 pb-16 px-4"
        style={{
          backgroundColor: P.dark,
          backgroundImage: paperTexture,
        }}
      >
        {/* Torn paper top edge */}
        <div className="absolute top-0 left-0 w-full" style={{ transform: "translateY(-23px)" }}>
          <TornEdge color={P.dark} position="top" />
        </div>

        <div className="max-w-4xl mx-auto">
          <h2
            className="text-4xl md:text-5xl text-center mb-4 animate-fade-up"
            style={{
              fontFamily: "var(--font-gochi-hand)",
              color: P.cream,
            }}
          >
            Let&apos;s Connect
          </h2>
          <p
            className="text-center mb-12 text-base opacity-60"
            style={{ fontFamily: "var(--font-mulish)", color: P.cream }}
          >
            Find me on these paper trails
          </p>

          {/* Social links on colored paper cards at slight angles */}
          <div className="flex flex-wrap gap-6 justify-center mb-16">
            {socials.map((social, i) => (
              <div
                key={social.name}
                className="animate-fold"
                style={{ animationDelay: `${i * 0.12}s` }}
              >
                <div
                  className="px-6 py-4 text-center cursor-pointer transition-transform hover:scale-105"
                  style={{
                    backgroundColor: social.color,
                    backgroundImage: paperTexture,
                    color: P.cream,
                    boxShadow: layeredShadow,
                    transform: `rotate(${(i - 1.5) * 2}deg)`,
                    minWidth: 140,
                  }}
                >
                  <div
                    className="text-lg mb-1"
                    style={{ fontFamily: "var(--font-gochi-hand)" }}
                  >
                    {social.name}
                  </div>
                  <div
                    className="text-xs opacity-80"
                    style={{ fontFamily: "var(--font-mulish)" }}
                  >
                    {social.handle}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Row of small origami cranes */}
          <div className="flex justify-center gap-4 mb-12">
            {[P.red, P.teal, P.orange, P.blue, P.red, P.teal, P.orange].map(
              (color, i) => (
                <OrigamiCrane
                  key={i}
                  color={color}
                  size={22}
                  className="animate-float"
                  style={{
                    animationDelay: `${i * 0.4}s`,
                    opacity: 0.5,
                  }}
                />
              )
            )}
          </div>

          <FoldCrease angle={0} style={{ opacity: 0.15, marginBottom: "1.5rem" }} />

          {/* Copyright on paper strip */}
          <div className="flex flex-col items-center gap-3">
            <div
              className="inline-block px-6 py-2"
              style={{
                backgroundColor: "rgba(240,235,227,0.1)",
                backgroundImage: paperTexture,
                boxShadow: "1px 1px 4px rgba(0,0,0,0.15)",
              }}
            >
              <p
                className="text-sm opacity-60"
                style={{ fontFamily: "var(--font-mulish)", color: P.cream }}
              >
                &copy; {new Date().getFullYear()} Methkal. All rights reserved.
              </p>
            </div>
            <p
              className="text-xs tracking-widest uppercase opacity-40"
              style={{
                fontFamily: "var(--font-gochi-hand)",
                color: P.cream,
                letterSpacing: "0.15em",
              }}
            >
              Folded with care
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
