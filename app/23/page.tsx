import Link from "next/link";

/* ------------------------------------------------------------------ */
/*  HELPER COMPONENTS                                                  */
/* ------------------------------------------------------------------ */

/* Ben-Day Dots — halftone dot pattern overlay */
function BenDayDots({
  color = "#000",
  size = 8,
  dotSize = 1.5,
  opacity = 0.12,
  className = "",
  style,
}: {
  color?: string;
  size?: number;
  dotSize?: number;
  opacity?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 ${className}`}
      style={{
        backgroundImage: `radial-gradient(circle, ${color} ${dotSize}px, transparent ${dotSize}px)`,
        backgroundSize: `${size}px ${size}px`,
        opacity,
        ...style,
      }}
    />
  );
}

/* Speech Bubble — classic comic speech bubble with pointer */
function SpeechBubble({
  children,
  pointerDirection = "bottom-left",
  bgColor = "#ffffff",
  borderColor = "#000000",
  className = "",
  style,
}: {
  children: React.ReactNode;
  pointerDirection?: "bottom-left" | "bottom-right" | "top-left" | "top-right";
  bgColor?: string;
  borderColor?: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  const pointerPositionMap: Record<string, React.CSSProperties> = {
    "bottom-left": { bottom: "-20px", left: "30px" },
    "bottom-right": { bottom: "-20px", right: "30px" },
    "top-left": { top: "-20px", left: "30px", transform: "rotate(180deg)" },
    "top-right": { top: "-20px", right: "30px", transform: "rotate(180deg)" },
  };

  return (
    <div className={`relative inline-block ${className}`} style={style}>
      <div
        className="relative rounded-3xl px-6 py-4"
        style={{
          backgroundColor: bgColor,
          border: `4px solid ${borderColor}`,
          fontFamily: "var(--font-roboto-condensed)",
        }}
      >
        {children}
      </div>
      {/* Triangle pointer */}
      <div
        className="absolute"
        style={{
          width: 0,
          height: 0,
          borderLeft: "15px solid transparent",
          borderRight: "15px solid transparent",
          borderTop: `22px solid ${borderColor}`,
          ...pointerPositionMap[pointerDirection],
        }}
      />
      <div
        className="absolute"
        style={{
          width: 0,
          height: 0,
          borderLeft: "12px solid transparent",
          borderRight: "12px solid transparent",
          borderTop: `19px solid ${bgColor}`,
          ...pointerPositionMap[pointerDirection],
          ...(pointerDirection.startsWith("bottom")
            ? { bottom: "-16px", [pointerDirection.endsWith("left") ? "left" : "right"]: "33px" }
            : { top: "-16px", [pointerDirection.endsWith("left") ? "left" : "right"]: "33px" }),
        }}
      />
    </div>
  );
}

/* Action Word — POW! / ZAP! / BOOM! starburst text */
function ActionWord({
  text,
  bgColor = "#ff0000",
  textColor = "#ffdd00",
  size = "md",
  className = "",
  rotate = 0,
  style,
}: {
  text: string;
  bgColor?: string;
  textColor?: string;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
  rotate?: number;
  style?: React.CSSProperties;
}) {
  const sizeClasses: Record<string, string> = {
    sm: "w-20 h-20 text-lg",
    md: "w-32 h-32 text-2xl",
    lg: "w-44 h-44 text-4xl",
    xl: "w-56 h-56 text-5xl",
  };

  return (
    <div
      className={`relative flex items-center justify-center ${sizeClasses[size]} ${className}`}
      style={{
        transform: `rotate(${rotate}deg)`,
        ...style,
      }}
    >
      {/* Starburst shape via clip-path */}
      <div
        className="absolute inset-0"
        style={{
          backgroundColor: bgColor,
          clipPath:
            "polygon(50% 0%, 63% 15%, 78% 2%, 80% 22%, 98% 20%, 90% 38%, 100% 50%, 90% 62%, 98% 80%, 80% 78%, 78% 98%, 63% 85%, 50% 100%, 37% 85%, 22% 98%, 20% 78%, 2% 80%, 10% 62%, 0% 50%, 10% 38%, 2% 20%, 20% 22%, 22% 2%, 37% 15%)",
          border: `3px solid #000`,
        }}
      />
      <div
        className="absolute inset-1"
        style={{
          backgroundColor: bgColor,
          clipPath:
            "polygon(50% 0%, 63% 15%, 78% 2%, 80% 22%, 98% 20%, 90% 38%, 100% 50%, 90% 62%, 98% 80%, 80% 78%, 78% 98%, 63% 85%, 50% 100%, 37% 85%, 22% 98%, 20% 78%, 2% 80%, 10% 62%, 0% 50%, 10% 38%, 2% 20%, 20% 22%, 22% 2%, 37% 15%)",
          opacity: 0.8,
        }}
      />
      <span
        className="relative z-10 font-bold tracking-tight"
        style={{
          fontFamily: "var(--font-bangers)",
          color: textColor,
          WebkitTextStroke: "2px #000",
          textShadow: "3px 3px 0 #000",
          letterSpacing: "0.05em",
        }}
      >
        {text}
      </span>
    </div>
  );
}

/* Comic Panel — thick black bordered panel for layout sections */
function ComicPanel({
  children,
  className = "",
  borderWidth = 4,
  bgColor = "#ffffff",
  style,
}: {
  children: React.ReactNode;
  className?: string;
  borderWidth?: number;
  bgColor?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{
        border: `${borderWidth}px solid #000000`,
        backgroundColor: bgColor,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/* Placeholder — bold outlined placeholder with halftone background */
function Placeholder({
  text = "IMG",
  width = "100%",
  height = "200px",
  dotColor = "#0000ff",
  bgColor = "#ffdd00",
  className = "",
  style,
}: {
  text?: string;
  width?: string;
  height?: string;
  dotColor?: string;
  bgColor?: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden ${className}`}
      style={{
        width,
        height,
        backgroundColor: bgColor,
        border: "4px solid #000",
        ...style,
      }}
    >
      <BenDayDots color={dotColor} opacity={0.25} size={10} dotSize={2} />
      <span
        className="relative z-10 text-4xl font-bold"
        style={{
          fontFamily: "var(--font-bangers)",
          color: "#000",
          WebkitTextStroke: "1px #000",
        }}
      >
        {text}
      </span>
    </div>
  );
}

/* Stat Block — bold number with label, action-word styling */
function StatBlock({
  number,
  label,
  color = "#ff0000",
  style,
}: {
  number: string;
  label: string;
  color?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div className="flex flex-col items-center text-center" style={style}>
      <span
        className="text-5xl md:text-6xl font-bold"
        style={{
          fontFamily: "var(--font-bangers)",
          color,
          WebkitTextStroke: "2px #000",
          textShadow: "3px 3px 0 #000",
        }}
      >
        {number}
      </span>
      <span
        className="mt-1 text-sm font-bold uppercase tracking-widest"
        style={{
          fontFamily: "var(--font-roboto-condensed)",
          color: "#000",
        }}
      >
        {label}
      </span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  KEYFRAME ANIMATIONS (injected via inline <style>)                  */
/* ------------------------------------------------------------------ */

const animationStyles = `
  @keyframes halftone-pulse {
    0%, 100% { transform: scale(1); opacity: 1; }
    50% { transform: scale(1.08); opacity: 0.85; }
  }
  @keyframes bounce-in {
    0% { transform: scale(0.3) rotate(-8deg); opacity: 0; }
    50% { transform: scale(1.08) rotate(2deg); opacity: 1; }
    70% { transform: scale(0.95) rotate(-1deg); }
    100% { transform: scale(1) rotate(0deg); opacity: 1; }
  }
  @keyframes fade-up {
    from { transform: translateY(40px); opacity: 0; }
    to { transform: translateY(0); opacity: 1; }
  }
  @keyframes wiggle {
    0%, 100% { transform: rotate(-3deg); }
    50% { transform: rotate(3deg); }
  }
  @keyframes pop-in {
    0% { transform: scale(0); }
    80% { transform: scale(1.15); }
    100% { transform: scale(1); }
  }
  @keyframes float {
    0%, 100% { transform: translateY(0px) rotate(0deg); }
    33% { transform: translateY(-6px) rotate(1deg); }
    66% { transform: translateY(3px) rotate(-1deg); }
  }
  @keyframes stripe-scroll {
    from { background-position: 0 0; }
    to { background-position: 40px 0; }
  }
  .animate-halftone-pulse { animation: halftone-pulse 2s ease-in-out infinite; }
  .animate-bounce-in { animation: bounce-in 0.8s ease-out both; }
  .animate-fade-up { animation: fade-up 0.7s ease-out both; }
  .animate-wiggle { animation: wiggle 1.5s ease-in-out infinite; }
  .animate-pop-in { animation: pop-in 0.6s ease-out both; }
  .animate-float { animation: float 4s ease-in-out infinite; }
  .animate-stripe-scroll { animation: stripe-scroll 1s linear infinite; }
`;

/* ------------------------------------------------------------------ */
/*  MAIN PAGE COMPONENT                                                */
/* ------------------------------------------------------------------ */

export default function PopArtPage() {
  const projects = [
    {
      name: "AI Newsletter Engine",
      description: "Automated newsletter creation powered by GPT-4 and custom pipelines. Curates, writes, and sends weekly AI digests.",
      tags: ["Next.js", "OpenAI", "Resend"],
      accent: "NEW!",
      dotColor: "#ff0000",
      bgColor: "#fff",
    },
    {
      name: "Smart Consult Bot",
      description: "AI-powered consultation scheduling and pre-screening tool for businesses looking to integrate AI into workflows.",
      tags: ["Python", "LangChain", "FastAPI"],
      accent: "HOT!",
      dotColor: "#0000ff",
      bgColor: "#fff",
    },
    {
      name: "Prompt Lab Studio",
      description: "Visual prompt engineering playground. Test, iterate, and version your prompts across multiple LLMs side by side.",
      tags: ["React", "TypeScript", "Vercel AI"],
      accent: "WOW!",
      dotColor: "#ff69b4",
      bgColor: "#fff",
    },
    {
      name: "Data Pipeline Pro",
      description: "End-to-end data ingestion and transformation platform for feeding clean data into ML models and RAG systems.",
      tags: ["Python", "Airflow", "PostgreSQL"],
      accent: "ZAP!",
      dotColor: "#ffdd00",
      bgColor: "#fff",
    },
  ];

  const services = [
    {
      name: "AI Strategy",
      description: "Custom AI roadmap for your business. Identify opportunities, pick the right models, and build an implementation plan.",
      price: "LET'S TALK!",
      bg: "#ffdd00",
      dotColor: "#ff0000",
    },
    {
      name: "AI Development",
      description: "Full-stack AI product development from prototype to production. Chatbots, agents, RAG systems, and more.",
      price: "GET A QUOTE!",
      bg: "#ff0000",
      dotColor: "#ffdd00",
    },
    {
      name: "AI Workshops",
      description: "Hands-on workshops for your team. Learn prompt engineering, LLM integration, and AI-first product thinking.",
      price: "BOOK NOW!",
      bg: "#0000ff",
      dotColor: "#ff69b4",
    },
    {
      name: "Newsletter Sponsorship",
      description: "Reach a curated audience of AI enthusiasts, engineers, and decision-makers through our weekly newsletter.",
      price: "FREE CONSULT!",
      bg: "#ff69b4",
      dotColor: "#000",
    },
  ];

  return (
    <>
      {/* Inject keyframe animations */}
      <style dangerouslySetInnerHTML={{ __html: animationStyles }} />

      <div
        className="min-h-screen"
        style={{
          fontFamily: "var(--font-roboto-condensed)",
          backgroundColor: "#ffffff",
        }}
      >
        {/* ============================================================ */}
        {/*  NAV BAR                                                      */}
        {/* ============================================================ */}
        <nav
          className="relative z-50 flex items-center justify-between px-6 py-4"
          style={{ borderBottom: "4px solid #000", backgroundColor: "#ffdd00" }}
        >
          <BenDayDots color="#ff0000" opacity={0.08} size={6} dotSize={1} />
          <Link
            href="/"
            className="relative z-10 flex items-center gap-2 text-lg font-bold uppercase tracking-wider"
            style={{
              fontFamily: "var(--font-bangers)",
              color: "#000",
              textDecoration: "none",
            }}
          >
            <span style={{ fontSize: "1.5rem" }}>&larr;</span> BACK TO HOME
          </Link>
          <div
            className="relative z-10 text-2xl font-bold"
            style={{
              fontFamily: "var(--font-bangers)",
              color: "#ff0000",
              WebkitTextStroke: "1px #000",
            }}
          >
            POP ART EDITION
          </div>
        </nav>

        {/* ============================================================ */}
        {/*  SECTION 1: HERO                                              */}
        {/* ============================================================ */}
        <section className="relative" style={{ minHeight: "100vh" }}>
          <ComicPanel
            className="relative flex flex-col items-center justify-center text-center"
            borderWidth={6}
            style={{ minHeight: "100vh", margin: "0" }}
          >
            {/* Yellow Ben-Day dots background */}
            <BenDayDots color="#ffdd00" opacity={0.18} size={12} dotSize={2.5} />

            {/* Decorative corner action words */}
            <div className="absolute top-8 right-8 z-20 animate-wiggle hidden md:block">
              <ActionWord text="POW!" bgColor="#ff0000" textColor="#ffdd00" size="md" rotate={12} />
            </div>
            <div className="absolute bottom-12 left-8 z-20 animate-float hidden md:block">
              <ActionWord text="ZAP!" bgColor="#0000ff" textColor="#fff" size="sm" rotate={-8} />
            </div>

            {/* Main hero content */}
            <div className="relative z-10 flex flex-col items-center gap-8 px-4 py-20 md:py-32">
              {/* Name — massive title */}
              <h1
                className="animate-bounce-in text-7xl sm:text-8xl md:text-9xl lg:text-[10rem] font-bold uppercase leading-none"
                style={{
                  fontFamily: "var(--font-bangers)",
                  color: "#ff0000",
                  WebkitTextStroke: "3px #000",
                  textShadow:
                    "6px 6px 0 #000, -2px -2px 0 #000, 2px -2px 0 #000, -2px 2px 0 #000, 0 8px 0 rgba(0,0,0,0.3)",
                  letterSpacing: "0.05em",
                }}
              >
                METHKAL!
              </h1>

              {/* Speech bubble tagline */}
              <div className="animate-fade-up" style={{ animationDelay: "0.3s" }}>
                <SpeechBubble pointerDirection="top-left" bgColor="#fff" borderColor="#000">
                  <p
                    className="text-xl md:text-2xl font-bold"
                    style={{
                      fontFamily: "var(--font-roboto-condensed)",
                      color: "#000",
                    }}
                  >
                    Software Engineer &amp; AI Consultant
                  </p>
                  <p
                    className="mt-1 text-base"
                    style={{
                      fontFamily: "var(--font-roboto-condensed)",
                      color: "#333",
                    }}
                  >
                    Building AI-powered products &amp; helping businesses leverage AI
                  </p>
                </SpeechBubble>
              </div>

              {/* Action burst */}
              <div className="animate-halftone-pulse" style={{ animationDelay: "0.6s" }}>
                <ActionWord text="HELLO!" bgColor="#ffdd00" textColor="#ff0000" size="lg" rotate={-5} />
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mt-4 animate-fade-up" style={{ animationDelay: "0.8s" }}>
                <a
                  href="#projects"
                  className="relative overflow-hidden px-10 py-4 text-xl font-bold uppercase tracking-wider transition-transform hover:scale-105"
                  style={{
                    fontFamily: "var(--font-bangers)",
                    backgroundColor: "#ff0000",
                    color: "#fff",
                    border: "4px solid #000",
                    textDecoration: "none",
                    WebkitTextStroke: "1px #000",
                    textShadow: "2px 2px 0 #000",
                    boxShadow: "5px 5px 0 #000",
                  }}
                >
                  <BenDayDots color="#000" opacity={0.06} size={6} dotSize={1} />
                  <span className="relative z-10">SEE MY WORK!</span>
                </a>
                <a
                  href="#contact"
                  className="relative overflow-hidden px-10 py-4 text-xl font-bold uppercase tracking-wider transition-transform hover:scale-105"
                  style={{
                    fontFamily: "var(--font-bangers)",
                    backgroundColor: "#0000ff",
                    color: "#ffdd00",
                    border: "4px solid #000",
                    textDecoration: "none",
                    WebkitTextStroke: "1px #000",
                    textShadow: "2px 2px 0 #000",
                    boxShadow: "5px 5px 0 #000",
                  }}
                >
                  <BenDayDots color="#fff" opacity={0.08} size={6} dotSize={1} />
                  <span className="relative z-10">HIRE ME!</span>
                </a>
              </div>
            </div>

            {/* Bottom decorative stripe */}
            <div
              className="absolute bottom-0 left-0 right-0 h-6 animate-stripe-scroll"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(45deg, #ff0000 0px, #ff0000 10px, #ffdd00 10px, #ffdd00 20px, #0000ff 20px, #0000ff 30px, #ffdd00 30px, #ffdd00 40px)",
                backgroundSize: "40px 100%",
                borderTop: "3px solid #000",
              }}
            />
          </ComicPanel>
        </section>

        {/* ============================================================ */}
        {/*  SECTION 2: ABOUT                                             */}
        {/* ============================================================ */}
        <section id="about" className="relative" style={{ borderBottom: "4px solid #000" }}>
          {/* Section heading */}
          <div
            className="flex items-center justify-center py-6"
            style={{ backgroundColor: "#ff0000", borderBottom: "4px solid #000" }}
          >
            <BenDayDots color="#000" opacity={0.08} size={6} dotSize={1} />
            <h2
              className="relative z-10 text-5xl md:text-6xl font-bold uppercase"
              style={{
                fontFamily: "var(--font-bangers)",
                color: "#ffdd00",
                WebkitTextStroke: "2px #000",
                textShadow: "4px 4px 0 #000",
              }}
            >
              ABOUT ME!
            </h2>
          </div>

          {/* Comic strip panels */}
          <div className="grid grid-cols-1 md:grid-cols-3">
            {/* Panel 1: Profile placeholder */}
            <ComicPanel className="relative flex flex-col items-center justify-center p-8 md:p-12" bgColor="#fff">
              <BenDayDots color="#ff0000" opacity={0.12} size={10} dotSize={2} />
              <div className="relative z-10">
                <Placeholder
                  text="M"
                  width="180px"
                  height="220px"
                  dotColor="#ff0000"
                  bgColor="#ffdd00"
                />
              </div>
              <div className="relative z-10 mt-4">
                <ActionWord text="COOL!" bgColor="#0000ff" textColor="#fff" size="sm" rotate={8} />
              </div>
            </ComicPanel>

            {/* Panel 2: Bio speech bubbles */}
            <ComicPanel className="relative flex flex-col gap-4 p-8 md:p-12" bgColor="#ffdd00">
              <BenDayDots color="#0000ff" opacity={0.1} size={8} dotSize={1.5} />
              <div className="relative z-10 space-y-4">
                <SpeechBubble pointerDirection="bottom-left" bgColor="#fff">
                  <p className="text-base font-bold" style={{ fontFamily: "var(--font-roboto-condensed)" }}>
                    I&apos;m a <span style={{ color: "#ff0000" }}>Software Engineer</span> &amp;{" "}
                    <span style={{ color: "#0000ff" }}>AI Consultant</span> passionate about
                    artificial intelligence and building AI-powered products.
                  </p>
                </SpeechBubble>
                <SpeechBubble pointerDirection="top-right" bgColor="#fff">
                  <p className="text-base font-bold" style={{ fontFamily: "var(--font-roboto-condensed)" }}>
                    I run a <span style={{ color: "#ff69b4" }}>newsletter</span>, provide
                    consultancy services, and build <span style={{ color: "#ff0000" }}>AI projects</span>{" "}
                    that help businesses leverage the power of AI.
                  </p>
                </SpeechBubble>
                <SpeechBubble pointerDirection="bottom-right" bgColor="#fff">
                  <p className="text-base font-bold" style={{ fontFamily: "var(--font-roboto-condensed)" }}>
                    From <span style={{ color: "#0000ff" }}>prototype to production</span> — I help teams
                    ship AI products that actually work in the real world.
                  </p>
                </SpeechBubble>
              </div>
            </ComicPanel>

            {/* Panel 3: Stats */}
            <ComicPanel className="relative flex flex-col items-center justify-center gap-8 p-8 md:p-12" bgColor="#fff">
              <BenDayDots color="#ff69b4" opacity={0.12} size={10} dotSize={2} />
              <div className="relative z-10 flex flex-col gap-8">
                <StatBlock number="50+" label="AI Projects" color="#ff0000" />
                <StatBlock number="100+" label="Happy Clients" color="#0000ff" />
                <StatBlock number="10K+" label="Newsletter Subs" color="#ff69b4" />
              </div>
              <div className="relative z-10 mt-2">
                <ActionWord text="WOW!" bgColor="#ffdd00" textColor="#ff0000" size="sm" rotate={-6} />
              </div>
            </ComicPanel>
          </div>
        </section>

        {/* ============================================================ */}
        {/*  SECTION 3: PROJECTS                                          */}
        {/* ============================================================ */}
        <section id="projects" className="relative" style={{ borderBottom: "4px solid #000" }}>
          {/* Section heading */}
          <div
            className="relative flex items-center justify-center py-6"
            style={{ backgroundColor: "#0000ff", borderBottom: "4px solid #000" }}
          >
            <BenDayDots color="#fff" opacity={0.1} size={6} dotSize={1} />
            <h2
              className="relative z-10 text-5xl md:text-6xl font-bold uppercase"
              style={{
                fontFamily: "var(--font-bangers)",
                color: "#ffdd00",
                WebkitTextStroke: "2px #000",
                textShadow: "4px 4px 0 #000",
              }}
            >
              PROJECTS!
            </h2>
            <div className="absolute right-4 top-1/2 -translate-y-1/2 hidden md:block">
              <ActionWord text="BAM!" bgColor="#ff0000" textColor="#ffdd00" size="sm" rotate={10} />
            </div>
          </div>

          {/* Project grid — comic page layout */}
          <div className="grid grid-cols-1 md:grid-cols-2">
            {projects.map((project, i) => (
              <ComicPanel
                key={project.name}
                className={`relative p-6 md:p-8 flex flex-col justify-between ${
                  i === 0 ? "md:row-span-2" : ""
                }`}
                bgColor={project.bgColor}
                style={{ minHeight: i === 0 ? "400px" : "200px" }}
              >
                <BenDayDots color={project.dotColor} opacity={0.1} size={10} dotSize={2} />

                {/* Accent action word */}
                <div className="absolute top-3 right-3 z-20">
                  <ActionWord
                    text={project.accent}
                    bgColor={project.dotColor}
                    textColor={project.dotColor === "#ffdd00" ? "#000" : "#fff"}
                    size="sm"
                    rotate={i % 2 === 0 ? 8 : -8}
                  />
                </div>

                <div className="relative z-10 flex flex-col gap-3 mt-8">
                  <h3
                    className="text-3xl md:text-4xl font-bold uppercase"
                    style={{
                      fontFamily: "var(--font-bangers)",
                      color: "#000",
                      WebkitTextStroke: "1px #000",
                      textShadow: "2px 2px 0 rgba(0,0,0,0.15)",
                    }}
                  >
                    {project.name}
                  </h3>
                  <p
                    className="text-base font-medium leading-relaxed max-w-md"
                    style={{
                      fontFamily: "var(--font-roboto-condensed)",
                      color: "#222",
                    }}
                  >
                    {project.description}
                  </p>
                </div>

                <div className="relative z-10 flex flex-wrap gap-2 mt-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs font-bold uppercase tracking-wider"
                      style={{
                        fontFamily: "var(--font-roboto-condensed)",
                        backgroundColor: "#000",
                        color: "#ffdd00",
                        border: "2px solid #000",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </ComicPanel>
            ))}
          </div>
        </section>

        {/* ============================================================ */}
        {/*  SECTION 4: SERVICES                                          */}
        {/* ============================================================ */}
        <section id="services" className="relative" style={{ borderBottom: "4px solid #000" }}>
          {/* Section heading */}
          <div
            className="relative flex items-center justify-center py-6"
            style={{ backgroundColor: "#ffdd00", borderBottom: "4px solid #000" }}
          >
            <BenDayDots color="#ff0000" opacity={0.08} size={6} dotSize={1} />
            <h2
              className="relative z-10 text-5xl md:text-6xl font-bold uppercase"
              style={{
                fontFamily: "var(--font-bangers)",
                color: "#000",
                WebkitTextStroke: "2px #000",
                textShadow: "3px 3px 0 rgba(255,0,0,0.3)",
              }}
            >
              SERVICES!
            </h2>
            <div className="absolute left-4 top-1/2 -translate-y-1/2 hidden md:block">
              <ActionWord text="ACE!" bgColor="#ff69b4" textColor="#fff" size="sm" rotate={-12} />
            </div>
          </div>

          {/* Service trading cards grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, i) => (
              <ComicPanel
                key={service.name}
                className="relative p-6 md:p-8 flex flex-col gap-4"
                bgColor={service.bg}
                borderWidth={4}
              >
                <BenDayDots color={service.dotColor} opacity={0.12} size={8} dotSize={1.5} />

                {/* Service title */}
                <h3
                  className="relative z-10 text-2xl md:text-3xl font-bold uppercase"
                  style={{
                    fontFamily: "var(--font-bangers)",
                    color: service.bg === "#0000ff" || service.bg === "#ff0000" ? "#fff" : "#000",
                    WebkitTextStroke: "1px #000",
                    textShadow: "2px 2px 0 rgba(0,0,0,0.2)",
                  }}
                >
                  {service.name}
                </h3>

                {/* Description */}
                <p
                  className="relative z-10 text-sm font-medium leading-relaxed"
                  style={{
                    fontFamily: "var(--font-roboto-condensed)",
                    color: service.bg === "#0000ff" || service.bg === "#ff0000" ? "#fff" : "#222",
                  }}
                >
                  {service.description}
                </p>

                {/* Starburst price tag */}
                <div className="relative z-10 mt-auto pt-4 flex justify-center">
                  <div
                    className="relative flex items-center justify-center animate-halftone-pulse"
                    style={{
                      width: "120px",
                      height: "120px",
                    }}
                  >
                    <div
                      className="absolute inset-0"
                      style={{
                        backgroundColor: service.bg === "#ffdd00" ? "#ff0000" : "#ffdd00",
                        clipPath:
                          "polygon(50% 0%, 61% 18%, 78% 5%, 76% 26%, 98% 24%, 86% 42%, 100% 55%, 84% 64%, 94% 82%, 74% 78%, 68% 98%, 54% 82%, 40% 98%, 36% 78%, 16% 86%, 22% 66%, 2% 56%, 18% 42%, 4% 26%, 26% 26%, 24% 6%, 40% 20%)",
                        border: "2px solid #000",
                      }}
                    />
                    <span
                      className="relative z-10 text-center font-bold leading-tight"
                      style={{
                        fontFamily: "var(--font-bangers)",
                        fontSize: "0.75rem",
                        color: "#000",
                        WebkitTextStroke: "0.5px #000",
                        maxWidth: "80px",
                      }}
                    >
                      {service.price}
                    </span>
                  </div>
                </div>
              </ComicPanel>
            ))}
          </div>
        </section>

        {/* ============================================================ */}
        {/*  SECTION 5: NEWSLETTER                                        */}
        {/* ============================================================ */}
        <section id="newsletter" className="relative" style={{ borderBottom: "4px solid #000" }}>
          <div
            className="relative py-20 px-4 flex flex-col items-center"
            style={{ backgroundColor: "#fff" }}
          >
            <BenDayDots color="#ff69b4" opacity={0.1} size={10} dotSize={2} />

            {/* Action burst heading */}
            <div className="relative z-10 mb-8 animate-bounce-in">
              <ActionWord text="JOIN THE CLUB!" bgColor="#ff0000" textColor="#ffdd00" size="xl" />
            </div>

            {/* Giant speech bubble */}
            <div className="relative z-10 w-full max-w-2xl">
              <SpeechBubble pointerDirection="top-left" bgColor="#ffdd00" borderColor="#000">
                <div className="flex flex-col items-center gap-6 py-4">
                  <h3
                    className="text-3xl md:text-4xl font-bold uppercase text-center"
                    style={{
                      fontFamily: "var(--font-bangers)",
                      color: "#000",
                      WebkitTextStroke: "1px #000",
                    }}
                  >
                    Get My Weekly AI Newsletter!
                  </h3>
                  <p
                    className="text-base text-center max-w-md font-medium"
                    style={{
                      fontFamily: "var(--font-roboto-condensed)",
                      color: "#333",
                    }}
                  >
                    AI news, tips, tools, and insights delivered straight to your inbox every week.
                    No spam, just pure AI goodness!
                  </p>

                  {/* Email form */}
                  <div className="flex flex-col sm:flex-row gap-3 w-full max-w-lg">
                    <input
                      type="email"
                      placeholder="YOUR EMAIL HERE..."
                      className="flex-1 px-4 py-3 text-base font-bold uppercase tracking-wider placeholder-gray-500 outline-none"
                      style={{
                        fontFamily: "var(--font-roboto-condensed)",
                        border: "4px solid #000",
                        backgroundColor: "#fff",
                        boxShadow: "3px 3px 0 #000",
                      }}
                    />
                    <button
                      type="button"
                      className="relative overflow-hidden px-8 py-3 text-lg font-bold uppercase tracking-wider transition-transform hover:scale-105 active:scale-95"
                      style={{
                        fontFamily: "var(--font-bangers)",
                        backgroundColor: "#ff0000",
                        color: "#fff",
                        border: "4px solid #000",
                        boxShadow: "3px 3px 0 #000",
                        WebkitTextStroke: "1px #000",
                        textShadow: "2px 2px 0 #000",
                        cursor: "pointer",
                      }}
                    >
                      <BenDayDots color="#000" opacity={0.06} size={6} dotSize={1} />
                      <span className="relative z-10">SUBSCRIBE!</span>
                    </button>
                  </div>

                  <p
                    className="text-xs uppercase tracking-widest font-bold"
                    style={{
                      fontFamily: "var(--font-roboto-condensed)",
                      color: "#666",
                    }}
                  >
                    Join 10,000+ AI Enthusiasts
                  </p>
                </div>
              </SpeechBubble>
            </div>

            {/* Decorative action words */}
            <div className="absolute bottom-8 right-8 z-10 animate-wiggle hidden md:block">
              <ActionWord text="FREE!" bgColor="#0000ff" textColor="#ffdd00" size="sm" rotate={15} />
            </div>
            <div className="absolute top-12 left-8 z-10 animate-float hidden md:block">
              <ActionWord text="WOW!" bgColor="#ff69b4" textColor="#fff" size="sm" rotate={-10} />
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/*  SECTION 6: CONTACT / FOOTER                                  */}
        {/* ============================================================ */}
        <section id="contact" className="relative">
          {/* Contact heading */}
          <div
            className="relative flex items-center justify-center py-8"
            style={{ backgroundColor: "#ff69b4", borderBottom: "4px solid #000" }}
          >
            <BenDayDots color="#000" opacity={0.06} size={6} dotSize={1} />
            <div className="relative z-10">
              <ActionWord text="GET IN TOUCH!" bgColor="#ffdd00" textColor="#ff0000" size="lg" />
            </div>
          </div>

          {/* Social links as comic panels */}
          <div className="grid grid-cols-2 md:grid-cols-4">
            {[
              { name: "GITHUB", icon: "</>" , bg: "#000", color: "#ffdd00", href: "#" },
              { name: "TWITTER / X", icon: "X", bg: "#0000ff", color: "#fff", href: "#" },
              { name: "LINKEDIN", icon: "in", bg: "#ff0000", color: "#fff", href: "#" },
              { name: "EMAIL", icon: "@", bg: "#ffdd00", color: "#000", href: "#" },
            ].map((social) => (
              <a
                key={social.name}
                href={social.href}
                className="relative flex flex-col items-center justify-center gap-3 py-10 px-4 transition-transform hover:scale-105"
                style={{
                  backgroundColor: social.bg,
                  border: "4px solid #000",
                  textDecoration: "none",
                }}
              >
                <BenDayDots
                  color={social.bg === "#000" ? "#fff" : "#000"}
                  opacity={0.08}
                  size={8}
                  dotSize={1.5}
                />
                <span
                  className="relative z-10 text-5xl font-bold"
                  style={{
                    fontFamily: "var(--font-bangers)",
                    color: social.color,
                    WebkitTextStroke: social.bg === "#000" ? "1px #ffdd00" : "2px #000",
                    textShadow: "3px 3px 0 rgba(0,0,0,0.3)",
                  }}
                >
                  {social.icon}
                </span>
                <span
                  className="relative z-10 text-sm font-bold uppercase tracking-widest"
                  style={{
                    fontFamily: "var(--font-roboto-condensed)",
                    color: social.color,
                  }}
                >
                  {social.name}
                </span>
              </a>
            ))}
          </div>

          {/* Footer */}
          <footer
            className="relative py-10 px-6"
            style={{ borderTop: "6px solid #000", backgroundColor: "#000" }}
          >
            {/* Warhol-style repeating pattern */}
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              {Array.from({ length: 12 }).map((_, i) => {
                const colors = ["#ff0000", "#0000ff", "#ffdd00", "#ff69b4"];
                const bgColors = ["#ffdd00", "#ff0000", "#0000ff", "#ff69b4"];
                return (
                  <div
                    key={i}
                    className="relative flex items-center justify-center"
                    style={{
                      width: "48px",
                      height: "48px",
                      backgroundColor: bgColors[i % 4],
                      border: "3px solid #fff",
                    }}
                  >
                    <BenDayDots color={colors[i % 4]} opacity={0.2} size={6} dotSize={1} />
                    <span
                      className="relative z-10 text-lg font-bold"
                      style={{
                        fontFamily: "var(--font-bangers)",
                        color: colors[(i + 2) % 4],
                        WebkitTextStroke: "0.5px #000",
                      }}
                    >
                      M
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Animated stripe divider */}
            <div
              className="h-3 mb-8 animate-stripe-scroll"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(45deg, #ff0000 0px, #ff0000 8px, #ffdd00 8px, #ffdd00 16px, #0000ff 16px, #0000ff 24px, #ff69b4 24px, #ff69b4 32px)",
                backgroundSize: "32px 100%",
              }}
            />

            {/* Copyright and tagline */}
            <div className="text-center">
              <p
                className="text-2xl font-bold uppercase mb-2"
                style={{
                  fontFamily: "var(--font-bangers)",
                  color: "#ffdd00",
                  WebkitTextStroke: "1px #ffdd00",
                  textShadow: "2px 2px 0 #ff0000",
                }}
              >
                METHKAL &copy; {new Date().getFullYear()}
              </p>
              <p
                className="text-sm uppercase tracking-widest font-bold"
                style={{
                  fontFamily: "var(--font-roboto-condensed)",
                  color: "#fff",
                }}
              >
                Built with Next.js &bull; Styled with Pop Art Energy
              </p>
              <div className="flex justify-center gap-2 mt-4">
                {["POW", "BAM", "ZAP", "POP"].map((word, i) => {
                  const wordColors = ["#ff0000", "#0000ff", "#ffdd00", "#ff69b4"];
                  return (
                    <span
                      key={word}
                      className="text-xs font-bold px-2 py-1 uppercase"
                      style={{
                        fontFamily: "var(--font-bangers)",
                        backgroundColor: wordColors[i],
                        color: i === 2 ? "#000" : "#fff",
                        border: "2px solid #fff",
                      }}
                    >
                      {word}!
                    </span>
                  );
                })}
              </div>
            </div>
          </footer>
        </section>
      </div>
    </>
  );
}
