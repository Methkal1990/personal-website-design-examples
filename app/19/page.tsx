import Link from "next/link";

/* ------------------------------------------------------------------ */
/*  RETRO 70s / GROOVY — Personal Website for Methkal                 */
/*  Palette: cream #f4e4c1, burnt-orange #c44d2a, olive #5b7c3a,      */
/*           chocolate #6b3a2a, mustard #d4a03c, dusty-rose #d45b7a   */
/* ------------------------------------------------------------------ */

/* ========================= HELPER COMPONENTS ====================== */

/* --- Flower / Daisy ------------------------------------------------ */
function Flower({
  size = 40,
  petalColor = "#d45b7a",
  centerColor = "#d4a03c",
  className = "",
  style,
}: {
  size?: number;
  petalColor?: string;
  centerColor?: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  const p = size * 0.34; // petal diameter
  const c = size * 0.3; // center diameter
  const offset = (size - p) / 2;
  const centerOffset = (size - c) / 2;
  return (
    <span
      className={`inline-block relative ${className}`}
      style={{ width: size, height: size, ...style }}
      aria-hidden="true"
    >
      {/* 6 petals arranged around center */}
      {[0, 60, 120, 180, 240, 300].map((deg) => {
        const rad = (deg * Math.PI) / 180;
        const tx = Math.cos(rad) * (size * 0.22);
        const ty = Math.sin(rad) * (size * 0.22);
        return (
          <span
            key={deg}
            style={{
              position: "absolute",
              width: p,
              height: p,
              borderRadius: "50%",
              backgroundColor: petalColor,
              top: offset + ty,
              left: offset + tx,
            }}
          />
        );
      })}
      {/* center */}
      <span
        style={{
          position: "absolute",
          width: c,
          height: c,
          borderRadius: "50%",
          backgroundColor: centerColor,
          top: centerOffset,
          left: centerOffset,
          zIndex: 1,
        }}
      />
    </span>
  );
}

/* --- Wave Divider -------------------------------------------------- */
function WaveDivider({
  fillColor = "#f4e4c1",
  bgColor = "transparent",
  flip = false,
  className = "",
  style,
}: {
  fillColor?: string;
  bgColor?: string;
  flip?: boolean;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={`w-full overflow-hidden leading-[0] ${className}`}
      style={{
        backgroundColor: bgColor,
        transform: flip ? "rotate(180deg)" : undefined,
        ...style,
      }}
    >
      <svg
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
        className="w-full"
        style={{ height: 60, display: "block" }}
      >
        <path
          d="M0,40 C150,100 350,0 600,50 C850,100 1050,0 1200,40 L1200,120 L0,120 Z"
          fill={fillColor}
        />
      </svg>
    </div>
  );
}

/* --- Sunburst ------------------------------------------------------ */
function Sunburst({
  size = 500,
  className = "",
  style,
}: {
  size?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={`rounded-full ${className}`}
      style={{
        width: size,
        height: size,
        background:
          "repeating-conic-gradient(from 0deg, #c44d2a 0deg 10deg, #d4a03c 10deg 20deg, #f4e4c1 20deg 30deg, #5b7c3a 30deg 40deg)",
        opacity: 0.18,
        ...style,
      }}
      aria-hidden="true"
    />
  );
}

/* --- Record Disc --------------------------------------------------- */
function RecordDisc({
  size = 120,
  label = "",
  value = "",
  className = "",
  style,
}: {
  size?: number;
  label?: string;
  value?: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  const grooveCount = 6;
  return (
    <div
      className={`relative flex items-center justify-center ${className}`}
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        background: "#2a1a12",
        border: "4px solid #6b3a2a",
        ...style,
      }}
    >
      {/* Grooves */}
      {Array.from({ length: grooveCount }).map((_, i) => {
        const grooveSize = size - i * (size / (grooveCount + 2)) - 16;
        return (
          <span
            key={i}
            style={{
              position: "absolute",
              width: grooveSize,
              height: grooveSize,
              borderRadius: "50%",
              border: "1px solid rgba(244,228,193,0.12)",
            }}
          />
        );
      })}
      {/* Label area */}
      <div
        className="flex flex-col items-center justify-center text-center z-10"
        style={{
          width: size * 0.42,
          height: size * 0.42,
          borderRadius: "50%",
          backgroundColor: "#c44d2a",
          border: "2px solid #d4a03c",
        }}
      >
        {value && (
          <span
            className="font-bold leading-none"
            style={{
              fontFamily: "var(--font-bungee-shade)",
              fontSize: size * 0.12,
              color: "#f4e4c1",
            }}
          >
            {value}
          </span>
        )}
        {label && (
          <span
            className="leading-tight"
            style={{
              fontFamily: "var(--font-josefin-sans)",
              fontSize: size * 0.08,
              color: "#f4e4c1",
            }}
          >
            {label}
          </span>
        )}
      </div>
      {/* Center hole */}
      <span
        style={{
          position: "absolute",
          width: size * 0.06,
          height: size * 0.06,
          borderRadius: "50%",
          backgroundColor: "#f4e4c1",
          zIndex: 2,
        }}
      />
    </div>
  );
}

/* --- Peace Sign ---------------------------------------------------- */
function PeaceSign({
  size = 60,
  color = "#5b7c3a",
  className = "",
  style,
}: {
  size?: number;
  color?: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  const stroke = size * 0.07;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <circle
        cx="50"
        cy="50"
        r="44"
        fill="none"
        stroke={color}
        strokeWidth={stroke}
      />
      <line
        x1="50"
        y1="6"
        x2="50"
        y2="94"
        stroke={color}
        strokeWidth={stroke}
      />
      <line
        x1="50"
        y1="50"
        x2="22"
        y2="78"
        stroke={color}
        strokeWidth={stroke}
      />
      <line
        x1="50"
        y1="50"
        x2="78"
        y2="78"
        stroke={color}
        strokeWidth={stroke}
      />
    </svg>
  );
}

/* --- Placeholder Image --------------------------------------------- */
function Placeholder({
  width = 300,
  height = 200,
  label = "Image",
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
        borderRadius: 24,
        border: "4px solid #6b3a2a",
        background:
          "repeating-linear-gradient(135deg, #f4e4c1, #f4e4c1 10px, #efe0b8 10px, #efe0b8 20px)",
        ...style,
      }}
    >
      <span
        style={{
          fontFamily: "var(--font-josefin-sans)",
          color: "#6b3a2a",
          fontSize: 14,
          opacity: 0.7,
        }}
      >
        {label}
      </span>
    </div>
  );
}

/* --- Groovy Stripe Background Helper ------------------------------- */
function GroovyStripes({
  className = "",
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={`absolute inset-0 pointer-events-none ${className}`}
      style={{
        background:
          "repeating-linear-gradient(135deg, transparent 0px, transparent 30px, rgba(212,160,60,0.06) 30px, rgba(212,160,60,0.06) 32px)",
        borderRadius: "inherit",
        ...style,
      }}
      aria-hidden="true"
    />
  );
}

/* --- Lava Blob ----------------------------------------------------- */
function LavaBlob({
  size = 100,
  color = "#c44d2a",
  className = "",
  style,
}: {
  size?: number;
  color?: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={`animate-float ${className}`}
      style={{
        width: size,
        height: size * 1.4,
        borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%",
        backgroundColor: color,
        opacity: 0.12,
        ...style,
      }}
      aria-hidden="true"
    />
  );
}

/* ========================= MAIN PAGE ============================== */

export default function RetroGroovyPage() {
  const projects = [
    {
      name: "AI Newsletter Engine",
      desc: "Automated AI-curated newsletter platform delivering personalized content at scale. Built with cutting-edge language models.",
      borderColor: "#c44d2a",
      rotation: "-1.5deg",
    },
    {
      name: "Smart Consultant",
      desc: "AI-powered business consulting tool that analyzes company data and provides strategic recommendations in real-time.",
      borderColor: "#5b7c3a",
      rotation: "1.2deg",
    },
    {
      name: "Voice Studio",
      desc: "Natural language voice cloning and text-to-speech platform for content creators, podcasters, and businesses.",
      borderColor: "#d4a03c",
      rotation: "-0.8deg",
    },
    {
      name: "Data Groove",
      desc: "Visual data exploration tool with AI-assisted insights. Makes complex datasets groovy and understandable.",
      borderColor: "#d45b7a",
      rotation: "1.8deg",
    },
  ];

  const services = [
    {
      title: "AI Strategy",
      desc: "Helping businesses chart a far-out path to AI adoption with practical, results-driven roadmaps.",
      icon: "&#9733;",
      bg: "#c44d2a",
    },
    {
      title: "Product Building",
      desc: "Designing and developing AI-powered products from concept to launch. Full-stack grooviness.",
      icon: "&#9883;",
      bg: "#5b7c3a",
    },
    {
      title: "AI Integration",
      desc: "Weaving AI capabilities into existing platforms and workflows. Seamless and far out.",
      icon: "&#10047;",
      bg: "#d4a03c",
    },
    {
      title: "Workshops",
      desc: "Hands-on sessions teaching teams how to harness AI. Peace, love, and machine learning.",
      icon: "&#9774;",
      bg: "#d45b7a",
    },
  ];

  return (
    <div
      style={{
        fontFamily: "var(--font-josefin-sans)",
        backgroundColor: "#f4e4c1",
        color: "#6b3a2a",
        overflowX: "hidden",
      }}
    >
      {/* ===== Back Link ===== */}
      <nav
        className="fixed top-0 left-0 z-50 p-4"
        style={{ fontFamily: "var(--font-josefin-sans)" }}
      >
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-5 py-2 font-semibold transition-transform hover:scale-105"
          style={{
            backgroundColor: "#6b3a2a",
            color: "#f4e4c1",
            borderRadius: 50,
            border: "3px solid #d4a03c",
            fontSize: 14,
            textDecoration: "none",
          }}
        >
          &#8592; Back Home
        </Link>
      </nav>

      {/* ============================================================ */}
      {/*  HERO SECTION                                                 */}
      {/* ============================================================ */}
      <section
        className="relative flex flex-col items-center justify-center min-h-screen px-6 text-center overflow-hidden"
        style={{ backgroundColor: "#f4e4c1" }}
      >
        {/* Sunburst behind title */}
        <Sunburst
          size={800}
          className="absolute"
          style={{ top: "50%", left: "50%", transform: "translate(-50%, -50%)" }}
        />

        {/* Lava blobs */}
        <LavaBlob
          size={120}
          color="#c44d2a"
          className="absolute"
          style={{ top: "10%", left: "8%" }}
        />
        <LavaBlob
          size={80}
          color="#5b7c3a"
          className="absolute"
          style={{ bottom: "18%", right: "10%" }}
        />
        <LavaBlob
          size={60}
          color="#d45b7a"
          className="absolute"
          style={{ top: "25%", right: "15%" }}
        />

        {/* Scattered flowers */}
        <Flower
          size={50}
          petalColor="#d45b7a"
          centerColor="#d4a03c"
          className="absolute animate-sway"
          style={{ top: "12%", left: "15%" }}
        />
        <Flower
          size={36}
          petalColor="#c44d2a"
          centerColor="#f4e4c1"
          className="absolute animate-sway"
          style={{ top: "22%", right: "12%", animationDelay: "0.5s" }}
        />
        <Flower
          size={42}
          petalColor="#5b7c3a"
          centerColor="#d4a03c"
          className="absolute animate-sway"
          style={{ bottom: "22%", left: "10%", animationDelay: "1s" }}
        />
        <Flower
          size={30}
          petalColor="#d4a03c"
          centerColor="#6b3a2a"
          className="absolute animate-sway"
          style={{ bottom: "30%", right: "8%", animationDelay: "1.5s" }}
        />
        <Flower
          size={24}
          petalColor="#d45b7a"
          centerColor="#f4e4c1"
          className="absolute animate-sway"
          style={{ top: "55%", left: "5%", animationDelay: "2s" }}
        />

        {/* Peace sign */}
        <PeaceSign
          size={70}
          color="#5b7c3a"
          className="absolute animate-float"
          style={{ bottom: "12%", left: "20%", opacity: 0.3 }}
        />
        <PeaceSign
          size={50}
          color="#c44d2a"
          className="absolute animate-float"
          style={{ top: "15%", right: "22%", opacity: 0.25, animationDelay: "2s" }}
        />

        {/* Title */}
        <div className="relative z-10 animate-fade-up">
          <p
            className="uppercase tracking-[0.35em] mb-4"
            style={{
              fontFamily: "var(--font-josefin-sans)",
              fontSize: "clamp(14px, 2vw, 20px)",
              color: "#c44d2a",
              letterSpacing: "0.35em",
            }}
          >
            &#9774; Welcome to the groove &#9774;
          </p>
          <h1
            style={{
              fontFamily: "var(--font-bungee-shade)",
              fontSize: "clamp(48px, 10vw, 130px)",
              color: "#c44d2a",
              lineHeight: 1,
              marginBottom: 16,
            }}
          >
            METHKAL
          </h1>
          <p
            className="max-w-xl mx-auto mb-10"
            style={{
              fontFamily: "var(--font-josefin-sans)",
              fontSize: "clamp(16px, 2.5vw, 24px)",
              color: "#6b3a2a",
              lineHeight: 1.6,
            }}
          >
            Software Engineer &amp; AI Consultant.
            <br />
            Building the future with peace, love &amp; artificial intelligence.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-5 justify-center">
            <a
              href="#projects"
              className="inline-block px-8 py-3 font-bold transition-transform hover:scale-105"
              style={{
                borderRadius: 50,
                border: "4px solid #c44d2a",
                backgroundColor: "#c44d2a",
                color: "#f4e4c1",
                fontFamily: "var(--font-josefin-sans)",
                fontSize: 16,
                textDecoration: "none",
              }}
            >
              See My Work &#10140;
            </a>
            <a
              href="#contact"
              className="inline-block px-8 py-3 font-bold transition-transform hover:scale-105"
              style={{
                borderRadius: 50,
                border: "4px solid #5b7c3a",
                backgroundColor: "transparent",
                color: "#5b7c3a",
                fontFamily: "var(--font-josefin-sans)",
                fontSize: 16,
                textDecoration: "none",
              }}
            >
              Let&apos;s Hang &#9774;
            </a>
          </div>
        </div>

        {/* Wavy bottom divider */}
        <div className="absolute bottom-0 left-0 w-full">
          <WaveDivider fillColor="#6b3a2a" bgColor="transparent" />
        </div>
      </section>

      {/* ============================================================ */}
      {/*  ABOUT SECTION                                                */}
      {/* ============================================================ */}
      <section
        className="relative py-28 px-6"
        style={{ backgroundColor: "#6b3a2a" }}
      >
        {/* Groovy dot pattern background */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(244,228,193,0.06) 2px, transparent 2px)",
            backgroundSize: "32px 32px",
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-5xl mx-auto">
          <h2
            className="text-center mb-16 animate-fade-up"
            style={{
              fontFamily: "var(--font-bungee-shade)",
              fontSize: "clamp(32px, 5vw, 56px)",
              color: "#d4a03c",
            }}
          >
            Far Out About Me
          </h2>

          {/* Main card */}
          <div
            className="relative mx-auto animate-fade-up"
            style={{
              backgroundColor: "#f4e4c1",
              borderRadius: 28,
              border: "4px solid #d4a03c",
              padding: "48px 40px",
              maxWidth: 900,
            }}
          >
            <GroovyStripes />

            <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
              {/* Profile placeholder with flower frame */}
              <div className="relative flex-shrink-0">
                <div
                  className="relative"
                  style={{
                    width: 180,
                    height: 180,
                    borderRadius: "50%",
                    border: "5px solid #c44d2a",
                    overflow: "hidden",
                    background:
                      "repeating-linear-gradient(135deg, #f4e4c1, #f4e4c1 8px, #efe0b8 8px, #efe0b8 16px)",
                  }}
                >
                  <div
                    className="flex items-center justify-center w-full h-full"
                    style={{
                      fontFamily: "var(--font-bungee-shade)",
                      fontSize: 48,
                      color: "#c44d2a",
                    }}
                  >
                    M
                  </div>
                </div>
                {/* Flowers around profile */}
                <Flower
                  size={28}
                  petalColor="#d45b7a"
                  centerColor="#d4a03c"
                  className="absolute animate-sway"
                  style={{ top: -8, right: -4 }}
                />
                <Flower
                  size={22}
                  petalColor="#5b7c3a"
                  centerColor="#f4e4c1"
                  className="absolute animate-sway"
                  style={{ bottom: 4, left: -10, animationDelay: "0.5s" }}
                />
                <Flower
                  size={20}
                  petalColor="#c44d2a"
                  centerColor="#d4a03c"
                  className="absolute animate-sway"
                  style={{ top: 30, left: -12, animationDelay: "1s" }}
                />
              </div>

              {/* Bio */}
              <div>
                <h3
                  className="mb-3"
                  style={{
                    fontFamily: "var(--font-bungee-shade)",
                    fontSize: 28,
                    color: "#c44d2a",
                  }}
                >
                  Hey, I&apos;m Methkal
                </h3>
                <p
                  className="leading-relaxed mb-4"
                  style={{
                    fontFamily: "var(--font-josefin-sans)",
                    fontSize: 17,
                    color: "#6b3a2a",
                    lineHeight: 1.8,
                  }}
                >
                  I&apos;m a Software Engineer and AI Consultant with a passion for
                  building intelligent products that make a real difference.
                  I help businesses navigate the groovy world of artificial
                  intelligence &mdash; from strategy to full-on product launches.
                  When I&apos;m not coding, I&apos;m writing my newsletter,
                  exploring the latest in AI, and spreading good vibes through tech.
                </p>
                <p
                  className="leading-relaxed"
                  style={{
                    fontFamily: "var(--font-josefin-sans)",
                    fontSize: 17,
                    color: "#6b3a2a",
                    lineHeight: 1.8,
                  }}
                >
                  My mission? To make AI accessible, practical, and a
                  little bit funky for everyone. Peace, love, and machine learning.
                </p>
              </div>
            </div>

            {/* Stats in record discs */}
            <div className="relative z-10 flex flex-wrap justify-center gap-8 mt-12">
              <RecordDisc
                size={130}
                label="Projects"
                value="30+"
                className="animate-rotate-slow"
                style={{ animationDuration: "25s" }}
              />
              <RecordDisc
                size={130}
                label="Clients"
                value="50+"
                className="animate-rotate-slow"
                style={{ animationDuration: "30s" }}
              />
              <RecordDisc
                size={130}
                label="Years"
                value="8+"
                className="animate-rotate-slow"
                style={{ animationDuration: "22s" }}
              />
              <RecordDisc
                size={130}
                label="Subscribers"
                value="5K+"
                className="animate-rotate-slow"
                style={{ animationDuration: "28s" }}
              />
            </div>
          </div>
        </div>

        {/* Wave out */}
        <div className="absolute bottom-0 left-0 w-full">
          <WaveDivider fillColor="#f4e4c1" bgColor="transparent" />
        </div>
      </section>

      {/* ============================================================ */}
      {/*  PROJECTS SECTION                                             */}
      {/* ============================================================ */}
      <section
        id="projects"
        className="relative py-28 px-6"
        style={{ backgroundColor: "#f4e4c1" }}
      >
        {/* Subtle stripe background */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "repeating-linear-gradient(90deg, transparent 0px, transparent 60px, rgba(107,58,42,0.03) 60px, rgba(107,58,42,0.03) 62px)",
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="flex items-center justify-center gap-4 mb-4">
            <Flower size={36} petalColor="#c44d2a" centerColor="#d4a03c" />
            <h2
              className="text-center animate-fade-up"
              style={{
                fontFamily: "var(--font-bungee-shade)",
                fontSize: "clamp(30px, 5vw, 52px)",
                color: "#c44d2a",
              }}
            >
              My Groovy Work
            </h2>
            <Flower size={36} petalColor="#c44d2a" centerColor="#d4a03c" />
          </div>
          <p
            className="text-center mb-16 max-w-lg mx-auto animate-fade-up"
            style={{
              fontFamily: "var(--font-josefin-sans)",
              fontSize: 18,
              color: "#6b3a2a",
              animationDelay: "0.15s",
            }}
          >
            Far-out projects powered by AI, built with love, and sprinkled with a little disco magic.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {projects.map((project, i) => (
              <div
                key={project.name}
                className="relative animate-fade-up"
                style={{
                  borderRadius: 28,
                  border: `4px solid ${project.borderColor}`,
                  backgroundColor: "#fdf6e8",
                  padding: "32px 28px",
                  transform: `rotate(${project.rotation})`,
                  transition: "transform 0.3s ease",
                  animationDelay: `${i * 0.12}s`,
                }}
              >
                <GroovyStripes />
                <div className="relative z-10">
                  <Placeholder
                    width={280}
                    height={160}
                    label={`${project.name} Preview`}
                    className="mb-5 mx-auto"
                    style={{ maxWidth: "100%" }}
                  />
                  <h3
                    className="mb-2"
                    style={{
                      fontFamily: "var(--font-bungee-shade)",
                      fontSize: 22,
                      color: project.borderColor,
                    }}
                  >
                    {project.name}
                  </h3>
                  <p
                    className="leading-relaxed"
                    style={{
                      fontFamily: "var(--font-josefin-sans)",
                      fontSize: 15,
                      color: "#6b3a2a",
                      lineHeight: 1.7,
                    }}
                  >
                    {project.desc}
                  </p>
                </div>

                {/* Flower decoration */}
                <Flower
                  size={26}
                  petalColor={project.borderColor}
                  centerColor="#f4e4c1"
                  className="absolute animate-sway"
                  style={{
                    top: -12,
                    right: 20,
                    animationDelay: `${i * 0.3}s`,
                  }}
                />
              </div>
            ))}
          </div>

          {/* Flower row between sections */}
          <div className="flex justify-center gap-6 mt-14">
            <Flower size={30} petalColor="#d45b7a" centerColor="#d4a03c" className="animate-sway" />
            <Flower
              size={24}
              petalColor="#5b7c3a"
              centerColor="#f4e4c1"
              className="animate-sway"
              style={{ animationDelay: "0.4s" }}
            />
            <Flower
              size={34}
              petalColor="#c44d2a"
              centerColor="#d4a03c"
              className="animate-sway"
              style={{ animationDelay: "0.8s" }}
            />
            <Flower
              size={20}
              petalColor="#d4a03c"
              centerColor="#6b3a2a"
              className="animate-sway"
              style={{ animationDelay: "1.2s" }}
            />
            <Flower
              size={28}
              petalColor="#d45b7a"
              centerColor="#f4e4c1"
              className="animate-sway"
              style={{ animationDelay: "1.6s" }}
            />
          </div>
        </div>

        {/* Wave out */}
        <div className="absolute bottom-0 left-0 w-full">
          <WaveDivider fillColor="#5b7c3a" bgColor="transparent" />
        </div>
      </section>

      {/* ============================================================ */}
      {/*  SERVICES SECTION                                             */}
      {/* ============================================================ */}
      <section
        className="relative py-28 px-6"
        style={{ backgroundColor: "#5b7c3a" }}
      >
        {/* Radial dot pattern */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(244,228,193,0.08) 1.5px, transparent 1.5px)",
            backgroundSize: "28px 28px",
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-5xl mx-auto">
          <h2
            className="text-center mb-4 animate-fade-up"
            style={{
              fontFamily: "var(--font-bungee-shade)",
              fontSize: "clamp(30px, 5vw, 52px)",
              color: "#f4e4c1",
            }}
          >
            What I Do
          </h2>
          <p
            className="text-center mb-16 max-w-md mx-auto animate-fade-up"
            style={{
              fontFamily: "var(--font-josefin-sans)",
              fontSize: 18,
              color: "#d4e8c1",
              animationDelay: "0.1s",
            }}
          >
            Groovy services to get your business vibing with AI.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {services.map((service, i) => (
              <div
                key={service.title}
                className="relative animate-fade-up"
                style={{
                  borderRadius: 26,
                  border: "4px solid #f4e4c1",
                  backgroundColor: "rgba(244,228,193,0.1)",
                  padding: "36px 30px",
                  animationDelay: `${i * 0.12}s`,
                }}
              >
                {/* Sunburst icon */}
                <div
                  className="flex items-center justify-center mb-5"
                  style={{
                    width: 72,
                    height: 72,
                    borderRadius: "50%",
                    border: "3px solid #f4e4c1",
                    background: `repeating-conic-gradient(from 0deg, ${service.bg}22 0deg 15deg, transparent 15deg 30deg)`,
                    margin: "0 auto",
                  }}
                >
                  <span
                    style={{ fontSize: 30, color: "#f4e4c1" }}
                    dangerouslySetInnerHTML={{ __html: service.icon }}
                  />
                </div>

                <h3
                  className="text-center mb-3"
                  style={{
                    fontFamily: "var(--font-bungee-shade)",
                    fontSize: 22,
                    color: "#f4e4c1",
                  }}
                >
                  {service.title}
                </h3>
                <p
                  className="text-center leading-relaxed"
                  style={{
                    fontFamily: "var(--font-josefin-sans)",
                    fontSize: 15,
                    color: "#d4e8c1",
                    lineHeight: 1.7,
                  }}
                >
                  {service.desc}
                </p>

                {/* Corner flower */}
                <Flower
                  size={20}
                  petalColor="#d4a03c"
                  centerColor="#f4e4c1"
                  className="absolute animate-sway"
                  style={{
                    top: -8,
                    left: 20,
                    animationDelay: `${i * 0.25}s`,
                  }}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Wave out */}
        <div className="absolute bottom-0 left-0 w-full">
          <WaveDivider fillColor="#d4a03c" bgColor="transparent" />
        </div>
      </section>

      {/* ============================================================ */}
      {/*  NEWSLETTER SECTION                                           */}
      {/* ============================================================ */}
      <section
        className="relative py-28 px-6 overflow-hidden"
        style={{ backgroundColor: "#d4a03c" }}
      >
        {/* Background sunburst */}
        <Sunburst
          size={700}
          className="absolute"
          style={{
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            opacity: 0.1,
          }}
        />

        {/* Scattered flowers */}
        <Flower
          size={44}
          petalColor="#f4e4c1"
          centerColor="#c44d2a"
          className="absolute animate-sway"
          style={{ top: "10%", left: "8%" }}
        />
        <Flower
          size={32}
          petalColor="#d45b7a"
          centerColor="#f4e4c1"
          className="absolute animate-sway"
          style={{ top: "18%", right: "12%", animationDelay: "0.6s" }}
        />
        <Flower
          size={38}
          petalColor="#5b7c3a"
          centerColor="#d4a03c"
          className="absolute animate-sway"
          style={{ bottom: "15%", left: "15%", animationDelay: "1.2s" }}
        />
        <Flower
          size={26}
          petalColor="#c44d2a"
          centerColor="#f4e4c1"
          className="absolute animate-sway"
          style={{ bottom: "20%", right: "10%", animationDelay: "0.3s" }}
        />

        <div className="relative z-10 max-w-2xl mx-auto text-center">
          <PeaceSign
            size={50}
            color="#f4e4c1"
            className="mx-auto mb-6 animate-float"
            style={{ opacity: 0.5 }}
          />

          <h2
            className="mb-4 animate-fade-up"
            style={{
              fontFamily: "var(--font-bungee-shade)",
              fontSize: "clamp(32px, 6vw, 58px)",
              color: "#f4e4c1",
            }}
          >
            Stay Groovy
          </h2>
          <p
            className="mb-2 animate-fade-up"
            style={{
              fontFamily: "var(--font-josefin-sans)",
              fontSize: 20,
              color: "#6b3a2a",
              animationDelay: "0.1s",
            }}
          >
            Join the Movement
          </p>
          <p
            className="mb-10 max-w-md mx-auto animate-fade-up"
            style={{
              fontFamily: "var(--font-josefin-sans)",
              fontSize: 16,
              color: "#6b3a2a",
              lineHeight: 1.7,
              animationDelay: "0.2s",
            }}
          >
            Subscribe to my newsletter for the latest in AI insights, project updates,
            groovy tips, and a whole lot of good vibes delivered straight to your inbox.
          </p>

          {/* Vintage poster card */}
          <div
            className="mx-auto animate-fade-up"
            style={{
              backgroundColor: "#f4e4c1",
              borderRadius: 28,
              border: "4px solid #6b3a2a",
              padding: "36px 32px",
              maxWidth: 480,
              animationDelay: "0.25s",
            }}
          >
            <GroovyStripes />
            <div className="relative z-10">
              <p
                className="mb-6"
                style={{
                  fontFamily: "var(--font-bungee-shade)",
                  fontSize: 18,
                  color: "#c44d2a",
                }}
              >
                &#9774; Peace, Love &amp; AI Updates &#9774;
              </p>

              {/* Email input */}
              <div className="flex flex-col sm:flex-row gap-3">
                <div
                  className="flex-1"
                  style={{
                    borderRadius: 50,
                    border: "3px solid #6b3a2a",
                    backgroundColor: "#fff",
                    padding: "12px 20px",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-josefin-sans)",
                      fontSize: 15,
                      color: "#999",
                    }}
                  >
                    your@email.com
                  </span>
                </div>
                <button
                  className="font-bold transition-transform hover:scale-105"
                  style={{
                    borderRadius: 50,
                    border: "3px solid #6b3a2a",
                    backgroundColor: "#d45b7a",
                    color: "#f4e4c1",
                    padding: "12px 28px",
                    fontFamily: "var(--font-josefin-sans)",
                    fontSize: 15,
                    cursor: "pointer",
                  }}
                >
                  Subscribe &#10047;
                </button>
              </div>

              <p
                className="mt-4"
                style={{
                  fontFamily: "var(--font-josefin-sans)",
                  fontSize: 12,
                  color: "#6b3a2a",
                  opacity: 0.6,
                }}
              >
                No spam, just groovy content. Unsubscribe anytime.
              </p>
            </div>
          </div>
        </div>

        {/* Wave out */}
        <div className="absolute bottom-0 left-0 w-full">
          <WaveDivider fillColor="#6b3a2a" bgColor="transparent" />
        </div>
      </section>

      {/* ============================================================ */}
      {/*  CONTACT / FOOTER SECTION                                     */}
      {/* ============================================================ */}
      <footer
        id="contact"
        className="relative py-28 px-6"
        style={{ backgroundColor: "#6b3a2a" }}
      >
        {/* Dot pattern */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(244,228,193,0.05) 2px, transparent 2px)",
            backgroundSize: "36px 36px",
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h2
            className="mb-4 animate-fade-up"
            style={{
              fontFamily: "var(--font-bungee-shade)",
              fontSize: "clamp(32px, 6vw, 56px)",
              color: "#d4a03c",
            }}
          >
            Let&apos;s Hang
          </h2>
          <p
            className="mb-12 max-w-md mx-auto animate-fade-up"
            style={{
              fontFamily: "var(--font-josefin-sans)",
              fontSize: 18,
              color: "#f4e4c1",
              lineHeight: 1.7,
              animationDelay: "0.1s",
            }}
          >
            Got a far-out idea? Want to collaborate on something groovy?
            Drop me a line or find me on the socials.
          </p>

          {/* Social link pills */}
          <div className="flex flex-wrap justify-center gap-4 mb-16 animate-fade-up" style={{ animationDelay: "0.2s" }}>
            {[
              { name: "Twitter / X", color: "#c44d2a", border: "#c44d2a" },
              { name: "LinkedIn", color: "#5b7c3a", border: "#5b7c3a" },
              { name: "GitHub", color: "#d4a03c", border: "#d4a03c" },
              { name: "Newsletter", color: "#d45b7a", border: "#d45b7a" },
              { name: "Email", color: "#f4e4c1", border: "#f4e4c1" },
            ].map((social) => (
              <a
                key={social.name}
                href="#"
                className="inline-block px-7 py-3 font-bold transition-transform hover:scale-110"
                style={{
                  borderRadius: 50,
                  border: `3px solid ${social.border}`,
                  backgroundColor: "transparent",
                  color: social.color,
                  fontFamily: "var(--font-josefin-sans)",
                  fontSize: 14,
                  textDecoration: "none",
                }}
              >
                {social.name}
              </a>
            ))}
          </div>

          {/* Vinyl record decoration */}
          <div className="flex justify-center mb-12">
            <RecordDisc
              size={160}
              label="Side A"
              value="AI"
              className="animate-rotate-slow"
              style={{ animationDuration: "18s" }}
            />
          </div>

          {/* Flower row */}
          <div className="flex justify-center gap-5 mb-10">
            <Flower size={28} petalColor="#d45b7a" centerColor="#d4a03c" className="animate-sway" />
            <PeaceSign size={32} color="#5b7c3a" className="animate-float" style={{ opacity: 0.5 }} />
            <Flower
              size={22}
              petalColor="#c44d2a"
              centerColor="#f4e4c1"
              className="animate-sway"
              style={{ animationDelay: "0.5s" }}
            />
            <PeaceSign
              size={28}
              color="#d4a03c"
              className="animate-float"
              style={{ opacity: 0.4, animationDelay: "1s" }}
            />
            <Flower
              size={26}
              petalColor="#5b7c3a"
              centerColor="#d4a03c"
              className="animate-sway"
              style={{ animationDelay: "1s" }}
            />
          </div>

          {/* Wavy divider above footer text */}
          <WaveDivider
            fillColor="rgba(244,228,193,0.08)"
            bgColor="transparent"
            className="mb-10"
          />

          {/* Footer text */}
          <div className="animate-fade-up" style={{ animationDelay: "0.3s" }}>
            <p
              className="mb-2"
              style={{
                fontFamily: "var(--font-bungee-shade)",
                fontSize: 20,
                color: "#d4a03c",
              }}
            >
              Peace, Love &amp; AI
            </p>
            <p
              style={{
                fontFamily: "var(--font-josefin-sans)",
                fontSize: 14,
                color: "#f4e4c1",
                opacity: 0.6,
              }}
            >
              &copy; {new Date().getFullYear()} Methkal. All rights reserved.
              Keep on groovin&apos;.
            </p>
          </div>

          {/* Bottom decorative flowers */}
          <div className="flex justify-center gap-4 mt-8">
            <Flower
              size={18}
              petalColor="#d45b7a"
              centerColor="#d4a03c"
              className="animate-sway"
            />
            <Flower
              size={14}
              petalColor="#c44d2a"
              centerColor="#f4e4c1"
              className="animate-sway"
              style={{ animationDelay: "0.3s" }}
            />
            <Flower
              size={20}
              petalColor="#5b7c3a"
              centerColor="#d4a03c"
              className="animate-sway"
              style={{ animationDelay: "0.6s" }}
            />
            <Flower
              size={16}
              petalColor="#d4a03c"
              centerColor="#6b3a2a"
              className="animate-sway"
              style={{ animationDelay: "0.9s" }}
            />
            <Flower
              size={18}
              petalColor="#d45b7a"
              centerColor="#f4e4c1"
              className="animate-sway"
              style={{ animationDelay: "1.2s" }}
            />
          </div>
        </div>
      </footer>
    </div>
  );
}
