import Link from "next/link";

/* ───────────────────────────────────────────
   PALETTE
   #1a0033  deep purple background
   #ff71ce  hot pink
   #01cdfe  cyan
   #05ffa1  mint green
   #b967ff  lavender / purple
   #fffb96  pale yellow
   ─────────────────────────────────────────── */

/* ── Tiny helper components ────────────────── */

function NeonText({
  children,
  color = "#ff71ce",
  className = "",
  style,
}: {
  children: React.ReactNode;
  color?: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <span
      className={className}
      style={{
        color,
        textShadow: `0 0 7px ${color}, 0 0 10px ${color}, 0 0 21px ${color}, 0 0 42px ${color}`,
        ...style,
      }}
    >
      {children}
    </span>
  );
}

function ChromeText({
  children,
  className = "",
  style,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <span
      className={`animate-shimmer ${className}`}
      style={{
        background: "linear-gradient(90deg, #b967ff, #ff71ce, #fffb96, #01cdfe, #05ffa1, #ff71ce, #b967ff)",
        backgroundSize: "400% 100%",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        backgroundClip: "text",
        ...style,
      }}
    >
      {children}
    </span>
  );
}

function SectionWrapper({
  children,
  id,
  className = "",
  style,
}: {
  children: React.ReactNode;
  id?: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <section
      id={id}
      className={`relative w-full overflow-hidden ${className}`}
      style={{ background: "#1a0033", ...style }}
    >
      {children}
    </section>
  );
}

function VHSLines({ opacity = 0.04, style }: { opacity?: number; style?: React.CSSProperties }) {
  return (
    <div
      className="pointer-events-none absolute inset-0"
      style={{
        backgroundImage: `repeating-linear-gradient(
          0deg,
          transparent,
          transparent 2px,
          rgba(255,255,255,${opacity}) 2px,
          rgba(255,255,255,${opacity}) 4px
        )`,
        ...style,
      }}
      aria-hidden="true"
    />
  );
}

function StarField({ count = 80, style }: { count?: number; style?: React.CSSProperties }) {
  const stars = Array.from({ length: count }, (_, i) => {
    const seed = ((i * 7919 + 104729) % 100000) / 100000;
    const seed2 = ((i * 6271 + 32749) % 100000) / 100000;
    const seed3 = ((i * 4919 + 72727) % 100000) / 100000;
    return {
      left: `${seed * 100}%`,
      top: `${seed2 * 100}%`,
      size: 1 + seed3 * 2,
      opacity: 0.3 + seed3 * 0.7,
    };
  });

  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true" style={style}>
      {stars.map((s, i) => (
        <div
          key={i}
          className="absolute rounded-full"
          style={{
            left: s.left,
            top: s.top,
            width: s.size,
            height: s.size,
            background: "#fffb96",
            opacity: s.opacity,
          }}
        />
      ))}
    </div>
  );
}

function PalmTreeSVG({
  className = "",
  color = "#ff71ce",
  style,
}: {
  className?: string;
  color?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 120 200"
      className={className}
      style={{ fill: color, opacity: 0.15, ...style }}
      aria-hidden="true"
    >
      <path d="M55 200 L60 90 L65 200 Z" />
      <path d="M60 95 Q30 60 5 70 Q35 50 55 75 Q50 40 25 20 Q55 35 60 65 Q65 35 95 20 Q70 40 65 75 Q85 50 115 70 Q90 60 60 95 Z" />
    </svg>
  );
}

function RetroSun({ style }: { style?: React.CSSProperties }) {
  return (
    <div
      className="absolute"
      style={{
        width: 320,
        height: 160,
        bottom: "15%",
        left: "50%",
        transform: "translateX(-50%)",
        overflow: "hidden",
        borderRadius: "320px 320px 0 0",
        background: "linear-gradient(180deg, #fffb96 0%, #ff71ce 40%, #b967ff 70%, #1a0033 100%)",
        ...style,
      }}
      aria-hidden="true"
    >
      {/* Horizontal stripe cuts */}
      {[20, 35, 48, 58, 66, 73, 79, 84, 88, 91].map((pct, i) => (
        <div
          key={i}
          className="absolute w-full"
          style={{
            top: `${pct}%`,
            height: `${2 + i * 0.5}%`,
            background: "#1a0033",
          }}
        />
      ))}
    </div>
  );
}

function FloatingShape({
  type,
  color,
  size,
  top,
  left,
  delay = "0s",
  style,
}: {
  type: "triangle" | "diamond" | "circle";
  color: string;
  size: number;
  top: string;
  left: string;
  delay?: string;
  style?: React.CSSProperties;
}) {
  const baseStyle: React.CSSProperties = {
    position: "absolute",
    top,
    left,
    animationDelay: delay,
    opacity: 0.25,
    ...style,
  };

  if (type === "triangle") {
    return (
      <div
        className="animate-drift"
        style={{
          ...baseStyle,
          width: 0,
          height: 0,
          borderLeft: `${size / 2}px solid transparent`,
          borderRight: `${size / 2}px solid transparent`,
          borderBottom: `${size}px solid ${color}`,
        }}
        aria-hidden="true"
      />
    );
  }

  if (type === "diamond") {
    return (
      <div
        className="animate-drift"
        style={{
          ...baseStyle,
          width: size,
          height: size,
          border: `2px solid ${color}`,
          transform: "rotate(45deg)",
        }}
        aria-hidden="true"
      />
    );
  }

  return (
    <div
      className="animate-drift"
      style={{
        ...baseStyle,
        width: size,
        height: size,
        border: `2px solid ${color}`,
        borderRadius: "50%",
      }}
      aria-hidden="true"
    />
  );
}

function GlowButton({
  children,
  href,
  color = "#01cdfe",
  style,
}: {
  children: React.ReactNode;
  href: string;
  color?: string;
  style?: React.CSSProperties;
}) {
  return (
    <a
      href={href}
      className="group relative inline-block px-8 py-3 text-sm font-semibold uppercase tracking-widest transition-all duration-300"
      style={{
        fontFamily: "var(--font-poppins)",
        color,
        border: `2px solid ${color}`,
        boxShadow: `0 0 10px ${color}40, inset 0 0 10px ${color}20`,
        ...style,
      }}
    >
      <span className="relative z-10">{children}</span>
    </a>
  );
}

function ChannelCard({
  channel,
  title,
  description,
  color,
  style,
}: {
  channel: string;
  title: string;
  description: string;
  color: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className="animate-fade-up relative overflow-hidden border p-6"
      style={{
        background: "rgba(26,0,51,0.85)",
        borderColor: `${color}40`,
        ...style,
      }}
    >
      <VHSLines opacity={0.06} />
      <div className="relative z-10">
        <div
          className="mb-2 text-xs font-bold tracking-widest"
          style={{
            fontFamily: "var(--font-righteous)",
            color: "#fffb96",
            textShadow: "0 0 8px #fffb9680",
          }}
        >
          {channel}
        </div>
        <h3
          className="mb-3 text-xl font-bold"
          style={{
            fontFamily: "var(--font-righteous)",
            color,
            textShadow: `0 0 10px ${color}, 0 0 20px ${color}60`,
          }}
        >
          {title}
        </h3>
        <p
          className="text-sm leading-relaxed"
          style={{ fontFamily: "var(--font-poppins)", color: "#c0b0d8" }}
        >
          {description}
        </p>
      </div>
      {/* Scan line overlay */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `linear-gradient(transparent 50%, rgba(0,0,0,0.15) 50%)`,
          backgroundSize: "100% 4px",
        }}
        aria-hidden="true"
      />
    </div>
  );
}

/* ── Data ──────────────────────────────────── */

const projects = [
  {
    title: "Neural Canvas",
    description:
      "AI-powered generative art platform that transforms text prompts into stunning visual compositions using diffusion models.",
    tags: ["Python", "Diffusion", "React", "GPU"],
    color: "#ff71ce",
  },
  {
    title: "SynthChat",
    description:
      "Conversational AI assistant built for enterprise, featuring RAG pipelines and custom fine-tuned language models.",
    tags: ["LLMs", "RAG", "TypeScript", "Vector DB"],
    color: "#01cdfe",
  },
  {
    title: "DataPulse",
    description:
      "Real-time analytics dashboard that uses ML to detect anomalies and predict trends across business metrics.",
    tags: ["ML", "Next.js", "Streaming", "D3"],
    color: "#05ffa1",
  },
  {
    title: "VoiceForge",
    description:
      "Voice cloning and TTS platform enabling creators to generate natural-sounding narration in any language.",
    tags: ["TTS", "PyTorch", "API", "Audio"],
    color: "#b967ff",
  },
];

const services = [
  {
    channel: "CH.01",
    title: "AI Strategy Consulting",
    description:
      "Navigate the AI landscape with confidence. I help businesses identify high-impact AI opportunities, build roadmaps, and avoid costly pitfalls.",
    color: "#ff71ce",
  },
  {
    channel: "CH.02",
    title: "Custom AI Development",
    description:
      "From proof-of-concept to production. I design and build bespoke AI systems tailored to your specific business needs and data.",
    color: "#01cdfe",
  },
  {
    channel: "CH.03",
    title: "AI Integration & Automation",
    description:
      "Supercharge your existing workflows by embedding AI. Automate repetitive tasks, enhance decision-making, and boost productivity.",
    color: "#05ffa1",
  },
  {
    channel: "CH.04",
    title: "Technical Advisory",
    description:
      "On-call expertise for your engineering team. Architecture reviews, model selection guidance, and hands-on pair programming.",
    color: "#fffb96",
  },
];

const stats = [
  { value: "50+", label: "AI Projects", color: "#01cdfe" },
  { value: "5+", label: "Years in AI", color: "#ff71ce" },
  { value: "30+", label: "Clients Served", color: "#05ffa1" },
  { value: "10K+", label: "Newsletter Subs", color: "#fffb96" },
];

const socials = [
  { name: "Twitter / X", href: "#", color: "#01cdfe" },
  { name: "LinkedIn", href: "#", color: "#ff71ce" },
  { name: "GitHub", href: "#", color: "#05ffa1" },
  { name: "Newsletter", href: "#newsletter", color: "#fffb96" },
];

/* ══════════════════════════════════════════════
   PAGE
   ══════════════════════════════════════════════ */

export default function VaporwavePage() {
  return (
    <main className="relative min-h-screen w-full overflow-x-hidden" style={{ background: "#1a0033" }}>
      {/* Global back link */}
      <nav className="fixed left-4 top-4 z-50">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-widest backdrop-blur-md transition-all duration-300"
          style={{
            fontFamily: "var(--font-poppins)",
            color: "#01cdfe",
            borderColor: "#01cdfe40",
            background: "rgba(26,0,51,0.7)",
            textShadow: "0 0 6px #01cdfe",
          }}
        >
          &larr; Back
        </Link>
      </nav>

      {/* ─────────────────────── HERO ─────────────────────── */}
      <section
        className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden"
        style={{
          background: "linear-gradient(180deg, #ff71ce 0%, #b967ff 20%, #1a0033 55%, #0d001a 100%)",
        }}
      >
        <StarField count={120} />

        {/* Retro Sun */}
        <RetroSun />

        {/* Perspective Grid Floor */}
        <div
          className="pointer-events-none absolute bottom-0 left-0 right-0"
          style={{
            height: "40%",
            perspective: "400px",
            overflow: "hidden",
          }}
          aria-hidden="true"
        >
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: "-50%",
              right: "-50%",
              height: "200%",
              transformOrigin: "center bottom",
              transform: "rotateX(60deg)",
              backgroundImage: `
                linear-gradient(to right, #ff71ce30 1px, transparent 1px),
                linear-gradient(to bottom, #ff71ce30 1px, transparent 1px)
              `,
              backgroundSize: "60px 40px",
            }}
          />
        </div>

        {/* Floating geometric shapes */}
        <FloatingShape type="triangle" color="#ff71ce" size={40} top="15%" left="10%" delay="0s" />
        <FloatingShape type="diamond" color="#01cdfe" size={30} top="25%" left="85%" delay="1s" />
        <FloatingShape type="circle" color="#05ffa1" size={25} top="60%" left="8%" delay="2s" />
        <FloatingShape type="triangle" color="#fffb96" size={35} top="70%" left="90%" delay="0.5s" />
        <FloatingShape type="diamond" color="#b967ff" size={28} top="10%" left="55%" delay="1.5s" />
        <FloatingShape type="circle" color="#ff71ce" size={20} top="40%" left="92%" delay="3s" />
        <FloatingShape type="triangle" color="#01cdfe" size={32} top="80%" left="20%" delay="2.5s" />
        <FloatingShape type="diamond" color="#05ffa1" size={22} top="50%" left="5%" delay="0.8s" />

        {/* Hero content */}
        <div className="relative z-10 flex flex-col items-center px-4 text-center">
          <div
            className="animate-fade-up mb-4 text-sm font-semibold uppercase tracking-[0.4em]"
            style={{
              fontFamily: "var(--font-poppins)",
              color: "#01cdfe",
              textShadow: "0 0 10px #01cdfe, 0 0 20px #01cdfe60",
              animationDelay: "0.2s",
            }}
          >
            Software Engineer & AI Consultant
          </div>

          <h1
            className="animate-fade-up"
            style={{
              fontFamily: "var(--font-righteous)",
              fontSize: "clamp(3rem, 12vw, 10rem)",
              lineHeight: 1,
              animationDelay: "0.4s",
            }}
          >
            <ChromeText>METHKAL</ChromeText>
          </h1>

          <p
            className="animate-fade-up mt-6 max-w-xl text-lg leading-relaxed"
            style={{
              fontFamily: "var(--font-poppins)",
              color: "#e0d0f0",
              animationDelay: "0.6s",
            }}
          >
            Building the future with artificial intelligence.
            <br />
            Products, consulting, and insights for the AI era.
          </p>

          <div
            className="animate-fade-up mt-10 flex flex-wrap items-center justify-center gap-6"
            style={{ animationDelay: "0.8s" }}
          >
            <GlowButton href="#projects" color="#ff71ce">
              View Projects
            </GlowButton>
            <GlowButton href="#contact" color="#01cdfe">
              Get in Touch
            </GlowButton>
          </div>
        </div>

        {/* VHS tracking line artifact */}
        <div
          className="animate-scanline pointer-events-none absolute left-0 right-0 z-20"
          style={{
            height: 3,
            background: "linear-gradient(90deg, transparent, rgba(255,113,206,0.3), transparent)",
          }}
          aria-hidden="true"
        />
      </section>

      {/* ─────────────────────── ABOUT ─────────────────────── */}
      <SectionWrapper id="about" className="py-24">
        <VHSLines opacity={0.03} />
        <StarField count={40} />

        {/* Palm tree decoration */}
        <PalmTreeSVG
          className="absolute -left-4 bottom-0 h-80 w-auto"
          color="#b967ff"
          style={{ opacity: 0.1 }}
        />
        <PalmTreeSVG
          className="absolute -right-4 bottom-0 h-64 w-auto"
          color="#ff71ce"
          style={{ opacity: 0.08, transform: "scaleX(-1)" }}
        />

        <div className="relative z-10 mx-auto max-w-5xl px-6">
          <h2
            className="animate-fade-up mb-16 text-center text-4xl font-bold md:text-5xl"
            style={{ fontFamily: "var(--font-righteous)" }}
          >
            <ChromeText>ABOUT ME</ChromeText>
          </h2>

          <div className="flex flex-col items-center gap-12 md:flex-row md:items-start">
            {/* Profile placeholder with VHS distortion border */}
            <div className="animate-fade-up shrink-0" style={{ animationDelay: "0.2s" }}>
              <div
                className="relative h-56 w-56 overflow-hidden"
                style={{
                  border: "3px solid #ff71ce",
                  boxShadow: "0 0 20px #ff71ce60, 0 0 40px #ff71ce30, inset 0 0 20px #ff71ce20",
                }}
              >
                {/* VHS-style distortion bars */}
                <div
                  className="absolute inset-0"
                  style={{
                    background: `
                      linear-gradient(180deg,
                        transparent 0%,
                        rgba(255,113,206,0.1) 20%,
                        transparent 22%,
                        transparent 45%,
                        rgba(1,205,254,0.08) 47%,
                        transparent 49%,
                        transparent 70%,
                        rgba(5,255,161,0.06) 72%,
                        transparent 74%
                      )
                    `,
                  }}
                />
                <div
                  className="flex h-full w-full items-center justify-center"
                  style={{ background: "linear-gradient(135deg, #2a0050, #1a0033)" }}
                >
                  <span
                    className="text-6xl"
                    style={{
                      fontFamily: "var(--font-righteous)",
                      color: "#ff71ce",
                      textShadow: "0 0 20px #ff71ce, 0 0 40px #ff71ce60",
                    }}
                  >
                    M
                  </span>
                </div>
              </div>
            </div>

            {/* Bio */}
            <div className="animate-fade-up flex-1" style={{ animationDelay: "0.4s" }}>
              <div
                className="rounded-sm border p-8"
                style={{
                  background: "rgba(26,0,51,0.6)",
                  borderColor: "#ff71ce30",
                  boxShadow: "0 0 30px rgba(255,113,206,0.1)",
                }}
              >
                <p
                  className="mb-4 text-base leading-relaxed"
                  style={{ fontFamily: "var(--font-poppins)", color: "#d0c0e8" }}
                >
                  I am a Software Engineer and AI Consultant passionate about the intersection of artificial
                  intelligence and real-world applications. I build AI-powered products, help businesses
                  leverage cutting-edge AI technology, and share insights through my newsletter.
                </p>
                <p
                  className="text-base leading-relaxed"
                  style={{ fontFamily: "var(--font-poppins)", color: "#d0c0e8" }}
                >
                  From fine-tuning language models to deploying production ML systems, I thrive on turning
                  complex AI concepts into tangible business value. Every project is an opportunity to push
                  the boundaries of what is possible.
                </p>
              </div>

              {/* Stats */}
              <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {stats.map((stat) => (
                  <div key={stat.label} className="text-center">
                    <div
                      className="text-3xl font-bold"
                      style={{
                        fontFamily: "var(--font-righteous)",
                        color: stat.color,
                        textShadow: `0 0 10px ${stat.color}, 0 0 20px ${stat.color}60`,
                      }}
                    >
                      {stat.value}
                    </div>
                    <div
                      className="mt-1 text-xs uppercase tracking-wider"
                      style={{ fontFamily: "var(--font-poppins)", color: "#9080a8" }}
                    >
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* ─────────────────────── PROJECTS ─────────────────────── */}
      <SectionWrapper id="projects" className="py-24">
        <VHSLines opacity={0.025} />

        <div className="relative z-10 mx-auto max-w-6xl px-6">
          <h2
            className="animate-fade-up mb-4 text-center text-4xl font-bold md:text-5xl"
            style={{ fontFamily: "var(--font-righteous)" }}
          >
            <ChromeText>SELECTED WORKS</ChromeText>
          </h2>
          <p
            className="animate-fade-up mx-auto mb-16 max-w-lg text-center text-sm"
            style={{
              fontFamily: "var(--font-poppins)",
              color: "#9080a8",
              animationDelay: "0.1s",
            }}
          >
            A showcase of AI-driven projects spanning generative art, conversational AI, analytics, and voice
            technology.
          </p>

          <div className="grid gap-8 sm:grid-cols-2">
            {projects.map((project, i) => (
              <div
                key={project.title}
                className="animate-fade-up group relative overflow-hidden p-[2px]"
                style={{
                  background: `linear-gradient(135deg, ${project.color}, ${project.color}40, transparent, ${project.color}40, ${project.color})`,
                  animationDelay: `${i * 0.15}s`,
                }}
              >
                <div
                  className="relative h-full p-6"
                  style={{ background: "#120028" }}
                >
                  {/* Image placeholder */}
                  <div
                    className="mb-5 flex h-40 items-center justify-center overflow-hidden"
                    style={{
                      background: `linear-gradient(135deg, ${project.color}15, #1a003360)`,
                      border: `1px solid ${project.color}25`,
                    }}
                  >
                    <div
                      className="text-4xl font-bold"
                      style={{
                        fontFamily: "var(--font-righteous)",
                        color: `${project.color}50`,
                        textShadow: `0 0 30px ${project.color}30`,
                      }}
                    >
                      {project.title
                        .split(" ")
                        .map((w) => w[0])
                        .join("")}
                    </div>
                  </div>

                  <h3
                    className="mb-3 text-xl font-bold"
                    style={{
                      fontFamily: "var(--font-righteous)",
                      color: project.color,
                      textShadow: `0 0 10px ${project.color}, 0 0 20px ${project.color}50`,
                    }}
                  >
                    {project.title}
                  </h3>

                  <p
                    className="mb-5 text-sm leading-relaxed"
                    style={{ fontFamily: "var(--font-poppins)", color: "#b0a0c8" }}
                  >
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full px-3 py-1 text-xs font-semibold"
                        style={{
                          fontFamily: "var(--font-poppins)",
                          color: project.color,
                          background: `${project.color}15`,
                          border: `1px solid ${project.color}40`,
                          textShadow: `0 0 6px ${project.color}80`,
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Scan line overlay */}
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background: "linear-gradient(transparent 50%, rgba(0,0,0,0.08) 50%)",
                      backgroundSize: "100% 4px",
                    }}
                    aria-hidden="true"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* ─────────────────────── SERVICES ─────────────────────── */}
      <SectionWrapper id="services" className="py-24">
        {/* Thin horizontal line background pattern */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: `repeating-linear-gradient(
              0deg,
              transparent,
              transparent 8px,
              rgba(185,103,255,0.03) 8px,
              rgba(185,103,255,0.03) 9px
            )`,
          }}
          aria-hidden="true"
        />
        <StarField count={30} />

        <div className="relative z-10 mx-auto max-w-5xl px-6">
          <h2
            className="animate-fade-up mb-4 text-center text-4xl font-bold md:text-5xl"
            style={{ fontFamily: "var(--font-righteous)" }}
          >
            <ChromeText>FREQUENCIES</ChromeText>
          </h2>
          <p
            className="animate-fade-up mx-auto mb-16 max-w-md text-center text-sm"
            style={{
              fontFamily: "var(--font-poppins)",
              color: "#9080a8",
              animationDelay: "0.1s",
            }}
          >
            Tune into the right channel for your AI needs. Each frequency delivers a specialized signal.
          </p>

          <div className="grid gap-6 sm:grid-cols-2">
            {services.map((svc, i) => (
              <ChannelCard
                key={svc.channel}
                channel={svc.channel}
                title={svc.title}
                description={svc.description}
                color={svc.color}
                style={{ animationDelay: `${i * 0.15}s` }}
              />
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* ─────────────────────── NEWSLETTER ─────────────────────── */}
      <SectionWrapper id="newsletter" className="py-24">
        <VHSLines opacity={0.03} />

        <div className="relative z-10 mx-auto max-w-2xl px-6 text-center">
          <h2
            className="animate-fade-up mb-2 text-4xl font-bold md:text-5xl"
            style={{ fontFamily: "var(--font-righteous)" }}
          >
            <NeonText color="#01cdfe">TUNE IN</NeonText>
          </h2>
          <p
            className="animate-fade-up mb-12 text-sm"
            style={{
              fontFamily: "var(--font-poppins)",
              color: "#9080a8",
              animationDelay: "0.1s",
            }}
          >
            Subscribe to the signal. Weekly AI insights, project updates, and future transmissions.
          </p>

          {/* Retro radio/TV frequency dial */}
          <div
            className="animate-fade-up mx-auto mb-10 max-w-md"
            style={{ animationDelay: "0.2s" }}
          >
            <div
              className="relative overflow-hidden border-2 p-8"
              style={{
                background: "rgba(26,0,51,0.8)",
                borderColor: "#01cdfe40",
                boxShadow: "0 0 30px #01cdfe20, inset 0 0 20px #01cdfe10",
              }}
            >
              {/* Frequency dial decoration */}
              <div className="mb-6 flex items-center justify-between">
                <span
                  className="text-xs tracking-widest"
                  style={{ fontFamily: "var(--font-righteous)", color: "#fffb96" }}
                >
                  FM 88.5
                </span>
                <div className="flex gap-1">
                  {[...Array(12)].map((_, i) => (
                    <div
                      key={i}
                      style={{
                        width: 2,
                        height: i % 3 === 0 ? 16 : 10,
                        background: i < 7 ? "#01cdfe" : "#01cdfe40",
                      }}
                    />
                  ))}
                </div>
                <span
                  className="text-xs tracking-widest"
                  style={{ fontFamily: "var(--font-righteous)", color: "#fffb96" }}
                >
                  108.0
                </span>
              </div>

              {/* Frequency indicator line */}
              <div className="relative mb-8 h-[2px] w-full" style={{ background: "#01cdfe20" }}>
                <div
                  className="absolute top-1/2 h-4 w-4 -translate-y-1/2 rounded-full"
                  style={{
                    left: "62%",
                    background: "#01cdfe",
                    boxShadow: "0 0 10px #01cdfe, 0 0 20px #01cdfe80",
                  }}
                />
              </div>

              {/* Email input */}
              <div className="flex flex-col gap-3 sm:flex-row">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="flex-1 border-2 bg-transparent px-4 py-3 text-sm outline-none transition-all duration-300 placeholder:text-[#5a4a70] focus:shadow-[0_0_15px_#01cdfe40]"
                  style={{
                    fontFamily: "var(--font-poppins)",
                    color: "#e0d0f0",
                    borderColor: "#01cdfe50",
                  }}
                />
                <button
                  className="px-6 py-3 text-sm font-bold uppercase tracking-widest transition-all duration-300"
                  style={{
                    fontFamily: "var(--font-poppins)",
                    color: "#1a0033",
                    background: "linear-gradient(90deg, #ff71ce, #b967ff)",
                    textShadow: "none",
                  }}
                >
                  Subscribe
                </button>
              </div>

              {/* Scan lines */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background: "linear-gradient(transparent 50%, rgba(0,0,0,0.1) 50%)",
                  backgroundSize: "100% 4px",
                }}
                aria-hidden="true"
              />
            </div>
          </div>

          {/* Decorative VHS/Cassette tape outline */}
          <div
            className="animate-fade-up mx-auto flex max-w-xs items-center justify-center"
            style={{ animationDelay: "0.4s" }}
          >
            <svg viewBox="0 0 200 100" className="w-48" style={{ opacity: 0.2 }} aria-hidden="true">
              {/* Cassette body */}
              <rect
                x="5"
                y="10"
                width="190"
                height="80"
                rx="8"
                fill="none"
                stroke="#ff71ce"
                strokeWidth="1.5"
              />
              {/* Label area */}
              <rect
                x="25"
                y="18"
                width="150"
                height="40"
                rx="3"
                fill="none"
                stroke="#b967ff"
                strokeWidth="1"
              />
              {/* Spools */}
              <circle cx="70" cy="70" r="12" fill="none" stroke="#01cdfe" strokeWidth="1" />
              <circle cx="130" cy="70" r="12" fill="none" stroke="#01cdfe" strokeWidth="1" />
              <circle cx="70" cy="70" r="5" fill="none" stroke="#01cdfe" strokeWidth="0.8" />
              <circle cx="130" cy="70" r="5" fill="none" stroke="#01cdfe" strokeWidth="0.8" />
              {/* Tape window */}
              <rect
                x="78"
                y="62"
                width="44"
                height="16"
                rx="2"
                fill="none"
                stroke="#05ffa1"
                strokeWidth="0.8"
              />
              {/* Screw holes */}
              <circle cx="20" cy="25" r="2" fill="none" stroke="#fffb96" strokeWidth="0.5" />
              <circle cx="180" cy="25" r="2" fill="none" stroke="#fffb96" strokeWidth="0.5" />
              {/* Label text */}
              <text
                x="100"
                y="35"
                textAnchor="middle"
                fill="#ff71ce"
                style={{ fontSize: "7px", fontFamily: "var(--font-righteous)" }}
              >
                METHKAL AI WEEKLY
              </text>
              <text
                x="100"
                y="48"
                textAnchor="middle"
                fill="#b967ff"
                style={{ fontSize: "5px", fontFamily: "var(--font-poppins)" }}
              >
                SIDE A - INSIGHTS & BUILDS
              </text>
            </svg>
          </div>
        </div>
      </SectionWrapper>

      {/* ─────────────────────── CONTACT / FOOTER ─────────────────────── */}
      <SectionWrapper id="contact" className="pb-8 pt-24">
        <StarField count={25} />

        <div className="relative z-10 mx-auto max-w-4xl px-6">
          {/* Terminal-style contact section */}
          <div
            className="animate-fade-up mx-auto mb-16 max-w-2xl overflow-hidden border"
            style={{
              borderColor: "#05ffa140",
              boxShadow: "0 0 30px #05ffa115",
            }}
          >
            {/* Windows 95 style title bar */}
            <div
              className="flex items-center justify-between px-3 py-1.5"
              style={{ background: "linear-gradient(90deg, #1a0033, #2a0055, #1a0033)" }}
            >
              <div className="flex items-center gap-2">
                <div
                  className="h-3 w-3"
                  style={{ background: "#05ffa1", boxShadow: "0 0 6px #05ffa1" }}
                />
                <span
                  className="text-xs font-bold"
                  style={{ fontFamily: "var(--font-poppins)", color: "#05ffa1" }}
                >
                  contact.exe
                </span>
              </div>
              <div className="flex gap-1.5">
                <div className="h-3 w-3 border" style={{ borderColor: "#05ffa140" }} />
                <div className="h-3 w-3 border" style={{ borderColor: "#05ffa140" }} />
                <div className="flex h-3 w-3 items-center justify-center border" style={{ borderColor: "#05ffa140" }}>
                  <span className="text-[8px]" style={{ color: "#05ffa1" }}>x</span>
                </div>
              </div>
            </div>

            {/* Terminal body */}
            <div className="p-6" style={{ background: "rgba(10,0,20,0.9)" }}>
              <div
                className="mb-4 text-sm"
                style={{ fontFamily: "var(--font-poppins)", color: "#05ffa1" }}
              >
                <span style={{ color: "#b967ff" }}>C:\METHKAL&gt;</span> contact --info
              </div>
              <div
                className="space-y-2 text-sm"
                style={{ fontFamily: "var(--font-poppins)", color: "#c0b0d8" }}
              >
                <p>
                  <span style={{ color: "#01cdfe" }}>STATUS:</span>{" "}
                  <span style={{ color: "#05ffa1" }}>ONLINE</span> - Available for consulting & projects
                </p>
                <p>
                  <span style={{ color: "#01cdfe" }}>LOCATION:</span> Remote / Worldwide
                </p>
                <p>
                  <span style={{ color: "#01cdfe" }}>RESPONSE_TIME:</span> ~24 hours
                </p>
                <p>
                  <span style={{ color: "#01cdfe" }}>SPECIALIZATION:</span> AI Products, LLMs, ML Systems
                </p>
              </div>
              <div
                className="mt-4 text-sm"
                style={{ fontFamily: "var(--font-poppins)", color: "#05ffa1" }}
              >
                <span style={{ color: "#b967ff" }}>C:\METHKAL&gt;</span>{" "}
                <span className="animate-blink inline-block" style={{ color: "#05ffa1" }}>
                  _
                </span>
              </div>
            </div>
          </div>

          {/* Social links as neon signs */}
          <div className="animate-fade-up mb-20 flex flex-wrap items-center justify-center gap-8">
            {socials.map((s) => (
              <a
                key={s.name}
                href={s.href}
                className="text-lg font-bold uppercase tracking-wider transition-all duration-300"
                style={{
                  fontFamily: "var(--font-righteous)",
                  color: s.color,
                  textShadow: `0 0 7px ${s.color}, 0 0 10px ${s.color}, 0 0 21px ${s.color}`,
                }}
              >
                {s.name}
              </a>
            ))}
          </div>
        </div>

        {/* Footer */}
        <footer className="relative border-t" style={{ borderColor: "#ff71ce20" }}>
          {/* Neon line */}
          <div
            className="absolute -top-[1px] left-0 right-0 h-[2px]"
            style={{
              background: "linear-gradient(90deg, transparent, #ff71ce, #01cdfe, #05ffa1, #b967ff, transparent)",
              boxShadow: "0 0 10px #ff71ce60, 0 0 20px #01cdfe40",
            }}
          />

          {/* Palm tree silhouettes */}
          <div className="relative overflow-hidden py-10">
            <PalmTreeSVG
              className="absolute -bottom-2 left-8 h-40 w-auto"
              color="#ff71ce"
              style={{ opacity: 0.06 }}
            />
            <PalmTreeSVG
              className="absolute -bottom-2 left-32 h-32 w-auto"
              color="#b967ff"
              style={{ opacity: 0.04, transform: "scaleX(-1)" }}
            />
            <PalmTreeSVG
              className="absolute -bottom-2 right-8 h-36 w-auto"
              color="#01cdfe"
              style={{ opacity: 0.05, transform: "scaleX(-1)" }}
            />
            <PalmTreeSVG
              className="absolute -bottom-2 right-28 h-28 w-auto"
              color="#05ffa1"
              style={{ opacity: 0.04 }}
            />

            <div className="relative z-10 flex flex-col items-center gap-4 text-center">
              <div
                className="text-sm"
                style={{
                  fontFamily: "var(--font-righteous)",
                  color: "#ff71ce",
                  textShadow: "0 0 10px #ff71ce60",
                }}
              >
                METHKAL
              </div>

              <p
                className="text-xs"
                style={{ fontFamily: "var(--font-poppins)", color: "#6a5a80" }}
              >
                &copy; {new Date().getFullYear()} Methkal. All rights reserved.
              </p>

              <p
                className="text-[10px] uppercase tracking-[0.3em]"
                style={{ fontFamily: "var(--font-poppins)", color: "#3a2a50" }}
              >
                Established 2024
              </p>

              {/* Small Windows 95 style decoration */}
              <div
                className="mt-2 flex items-center gap-2 border px-3 py-1"
                style={{
                  borderColor: "#b967ff20",
                  background: "rgba(26,0,51,0.5)",
                }}
              >
                <div className="flex gap-1">
                  <div className="h-2 w-2" style={{ background: "#ff71ce30" }} />
                  <div className="h-2 w-2" style={{ background: "#01cdfe30" }} />
                  <div className="h-2 w-2" style={{ background: "#05ffa130" }} />
                </div>
                <span
                  className="text-[9px] uppercase tracking-widest"
                  style={{ fontFamily: "var(--font-poppins)", color: "#5a4a70" }}
                >
                  Built with Next.js & AI
                </span>
              </div>
            </div>
          </div>
        </footer>
      </SectionWrapper>
    </main>
  );
}
