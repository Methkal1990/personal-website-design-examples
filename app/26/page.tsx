import Link from "next/link";

/* ──────────────────────────────────────────────
   Palette
   ──────────────────────────────────────────── */
const C = {
  board: "#2d4a3e",
  boardDeep: "#1e3a2f",
  white: "#ffffff",
  yellow: "#f5e6b8",
  pink: "#e8a0a0",
  blue: "#a8d8ea",
  wood: "#6b3a1f",
  woodLight: "#a0724e",
  woodDark: "#3d1f0e",
};

/* ──────────────────────────────────────────────
   Chalk text shadow helper
   ──────────────────────────────────────────── */
const chalkShadow = "0 0 4px rgba(255,255,255,0.3), 0 0 8px rgba(255,255,255,0.08)";
const chalkShadowYellow = "0 0 4px rgba(245,230,184,0.35)";
const chalkShadowPink = "0 0 4px rgba(232,160,160,0.35)";
const chalkShadowBlue = "0 0 4px rgba(168,216,234,0.35)";

/* ──────────────────────────────────────────────
   Tiny helper: Chalk Dust Particle
   ──────────────────────────────────────────── */
function ChalkDust({
  top,
  left,
  size = 3,
  opacity = 0.25,
  style,
}: {
  top: string;
  left: string;
  size?: number;
  opacity?: number;
  style?: React.CSSProperties;
}) {
  return (
    <span
      aria-hidden="true"
      className="absolute rounded-full pointer-events-none"
      style={{
        top,
        left,
        width: size,
        height: size,
        background: "rgba(255,255,255,0.7)",
        opacity,
        filter: `blur(${size > 3 ? 2 : 1}px)`,
        ...style,
      }}
    />
  );
}

/* ──────────────────────────────────────────────
   Eraser Smudge
   ──────────────────────────────────────────── */
function EraserSmudge({
  top,
  left,
  width = 90,
  height = 30,
  rotate = 0,
  style,
}: {
  top: string;
  left: string;
  width?: number;
  height?: number;
  rotate?: number;
  style?: React.CSSProperties;
}) {
  return (
    <span
      aria-hidden="true"
      className="absolute pointer-events-none rounded-full"
      style={{
        top,
        left,
        width,
        height,
        background: `linear-gradient(135deg, rgba(45,74,62,0.6) 0%, rgba(30,58,47,0.4) 100%)`,
        filter: "blur(8px)",
        transform: `rotate(${rotate}deg)`,
        opacity: 0.55,
        ...style,
      }}
    />
  );
}

/* ──────────────────────────────────────────────
   Wobble Underline SVG
   ──────────────────────────────────────────── */
function WobbleUnderline({
  color = C.white,
  width = 200,
  style,
}: {
  color?: string;
  width?: number;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      width={width}
      height="8"
      viewBox={`0 0 ${width} 8`}
      fill="none"
      className="block"
      style={style}
    >
      <path
        d={`M0 5 Q${width * 0.15} 2, ${width * 0.25} 5 T${width * 0.5} 4 T${width * 0.75} 5 T${width} 4`}
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.8"
        style={{
          strokeDasharray: width * 2,
          strokeDashoffset: width * 2,
          animation: "chalkDraw 1.5s ease-out forwards",
        }}
      />
    </svg>
  );
}

/* ──────────────────────────────────────────────
   Section Heading
   ──────────────────────────────────────────── */
function SectionHeading({
  children,
  color = C.white,
  underlineColor,
  style,
}: {
  children: React.ReactNode;
  color?: string;
  underlineColor?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div className="flex flex-col items-center mb-12" style={style}>
      <h2
        className="text-4xl md:text-5xl font-bold tracking-wide"
        style={{
          fontFamily: "var(--font-patrick-hand)",
          color,
          textShadow: chalkShadow,
        }}
      >
        {children}
      </h2>
      <WobbleUnderline color={underlineColor || color} width={260} />
    </div>
  );
}

/* ──────────────────────────────────────────────
   Chalk Star SVG
   ──────────────────────────────────────────── */
function ChalkStar({
  size = 24,
  color = C.yellow,
  style,
}: {
  size?: number;
  color?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      style={style}
      aria-hidden="true"
    >
      <path
        d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.9L12 17.4l-6.1 3.3 1.4-6.9L2.2 9.1l6.9-.8z"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.85"
      />
    </svg>
  );
}

/* ──────────────────────────────────────────────
   Chalk Lightbulb SVG
   ──────────────────────────────────────────── */
function ChalkLightbulb({ style }: { style?: React.CSSProperties }) {
  return (
    <svg
      width="36"
      height="36"
      viewBox="0 0 36 36"
      fill="none"
      style={style}
      aria-hidden="true"
    >
      <path
        d="M18 4c-5.5 0-10 4.2-10 9.5 0 3.6 2 6.7 5 8.5v4h10v-4c3-1.8 5-4.9 5-8.5C28 8.2 23.5 4 18 4z"
        stroke={C.yellow}
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.8"
      />
      <path d="M14 30h8" stroke={C.yellow} strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
      <path d="M15 33h6" stroke={C.yellow} strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
      {/* rays */}
      <path d="M18 0v2" stroke={C.yellow} strokeWidth="1" opacity="0.5" />
      <path d="M28 4l-1.5 1.5" stroke={C.yellow} strokeWidth="1" opacity="0.5" />
      <path d="M8 4l1.5 1.5" stroke={C.yellow} strokeWidth="1" opacity="0.5" />
      <path d="M32 14h-2" stroke={C.yellow} strokeWidth="1" opacity="0.5" />
      <path d="M6 14H4" stroke={C.yellow} strokeWidth="1" opacity="0.5" />
    </svg>
  );
}

/* ──────────────────────────────────────────────
   Chalk Arrow SVG
   ──────────────────────────────────────────── */
function ChalkArrow({
  direction = "down",
  color = C.white,
  size = 32,
  style,
}: {
  direction?: "down" | "right" | "up" | "left";
  color?: string;
  size?: number;
  style?: React.CSSProperties;
}) {
  const rotation =
    direction === "down"
      ? 90
      : direction === "up"
      ? -90
      : direction === "left"
      ? 180
      : 0;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      style={{ transform: `rotate(${rotation}deg)`, ...style }}
      aria-hidden="true"
    >
      <path
        d="M4 16h22M20 10l7 6-7 6"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.7"
      />
    </svg>
  );
}

/* ──────────────────────────────────────────────
   Chalk Spiral SVG
   ──────────────────────────────────────────── */
function ChalkSpiral({
  color = C.pink,
  size = 40,
  style,
}: {
  color?: string;
  size?: number;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      style={style}
      aria-hidden="true"
    >
      <path
        d="M20 20c0-2 1.5-3.5 3.5-3.5s3.5 1.5 3.5 3.5-2 5-5 5-6.5-2-6.5-5 2.5-7.5 7-7.5 9 3 9 7.5-3.5 10-9.5 10"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.65"
      />
    </svg>
  );
}

/* ──────────────────────────────────────────────
   Chalk Envelope SVG
   ──────────────────────────────────────────── */
function ChalkEnvelope({ style }: { style?: React.CSSProperties }) {
  return (
    <svg width="40" height="30" viewBox="0 0 40 30" fill="none" style={style} aria-hidden="true">
      <rect
        x="2"
        y="2"
        width="36"
        height="26"
        rx="2"
        stroke={C.white}
        strokeWidth="1.5"
        strokeDasharray="4 2"
        opacity="0.6"
      />
      <path d="M2 2l18 14L38 2" stroke={C.white} strokeWidth="1.5" strokeLinecap="round" opacity="0.55" />
    </svg>
  );
}

/* ──────────────────────────────────────────────
   Chalk Paper Airplane SVG
   ──────────────────────────────────────────── */
function ChalkPaperPlane({ style }: { style?: React.CSSProperties }) {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" style={style} aria-hidden="true">
      <path
        d="M3 18l30-15-8 15 8 15z"
        stroke={C.blue}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.6"
      />
      <path d="M33 3L17 18v10l5-6" stroke={C.blue} strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
    </svg>
  );
}

/* ──────────────────────────────────────────────
   Chalk Check Mark
   ──────────────────────────────────────────── */
function ChalkCheck({ color = C.white, style }: { color?: string; style?: React.CSSProperties }) {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" style={style} aria-hidden="true">
      <path
        d="M4 12l5 5L18 6"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.85"
      />
    </svg>
  );
}

/* ──────────────────────────────────────────────
   Project Card
   ──────────────────────────────────────────── */
function ProjectCard({
  title,
  description,
  tags,
  accentColor,
  style,
}: {
  title: string;
  description: string;
  tags: string[];
  accentColor: string;
  style?: React.CSSProperties;
}) {
  const shadow =
    accentColor === C.yellow
      ? chalkShadowYellow
      : accentColor === C.pink
      ? chalkShadowPink
      : accentColor === C.blue
      ? chalkShadowBlue
      : chalkShadow;

  return (
    <div
      className="relative p-6 rounded-sm transition-transform duration-300 hover:-translate-y-1"
      style={{
        border: `2px dashed ${accentColor}`,
        borderRadius: 4,
        opacity: 0.92,
        ...style,
      }}
    >
      {/* Corner doodle */}
      <span
        className="absolute -top-2 -right-2 text-xs"
        style={{ color: accentColor, opacity: 0.5 }}
        aria-hidden="true"
      >
        &#x2731;
      </span>

      <h3
        className="text-xl md:text-2xl mb-3"
        style={{
          fontFamily: "var(--font-patrick-hand)",
          color: accentColor,
          textShadow: shadow,
        }}
      >
        {title}
      </h3>

      <p
        className="text-sm md:text-base leading-relaxed mb-4"
        style={{
          fontFamily: "var(--font-architects-daughter)",
          color: C.white,
          opacity: 0.85,
          textShadow: chalkShadow,
        }}
      >
        {description}
      </p>

      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="text-xs px-3 py-1 rounded-full"
            style={{
              border: `1px solid ${accentColor}`,
              color: accentColor,
              fontFamily: "var(--font-architects-daughter)",
              opacity: 0.8,
              textShadow: shadow,
            }}
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────
   Service Item
   ──────────────────────────────────────────── */
function ServiceItem({
  number,
  title,
  description,
  color,
  style,
}: {
  number: number;
  title: string;
  description: string;
  color: string;
  style?: React.CSSProperties;
}) {
  return (
    <div className="flex items-start gap-4 group" style={style}>
      {/* Chalk number circle */}
      <div
        className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center mt-1"
        style={{
          border: `2px solid ${color}`,
          color,
          fontFamily: "var(--font-patrick-hand)",
          fontSize: 20,
          textShadow: chalkShadow,
        }}
      >
        {number}
      </div>
      <div className="flex-1">
        <div className="flex items-center gap-2">
          <ChalkCheck color={color} />
          <h3
            className="text-xl md:text-2xl"
            style={{
              fontFamily: "var(--font-patrick-hand)",
              color,
              textShadow: chalkShadow,
            }}
          >
            {title}
          </h3>
        </div>
        <p
          className="mt-1 text-sm md:text-base leading-relaxed"
          style={{
            fontFamily: "var(--font-architects-daughter)",
            color: C.white,
            opacity: 0.8,
            textShadow: chalkShadow,
          }}
        >
          {description}
        </p>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════
   PAGE
   ══════════════════════════════════════════════ */
export default function ChalkboardPage() {
  return (
    <>
      {/* Global keyframe animations injected once */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
            @keyframes chalkDraw {
              to { stroke-dashoffset: 0; }
            }
            @keyframes fadeUp {
              from { opacity: 0; transform: translateY(24px); }
              to   { opacity: 1; transform: translateY(0); }
            }
            @keyframes dustFloat {
              0%   { transform: translateY(0) scale(1); opacity: 0.3; }
              50%  { transform: translateY(-8px) scale(1.1); opacity: 0.15; }
              100% { transform: translateY(0) scale(1); opacity: 0.3; }
            }
            @keyframes subtlePulse {
              0%, 100% { opacity: 0.7; }
              50% { opacity: 1; }
            }
            .animate-fade-up {
              animation: fadeUp 0.8s ease-out both;
            }
            .animate-fade-up-d1 { animation: fadeUp 0.8s ease-out 0.15s both; }
            .animate-fade-up-d2 { animation: fadeUp 0.8s ease-out 0.30s both; }
            .animate-fade-up-d3 { animation: fadeUp 0.8s ease-out 0.45s both; }
            .animate-dust {
              animation: dustFloat 4s ease-in-out infinite;
            }
            .chalk-link:hover {
              text-decoration: underline;
              text-decoration-style: wavy;
              text-underline-offset: 4px;
            }
          `,
        }}
      />

      {/* Wooden frame wrapper */}
      <div
        className="min-h-screen relative"
        style={{
          background: `linear-gradient(135deg, ${C.woodLight} 0%, ${C.wood} 4%, ${C.board} 4%, ${C.board} 96%, ${C.wood} 96%, ${C.woodDark} 100%)`,
        }}
      >
        {/* Top wooden frame bar */}
        <div
          className="w-full h-5 sticky top-0 z-50"
          style={{
            background: `linear-gradient(180deg, ${C.woodLight} 0%, ${C.wood} 60%, ${C.woodDark} 100%)`,
            boxShadow: "0 2px 8px rgba(0,0,0,0.4)",
          }}
        />

        {/* Left & Right wooden edges */}
        <div
          className="fixed top-0 left-0 w-4 h-full z-40"
          style={{
            background: `linear-gradient(90deg, ${C.woodLight} 0%, ${C.wood} 70%, ${C.woodDark} 100%)`,
          }}
        />
        <div
          className="fixed top-0 right-0 w-4 h-full z-40"
          style={{
            background: `linear-gradient(270deg, ${C.woodLight} 0%, ${C.wood} 70%, ${C.woodDark} 100%)`,
          }}
        />

        {/* Main chalkboard content */}
        <main
          className="relative mx-4 md:mx-6"
          style={{ background: C.board }}
        >
          {/* Back to home link */}
          <div className="absolute top-4 left-4 z-30">
            <Link
              href="/"
              className="chalk-link text-sm"
              style={{
                fontFamily: "var(--font-architects-daughter)",
                color: C.white,
                opacity: 0.6,
                textShadow: chalkShadow,
              }}
            >
              &larr; back to hallway
            </Link>
          </div>

          {/* ──── HERO ──── */}
          <section
            className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden"
            style={{ background: C.board }}
          >
            {/* Chalk dust particles scattered across hero */}
            <ChalkDust top="12%" left="8%" size={4} opacity={0.3} style={{ animation: "dustFloat 5s ease-in-out infinite" }} />
            <ChalkDust top="20%" left="85%" size={3} opacity={0.2} style={{ animation: "dustFloat 6s ease-in-out 1s infinite" }} />
            <ChalkDust top="45%" left="15%" size={5} opacity={0.18} style={{ animation: "dustFloat 4.5s ease-in-out 0.5s infinite" }} />
            <ChalkDust top="60%" left="90%" size={3} opacity={0.25} style={{ animation: "dustFloat 5.5s ease-in-out 2s infinite" }} />
            <ChalkDust top="75%" left="30%" size={4} opacity={0.15} style={{ animation: "dustFloat 7s ease-in-out 1.5s infinite" }} />
            <ChalkDust top="35%" left="70%" size={6} opacity={0.12} style={{ animation: "dustFloat 6.5s ease-in-out 0.8s infinite" }} />
            <ChalkDust top="80%" left="60%" size={3} opacity={0.22} style={{ animation: "dustFloat 4s ease-in-out 3s infinite" }} />
            <ChalkDust top="10%" left="50%" size={4} opacity={0.17} style={{ animation: "dustFloat 5s ease-in-out 2.5s infinite" }} />
            <ChalkDust top="55%" left="5%" size={5} opacity={0.2} style={{ animation: "dustFloat 6s ease-in-out 1.2s infinite" }} />
            <ChalkDust top="90%" left="75%" size={3} opacity={0.28} style={{ animation: "dustFloat 4.8s ease-in-out 0.3s infinite" }} />

            {/* Doodle decorations */}
            <div className="absolute top-16 right-12 md:top-20 md:right-24">
              <ChalkStar size={32} color={C.yellow} />
            </div>
            <div className="absolute top-32 left-8 md:top-28 md:left-20">
              <ChalkStar size={20} color={C.pink} />
            </div>
            <div className="absolute bottom-40 right-16 md:bottom-48 md:right-32">
              <ChalkLightbulb />
            </div>
            <div className="absolute bottom-28 left-12 md:bottom-36 md:left-24">
              <ChalkSpiral color={C.blue} size={44} />
            </div>
            <div className="absolute top-48 right-8 md:top-44 md:right-16">
              <ChalkArrow direction="down" color={C.yellow} size={28} />
            </div>

            {/* Math symbols scattered */}
            <span
              className="absolute top-24 left-20 text-2xl select-none"
              style={{ color: C.yellow, opacity: 0.3, fontFamily: "var(--font-patrick-hand)" }}
              aria-hidden="true"
            >
              &pi;
            </span>
            <span
              className="absolute bottom-44 right-24 text-xl select-none"
              style={{ color: C.pink, opacity: 0.25, fontFamily: "var(--font-patrick-hand)" }}
              aria-hidden="true"
            >
              &Sigma;
            </span>
            <span
              className="absolute top-56 right-40 text-lg select-none"
              style={{ color: C.blue, opacity: 0.3, fontFamily: "var(--font-patrick-hand)" }}
              aria-hidden="true"
            >
              &infin;
            </span>
            <span
              className="absolute bottom-32 left-32 text-2xl select-none"
              style={{ color: C.white, opacity: 0.15, fontFamily: "var(--font-patrick-hand)" }}
              aria-hidden="true"
            >
              + = ?
            </span>
            <span
              className="absolute top-36 left-48 text-lg select-none"
              style={{ color: C.yellow, opacity: 0.2, fontFamily: "var(--font-patrick-hand)" }}
              aria-hidden="true"
            >
              f(x)
            </span>

            {/* Eraser smudges */}
            <EraserSmudge top="18%" left="65%" width={120} height={25} rotate={-5} />
            <EraserSmudge top="72%" left="20%" width={80} height={20} rotate={8} />

            {/* Hero content */}
            <div className="relative z-10 animate-fade-up">
              <h1
                className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold mb-4"
                style={{
                  fontFamily: "var(--font-patrick-hand)",
                  color: C.white,
                  textShadow: `${chalkShadow}, 2px 2px 0px rgba(0,0,0,0.15)`,
                  letterSpacing: "0.04em",
                }}
              >
                Methkal
              </h1>
              <WobbleUnderline color={C.yellow} width={320} style={{ margin: "0 auto 1.5rem" }} />
            </div>

            <p
              className="relative z-10 text-xl md:text-2xl max-w-xl mb-4 animate-fade-up-d1"
              style={{
                fontFamily: "var(--font-architects-daughter)",
                color: C.white,
                textShadow: chalkShadow,
                opacity: 0.9,
                lineHeight: 1.6,
              }}
            >
              Software Engineer &amp; AI Consultant
            </p>

            <p
              className="relative z-10 text-base md:text-lg max-w-md mb-10 animate-fade-up-d2"
              style={{
                fontFamily: "var(--font-architects-daughter)",
                color: C.yellow,
                textShadow: chalkShadowYellow,
                opacity: 0.8,
                lineHeight: 1.5,
              }}
            >
              Building AI-powered products &amp; helping businesses harness artificial intelligence
            </p>

            {/* CTA Buttons */}
            <div className="relative z-10 flex flex-col sm:flex-row gap-4 animate-fade-up-d3">
              <a
                href="#projects"
                className="px-8 py-3 text-lg transition-all duration-200 hover:scale-105"
                style={{
                  fontFamily: "var(--font-patrick-hand)",
                  color: C.white,
                  border: `2px solid ${C.white}`,
                  borderRadius: 4,
                  textShadow: chalkShadow,
                  letterSpacing: "0.05em",
                }}
              >
                See My Work
              </a>
              <a
                href="#newsletter"
                className="px-8 py-3 text-lg transition-all duration-200 hover:scale-105"
                style={{
                  fontFamily: "var(--font-patrick-hand)",
                  color: C.yellow,
                  border: `2px solid ${C.yellow}`,
                  borderRadius: 4,
                  textShadow: chalkShadowYellow,
                  letterSpacing: "0.05em",
                }}
              >
                Join Newsletter
              </a>
            </div>

            {/* Scroll arrow */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10" style={{ animation: "subtlePulse 2.5s ease-in-out infinite" }}>
              <ChalkArrow direction="down" color={C.white} size={36} />
            </div>
          </section>

          {/* ──── ABOUT ──── */}
          <section
            className="relative py-24 px-6 md:px-12 overflow-hidden"
            id="about"
            style={{ background: C.boardDeep }}
          >
            {/* Chalk dust */}
            <ChalkDust top="5%" left="80%" size={4} opacity={0.2} style={{ animation: "dustFloat 5s ease-in-out infinite" }} />
            <ChalkDust top="40%" left="10%" size={3} opacity={0.25} style={{ animation: "dustFloat 6s ease-in-out 1s infinite" }} />
            <ChalkDust top="70%" left="90%" size={5} opacity={0.15} style={{ animation: "dustFloat 4s ease-in-out 2s infinite" }} />

            {/* Eraser smudge */}
            <EraserSmudge top="15%" left="55%" width={100} height={22} rotate={-3} />

            <div className="max-w-4xl mx-auto">
              <SectionHeading color={C.white} underlineColor={C.yellow}>
                About Me
              </SectionHeading>

              <div className="grid md:grid-cols-2 gap-12 items-start">
                {/* Profile chalk frame */}
                <div className="flex flex-col items-center animate-fade-up">
                  <div
                    className="w-48 h-48 md:w-56 md:h-56 rounded-sm flex items-center justify-center mb-6"
                    style={{
                      border: `3px dashed ${C.white}`,
                      borderRadius: 6,
                      opacity: 0.8,
                    }}
                  >
                    {/* Chalk portrait placeholder */}
                    <svg width="80" height="80" viewBox="0 0 80 80" fill="none" aria-hidden="true">
                      <circle cx="40" cy="28" r="16" stroke={C.white} strokeWidth="2" strokeDasharray="3 2" opacity="0.6" />
                      <path d="M16 72c0-13 10.7-24 24-24s24 11 24 24" stroke={C.white} strokeWidth="2" strokeDasharray="3 2" opacity="0.6" />
                    </svg>
                  </div>

                  {/* Stats as equations */}
                  <div className="space-y-3 w-full">
                    {[
                      { label: "Years of Experience", eq: "Years = 8+", color: C.yellow },
                      { label: "Projects Built", eq: "Projects = 50+", color: C.pink },
                      { label: "AI Models Deployed", eq: "Models = 30+", color: C.blue },
                      { label: "Newsletter Subscribers", eq: "Readers = 2k+", color: C.white },
                    ].map((stat) => (
                      <div
                        key={stat.label}
                        className="flex items-center gap-2"
                        style={{
                          fontFamily: "var(--font-patrick-hand)",
                          color: stat.color,
                          textShadow: chalkShadow,
                          fontSize: 18,
                        }}
                      >
                        <span style={{ opacity: 0.5 }}>&bull;</span>
                        <span>{stat.eq}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bio text */}
                <div className="animate-fade-up-d1">
                  <p
                    className="text-base md:text-lg leading-relaxed mb-5"
                    style={{
                      fontFamily: "var(--font-architects-daughter)",
                      color: C.white,
                      textShadow: chalkShadow,
                      opacity: 0.9,
                      lineHeight: 1.8,
                    }}
                  >
                    I&apos;m a software engineer who fell in love with AI and never looked back.
                    I spend my days building intelligent products, consulting with businesses on
                    AI strategy, and writing about the latest in artificial intelligence.
                  </p>

                  <p
                    className="text-base md:text-lg leading-relaxed mb-5"
                    style={{
                      fontFamily: "var(--font-architects-daughter)",
                      color: C.white,
                      textShadow: chalkShadow,
                      opacity: 0.85,
                      lineHeight: 1.8,
                    }}
                  >
                    Whether it&apos;s fine-tuning language models, building full-stack AI apps,
                    or helping a startup figure out where AI fits in their roadmap &mdash;
                    I&apos;m all in. My newsletter breaks down complex AI topics into
                    practical, actionable insights.
                  </p>

                  <p
                    className="text-base md:text-lg leading-relaxed"
                    style={{
                      fontFamily: "var(--font-architects-daughter)",
                      color: C.yellow,
                      textShadow: chalkShadowYellow,
                      opacity: 0.8,
                      lineHeight: 1.8,
                    }}
                  >
                    &quot;The best way to predict the future is to build it.&quot;
                  </p>

                  {/* Hand-drawn underline under the quote */}
                  <WobbleUnderline color={C.yellow} width={180} style={{ marginTop: 4, opacity: 0.5 }} />

                  {/* Decorative doodles */}
                  <div className="mt-6 flex items-center gap-4">
                    <ChalkStar size={18} color={C.pink} />
                    <ChalkArrow direction="right" color={C.blue} size={24} />
                    <span
                      style={{
                        fontFamily: "var(--font-patrick-hand)",
                        color: C.blue,
                        textShadow: chalkShadowBlue,
                        fontSize: 14,
                        opacity: 0.7,
                      }}
                    >
                      keep scrolling...
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ──── PROJECTS ──── */}
          <section
            className="relative py-24 px-6 md:px-12 overflow-hidden"
            id="projects"
            style={{ background: C.board }}
          >
            {/* Chalk dust */}
            <ChalkDust top="8%" left="20%" size={4} opacity={0.22} style={{ animation: "dustFloat 5.5s ease-in-out infinite" }} />
            <ChalkDust top="50%" left="85%" size={3} opacity={0.18} style={{ animation: "dustFloat 4s ease-in-out 1.5s infinite" }} />
            <ChalkDust top="85%" left="40%" size={5} opacity={0.14} style={{ animation: "dustFloat 6.5s ease-in-out 0.5s infinite" }} />

            {/* Eraser smudge */}
            <EraserSmudge top="30%" left="70%" width={110} height={28} rotate={5} />

            {/* Decorative math */}
            <span
              className="absolute top-16 right-16 text-xl select-none"
              style={{ color: C.yellow, opacity: 0.2, fontFamily: "var(--font-patrick-hand)" }}
              aria-hidden="true"
            >
              AI &gt; all
            </span>
            <span
              className="absolute bottom-20 left-16 text-lg select-none"
              style={{ color: C.pink, opacity: 0.18, fontFamily: "var(--font-patrick-hand)" }}
              aria-hidden="true"
            >
              &#x2206;x / &#x2206;t
            </span>

            <div className="max-w-5xl mx-auto">
              <SectionHeading color={C.white} underlineColor={C.pink}>
                Projects
              </SectionHeading>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="animate-fade-up">
                  <ProjectCard
                    title="AI Content Engine"
                    description="A full-stack platform that generates, edits, and optimizes marketing content using LLMs. Handles long-form articles, social posts, and email campaigns with human-level quality."
                    tags={["Next.js", "GPT-4", "LangChain", "Postgres"]}
                    accentColor={C.yellow}
                  />
                </div>
                <div className="animate-fade-up-d1">
                  <ProjectCard
                    title="Smart Document Analyzer"
                    description="Upload any PDF or document and get instant summaries, key insights, and Q&A powered by retrieval-augmented generation. Built for enterprise knowledge management."
                    tags={["Python", "RAG", "Pinecone", "FastAPI"]}
                    accentColor={C.pink}
                  />
                </div>
                <div className="animate-fade-up-d2">
                  <ProjectCard
                    title="Voice AI Assistant"
                    description="Real-time voice assistant for customer support that understands context, handles multi-turn conversations, and integrates with existing CRM systems."
                    tags={["Whisper", "TTS", "WebSockets", "React"]}
                    accentColor={C.blue}
                  />
                </div>
                <div className="animate-fade-up-d3">
                  <ProjectCard
                    title="AI Newsletter Platform"
                    description="Automated newsletter system that curates AI news, generates summaries, and personalizes content for each subscriber based on their reading history."
                    tags={["TypeScript", "OpenAI", "Resend", "Cron"]}
                    accentColor={C.white}
                  />
                </div>
              </div>

              {/* Decorative elements between cards */}
              <div className="flex justify-center mt-10 gap-6 items-center">
                <ChalkSpiral color={C.yellow} size={30} />
                <span
                  style={{
                    fontFamily: "var(--font-architects-daughter)",
                    color: C.white,
                    textShadow: chalkShadow,
                    opacity: 0.5,
                    fontSize: 14,
                  }}
                >
                  ... and many more in the works
                </span>
                <ChalkSpiral color={C.pink} size={30} />
              </div>
            </div>
          </section>

          {/* ──── SERVICES ──── */}
          <section
            className="relative py-24 px-6 md:px-12 overflow-hidden"
            id="services"
            style={{ background: C.boardDeep }}
          >
            {/* Chalk dust */}
            <ChalkDust top="12%" left="75%" size={3} opacity={0.2} style={{ animation: "dustFloat 5s ease-in-out 0.5s infinite" }} />
            <ChalkDust top="60%" left="5%" size={4} opacity={0.16} style={{ animation: "dustFloat 6s ease-in-out 2s infinite" }} />
            <ChalkDust top="88%" left="50%" size={5} opacity={0.2} style={{ animation: "dustFloat 4.5s ease-in-out 1s infinite" }} />

            {/* Eraser marks */}
            <EraserSmudge top="45%" left="80%" width={90} height={20} rotate={-8} />

            {/* Decorative arrow connections */}
            <svg
              className="absolute hidden md:block"
              style={{ top: "35%", left: "50%", transform: "translateX(-50%)", opacity: 0.15 }}
              width="400"
              height="300"
              viewBox="0 0 400 300"
              fill="none"
              aria-hidden="true"
            >
              <path d="M50 20 Q200 0 350 20" stroke={C.white} strokeWidth="1" strokeDasharray="5 4" />
              <path d="M50 100 Q200 80 350 100" stroke={C.yellow} strokeWidth="1" strokeDasharray="5 4" />
              <path d="M50 180 Q200 160 350 180" stroke={C.pink} strokeWidth="1" strokeDasharray="5 4" />
              <path d="M50 260 Q200 240 350 260" stroke={C.blue} strokeWidth="1" strokeDasharray="5 4" />
              {/* Vertical connecting lines */}
              <path d="M200 20v260" stroke={C.white} strokeWidth="0.5" strokeDasharray="3 6" opacity="0.5" />
            </svg>

            <div className="max-w-3xl mx-auto relative z-10">
              <SectionHeading color={C.white} underlineColor={C.blue}>
                Services
              </SectionHeading>

              <div className="space-y-8">
                <div className="animate-fade-up">
                  <ServiceItem
                    number={1}
                    title="AI Strategy Consulting"
                    description="Helping businesses identify where AI can create the most value. From feasibility studies to full roadmaps, I'll guide your AI transformation from concept to deployment."
                    color={C.yellow}
                  />
                </div>

                {/* Connecting chalk arrow */}
                <div className="flex justify-center" aria-hidden="true">
                  <ChalkArrow direction="down" color={C.white} size={24} style={{ opacity: 0.3 }} />
                </div>

                <div className="animate-fade-up-d1">
                  <ServiceItem
                    number={2}
                    title="Custom AI Development"
                    description="Building bespoke AI-powered applications tailored to your needs. Whether it's chatbots, recommendation engines, content generators, or data pipelines — I build it end to end."
                    color={C.pink}
                  />
                </div>

                <div className="flex justify-center" aria-hidden="true">
                  <ChalkArrow direction="down" color={C.white} size={24} style={{ opacity: 0.3 }} />
                </div>

                <div className="animate-fade-up-d2">
                  <ServiceItem
                    number={3}
                    title="LLM Fine-Tuning & Integration"
                    description="Optimizing language models for your specific domain. I handle training data curation, fine-tuning, evaluation, and production deployment with best practices for cost and latency."
                    color={C.blue}
                  />
                </div>

                <div className="flex justify-center" aria-hidden="true">
                  <ChalkArrow direction="down" color={C.white} size={24} style={{ opacity: 0.3 }} />
                </div>

                <div className="animate-fade-up-d3">
                  <ServiceItem
                    number={4}
                    title="Technical Writing & Newsletter"
                    description="Clear, insightful content about AI and technology. I write newsletter editions, blog posts, tutorials, and documentation that make complex topics accessible to all audiences."
                    color={C.white}
                  />
                </div>
              </div>

              {/* Side doodle */}
              <div className="absolute -right-4 top-1/2 hidden lg:block" aria-hidden="true">
                <ChalkStar size={20} color={C.yellow} style={{ marginBottom: 12 }} />
                <ChalkStar size={14} color={C.pink} style={{ marginBottom: 12, marginLeft: 8 }} />
                <ChalkStar size={18} color={C.blue} />
              </div>
            </div>
          </section>

          {/* ──── NEWSLETTER ──── */}
          <section
            className="relative py-24 px-6 md:px-12 overflow-hidden"
            id="newsletter"
            style={{ background: C.board }}
          >
            {/* Chalk dust */}
            <ChalkDust top="10%" left="30%" size={4} opacity={0.2} style={{ animation: "dustFloat 5s ease-in-out infinite" }} />
            <ChalkDust top="70%" left="80%" size={3} opacity={0.25} style={{ animation: "dustFloat 6s ease-in-out 2s infinite" }} />

            {/* Doodle decorations */}
            <div className="absolute top-16 left-8 md:left-16">
              <ChalkEnvelope />
            </div>
            <div className="absolute top-12 right-8 md:right-20">
              <ChalkPaperPlane style={{ transform: "rotate(-15deg)" }} />
            </div>
            <div className="absolute bottom-16 left-12">
              <ChalkStar size={22} color={C.yellow} />
            </div>
            <div className="absolute bottom-20 right-16">
              <ChalkStar size={16} color={C.pink} />
            </div>

            {/* Eraser smudge */}
            <EraserSmudge top="60%" left="15%" width={100} height={24} rotate={4} />

            <div className="max-w-lg mx-auto text-center relative z-10">
              {/* Stars around heading */}
              <div className="flex items-center justify-center gap-3 mb-2">
                <ChalkStar size={20} color={C.yellow} />
                <ChalkStar size={14} color={C.pink} />
              </div>

              <h2
                className="text-4xl md:text-5xl font-bold mb-2 animate-fade-up"
                style={{
                  fontFamily: "var(--font-patrick-hand)",
                  color: C.white,
                  textShadow: chalkShadow,
                }}
              >
                Subscribe!
              </h2>

              <div className="flex items-center justify-center gap-3 mb-6">
                <ChalkStar size={14} color={C.blue} />
                <ChalkStar size={20} color={C.yellow} />
              </div>

              <WobbleUnderline color={C.yellow} width={200} style={{ margin: "0 auto 1.5rem" }} />

              <p
                className="text-base md:text-lg mb-8 animate-fade-up-d1"
                style={{
                  fontFamily: "var(--font-architects-daughter)",
                  color: C.white,
                  textShadow: chalkShadow,
                  opacity: 0.85,
                  lineHeight: 1.7,
                }}
              >
                Get weekly AI insights, project updates, and practical tips
                delivered straight to your inbox. No spam, no fluff &mdash; just
                the good stuff.
              </p>

              {/* Email form (visual only, server component) */}
              <div className="animate-fade-up-d2">
                <div className="flex flex-col sm:flex-row gap-3 items-center justify-center">
                  <div
                    className="relative flex-1 w-full sm:w-auto"
                    style={{
                      border: `2px dashed ${C.white}`,
                      borderRadius: 4,
                      padding: "10px 16px",
                      opacity: 0.7,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "var(--font-architects-daughter)",
                        color: C.white,
                        opacity: 0.5,
                        fontSize: 14,
                      }}
                    >
                      your.email@example.com
                    </span>
                  </div>
                  <div
                    className="px-6 py-3 cursor-pointer transition-all duration-200 hover:scale-105"
                    style={{
                      border: `2px solid ${C.yellow}`,
                      borderRadius: 20,
                      fontFamily: "var(--font-patrick-hand)",
                      color: C.yellow,
                      textShadow: chalkShadowYellow,
                      fontSize: 18,
                      letterSpacing: "0.05em",
                    }}
                  >
                    Subscribe &rarr;
                  </div>
                </div>

                <p
                  className="mt-4 text-xs"
                  style={{
                    fontFamily: "var(--font-architects-daughter)",
                    color: C.white,
                    opacity: 0.4,
                    textShadow: chalkShadow,
                  }}
                >
                  Join 2,000+ readers &bull; Unsubscribe anytime
                </p>
              </div>
            </div>
          </section>

          {/* ──── CONTACT / FOOTER ──── */}
          <footer
            className="relative py-16 px-6 md:px-12 overflow-hidden"
            id="contact"
            style={{ background: C.boardDeep }}
          >
            {/* Chalk dust */}
            <ChalkDust top="15%" left="60%" size={3} opacity={0.2} style={{ animation: "dustFloat 5s ease-in-out infinite" }} />
            <ChalkDust top="50%" left="20%" size={4} opacity={0.18} style={{ animation: "dustFloat 4.5s ease-in-out 1s infinite" }} />

            <div className="max-w-3xl mx-auto text-center relative z-10">
              <SectionHeading color={C.white} underlineColor={C.white}>
                Get In Touch
              </SectionHeading>

              {/* Social links as chalk text */}
              <div className="flex flex-wrap justify-center gap-8 mb-12 animate-fade-up">
                {[
                  { label: "Twitter / X", icon: "@", href: "#" },
                  { label: "LinkedIn", icon: "in", href: "#" },
                  { label: "GitHub", icon: "</>", href: "#" },
                  { label: "Email", icon: "\u2709", href: "#" },
                ].map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="chalk-link flex items-center gap-2 transition-all duration-200 hover:scale-105"
                    style={{
                      fontFamily: "var(--font-architects-daughter)",
                      color: C.white,
                      textShadow: chalkShadow,
                      opacity: 0.8,
                      fontSize: 16,
                    }}
                  >
                    <span
                      className="inline-flex items-center justify-center w-8 h-8 rounded-full"
                      style={{
                        border: `1.5px solid ${C.white}`,
                        fontSize: 12,
                        opacity: 0.7,
                      }}
                    >
                      {link.icon}
                    </span>
                    {link.label}
                  </a>
                ))}
              </div>

              {/* Small chalk doodles */}
              <div className="flex justify-center gap-6 mb-8" aria-hidden="true">
                <ChalkStar size={14} color={C.yellow} />
                <ChalkSpiral size={24} color={C.pink} />
                <ChalkStar size={14} color={C.blue} />
              </div>

              {/* Fun closing */}
              <p
                className="text-2xl md:text-3xl mb-6 animate-fade-up-d1"
                style={{
                  fontFamily: "var(--font-patrick-hand)",
                  color: C.yellow,
                  textShadow: chalkShadowYellow,
                  letterSpacing: "0.03em",
                }}
              >
                Class Dismissed! &#x1F514;
              </p>

              <WobbleUnderline color={C.yellow} width={180} style={{ margin: "0 auto 2rem" }} />

              {/* Chalk tray */}
              <div
                className="w-full h-3 rounded-sm mb-6"
                style={{
                  background: `linear-gradient(180deg, ${C.woodLight} 0%, ${C.wood} 60%, ${C.woodDark} 100%)`,
                  boxShadow: "0 2px 4px rgba(0,0,0,0.3)",
                }}
                aria-hidden="true"
              />

              {/* Chalk pieces on the tray */}
              <div className="flex justify-center gap-4 mb-8" aria-hidden="true">
                <div
                  className="w-12 h-3 rounded-sm"
                  style={{ background: C.white, opacity: 0.6, transform: "rotate(-2deg)" }}
                />
                <div
                  className="w-8 h-3 rounded-sm"
                  style={{ background: C.yellow, opacity: 0.5, transform: "rotate(3deg)" }}
                />
                <div
                  className="w-10 h-3 rounded-sm"
                  style={{ background: C.pink, opacity: 0.5, transform: "rotate(-1deg)" }}
                />
                <div
                  className="w-6 h-3 rounded-sm"
                  style={{ background: C.blue, opacity: 0.5, transform: "rotate(4deg)" }}
                />
              </div>

              {/* Copyright */}
              <p
                className="text-xs"
                style={{
                  fontFamily: "var(--font-architects-daughter)",
                  color: C.white,
                  opacity: 0.35,
                  textShadow: chalkShadow,
                }}
              >
                &copy; {new Date().getFullYear()} Methkal &mdash; Written in chalk, built with code.
              </p>
            </div>
          </footer>
        </main>

        {/* Bottom wooden frame bar */}
        <div
          className="w-full h-5"
          style={{
            background: `linear-gradient(0deg, ${C.woodLight} 0%, ${C.wood} 60%, ${C.woodDark} 100%)`,
            boxShadow: "0 -2px 8px rgba(0,0,0,0.4)",
          }}
        />
      </div>
    </>
  );
}
