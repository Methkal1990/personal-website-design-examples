import Link from "next/link";

/* ─── palette ──────────────────────────────────────────────────────── */
const c = {
  bg: "#faf8f5",
  text: "#2c2c2c",
  wood: "#c4a882",
  sage: "#8fa89e",
  linen: "#d4c5b2",
  beige: "#e8ddd0",
  warmWhite: "#f5f0ea",
} as const;

/* ─── reusable inline style fragments ─────────────────────────────── */
const heading: React.CSSProperties = {
  fontFamily: "var(--font-cormorant), Georgia, serif",
};
const body: React.CSSProperties = {
  fontFamily: "var(--font-karla), sans-serif",
};

/* ─── tiny SVG decorations ────────────────────────────────────────── */
function CandleSvg({ style }: { style?: React.CSSProperties }) {
  return (
    <svg
      width="32"
      height="56"
      viewBox="0 0 32 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={style}
      aria-hidden
    >
      {/* flame */}
      <ellipse cx="16" cy="10" rx="5" ry="8" fill={c.wood} opacity={0.7} />
      <ellipse cx="16" cy="11" rx="2.5" ry="5" fill="#f5e6c8" opacity={0.9} />
      {/* wick */}
      <rect x="15" y="16" width="2" height="4" rx="1" fill={c.text} opacity={0.3} />
      {/* body */}
      <rect x="10" y="20" width="12" height="32" rx="3" fill={c.linen} />
      <rect x="10" y="20" width="12" height="32" rx="3" stroke={c.wood} strokeWidth="1" fill="none" />
    </svg>
  );
}

function LeafSvg({ style }: { style?: React.CSSProperties }) {
  return (
    <svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={style}
      aria-hidden
    >
      <path
        d="M24 4C24 4 8 16 8 30C8 38 15 44 24 44C33 44 40 38 40 30C40 16 24 4 24 4Z"
        fill={c.sage}
        opacity={0.18}
      />
      <path
        d="M24 4C24 4 8 16 8 30C8 38 15 44 24 44C33 44 40 38 40 30C40 16 24 4 24 4Z"
        stroke={c.sage}
        strokeWidth="1.5"
        fill="none"
        opacity={0.5}
      />
      {/* vein */}
      <path d="M24 12V40" stroke={c.sage} strokeWidth="1" opacity={0.35} />
      <path d="M24 20L18 26" stroke={c.sage} strokeWidth="0.8" opacity={0.25} />
      <path d="M24 20L30 26" stroke={c.sage} strokeWidth="0.8" opacity={0.25} />
      <path d="M24 28L16 34" stroke={c.sage} strokeWidth="0.8" opacity={0.25} />
      <path d="M24 28L32 34" stroke={c.sage} strokeWidth="0.8" opacity={0.25} />
    </svg>
  );
}

function PineBranchSvg({ style }: { style?: React.CSSProperties }) {
  return (
    <svg
      width="120"
      height="40"
      viewBox="0 0 120 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={style}
      aria-hidden
    >
      {/* main branch */}
      <path d="M10 20H110" stroke={c.wood} strokeWidth="1.5" opacity={0.4} />
      {/* needles left side */}
      {[20, 30, 40, 50, 60, 70, 80, 90, 100].map((x) => (
        <g key={x}>
          <line x1={x} y1={20} x2={x - 6} y2={10} stroke={c.sage} strokeWidth="1" opacity={0.35} />
          <line x1={x} y1={20} x2={x - 6} y2={30} stroke={c.sage} strokeWidth="1" opacity={0.35} />
        </g>
      ))}
    </svg>
  );
}

function WoodGrainLine({ style }: { style?: React.CSSProperties }) {
  return (
    <div
      style={{
        width: "100%",
        height: "2px",
        background: `repeating-linear-gradient(
          90deg,
          ${c.wood}40 0px,
          ${c.wood}20 4px,
          transparent 4px,
          transparent 8px,
          ${c.wood}30 8px,
          ${c.wood}15 14px,
          transparent 14px,
          transparent 20px
        )`,
        ...style,
      }}
      aria-hidden
    />
  );
}

/* ─── section wrapper ─────────────────────────────────────────────── */
function Section({
  children,
  id,
  bg,
  style,
}: {
  children: React.ReactNode;
  id?: string;
  bg?: string;
  style?: React.CSSProperties;
}) {
  return (
    <section
      id={id}
      style={{
        backgroundColor: bg || "transparent",
        padding: "100px 24px",
        ...style,
      }}
    >
      <div style={{ maxWidth: 960, margin: "0 auto" }}>{children}</div>
    </section>
  );
}

/* ─── stat block ──────────────────────────────────────────────────── */
function Stat({
  value,
  label,
  style,
}: {
  value: string;
  label: string;
  style?: React.CSSProperties;
}) {
  return (
    <div style={{ textAlign: "center", ...style }}>
      <div
        style={{
          ...heading,
          fontSize: "2.5rem",
          color: c.text,
          lineHeight: 1.1,
        }}
      >
        {value}
      </div>
      <div
        style={{
          width: 32,
          height: 1,
          background: c.wood,
          margin: "12px auto",
          opacity: 0.5,
        }}
      />
      <div
        style={{
          ...body,
          fontSize: "0.85rem",
          color: c.text,
          opacity: 0.6,
          letterSpacing: "0.04em",
        }}
      >
        {label}
      </div>
    </div>
  );
}

/* ─── project card ────────────────────────────────────────────────── */
function ProjectCard({
  title,
  description,
  tags,
  style,
}: {
  title: string;
  description: string;
  tags: string[];
  style?: React.CSSProperties;
}) {
  return (
    <div
      className="transition-all duration-500 hover:-translate-y-1"
      style={{
        background: c.beige,
        border: `1px solid ${c.linen}`,
        borderRadius: 16,
        padding: 0,
        overflow: "hidden",
        boxShadow: "0 2px 20px rgba(0,0,0,0.04)",
        ...style,
      }}
    >
      {/* image placeholder */}
      <div
        style={{
          height: 180,
          background: `linear-gradient(135deg, ${c.warmWhite}, ${c.linen})`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <svg
          width="40"
          height="40"
          viewBox="0 0 40 40"
          fill="none"
          aria-hidden
        >
          <rect
            x="4"
            y="4"
            width="32"
            height="32"
            rx="8"
            stroke={c.wood}
            strokeWidth="1.5"
            opacity={0.35}
          />
          <circle cx="15" cy="16" r="3" fill={c.sage} opacity={0.3} />
          <path
            d="M4 28L14 20L22 26L28 22L36 28"
            stroke={c.wood}
            strokeWidth="1"
            opacity={0.25}
          />
        </svg>
      </div>

      <div style={{ padding: "28px 28px 32px" }}>
        <h3
          style={{
            ...heading,
            fontSize: "1.35rem",
            color: c.text,
            marginBottom: 10,
          }}
        >
          {title}
        </h3>
        <p
          style={{
            ...body,
            fontSize: "0.9rem",
            color: c.text,
            opacity: 0.7,
            lineHeight: 1.8,
            marginBottom: 16,
          }}
        >
          {description}
        </p>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {tags.map((tag) => (
            <span
              key={tag}
              style={{
                ...body,
                fontSize: "0.75rem",
                color: c.sage,
                letterSpacing: "0.03em",
                padding: "4px 0",
              }}
            >
              {tag}
              {tags.indexOf(tag) < tags.length - 1 ? (
                <span style={{ margin: "0 6px", opacity: 0.3 }}>/</span>
              ) : null}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── service row ─────────────────────────────────────────────────── */
function ServiceRow({
  title,
  description,
  style,
}: {
  title: string;
  description: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-start",
        gap: 20,
        padding: "36px 0",
        ...style,
      }}
    >
      {/* sage dot */}
      <div
        style={{
          width: 10,
          height: 10,
          borderRadius: "50%",
          background: c.sage,
          marginTop: 8,
          flexShrink: 0,
          opacity: 0.7,
        }}
      />
      <div>
        <h3
          style={{
            ...heading,
            fontSize: "1.3rem",
            color: c.text,
            marginBottom: 8,
          }}
        >
          {title}
        </h3>
        <p
          style={{
            ...body,
            fontSize: "0.92rem",
            color: c.text,
            opacity: 0.65,
            lineHeight: 1.9,
            maxWidth: 560,
          }}
        >
          {description}
        </p>
      </div>
    </div>
  );
}

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
/*  PAGE                                                               */
/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

const projects = [
  {
    title: "AI Content Studio",
    description:
      "An intelligent content creation platform that helps writers and marketers produce high-quality copy using fine-tuned language models and a calm, focused interface.",
    tags: ["Next.js", "OpenAI", "Tailwind"],
  },
  {
    title: "Nordic Analytics",
    description:
      "A clean, minimal analytics dashboard for small businesses. Real-time insights presented with Scandinavian clarity and warmth, no visual clutter.",
    tags: ["React", "Python", "D3"],
  },
  {
    title: "Whisper Transcriber",
    description:
      "Automated audio transcription and summarization tool built on OpenAI Whisper. Designed for podcasters, researchers, and teams who value simplicity.",
    tags: ["Whisper", "FastAPI", "TypeScript"],
  },
  {
    title: "Fireside Newsletter",
    description:
      "A weekly AI newsletter delivered with care. Curated insights on artificial intelligence, product building, and the human side of technology.",
    tags: ["Writing", "AI", "Community"],
  },
];

const services = [
  {
    title: "AI Strategy Consulting",
    description:
      "Helping businesses understand where AI fits into their workflow. From initial assessment to implementation roadmap, I bring clarity to the complexity of modern AI.",
  },
  {
    title: "Custom AI Development",
    description:
      "Building bespoke AI-powered tools and applications tailored to your specific needs. Clean code, thoughtful architecture, and solutions that actually work.",
  },
  {
    title: "Newsletter & Content",
    description:
      "Writing that demystifies AI for a wide audience. Whether it is a newsletter, technical blog, or thought leadership piece, I make complex ideas feel approachable.",
  },
  {
    title: "Technical Advisory",
    description:
      "Advising startups and teams on AI product decisions, model selection, infrastructure, and best practices. A calm, experienced voice when you need it most.",
  },
];

export default function HyggePage() {
  return (
    <div style={{ backgroundColor: c.bg, color: c.text, minHeight: "100vh" }}>
      {/* ─── back link ──────────────────────────────────────────────── */}
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          padding: "20px 32px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          background: `${c.bg}e6`,
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
        }}
      >
        <Link
          href="/"
          className="transition-colors duration-400"
          style={{
            ...body,
            fontSize: "0.82rem",
            color: c.text,
            opacity: 0.5,
            textDecoration: "none",
            letterSpacing: "0.04em",
          }}
        >
          &larr; back
        </Link>

        <div style={{ display: "flex", gap: 28 }}>
          {["about", "work", "services", "contact"].map((s) => (
            <a
              key={s}
              href={`#${s}`}
              className="transition-colors duration-400 hover:opacity-100"
              style={{
                ...body,
                fontSize: "0.8rem",
                color: c.text,
                opacity: 0.45,
                textDecoration: "none",
                letterSpacing: "0.05em",
              }}
            >
              {s}
            </a>
          ))}
        </div>
      </nav>

      {/* ═══════════════════════════════════════════════════════════════ */}
      {/*  HERO                                                         */}
      {/* ═══════════════════════════════════════════════════════════════ */}
      <section
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "0 24px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* subtle wood-grain background texture */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `repeating-linear-gradient(
              0deg,
              transparent,
              transparent 60px,
              ${c.wood}08 60px,
              ${c.wood}08 61px
            )`,
            pointerEvents: "none",
          }}
          aria-hidden
        />

        <div
          className="animate-fade-up"
          style={{
            textAlign: "center",
            position: "relative",
            zIndex: 1,
          }}
        >
          {/* decorative leaf above name */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              marginBottom: 24,
              opacity: 0.5,
            }}
          >
            <LeafSvg style={{ width: 28, height: 28 }} />
          </div>

          <h1
            style={{
              ...heading,
              fontSize: "clamp(3.5rem, 8vw, 6.5rem)",
              fontWeight: 400,
              color: c.text,
              letterSpacing: "-0.02em",
              lineHeight: 1.05,
              marginBottom: 0,
            }}
          >
            methkal
          </h1>

          {/* wood-colored thin divider */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              margin: "28px 0",
            }}
          >
            <WoodGrainLine style={{ maxWidth: 160 }} />
          </div>

          <p
            className="animate-fade-up"
            style={{
              ...body,
              fontSize: "1.05rem",
              color: c.text,
              opacity: 0.55,
              letterSpacing: "0.08em",
              lineHeight: 1.8,
              animationDelay: "0.2s",
            }}
          >
            software engineer &amp; ai consultant
          </p>

          <div
            className="animate-fade-up"
            style={{ marginTop: 48, animationDelay: "0.5s" }}
          >
            <a
              href="#about"
              className="transition-all duration-500 hover:shadow-lg"
              style={{
                ...body,
                display: "inline-block",
                padding: "14px 40px",
                background: c.sage,
                color: c.bg,
                borderRadius: 40,
                fontSize: "0.88rem",
                letterSpacing: "0.06em",
                textDecoration: "none",
                boxShadow: "0 2px 20px rgba(0,0,0,0.04)",
              }}
            >
              learn more
            </a>
          </div>
        </div>

        {/* bottom scroll indicator */}
        <div
          className="animate-fade-up"
          style={{
            position: "absolute",
            bottom: 48,
            left: "50%",
            transform: "translateX(-50%)",
            animationDelay: "0.8s",
          }}
        >
          <div
            style={{
              width: 1,
              height: 48,
              background: `linear-gradient(to bottom, ${c.wood}50, transparent)`,
            }}
          />
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════ */}
      {/*  ABOUT                                                        */}
      {/* ═══════════════════════════════════════════════════════════════ */}
      <Section id="about">
        <div
          className="animate-fade-up"
          style={{
            display: "grid",
            gridTemplateColumns: "280px 1fr",
            gap: 64,
            alignItems: "start",
          }}
        >
          {/* profile placeholder */}
          <div style={{ position: "relative" }}>
            <div
              style={{
                width: "100%",
                aspectRatio: "3 / 4",
                borderRadius: 20,
                background: `linear-gradient(160deg, ${c.warmWhite}, ${c.linen})`,
                border: `2px solid ${c.wood}40`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                position: "relative",
                overflow: "hidden",
              }}
            >
              {/* decorative inner lines */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: `repeating-linear-gradient(
                    45deg,
                    transparent,
                    transparent 20px,
                    ${c.wood}06 20px,
                    ${c.wood}06 21px
                  )`,
                }}
                aria-hidden
              />
              <svg
                width="48"
                height="48"
                viewBox="0 0 48 48"
                fill="none"
                aria-hidden
              >
                <circle
                  cx="24"
                  cy="18"
                  r="8"
                  stroke={c.wood}
                  strokeWidth="1.5"
                  opacity={0.35}
                />
                <path
                  d="M8 42C8 33.2 15.2 26 24 26C32.8 26 40 33.2 40 42"
                  stroke={c.wood}
                  strokeWidth="1.5"
                  opacity={0.35}
                />
              </svg>
            </div>

            {/* candle decoration */}
            <div
              style={{
                position: "absolute",
                bottom: -20,
                right: -16,
                opacity: 0.6,
              }}
            >
              <CandleSvg />
            </div>
          </div>

          {/* bio text */}
          <div>
            <h2
              style={{
                ...heading,
                fontSize: "2.2rem",
                fontWeight: 400,
                color: c.text,
                marginBottom: 8,
              }}
            >
              about
            </h2>

            <WoodGrainLine style={{ maxWidth: 80, marginBottom: 32 }} />

            <p
              style={{
                ...body,
                fontSize: "1rem",
                color: c.text,
                opacity: 0.7,
                lineHeight: 2,
                marginBottom: 20,
              }}
            >
              I am a software engineer and AI consultant who believes technology
              should feel warm, intentional, and human. I spend my days building
              AI-powered products, helping businesses navigate the rapidly
              evolving landscape of artificial intelligence, and writing a
              newsletter that makes complex ideas feel like a conversation over
              coffee.
            </p>
            <p
              style={{
                ...body,
                fontSize: "1rem",
                color: c.text,
                opacity: 0.7,
                lineHeight: 2,
                marginBottom: 20,
              }}
            >
              My approach is rooted in Scandinavian design principles: simplicity,
              functionality, and a deep respect for the people who use what I
              build. Every project is an exercise in restraint, finding the
              clearest path between a problem and its solution without unnecessary
              noise.
            </p>
            <p
              style={{
                ...body,
                fontSize: "1rem",
                color: c.text,
                opacity: 0.7,
                lineHeight: 2,
                marginBottom: 48,
              }}
            >
              When I am not coding or consulting, you will find me exploring the
              latest research in AI, tinkering with side projects, and seeking
              out moments of hygge in the everyday.
            </p>

            {/* stats */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 32,
              }}
            >
              <Stat value="5+" label="Years Experience" />
              <Stat value="30+" label="Projects Delivered" />
              <Stat value="1k+" label="Newsletter Readers" />
            </div>
          </div>
        </div>
      </Section>

      {/* thin linen divider */}
      <div style={{ maxWidth: 960, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ height: 1, background: c.linen }} />
      </div>

      {/* ═══════════════════════════════════════════════════════════════ */}
      {/*  PROJECTS                                                     */}
      {/* ═══════════════════════════════════════════════════════════════ */}
      <Section id="work">
        <div
          className="animate-fade-up"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            marginBottom: 56,
          }}
        >
          <div>
            <h2
              style={{
                ...heading,
                fontSize: "2.2rem",
                fontWeight: 400,
                color: c.text,
                marginBottom: 8,
              }}
            >
              selected work
            </h2>
            <WoodGrainLine style={{ maxWidth: 100 }} />
          </div>
          <p
            style={{
              ...body,
              fontSize: "0.85rem",
              color: c.text,
              opacity: 0.45,
              maxWidth: 280,
              textAlign: "right",
              lineHeight: 1.7,
            }}
          >
            A few projects that reflect my commitment to thoughtful, purposeful
            technology.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: 28,
          }}
        >
          {projects.map((p, i) => (
            <div
              key={p.title}
              className="animate-fade-up"
              style={{ animationDelay: `${0.1 + i * 0.12}s` }}
            >
              <ProjectCard
                title={p.title}
                description={p.description}
                tags={p.tags}
              />
            </div>
          ))}
        </div>
      </Section>

      {/* thin linen divider */}
      <div style={{ maxWidth: 960, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ height: 1, background: c.linen }} />
      </div>

      {/* ═══════════════════════════════════════════════════════════════ */}
      {/*  SERVICES                                                     */}
      {/* ═══════════════════════════════════════════════════════════════ */}
      <Section id="services">
        <div className="animate-fade-up">
          <h2
            style={{
              ...heading,
              fontSize: "2.2rem",
              fontWeight: 400,
              color: c.text,
              marginBottom: 8,
            }}
          >
            services
          </h2>
          <WoodGrainLine style={{ maxWidth: 80, marginBottom: 16 }} />
        </div>

        <div>
          {services.map((s, i) => (
            <div key={s.title}>
              <div
                className="animate-fade-up"
                style={{ animationDelay: `${0.1 + i * 0.1}s` }}
              >
                <ServiceRow title={s.title} description={s.description} />
              </div>
              {i < services.length - 1 && (
                <div style={{ height: 1, background: c.linen }} />
              )}
            </div>
          ))}
        </div>
      </Section>

      {/* ═══════════════════════════════════════════════════════════════ */}
      {/*  NEWSLETTER                                                   */}
      {/* ═══════════════════════════════════════════════════════════════ */}
      <section
        style={{
          backgroundColor: c.beige,
          padding: "100px 24px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* subtle diagonal texture */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `repeating-linear-gradient(
              135deg,
              transparent,
              transparent 40px,
              ${c.wood}05 40px,
              ${c.wood}05 41px
            )`,
            pointerEvents: "none",
          }}
          aria-hidden
        />

        <div
          className="animate-fade-up"
          style={{
            maxWidth: 560,
            margin: "0 auto",
            textAlign: "center",
            position: "relative",
            zIndex: 1,
          }}
        >
          {/* leaf decoration */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              marginBottom: 24,
            }}
          >
            <LeafSvg style={{ width: 36, height: 36, opacity: 0.6 }} />
          </div>

          <h2
            style={{
              ...heading,
              fontSize: "2.2rem",
              fontWeight: 400,
              color: c.text,
              marginBottom: 12,
            }}
          >
            stay in touch
          </h2>

          <WoodGrainLine
            style={{ maxWidth: 80, margin: "0 auto 24px" }}
          />

          <p
            style={{
              ...body,
              fontSize: "0.95rem",
              color: c.text,
              opacity: 0.6,
              lineHeight: 1.9,
              marginBottom: 40,
            }}
          >
            A quiet newsletter on AI, building products, and the small joys of
            making things with care. Delivered when it feels right, never too
            often.
          </p>

          {/* email form (visual only, RSC) */}
          <div
            style={{
              display: "flex",
              gap: 12,
              maxWidth: 440,
              margin: "0 auto",
            }}
          >
            <div
              style={{
                flex: 1,
                position: "relative",
              }}
            >
              <div
                style={{
                  ...body,
                  width: "100%",
                  padding: "14px 20px",
                  borderRadius: 40,
                  border: `1.5px solid ${c.linen}`,
                  background: c.bg,
                  fontSize: "0.88rem",
                  color: c.text,
                  opacity: 0.45,
                  textAlign: "left",
                }}
              >
                your email address
              </div>
            </div>
            <div
              className="transition-all duration-500"
              style={{
                ...body,
                padding: "14px 28px",
                borderRadius: 40,
                background: c.sage,
                color: c.bg,
                fontSize: "0.85rem",
                letterSpacing: "0.04em",
                cursor: "pointer",
                boxShadow: "0 2px 20px rgba(0,0,0,0.04)",
                whiteSpace: "nowrap",
              }}
            >
              subscribe
            </div>
          </div>

          <p
            style={{
              ...body,
              fontSize: "0.75rem",
              color: c.text,
              opacity: 0.35,
              marginTop: 20,
              lineHeight: 1.7,
            }}
          >
            No spam, ever. Unsubscribe anytime. Your inbox is sacred.
          </p>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════ */}
      {/*  CONTACT / FOOTER                                             */}
      {/* ═══════════════════════════════════════════════════════════════ */}
      <Section id="contact" style={{ padding: "80px 24px 60px" }}>
        <div className="animate-fade-up" style={{ textAlign: "center" }}>
          <h2
            style={{
              ...heading,
              fontSize: "2rem",
              fontWeight: 400,
              color: c.text,
              marginBottom: 32,
            }}
          >
            let&apos;s connect
          </h2>

          {/* social links */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: 36,
              marginBottom: 56,
            }}
          >
            {[
              { label: "twitter", href: "#" },
              { label: "github", href: "#" },
              { label: "linkedin", href: "#" },
              { label: "email", href: "#" },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="transition-colors duration-400 hover:opacity-100"
                style={{
                  ...body,
                  fontSize: "0.88rem",
                  color: c.text,
                  opacity: 0.45,
                  textDecoration: "none",
                  letterSpacing: "0.04em",
                }}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* pine branch decoration */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              marginBottom: 40,
              opacity: 0.5,
            }}
          >
            <PineBranchSvg />
          </div>

          {/* wood grain divider */}
          <WoodGrainLine style={{ maxWidth: 200, margin: "0 auto 40px" }} />

          {/* tagline */}
          <p
            style={{
              ...body,
              fontSize: "0.82rem",
              color: c.text,
              opacity: 0.3,
              letterSpacing: "0.08em",
              marginBottom: 8,
              lineHeight: 1.8,
            }}
          >
            designed with care, built with intention
          </p>

          <p
            style={{
              ...body,
              fontSize: "0.75rem",
              color: c.text,
              opacity: 0.25,
              letterSpacing: "0.04em",
            }}
          >
            &copy; {new Date().getFullYear()} methkal. all rights reserved.
          </p>
        </div>
      </Section>

      {/* ─── global subtle styles via inline style tag ────────────── */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
            /* Smooth scrolling for anchor links */
            html {
              scroll-behavior: smooth;
            }

            /* Hover state for project cards warm shadow */
            .transition-all:hover {
              box-shadow: 0 8px 32px rgba(196, 168, 130, 0.12) !important;
            }

            /* Responsive adjustments */
            @media (max-width: 768px) {
              /* Stack about section vertically */
              #about > div > div:first-child {
                grid-template-columns: 1fr !important;
              }
              /* Stack project cards */
              #work > div > div:last-child {
                grid-template-columns: 1fr !important;
              }
              /* Stack newsletter form */
              section > div > div:last-of-type {
                flex-direction: column;
              }
            }

            /* Subtle hover color change for social links */
            #contact a:hover {
              color: ${c.sage} !important;
            }

            /* Nav link hover */
            nav a:hover {
              color: ${c.sage} !important;
            }

            /* Selection color matching the palette */
            ::selection {
              background: ${c.wood}30;
              color: ${c.text};
            }
          `,
        }}
      />
    </div>
  );
}
