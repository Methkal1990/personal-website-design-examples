import Link from "next/link";

/* ─── Helper Components ─── */

function PixelBorder({
  children,
  className,
  style,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={className}
      style={{
        boxShadow:
          "4px 0 0 0 #00ff00, -4px 0 0 0 #00ff00, 0 4px 0 0 #00ff00, 0 -4px 0 0 #00ff00, " +
          "8px 0 0 0 #0f0f23, -8px 0 0 0 #0f0f23, 0 8px 0 0 #0f0f23, 0 -8px 0 0 #0f0f23",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function Placeholder({
  label,
  className,
  style,
}: {
  label: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={`flex items-center justify-center border-4 border-[#00ff00] ${className || ""}`}
      style={{
        background:
          "repeating-linear-gradient(0deg, #0f0f23 0px, #0f0f23 4px, #1a1a3e 4px, #1a1a3e 8px)",
        ...style,
      }}
    >
      <span
        className="text-xs uppercase tracking-widest text-[#00ff00]/60"
        style={{ fontFamily: "var(--font-press-start)", fontSize: "8px" }}
      >
        [{label}]
      </span>
    </div>
  );
}

function StatBar({
  label,
  value,
  maxValue,
  color,
  style,
}: {
  label: string;
  value: number;
  maxValue: number;
  color: string;
  style?: React.CSSProperties;
}) {
  const filled = Math.round((value / maxValue) * 10);
  const empty = 10 - filled;
  return (
    <div className="flex items-center gap-3 mb-2" style={style}>
      <span
        className="w-12 text-right text-[#ffcc00] text-xs"
        style={{ fontFamily: "var(--font-press-start)", fontSize: "10px" }}
      >
        {label}
      </span>
      <div className="flex gap-0.5">
        {Array.from({ length: filled }).map((_, i) => (
          <div
            key={`f-${i}`}
            className="w-3 h-4"
            style={{ backgroundColor: color }}
          />
        ))}
        {Array.from({ length: empty }).map((_, i) => (
          <div
            key={`e-${i}`}
            className="w-3 h-4"
            style={{ backgroundColor: "#1a1a3e" }}
          />
        ))}
      </div>
      <span
        className="text-[#00ff00] text-xs"
        style={{ fontFamily: "var(--font-vt323)", fontSize: "16px" }}
      >
        {value}/{maxValue}
      </span>
    </div>
  );
}

function SectionDivider({ style }: { style?: React.CSSProperties }) {
  return (
    <div className="w-full py-8 flex justify-center" style={style}>
      <div className="flex items-center gap-2">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="h-1"
            style={{
              width: "12px",
              backgroundColor: i % 2 === 0 ? "#00ff00" : "#ffcc00",
            }}
          />
        ))}
      </div>
    </div>
  );
}

function StageHeading({
  stage,
  title,
  style,
}: {
  stage: string;
  title: string;
  style?: React.CSSProperties;
}) {
  return (
    <div className="mb-12 text-center" style={style}>
      <p
        className="text-[#ffcc00] mb-2 text-sm tracking-widest"
        style={{ fontFamily: "var(--font-press-start)", fontSize: "12px" }}
      >
        - STAGE {stage} -
      </p>
      <h2
        className="text-[#00ff00] text-2xl md:text-3xl"
        style={{ fontFamily: "var(--font-press-start)" }}
      >
        {title}
      </h2>
      <div className="flex justify-center mt-4 gap-1">
        {Array.from({ length: 16 }).map((_, i) => (
          <div
            key={i}
            className="w-2 h-2"
            style={{
              backgroundColor: i % 4 === 0 ? "#ff4444" : i % 4 === 1 ? "#ffcc00" : i % 4 === 2 ? "#00ff00" : "#4444ff",
            }}
          />
        ))}
      </div>
    </div>
  );
}

function ProjectCard({
  name,
  description,
  tags,
  style,
}: {
  name: string;
  description: string;
  tags: string[];
  style?: React.CSSProperties;
}) {
  return (
    <div
      className="border-4 border-[#ffcc00] p-0 animate-fade-up"
      style={{
        backgroundColor: "#0f0f23",
        boxShadow:
          "6px 6px 0 0 #ffcc00, -2px -2px 0 0 #4444ff",
        ...style,
      }}
    >
      {/* Card Header */}
      <div
        className="border-b-4 border-[#ffcc00] px-3 py-2 flex items-center justify-between"
        style={{ backgroundColor: "#1a1a3e" }}
      >
        <span
          className="text-[#ffcc00] text-xs"
          style={{ fontFamily: "var(--font-press-start)", fontSize: "10px" }}
        >
          ITEM
        </span>
        <div className="flex gap-1">
          <div className="w-2 h-2 bg-[#ff4444]" />
          <div className="w-2 h-2 bg-[#ffcc00]" />
          <div className="w-2 h-2 bg-[#00ff00]" />
        </div>
      </div>

      {/* Image Placeholder */}
      <Placeholder label={name} className="h-36 w-full" />

      {/* Card Body */}
      <div className="p-4">
        <h3
          className="text-[#00ff00] mb-2 text-sm"
          style={{ fontFamily: "var(--font-press-start)", fontSize: "11px" }}
        >
          {name}
        </h3>
        <p
          className="text-[#00ff00]/70 mb-4 leading-relaxed text-base"
          style={{ fontFamily: "var(--font-vt323)", fontSize: "18px" }}
        >
          {description}
        </p>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="border-2 border-[#4444ff] text-[#4444ff] px-2 py-0.5"
              style={{
                fontFamily: "var(--font-press-start)",
                fontSize: "7px",
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function PowerUpCard({
  title,
  description,
  icon,
  color,
  style,
}: {
  title: string;
  description: string;
  icon: string;
  color: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className="border-4 p-6 text-center animate-fade-up"
      style={{
        borderColor: color,
        backgroundColor: "#0f0f23",
        boxShadow: `4px 4px 0 0 ${color}`,
        ...style,
      }}
    >
      {/* Icon Area */}
      <div
        className="w-16 h-16 mx-auto mb-4 border-4 flex items-center justify-center"
        style={{
          borderColor: color,
          backgroundColor: "#1a1a3e",
        }}
      >
        <span className="text-2xl" style={{ fontFamily: "var(--font-vt323)", color }}>
          {icon}
        </span>
      </div>
      <h3
        className="mb-3 text-xs"
        style={{
          fontFamily: "var(--font-press-start)",
          fontSize: "10px",
          color,
        }}
      >
        {title}
      </h3>
      <p
        className="text-[#00ff00]/70 leading-relaxed"
        style={{ fontFamily: "var(--font-vt323)", fontSize: "18px" }}
      >
        {description}
      </p>
      {/* Power level bar */}
      <div className="mt-4 flex justify-center gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className="w-4 h-2"
            style={{ backgroundColor: color }}
          />
        ))}
      </div>
    </div>
  );
}

function MenuLink({
  label,
  href,
  style,
}: {
  label: string;
  href: string;
  style?: React.CSSProperties;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center gap-4 py-3 px-4 border-2 border-transparent hover:border-[#00ff00] transition-all"
      style={style}
    >
      <span
        className="text-[#ffcc00] group-hover:text-[#00ff00] animate-pixel-blink"
        style={{
          fontFamily: "var(--font-press-start)",
          fontSize: "12px",
        }}
      >
        {">"}
      </span>
      <span
        className="text-[#00ff00] group-hover:text-[#ffcc00] transition-colors"
        style={{ fontFamily: "var(--font-press-start)", fontSize: "12px" }}
      >
        {label}
      </span>
    </a>
  );
}

/* ─── Main Page Component ─── */

export default function RetroArcadePage() {
  return (
    <div
      className="min-h-screen relative overflow-hidden"
      style={{
        backgroundColor: "#0f0f23",
        color: "#00ff00",
        fontFamily: "var(--font-vt323)",
      }}
    >
      {/* ================================================== */}
      {/* SCANLINE OVERLAY                                   */}
      {/* ================================================== */}
      <div
        className="fixed inset-0 pointer-events-none z-50"
        style={{
          background:
            "repeating-linear-gradient(0deg, transparent 0px, transparent 2px, rgba(0,0,0,0.15) 2px, rgba(0,0,0,0.15) 4px)",
        }}
        aria-hidden="true"
      />

      {/* ================================================== */}
      {/* CRT VIGNETTE OVERLAY                               */}
      {/* ================================================== */}
      <div
        className="fixed inset-0 pointer-events-none z-40"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.6) 100%)",
        }}
        aria-hidden="true"
      />

      {/* ================================================== */}
      {/* BACK LINK                                          */}
      {/* ================================================== */}
      <div className="border-b-2 border-[#00ff00]/30 px-4 py-2 relative z-30">
        <Link
          href="/"
          className="text-[#00ff00] hover:text-[#ffcc00] transition-colors text-xs tracking-widest"
          style={{ fontFamily: "var(--font-press-start)", fontSize: "10px" }}
        >
          &larr; BACK TO VERSIONS
        </Link>
      </div>

      {/* ================================================== */}
      {/* TOP HUD / HEADER                                   */}
      {/* ================================================== */}
      <header
        className="sticky top-0 z-30 border-b-4 border-[#00ff00]"
        style={{ backgroundColor: "#0f0f23" }}
      >
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-4">
          {/* Logo */}
          <span
            className="text-[#ffcc00] text-sm"
            style={{ fontFamily: "var(--font-press-start)", fontSize: "12px" }}
          >
            METHKAL.DEV
          </span>

          {/* Score & Lives */}
          <div className="flex items-center gap-6">
            {/* Lives */}
            <div className="flex items-center gap-2">
              <span
                className="text-[#ff4444] text-xs"
                style={{ fontFamily: "var(--font-press-start)", fontSize: "8px" }}
              >
                LIVES
              </span>
              <div className="flex gap-1">
                <span className="text-[#ff4444]" style={{ fontFamily: "var(--font-vt323)", fontSize: "20px" }}>
                  &#9829;
                </span>
                <span className="text-[#ff4444]" style={{ fontFamily: "var(--font-vt323)", fontSize: "20px" }}>
                  &#9829;
                </span>
                <span className="text-[#ff4444]" style={{ fontFamily: "var(--font-vt323)", fontSize: "20px" }}>
                  &#9829;
                </span>
              </div>
            </div>

            {/* HP Bar */}
            <div className="hidden sm:flex items-center gap-2">
              <span
                className="text-[#ff4444] text-xs"
                style={{ fontFamily: "var(--font-press-start)", fontSize: "8px" }}
              >
                HP
              </span>
              <div className="flex gap-0.5">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div
                    key={i}
                    className="w-3 h-3"
                    style={{ backgroundColor: "#ff4444" }}
                  />
                ))}
                {Array.from({ length: 2 }).map((_, i) => (
                  <div
                    key={`e-${i}`}
                    className="w-3 h-3"
                    style={{ backgroundColor: "#1a1a3e" }}
                  />
                ))}
              </div>
            </div>

            {/* Score */}
            <div className="flex items-center gap-2">
              <span
                className="text-[#ffcc00] text-xs"
                style={{ fontFamily: "var(--font-press-start)", fontSize: "8px" }}
              >
                SCORE
              </span>
              <span
                className="text-[#ffcc00]"
                style={{ fontFamily: "var(--font-press-start)", fontSize: "12px" }}
              >
                999999
              </span>
            </div>
          </div>

          {/* Nav Links */}
          <nav className="hidden md:flex gap-4">
            {["about", "projects", "services", "newsletter", "contact"].map(
              (item) => (
                <a
                  key={item}
                  href={`#${item}`}
                  className="text-[#00ff00] hover:text-[#ffcc00] transition-colors uppercase"
                  style={{ fontFamily: "var(--font-press-start)", fontSize: "8px" }}
                >
                  {item}
                </a>
              )
            )}
          </nav>
        </div>

        {/* MP Bar under header */}
        <div className="h-1 w-full flex">
          <div className="h-full" style={{ width: "70%", backgroundColor: "#4444ff" }} />
          <div className="h-full flex-1" style={{ backgroundColor: "#1a1a3e" }} />
        </div>
      </header>

      {/* ================================================== */}
      {/* HERO SECTION — TITLE SCREEN                        */}
      {/* ================================================== */}
      <section
        className="min-h-screen flex flex-col items-center justify-center relative px-4"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, #1a1a3e 0%, #0f0f23 70%)",
        }}
      >
        {/* Pixel Frame Border */}
        <div
          className="absolute inset-4 md:inset-8 pointer-events-none"
          style={{
            border: "4px solid #00ff00",
            boxShadow:
              "inset 4px 4px 0 0 #ffcc00, inset -4px -4px 0 0 #ffcc00, " +
              "8px 8px 0 0 #00ff00, -8px -8px 0 0 #00ff00, " +
              "8px -8px 0 0 #00ff00, -8px 8px 0 0 #00ff00",
          }}
          aria-hidden="true"
        />

        {/* Corner Decorations */}
        <div className="absolute top-8 left-8 md:top-12 md:left-12" aria-hidden="true">
          <div className="flex gap-1">
            <div className="w-3 h-3 bg-[#ff4444]" />
            <div className="w-3 h-3 bg-[#ffcc00]" />
            <div className="w-3 h-3 bg-[#00ff00]" />
            <div className="w-3 h-3 bg-[#4444ff]" />
          </div>
        </div>
        <div className="absolute top-8 right-8 md:top-12 md:right-12" aria-hidden="true">
          <div className="flex gap-1">
            <div className="w-3 h-3 bg-[#4444ff]" />
            <div className="w-3 h-3 bg-[#00ff00]" />
            <div className="w-3 h-3 bg-[#ffcc00]" />
            <div className="w-3 h-3 bg-[#ff4444]" />
          </div>
        </div>

        {/* Decorative stars / dots scattered */}
        <div className="absolute top-1/4 left-[15%] w-2 h-2 bg-[#ffcc00] animate-pixel-blink" aria-hidden="true" />
        <div
          className="absolute top-1/3 right-[20%] w-2 h-2 bg-[#00ff00] animate-pixel-blink"
          style={{ animationDelay: "0.3s" }}
          aria-hidden="true"
        />
        <div
          className="absolute bottom-1/3 left-[25%] w-2 h-2 bg-[#ff4444] animate-pixel-blink"
          style={{ animationDelay: "0.6s" }}
          aria-hidden="true"
        />
        <div
          className="absolute bottom-1/4 right-[10%] w-2 h-2 bg-[#4444ff] animate-pixel-blink"
          style={{ animationDelay: "0.9s" }}
          aria-hidden="true"
        />

        {/* High Score Display */}
        <div className="mb-8 animate-fade-up">
          <p
            className="text-[#ffcc00] text-center tracking-widest"
            style={{ fontFamily: "var(--font-press-start)", fontSize: "10px" }}
          >
            HIGH SCORE
          </p>
          <p
            className="text-[#ffcc00] text-center mt-1"
            style={{ fontFamily: "var(--font-press-start)", fontSize: "16px" }}
          >
            1,000,000
          </p>
        </div>

        {/* Main Title */}
        <div className="text-center animate-fade-up" style={{ animationDelay: "0.2s" }}>
          <h1
            className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl text-[#00ff00] mb-4 leading-tight"
            style={{
              fontFamily: "var(--font-press-start)",
              textShadow:
                "4px 4px 0 #004400, 8px 8px 0 #002200, -2px -2px 0 #008800",
            }}
          >
            METHKAL
          </h1>

          {/* Subtitle with blinking cursor */}
          <div className="flex items-center justify-center gap-2 mb-8">
            <p
              className="text-[#00ff00]/80 text-lg sm:text-xl md:text-2xl"
              style={{ fontFamily: "var(--font-vt323)" }}
            >
              SOFTWARE ENGINEER &amp; AI CONSULTANT
            </p>
            <span
              className="inline-block w-3 h-6 bg-[#00ff00] animate-pixel-blink"
              aria-hidden="true"
            />
          </div>

          {/* Role text line */}
          <p
            className="text-[#4444ff] mb-12 tracking-wide"
            style={{ fontFamily: "var(--font-vt323)", fontSize: "20px" }}
          >
            {"> Building the future with artificial intelligence_"}
          </p>
        </div>

        {/* CTA Buttons */}
        <div
          className="flex flex-col sm:flex-row gap-4 animate-fade-up"
          style={{ animationDelay: "0.5s" }}
        >
          <a
            href="#about"
            className="border-4 border-[#ffcc00] text-[#ffcc00] px-8 py-3 hover:bg-[#ffcc00] hover:text-[#0f0f23] transition-all text-center"
            style={{
              fontFamily: "var(--font-press-start)",
              fontSize: "12px",
              boxShadow: "4px 4px 0 0 #ffcc00",
            }}
          >
            INSERT COIN
          </a>
          <a
            href="#contact"
            className="border-4 border-[#00ff00] text-[#00ff00] px-8 py-3 hover:bg-[#00ff00] hover:text-[#0f0f23] transition-all text-center"
            style={{
              fontFamily: "var(--font-press-start)",
              fontSize: "12px",
              boxShadow: "4px 4px 0 0 #00ff00",
            }}
          >
            PRESS START
          </a>
        </div>

        {/* Player 1 Ready */}
        <div
          className="mt-12 animate-pixel-blink animate-fade-up"
          style={{ animationDelay: "0.8s" }}
        >
          <p
            className="text-[#ff4444] tracking-widest"
            style={{ fontFamily: "var(--font-press-start)", fontSize: "10px" }}
          >
            PLAYER 1 READY
          </p>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 flex flex-col items-center gap-2">
          <span
            className="text-[#00ff00]/50 text-xs"
            style={{ fontFamily: "var(--font-press-start)", fontSize: "8px" }}
          >
            SCROLL DOWN
          </span>
          <div className="flex flex-col gap-1 animate-pixel-blink">
            <div className="w-3 h-3 bg-[#00ff00]/50 mx-auto" />
            <div className="w-5 h-3 bg-[#00ff00]/50 mx-auto" />
            <div className="w-7 h-3 bg-[#00ff00]/50 mx-auto" />
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* ================================================== */}
      {/* ABOUT SECTION — STAGE 01                           */}
      {/* ================================================== */}
      <section id="about" className="py-20 px-4 relative">
        <div className="max-w-5xl mx-auto">
          <StageHeading stage="01" title="ABOUT" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Character Portrait */}
            <div className="flex flex-col items-center">
              <PixelBorder
                className="w-48 h-48 overflow-hidden"
                style={{ backgroundColor: "#1a1a3e" }}
              >
                <Placeholder label="PORTRAIT" className="w-full h-full" />
              </PixelBorder>

              <div className="mt-4 text-center">
                <p
                  className="text-[#ffcc00] mb-1"
                  style={{ fontFamily: "var(--font-press-start)", fontSize: "10px" }}
                >
                  CLASS
                </p>
                <p
                  className="text-[#00ff00]"
                  style={{ fontFamily: "var(--font-press-start)", fontSize: "10px" }}
                >
                  AI ENGINEER
                </p>
              </div>

              <div className="mt-3 text-center">
                <p
                  className="text-[#ffcc00] mb-1"
                  style={{ fontFamily: "var(--font-press-start)", fontSize: "10px" }}
                >
                  LEVEL
                </p>
                <p
                  className="text-[#00ff00]"
                  style={{ fontFamily: "var(--font-press-start)", fontSize: "16px" }}
                >
                  99
                </p>
              </div>

              {/* Equipment slots */}
              <div className="mt-4 w-48">
                <p
                  className="text-[#ffcc00] mb-2 text-center"
                  style={{ fontFamily: "var(--font-press-start)", fontSize: "8px" }}
                >
                  EQUIPMENT
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {["WPN", "ARM", "ACC", "SHD", "HLM", "BTS"].map((slot) => (
                    <div
                      key={slot}
                      className="w-full aspect-square border-2 border-[#4444ff] flex items-center justify-center"
                      style={{ backgroundColor: "#1a1a3e" }}
                    >
                      <span
                        className="text-[#4444ff]"
                        style={{ fontFamily: "var(--font-press-start)", fontSize: "6px" }}
                      >
                        {slot}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Character Stats */}
            <div className="md:col-span-2">
              <div
                className="border-4 border-[#00ff00] p-6"
                style={{
                  backgroundColor: "#0a0a1a",
                  boxShadow: "4px 4px 0 0 #00ff00",
                }}
              >
                {/* Bio header */}
                <div className="flex items-center gap-3 mb-4 border-b-2 border-[#00ff00]/30 pb-3">
                  <span
                    className="text-[#ffcc00]"
                    style={{ fontFamily: "var(--font-press-start)", fontSize: "10px" }}
                  >
                    CHARACTER BIO
                  </span>
                  <div className="flex-1" />
                  <span
                    className="text-[#00ff00]/50"
                    style={{ fontFamily: "var(--font-press-start)", fontSize: "8px" }}
                  >
                    EXP: 99999
                  </span>
                </div>

                {/* Bio text */}
                <p
                  className="text-[#00ff00]/80 leading-relaxed mb-6"
                  style={{ fontFamily: "var(--font-vt323)", fontSize: "20px" }}
                >
                  A seasoned software engineer and AI consultant on a quest to
                  harness the power of artificial intelligence. Passionate about
                  building AI-powered products and helping businesses unlock new
                  capabilities through intelligent automation.
                </p>
                <p
                  className="text-[#00ff00]/80 leading-relaxed mb-6"
                  style={{ fontFamily: "var(--font-vt323)", fontSize: "20px" }}
                >
                  Runs a newsletter sharing insights from the AI frontier,
                  provides expert consultancy services, and builds innovative
                  AI projects that push boundaries. Every day is a new level to
                  conquer.
                </p>

                {/* Stats */}
                <div className="border-t-2 border-[#00ff00]/30 pt-4 mt-4">
                  <p
                    className="text-[#ffcc00] mb-4"
                    style={{ fontFamily: "var(--font-press-start)", fontSize: "10px" }}
                  >
                    STATS
                  </p>
                  <StatBar label="INT" value={98} maxValue={99} color="#4444ff" />
                  <StatBar label="WIS" value={90} maxValue={99} color="#ffcc00" />
                  <StatBar label="DEX" value={85} maxValue={99} color="#00ff00" />
                  <StatBar label="STR" value={78} maxValue={99} color="#ff4444" />
                  <StatBar label="CHA" value={92} maxValue={99} color="#ffcc00" />
                  <StatBar label="LCK" value={88} maxValue={99} color="#00ff00" />
                </div>

                {/* Skills / Abilities */}
                <div className="border-t-2 border-[#00ff00]/30 pt-4 mt-4">
                  <p
                    className="text-[#ffcc00] mb-3"
                    style={{ fontFamily: "var(--font-press-start)", fontSize: "10px" }}
                  >
                    ABILITIES
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "Machine Learning",
                      "Deep Learning",
                      "NLP",
                      "Computer Vision",
                      "LLM Engineering",
                      "Full-Stack Dev",
                      "Cloud Architecture",
                      "Data Engineering",
                    ].map((skill) => (
                      <span
                        key={skill}
                        className="border-2 border-[#00ff00] text-[#00ff00] px-3 py-1"
                        style={{
                          fontFamily: "var(--font-vt323)",
                          fontSize: "16px",
                          backgroundColor: "#0f0f23",
                        }}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* ================================================== */}
      {/* PROJECTS SECTION — STAGE 02                        */}
      {/* ================================================== */}
      <section id="projects" className="py-20 px-4 relative">
        <div className="max-w-5xl mx-auto">
          <StageHeading stage="02" title="PROJECTS" />

          {/* Inventory Header */}
          <div className="flex items-center justify-between mb-8">
            <p
              className="text-[#ffcc00]"
              style={{ fontFamily: "var(--font-press-start)", fontSize: "10px" }}
            >
              INVENTORY - 4/4 SLOTS
            </p>
            <div className="flex gap-2">
              <div className="w-4 h-4 border-2 border-[#ffcc00] bg-[#ffcc00]" />
              <div className="w-4 h-4 border-2 border-[#ffcc00] bg-[#ffcc00]" />
              <div className="w-4 h-4 border-2 border-[#ffcc00] bg-[#ffcc00]" />
              <div className="w-4 h-4 border-2 border-[#ffcc00] bg-[#ffcc00]" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <ProjectCard
              name="AI QUEST ENGINE"
              description="An intelligent content recommendation system powered by large language models. Generates personalized learning paths and adapts to user behavior in real-time."
              tags={["Python", "LLM", "FastAPI", "React"]}
              style={{ animationDelay: "0.1s" }}
            />
            <ProjectCard
              name="NEURAL FORGE"
              description="Custom model training pipeline that automates fine-tuning of foundation models for domain-specific applications. Battle-tested on production workloads."
              tags={["PyTorch", "AWS", "Docker", "MLOps"]}
              style={{ animationDelay: "0.2s" }}
            />
            <ProjectCard
              name="DATA DUNGEON"
              description="End-to-end data processing and analytics platform. Transforms raw data into actionable intelligence with automated ETL pipelines and dashboards."
              tags={["Spark", "dbt", "Snowflake", "Airflow"]}
              style={{ animationDelay: "0.3s" }}
            />
            <ProjectCard
              name="CHAT REALM"
              description="Multi-modal conversational AI platform supporting text, voice, and image inputs. Features context-aware responses and enterprise-grade security."
              tags={["Next.js", "OpenAI", "Redis", "Vercel"]}
              style={{ animationDelay: "0.4s" }}
            />
          </div>

          {/* Item count */}
          <div className="mt-8 text-center">
            <p
              className="text-[#00ff00]/50"
              style={{ fontFamily: "var(--font-press-start)", fontSize: "8px" }}
            >
              - MORE ITEMS LOADING... -
            </p>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* ================================================== */}
      {/* SERVICES SECTION — STAGE 03                        */}
      {/* ================================================== */}
      <section id="services" className="py-20 px-4 relative">
        <div className="max-w-5xl mx-auto">
          <StageHeading stage="03" title="SERVICES" />

          {/* Power-ups Header */}
          <div className="flex items-center justify-center mb-8">
            <p
              className="text-[#ffcc00] tracking-wider"
              style={{ fontFamily: "var(--font-press-start)", fontSize: "10px" }}
            >
              SELECT YOUR POWER-UP
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <PowerUpCard
              icon="[S]"
              title="AI STRATEGY CONSULTING"
              description="Navigate the AI landscape with a battle-tested guide. Get a custom roadmap for integrating AI into your business, identifying high-impact opportunities and avoiding common pitfalls."
              color="#ffcc00"
              style={{ animationDelay: "0.1s" }}
            />
            <PowerUpCard
              icon="[D]"
              title="CUSTOM AI DEVELOPMENT"
              description="Commission bespoke AI weapons for your arsenal. From fine-tuned models to complete AI applications, get production-ready solutions crafted for your specific use case."
              color="#00ff00"
              style={{ animationDelay: "0.2s" }}
            />
            <PowerUpCard
              icon="[I]"
              title="AI INTEGRATION & AUTOMATION"
              description="Upgrade your existing systems with AI power-ups. Seamlessly integrate intelligent automation into your workflows, boosting efficiency and unlocking new capabilities."
              color="#4444ff"
              style={{ animationDelay: "0.3s" }}
            />
            <PowerUpCard
              icon="[T]"
              title="AI TRAINING & WORKSHOPS"
              description="Level up your team with hands-on AI training. From fundamentals to advanced techniques, equip your party with the knowledge to wield AI effectively."
              color="#ff4444"
              style={{ animationDelay: "0.4s" }}
            />
          </div>

          {/* Power-up legend */}
          <div className="mt-12 flex flex-wrap justify-center gap-6">
            {[
              { color: "#ffcc00", label: "STRATEGY" },
              { color: "#00ff00", label: "BUILD" },
              { color: "#4444ff", label: "INTEGRATE" },
              { color: "#ff4444", label: "TRAIN" },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-2">
                <div
                  className="w-3 h-3"
                  style={{ backgroundColor: item.color }}
                />
                <span
                  className="text-xs"
                  style={{
                    fontFamily: "var(--font-press-start)",
                    fontSize: "8px",
                    color: item.color,
                  }}
                >
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* ================================================== */}
      {/* NEWSLETTER SECTION — STAGE 04                      */}
      {/* ================================================== */}
      <section id="newsletter" className="py-20 px-4 relative">
        <div className="max-w-3xl mx-auto">
          <StageHeading stage="04" title="NEWSLETTER" />

          <div
            className="border-4 border-[#ffcc00] p-8 md:p-12 text-center"
            style={{
              backgroundColor: "#0a0a1a",
              boxShadow:
                "8px 8px 0 0 #ffcc00, -4px -4px 0 0 #00ff00",
            }}
          >
            {/* Coin animation area */}
            <div className="flex justify-center gap-4 mb-6">
              {Array.from({ length: 5 }).map((_, i) => (
                <div
                  key={i}
                  className="w-6 h-6 border-2 border-[#ffcc00] flex items-center justify-center animate-pixel-blink"
                  style={{
                    backgroundColor: "#ffcc00",
                    animationDelay: `${i * 0.15}s`,
                  }}
                >
                  <span
                    className="text-[#0f0f23] font-bold"
                    style={{ fontFamily: "var(--font-press-start)", fontSize: "6px" }}
                  >
                    $
                  </span>
                </div>
              ))}
            </div>

            <h3
              className="text-[#ffcc00] text-xl md:text-2xl mb-4"
              style={{ fontFamily: "var(--font-press-start)" }}
            >
              JOIN THE PARTY
            </h3>

            <p
              className="text-[#00ff00]/70 mb-8 max-w-lg mx-auto leading-relaxed"
              style={{ fontFamily: "var(--font-vt323)", fontSize: "22px" }}
            >
              Subscribe to receive weekly dispatches from the AI frontier.
              Tips, tutorials, project breakdowns, and insights to help you
              level up your AI game. No spam. Unsubscribe anytime.
            </p>

            {/* Signup form */}
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <div className="flex-1 relative">
                <div
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#00ff00] animate-pixel-blink"
                  style={{ fontFamily: "var(--font-vt323)", fontSize: "20px" }}
                >
                  {">"}
                </div>
                <input
                  type="email"
                  placeholder="ENTER EMAIL..."
                  className="w-full border-4 border-[#00ff00] px-8 py-3 text-[#00ff00] placeholder-[#00ff00]/40 outline-none focus:border-[#ffcc00] transition-colors"
                  style={{
                    backgroundColor: "#0f0f23",
                    fontFamily: "var(--font-press-start)",
                    fontSize: "10px",
                  }}
                  aria-label="Email address"
                />
              </div>
              <button
                className="border-4 border-[#ff4444] text-[#ff4444] px-6 py-3 hover:bg-[#ff4444] hover:text-[#0f0f23] transition-all whitespace-nowrap"
                style={{
                  fontFamily: "var(--font-press-start)",
                  fontSize: "10px",
                  boxShadow: "4px 4px 0 0 #ff4444",
                }}
              >
                SUBSCRIBE
              </button>
            </div>

            {/* Bonus text */}
            <div className="mt-6 flex justify-center items-center gap-2">
              <span
                className="text-[#ffcc00]/60"
                style={{ fontFamily: "var(--font-press-start)", fontSize: "7px" }}
              >
                +100 XP BONUS FOR NEW SUBSCRIBERS
              </span>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* ================================================== */}
      {/* CONTACT SECTION — STAGE 05                         */}
      {/* ================================================== */}
      <section id="contact" className="py-20 px-4 relative">
        <div className="max-w-3xl mx-auto">
          <StageHeading stage="05" title="CONTACT" />

          <div
            className="border-4 border-[#00ff00] p-8 md:p-12"
            style={{
              backgroundColor: "#0a0a1a",
              boxShadow: "4px 4px 0 0 #00ff00",
            }}
          >
            {/* Menu header */}
            <div className="flex items-center gap-3 mb-6 border-b-2 border-[#00ff00]/30 pb-3">
              <span
                className="text-[#ffcc00]"
                style={{ fontFamily: "var(--font-press-start)", fontSize: "10px" }}
              >
                SELECT DESTINATION
              </span>
              <div className="flex-1" />
              <span
                className="text-[#00ff00]/50 animate-pixel-blink"
                style={{ fontFamily: "var(--font-press-start)", fontSize: "8px" }}
              >
                A = SELECT
              </span>
            </div>

            {/* Menu Items */}
            <div className="flex flex-col gap-2">
              <MenuLink
                label="EMAIL    ----  methkal@pm.me"
                href="mailto:methkal@pm.me"
              />
              <MenuLink
                label="GITHUB   ----  github.com/methkal"
                href="https://github.com/methkal"
              />
              <MenuLink
                label="X/TWITTER ---- @methkal"
                href="https://x.com/methkal"
              />
              <MenuLink
                label="LINKEDIN ----  linkedin.com/in/methkal"
                href="https://linkedin.com/in/methkal"
              />
            </div>

            {/* Response time */}
            <div className="mt-8 border-t-2 border-[#00ff00]/30 pt-4">
              <p
                className="text-[#00ff00]/50 text-center"
                style={{ fontFamily: "var(--font-vt323)", fontSize: "18px" }}
              >
                Average response time: 24h | Party size: Open for new quests
              </p>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* ================================================== */}
      {/* FOOTER — GAME OVER / CREDITS                       */}
      {/* ================================================== */}
      <footer className="py-20 px-4 relative">
        <div className="max-w-3xl mx-auto text-center">
          {/* Game Over */}
          <div className="mb-8">
            <h2
              className="text-[#ff4444] text-3xl md:text-4xl mb-4 animate-pixel-blink"
              style={{
                fontFamily: "var(--font-press-start)",
                textShadow: "4px 4px 0 #440000",
              }}
            >
              GAME OVER
            </h2>
            <p
              className="text-[#00ff00]/50"
              style={{ fontFamily: "var(--font-press-start)", fontSize: "10px" }}
            >
              THANKS FOR PLAYING
            </p>
          </div>

          {/* Credits scroll area */}
          <div
            className="border-4 border-[#00ff00]/30 py-8 px-4 mb-8"
            style={{ backgroundColor: "#0a0a1a" }}
          >
            <p
              className="text-[#ffcc00] mb-4"
              style={{ fontFamily: "var(--font-press-start)", fontSize: "10px" }}
            >
              - CREDITS -
            </p>

            <div className="space-y-3">
              {[
                { role: "DESIGN", name: "METHKAL" },
                { role: "ENGINEERING", name: "METHKAL" },
                { role: "AI RESEARCH", name: "METHKAL" },
                { role: "CONSULTING", name: "METHKAL" },
                { role: "WRITING", name: "METHKAL" },
              ].map((credit) => (
                <div key={credit.role} className="flex justify-center gap-4">
                  <span
                    className="text-[#4444ff] w-32 text-right"
                    style={{ fontFamily: "var(--font-press-start)", fontSize: "8px" }}
                  >
                    {credit.role}
                  </span>
                  <span
                    className="text-[#00ff00] w-32 text-left"
                    style={{ fontFamily: "var(--font-press-start)", fontSize: "8px" }}
                  >
                    {credit.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Continue / Insert Coin */}
          <div className="mb-8">
            <p
              className="text-[#ffcc00] animate-pixel-blink"
              style={{ fontFamily: "var(--font-press-start)", fontSize: "12px" }}
            >
              CONTINUE? 9
            </p>
          </div>

          {/* Final pixel art divider */}
          <div className="flex justify-center gap-1 mb-8">
            {Array.from({ length: 32 }).map((_, i) => (
              <div
                key={i}
                className="w-2 h-2"
                style={{
                  backgroundColor:
                    i % 5 === 0
                      ? "#ff4444"
                      : i % 5 === 1
                        ? "#ffcc00"
                        : i % 5 === 2
                          ? "#00ff00"
                          : i % 5 === 3
                            ? "#4444ff"
                            : "#0f0f23",
                }}
              />
            ))}
          </div>

          {/* Copyright */}
          <p
            className="text-[#00ff00]/30"
            style={{ fontFamily: "var(--font-press-start)", fontSize: "8px" }}
          >
            &copy; 2025 METHKAL. ALL RIGHTS RESERVED.
          </p>
          <p
            className="text-[#00ff00]/20 mt-2"
            style={{ fontFamily: "var(--font-press-start)", fontSize: "7px" }}
          >
            BUILT WITH NEXT.JS + TAILWIND CSS
          </p>

          {/* Final decorative element */}
          <div className="mt-8 flex justify-center">
            <div className="flex gap-1">
              <div className="w-2 h-2 bg-[#00ff00]/20" />
              <div className="w-2 h-2 bg-[#00ff00]/40" />
              <div className="w-2 h-2 bg-[#00ff00]/60" />
              <div className="w-2 h-2 bg-[#00ff00]/80" />
              <div className="w-2 h-2 bg-[#00ff00]" />
              <div className="w-2 h-2 bg-[#00ff00]/80" />
              <div className="w-2 h-2 bg-[#00ff00]/60" />
              <div className="w-2 h-2 bg-[#00ff00]/40" />
              <div className="w-2 h-2 bg-[#00ff00]/20" />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
