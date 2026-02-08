import Link from "next/link";

/* ──────────────────────── PALETTE ──────────────────────── */
const C = {
  leather:    "#1c1410",
  cardBg:     "#2a1f15",
  copper:     "#b87333",
  brass:      "#d4a853",
  parchment:  "#f4ead0",
  verdigris:  "#4a6741",
  darkBrass:  "#8b5a2b",
  shadow:     "#0e0b08",
};

const brassGradient = `linear-gradient(135deg, ${C.copper}, ${C.brass}, ${C.copper})`;
const pipeGradient = `linear-gradient(to bottom, ${C.brass}, ${C.copper}, ${C.darkBrass}, ${C.copper}, ${C.brass})`;
const leatherTexture = `repeating-linear-gradient(
  45deg,
  ${C.leather} 0px, ${C.leather} 2px,
  #1e1612 2px, #1e1612 4px
)`;

/* ──────────────────────── HELPER COMPONENTS ──────────────────────── */

/** Rotating gear — circle with teeth (dashed border segments) */
function Gear({
  size = 80,
  color = C.copper,
  reverse = false,
  speed = "10s",
  style,
  className = "",
}: {
  size?: number;
  color?: string;
  reverse?: boolean;
  speed?: string;
  style?: React.CSSProperties;
  className?: string;
}) {
  return (
    <div
      className={`absolute rounded-full animate-spin-gear ${className}`}
      style={{
        width: size,
        height: size,
        border: `${Math.max(3, size / 14)}px dashed ${color}`,
        animationDuration: speed,
        animationDirection: reverse ? "reverse" : "normal",
        boxShadow: `inset 0 0 ${size / 4}px ${C.shadow}, 0 0 ${size / 6}px ${color}44`,
        ...style,
      }}
    >
      {/* Inner hub */}
      <div
        className="absolute rounded-full"
        style={{
          width: size * 0.45,
          height: size * 0.45,
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          background: `radial-gradient(circle, ${C.brass}88 0%, ${C.darkBrass} 70%, ${C.shadow} 100%)`,
          border: `2px solid ${C.copper}`,
        }}
      />
      {/* Center axle */}
      <div
        className="absolute rounded-full"
        style={{
          width: size * 0.14,
          height: size * 0.14,
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          background: `radial-gradient(circle, ${C.brass} 0%, ${C.darkBrass} 100%)`,
          boxShadow: `0 0 4px ${C.shadow}`,
        }}
      />
    </div>
  );
}

/** Brass rivet — small embossed circle */
function Rivet({
  size = 10,
  style,
}: {
  size?: number;
  style?: React.CSSProperties;
}) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        background: `radial-gradient(circle at 35% 35%, ${C.brass}, ${C.copper} 60%, ${C.darkBrass} 100%)`,
        boxShadow: `inset -1px -1px 2px ${C.shadow}88, 0 1px 2px ${C.shadow}66`,
        flexShrink: 0,
        ...style,
      }}
    />
  );
}

/** Pressure gauge — circular stat indicator with needle */
function PressureGauge({
  label,
  value,
  max = 100,
  displayValue,
  style,
}: {
  label: string;
  value: number;
  max?: number;
  displayValue: string;
  style?: React.CSSProperties;
}) {
  const angle = -90 + (value / max) * 180;
  return (
    <div className="flex flex-col items-center gap-2" style={style}>
      <div
        className="relative"
        style={{
          width: 110,
          height: 110,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${C.cardBg} 0%, ${C.shadow} 100%)`,
          border: `4px solid ${C.copper}`,
          boxShadow: `0 0 12px ${C.shadow}, inset 0 0 20px ${C.shadow}88, 0 0 6px ${C.copper}44`,
          overflow: "hidden",
        }}
      >
        {/* Gauge fill arc */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: "50%",
            background: `linear-gradient(90deg, ${C.verdigris}44 0%, ${C.copper}88 ${(value / max) * 100}%, transparent ${(value / max) * 100}%)`,
            borderRadius: "0 0 100px 100px",
          }}
        />
        {/* Tick marks */}
        {[...Array(9)].map((_, i) => (
          <div
            key={i}
            className="absolute"
            style={{
              width: 2,
              height: 8,
              background: C.brass,
              top: "50%",
              left: "50%",
              transformOrigin: "0 0",
              transform: `rotate(${-90 + i * 22.5}deg) translateY(-42px)`,
              opacity: 0.7,
            }}
          />
        ))}
        {/* Needle */}
        <div
          className="absolute"
          style={{
            width: 3,
            height: 40,
            background: `linear-gradient(to top, ${C.brass}, #ff4444)`,
            bottom: "50%",
            left: "50%",
            transformOrigin: "bottom center",
            transform: `translateX(-50%) rotate(${angle}deg)`,
            borderRadius: 2,
            boxShadow: `0 0 4px ${C.shadow}`,
          }}
        />
        {/* Center cap */}
        <div
          className="absolute rounded-full"
          style={{
            width: 12,
            height: 12,
            background: `radial-gradient(circle, ${C.brass}, ${C.darkBrass})`,
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            boxShadow: `0 0 4px ${C.shadow}`,
          }}
        />
        {/* Value label */}
        <div
          className="absolute text-center"
          style={{
            bottom: 12,
            left: 0,
            right: 0,
            fontFamily: "var(--font-inconsolata)",
            fontSize: 14,
            fontWeight: 700,
            color: C.brass,
            textShadow: `0 0 6px ${C.copper}88`,
          }}
        >
          {displayValue}
        </div>
      </div>
      <span
        style={{
          fontFamily: "var(--font-cinzel)",
          fontSize: 11,
          color: C.parchment,
          textTransform: "uppercase",
          letterSpacing: 1,
          textAlign: "center",
        }}
      >
        {label}
      </span>
    </div>
  );
}

/** Victorian ornate border frame */
function VictorianFrame({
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
      className={`relative ${className}`}
      style={{
        border: `2px solid ${C.copper}`,
        boxShadow: `
          inset 0 0 0 4px ${C.cardBg},
          inset 0 0 0 6px ${C.copper}44,
          0 0 20px ${C.shadow}88,
          0 0 4px ${C.copper}22
        `,
        padding: 24,
        background: C.cardBg,
        ...style,
      }}
    >
      {/* Corner decorations */}
      {(["top-left", "top-right", "bottom-left", "bottom-right"] as const).map(
        (corner) => {
          const isTop = corner.includes("top");
          const isLeft = corner.includes("left");
          return (
            <div
              key={corner}
              className="absolute"
              style={{
                [isTop ? "top" : "bottom"]: -4,
                [isLeft ? "left" : "right"]: -4,
              }}
            >
              <div
                style={{
                  width: 20,
                  height: 20,
                  borderTop: isTop ? `3px solid ${C.brass}` : "none",
                  borderBottom: !isTop ? `3px solid ${C.brass}` : "none",
                  borderLeft: isLeft ? `3px solid ${C.brass}` : "none",
                  borderRight: !isLeft ? `3px solid ${C.brass}` : "none",
                }}
              />
              <Rivet
                size={8}
                style={{
                  position: "absolute",
                  top: isTop ? 2 : undefined,
                  bottom: !isTop ? 2 : undefined,
                  left: isLeft ? 2 : undefined,
                  right: !isLeft ? 2 : undefined,
                }}
              />
            </div>
          );
        }
      )}
      {children}
    </div>
  );
}

/** Placeholder box (parchment colored with brass border) */
function Placeholder({
  width = 200,
  height = 200,
  label = "",
  circular = false,
  style,
}: {
  width?: number;
  height?: number;
  label?: string;
  circular?: boolean;
  style?: React.CSSProperties;
}) {
  return (
    <div className="relative" style={{ width, height, ...style }}>
      <div
        style={{
          width: "100%",
          height: "100%",
          borderRadius: circular ? "50%" : 4,
          background: `linear-gradient(135deg, ${C.parchment}22, ${C.parchment}11)`,
          border: `3px solid ${C.copper}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: `inset 0 0 20px ${C.shadow}44, 0 0 8px ${C.copper}33`,
        }}
      >
        {label && (
          <span
            style={{
              fontFamily: "var(--font-inconsolata)",
              fontSize: 12,
              color: C.parchment,
              opacity: 0.6,
              textAlign: "center",
              padding: 8,
            }}
          >
            {label}
          </span>
        )}
      </div>
      {/* Corner rivets */}
      {!circular && (
        <>
          <Rivet size={8} style={{ position: "absolute", top: -4, left: -4 }} />
          <Rivet size={8} style={{ position: "absolute", top: -4, right: -4 }} />
          <Rivet size={8} style={{ position: "absolute", bottom: -4, left: -4 }} />
          <Rivet size={8} style={{ position: "absolute", bottom: -4, right: -4 }} />
        </>
      )}
    </div>
  );
}

/** Decorative brass pipe */
function Pipe({
  direction = "horizontal",
  length = 200,
  thickness = 8,
  style,
}: {
  direction?: "horizontal" | "vertical";
  length?: number;
  thickness?: number;
  style?: React.CSSProperties;
}) {
  const isH = direction === "horizontal";
  return (
    <div
      style={{
        width: isH ? length : thickness,
        height: isH ? thickness : length,
        background: isH
          ? `linear-gradient(to bottom, ${C.brass}, ${C.copper}, ${C.darkBrass}, ${C.copper}, ${C.brass})`
          : `linear-gradient(to right, ${C.brass}, ${C.copper}, ${C.darkBrass}, ${C.copper}, ${C.brass})`,
        borderRadius: thickness / 2,
        boxShadow: `0 2px 6px ${C.shadow}66`,
        flexShrink: 0,
        ...style,
      }}
    />
  );
}

/** Section heading with ornate Victorian styling */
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
    <div className="flex flex-col items-center gap-3 mb-12" style={style}>
      <div className="flex items-center gap-4">
        <Pipe direction="horizontal" length={60} thickness={4} />
        <Rivet size={12} />
        <Pipe direction="horizontal" length={60} thickness={4} />
      </div>
      <h2
        style={{
          fontFamily: "var(--font-cinzel)",
          fontSize: "clamp(1.6rem, 4vw, 2.4rem)",
          fontWeight: 700,
          background: brassGradient,
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          textAlign: "center",
          letterSpacing: 3,
          textTransform: "uppercase",
        }}
      >
        {children}
      </h2>
      {subtitle && (
        <p
          style={{
            fontFamily: "var(--font-inconsolata)",
            fontSize: 14,
            color: C.parchment,
            opacity: 0.7,
            letterSpacing: 2,
            textTransform: "uppercase",
          }}
        >
          {subtitle}
        </p>
      )}
      <div className="flex items-center gap-4">
        <Pipe direction="horizontal" length={40} thickness={3} />
        <Gear size={24} color={C.brass} speed="6s" style={{ position: "relative" }} />
        <Pipe direction="horizontal" length={40} thickness={3} />
      </div>
    </div>
  );
}

/* ──────────────────────── MAIN PAGE ──────────────────────── */

export default function SteampunkPage() {
  const projects = [
    {
      name: "The Cognition Engine",
      desc: "An AI-powered reasoning system that dissects complex queries into mechanical precision. Built with transformer architecture and fine-tuned for analytical thinking.",
      featured: true,
    },
    {
      name: "The Aether Transmitter",
      desc: "Real-time data pipeline that channels information across distributed systems like steam through copper pipes.",
      featured: false,
    },
    {
      name: "The Oracle Apparatus",
      desc: "Predictive analytics dashboard combining machine learning with Victorian-era charm for business intelligence.",
      featured: false,
    },
    {
      name: "The Automated Scribe",
      desc: "Natural language generation engine that crafts eloquent content from structured data with mechanical reliability.",
      featured: false,
    },
  ];

  const services = [
    {
      title: "AI Strategy & Consulting",
      desc: "Comprehensive assessment of your enterprise's readiness for artificial intelligence adoption, with bespoke roadmaps for implementation.",
    },
    {
      title: "Custom AI Development",
      desc: "Purpose-built machine learning models and AI systems, engineered with the precision of fine clockwork to solve your unique challenges.",
    },
    {
      title: "AI Product Architecture",
      desc: "Designing the blueprints for AI-powered products, from initial schematics to fully operational contraptions.",
    },
    {
      title: "Newsletter & Content",
      desc: "Regular dispatches from the frontier of artificial intelligence, delivered to your pneumatic tube inbox with curated insights.",
    },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        background: leatherTexture,
        backgroundColor: C.leather,
        color: C.parchment,
        overflowX: "hidden",
      }}
    >
      {/* ════════════════ BACK LINK ════════════════ */}
      <div className="fixed top-5 left-5 z-50">
        <Link
          href="/"
          className="flex items-center gap-2 px-4 py-2 transition-all duration-300"
          style={{
            fontFamily: "var(--font-inconsolata)",
            fontSize: 13,
            color: C.brass,
            background: `${C.cardBg}ee`,
            border: `1px solid ${C.copper}66`,
            letterSpacing: 1,
            textTransform: "uppercase",
            borderRadius: 2,
            boxShadow: `0 2px 8px ${C.shadow}88`,
          }}
        >
          <span style={{ fontSize: 16 }}>&larr;</span> Return
        </Link>
      </div>

      {/* ════════════════ HERO SECTION ════════════════ */}
      <section
        className="relative flex items-center justify-center overflow-hidden"
        style={{
          minHeight: "100vh",
          background: `radial-gradient(ellipse at center, ${C.cardBg} 0%, ${C.leather} 70%)`,
        }}
      >
        {/* Background gears */}
        <Gear size={300} color={`${C.copper}33`} speed="30s" style={{ top: -80, left: -80 }} />
        <Gear size={200} color={`${C.copper}22`} speed="20s" reverse style={{ top: 60, right: -40 }} />
        <Gear size={160} color={`${C.brass}20`} speed="25s" style={{ bottom: -40, left: "20%" }} />
        <Gear size={120} color={`${C.copper}18`} speed="18s" reverse style={{ bottom: 80, right: "15%" }} />
        <Gear size={240} color={`${C.brass}15`} speed="35s" style={{ top: "40%", left: -60 }} />
        <Gear size={100} color={`${C.copper}25`} speed="15s" reverse style={{ top: "20%", right: "30%" }} />
        <Gear size={180} color={`${C.brass}18`} speed="28s" style={{ bottom: -60, right: -40 }} />

        {/* Vignette overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(ellipse at center, transparent 40%, ${C.shadow}cc 100%)`,
          }}
        />

        {/* Hero content */}
        <div className="relative z-10 flex flex-col items-center gap-8 px-6 text-center animate-fade-up">
          {/* Decorative top gear frame */}
          <div className="relative flex items-center justify-center" style={{ width: 160, height: 160 }}>
            <Gear size={160} color={C.copper} speed="20s" style={{ position: "relative" }} />
            <div
              className="absolute rounded-full"
              style={{
                width: 80,
                height: 80,
                background: `radial-gradient(circle, ${C.cardBg}, ${C.shadow})`,
                border: `3px solid ${C.brass}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: `0 0 20px ${C.copper}44, inset 0 0 15px ${C.shadow}`,
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-cinzel)",
                  fontSize: 28,
                  fontWeight: 700,
                  color: C.brass,
                }}
              >
                M
              </span>
            </div>
          </div>

          {/* Title */}
          <h1
            style={{
              fontFamily: "var(--font-cinzel)",
              fontSize: "clamp(2.6rem, 8vw, 5rem)",
              fontWeight: 700,
              background: brassGradient,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              letterSpacing: 12,
              textTransform: "uppercase",
              lineHeight: 1.1,
              textShadow: "none",
              filter: `drop-shadow(0 2px 8px ${C.copper}44)`,
            }}
          >
            METHKAL
          </h1>

          {/* Subtitle ornament */}
          <div className="flex items-center gap-4">
            <Pipe direction="horizontal" length={50} thickness={3} />
            <Rivet size={8} />
            <span
              className="animate-flicker"
              style={{
                fontFamily: "var(--font-inconsolata)",
                fontSize: "clamp(0.85rem, 2.5vw, 1.15rem)",
                color: C.parchment,
                letterSpacing: 4,
                textTransform: "uppercase",
                opacity: 0.9,
              }}
            >
              Software Engineer &amp; AI Consultant
            </span>
            <Rivet size={8} />
            <Pipe direction="horizontal" length={50} thickness={3} />
          </div>

          <p
            style={{
              fontFamily: "var(--font-inconsolata)",
              fontSize: 15,
              color: C.parchment,
              opacity: 0.65,
              maxWidth: 500,
              lineHeight: 1.7,
            }}
          >
            Forging intelligent systems with the precision of Victorian clockwork.
            Harnessing the power of artificial intelligence to build, consult, and innovate.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap justify-center gap-6 mt-4">
            {[
              { text: "View Inventions", href: "#projects" },
              { text: "Enter Workshop", href: "#services" },
            ].map((btn) => (
              <a
                key={btn.text}
                href={btn.href}
                className="relative flex items-center gap-3 px-8 py-3 transition-all duration-300 hover:scale-105"
                style={{
                  fontFamily: "var(--font-cinzel)",
                  fontSize: 13,
                  fontWeight: 600,
                  color: C.parchment,
                  background: `linear-gradient(135deg, ${C.cardBg}, ${C.leather})`,
                  border: `2px solid ${C.copper}`,
                  letterSpacing: 2,
                  textTransform: "uppercase",
                  boxShadow: `0 4px 16px ${C.shadow}88, inset 0 1px 0 ${C.copper}33`,
                }}
              >
                <Rivet size={6} />
                {btn.text}
                <Rivet size={6} />
              </a>
            ))}
          </div>

          {/* Scroll indicator */}
          <div
            className="mt-10 animate-float"
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 4,
              opacity: 0.5,
            }}
          >
            <Pipe direction="vertical" length={30} thickness={3} />
            <span
              style={{
                fontFamily: "var(--font-inconsolata)",
                fontSize: 10,
                color: C.brass,
                letterSpacing: 2,
                textTransform: "uppercase",
              }}
            >
              Descend
            </span>
          </div>
        </div>
      </section>

      {/* ════════════════ PIPE DIVIDER ════════════════ */}
      <div className="flex items-center justify-center gap-3 py-4" style={{ background: C.leather }}>
        <Rivet size={10} />
        <Pipe direction="horizontal" length={120} thickness={6} />
        <Gear size={32} color={C.copper} speed="8s" style={{ position: "relative" }} />
        <Pipe direction="horizontal" length={120} thickness={6} />
        <Rivet size={10} />
      </div>

      {/* ════════════════ ABOUT SECTION ════════════════ */}
      <section className="py-20 px-6" id="about">
        <div className="max-w-5xl mx-auto">
          <SectionHeading subtitle="The Artificer Behind the Machines">
            About the Engineer
          </SectionHeading>

          <VictorianFrame className="animate-fade-up">
            <div className="flex flex-col lg:flex-row gap-10 items-center lg:items-start">
              {/* Profile placeholder */}
              <div className="flex flex-col items-center gap-4 flex-shrink-0">
                <div className="relative">
                  <Placeholder
                    width={160}
                    height={160}
                    label="Portrait"
                    circular
                  />
                  {/* Decorative rivets around portrait */}
                  {[0, 60, 120, 180, 240, 300].map((deg) => (
                    <Rivet
                      key={deg}
                      size={8}
                      style={{
                        position: "absolute",
                        top: `${50 + 48 * Math.sin((deg * Math.PI) / 180)}%`,
                        left: `${50 + 48 * Math.cos((deg * Math.PI) / 180)}%`,
                        transform: "translate(-50%, -50%)",
                      }}
                    />
                  ))}
                </div>
                <Pipe direction="vertical" length={40} thickness={4} />
              </div>

              {/* Bio text */}
              <div className="flex-1">
                <div
                  className="p-6 mb-8"
                  style={{
                    background: `linear-gradient(135deg, ${C.parchment}0d, ${C.parchment}08)`,
                    border: `1px solid ${C.copper}33`,
                    borderRadius: 2,
                  }}
                >
                  <p
                    style={{
                      fontFamily: "var(--font-inconsolata)",
                      fontSize: 15,
                      lineHeight: 1.9,
                      color: C.parchment,
                      opacity: 0.9,
                    }}
                  >
                    A Software Engineer and AI Consultant who operates at the intersection of
                    machine intelligence and human ingenuity. Like the great inventors of the
                    Victorian age, I believe in crafting solutions with both elegance and function.
                  </p>
                  <p
                    className="mt-4"
                    style={{
                      fontFamily: "var(--font-inconsolata)",
                      fontSize: 15,
                      lineHeight: 1.9,
                      color: C.parchment,
                      opacity: 0.9,
                    }}
                  >
                    My workshop produces AI-powered products, strategic consultancy for businesses
                    seeking to harness artificial intelligence, and a newsletter that dispatches
                    insights from the frontier of machine learning. Every project is built with
                    the precision of clockwork and the ambition of steam-powered progress.
                  </p>
                </div>

                {/* Pressure gauge stats */}
                <div className="flex flex-wrap justify-center lg:justify-start gap-8 mt-6">
                  <PressureGauge
                    label="Years Forging"
                    value={80}
                    displayValue="8+"
                  />
                  <PressureGauge
                    label="Contraptions Built"
                    value={65}
                    displayValue="50+"
                  />
                  <PressureGauge
                    label="Clients Served"
                    value={45}
                    displayValue="30+"
                  />
                  <PressureGauge
                    label="AI Models Trained"
                    value={90}
                    displayValue="100+"
                  />
                </div>
              </div>
            </div>
          </VictorianFrame>
        </div>
      </section>

      {/* ════════════════ PIPE DIVIDER ════════════════ */}
      <div className="flex items-center justify-center gap-3 py-4" style={{ background: C.leather }}>
        <Rivet size={8} />
        <Pipe direction="horizontal" length={80} thickness={5} />
        <Gear size={28} color={C.brass} speed="6s" reverse style={{ position: "relative" }} />
        <Pipe direction="horizontal" length={80} thickness={5} />
        <Gear size={20} color={C.copper} speed="4s" style={{ position: "relative" }} />
        <Pipe direction="horizontal" length={80} thickness={5} />
        <Rivet size={8} />
      </div>

      {/* ════════════════ PROJECTS SECTION ════════════════ */}
      <section className="py-20 px-6" id="projects">
        <div className="max-w-6xl mx-auto">
          <SectionHeading subtitle="Mechanisms of Progress">
            Inventions &amp; Contraptions
          </SectionHeading>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project, i) => (
              <VictorianFrame
                key={project.name}
                className={`animate-fade-up ${project.featured ? "md:col-span-2" : ""}`}
                style={{
                  animationDelay: `${i * 0.15}s`,
                  border: project.featured
                    ? `3px solid ${C.brass}`
                    : `2px solid ${C.copper}`,
                }}
              >
                <div className={`flex ${project.featured ? "flex-col md:flex-row" : "flex-col"} gap-6`}>
                  {/* Gear decoration */}
                  <div className="flex items-center gap-3 flex-shrink-0">
                    <div className="relative" style={{ width: project.featured ? 80 : 50, height: project.featured ? 80 : 50 }}>
                      <Gear
                        size={project.featured ? 80 : 50}
                        color={project.featured ? C.brass : C.copper}
                        speed={`${8 + i * 3}s`}
                        reverse={i % 2 === 1}
                        style={{ position: "relative" }}
                      />
                    </div>
                    {project.featured && (
                      <div className="hidden md:flex flex-col items-center gap-2">
                        <Pipe direction="vertical" length={60} thickness={4} />
                        <Rivet size={10} />
                      </div>
                    )}
                  </div>

                  <div className="flex-1">
                    {/* Featured badge */}
                    {project.featured && (
                      <div
                        className="inline-flex items-center gap-2 mb-3 px-3 py-1"
                        style={{
                          background: brassGradient,
                          fontSize: 10,
                          fontFamily: "var(--font-cinzel)",
                          color: C.leather,
                          fontWeight: 700,
                          letterSpacing: 2,
                          textTransform: "uppercase",
                        }}
                      >
                        <Rivet size={5} />
                        Premier Invention
                        <Rivet size={5} />
                      </div>
                    )}

                    <h3
                      style={{
                        fontFamily: "var(--font-cinzel)",
                        fontSize: project.featured ? 22 : 18,
                        fontWeight: 700,
                        color: C.brass,
                        marginBottom: 8,
                        letterSpacing: 1,
                      }}
                    >
                      {project.name}
                    </h3>

                    <div
                      className="p-4"
                      style={{
                        background: `${C.parchment}08`,
                        border: `1px solid ${C.copper}22`,
                        borderRadius: 2,
                      }}
                    >
                      <p
                        style={{
                          fontFamily: "var(--font-inconsolata)",
                          fontSize: 14,
                          lineHeight: 1.8,
                          color: C.parchment,
                          opacity: 0.85,
                        }}
                      >
                        {project.desc}
                      </p>
                    </div>

                    {/* Bottom pipe decoration */}
                    <div className="flex items-center gap-2 mt-4">
                      <Rivet size={6} />
                      <Pipe direction="horizontal" length={60} thickness={3} />
                      <span
                        style={{
                          fontFamily: "var(--font-inconsolata)",
                          fontSize: 11,
                          color: C.verdigris,
                          letterSpacing: 1,
                          textTransform: "uppercase",
                        }}
                      >
                        Patent Pending
                      </span>
                    </div>
                  </div>
                </div>
              </VictorianFrame>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════ PIPE DIVIDER ════════════════ */}
      <div className="flex items-center justify-center gap-3 py-4" style={{ background: C.leather }}>
        <Gear size={24} color={C.copper} speed="5s" style={{ position: "relative" }} />
        <Pipe direction="horizontal" length={100} thickness={5} />
        <Rivet size={12} />
        <Pipe direction="horizontal" length={100} thickness={5} />
        <Gear size={24} color={C.copper} speed="5s" reverse style={{ position: "relative" }} />
      </div>

      {/* ════════════════ SERVICES SECTION ════════════════ */}
      <section className="py-20 px-6" id="services">
        <div className="max-w-6xl mx-auto">
          <SectionHeading subtitle="Instruments of Transformation">
            Capabilities of the Workshop
          </SectionHeading>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, i) => (
              <div
                key={service.title}
                className="relative animate-fade-up"
                style={{
                  animationDelay: `${i * 0.12}s`,
                  background: C.cardBg,
                  padding: 0,
                  overflow: "hidden",
                }}
              >
                {/* Top pipe border */}
                <div
                  style={{
                    height: 8,
                    background: pipeGradient.replace("to bottom", "to right"),
                    boxShadow: `0 2px 6px ${C.shadow}66`,
                  }}
                />

                {/* Side pipes */}
                <div className="flex">
                  <div
                    style={{
                      width: 6,
                      background: `linear-gradient(to right, ${C.brass}, ${C.copper}, ${C.darkBrass})`,
                    }}
                  />
                  <div className="flex-1 p-6">
                    <div className="flex items-start gap-4">
                      {/* Gear icon */}
                      <div
                        className="flex-shrink-0 relative"
                        style={{ width: 44, height: 44 }}
                      >
                        <Gear
                          size={44}
                          color={C.brass}
                          speed={`${7 + i * 2}s`}
                          reverse={i % 2 === 0}
                          style={{ position: "relative" }}
                        />
                      </div>
                      <div className="flex-1">
                        <h3
                          style={{
                            fontFamily: "var(--font-cinzel)",
                            fontSize: 17,
                            fontWeight: 700,
                            color: C.brass,
                            marginBottom: 8,
                            letterSpacing: 1,
                          }}
                        >
                          {service.title}
                        </h3>
                        <p
                          style={{
                            fontFamily: "var(--font-inconsolata)",
                            fontSize: 14,
                            lineHeight: 1.8,
                            color: C.parchment,
                            opacity: 0.8,
                          }}
                        >
                          {service.desc}
                        </p>
                      </div>
                    </div>

                    {/* Bottom decoration */}
                    <div className="flex items-center gap-2 mt-5">
                      <Rivet size={6} />
                      <Pipe direction="horizontal" length={40} thickness={2} />
                      <span
                        className="animate-flicker"
                        style={{
                          width: 6,
                          height: 6,
                          borderRadius: "50%",
                          background: C.verdigris,
                          boxShadow: `0 0 6px ${C.verdigris}`,
                          display: "inline-block",
                        }}
                      />
                      <span
                        style={{
                          fontFamily: "var(--font-inconsolata)",
                          fontSize: 10,
                          color: C.verdigris,
                          letterSpacing: 2,
                          textTransform: "uppercase",
                        }}
                      >
                        Operational
                      </span>
                    </div>
                  </div>
                  <div
                    style={{
                      width: 6,
                      background: `linear-gradient(to left, ${C.brass}, ${C.copper}, ${C.darkBrass})`,
                    }}
                  />
                </div>

                {/* Bottom pipe border */}
                <div
                  style={{
                    height: 8,
                    background: pipeGradient.replace("to bottom", "to right"),
                    boxShadow: `0 -2px 6px ${C.shadow}66`,
                  }}
                />

                {/* Corner rivets */}
                <Rivet size={10} style={{ position: "absolute", top: -1, left: -1 }} />
                <Rivet size={10} style={{ position: "absolute", top: -1, right: -1 }} />
                <Rivet size={10} style={{ position: "absolute", bottom: -1, left: -1 }} />
                <Rivet size={10} style={{ position: "absolute", bottom: -1, right: -1 }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════ PIPE DIVIDER ════════════════ */}
      <div className="flex items-center justify-center gap-3 py-4" style={{ background: C.leather }}>
        <Rivet size={8} />
        <Pipe direction="horizontal" length={60} thickness={4} />
        <Gear size={20} color={C.brass} speed="4s" style={{ position: "relative" }} />
        <Pipe direction="horizontal" length={40} thickness={4} />
        <Gear size={28} color={C.copper} speed="7s" reverse style={{ position: "relative" }} />
        <Pipe direction="horizontal" length={60} thickness={4} />
        <Rivet size={8} />
      </div>

      {/* ════════════════ NEWSLETTER SECTION ════════════════ */}
      <section className="py-20 px-6" id="newsletter">
        <div className="max-w-2xl mx-auto">
          <SectionHeading subtitle="Regular Dispatches from the Frontier">
            Subscribe to the Gazette
          </SectionHeading>

          <VictorianFrame
            className="animate-fade-up"
            style={{
              background: `linear-gradient(135deg, ${C.cardBg}, ${C.leather})`,
            }}
          >
            <div className="flex flex-col items-center gap-6 text-center">
              {/* Clock / gear decoration */}
              <div className="relative" style={{ width: 100, height: 100 }}>
                <Gear size={100} color={C.brass} speed="15s" style={{ position: "relative" }} />
                {/* Clock face */}
                <div
                  className="absolute rounded-full flex items-center justify-center"
                  style={{
                    width: 50,
                    height: 50,
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    background: `radial-gradient(circle, ${C.parchment}22, ${C.shadow})`,
                    border: `2px solid ${C.brass}`,
                  }}
                >
                  {/* Clock hands */}
                  <div
                    className="absolute"
                    style={{
                      width: 2,
                      height: 16,
                      background: C.brass,
                      bottom: "50%",
                      left: "50%",
                      transformOrigin: "bottom center",
                      transform: "translateX(-50%) rotate(-30deg)",
                    }}
                  />
                  <div
                    className="absolute"
                    style={{
                      width: 1.5,
                      height: 20,
                      background: C.copper,
                      bottom: "50%",
                      left: "50%",
                      transformOrigin: "bottom center",
                      transform: "translateX(-50%) rotate(60deg)",
                    }}
                  />
                  <div
                    className="absolute rounded-full"
                    style={{
                      width: 5,
                      height: 5,
                      background: C.brass,
                      top: "50%",
                      left: "50%",
                      transform: "translate(-50%, -50%)",
                    }}
                  />
                </div>
              </div>

              <p
                style={{
                  fontFamily: "var(--font-inconsolata)",
                  fontSize: 15,
                  lineHeight: 1.8,
                  color: C.parchment,
                  opacity: 0.85,
                  maxWidth: 420,
                }}
              >
                Receive dispatches containing the latest advancements in artificial intelligence,
                curated insights, and exclusive reports from the workshop. Delivered with the
                regularity of a well-oiled mechanism.
              </p>

              {/* Email form */}
              <div
                className="flex flex-col sm:flex-row gap-3 w-full max-w-md"
              >
                <div
                  className="flex-1 flex items-center gap-2 px-4 py-3"
                  style={{
                    background: `${C.shadow}88`,
                    border: `2px solid ${C.copper}`,
                    borderRadius: 2,
                  }}
                >
                  <span style={{ color: C.copper, fontSize: 14 }}>&#9993;</span>
                  <input
                    type="email"
                    placeholder="your.address@telegraph.co"
                    className="flex-1 bg-transparent outline-none placeholder-current"
                    style={{
                      fontFamily: "var(--font-inconsolata)",
                      fontSize: 14,
                      color: C.parchment,
                      opacity: 0.7,
                    }}
                    readOnly
                  />
                </div>
                <button
                  className="flex items-center justify-center gap-2 px-6 py-3 transition-all duration-300 hover:scale-105"
                  style={{
                    background: brassGradient,
                    border: "none",
                    fontFamily: "var(--font-cinzel)",
                    fontSize: 12,
                    fontWeight: 700,
                    color: C.leather,
                    letterSpacing: 2,
                    textTransform: "uppercase",
                    cursor: "pointer",
                    borderRadius: 2,
                    boxShadow: `0 4px 12px ${C.shadow}88`,
                  }}
                >
                  <Rivet size={5} />
                  Subscribe
                  <Rivet size={5} />
                </button>
              </div>

              {/* Bottom ornament */}
              <div className="flex items-center gap-3 mt-2">
                <Pipe direction="horizontal" length={30} thickness={2} />
                <span
                  style={{
                    fontFamily: "var(--font-inconsolata)",
                    fontSize: 11,
                    color: C.copper,
                    opacity: 0.6,
                    letterSpacing: 1,
                  }}
                >
                  No spam. Unsubscribe anytime.
                </span>
                <Pipe direction="horizontal" length={30} thickness={2} />
              </div>
            </div>
          </VictorianFrame>
        </div>
      </section>

      {/* ════════════════ PIPE DIVIDER ════════════════ */}
      <div className="flex items-center justify-center gap-3 py-4" style={{ background: C.leather }}>
        <Pipe direction="horizontal" length={80} thickness={6} />
        <Rivet size={12} />
        <Gear size={36} color={C.brass} speed="10s" style={{ position: "relative" }} />
        <Rivet size={12} />
        <Pipe direction="horizontal" length={80} thickness={6} />
      </div>

      {/* ════════════════ CONTACT / FOOTER SECTION ════════════════ */}
      <footer className="relative py-20 px-6 overflow-hidden" id="contact">
        {/* Background gear composition */}
        <Gear size={250} color={`${C.copper}15`} speed="40s" style={{ bottom: -80, right: -60 }} />
        <Gear size={180} color={`${C.brass}12`} speed="30s" reverse style={{ bottom: -40, right: 80 }} />
        <Gear size={150} color={`${C.copper}10`} speed="25s" style={{ bottom: 60, left: -40 }} />
        <Gear size={200} color={`${C.brass}08`} speed="35s" reverse style={{ top: -60, left: "30%" }} />

        <div className="relative z-10 max-w-4xl mx-auto">
          <SectionHeading subtitle="Reach Across the Aether">
            Establish Communication
          </SectionHeading>

          {/* Social links as mechanical switches */}
          <div className="flex flex-wrap justify-center gap-6 mb-16">
            {[
              { name: "GitHub", symbol: "{ }" },
              { name: "LinkedIn", symbol: "in" },
              { name: "Twitter / X", symbol: "X" },
              { name: "Newsletter", symbol: "N" },
              { name: "Email", symbol: "@" },
            ].map((link, i) => (
              <div
                key={link.name}
                className="flex flex-col items-center gap-2 animate-fade-up"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                {/* Switch plate */}
                <div
                  className="relative flex items-center justify-center transition-all duration-300 hover:scale-110 cursor-pointer"
                  style={{
                    width: 64,
                    height: 64,
                    background: `linear-gradient(135deg, ${C.cardBg}, ${C.shadow})`,
                    border: `3px solid ${C.copper}`,
                    borderRadius: 4,
                    boxShadow: `
                      0 4px 12px ${C.shadow}88,
                      inset 0 1px 0 ${C.copper}33,
                      inset 0 -2px 4px ${C.shadow}44
                    `,
                  }}
                >
                  {/* Lever knob */}
                  <div
                    style={{
                      width: 36,
                      height: 20,
                      background: brassGradient,
                      borderRadius: 3,
                      boxShadow: `0 2px 4px ${C.shadow}88, inset 0 1px 0 ${C.brass}88`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "var(--font-inconsolata)",
                        fontSize: 11,
                        fontWeight: 700,
                        color: C.leather,
                      }}
                    >
                      {link.symbol}
                    </span>
                  </div>
                  {/* Corner rivets */}
                  <Rivet size={5} style={{ position: "absolute", top: 3, left: 3 }} />
                  <Rivet size={5} style={{ position: "absolute", top: 3, right: 3 }} />
                  <Rivet size={5} style={{ position: "absolute", bottom: 3, left: 3 }} />
                  <Rivet size={5} style={{ position: "absolute", bottom: 3, right: 3 }} />
                </div>
                {/* Label plate */}
                <span
                  style={{
                    fontFamily: "var(--font-inconsolata)",
                    fontSize: 10,
                    color: C.parchment,
                    opacity: 0.7,
                    letterSpacing: 1,
                    textTransform: "uppercase",
                  }}
                >
                  {link.name}
                </span>
              </div>
            ))}
          </div>

          {/* Footer divider pipe */}
          <div className="flex items-center justify-center gap-3 mb-10">
            <Rivet size={8} />
            <Pipe direction="horizontal" length={200} thickness={5} />
            <Rivet size={8} />
          </div>

          {/* Footer content */}
          <div className="flex flex-col items-center gap-6 text-center">
            {/* Rivet bullet links */}
            <div className="flex flex-wrap justify-center gap-6">
              {["Inventions", "Workshop", "Gazette", "Communication"].map(
                (item) => (
                  <div key={item} className="flex items-center gap-2">
                    <Rivet size={6} />
                    <span
                      style={{
                        fontFamily: "var(--font-inconsolata)",
                        fontSize: 12,
                        color: C.parchment,
                        opacity: 0.6,
                        letterSpacing: 1,
                        textTransform: "uppercase",
                      }}
                    >
                      {item}
                    </span>
                  </div>
                )
              )}
            </div>

            {/* Smaller pipe */}
            <Pipe direction="horizontal" length={120} thickness={3} />

            {/* Tagline */}
            <p
              className="animate-flicker"
              style={{
                fontFamily: "var(--font-cinzel)",
                fontSize: 14,
                color: C.brass,
                letterSpacing: 3,
                textTransform: "uppercase",
              }}
            >
              Forged with Passion &amp; Precision
            </p>

            {/* Decorative gears */}
            <div className="flex items-center gap-2">
              <Gear size={20} color={C.copper} speed="5s" style={{ position: "relative" }} />
              <Gear size={16} color={C.brass} speed="4s" reverse style={{ position: "relative" }} />
              <Gear size={20} color={C.copper} speed="6s" style={{ position: "relative" }} />
            </div>

            {/* Copyright */}
            <p
              style={{
                fontFamily: "var(--font-inconsolata)",
                fontSize: 12,
                color: C.parchment,
                opacity: 0.4,
                letterSpacing: 1,
              }}
            >
              &copy; {new Date().getFullYear()} Methkal. All mechanisms reserved.
            </p>

            {/* Bottom ornament */}
            <div className="flex items-center gap-3">
              <Pipe direction="horizontal" length={40} thickness={2} />
              <Rivet size={6} />
              <span
                style={{
                  fontFamily: "var(--font-inconsolata)",
                  fontSize: 10,
                  color: C.copper,
                  opacity: 0.4,
                  letterSpacing: 2,
                }}
              >
                EST. MMXXIV
              </span>
              <Rivet size={6} />
              <Pipe direction="horizontal" length={40} thickness={2} />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
