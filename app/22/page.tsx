import Link from "next/link";

/* ─── Palette Constants ─── */
const DEEP_DARK   = "#0a1628";
const MID_BLUE    = "#0d2847";
const OCEAN_BLUE  = "#1a5276";
const TEAL        = "#00d4aa";
const CORAL_PINK  = "#ff6b9d";
const LIGHT_WATER = "#c8e6ff";

/* ─── Helper Components ─── */

function Bubble({
  size,
  left,
  delay,
  duration,
  opacity,
  style,
}: {
  size: number;
  left: string;
  delay: string;
  duration?: string;
  opacity?: number;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className="absolute rounded-full animate-bubble"
      style={{
        width: size,
        height: size,
        left,
        bottom: "-10%",
        animationDelay: delay,
        animationDuration: duration || "6s",
        opacity: opacity || 0.4,
        background: `radial-gradient(circle at 30% 30%, rgba(200,230,255,0.25), rgba(0,212,170,0.08))`,
        border: `1px solid rgba(0,212,170,0.2)`,
        boxShadow: `inset 0 0 ${size / 3}px rgba(200,230,255,0.1), 0 0 ${size / 2}px rgba(0,212,170,0.1)`,
        ...style,
      }}
    />
  );
}

function Jellyfish({
  className,
  color,
  size,
  style,
}: {
  className?: string;
  color?: string;
  size?: number;
  style?: React.CSSProperties;
}) {
  const c = color || TEAL;
  const s = size || 60;
  return (
    <svg
      width={s}
      height={s * 1.4}
      viewBox="0 0 60 84"
      fill="none"
      className={className}
      style={{
        filter: `drop-shadow(0 0 12px ${c}66)`,
        ...style,
      }}
    >
      {/* dome */}
      <ellipse cx="30" cy="24" rx="26" ry="22" fill={`${c}22`} stroke={c} strokeWidth="1.5" />
      <ellipse cx="30" cy="24" rx="18" ry="14" fill={`${c}11`} />
      {/* tentacles */}
      <path d="M12 30 Q8 50 14 70" stroke={c} strokeWidth="1.2" fill="none" opacity="0.6" />
      <path d="M20 34 Q16 55 22 78" stroke={c} strokeWidth="1" fill="none" opacity="0.5" />
      <path d="M30 36 Q30 58 30 84" stroke={c} strokeWidth="1.2" fill="none" opacity="0.6" />
      <path d="M40 34 Q44 55 38 78" stroke={c} strokeWidth="1" fill="none" opacity="0.5" />
      <path d="M48 30 Q52 50 46 70" stroke={c} strokeWidth="1.2" fill="none" opacity="0.6" />
      {/* glow center */}
      <circle cx="30" cy="20" r="4" fill={c} opacity="0.3" />
    </svg>
  );
}

function CoralBranch({
  color,
  height,
  flip,
  style,
}: {
  color?: string;
  height?: number;
  flip?: boolean;
  style?: React.CSSProperties;
}) {
  const c = color || CORAL_PINK;
  const h = height || 120;
  return (
    <svg
      width={h * 0.6}
      height={h}
      viewBox="0 0 72 120"
      fill="none"
      style={{
        transform: flip ? "scaleX(-1)" : undefined,
        filter: `drop-shadow(0 0 8px ${c}44)`,
        ...style,
      }}
    >
      <path d="M36 120 Q36 90 30 70 Q24 50 18 40 Q12 30 8 15" stroke={c} strokeWidth="3" fill="none" opacity="0.7" />
      <path d="M36 120 Q38 85 42 65 Q46 45 50 35 Q54 25 58 10" stroke={c} strokeWidth="2.5" fill="none" opacity="0.6" />
      <path d="M30 70 Q22 60 16 55" stroke={c} strokeWidth="2" fill="none" opacity="0.5" />
      <path d="M42 65 Q50 58 56 50" stroke={c} strokeWidth="2" fill="none" opacity="0.5" />
      <path d="M18 40 Q10 35 6 25" stroke={c} strokeWidth="1.5" fill="none" opacity="0.4" />
      <circle cx="8" cy="15" r="3" fill={c} opacity="0.5" />
      <circle cx="58" cy="10" r="3" fill={c} opacity="0.5" />
      <circle cx="16" cy="55" r="2.5" fill={c} opacity="0.4" />
      <circle cx="56" cy="50" r="2.5" fill={c} opacity="0.4" />
      <circle cx="6" cy="25" r="2" fill={c} opacity="0.35" />
    </svg>
  );
}

function Caustics({ opacity, style }: { opacity?: number; style?: React.CSSProperties }) {
  return (
    <div
      className="absolute inset-0 pointer-events-none"
      style={{
        opacity: opacity || 0.08,
        background: `
          repeating-linear-gradient(
            45deg,
            transparent,
            transparent 30px,
            rgba(200,230,255,0.15) 30px,
            rgba(200,230,255,0.15) 32px
          ),
          repeating-linear-gradient(
            -30deg,
            transparent,
            transparent 25px,
            rgba(0,212,170,0.1) 25px,
            rgba(0,212,170,0.1) 27px
          ),
          repeating-linear-gradient(
            60deg,
            transparent,
            transparent 40px,
            rgba(200,230,255,0.08) 40px,
            rgba(200,230,255,0.08) 42px
          )
        `,
        ...style,
      }}
    />
  );
}

function Placeholder({
  label,
  style,
}: {
  label?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className="flex items-center justify-center rounded-full"
      style={{
        width: 160,
        height: 160,
        background: `radial-gradient(circle, ${MID_BLUE}, ${DEEP_DARK})`,
        border: `3px solid ${OCEAN_BLUE}`,
        boxShadow: `0 0 25px rgba(0,212,170,0.3), inset 0 0 30px rgba(0,212,170,0.1)`,
        ...style,
      }}
    >
      <span
        style={{
          fontFamily: "var(--font-comfortaa)",
          color: TEAL,
          fontSize: 14,
          opacity: 0.7,
        }}
      >
        {label || "DEPTH"}
      </span>
    </div>
  );
}

function BioGlowDot({ color, style }: { color?: string; style?: React.CSSProperties }) {
  return (
    <div
      className="rounded-full animate-swell"
      style={{
        width: 6,
        height: 6,
        background: color || TEAL,
        boxShadow: `0 0 10px ${color || TEAL}88, 0 0 20px ${color || TEAL}44`,
        ...style,
      }}
    />
  );
}

function SmallFish({ color, style }: { color?: string; style?: React.CSSProperties }) {
  const c = color || TEAL;
  return (
    <svg width="32" height="16" viewBox="0 0 32 16" fill="none" style={{ filter: `drop-shadow(0 0 6px ${c}66)`, ...style }}>
      <ellipse cx="14" cy="8" rx="12" ry="6" fill={`${c}33`} stroke={c} strokeWidth="0.8" />
      <polygon points="26,8 32,3 32,13" fill={`${c}44`} stroke={c} strokeWidth="0.6" />
      <circle cx="8" cy="7" r="1.5" fill={c} opacity="0.8" />
    </svg>
  );
}

function Seaweed({ height, left, style }: { height?: number; left?: string; style?: React.CSSProperties }) {
  const h = height || 100;
  return (
    <svg
      width="20"
      height={h}
      viewBox={`0 0 20 ${h}`}
      fill="none"
      className="animate-sway"
      style={{
        position: "absolute",
        bottom: 0,
        left: left || "10%",
        filter: `drop-shadow(0 0 4px rgba(0,212,170,0.2))`,
        ...style,
      }}
    >
      <path
        d={`M10 ${h} Q5 ${h * 0.7} 12 ${h * 0.5} Q4 ${h * 0.3} 10 ${h * 0.1} Q8 ${h * 0.05} 10 0`}
        stroke={`${TEAL}66`}
        strokeWidth="3"
        fill="none"
      />
    </svg>
  );
}

/* ─── Section Wrapper ─── */
function Section({
  children,
  bg,
  id,
  className,
  style,
}: {
  children: React.ReactNode;
  bg?: string;
  id?: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <section
      id={id}
      className={`relative overflow-hidden ${className || ""}`}
      style={{ background: bg || DEEP_DARK, ...style }}
    >
      {children}
    </section>
  );
}

/* ─── Project Card ─── */
function ProjectCard({
  name,
  description,
  tags,
  accent,
  delay,
  style,
}: {
  name: string;
  description: string;
  tags: string[];
  accent: string;
  delay: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className="relative rounded-2xl p-6 animate-fade-up"
      style={{
        animationDelay: delay,
        background: `linear-gradient(145deg, ${MID_BLUE}ee, ${DEEP_DARK}dd)`,
        border: `1px solid ${accent}44`,
        boxShadow: `0 0 20px ${accent}22, inset 0 0 30px rgba(0,0,0,0.3)`,
        backdropFilter: "blur(8px)",
        ...style,
      }}
    >
      <Caustics opacity={0.04} />
      {/* Bubble decoration */}
      <div className="absolute top-3 right-3">
        <div
          className="rounded-full animate-bubble"
          style={{
            width: 12,
            height: 12,
            border: `1px solid ${accent}55`,
            background: `${accent}11`,
            animationDelay: delay,
          }}
        />
      </div>
      <div className="absolute top-8 right-6">
        <div
          className="rounded-full animate-bubble"
          style={{
            width: 7,
            height: 7,
            border: `1px solid ${accent}44`,
            background: `${accent}0a`,
            animationDelay: `${parseFloat(delay) + 0.5}s`,
          }}
        />
      </div>
      <div
        className="w-3 h-3 rounded-full mb-4"
        style={{
          background: accent,
          boxShadow: `0 0 12px ${accent}88, 0 0 24px ${accent}44`,
        }}
      />
      <h3
        className="text-xl font-bold mb-2"
        style={{
          fontFamily: "var(--font-permanent-marker)",
          color: accent,
          textShadow: `0 0 15px ${accent}66`,
        }}
      >
        {name}
      </h3>
      <p
        className="text-sm leading-relaxed mb-4"
        style={{ fontFamily: "var(--font-comfortaa)", color: `${LIGHT_WATER}bb` }}
      >
        {description}
      </p>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="text-xs px-3 py-1 rounded-full"
            style={{
              fontFamily: "var(--font-comfortaa)",
              color: accent,
              border: `1px solid ${accent}44`,
              background: `${accent}11`,
            }}
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ─── Service Card ─── */
function ServiceCard({
  title,
  description,
  icon,
  delay,
  style,
}: {
  title: string;
  description: string;
  icon: string;
  delay: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className="relative rounded-3xl p-6 animate-fade-up"
      style={{
        animationDelay: delay,
        background: `linear-gradient(160deg, ${MID_BLUE}cc, #081a30ee)`,
        border: `1px solid ${CORAL_PINK}33`,
        boxShadow: `0 0 15px ${CORAL_PINK}15`,
        ...style,
      }}
    >
      {/* Bioluminescent dots */}
      <div className="absolute top-4 right-4 flex gap-1.5">
        <BioGlowDot color={CORAL_PINK} style={{ animationDelay: "0s" }} />
        <BioGlowDot color={CORAL_PINK} style={{ animationDelay: "0.5s" }} />
        <BioGlowDot color={CORAL_PINK} style={{ animationDelay: "1s" }} />
      </div>
      <div
        className="text-3xl mb-4"
        style={{ filter: `drop-shadow(0 0 8px ${CORAL_PINK}66)` }}
      >
        {icon}
      </div>
      <h3
        className="text-lg font-bold mb-2"
        style={{
          fontFamily: "var(--font-permanent-marker)",
          color: CORAL_PINK,
          textShadow: `0 0 10px ${CORAL_PINK}44`,
        }}
      >
        {title}
      </h3>
      <p
        className="text-sm leading-relaxed"
        style={{ fontFamily: "var(--font-comfortaa)", color: `${LIGHT_WATER}aa` }}
      >
        {description}
      </p>
    </div>
  );
}

/* ─── Main Page ─── */
export default function UnderwaterPage() {
  return (
    <main
      style={{
        background: DEEP_DARK,
        color: LIGHT_WATER,
        minHeight: "100vh",
        fontFamily: "var(--font-comfortaa)",
      }}
    >
      {/* Back to Home */}
      <div className="fixed top-4 left-4 z-50">
        <Link
          href="/"
          className="flex items-center gap-2 px-4 py-2 rounded-full text-sm transition-all duration-300"
          style={{
            fontFamily: "var(--font-comfortaa)",
            color: TEAL,
            background: `${DEEP_DARK}dd`,
            border: `1px solid ${TEAL}33`,
            boxShadow: `0 0 15px ${TEAL}22`,
            backdropFilter: "blur(10px)",
          }}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M10 12L6 8L10 4" stroke={TEAL} strokeWidth="2" strokeLinecap="round" />
          </svg>
          Surface
        </Link>
      </div>

      {/* ═══════════════════════════════════════════
          HERO — Full-height Deep Ocean
          ═══════════════════════════════════════════ */}
      <Section
        id="hero"
        className="min-h-screen flex flex-col items-center justify-center px-6"
        style={{
          background: `linear-gradient(180deg,
            #0f2a4a 0%,
            ${MID_BLUE} 20%,
            ${DEEP_DARK} 60%,
            #060e1c 100%
          )`,
        }}
      >
        {/* Water surface caustics at top */}
        <div
          className="absolute top-0 left-0 right-0 h-48 pointer-events-none"
          style={{
            background: `
              repeating-linear-gradient(
                90deg,
                transparent,
                transparent 60px,
                rgba(200,230,255,0.06) 60px,
                rgba(200,230,255,0.06) 62px
              ),
              repeating-linear-gradient(
                80deg,
                transparent,
                transparent 80px,
                rgba(0,212,170,0.04) 80px,
                rgba(0,212,170,0.04) 83px
              ),
              repeating-linear-gradient(
                100deg,
                transparent,
                transparent 45px,
                rgba(200,230,255,0.05) 45px,
                rgba(200,230,255,0.05) 47px
              )
            `,
            maskImage: "linear-gradient(to bottom, white 0%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to bottom, white 0%, transparent 100%)",
          }}
        />

        <Caustics opacity={0.06} />

        {/* Bubbles */}
        <Bubble size={18} left="8%" delay="0s" duration="7s" opacity={0.3} />
        <Bubble size={10} left="15%" delay="1.2s" duration="5s" opacity={0.25} />
        <Bubble size={24} left="25%" delay="0.5s" duration="8s" opacity={0.35} />
        <Bubble size={8} left="35%" delay="2.5s" duration="6s" opacity={0.2} />
        <Bubble size={14} left="55%" delay="0.8s" duration="7.5s" opacity={0.3} />
        <Bubble size={20} left="70%" delay="1.8s" duration="6.5s" opacity={0.35} />
        <Bubble size={12} left="80%" delay="3s" duration="5.5s" opacity={0.25} />
        <Bubble size={16} left="90%" delay="0.3s" duration="8s" opacity={0.3} />
        <Bubble size={6} left="45%" delay="4s" duration="5s" opacity={0.2} />
        <Bubble size={22} left="62%" delay="2s" duration="9s" opacity={0.3} />

        {/* Jellyfish */}
        <div className="absolute top-24 left-10 animate-float" style={{ animationDelay: "0s", animationDuration: "8s" }}>
          <Jellyfish color={TEAL} size={50} />
        </div>
        <div className="absolute top-48 right-16 animate-float" style={{ animationDelay: "2s", animationDuration: "10s" }}>
          <Jellyfish color={CORAL_PINK} size={40} />
        </div>
        <div className="absolute bottom-32 left-1/4 animate-float" style={{ animationDelay: "4s", animationDuration: "7s" }}>
          <Jellyfish color={`${TEAL}cc`} size={35} />
        </div>

        {/* Main Heading */}
        <div className="relative z-10 text-center">
          <h1
            className="text-7xl md:text-9xl font-bold mb-6 animate-fade-up tracking-wider"
            style={{
              fontFamily: "var(--font-permanent-marker)",
              color: TEAL,
              textShadow: `
                0 0 20px ${TEAL}88,
                0 0 40px ${TEAL}44,
                0 0 80px ${TEAL}22,
                0 2px 4px rgba(0,0,0,0.5)
              `,
            }}
          >
            METHKAL
          </h1>

          <p
            className="text-lg md:text-xl mb-3 animate-fade-up"
            style={{
              fontFamily: "var(--font-comfortaa)",
              color: LIGHT_WATER,
              animationDelay: "0.2s",
              textShadow: `0 0 10px ${TEAL}33`,
            }}
          >
            Software Engineer & AI Consultant
          </p>

          <p
            className="text-sm md:text-base mb-10 animate-fade-up max-w-md mx-auto"
            style={{
              fontFamily: "var(--font-comfortaa)",
              color: `${LIGHT_WATER}88`,
              animationDelay: "0.4s",
            }}
          >
            Exploring the depths of artificial intelligence &mdash; building, consulting, and illuminating the deep.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up" style={{ animationDelay: "0.6s" }}>
            <a
              href="#projects"
              className="px-8 py-3 rounded-full text-sm font-semibold transition-all duration-300"
              style={{
                fontFamily: "var(--font-comfortaa)",
                color: DEEP_DARK,
                background: `linear-gradient(135deg, ${TEAL}, ${TEAL}cc)`,
                boxShadow: `0 0 25px ${TEAL}55, 0 0 50px ${TEAL}22`,
              }}
            >
              Dive Deeper
            </a>
            <a
              href="#contact"
              className="px-8 py-3 rounded-full text-sm font-semibold transition-all duration-300"
              style={{
                fontFamily: "var(--font-comfortaa)",
                color: TEAL,
                background: "transparent",
                border: `2px solid ${TEAL}66`,
                boxShadow: `0 0 20px ${TEAL}22, inset 0 0 20px ${TEAL}08`,
              }}
            >
              Send a Signal
            </a>
          </div>
        </div>

        {/* Depth indicator */}
        <div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-swell"
          style={{ animationDuration: "3s" }}
        >
          <span className="text-xs" style={{ fontFamily: "var(--font-comfortaa)", color: `${TEAL}66` }}>
            descend
          </span>
          <svg width="20" height="24" viewBox="0 0 20 24" fill="none">
            <path d="M10 0L10 18M10 18L4 12M10 18L16 12" stroke={`${TEAL}66`} strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </div>
      </Section>

      {/* ═══════════════════════════════════════════
          ABOUT — Deeper Water Zone
          ═══════════════════════════════════════════ */}
      <Section
        id="about"
        className="py-24 px-6"
        style={{
          background: `linear-gradient(180deg, #060e1c 0%, ${DEEP_DARK} 15%, #081a30 100%)`,
        }}
      >
        <Caustics opacity={0.04} />

        {/* Coral decorations */}
        <div className="absolute bottom-0 left-4">
          <CoralBranch color={CORAL_PINK} height={140} />
        </div>
        <div className="absolute bottom-0 right-8">
          <CoralBranch color={TEAL} height={100} flip />
        </div>

        <div className="max-w-4xl mx-auto relative z-10">
          <h2
            className="text-4xl md:text-5xl font-bold text-center mb-16 animate-fade-up"
            style={{
              fontFamily: "var(--font-permanent-marker)",
              color: TEAL,
              textShadow: `0 0 20px ${TEAL}55, 0 0 40px ${TEAL}22`,
            }}
          >
            About the Explorer
          </h2>

          <div
            className="relative rounded-3xl p-8 md:p-12 animate-fade-up"
            style={{
              animationDelay: "0.2s",
              background: `linear-gradient(145deg, ${MID_BLUE}cc, ${DEEP_DARK}ee)`,
              border: `1px solid ${TEAL}33`,
              boxShadow: `0 0 30px ${TEAL}15, inset 0 0 40px rgba(0,0,0,0.3)`,
              backdropFilter: "blur(12px)",
            }}
          >
            <Caustics opacity={0.03} />

            <div className="flex flex-col md:flex-row items-center gap-10">
              {/* Porthole Profile */}
              <div className="flex-shrink-0 relative">
                <div
                  className="rounded-full flex items-center justify-center"
                  style={{
                    width: 180,
                    height: 180,
                    background: `conic-gradient(from 0deg, ${OCEAN_BLUE}, #2a6a90, ${OCEAN_BLUE}, #1a4a6a, ${OCEAN_BLUE})`,
                    padding: 8,
                    boxShadow: `
                      0 0 30px ${TEAL}22,
                      inset 0 0 20px rgba(0,0,0,0.5),
                      0 4px 12px rgba(0,0,0,0.4)
                    `,
                  }}
                >
                  <Placeholder label="M" style={{ width: 164, height: 164, fontSize: 48 }} />
                </div>
                {/* Porthole bolts */}
                {[0, 90, 180, 270].map((deg) => (
                  <div
                    key={deg}
                    className="absolute w-3 h-3 rounded-full"
                    style={{
                      background: `${OCEAN_BLUE}`,
                      border: `1px solid ${LIGHT_WATER}33`,
                      top: "50%",
                      left: "50%",
                      transform: `rotate(${deg}deg) translate(88px) translate(-50%, -50%)`,
                    }}
                  />
                ))}
              </div>

              {/* Bio Text */}
              <div className="flex-1 text-center md:text-left">
                <p
                  className="text-base leading-relaxed mb-4"
                  style={{ fontFamily: "var(--font-comfortaa)", color: `${LIGHT_WATER}dd` }}
                >
                  Software engineer and AI consultant navigating the depths of artificial intelligence.
                  Passionate about building AI-powered products and helping businesses harness the
                  transformative power of intelligent systems.
                </p>
                <p
                  className="text-sm leading-relaxed mb-6"
                  style={{ fontFamily: "var(--font-comfortaa)", color: `${LIGHT_WATER}99` }}
                >
                  From deep-learning architectures to practical AI applications, I explore the uncharted
                  waters of technology. Running a newsletter that surfaces insights from the depths,
                  providing consultancy to guide organizations through AI transformation, and building
                  projects that push the boundaries of what is possible.
                </p>

                {/* Bioluminescent Stats */}
                <div className="flex flex-wrap gap-6 justify-center md:justify-start">
                  {[
                    { label: "Years Deep", value: "8+" },
                    { label: "AI Projects", value: "50+" },
                    { label: "Clients Guided", value: "30+" },
                    { label: "Subscribers", value: "2K+" },
                  ].map((stat, i) => (
                    <div key={stat.label} className="text-center">
                      <div
                        className="text-2xl font-bold animate-swell"
                        style={{
                          fontFamily: "var(--font-permanent-marker)",
                          color: TEAL,
                          textShadow: `0 0 15px ${TEAL}66`,
                          animationDelay: `${i * 0.3}s`,
                        }}
                      >
                        {stat.value}
                      </div>
                      <div
                        className="text-xs mt-1"
                        style={{ fontFamily: "var(--font-comfortaa)", color: `${LIGHT_WATER}77` }}
                      >
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scattered bubbles */}
        <Bubble size={10} left="20%" delay="1s" duration="7s" opacity={0.2} />
        <Bubble size={16} left="75%" delay="2.5s" duration="6s" opacity={0.25} />
        <Bubble size={8} left="50%" delay="3.5s" duration="5s" opacity={0.2} />
      </Section>

      {/* ═══════════════════════════════════════════
          PROJECTS — Deep Discoveries
          ═══════════════════════════════════════════ */}
      <Section
        id="projects"
        className="py-24 px-6"
        style={{
          background: `linear-gradient(180deg, #081a30 0%, #071525 30%, #060f1e 100%)`,
        }}
      >
        <Caustics opacity={0.035} />

        {/* Floating jellyfish */}
        <div className="absolute top-16 right-20 animate-float" style={{ animationDelay: "1s", animationDuration: "9s" }}>
          <Jellyfish color={CORAL_PINK} size={45} />
        </div>
        <div className="absolute bottom-24 left-12 animate-float" style={{ animationDelay: "3s", animationDuration: "11s" }}>
          <Jellyfish color={TEAL} size={30} />
        </div>

        <div className="max-w-5xl mx-auto relative z-10">
          <h2
            className="text-4xl md:text-5xl font-bold text-center mb-4 animate-fade-up"
            style={{
              fontFamily: "var(--font-permanent-marker)",
              color: TEAL,
              textShadow: `0 0 20px ${TEAL}55, 0 0 40px ${TEAL}22`,
            }}
          >
            Deep Discoveries
          </h2>
          <p
            className="text-center text-sm mb-14 animate-fade-up"
            style={{
              fontFamily: "var(--font-comfortaa)",
              color: `${LIGHT_WATER}77`,
              animationDelay: "0.15s",
            }}
          >
            Specimens recovered from the abyss of innovation
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ProjectCard
              name="DeepMind Analytics"
              description="An AI-powered analytics platform that dives deep into business data, surfacing insights hidden in the depths of complex datasets. Real-time dashboards, predictive modeling, and automated reporting."
              tags={["Python", "TensorFlow", "React", "PostgreSQL"]}
              accent={TEAL}
              delay="0.1s"
            />
            <ProjectCard
              name="Neural Navigator"
              description="Intelligent routing and recommendation engine built on transformer architectures. Helps users navigate vast content libraries with AI-guided precision."
              tags={["PyTorch", "FastAPI", "Next.js", "Redis"]}
              accent={CORAL_PINK}
              delay="0.25s"
            />
            <ProjectCard
              name="Abyss Writer"
              description="AI writing assistant trained to generate, refine, and adapt content for different audiences. From technical documentation to creative storytelling."
              tags={["GPT-4", "LangChain", "TypeScript", "Vercel"]}
              accent="#7eb8ff"
              delay="0.4s"
            />
            <ProjectCard
              name="BioLum Chat"
              description="A conversational AI platform with multi-modal understanding. Processes text, images, and voice to deliver context-aware responses for enterprise applications."
              tags={["RAG", "Whisper", "CLIP", "Kubernetes"]}
              accent="#a78bfa"
              delay="0.55s"
            />
          </div>
        </div>

        {/* Bubbles */}
        <Bubble size={14} left="5%" delay="0.5s" duration="6.5s" opacity={0.2} />
        <Bubble size={20} left="92%" delay="1.5s" duration="7s" opacity={0.25} />
        <Bubble size={8} left="48%" delay="3s" duration="5.5s" opacity={0.15} />
      </Section>

      {/* ═══════════════════════════════════════════
          SERVICES — Coral Formations
          ═══════════════════════════════════════════ */}
      <Section
        id="services"
        className="py-24 px-6"
        style={{
          background: `linear-gradient(180deg, #060f1e 0%, #050c18 50%, #040a14 100%)`,
        }}
      >
        <Caustics opacity={0.025} />

        {/* Coral decorations */}
        <div className="absolute bottom-0 left-10">
          <CoralBranch color={CORAL_PINK} height={160} />
        </div>
        <div className="absolute bottom-0 left-32">
          <CoralBranch color={`${CORAL_PINK}88`} height={90} />
        </div>
        <div className="absolute bottom-0 right-10">
          <CoralBranch color={TEAL} height={130} flip />
        </div>
        <div className="absolute bottom-0 right-36">
          <CoralBranch color={`${TEAL}88`} height={80} flip />
        </div>

        {/* Seaweed */}
        <Seaweed height={120} left="5%" style={{ animationDelay: "0s" }} />
        <Seaweed height={90} left="18%" style={{ animationDelay: "1s" }} />
        <Seaweed height={110} left="85%" style={{ animationDelay: "0.5s" }} />
        <Seaweed height={80} left="92%" style={{ animationDelay: "1.5s" }} />

        <div className="max-w-5xl mx-auto relative z-10">
          <h2
            className="text-4xl md:text-5xl font-bold text-center mb-4 animate-fade-up"
            style={{
              fontFamily: "var(--font-permanent-marker)",
              color: CORAL_PINK,
              textShadow: `0 0 20px ${CORAL_PINK}55, 0 0 40px ${CORAL_PINK}22`,
            }}
          >
            Services
          </h2>
          <p
            className="text-center text-sm mb-14 animate-fade-up"
            style={{
              fontFamily: "var(--font-comfortaa)",
              color: `${LIGHT_WATER}66`,
              animationDelay: "0.15s",
            }}
          >
            Coral formations of expertise, grown from years in the deep
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ServiceCard
              title="AI Strategy Consulting"
              description="Navigate the deep waters of AI adoption. From identifying opportunities to building roadmaps, I guide organizations through the currents of AI transformation."
              icon="🧭"
              delay="0.1s"
            />
            <ServiceCard
              title="Custom AI Development"
              description="Bespoke AI solutions built from the ocean floor up. Machine learning models, NLP systems, computer vision applications, and end-to-end AI pipelines."
              icon="🔬"
              delay="0.25s"
            />
            <ServiceCard
              title="AI Integration"
              description="Seamlessly weave AI capabilities into existing systems. API integrations, model deployment, and infrastructure optimization for production-grade AI."
              icon="🌊"
              delay="0.4s"
            />
            <ServiceCard
              title="Workshop & Training"
              description="Illuminate your team with hands-on AI workshops. From fundamentals to advanced deep learning, I bring clarity to the depths of artificial intelligence."
              icon="💡"
              delay="0.55s"
            />
            <ServiceCard
              title="AI Auditing"
              description="Dive deep into your existing AI systems to evaluate performance, fairness, and reliability. Surface issues before they become abyssal problems."
              icon="🔍"
              delay="0.7s"
            />
            <ServiceCard
              title="Newsletter & Content"
              description="Regular transmissions from the deep — AI trends, tutorials, and insights delivered to your inbox. Building knowledge, one depth layer at a time."
              icon="📡"
              delay="0.85s"
            />
          </div>
        </div>

        {/* Bubbles */}
        <Bubble size={12} left="30%" delay="0.8s" duration="6s" opacity={0.2} />
        <Bubble size={18} left="65%" delay="2s" duration="7.5s" opacity={0.22} />
        <Bubble size={9} left="12%" delay="3.5s" duration="5s" opacity={0.18} />
      </Section>

      {/* ═══════════════════════════════════════════
          NEWSLETTER — Surface Transmissions
          ═══════════════════════════════════════════ */}
      <Section
        id="newsletter"
        className="py-24 px-6"
        style={{
          background: `linear-gradient(180deg, #040a14 0%, #030810 50%, #020610 100%)`,
        }}
      >
        <Caustics opacity={0.02} />

        {/* Bubbles */}
        <Bubble size={16} left="10%" delay="0s" duration="7s" opacity={0.2} />
        <Bubble size={22} left="85%" delay="1s" duration="8s" opacity={0.25} />
        <Bubble size={10} left="40%" delay="2.5s" duration="5.5s" opacity={0.18} />
        <Bubble size={14} left="60%" delay="3.5s" duration="6.5s" opacity={0.22} />

        <div className="max-w-2xl mx-auto relative z-10 text-center">
          <h2
            className="text-4xl md:text-5xl font-bold mb-4 animate-fade-up"
            style={{
              fontFamily: "var(--font-permanent-marker)",
              color: TEAL,
              textShadow: `0 0 20px ${TEAL}55, 0 0 40px ${TEAL}22`,
            }}
          >
            Surface Transmissions
          </h2>
          <p
            className="text-sm mb-12 animate-fade-up"
            style={{
              fontFamily: "var(--font-comfortaa)",
              color: `${LIGHT_WATER}77`,
              animationDelay: "0.15s",
            }}
          >
            Signals from the deep, delivered to the surface
          </p>

          {/* Communication device styled container */}
          <div
            className="relative rounded-3xl p-8 md:p-12 animate-fade-up"
            style={{
              animationDelay: "0.3s",
              background: `linear-gradient(160deg, ${MID_BLUE}aa, ${DEEP_DARK}dd)`,
              border: `1px solid ${TEAL}33`,
              boxShadow: `
                0 0 30px ${TEAL}15,
                inset 0 0 40px rgba(0,0,0,0.4),
                0 0 60px ${TEAL}08
              `,
            }}
          >
            {/* Device frame indicators */}
            <div className="flex justify-center gap-3 mb-8">
              <div
                className="w-2 h-2 rounded-full animate-swell"
                style={{
                  background: TEAL,
                  boxShadow: `0 0 8px ${TEAL}88`,
                  animationDelay: "0s",
                }}
              />
              <div
                className="w-2 h-2 rounded-full animate-swell"
                style={{
                  background: CORAL_PINK,
                  boxShadow: `0 0 8px ${CORAL_PINK}88`,
                  animationDelay: "0.3s",
                }}
              />
              <div
                className="w-2 h-2 rounded-full animate-swell"
                style={{
                  background: TEAL,
                  boxShadow: `0 0 8px ${TEAL}88`,
                  animationDelay: "0.6s",
                }}
              />
            </div>

            <div
              className="text-lg mb-2"
              style={{
                fontFamily: "var(--font-permanent-marker)",
                color: LIGHT_WATER,
                textShadow: `0 0 10px ${TEAL}33`,
              }}
            >
              Tune In to the Signal
            </div>
            <p
              className="text-sm mb-8"
              style={{
                fontFamily: "var(--font-comfortaa)",
                color: `${LIGHT_WATER}88`,
              }}
            >
              Weekly dispatches on AI breakthroughs, project deep-dives, and navigational charts for the future of technology.
            </p>

            {/* Email Form */}
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <div className="flex-1 relative">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="w-full px-5 py-3 rounded-full text-sm outline-none transition-all duration-300"
                  style={{
                    fontFamily: "var(--font-comfortaa)",
                    color: LIGHT_WATER,
                    background: `${DEEP_DARK}cc`,
                    border: `1px solid ${TEAL}44`,
                    boxShadow: `inset 0 0 15px rgba(0,0,0,0.3)`,
                  }}
                />
              </div>
              <button
                className="px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 cursor-pointer"
                style={{
                  fontFamily: "var(--font-comfortaa)",
                  color: "#fff",
                  background: `linear-gradient(135deg, ${CORAL_PINK}, ${CORAL_PINK}cc)`,
                  boxShadow: `0 0 20px ${CORAL_PINK}44, 0 0 40px ${CORAL_PINK}15`,
                  border: "none",
                }}
              >
                Subscribe
              </button>
            </div>

            {/* Decorative sonar rings */}
            <div className="absolute -top-8 -right-8 pointer-events-none">
              <div
                className="w-16 h-16 rounded-full animate-swell"
                style={{
                  border: `1px solid ${TEAL}22`,
                  animationDuration: "4s",
                }}
              />
            </div>
            <div className="absolute -bottom-6 -left-6 pointer-events-none">
              <div
                className="w-12 h-12 rounded-full animate-swell"
                style={{
                  border: `1px solid ${CORAL_PINK}22`,
                  animationDuration: "5s",
                  animationDelay: "1s",
                }}
              />
            </div>
          </div>
        </div>
      </Section>

      {/* ═══════════════════════════════════════════
          CONTACT / FOOTER — Deepest Zone
          ═══════════════════════════════════════════ */}
      <Section
        id="contact"
        className="py-24 px-6 pb-12"
        style={{
          background: `linear-gradient(180deg, #020610 0%, #010408 40%, #000205 70%, #000103 100%)`,
        }}
      >
        {/* Scattered bioluminescent particles */}
        {[
          { x: "10%", y: "20%", color: TEAL, size: 4, delay: "0s" },
          { x: "25%", y: "40%", color: CORAL_PINK, size: 3, delay: "0.5s" },
          { x: "40%", y: "15%", color: "#7eb8ff", size: 3, delay: "1s" },
          { x: "60%", y: "35%", color: TEAL, size: 5, delay: "1.5s" },
          { x: "75%", y: "25%", color: "#a78bfa", size: 3, delay: "2s" },
          { x: "85%", y: "45%", color: CORAL_PINK, size: 4, delay: "2.5s" },
          { x: "15%", y: "55%", color: "#7eb8ff", size: 3, delay: "3s" },
          { x: "50%", y: "50%", color: TEAL, size: 4, delay: "3.5s" },
          { x: "90%", y: "10%", color: CORAL_PINK, size: 3, delay: "0.8s" },
          { x: "35%", y: "60%", color: "#a78bfa", size: 3, delay: "1.8s" },
        ].map((p, i) => (
          <div
            key={i}
            className="absolute rounded-full animate-swell"
            style={{
              width: p.size,
              height: p.size,
              left: p.x,
              top: p.y,
              background: p.color,
              boxShadow: `0 0 ${p.size * 3}px ${p.color}88, 0 0 ${p.size * 6}px ${p.color}44`,
              animationDelay: p.delay,
              animationDuration: "4s",
            }}
          />
        ))}

        {/* Small fish decorations */}
        <div className="absolute top-20 left-1/4 animate-float" style={{ animationDelay: "0s", animationDuration: "7s" }}>
          <SmallFish color={TEAL} />
        </div>
        <div className="absolute top-40 right-1/3 animate-float" style={{ animationDelay: "2s", animationDuration: "9s" }}>
          <SmallFish color={CORAL_PINK} style={{ transform: "scaleX(-1)" }} />
        </div>
        <div className="absolute bottom-40 left-1/3 animate-float" style={{ animationDelay: "4s", animationDuration: "8s" }}>
          <SmallFish color="#7eb8ff" />
        </div>

        {/* Deep sea anglerfish SVG */}
        <div className="absolute top-32 right-12 animate-float" style={{ animationDelay: "1s", animationDuration: "10s" }}>
          <svg width="48" height="40" viewBox="0 0 48 40" fill="none" style={{ filter: `drop-shadow(0 0 8px ${TEAL}44)` }}>
            <ellipse cx="22" cy="24" rx="18" ry="14" fill={`${DEEP_DARK}`} stroke={`${TEAL}44`} strokeWidth="1" />
            <circle cx="14" cy="20" r="3" fill={`${TEAL}66`} />
            <circle cx="14" cy="20" r="1.5" fill={TEAL} />
            <path d="M22 10 Q24 2 26 4" stroke={TEAL} strokeWidth="1" fill="none" />
            <circle cx="26" cy="4" r="3" fill={TEAL} opacity="0.6">
              <animate attributeName="opacity" values="0.3;0.8;0.3" dur="2s" repeatCount="indefinite" />
            </circle>
            <path d="M36 18 L44 14 M36 24 L42 26 M36 28 L44 32" stroke={`${TEAL}44`} strokeWidth="0.8" />
          </svg>
        </div>

        <div className="max-w-3xl mx-auto relative z-10 text-center">
          <h2
            className="text-4xl md:text-5xl font-bold mb-4 animate-fade-up"
            style={{
              fontFamily: "var(--font-permanent-marker)",
              color: TEAL,
              textShadow: `0 0 20px ${TEAL}55, 0 0 40px ${TEAL}22`,
            }}
          >
            The Abyss Beckons
          </h2>
          <p
            className="text-sm mb-14 animate-fade-up"
            style={{
              fontFamily: "var(--font-comfortaa)",
              color: `${LIGHT_WATER}66`,
              animationDelay: "0.15s",
            }}
          >
            Reach out through the deep waters
          </p>

          {/* Social links as bioluminescent creatures */}
          <div className="flex flex-wrap justify-center gap-8 mb-20 animate-fade-up" style={{ animationDelay: "0.3s" }}>
            {[
              { name: "GitHub", color: TEAL, href: "#", glyph: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.866-.013-1.7-2.782.604-3.369-1.341-3.369-1.341-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z" fill="currentColor"/>
                </svg>
              )},
              { name: "Twitter / X", color: CORAL_PINK, href: "#", glyph: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" fill="currentColor"/>
                </svg>
              )},
              { name: "LinkedIn", color: "#7eb8ff", href: "#", glyph: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" fill="currentColor"/>
                </svg>
              )},
              { name: "Email", color: "#a78bfa", href: "#", glyph: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" fill="currentColor"/>
                </svg>
              )},
            ].map((social) => (
              <a
                key={social.name}
                href={social.href}
                className="group flex flex-col items-center gap-3 transition-all duration-300"
                style={{ color: social.color }}
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 animate-swell"
                  style={{
                    background: `${social.color}11`,
                    border: `1.5px solid ${social.color}44`,
                    boxShadow: `0 0 20px ${social.color}22, 0 0 40px ${social.color}0a`,
                    animationDelay: `${Math.random() * 2}s`,
                  }}
                >
                  {social.glyph}
                </div>
                <span
                  className="text-xs"
                  style={{
                    fontFamily: "var(--font-comfortaa)",
                    color: `${social.color}aa`,
                  }}
                >
                  {social.name}
                </span>
              </a>
            ))}
          </div>

          {/* Dive Deeper CTA */}
          <div className="mb-20 animate-fade-up" style={{ animationDelay: "0.5s" }}>
            <a
              href="mailto:hello@methkal.dev"
              className="inline-block px-10 py-4 rounded-full text-sm font-semibold transition-all duration-300"
              style={{
                fontFamily: "var(--font-comfortaa)",
                color: DEEP_DARK,
                background: `linear-gradient(135deg, ${TEAL}, ${TEAL}bb)`,
                boxShadow: `0 0 30px ${TEAL}44, 0 0 60px ${TEAL}15`,
              }}
            >
              Send a Deep Sea Transmission
            </a>
          </div>
        </div>

        {/* ─── Ocean Floor / Footer ─── */}
        <div className="relative mt-8">
          {/* Ocean floor terrain */}
          <div
            className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
            style={{
              background: `linear-gradient(to top, #000103 0%, transparent 100%)`,
            }}
          />

          {/* Seaweed along the floor */}
          <Seaweed height={80} left="8%" style={{ animationDelay: "0s" }} />
          <Seaweed height={60} left="15%" style={{ animationDelay: "0.7s" }} />
          <Seaweed height={90} left="25%" style={{ animationDelay: "1.3s" }} />
          <Seaweed height={70} left="70%" style={{ animationDelay: "0.4s" }} />
          <Seaweed height={85} left="80%" style={{ animationDelay: "1.1s" }} />
          <Seaweed height={55} left="90%" style={{ animationDelay: "1.8s" }} />

          {/* Coral on the floor */}
          <div className="absolute bottom-0 left-1/3">
            <CoralBranch color={CORAL_PINK} height={70} />
          </div>
          <div className="absolute bottom-0 right-1/3">
            <CoralBranch color={`${CORAL_PINK}88`} height={55} flip />
          </div>

          {/* Anchor decoration */}
          <div className="flex justify-center mb-8">
            <svg width="40" height="60" viewBox="0 0 40 60" fill="none" style={{ filter: `drop-shadow(0 0 8px ${TEAL}33)` }}>
              {/* Ring at top */}
              <circle cx="20" cy="8" r="6" stroke={`${TEAL}55`} strokeWidth="2" fill="none" />
              {/* Shaft */}
              <line x1="20" y1="14" x2="20" y2="50" stroke={`${TEAL}44`} strokeWidth="2" />
              {/* Cross bar */}
              <line x1="8" y1="35" x2="32" y2="35" stroke={`${TEAL}44`} strokeWidth="2" />
              {/* Flukes */}
              <path d="M8 35 Q4 42 10 48" stroke={`${TEAL}44`} strokeWidth="2" fill="none" />
              <path d="M32 35 Q36 42 30 48" stroke={`${TEAL}44`} strokeWidth="2" fill="none" />
              {/* Bottom point */}
              <circle cx="20" cy="52" r="2" fill={`${TEAL}44`} />
            </svg>
          </div>

          {/* Footer text */}
          <div className="text-center relative z-10 pb-6">
            <div
              className="flex items-center justify-center gap-3 mb-4"
              style={{ fontFamily: "var(--font-comfortaa)" }}
            >
              <div
                className="h-px flex-1 max-w-16"
                style={{ background: `linear-gradient(to right, transparent, ${TEAL}33)` }}
              />
              <span
                className="text-xs tracking-widest uppercase"
                style={{ color: `${TEAL}44` }}
              >
                Depth: Maximum
              </span>
              <div
                className="h-px flex-1 max-w-16"
                style={{ background: `linear-gradient(to left, transparent, ${TEAL}33)` }}
              />
            </div>

            <p
              className="text-xs mb-2"
              style={{
                fontFamily: "var(--font-comfortaa)",
                color: `${LIGHT_WATER}44`,
              }}
            >
              &copy; {new Date().getFullYear()} Methkal. All rights reserved.
            </p>
            <p
              className="text-xs"
              style={{
                fontFamily: "var(--font-comfortaa)",
                color: `${LIGHT_WATER}33`,
              }}
            >
              Built in the deep &mdash; powered by curiosity and bioluminescence.
            </p>

            {/* Diving helmet decoration */}
            <div className="flex justify-center mt-6">
              <svg
                width="28"
                height="32"
                viewBox="0 0 28 32"
                fill="none"
                style={{ filter: `drop-shadow(0 0 6px ${TEAL}22)` }}
              >
                {/* Helmet dome */}
                <path
                  d="M4 18 Q4 6 14 4 Q24 6 24 18 L24 24 Q24 28 20 28 L8 28 Q4 28 4 24 Z"
                  stroke={`${TEAL}33`}
                  strokeWidth="1.5"
                  fill={`${DEEP_DARK}`}
                />
                {/* Visor */}
                <circle cx="14" cy="16" r="6" stroke={`${TEAL}44`} strokeWidth="1" fill={`${TEAL}08`} />
                {/* Bolts */}
                <circle cx="6" cy="20" r="1" fill={`${TEAL}33`} />
                <circle cx="22" cy="20" r="1" fill={`${TEAL}33`} />
                {/* Tube */}
                <path d="M24 14 Q28 14 28 10" stroke={`${TEAL}33`} strokeWidth="1" fill="none" />
              </svg>
            </div>
          </div>
        </div>

        {/* Final bubbles rising from the abyss */}
        <Bubble size={8} left="20%" delay="0s" duration="8s" opacity={0.15} />
        <Bubble size={12} left="50%" delay="1.5s" duration="7s" opacity={0.2} />
        <Bubble size={6} left="75%" delay="3s" duration="6s" opacity={0.12} />
        <Bubble size={10} left="35%" delay="4s" duration="9s" opacity={0.18} />
      </Section>
    </main>
  );
}
