import Link from "next/link";

/* ─────────────────────────────────────────────
   PALETTE
   #0d0d0d  deep black (main bg)
   #1a1a1a  card black
   #f5f5f5  bright white (primary text)
   #888888  mid gray (secondary)
   #c4a35a  dim gold/sepia (sparse accent)
   ───────────────────────────────────────────── */

/* ═══════════════════════════════════════════════
   HELPER COMPONENTS
   ═══════════════════════════════════════════════ */

/** Venetian-blind shadow overlay — diagonal stripes like light
 *  through half-closed blinds in a darkened office. */
function VenetianBlind({
  className = "",
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 ${className}`}
      style={{
        background:
          "repeating-linear-gradient(45deg, transparent 0px, transparent 12px, rgba(0,0,0,0.4) 12px, rgba(0,0,0,0.4) 24px)",
        ...style,
      }}
    />
  );
}

/** Spotlight — a radial cone of light illuminating the centre
 *  of whatever container it sits in. */
function Spotlight({
  className = "",
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 ${className}`}
      style={{
        background:
          "radial-gradient(ellipse at center, rgba(255,255,255,0.1) 0%, transparent 70%)",
        ...style,
      }}
    />
  );
}

/** High-contrast B&W placeholder with a film-noir vignette.
 *  Works as a suspect photo, evidence snapshot, etc. */
function Placeholder({
  width = 200,
  height = 260,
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
      className={`relative flex items-center justify-center overflow-hidden ${className}`}
      style={{
        width,
        height,
        background:
          "linear-gradient(135deg, #2a2a2a 0%, #111 50%, #1f1f1f 100%)",
        ...style,
      }}
    >
      {/* vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.85) 100%)",
        }}
      />
      {/* crosshair lines */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 opacity-10"
        style={{ background: "#f5f5f5" }}
      />
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-0 h-px w-full -translate-y-1/2 opacity-10"
        style={{ background: "#f5f5f5" }}
      />
      {label && (
        <span
          className="relative z-10 text-xs uppercase tracking-widest"
          style={{
            color: "#888888",
            fontFamily: "var(--font-special-elite), monospace",
          }}
        >
          {label}
        </span>
      )}
    </div>
  );
}

/** Typewriter-style heading — Special Elite, wide letter-spacing,
 *  uppercase. The voice of a detective's report. */
function TypewriterText({
  children,
  as: Tag = "h2",
  className = "",
  style,
}: {
  children: React.ReactNode;
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span";
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <Tag
      className={`uppercase tracking-[0.25em] ${className}`}
      style={{
        fontFamily: "var(--font-special-elite), monospace",
        color: "#f5f5f5",
        ...style,
      }}
    >
      {children}
    </Tag>
  );
}

/** Thin horizontal rule — the kind you'd see on carbon-copy paper. */
function NoirDivider({
  className = "",
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={`mx-auto ${className}`}
      style={{
        height: "1px",
        width: "80px",
        background: "linear-gradient(to right, transparent, #f5f5f5, transparent)",
        ...style,
      }}
    />
  );
}

/* ═══════════════════════════════════════════════
   DATA
   ═══════════════════════════════════════════════ */

const projects = [
  {
    name: "AI Newsletter Platform",
    description:
      "A weekly intelligence briefing on artificial intelligence — curated analysis, industry movements, the works.",
    status: "ACTIVE — ONGOING SURVEILLANCE",
    rotate: "-2deg",
  },
  {
    name: "AI Consultancy Bureau",
    description:
      "Helping enterprises navigate the murky waters of AI adoption. Strategy, implementation, results.",
    status: "ACTIVE — MULTIPLE LEADS",
    rotate: "1.5deg",
  },
  {
    name: "Autonomous Agent System",
    description:
      "Self-directed AI agents that operate in the shadows, handling tasks no human has time for.",
    status: "UNDER DEVELOPMENT",
    rotate: "-1deg",
  },
  {
    name: "AI-Powered Analytics",
    description:
      "Intelligence-gathering apparatus that turns raw data into actionable insight. Every number tells a story.",
    status: "CASE CLOSED — DELIVERED",
    rotate: "2.5deg",
  },
];

const services = [
  {
    name: "AI Strategy Consulting",
    description:
      "I assess your operation, identify where artificial intelligence fits, and build the roadmap. No guesswork.",
  },
  {
    name: "Custom AI Development",
    description:
      "Bespoke AI systems — built from the ground up, tailored to your business like a well-fitted trenchcoat.",
  },
  {
    name: "AI Integration & Automation",
    description:
      "Weaving AI into your existing workflows. Seamless. Invisible. Like it was always there.",
  },
  {
    name: "AI Workshops & Training",
    description:
      "I show your team the ropes. Hands-on sessions. By the end, they see the world differently.",
  },
  {
    name: "Newsletter & Content",
    description:
      "Regular dispatches from the frontier of AI — analysis, insights, and the occasional hard truth.",
  },
];

const caseFileStats = [
  { label: "ALIAS", value: "Methkal" },
  { label: "OCCUPATION", value: "Software Engineer & AI Consultant" },
  { label: "SPECIALIZATION", value: "Artificial Intelligence" },
  { label: "STATUS", value: "Active" },
  { label: "KNOWN ASSOCIATES", value: "Startups, Enterprises, Fellow Builders" },
  { label: "MODUS OPERANDI", value: "Build. Ship. Iterate." },
];

/* ═══════════════════════════════════════════════
   PAGE
   ═══════════════════════════════════════════════ */

export default function NoirPage() {
  return (
    <main
      className="relative min-h-screen overflow-x-hidden"
      style={{
        background: "#0d0d0d",
        color: "#f5f5f5",
        fontFamily: "var(--font-libre-baskerville), Georgia, serif",
      }}
    >
      {/* ── Page-wide film vignette ── */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-50"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 60%, rgba(0,0,0,0.8) 100%)",
        }}
      />

      {/* ── Film grain overlay ── */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-50 animate-grain opacity-[0.04]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E\")",
          backgroundRepeat: "repeat",
          backgroundSize: "128px 128px",
        }}
      />

      {/* ── Back link ── */}
      <div className="fixed left-6 top-6 z-50">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm transition-colors duration-300"
          style={{
            color: "#888888",
            fontFamily: "var(--font-special-elite), monospace",
          }}
        >
          <span style={{ fontSize: "1.1em" }}>&larr;</span> Back
        </Link>
      </div>

      {/* ═══════════════════════════════════════
          SECTION 1 — HERO
          ═══════════════════════════════════════ */}
      <section
        className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6"
        style={{ background: "#0d0d0d" }}
      >
        {/* Venetian blind shadow across the entire hero */}
        <VenetianBlind style={{ opacity: 0.5 }} />

        {/* Spotlight illuminating centre */}
        <Spotlight
          style={{
            background:
              "radial-gradient(ellipse at 50% 40%, rgba(255,255,255,0.08) 0%, transparent 60%)",
          }}
        />

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center text-center">
          {/* Tiny top label */}
          <p
            className="mb-6 animate-fade-in text-xs uppercase tracking-[0.5em]"
            style={{ color: "#888888", fontFamily: "var(--font-special-elite), monospace" }}
          >
            A Production Of
          </p>

          {/* Main name */}
          <h1
            className="animate-fade-up text-6xl leading-none sm:text-8xl md:text-9xl"
            style={{
              fontFamily: "var(--font-special-elite), monospace",
              color: "#f5f5f5",
              letterSpacing: "0.15em",
              textShadow: "0 0 60px rgba(255,255,255,0.06)",
            }}
          >
            METHKAL
          </h1>

          {/* Tagline */}
          <p
            className="mt-6 animate-fade-up text-base leading-relaxed sm:text-lg"
            style={{
              animationDelay: "0.2s",
              color: "#888888",
              fontFamily: "var(--font-libre-baskerville), Georgia, serif",
              fontStyle: "italic",
              maxWidth: "500px",
            }}
          >
            Software Engineer. AI Consultant.{" "}
            <span style={{ color: "#c4a35a" }}>The usual suspects.</span>
          </p>

          {/* Divider */}
          <div className="my-10">
            <NoirDivider />
          </div>

          {/* CTA — minimal text links */}
          <div
            className="flex animate-fade-up gap-10 text-sm uppercase tracking-widest"
            style={{
              animationDelay: "0.4s",
              fontFamily: "var(--font-special-elite), monospace",
            }}
          >
            <a
              href="#case-file"
              className="border-b border-transparent pb-1 transition-all duration-300"
              style={{ color: "#f5f5f5" }}
              onMouseOver={undefined}
            >
              The Case File
            </a>
            <a
              href="#evidence"
              className="border-b border-transparent pb-1 transition-all duration-300"
              style={{ color: "#f5f5f5" }}
            >
              Evidence
            </a>
            <a
              href="#contact"
              className="border-b border-transparent pb-1 transition-all duration-300"
              style={{ color: "#f5f5f5" }}
            >
              Contact
            </a>
          </div>
        </div>

        {/* Decorative flickering light */}
        <div
          aria-hidden="true"
          className="absolute bottom-10 left-1/2 h-px w-40 -translate-x-1/2 animate-flicker"
          style={{
            background:
              "linear-gradient(to right, transparent, rgba(245,245,245,0.3), transparent)",
          }}
        />

        {/* Scroll indicator */}
        <div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-fade-in"
          style={{ animationDelay: "1s" }}
        >
          <div
            className="h-8 w-px animate-flicker"
            style={{ background: "rgba(245,245,245,0.15)" }}
          />
        </div>
      </section>

      {/* ═══════════════════════════════════════
          SECTION 2 — ABOUT / THE CASE FILE
          ═══════════════════════════════════════ */}
      <section
        id="case-file"
        className="relative overflow-hidden px-6 py-28 sm:py-36"
        style={{ background: "#0d0d0d" }}
      >
        {/* Faint diagonal line decoration */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 top-0 h-full w-px rotate-12 opacity-5"
          style={{ background: "#f5f5f5" }}
        />

        <div className="mx-auto max-w-4xl">
          {/* Section heading */}
          <div className="mb-16 animate-fade-up text-center">
            <p
              className="mb-2 text-xs tracking-[0.5em]"
              style={{
                color: "#888888",
                fontFamily: "var(--font-special-elite), monospace",
              }}
            >
              CLASSIFIED DOCUMENT
            </p>
            <TypewriterText as="h2" className="text-3xl sm:text-4xl">
              CASE FILE #001
            </TypewriterText>
            <NoirDivider className="mt-6" />
          </div>

          <div className="grid gap-16 md:grid-cols-5">
            {/* Suspect photo — left column */}
            <div className="flex animate-fade-up flex-col items-center md:col-span-2">
              <div
                className="relative"
                style={{
                  clipPath:
                    "polygon(2% 0%, 98% 1%, 100% 3%, 99% 97%, 97% 100%, 3% 99%, 0% 96%, 1% 2%)",
                }}
              >
                <Placeholder
                  width={220}
                  height={290}
                  label="Subject Photo"
                  style={{
                    border: "1px solid rgba(245,245,245,0.08)",
                  }}
                />
              </div>
              <p
                className="mt-4 text-center text-xs uppercase tracking-[0.3em]"
                style={{
                  color: "#888888",
                  fontFamily: "var(--font-special-elite), monospace",
                }}
              >
                &mdash; Exhibit A &mdash;
              </p>

              {/* Stamp-like classification */}
              <div
                className="mt-6 border px-4 py-2 text-center"
                style={{
                  borderColor: "rgba(196,163,90,0.3)",
                  transform: "rotate(-3deg)",
                }}
              >
                <span
                  className="text-xs font-bold uppercase tracking-[0.3em]"
                  style={{
                    color: "#c4a35a",
                    fontFamily: "var(--font-special-elite), monospace",
                  }}
                >
                  CONFIDENTIAL
                </span>
              </div>
            </div>

            {/* Dossier text — right column */}
            <div className="animate-fade-up md:col-span-3" style={{ animationDelay: "0.15s" }}>
              {/* Noir narration */}
              <div
                className="mb-10 leading-relaxed"
                style={{
                  color: "#f5f5f5",
                  fontFamily: "var(--font-libre-baskerville), Georgia, serif",
                  fontSize: "1.05rem",
                  lineHeight: "1.9",
                }}
              >
                <p className="mb-5" style={{ fontStyle: "italic", color: "#888888" }}>
                  They say I build things with artificial intelligence. That&apos;s
                  one way to put it.
                </p>
                <p className="mb-5">
                  The truth is, I&apos;ve been walking these digital streets for a while
                  now — writing code when the rest of the city sleeps, wiring neural
                  networks together in the half-light of a monitor&apos;s glow. Software
                  engineering came first. Then AI showed up like a dame with a problem
                  and a proposition I couldn&apos;t refuse.
                </p>
                <p className="mb-5">
                  Now I consult. I build AI-powered products for businesses that need
                  an edge. I run a newsletter — think of it as a weekly dispatch from
                  the front lines of artificial intelligence. And when the night gets
                  long, I work on my own projects — autonomous agents, intelligent
                  systems, things that make you wonder where the machine ends and the
                  mind begins.
                </p>
                <p style={{ color: "#888888" }}>
                  That&apos;s the short version. The long version? Well, that&apos;s in the
                  case file.
                </p>
              </div>

              {/* Case file data */}
              <div
                className="border-t pt-6"
                style={{ borderColor: "rgba(245,245,245,0.06)" }}
              >
                <p
                  className="mb-4 text-xs uppercase tracking-[0.4em]"
                  style={{
                    color: "#888888",
                    fontFamily: "var(--font-special-elite), monospace",
                  }}
                >
                  Subject Details
                </p>
                <div className="space-y-3">
                  {caseFileStats.map((stat) => (
                    <div
                      key={stat.label}
                      className="flex flex-col gap-1 sm:flex-row sm:gap-4"
                    >
                      <span
                        className="min-w-[180px] text-xs uppercase tracking-widest"
                        style={{
                          color: "#888888",
                          fontFamily: "var(--font-special-elite), monospace",
                        }}
                      >
                        {stat.label}:
                      </span>
                      <span
                        className="text-sm"
                        style={{
                          color: "#f5f5f5",
                          fontFamily: "var(--font-libre-baskerville), Georgia, serif",
                        }}
                      >
                        {stat.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          SECTION 3 — PROJECTS / EVIDENCE BOARD
          ═══════════════════════════════════════ */}
      <section
        id="evidence"
        className="relative overflow-hidden px-6 py-28 sm:py-36"
        style={{ background: "#0d0d0d" }}
      >
        {/* Faint connecting lines behind the cards */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(245,245,245,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(245,245,245,0.02) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        <div className="mx-auto max-w-5xl">
          {/* Section heading */}
          <div className="mb-20 animate-fade-up text-center">
            <p
              className="mb-2 text-xs tracking-[0.5em]"
              style={{
                color: "#888888",
                fontFamily: "var(--font-special-elite), monospace",
              }}
            >
              INVESTIGATION IN PROGRESS
            </p>
            <TypewriterText as="h2" className="text-3xl sm:text-4xl">
              EVIDENCE BOARD
            </TypewriterText>
            <NoirDivider className="mt-6" />
          </div>

          {/* Evidence cards */}
          <div className="grid gap-10 sm:grid-cols-2">
            {projects.map((project, idx) => (
              <div
                key={project.name}
                className="animate-fade-up"
                style={{
                  animationDelay: `${idx * 0.12}s`,
                  transform: `rotate(${project.rotate})`,
                }}
              >
                <div
                  className="relative overflow-hidden p-8"
                  style={{
                    background: "#1a1a1a",
                    border: "1px solid rgba(245,245,245,0.05)",
                  }}
                >
                  {/* Pin */}
                  <div
                    aria-hidden="true"
                    className="absolute right-4 top-4 h-2 w-2 rounded-full"
                    style={{ background: "#888888" }}
                  />

                  {/* Thin diagonal line across card */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-10 top-0 h-full w-px rotate-[20deg] opacity-5"
                    style={{ background: "#f5f5f5" }}
                  />

                  {/* Evidence number */}
                  <p
                    className="mb-4 text-xs tracking-[0.4em]"
                    style={{
                      color: "#888888",
                      fontFamily: "var(--font-special-elite), monospace",
                    }}
                  >
                    EXHIBIT {String.fromCharCode(65 + idx)}
                  </p>

                  {/* Project name */}
                  <TypewriterText
                    as="h3"
                    className="mb-3 text-lg sm:text-xl"
                    style={{ letterSpacing: "0.15em" }}
                  >
                    {project.name}
                  </TypewriterText>

                  {/* Description */}
                  <p
                    className="mb-6 text-sm leading-relaxed"
                    style={{
                      color: "#888888",
                      fontFamily: "var(--font-libre-baskerville), Georgia, serif",
                      fontStyle: "italic",
                    }}
                  >
                    {project.description}
                  </p>

                  {/* Status */}
                  <div
                    className="border-t pt-4"
                    style={{ borderColor: "rgba(245,245,245,0.06)" }}
                  >
                    <span
                      className="text-xs tracking-[0.3em]"
                      style={{
                        color: idx === 0 ? "#c4a35a" : "#888888",
                        fontFamily: "var(--font-special-elite), monospace",
                      }}
                    >
                      {project.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Connecting lines between cards (decorative) */}
          <div className="relative mt-8 flex justify-center">
            <div
              aria-hidden="true"
              className="h-px w-3/4 opacity-5"
              style={{ background: "#f5f5f5" }}
            />
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          SECTION 4 — SERVICES
          ═══════════════════════════════════════ */}
      <section
        className="relative overflow-hidden px-6 py-28 sm:py-36"
        style={{ background: "#0d0d0d" }}
      >
        {/* Venetian blind overlay */}
        <VenetianBlind style={{ opacity: 0.25 }} />

        <div className="relative z-10 mx-auto max-w-3xl">
          {/* Section heading */}
          <div className="mb-16 animate-fade-up text-center">
            <TypewriterText as="h2" className="text-2xl sm:text-3xl">
              WHAT I DO IN THE SHADOWS
            </TypewriterText>
            <NoirDivider className="mt-6" />
          </div>

          {/* Service items */}
          <div className="space-y-10">
            {services.map((service, idx) => (
              <div
                key={service.name}
                className="animate-fade-up flex items-start gap-5"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                {/* Gold dash bullet */}
                <span
                  className="mt-1 block h-px w-6 shrink-0"
                  style={{ background: "#c4a35a", marginTop: "12px" }}
                />

                <div>
                  {/* Service name */}
                  <TypewriterText
                    as="h3"
                    className="mb-2 text-base sm:text-lg"
                    style={{ letterSpacing: "0.15em" }}
                  >
                    {service.name}
                  </TypewriterText>

                  {/* Service description */}
                  <p
                    className="text-sm leading-relaxed"
                    style={{
                      color: "#888888",
                      fontFamily: "var(--font-libre-baskerville), Georgia, serif",
                      fontStyle: "italic",
                      maxWidth: "520px",
                    }}
                  >
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          SECTION 5 — NEWSLETTER / THE DAILY BRIEF
          ═══════════════════════════════════════ */}
      <section
        className="relative overflow-hidden px-6 py-28 sm:py-36"
        style={{
          background:
            "linear-gradient(180deg, #0d0d0d 0%, #111111 50%, #0d0d0d 100%)",
        }}
      >
        {/* Subtle spotlight */}
        <Spotlight
          style={{
            background:
              "radial-gradient(ellipse at 50% 30%, rgba(255,255,255,0.04) 0%, transparent 60%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-2xl text-center">
          {/* Heading */}
          <div className="mb-10 animate-fade-up">
            <p
              className="mb-2 text-xs tracking-[0.5em]"
              style={{
                color: "#888888",
                fontFamily: "var(--font-special-elite), monospace",
              }}
            >
              INTELLIGENCE DISPATCH
            </p>
            <TypewriterText as="h2" className="text-3xl sm:text-4xl">
              THE DAILY BRIEF
            </TypewriterText>
          </div>

          {/* Tagline */}
          <p
            className="mx-auto mb-10 animate-fade-up max-w-md text-sm leading-relaxed"
            style={{
              animationDelay: "0.1s",
              color: "#888888",
              fontFamily: "var(--font-libre-baskerville), Georgia, serif",
              fontStyle: "italic",
            }}
          >
            Join the network. Stay informed. Every week, a dispatch from the front
            lines of artificial intelligence lands in your inbox — curated, concise,
            and confidential.
          </p>

          {/* Email input styled as typewriter paper strip */}
          <div
            className="mx-auto animate-fade-up max-w-md"
            style={{ animationDelay: "0.2s" }}
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:gap-0">
              {/* Input */}
              <div className="relative flex-1">
                <input
                  type="email"
                  placeholder="your.alias@email.com"
                  className="w-full px-4 py-3 text-sm focus:outline-none"
                  style={{
                    background: "#f5f5f5",
                    color: "#0d0d0d",
                    fontFamily: "var(--font-special-elite), monospace",
                    border: "none",
                    borderBottom: "2px solid #0d0d0d",
                    letterSpacing: "0.05em",
                  }}
                />
              </div>

              {/* Submit */}
              <button
                className="px-6 py-3 text-xs uppercase tracking-[0.3em] transition-all duration-300"
                style={{
                  background: "#0d0d0d",
                  color: "#f5f5f5",
                  fontFamily: "var(--font-special-elite), monospace",
                  border: "1px solid rgba(245,245,245,0.15)",
                }}
              >
                Subscribe
              </button>
            </div>

            <p
              className="mt-4 text-xs"
              style={{
                color: "#888888",
                fontFamily: "var(--font-special-elite), monospace",
              }}
            >
              No spam. No surveillance. Just signal.
            </p>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          SECTION 6 — CONTACT / FOOTER
          ═══════════════════════════════════════ */}
      <section
        id="contact"
        className="relative overflow-hidden px-6 py-28 sm:py-36"
        style={{ background: "#0d0d0d" }}
      >
        {/* Spotlight */}
        <Spotlight
          style={{
            background:
              "radial-gradient(ellipse at 50% 50%, rgba(255,255,255,0.06) 0%, transparent 55%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-2xl text-center">
          {/* Heading */}
          <div className="mb-12 animate-fade-up">
            <TypewriterText as="h2" className="text-2xl sm:text-3xl">
              REACH ME IN THE DARK
            </TypewriterText>
            <NoirDivider className="mt-6" />
          </div>

          {/* Social links */}
          <div
            className="mb-16 animate-fade-up flex flex-wrap justify-center gap-10"
            style={{ animationDelay: "0.1s" }}
          >
            {[
              { label: "Email", href: "mailto:hello@methkal.dev" },
              { label: "Twitter / X", href: "#" },
              { label: "LinkedIn", href: "#" },
              { label: "GitHub", href: "#" },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="group relative text-sm uppercase tracking-[0.2em] transition-colors duration-300"
                style={{
                  color: "#f5f5f5",
                  fontFamily: "var(--font-special-elite), monospace",
                }}
              >
                {link.label}
                {/* Underline that appears on hover (CSS-only via border) */}
                <span
                  className="absolute -bottom-1 left-0 h-px w-0 transition-all duration-300 group-hover:w-full"
                  style={{ background: "#c4a35a" }}
                />
              </a>
            ))}
          </div>

          {/* Closing message */}
          <p
            className="animate-fade-up text-sm leading-relaxed"
            style={{
              animationDelay: "0.2s",
              color: "#888888",
              fontFamily: "var(--font-libre-baskerville), Georgia, serif",
              fontStyle: "italic",
            }}
          >
            The city never sleeps, and neither does the inbox. Drop a line.
            I&apos;ll find it.
          </p>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          FOOTER
          ═══════════════════════════════════════ */}
      <footer
        className="relative overflow-hidden px-6 pb-12 pt-16"
        style={{ background: "#0d0d0d" }}
      >
        {/* Cigarette smoke SVG wavy line */}
        <div className="mx-auto mb-10 max-w-xs">
          <svg
            viewBox="0 0 300 30"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full opacity-10"
          >
            <path
              d="M0 15 Q25 5, 50 15 T100 15 T150 15 T200 15 T250 15 T300 15"
              stroke="#f5f5f5"
              strokeWidth="0.8"
              fill="none"
            />
            <path
              d="M0 18 Q30 8, 60 18 T120 18 T180 18 T240 18 T300 18"
              stroke="#f5f5f5"
              strokeWidth="0.4"
              fill="none"
              opacity="0.5"
            />
          </svg>
        </div>

        <div className="text-center">
          {/* Copyright */}
          <p
            className="mb-4 text-xs tracking-[0.3em]"
            style={{
              color: "#888888",
              fontFamily: "var(--font-special-elite), monospace",
            }}
          >
            &copy; {new Date().getFullYear()} METHKAL. ALL RIGHTS RESERVED.
          </p>

          {/* The End */}
          <p
            className="text-lg"
            style={{
              color: "rgba(245,245,245,0.15)",
              fontFamily: "var(--font-special-elite), monospace",
              letterSpacing: "0.4em",
            }}
          >
            FIN.
          </p>

          {/* Decorative small flickering dot */}
          <div className="mt-8 flex justify-center">
            <div
              aria-hidden="true"
              className="h-1 w-1 rounded-full animate-flicker"
              style={{ background: "#c4a35a" }}
            />
          </div>
        </div>
      </footer>
    </main>
  );
}
