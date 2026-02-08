import Link from "next/link";

/* ------------------------------------------------------------------ */
/*  Bauhaus / De Stijl / Mondrian — Personal Website for Methkal      */
/* ------------------------------------------------------------------ */

// ── Palette Constants ──────────────────────────────────────────────
const BLACK = "#000000";
const WHITE = "#ffffff";
const RED = "#dd0100";
const BLUE = "#0047ab";
const YELLOW = "#fac901";

// ── Reusable Types ─────────────────────────────────────────────────
type MondrianCellProps = {
  bg?: string;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
};

type KandinskyCircleProps = {
  size: number;
  color: string;
  className?: string;
  style?: React.CSSProperties;
};

type SectionHeadingProps = {
  children: React.ReactNode;
  color?: string;
  className?: string;
  style?: React.CSSProperties;
};

type ServiceRowProps = {
  title: string;
  description: string;
  accent: string;
  icon: React.ReactNode;
  style?: React.CSSProperties;
};

type ProjectCardProps = {
  title: string;
  description: string;
  tags: string[];
  accent: string;
  style?: React.CSSProperties;
  className?: string;
};

type ContactCellProps = {
  label: string;
  handle: string;
  bg: string;
  style?: React.CSSProperties;
};

// ── Helper Components ──────────────────────────────────────────────

/** A single Mondrian-style cell: thick black border, solid color fill */
function MondrianCell({ bg = WHITE, className = "", style, children }: MondrianCellProps) {
  return (
    <div
      className={`relative ${className}`}
      style={{
        backgroundColor: bg,
        border: `5px solid ${BLACK}`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/** Kandinsky-inspired decorative circle */
function KandinskyCircle({ size, color, className = "", style }: KandinskyCircleProps) {
  return (
    <div
      className={`absolute ${className}`}
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        backgroundColor: color,
        border: `3px solid ${BLACK}`,
        ...style,
      }}
      aria-hidden="true"
    />
  );
}

/** Section heading in Archivo Black, uppercase, with a thick underline accent */
function SectionHeading({ children, color = BLACK, className = "", style }: SectionHeadingProps) {
  return (
    <div className={`mb-12 ${className}`} style={style}>
      <h2
        className="text-4xl md:text-5xl lg:text-6xl uppercase tracking-tight leading-none"
        style={{ fontFamily: "var(--font-archivo-black)", color: BLACK }}
      >
        {children}
      </h2>
      <div
        className="mt-4"
        style={{ width: 120, height: 6, backgroundColor: color }}
        aria-hidden="true"
      />
    </div>
  );
}

/** A single project card in the Mondrian grid */
function ProjectCard({ title, description, tags, accent, style, className = "" }: ProjectCardProps) {
  return (
    <MondrianCell bg={WHITE} className={`p-6 md:p-8 flex flex-col justify-between ${className}`} style={style}>
      <div>
        <div
          className="mb-4"
          style={{ width: 40, height: 40, backgroundColor: accent, border: `3px solid ${BLACK}` }}
          aria-hidden="true"
        />
        <h3
          className="text-xl md:text-2xl uppercase tracking-tight mb-3"
          style={{ fontFamily: "var(--font-archivo-black)" }}
        >
          {title}
        </h3>
        <p
          className="text-base leading-relaxed mb-4"
          style={{ fontFamily: "var(--font-work-sans)", color: "#333" }}
        >
          {description}
        </p>
      </div>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="text-xs uppercase tracking-wider px-3 py-1"
            style={{
              fontFamily: "var(--font-work-sans)",
              border: `2px solid ${BLACK}`,
              fontWeight: 600,
            }}
          >
            {tag}
          </span>
        ))}
      </div>
    </MondrianCell>
  );
}

/** Service row with thick colored left border */
function ServiceRow({ title, description, accent, icon, style }: ServiceRowProps) {
  return (
    <div
      className="flex items-start gap-6 p-6 md:p-8"
      style={{
        borderLeft: `6px solid ${accent}`,
        borderBottom: `4px solid ${BLACK}`,
        ...style,
      }}
    >
      <div
        className="flex-shrink-0 flex items-center justify-center"
        style={{
          width: 64,
          height: 64,
          backgroundColor: accent,
          border: `3px solid ${BLACK}`,
        }}
      >
        {icon}
      </div>
      <div>
        <h3
          className="text-lg md:text-xl uppercase tracking-tight mb-2"
          style={{ fontFamily: "var(--font-archivo-black)" }}
        >
          {title}
        </h3>
        <p
          className="text-base leading-relaxed"
          style={{ fontFamily: "var(--font-work-sans)", color: "#333" }}
        >
          {description}
        </p>
      </div>
    </div>
  );
}

/** A contact / social cell */
function ContactCell({ label, handle, bg, style }: ContactCellProps) {
  return (
    <MondrianCell bg={bg} className="p-5 md:p-6 flex flex-col justify-center" style={style}>
      <span
        className="text-xs uppercase tracking-widest mb-1"
        style={{
          fontFamily: "var(--font-work-sans)",
          color: bg === YELLOW ? BLACK : bg === WHITE ? "#666" : WHITE,
          fontWeight: 600,
        }}
      >
        {label}
      </span>
      <span
        className="text-lg md:text-xl uppercase tracking-tight"
        style={{
          fontFamily: "var(--font-archivo-black)",
          color: bg === YELLOW ? BLACK : bg === WHITE ? BLACK : WHITE,
        }}
      >
        {handle}
      </span>
    </MondrianCell>
  );
}

// ── Geometric SVG Icons (inline, no external deps) ────────────────
function IconBrain() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
      <circle cx="16" cy="16" r="12" stroke={WHITE} strokeWidth="2.5" />
      <path d="M12 10 C12 10, 16 16, 20 10" stroke={WHITE} strokeWidth="2" />
      <path d="M10 18 L22 18" stroke={WHITE} strokeWidth="2" />
      <circle cx="16" cy="14" r="3" stroke={WHITE} strokeWidth="2" />
    </svg>
  );
}

function IconCode() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
      <polyline points="10,10 4,16 10,22" stroke={WHITE} strokeWidth="2.5" strokeLinejoin="bevel" />
      <polyline points="22,10 28,16 22,22" stroke={WHITE} strokeWidth="2.5" strokeLinejoin="bevel" />
      <line x1="18" y1="8" x2="14" y2="24" stroke={WHITE} strokeWidth="2" />
    </svg>
  );
}

function IconMail() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
      <rect x="4" y="8" width="24" height="16" stroke={BLACK} strokeWidth="2.5" />
      <polyline points="4,8 16,18 28,8" stroke={BLACK} strokeWidth="2.5" strokeLinejoin="bevel" />
    </svg>
  );
}

function IconChart() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
      <rect x="5" y="18" width="5" height="10" stroke={WHITE} strokeWidth="2" />
      <rect x="13" y="12" width="5" height="16" stroke={WHITE} strokeWidth="2" />
      <rect x="21" y="6" width="5" height="22" stroke={WHITE} strokeWidth="2" />
    </svg>
  );
}

function IconLightbulb() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
      <circle cx="16" cy="13" r="8" stroke={WHITE} strokeWidth="2.5" />
      <line x1="13" y1="24" x2="19" y2="24" stroke={WHITE} strokeWidth="2" />
      <line x1="13" y1="27" x2="19" y2="27" stroke={WHITE} strokeWidth="2" />
      <line x1="16" y1="5" x2="16" y2="3" stroke={WHITE} strokeWidth="2" />
    </svg>
  );
}

// ═══════════════════════════════════════════════════════════════════
//  PAGE COMPONENT
// ═══════════════════════════════════════════════════════════════════

export default function BauhausPage() {
  return (
    <main
      className="min-h-screen"
      style={{ backgroundColor: WHITE, color: BLACK, fontFamily: "var(--font-work-sans)" }}
    >
      {/* ── Back Link ─────────────────────────────────────────────── */}
      <nav
        className="fixed top-0 left-0 z-50 p-4"
        style={{ backgroundColor: WHITE, borderRight: `4px solid ${BLACK}`, borderBottom: `4px solid ${BLACK}` }}
      >
        <Link
          href="/"
          className="text-sm uppercase tracking-widest hover:underline"
          style={{ fontFamily: "var(--font-archivo-black)", color: BLACK, textDecoration: "none" }}
        >
          &larr; Back
        </Link>
      </nav>

      {/* ══════════════════════════════════════════════════════════ */}
      {/*  SECTION 1 — HERO (Mondrian Composition)                 */}
      {/* ══════════════════════════════════════════════════════════ */}
      <section
        className="relative min-h-screen w-full animate-fade-up"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 2fr 1fr",
          gridTemplateRows: "1fr 2fr 1fr 1fr",
          gap: 0,
          border: `6px solid ${BLACK}`,
        }}
      >
        {/* Row 1 */}
        <MondrianCell bg={RED} style={{ gridColumn: "1 / 2", gridRow: "1 / 2" }} />
        <MondrianCell bg={WHITE} style={{ gridColumn: "2 / 4", gridRow: "1 / 2" }} className="flex items-center justify-center">
          <span
            className="text-sm md:text-base uppercase tracking-[0.3em]"
            style={{ fontFamily: "var(--font-work-sans)", fontWeight: 600 }}
          >
            Software Engineer &amp; AI Consultant
          </span>
        </MondrianCell>
        <MondrianCell bg={YELLOW} style={{ gridColumn: "4 / 5", gridRow: "1 / 2" }} />

        {/* Row 2 — Main name cell */}
        <MondrianCell bg={BLUE} style={{ gridColumn: "1 / 2", gridRow: "2 / 3" }} className="relative overflow-hidden">
          <KandinskyCircle size={60} color={YELLOW} style={{ bottom: 20, right: -10 }} />
          <KandinskyCircle size={30} color={RED} style={{ top: 20, left: 15 }} />
        </MondrianCell>
        <MondrianCell
          bg={WHITE}
          style={{ gridColumn: "2 / 5", gridRow: "2 / 3" }}
          className="flex flex-col items-center justify-center px-8"
        >
          <h1
            className="text-6xl sm:text-8xl md:text-9xl lg:text-[10rem] uppercase tracking-tighter leading-none text-center"
            style={{ fontFamily: "var(--font-archivo-black)", color: BLACK }}
          >
            Methkal
          </h1>
          <p
            className="mt-4 text-lg md:text-xl uppercase tracking-[0.25em] text-center"
            style={{ fontFamily: "var(--font-work-sans)", color: "#444" }}
          >
            Building the future with AI
          </p>
        </MondrianCell>

        {/* Row 3 — CTA row */}
        <MondrianCell bg={WHITE} style={{ gridColumn: "1 / 2", gridRow: "3 / 4" }} />
        <MondrianCell
          bg={RED}
          style={{ gridColumn: "2 / 3", gridRow: "3 / 4", cursor: "pointer" }}
          className="flex items-center justify-center hover:opacity-90 transition-opacity"
        >
          <a
            href="#projects"
            className="text-sm md:text-base uppercase tracking-widest text-center"
            style={{ fontFamily: "var(--font-archivo-black)", color: WHITE, textDecoration: "none" }}
          >
            View Work
          </a>
        </MondrianCell>
        <MondrianCell
          bg={YELLOW}
          style={{ gridColumn: "3 / 4", gridRow: "3 / 4", cursor: "pointer" }}
          className="flex items-center justify-center hover:opacity-90 transition-opacity"
        >
          <a
            href="#contact"
            className="text-sm md:text-base uppercase tracking-widest text-center"
            style={{ fontFamily: "var(--font-archivo-black)", color: BLACK, textDecoration: "none" }}
          >
            Get In Touch
          </a>
        </MondrianCell>
        <MondrianCell bg={BLUE} style={{ gridColumn: "4 / 5", gridRow: "3 / 4" }} className="relative overflow-hidden">
          <KandinskyCircle size={40} color={WHITE} style={{ top: "50%", left: "50%", transform: "translate(-50%, -50%)" }} />
        </MondrianCell>

        {/* Row 4 — Bottom strip */}
        <MondrianCell bg={YELLOW} style={{ gridColumn: "1 / 3", gridRow: "4 / 5" }} />
        <MondrianCell bg={WHITE} style={{ gridColumn: "3 / 4", gridRow: "4 / 5" }} className="relative overflow-hidden">
          <KandinskyCircle size={24} color={RED} style={{ top: 10, right: 10 }} />
          <KandinskyCircle size={16} color={BLUE} style={{ bottom: 8, left: 20 }} />
        </MondrianCell>
        <MondrianCell bg={RED} style={{ gridColumn: "4 / 5", gridRow: "4 / 5" }} />
      </section>

      {/* ══════════════════════════════════════════════════════════ */}
      {/*  SECTION 2 — ABOUT                                       */}
      {/* ══════════════════════════════════════════════════════════ */}
      <section className="animate-fade-up" style={{ borderBottom: `6px solid ${BLACK}` }}>
        <div className="px-6 md:px-12 lg:px-20 py-16 md:py-24">
          <SectionHeading color={RED}>About</SectionHeading>

          {/* Mondrian-style about grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gridTemplateRows: "auto auto auto",
              gap: 0,
              border: `5px solid ${BLACK}`,
            }}
          >
            {/* Profile image placeholder */}
            <MondrianCell
              bg={BLUE}
              style={{ gridColumn: "1 / 2", gridRow: "1 / 3", minHeight: 280 }}
              className="relative flex items-center justify-center overflow-hidden"
            >
              {/* Geometric face placeholder */}
              <div className="relative" style={{ width: 120, height: 140 }}>
                <div
                  style={{
                    width: 100,
                    height: 100,
                    backgroundColor: WHITE,
                    border: `3px solid ${BLACK}`,
                    position: "absolute",
                    top: 0,
                    left: 10,
                  }}
                />
                <div
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: "50%",
                    backgroundColor: BLACK,
                    position: "absolute",
                    top: 25,
                    left: 30,
                  }}
                />
                <div
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: "50%",
                    backgroundColor: BLACK,
                    position: "absolute",
                    top: 25,
                    left: 65,
                  }}
                />
                <div
                  style={{
                    width: 40,
                    height: 4,
                    backgroundColor: RED,
                    position: "absolute",
                    top: 70,
                    left: 38,
                  }}
                />
                <div
                  style={{
                    width: 60,
                    height: 50,
                    backgroundColor: YELLOW,
                    border: `3px solid ${BLACK}`,
                    position: "absolute",
                    bottom: 0,
                    left: 30,
                  }}
                />
              </div>
              <KandinskyCircle size={20} color={YELLOW} style={{ top: 15, right: 15 }} />
              <KandinskyCircle size={14} color={RED} style={{ bottom: 20, left: 12 }} />
            </MondrianCell>

            {/* Bio text — largest cell */}
            <MondrianCell
              bg={WHITE}
              style={{ gridColumn: "2 / 5", gridRow: "1 / 2" }}
              className="p-8 md:p-12 relative"
            >
              <p
                className="text-lg md:text-xl leading-relaxed mb-6"
                style={{ fontFamily: "var(--font-work-sans)" }}
              >
                I am a <strong>Software Engineer</strong> and <strong>AI Consultant</strong> passionate
                about artificial intelligence and its potential to transform industries. I build
                AI-powered products, help businesses leverage cutting-edge AI technology, and share
                insights through my newsletter.
              </p>
              <p
                className="text-base md:text-lg leading-relaxed"
                style={{ fontFamily: "var(--font-work-sans)", color: "#444" }}
              >
                From developing intelligent systems to providing strategic consultancy, I work at the
                intersection of engineering and innovation. My mission is to make AI accessible, practical,
                and impactful for organizations of every size.
              </p>
              <KandinskyCircle size={50} color={YELLOW} className="opacity-40" style={{ bottom: -15, right: -15 }} />
            </MondrianCell>

            {/* Stat cells */}
            <MondrianCell
              bg={RED}
              style={{ gridColumn: "2 / 3", gridRow: "2 / 3" }}
              className="p-5 flex flex-col items-center justify-center text-center"
            >
              <span
                className="text-3xl md:text-4xl"
                style={{ fontFamily: "var(--font-archivo-black)", color: WHITE }}
              >
                7+
              </span>
              <span
                className="text-xs uppercase tracking-widest mt-1"
                style={{ fontFamily: "var(--font-work-sans)", color: WHITE, fontWeight: 600 }}
              >
                Years Exp
              </span>
            </MondrianCell>

            <MondrianCell
              bg={YELLOW}
              style={{ gridColumn: "3 / 4", gridRow: "2 / 3" }}
              className="p-5 flex flex-col items-center justify-center text-center"
            >
              <span
                className="text-3xl md:text-4xl"
                style={{ fontFamily: "var(--font-archivo-black)", color: BLACK }}
              >
                30+
              </span>
              <span
                className="text-xs uppercase tracking-widest mt-1"
                style={{ fontFamily: "var(--font-work-sans)", color: BLACK, fontWeight: 600 }}
              >
                Projects
              </span>
            </MondrianCell>

            <MondrianCell
              bg={BLUE}
              style={{ gridColumn: "4 / 5", gridRow: "2 / 3" }}
              className="p-5 flex flex-col items-center justify-center text-center relative overflow-hidden"
            >
              <span
                className="text-3xl md:text-4xl"
                style={{ fontFamily: "var(--font-archivo-black)", color: WHITE }}
              >
                5K+
              </span>
              <span
                className="text-xs uppercase tracking-widest mt-1"
                style={{ fontFamily: "var(--font-work-sans)", color: WHITE, fontWeight: 600 }}
              >
                Subscribers
              </span>
              <KandinskyCircle size={18} color={YELLOW} style={{ top: 8, right: 8 }} />
            </MondrianCell>

            {/* Bottom row — decorative */}
            <MondrianCell bg={YELLOW} style={{ gridColumn: "1 / 2", gridRow: "3 / 4", minHeight: 60 }} />
            <MondrianCell bg={WHITE} style={{ gridColumn: "2 / 4", gridRow: "3 / 4" }} className="relative overflow-hidden">
              <KandinskyCircle size={28} color={RED} style={{ top: "50%", left: "30%", transform: "translateY(-50%)" }} />
              <KandinskyCircle size={18} color={BLUE} style={{ top: "50%", left: "60%", transform: "translateY(-50%)" }} />
              <KandinskyCircle size={12} color={YELLOW} style={{ top: "50%", left: "80%", transform: "translateY(-50%)" }} />
            </MondrianCell>
            <MondrianCell bg={BLACK} style={{ gridColumn: "4 / 5", gridRow: "3 / 4" }} />
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════ */}
      {/*  SECTION 3 — PROJECTS                                    */}
      {/* ══════════════════════════════════════════════════════════ */}
      <section id="projects" className="animate-fade-up" style={{ borderBottom: `6px solid ${BLACK}` }}>
        <div className="px-6 md:px-12 lg:px-20 py-16 md:py-24">
          <SectionHeading color={BLUE}>Projects</SectionHeading>

          {/* Asymmetric Mondrian project grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "2fr 1fr 1fr",
              gridTemplateRows: "auto auto",
              gap: 0,
              border: `5px solid ${BLACK}`,
            }}
          >
            {/* Featured project — large cell */}
            <ProjectCard
              title="AI Content Platform"
              description="An end-to-end AI-powered content creation and management platform. Leverages large language models for automated writing, editing, and optimization across multiple channels and formats."
              tags={["Next.js", "LLM", "Python", "RAG"]}
              accent={RED}
              style={{ gridColumn: "1 / 2", gridRow: "1 / 3", minHeight: 360 }}
            />

            {/* Smaller projects */}
            <ProjectCard
              title="Smart Analytics Dashboard"
              description="Real-time AI analytics dashboard with predictive insights and automated reporting for business intelligence."
              tags={["React", "ML", "D3.js"]}
              accent={BLUE}
              style={{ gridColumn: "2 / 4", gridRow: "1 / 2" }}
            />

            <ProjectCard
              title="AI Chatbot Framework"
              description="Open-source conversational AI framework with plug-and-play integrations for enterprise workflows."
              tags={["TypeScript", "NLP", "API"]}
              accent={YELLOW}
              style={{ gridColumn: "2 / 3", gridRow: "2 / 3" }}
            />

            <div
              style={{
                gridColumn: "3 / 4",
                gridRow: "2 / 3",
                display: "grid",
                gridTemplateRows: "1fr auto",
                gap: 0,
              }}
            >
              <ProjectCard
                title="Newsletter Engine"
                description="Automated newsletter platform powered by AI curation and personalization algorithms."
                tags={["AI", "Email", "SaaS"]}
                accent={RED}
              />
              {/* Decorative cell below */}
              <MondrianCell bg={BLUE} style={{ minHeight: 50 }} className="relative overflow-hidden">
                <KandinskyCircle size={30} color={WHITE} style={{ top: "50%", left: "50%", transform: "translate(-50%, -50%)" }} />
              </MondrianCell>
            </div>
          </div>

          {/* Decorative bar below projects */}
          <div className="flex" style={{ border: `5px solid ${BLACK}`, borderTop: "none" }}>
            <div style={{ flex: 3, height: 24, backgroundColor: YELLOW, borderRight: `5px solid ${BLACK}` }} />
            <div style={{ flex: 1, height: 24, backgroundColor: WHITE, borderRight: `5px solid ${BLACK}` }} />
            <div style={{ flex: 2, height: 24, backgroundColor: RED }} />
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════ */}
      {/*  SECTION 4 — SERVICES                                    */}
      {/* ══════════════════════════════════════════════════════════ */}
      <section className="animate-fade-up" style={{ borderBottom: `6px solid ${BLACK}` }}>
        <div className="px-6 md:px-12 lg:px-20 py-16 md:py-24">
          <SectionHeading color={YELLOW}>Services</SectionHeading>

          <div style={{ border: `5px solid ${BLACK}` }}>
            <ServiceRow
              title="AI Strategy Consulting"
              description="Helping businesses identify AI opportunities, develop implementation roadmaps, and build data-driven strategies that deliver measurable impact and competitive advantage."
              accent={RED}
              icon={<IconBrain />}
            />
            <ServiceRow
              title="Custom AI Development"
              description="Building bespoke AI solutions from concept to deployment — machine learning models, NLP systems, computer vision pipelines, and intelligent automation workflows."
              accent={BLUE}
              icon={<IconCode />}
            />
            <ServiceRow
              title="AI Product Advisory"
              description="Guiding product teams on integrating AI capabilities into existing products, from feasibility assessment through architecture design and production deployment."
              accent={YELLOW}
              icon={<IconChart />}
              style={{ borderLeft: `6px solid ${YELLOW}` }}
            />
            <ServiceRow
              title="Technical Workshops & Training"
              description="Hands-on workshops for engineering teams on AI/ML fundamentals, prompt engineering, LLM integration patterns, and building production-grade AI applications."
              accent={RED}
              icon={<IconLightbulb />}
            />
            <ServiceRow
              title="Newsletter & Content Strategy"
              description="Creating high-value AI-focused content strategies, newsletter frameworks, and thought leadership programs that establish authority and grow engaged audiences."
              accent={BLUE}
              icon={<IconMail />}
              style={{ borderBottom: "none" }}
            />
          </div>

          {/* Decorative Kandinsky composition below services */}
          <div className="relative mt-12 flex items-center justify-center" style={{ height: 80 }}>
            <div
              style={{
                width: "100%",
                height: 4,
                backgroundColor: BLACK,
                position: "absolute",
                top: "50%",
                transform: "translateY(-50%)",
              }}
            />
            <KandinskyCircle
              size={50}
              color={RED}
              className=""
              style={{ position: "relative", zIndex: 10, marginRight: 30 }}
            />
            <KandinskyCircle
              size={35}
              color={YELLOW}
              className=""
              style={{ position: "relative", zIndex: 10, marginRight: 30 }}
            />
            <KandinskyCircle
              size={25}
              color={BLUE}
              className=""
              style={{ position: "relative", zIndex: 10 }}
            />
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════ */}
      {/*  SECTION 5 — NEWSLETTER                                  */}
      {/* ══════════════════════════════════════════════════════════ */}
      <section className="animate-fade-up" style={{ borderBottom: `6px solid ${BLACK}` }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 2fr",
            minHeight: 500,
            border: `6px solid ${BLACK}`,
          }}
        >
          {/* Left — Bold yellow block */}
          <MondrianCell bg={YELLOW} className="relative flex flex-col items-center justify-center p-8 overflow-hidden">
            <div
              className="text-7xl md:text-8xl lg:text-9xl leading-none"
              style={{ fontFamily: "var(--font-archivo-black)", color: BLACK }}
            >
              N
            </div>
            <div
              className="text-7xl md:text-8xl lg:text-9xl leading-none mt-[-10px]"
              style={{ fontFamily: "var(--font-archivo-black)", color: BLACK }}
            >
              E
            </div>
            <div
              className="text-7xl md:text-8xl lg:text-9xl leading-none mt-[-10px]"
              style={{ fontFamily: "var(--font-archivo-black)", color: BLACK }}
            >
              W
            </div>
            <div
              className="text-7xl md:text-8xl lg:text-9xl leading-none mt-[-10px]"
              style={{ fontFamily: "var(--font-archivo-black)", color: BLACK }}
            >
              S
            </div>
            {/* Decorative circles */}
            <KandinskyCircle size={40} color={RED} style={{ top: 20, right: 20 }} />
            <KandinskyCircle size={25} color={BLUE} style={{ bottom: 30, left: 20 }} />
            <KandinskyCircle size={15} color={WHITE} style={{ top: 100, left: 40 }} />
          </MondrianCell>

          {/* Right — Content area */}
          <MondrianCell bg={WHITE} className="flex flex-col justify-center p-8 md:p-16 lg:p-20 relative">
            <h2
              className="text-4xl md:text-5xl lg:text-6xl uppercase tracking-tight leading-none mb-6"
              style={{ fontFamily: "var(--font-archivo-black)" }}
            >
              Stay Informed
            </h2>
            <p
              className="text-lg md:text-xl leading-relaxed mb-8 max-w-lg"
              style={{ fontFamily: "var(--font-work-sans)", color: "#333" }}
            >
              Join thousands of readers getting weekly insights on AI trends, practical tutorials,
              and the latest in artificial intelligence delivered straight to your inbox.
            </p>

            {/* Email form */}
            <div className="flex flex-col sm:flex-row gap-0 max-w-lg">
              <input
                type="email"
                placeholder="YOUR EMAIL ADDRESS"
                className="flex-1 px-5 py-4 text-base uppercase tracking-wider"
                style={{
                  fontFamily: "var(--font-work-sans)",
                  border: `4px solid ${BLACK}`,
                  backgroundColor: WHITE,
                  outline: "none",
                  fontWeight: 500,
                }}
                readOnly
              />
              <button
                className="px-8 py-4 text-base uppercase tracking-widest hover:opacity-90 transition-opacity"
                style={{
                  fontFamily: "var(--font-archivo-black)",
                  backgroundColor: RED,
                  color: WHITE,
                  border: `4px solid ${BLACK}`,
                  borderLeft: "none",
                  cursor: "pointer",
                }}
              >
                Subscribe
              </button>
            </div>

            <p
              className="mt-4 text-sm"
              style={{ fontFamily: "var(--font-work-sans)", color: "#888" }}
            >
              5,000+ subscribers. No spam. Unsubscribe anytime.
            </p>

            {/* Decorative elements */}
            <KandinskyCircle size={70} color={BLUE} className="opacity-20" style={{ top: -20, right: -20 }} />
            <div
              style={{
                position: "absolute",
                bottom: 30,
                right: 30,
                width: 60,
                height: 60,
                backgroundColor: YELLOW,
                border: `3px solid ${BLACK}`,
              }}
              aria-hidden="true"
            />
          </MondrianCell>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════ */}
      {/*  SECTION 6 — CONTACT                                     */}
      {/* ══════════════════════════════════════════════════════════ */}
      <section id="contact" className="animate-fade-up">
        <div className="px-6 md:px-12 lg:px-20 py-16 md:py-24">
          <SectionHeading color={BLUE}>Contact</SectionHeading>

          {/* Mondrian contact grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "2fr 1fr 1fr",
              gridTemplateRows: "auto auto auto",
              gap: 0,
              border: `5px solid ${BLACK}`,
            }}
          >
            {/* Main CTA cell */}
            <MondrianCell
              bg={WHITE}
              style={{ gridColumn: "1 / 2", gridRow: "1 / 3", minHeight: 200 }}
              className="p-8 md:p-12 flex flex-col justify-center"
            >
              <h3
                className="text-2xl md:text-3xl uppercase tracking-tight mb-4"
                style={{ fontFamily: "var(--font-archivo-black)" }}
              >
                Let&apos;s Build Something Together
              </h3>
              <p
                className="text-base md:text-lg leading-relaxed"
                style={{ fontFamily: "var(--font-work-sans)", color: "#444" }}
              >
                Whether you need AI consulting, a custom AI solution, or want to collaborate
                on a project, I&apos;d love to hear from you. Let&apos;s explore how artificial
                intelligence can transform your business.
              </p>
            </MondrianCell>

            {/* Social cells */}
            <ContactCell label="Email" handle="hello@methkal.dev" bg={RED} style={{ gridColumn: "2 / 4", gridRow: "1 / 2" }} />
            <ContactCell label="Twitter / X" handle="@methkal" bg={BLUE} style={{ gridColumn: "2 / 3", gridRow: "2 / 3" }} />
            <ContactCell label="LinkedIn" handle="/in/methkal" bg={YELLOW} style={{ gridColumn: "3 / 4", gridRow: "2 / 3" }} />

            {/* Bottom row */}
            <ContactCell label="GitHub" handle="@methkal" bg={WHITE} style={{ gridColumn: "1 / 2", gridRow: "3 / 4" }} />
            <MondrianCell bg={YELLOW} style={{ gridColumn: "2 / 3", gridRow: "3 / 4", minHeight: 70 }} className="relative overflow-hidden">
              <KandinskyCircle size={36} color={RED} style={{ top: "50%", left: "50%", transform: "translate(-50%, -50%)" }} />
            </MondrianCell>
            <ContactCell label="Newsletter" handle="methkal.dev" bg={BLUE} style={{ gridColumn: "3 / 4", gridRow: "3 / 4" }} />
          </div>
        </div>

        {/* ── Footer — Horizontal strip of alternating colored blocks ── */}
        <footer style={{ borderTop: `6px solid ${BLACK}` }}>
          <div className="flex" style={{ height: 80 }}>
            <div
              className="flex items-center justify-center"
              style={{ flex: 3, backgroundColor: BLACK, borderRight: `5px solid ${BLACK}` }}
            >
              <span
                className="text-sm uppercase tracking-[0.3em]"
                style={{ fontFamily: "var(--font-archivo-black)", color: WHITE }}
              >
                Methkal &copy; 2025
              </span>
            </div>
            <div style={{ flex: 1, backgroundColor: RED, borderRight: `5px solid ${BLACK}` }} />
            <div style={{ flex: 1, backgroundColor: WHITE, borderRight: `5px solid ${BLACK}` }} />
            <div style={{ flex: 1, backgroundColor: YELLOW, borderRight: `5px solid ${BLACK}` }} />
            <div style={{ flex: 1, backgroundColor: BLUE }} />
          </div>

          {/* Sub-footer decorative strip */}
          <div className="flex" style={{ height: 30, borderTop: `4px solid ${BLACK}` }}>
            <div style={{ flex: 2, backgroundColor: YELLOW }} />
            <div style={{ flex: 1, backgroundColor: BLACK }} />
            <div style={{ flex: 3, backgroundColor: WHITE }} />
            <div style={{ flex: 1, backgroundColor: RED }} />
            <div style={{ flex: 2, backgroundColor: BLUE }} />
          </div>

          {/* Bottom thick black line */}
          <div style={{ height: 6, backgroundColor: BLACK }} />
        </footer>
      </section>
    </main>
  );
}
