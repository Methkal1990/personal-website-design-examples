import Link from "next/link";

/* ─────────── Palette ─────────── */
const C = {
  emerald: "#1a3a2a",
  gold: "#c19a6b",
  ruby: "#8b1a1a",
  midnight: "#0d2137",
  parchment: "#f4ead5",
  goldLight: "#d4b896",
  goldDark: "#a07d50",
  emeraldLight: "#264d3a",
  rubyLight: "#a52a2a",
};

/* ─────────── Helper Components ─────────── */

/** 8-pointed star built from two overlapping rotated squares */
function GeometricStar({
  size = 40,
  color = C.gold,
  className = "",
  style,
}: {
  size?: number;
  color?: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  const inner = size * 0.75;
  return (
    <div
      className={`relative flex-shrink-0 ${className}`}
      style={{ width: size, height: size, ...style }}
    >
      <div
        className="absolute inset-0 m-auto"
        style={{
          width: inner,
          height: inner,
          backgroundColor: color,
          transform: "rotate(0deg)",
        }}
      />
      <div
        className="absolute inset-0 m-auto"
        style={{
          width: inner,
          height: inner,
          backgroundColor: color,
          transform: "rotate(45deg)",
        }}
      />
    </div>
  );
}

/** Pointed / ogee arch frame for card containers */
function ArchFrame({
  children,
  className = "",
  style,
  borderColor = C.gold,
  bgColor = "transparent",
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  borderColor?: string;
  bgColor?: string;
}) {
  return (
    <div className={`relative ${className}`} style={style}>
      {/* Arch top */}
      <div
        className="mx-auto"
        style={{
          width: "80%",
          height: 60,
          borderLeft: `2px solid ${borderColor}`,
          borderRight: `2px solid ${borderColor}`,
          borderTop: `2px solid ${borderColor}`,
          borderRadius: "50% 50% 0 0",
          backgroundColor: bgColor,
        }}
      />
      {/* Body */}
      <div
        style={{
          width: "80%",
          margin: "0 auto",
          borderLeft: `2px solid ${borderColor}`,
          borderRight: `2px solid ${borderColor}`,
          borderBottom: `2px solid ${borderColor}`,
          backgroundColor: bgColor,
          marginTop: -1,
        }}
      >
        {children}
      </div>
    </div>
  );
}

/** Repeating geometric tile pattern background via CSS gradients */
function TilePattern({
  opacity = 0.08,
  color = C.gold,
  className = "",
  style,
}: {
  opacity?: number;
  color?: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={`absolute inset-0 pointer-events-none ${className}`}
      style={{
        opacity,
        backgroundImage: `
          repeating-linear-gradient(0deg, ${color} 0px, ${color} 1px, transparent 1px, transparent 40px),
          repeating-linear-gradient(90deg, ${color} 0px, ${color} 1px, transparent 1px, transparent 40px),
          repeating-linear-gradient(45deg, ${color} 0px, ${color} 1px, transparent 1px, transparent 28px),
          repeating-linear-gradient(-45deg, ${color} 0px, ${color} 1px, transparent 1px, transparent 28px)
        `,
        backgroundSize: "40px 40px, 40px 40px, 28px 28px, 28px 28px",
        ...style,
      }}
    />
  );
}

/** Ornate corner decoration using CSS borders */
function OrnateCorner({
  position,
  size = 28,
  color = C.gold,
  style,
}: {
  position: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  size?: number;
  color?: string;
  style?: React.CSSProperties;
}) {
  const posMap: Record<string, React.CSSProperties> = {
    "top-left": { top: 0, left: 0, borderTop: `3px solid ${color}`, borderLeft: `3px solid ${color}` },
    "top-right": { top: 0, right: 0, borderTop: `3px solid ${color}`, borderRight: `3px solid ${color}` },
    "bottom-left": { bottom: 0, left: 0, borderBottom: `3px solid ${color}`, borderLeft: `3px solid ${color}` },
    "bottom-right": { bottom: 0, right: 0, borderBottom: `3px solid ${color}`, borderRight: `3px solid ${color}` },
  };
  return (
    <div
      className="absolute pointer-events-none"
      style={{ width: size, height: size, ...posMap[position], ...style }}
    />
  );
}

/** Image placeholder with gold border and emerald fill */
function Placeholder({
  width = 120,
  height = 120,
  label = "",
  className = "",
  style,
}: {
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
        backgroundColor: C.emerald,
        border: `3px solid ${C.gold}`,
        boxShadow: `0 0 0 1px ${C.goldDark}, inset 0 0 20px rgba(193,154,107,0.15)`,
        ...style,
      }}
    >
      {label && (
        <span
          style={{
            fontFamily: "var(--font-amiri)",
            color: C.gold,
            fontSize: 14,
            textAlign: "center",
            padding: 8,
          }}
        >
          {label}
        </span>
      )}
    </div>
  );
}

/** Geometric horizontal divider with star in center */
function GeometricDivider({
  color = C.gold,
  className = "",
  style,
}: {
  color?: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={`flex items-center justify-center gap-3 ${className}`}
      style={style}
    >
      <div style={{ flex: 1, height: 1, background: `linear-gradient(to right, transparent, ${color})` }} />
      <GeometricStar size={20} color={color} />
      <div style={{ flex: 1, height: 1, background: `linear-gradient(to left, transparent, ${color})` }} />
    </div>
  );
}

/** Repeating geometric border strip */
function GeometricBorder({
  color = C.gold,
  height = 12,
  className = "",
  style,
}: {
  color?: string;
  height?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={className}
      style={{
        width: "100%",
        height,
        backgroundImage: `
          repeating-linear-gradient(
            90deg,
            ${color} 0px,
            ${color} 6px,
            transparent 6px,
            transparent 12px
          ),
          repeating-linear-gradient(
            90deg,
            transparent 0px,
            transparent 3px,
            ${color} 3px,
            ${color} 9px,
            transparent 9px,
            transparent 12px
          )
        `,
        backgroundSize: `12px ${height / 2}px`,
        backgroundPosition: `0 0, 0 ${height / 2}px`,
        opacity: 0.5,
        ...style,
      }}
    />
  );
}

/** Octagonal frame for stat or service items */
function OctagonFrame({
  children,
  size = 130,
  borderColor = C.gold,
  bgColor = "transparent",
  className = "",
  style,
}: {
  children: React.ReactNode;
  size?: number;
  borderColor?: string;
  bgColor?: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  const clip = "polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)";
  return (
    <div
      className={`relative flex items-center justify-center ${className}`}
      style={{ width: size, height: size, ...style }}
    >
      {/* Outer border octagon */}
      <div
        className="absolute inset-0"
        style={{ clipPath: clip, backgroundColor: borderColor }}
      />
      {/* Inner fill */}
      <div
        className="absolute flex items-center justify-center"
        style={{
          inset: 3,
          clipPath: clip,
          backgroundColor: bgColor,
        }}
      >
        {children}
      </div>
    </div>
  );
}

/* ─────────── Page ─────────── */

export default function MoroccanPage() {
  return (
    <main
      style={{
        fontFamily: "var(--font-lato), sans-serif",
        color: C.parchment,
        overflowX: "hidden",
      }}
    >
      {/* ── Back Link ── */}
      <div className="fixed top-4 left-4 z-50">
        <Link
          href="/"
          className="flex items-center gap-2 px-4 py-2 text-sm transition-all duration-300 hover:opacity-80"
          style={{
            fontFamily: "var(--font-lato)",
            color: C.gold,
            backgroundColor: `${C.emerald}ee`,
            border: `1px solid ${C.gold}44`,
            backdropFilter: "blur(8px)",
          }}
        >
          <span style={{ fontSize: 18 }}>&larr;</span> Back
        </Link>
      </div>

      {/* ================================================================ */}
      {/* SECTION 1 — HERO                                                 */}
      {/* ================================================================ */}
      <section
        className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
        style={{ backgroundColor: C.emerald }}
      >
        {/* Tile pattern background */}
        <TilePattern opacity={0.06} color={C.gold} className="animate-tile-pulse" />

        {/* Warm radial glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(ellipse at center 40%, ${C.gold}12 0%, transparent 60%)`,
          }}
        />

        {/* Geometric stars scattered */}
        <div className="absolute top-20 left-[10%] animate-float opacity-40">
          <GeometricStar size={50} color={C.gold} />
        </div>
        <div className="absolute top-32 right-[12%] animate-float opacity-30" style={{ animationDelay: "2s" }}>
          <GeometricStar size={35} color={C.gold} />
        </div>
        <div className="absolute bottom-40 left-[20%] animate-float opacity-25" style={{ animationDelay: "4s" }}>
          <GeometricStar size={28} color={C.gold} />
        </div>
        <div className="absolute bottom-32 right-[18%] animate-float opacity-35" style={{ animationDelay: "1s" }}>
          <GeometricStar size={42} color={C.gold} />
        </div>

        {/* Main content */}
        <div className="relative z-10 flex flex-col items-center text-center px-6 animate-fade-up">
          {/* Small star above */}
          <GeometricStar size={24} color={C.gold} className="mb-6 opacity-70" />

          {/* Arch frame around name */}
          <div className="relative mb-4">
            {/* Decorative arch */}
            <div
              className="absolute -inset-x-12 -top-10"
              style={{
                height: 100,
                borderLeft: `2px solid ${C.gold}55`,
                borderRight: `2px solid ${C.gold}55`,
                borderTop: `2px solid ${C.gold}55`,
                borderRadius: "50% 50% 0 0",
              }}
            />
            {/* Flanking stars */}
            <div className="flex items-center gap-8">
              <GeometricStar size={32} color={C.gold} className="opacity-60" />
              <h1
                className="text-6xl md:text-8xl lg:text-9xl tracking-wider"
                style={{
                  fontFamily: "var(--font-amiri)",
                  color: C.gold,
                  textShadow: `0 0 40px ${C.gold}33, 0 2px 4px rgba(0,0,0,0.4)`,
                  letterSpacing: "0.15em",
                }}
              >
                METHKAL
              </h1>
              <GeometricStar size={32} color={C.gold} className="opacity-60" />
            </div>
          </div>

          {/* Subtitle */}
          <p
            className="text-lg md:text-xl mb-2 tracking-widest uppercase opacity-80"
            style={{
              fontFamily: "var(--font-lato)",
              color: C.parchment,
              letterSpacing: "0.3em",
            }}
          >
            Software Engineer & AI Consultant
          </p>

          <GeometricDivider color={`${C.gold}88`} className="w-64 my-6" />

          <p
            className="max-w-md text-sm opacity-70 mb-10"
            style={{ fontFamily: "var(--font-lato)", color: C.parchment, lineHeight: 1.8 }}
          >
            Building intelligent systems. Empowering businesses with AI.
            Exploring the frontier of artificial intelligence.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="#projects"
              className="px-8 py-3 text-sm uppercase tracking-widest transition-all duration-300 hover:scale-105"
              style={{
                fontFamily: "var(--font-lato)",
                color: C.gold,
                border: `2px solid ${C.gold}`,
                boxShadow: `0 0 0 1px ${C.goldDark}44, inset 0 0 20px ${C.gold}11`,
                letterSpacing: "0.2em",
              }}
            >
              View Works
            </a>
            <a
              href="#contact"
              className="px-8 py-3 text-sm uppercase tracking-widest transition-all duration-300 hover:scale-105"
              style={{
                fontFamily: "var(--font-lato)",
                color: C.emerald,
                backgroundColor: C.gold,
                border: `2px solid ${C.gold}`,
                letterSpacing: "0.2em",
              }}
            >
              Get In Touch
            </a>
          </div>
        </div>

        {/* Bottom geometric border */}
        <div className="absolute bottom-0 left-0 right-0">
          <GeometricBorder color={C.gold} height={16} />
        </div>
      </section>

      {/* ================================================================ */}
      {/* SECTION 2 — ABOUT                                                */}
      {/* ================================================================ */}
      <section
        className="relative py-24 px-6 overflow-hidden"
        style={{ backgroundColor: C.parchment, color: C.emerald }}
      >
        <TilePattern opacity={0.04} color={C.emerald} />

        {/* Warm ambient glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(ellipse at 30% 50%, ${C.gold}18 0%, transparent 50%)`,
          }}
        />

        <div className="relative z-10 max-w-4xl mx-auto">
          {/* Section heading */}
          <div className="text-center mb-16 animate-fade-up">
            <GeometricStar size={28} color={C.gold} className="mx-auto mb-4" />
            <h2
              className="text-4xl md:text-5xl mb-3"
              style={{ fontFamily: "var(--font-amiri)", color: C.emerald }}
            >
              About
            </h2>
            <GeometricDivider color={C.gold} className="w-48 mx-auto" />
          </div>

          {/* Arch-framed content */}
          <ArchFrame
            bgColor={`${C.parchment}`}
            borderColor={C.gold}
            className="animate-fade-up"
            style={{ animationDelay: "0.2s" }}
          >
            <div className="p-8 md:p-12">
              <div className="flex flex-col md:flex-row gap-10 items-start">
                {/* Profile placeholder with ornate frame */}
                <div className="flex-shrink-0 mx-auto md:mx-0">
                  <div className="relative">
                    <Placeholder
                      width={160}
                      height={180}
                      label="M"
                      style={{
                        fontSize: 48,
                        borderWidth: 4,
                        boxShadow: `0 0 0 2px ${C.goldDark}, 0 0 0 6px ${C.gold}33, 0 0 30px ${C.gold}22`,
                      }}
                    />
                    <OrnateCorner position="top-left" color={C.gold} size={20} />
                    <OrnateCorner position="top-right" color={C.gold} size={20} />
                    <OrnateCorner position="bottom-left" color={C.gold} size={20} />
                    <OrnateCorner position="bottom-right" color={C.gold} size={20} />
                  </div>
                </div>

                {/* Bio text */}
                <div style={{ lineHeight: 1.9, color: C.emerald }}>
                  <p className="mb-4 text-base md:text-lg">
                    <span
                      className="float-left mr-3 text-5xl leading-none"
                      style={{
                        fontFamily: "var(--font-amiri)",
                        color: C.gold,
                        textShadow: `1px 1px 0 ${C.goldDark}`,
                      }}
                    >
                      M
                    </span>
                    ethkal is a Software Engineer and AI Consultant passionate about
                    artificial intelligence and its transformative potential. With deep
                    expertise in building AI-powered products, Methkal helps businesses
                    navigate and leverage the rapidly evolving landscape of machine
                    learning and intelligent systems.
                  </p>
                  <p className="mb-4 text-base opacity-85">
                    From running a popular newsletter that distills the latest AI
                    breakthroughs to providing hands-on consultancy services, Methkal
                    bridges the gap between cutting-edge research and practical
                    business applications. Each project is crafted with precision,
                    cultural awareness, and a deep commitment to quality.
                  </p>
                  <p className="text-base opacity-85">
                    Whether building intelligent chatbots, recommendation engines,
                    or full-stack AI platforms, the mission remains the same:
                    empower people and organizations through the thoughtful
                    application of artificial intelligence.
                  </p>
                </div>
              </div>

              {/* Gold divider */}
              <GeometricDivider color={C.gold} className="my-10" />

              {/* Stats in octagonal frames */}
              <div className="flex flex-wrap justify-center gap-8">
                {[
                  { value: "50+", label: "Projects" },
                  { value: "5K+", label: "Subscribers" },
                  { value: "30+", label: "Clients" },
                  { value: "8+", label: "Years Exp." },
                ].map((stat) => (
                  <div key={stat.label} className="flex flex-col items-center">
                    <OctagonFrame
                      size={100}
                      borderColor={C.gold}
                      bgColor={C.emerald}
                    >
                      <span
                        className="text-2xl font-bold"
                        style={{ fontFamily: "var(--font-amiri)", color: C.gold }}
                      >
                        {stat.value}
                      </span>
                    </OctagonFrame>
                    <span
                      className="mt-3 text-xs uppercase tracking-widest"
                      style={{ fontFamily: "var(--font-lato)", color: C.emerald, letterSpacing: "0.15em" }}
                    >
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </ArchFrame>
        </div>
      </section>

      {/* ================================================================ */}
      {/* SECTION 3 — PROJECTS                                             */}
      {/* ================================================================ */}
      <section
        id="projects"
        className="relative py-24 px-6 overflow-hidden"
        style={{ backgroundColor: C.midnight }}
      >
        <TilePattern opacity={0.05} color={C.gold} className="animate-tile-pulse" />

        {/* Ambient glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(ellipse at 70% 30%, ${C.gold}0d 0%, transparent 55%),
                         radial-gradient(ellipse at 20% 80%, ${C.ruby}0a 0%, transparent 50%)`,
          }}
        />

        <div className="relative z-10 max-w-6xl mx-auto">
          {/* Heading */}
          <div className="text-center mb-16 animate-fade-up">
            <GeometricStar size={28} color={C.gold} className="mx-auto mb-4" />
            <h2
              className="text-4xl md:text-5xl mb-3"
              style={{ fontFamily: "var(--font-amiri)", color: C.gold }}
            >
              Selected Works
            </h2>
            <div className="flex justify-center">
              <div
                className="w-64 h-0.5 mt-2"
                style={{
                  background: `linear-gradient(to right, transparent, ${C.gold}, transparent)`,
                }}
              />
            </div>
            <p
              className="mt-4 text-sm opacity-60"
              style={{ fontFamily: "var(--font-lato)", color: C.parchment }}
            >
              A curated collection of AI-powered products and platforms
            </p>
          </div>

          {/* Project cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {[
              {
                title: "AI Newsletter Platform",
                desc: "A comprehensive newsletter system delivering curated AI insights, research summaries, and industry analysis to thousands of subscribers weekly.",
                tags: ["Next.js", "GPT-4", "Resend", "MDX"],
              },
              {
                title: "Smart Business Consultant",
                desc: "An AI-powered consultancy tool that analyzes business data, identifies growth opportunities, and generates actionable strategy recommendations.",
                tags: ["Python", "LangChain", "RAG", "FastAPI"],
              },
              {
                title: "Conversational AI Engine",
                desc: "A sophisticated chatbot framework capable of multi-turn reasoning, context retention, and seamless integration with enterprise knowledge bases.",
                tags: ["Transformers", "Redis", "WebSocket", "React"],
              },
              {
                title: "Predictive Analytics Suite",
                desc: "End-to-end machine learning pipeline for demand forecasting, customer segmentation, and anomaly detection across various industries.",
                tags: ["PyTorch", "Airflow", "PostgreSQL", "Docker"],
              },
            ].map((project, i) => (
              <div
                key={project.title}
                className="animate-fade-up"
                style={{ animationDelay: `${i * 0.15}s` }}
              >
                <ArchFrame borderColor={C.gold} bgColor={`${C.midnight}cc`}>
                  <div className="relative p-6">
                    <OrnateCorner position="top-left" color={C.gold} size={16} />
                    <OrnateCorner position="top-right" color={C.gold} size={16} />
                    <OrnateCorner position="bottom-left" color={C.gold} size={16} />
                    <OrnateCorner position="bottom-right" color={C.gold} size={16} />

                    {/* Project image placeholder */}
                    <Placeholder
                      width={undefined as unknown as number}
                      height={140}
                      label={project.title}
                      className="w-full mb-5"
                      style={{ width: "100%" }}
                    />

                    {/* Title */}
                    <h3
                      className="text-xl mb-3"
                      style={{ fontFamily: "var(--font-amiri)", color: C.gold }}
                    >
                      {project.title}
                    </h3>

                    {/* Description */}
                    <p
                      className="text-sm mb-5 opacity-75 leading-relaxed"
                      style={{ fontFamily: "var(--font-lato)", color: C.parchment }}
                    >
                      {project.desc}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs px-3 py-1 tracking-wide"
                          style={{
                            fontFamily: "var(--font-lato)",
                            color: C.gold,
                            border: `1px solid ${C.gold}55`,
                            backgroundColor: `${C.gold}11`,
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </ArchFrame>

                {/* Star divider below each card (except last pair) */}
                {i < 2 && (
                  <div className="flex justify-center mt-6 md:hidden">
                    <GeometricStar size={18} color={`${C.gold}55`} />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Bottom star row */}
          <div className="flex justify-center gap-4 mt-14">
            <GeometricStar size={12} color={`${C.gold}44`} />
            <GeometricStar size={16} color={`${C.gold}66`} />
            <GeometricStar size={20} color={C.gold} />
            <GeometricStar size={16} color={`${C.gold}66`} />
            <GeometricStar size={12} color={`${C.gold}44`} />
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* SECTION 4 — SERVICES                                             */}
      {/* ================================================================ */}
      <section
        className="relative py-24 px-6 overflow-hidden"
        style={{ backgroundColor: C.emerald }}
      >
        <TilePattern opacity={0.05} color={C.gold} />

        {/* Ambient glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(ellipse at 50% 50%, ${C.gold}0d 0%, transparent 60%)`,
          }}
        />

        <div className="relative z-10 max-w-5xl mx-auto">
          {/* Heading */}
          <div className="text-center mb-16 animate-fade-up">
            <GeometricStar size={28} color={C.gold} className="mx-auto mb-4" />
            <h2
              className="text-4xl md:text-5xl mb-3"
              style={{ fontFamily: "var(--font-amiri)", color: C.gold }}
            >
              Services
            </h2>
            <GeometricDivider color={C.gold} className="w-48 mx-auto mt-2" />
          </div>

          {/* 2x2 Service grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {[
              {
                title: "AI Consulting",
                desc: "Strategic guidance on integrating artificial intelligence into your business processes. From opportunity identification to implementation roadmaps.",
                icon: "C",
              },
              {
                title: "Custom AI Development",
                desc: "End-to-end development of bespoke AI solutions tailored to your specific needs. Chatbots, recommendation systems, predictive models, and more.",
                icon: "D",
              },
              {
                title: "Newsletter & Content",
                desc: "Curated AI insights delivered to your inbox. Stay ahead of the curve with weekly analysis of breakthroughs, tools, and industry trends.",
                icon: "N",
              },
              {
                title: "Technical Training",
                desc: "Workshops and training sessions to upskill your team on AI technologies, prompt engineering, LLM integration, and machine learning fundamentals.",
                icon: "T",
              },
            ].map((service, i) => (
              <div
                key={service.title}
                className="relative animate-fade-up"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div
                  className="relative p-8 transition-all duration-300 hover:scale-[1.02]"
                  style={{
                    border: `1px solid ${C.gold}44`,
                    backgroundColor: `${C.emeraldLight}88`,
                    boxShadow: `inset 0 0 30px ${C.gold}08`,
                  }}
                >
                  <OrnateCorner position="top-left" color={C.gold} size={22} />
                  <OrnateCorner position="top-right" color={C.gold} size={22} />
                  <OrnateCorner position="bottom-left" color={C.gold} size={22} />
                  <OrnateCorner position="bottom-right" color={C.gold} size={22} />

                  {/* Icon in octagonal frame */}
                  <div className="flex justify-center mb-6">
                    <OctagonFrame
                      size={80}
                      borderColor={C.gold}
                      bgColor={C.emerald}
                    >
                      <span
                        className="text-2xl"
                        style={{ fontFamily: "var(--font-amiri)", color: C.gold }}
                      >
                        {service.icon}
                      </span>
                    </OctagonFrame>
                  </div>

                  {/* Service name */}
                  <h3
                    className="text-xl text-center mb-4"
                    style={{ fontFamily: "var(--font-amiri)", color: C.gold }}
                  >
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p
                    className="text-sm text-center opacity-80 leading-relaxed"
                    style={{ fontFamily: "var(--font-lato)", color: C.parchment }}
                  >
                    {service.desc}
                  </p>

                  {/* Gold line at bottom */}
                  <div
                    className="mt-6 mx-auto w-16 h-0.5"
                    style={{
                      background: `linear-gradient(to right, transparent, ${C.gold}, transparent)`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom border */}
        <div className="absolute bottom-0 left-0 right-0">
          <GeometricBorder color={C.gold} height={12} />
        </div>
      </section>

      {/* ================================================================ */}
      {/* SECTION 5 — NEWSLETTER                                           */}
      {/* ================================================================ */}
      <section
        className="relative py-24 px-6 overflow-hidden"
        style={{ backgroundColor: C.ruby }}
      >
        {/* Top geometric border */}
        <div className="absolute top-0 left-0 right-0">
          <GeometricBorder color={C.gold} height={12} />
        </div>

        <TilePattern opacity={0.06} color={C.gold} className="animate-tile-pulse" />

        {/* Warm glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(ellipse at center, ${C.gold}15 0%, transparent 55%)`,
          }}
        />

        <div className="relative z-10 max-w-xl mx-auto text-center">
          {/* Decorative star lantern shape */}
          <div className="flex justify-center mb-6 animate-fade-in">
            <div className="relative">
              <GeometricStar size={60} color={C.gold} />
              <div
                className="absolute inset-0 flex items-center justify-center"
                style={{
                  width: 60,
                  height: 60,
                }}
              >
                <div
                  style={{
                    width: 20,
                    height: 20,
                    backgroundColor: C.ruby,
                    borderRadius: "50%",
                    border: `2px solid ${C.gold}`,
                  }}
                />
              </div>
            </div>
          </div>

          <h2
            className="text-4xl md:text-5xl mb-4 animate-fade-up"
            style={{
              fontFamily: "var(--font-amiri)",
              color: C.gold,
              textShadow: `0 2px 8px rgba(0,0,0,0.3)`,
            }}
          >
            Join Our Circle
          </h2>

          <GeometricDivider color={`${C.gold}88`} className="w-48 mx-auto my-6" />

          <p
            className="text-sm mb-10 opacity-80 leading-relaxed animate-fade-up"
            style={{
              fontFamily: "var(--font-lato)",
              color: C.parchment,
              animationDelay: "0.2s",
            }}
          >
            Receive curated insights on artificial intelligence, product building,
            and the future of technology. Weekly dispatches from the intersection
            of innovation and craft.
          </p>

          {/* Email input + button */}
          <div
            className="flex flex-col sm:flex-row gap-3 animate-fade-up"
            style={{ animationDelay: "0.3s" }}
          >
            <div className="relative flex-1">
              <input
                type="email"
                placeholder="your.email@example.com"
                className="w-full px-5 py-3.5 text-sm outline-none transition-all duration-300 focus:ring-2"
                style={{
                  fontFamily: "var(--font-lato)",
                  backgroundColor: C.parchment,
                  color: C.emerald,
                  border: `2px solid ${C.gold}`,
                  boxShadow: `inset 0 2px 4px rgba(0,0,0,0.1)`,
                }}
              />
            </div>
            <button
              className="px-8 py-3.5 text-sm uppercase tracking-widest transition-all duration-300 hover:scale-105 flex-shrink-0"
              style={{
                fontFamily: "var(--font-lato)",
                backgroundColor: C.emerald,
                color: C.gold,
                border: `2px solid ${C.gold}`,
                letterSpacing: "0.15em",
                boxShadow: `0 4px 12px rgba(0,0,0,0.3)`,
              }}
            >
              Subscribe
            </button>
          </div>

          {/* Decorative stars below */}
          <div className="flex justify-center gap-3 mt-10">
            <GeometricStar size={10} color={`${C.gold}55`} />
            <GeometricStar size={14} color={`${C.gold}77`} />
            <GeometricStar size={10} color={`${C.gold}55`} />
          </div>
        </div>

        {/* Bottom geometric border */}
        <div className="absolute bottom-0 left-0 right-0">
          <GeometricBorder color={C.gold} height={12} />
        </div>
      </section>

      {/* ================================================================ */}
      {/* SECTION 6 — CONTACT / FOOTER                                     */}
      {/* ================================================================ */}
      <section
        id="contact"
        className="relative py-24 px-6 overflow-hidden"
        style={{ backgroundColor: C.midnight }}
      >
        <TilePattern opacity={0.04} color={C.gold} />

        {/* Warm ambient glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(ellipse at 50% 30%, ${C.gold}11 0%, transparent 50%),
                         radial-gradient(ellipse at 30% 80%, ${C.ruby}08 0%, transparent 40%)`,
          }}
        />

        <div className="relative z-10 max-w-4xl mx-auto">
          {/* Heading */}
          <div className="text-center mb-14 animate-fade-up">
            <GeometricStar size={28} color={C.gold} className="mx-auto mb-4" />
            <h2
              className="text-4xl md:text-5xl mb-3"
              style={{ fontFamily: "var(--font-amiri)", color: C.gold }}
            >
              Get In Touch
            </h2>
            <GeometricDivider color={C.gold} className="w-48 mx-auto mt-2" />
          </div>

          {/* Social links in star/ornate frames */}
          <div className="flex flex-wrap justify-center gap-8 mb-14 animate-fade-up" style={{ animationDelay: "0.2s" }}>
            {[
              { name: "Twitter / X", letter: "X" },
              { name: "LinkedIn", letter: "Li" },
              { name: "GitHub", letter: "Gh" },
              { name: "Email", letter: "@" },
            ].map((social) => (
              <div key={social.name} className="flex flex-col items-center gap-3">
                <div className="relative group cursor-pointer transition-transform duration-300 hover:scale-110">
                  {/* Star background */}
                  <GeometricStar size={64} color={C.gold} />
                  {/* Inner circle with letter */}
                  <div
                    className="absolute inset-0 flex items-center justify-center"
                    style={{ width: 64, height: 64 }}
                  >
                    <div
                      className="flex items-center justify-center"
                      style={{
                        width: 30,
                        height: 30,
                        borderRadius: "50%",
                        backgroundColor: C.midnight,
                        border: `1.5px solid ${C.gold}`,
                      }}
                    >
                      <span
                        className="text-xs font-bold"
                        style={{ fontFamily: "var(--font-amiri)", color: C.gold }}
                      >
                        {social.letter}
                      </span>
                    </div>
                  </div>
                </div>
                <span
                  className="text-xs tracking-widest uppercase opacity-70"
                  style={{ fontFamily: "var(--font-lato)", color: C.parchment, letterSpacing: "0.12em" }}
                >
                  {social.name}
                </span>
              </div>
            ))}
          </div>

          {/* Contact info */}
          <div className="text-center mb-14 animate-fade-up" style={{ animationDelay: "0.3s" }}>
            <div
              className="inline-block px-10 py-6 relative"
              style={{
                border: `1px solid ${C.gold}33`,
                backgroundColor: `${C.midnight}cc`,
              }}
            >
              <OrnateCorner position="top-left" color={C.gold} size={18} />
              <OrnateCorner position="top-right" color={C.gold} size={18} />
              <OrnateCorner position="bottom-left" color={C.gold} size={18} />
              <OrnateCorner position="bottom-right" color={C.gold} size={18} />

              <p
                className="text-sm mb-2 opacity-60 uppercase tracking-widest"
                style={{ fontFamily: "var(--font-lato)", color: C.parchment, letterSpacing: "0.2em" }}
              >
                Reach Out
              </p>
              <p
                className="text-lg"
                style={{ fontFamily: "var(--font-amiri)", color: C.gold }}
              >
                hello@methkal.dev
              </p>
              <GeometricDivider color={`${C.gold}55`} className="w-40 mx-auto my-4" />
              <p
                className="text-sm opacity-50"
                style={{ fontFamily: "var(--font-lato)", color: C.parchment }}
              >
                Based in Morocco &mdash; Available Worldwide
              </p>
            </div>
          </div>

          {/* Intricate geometric border */}
          <GeometricBorder color={C.gold} height={16} className="mb-10" />

          {/* Footer */}
          <footer className="text-center animate-fade-in">
            {/* Calligraphic M monogram in star */}
            <div className="flex justify-center mb-6">
              <div className="relative">
                <GeometricStar size={72} color={C.gold} />
                <div
                  className="absolute inset-0 flex items-center justify-center"
                  style={{ width: 72, height: 72 }}
                >
                  <span
                    className="text-3xl"
                    style={{
                      fontFamily: "var(--font-amiri)",
                      color: C.midnight,
                      fontWeight: 700,
                    }}
                  >
                    M
                  </span>
                </div>
              </div>
            </div>

            {/* Ornate line */}
            <div className="flex justify-center items-center gap-3 mb-6">
              <div
                className="w-8 h-px"
                style={{ backgroundColor: `${C.gold}44` }}
              />
              <GeometricStar size={8} color={`${C.gold}66`} />
              <div
                className="w-8 h-px"
                style={{ backgroundColor: `${C.gold}44` }}
              />
              <GeometricStar size={8} color={`${C.gold}66`} />
              <div
                className="w-8 h-px"
                style={{ backgroundColor: `${C.gold}44` }}
              />
            </div>

            <p
              className="text-xs tracking-widest uppercase opacity-50 mb-2"
              style={{
                fontFamily: "var(--font-lato)",
                color: C.parchment,
                letterSpacing: "0.2em",
              }}
            >
              Crafted with care in Morocco
            </p>
            <p
              className="text-xs opacity-40"
              style={{ fontFamily: "var(--font-lato)", color: C.parchment }}
            >
              &copy; {new Date().getFullYear()} Methkal. All rights reserved.
            </p>

            {/* Final decorative row */}
            <div className="flex justify-center gap-2 mt-8">
              <GeometricStar size={8} color={`${C.gold}33`} />
              <GeometricStar size={10} color={`${C.gold}44`} />
              <GeometricStar size={12} color={`${C.gold}55`} />
              <GeometricStar size={14} color={`${C.gold}66`} />
              <GeometricStar size={16} color={C.gold} />
              <GeometricStar size={14} color={`${C.gold}66`} />
              <GeometricStar size={12} color={`${C.gold}55`} />
              <GeometricStar size={10} color={`${C.gold}44`} />
              <GeometricStar size={8} color={`${C.gold}33`} />
            </div>
          </footer>
        </div>
      </section>
    </main>
  );
}
