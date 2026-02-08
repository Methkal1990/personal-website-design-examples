import Link from "next/link";

/* ─── Helper Types ─── */
interface StickerBadgeProps {
  text: string;
  color: string;
  rotation?: string;
  style?: React.CSSProperties;
}

interface ProjectCardProps {
  name: string;
  description: string;
  tags: string[];
  shadowColor: string;
  rounded: boolean;
  placeholder: string;
  style?: React.CSSProperties;
}

interface ServiceCardProps {
  emoji: string;
  title: string;
  description: string;
  popular?: boolean;
  style?: React.CSSProperties;
}

interface SocialPillProps {
  label: string;
  href: string;
  shadowColor: string;
  style?: React.CSSProperties;
}

interface StatBlockProps {
  value: string;
  label: string;
  color: string;
  style?: React.CSSProperties;
}

/* ─── Palette Constants ─── */
const NEON_ORANGE = "#ff5722";
const NEON_PINK = "#e91e63";
const NEON_GREEN = "#00e676";
const NEON_PURPLE = "#651fff";
const BLACK = "#000000";
const WHITE = "#ffffff";

/* ─── Reusable Components ─── */

function StickerBadge({ text, color, rotation = "-3deg", style }: StickerBadgeProps) {
  return (
    <div
      className="animate-neon-flash inline-block px-4 py-2 font-bold text-sm uppercase tracking-wider select-none"
      style={{
        fontFamily: "var(--font-anton)",
        background: color,
        color: BLACK,
        border: `3px solid ${BLACK}`,
        boxShadow: `3px 3px 0 ${BLACK}`,
        transform: `rotate(${rotation})`,
        borderRadius: "4px",
        ...style,
      }}
    >
      {text}
    </div>
  );
}

function ProjectCard({ name, description, tags, shadowColor, rounded, placeholder, style }: ProjectCardProps) {
  return (
    <div
      className="bg-white flex flex-col transition-all duration-200 hover:translate-x-[-2px] hover:translate-y-[-2px]"
      style={{
        border: `3px solid ${BLACK}`,
        borderRadius: rounded ? "20px" : "0px",
        boxShadow: `5px 5px 0 ${shadowColor}`,
        ...style,
      }}
    >
      {/* Image Placeholder */}
      <div
        className="w-full h-44 flex items-center justify-center text-4xl"
        style={{
          background: `${shadowColor}15`,
          borderBottom: `3px solid ${BLACK}`,
          borderRadius: rounded ? "17px 17px 0 0" : "0",
          fontFamily: "var(--font-anton)",
          color: shadowColor,
        }}
      >
        {placeholder}
      </div>

      <div className="p-5 flex flex-col flex-1">
        <h3
          className="text-xl uppercase tracking-wide mb-2"
          style={{ fontFamily: "var(--font-anton)", color: BLACK }}
        >
          {name}
        </h3>
        <p
          className="text-sm leading-relaxed mb-4 flex-1"
          style={{ fontFamily: "var(--font-lexend)", color: "#333" }}
        >
          {description}
        </p>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-3 py-1 uppercase font-bold tracking-wide"
              style={{
                fontFamily: "var(--font-lexend)",
                border: `2px solid ${BLACK}`,
                borderRadius: "999px",
                color: BLACK,
                background: WHITE,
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

function ServiceCard({ emoji, title, description, popular = false, style }: ServiceCardProps) {
  return (
    <div
      className="bg-white relative p-6 transition-all duration-200 hover:translate-x-[-2px] hover:translate-y-[-2px]"
      style={{
        border: `3px solid ${BLACK}`,
        borderRadius: "16px",
        boxShadow: `5px 5px 0 ${NEON_GREEN}`,
        ...style,
      }}
    >
      {popular && (
        <div className="absolute -top-3 -right-3">
          <StickerBadge text="Popular" color={NEON_ORANGE} rotation="5deg" />
        </div>
      )}
      <div
        className="text-5xl mb-4"
        style={{ lineHeight: 1 }}
      >
        {emoji}
      </div>
      <h3
        className="text-lg uppercase tracking-wide mb-2"
        style={{ fontFamily: "var(--font-anton)", color: BLACK }}
      >
        {title}
      </h3>
      <p
        className="text-sm leading-relaxed"
        style={{ fontFamily: "var(--font-lexend)", color: "#333" }}
      >
        {description}
      </p>
    </div>
  );
}

function SocialPill({ label, href, shadowColor, style }: SocialPillProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-block px-6 py-3 font-bold uppercase tracking-wider text-sm transition-all duration-200 hover:translate-x-[-2px] hover:translate-y-[-2px]"
      style={{
        fontFamily: "var(--font-lexend)",
        border: `3px solid ${BLACK}`,
        borderRadius: "999px",
        color: BLACK,
        background: WHITE,
        boxShadow: `4px 4px 0 ${shadowColor}`,
        textDecoration: "none",
        ...style,
      }}
    >
      {label}
    </a>
  );
}

function StatBlock({ value, label, color, style }: StatBlockProps) {
  return (
    <div className="text-center" style={style}>
      <div
        className="text-5xl md:text-6xl font-bold mb-1"
        style={{
          fontFamily: "var(--font-anton)",
          color: color,
        }}
      >
        {value}
      </div>
      <div
        className="w-12 h-1 mx-auto mb-2"
        style={{ background: color }}
      />
      <div
        className="text-sm uppercase tracking-wider font-bold"
        style={{ fontFamily: "var(--font-lexend)", color: BLACK }}
      >
        {label}
      </div>
    </div>
  );
}

/* ─── Marquee Ticker Data ─── */
const TICKER_TEXT = "AI CONSULTANT \u2022 SOFTWARE ENGINEER \u2022 NEWSLETTER AUTHOR \u2022 AI PRODUCTS \u2022 CONSULTANCY \u2022 ";
const TICKER_REPEAT = `${TICKER_TEXT}${TICKER_TEXT}${TICKER_TEXT}${TICKER_TEXT}`;

/* ─── Project Data ─── */
const PROJECTS = [
  {
    name: "AI Content Engine",
    description:
      "An automated content generation pipeline powered by large language models. Generates, edits, and publishes content at scale for businesses.",
    tags: ["LLM", "Python", "API"],
    shadowColor: NEON_ORANGE,
    rounded: true,
    placeholder: "AI",
  },
  {
    name: "SmartChat Widget",
    description:
      "Embeddable AI chatbot widget for websites. Trained on your docs, deployed in minutes. White-labeled and customizable.",
    tags: ["React", "OpenAI", "TypeScript"],
    shadowColor: NEON_PINK,
    rounded: false,
    placeholder: "SC",
  },
  {
    name: "DataPulse Dashboard",
    description:
      "Real-time analytics dashboard with AI-powered insights. Tracks KPIs, predicts trends, and surfaces anomalies automatically.",
    tags: ["Next.js", "AI", "D3"],
    shadowColor: NEON_GREEN,
    rounded: false,
    placeholder: "DP",
  },
  {
    name: "Newsletter OS",
    description:
      "The system behind my newsletter. Automated curation, AI-assisted writing, subscriber segmentation, and delivery optimization.",
    tags: ["Node.js", "AI", "Email"],
    shadowColor: NEON_PURPLE,
    rounded: true,
    placeholder: "NL",
  },
];

/* ─── Services Data ─── */
const SERVICES = [
  {
    emoji: "\u{1F9E0}",
    title: "AI Strategy Consulting",
    description:
      "I help businesses identify where AI can make the biggest impact. From auditing your workflows to building a roadmap, I bring clarity to the AI chaos.",
    popular: true,
  },
  {
    emoji: "\u{1F6E0}\u{FE0F}",
    title: "Custom AI Development",
    description:
      "End-to-end development of AI-powered products. Chatbots, automation tools, recommendation engines, and more. Built for your specific use case.",
    popular: false,
  },
  {
    emoji: "\u{1F4E3}",
    title: "AI Workshops & Training",
    description:
      "Hands-on workshops for your team. Learn to use AI tools effectively, understand prompt engineering, and build internal AI capabilities.",
    popular: true,
  },
  {
    emoji: "\u{1F4CA}",
    title: "Technical Due Diligence",
    description:
      "Evaluating AI startups or products? I provide technical assessments, architecture reviews, and honest evaluations of AI claims.",
    popular: false,
  },
];

/* ─── Main Page Component ─── */
export default function NeonBrutalismPage() {
  return (
    <div
      className="min-h-screen w-full"
      style={{
        background: WHITE,
        color: BLACK,
        overflowX: "hidden",
      }}
    >
      {/* ═══════════════════════════════════════════════
          BACK NAVIGATION
      ═══════════════════════════════════════════════ */}
      <nav
        className="w-full px-6 py-4 flex items-center justify-between"
        style={{
          borderBottom: `3px solid ${BLACK}`,
          background: WHITE,
        }}
      >
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-4 py-2 font-bold uppercase tracking-wider text-sm transition-all duration-200 hover:translate-x-[-2px] hover:translate-y-[-2px]"
          style={{
            fontFamily: "var(--font-lexend)",
            border: `3px solid ${BLACK}`,
            borderRadius: "0px",
            color: BLACK,
            background: WHITE,
            boxShadow: `3px 3px 0 ${NEON_ORANGE}`,
            textDecoration: "none",
          }}
        >
          &larr; Back
        </Link>
        <div
          className="text-sm uppercase tracking-widest font-bold"
          style={{ fontFamily: "var(--font-anton)", color: BLACK }}
        >
          V.27
        </div>
      </nav>

      {/* ═══════════════════════════════════════════════
          SECTION 1: HERO
      ═══════════════════════════════════════════════ */}
      <section
        className="relative w-full px-6 pt-20 pb-10 md:pt-32 md:pb-16 flex flex-col items-center text-center"
        style={{ background: WHITE }}
      >
        {/* Floating "Available for Hire" sticker */}
        <div
          className="absolute top-8 right-6 md:top-12 md:right-16 z-10"
        >
          <StickerBadge
            text="Available for Hire"
            color={NEON_GREEN}
            rotation="-5deg"
            style={{ fontSize: "13px", padding: "10px 18px" }}
          />
        </div>

        {/* Main Heading */}
        <h1
          className="animate-fade-up text-[4rem] sm:text-[6rem] md:text-[9rem] lg:text-[12rem] leading-[0.85] uppercase tracking-tight"
          style={{
            fontFamily: "var(--font-anton)",
            color: BLACK,
            letterSpacing: "-0.02em",
          }}
        >
          METHKAL
        </h1>

        {/* Marquee Ticker Strip */}
        <div
          className="w-full mt-8 mb-8 overflow-hidden"
          style={{
            background: NEON_GREEN,
            border: `3px solid ${BLACK}`,
            borderRadius: "0px",
          }}
        >
          <div
            className="animate-marquee whitespace-nowrap py-3 text-lg md:text-xl font-bold uppercase tracking-wider"
            style={{
              fontFamily: "var(--font-lexend)",
              color: BLACK,
              display: "inline-block",
            }}
          >
            {TICKER_REPEAT}
          </div>
        </div>

        {/* Role Subtitle */}
        <p
          className="animate-fade-up text-lg md:text-xl max-w-xl mx-auto mb-10 leading-relaxed"
          style={{
            fontFamily: "var(--font-lexend)",
            color: "#333",
            animationDelay: "0.15s",
          }}
        >
          Software Engineer &amp; AI Consultant building the future
          with artificial intelligence. I help businesses leverage AI
          to ship faster and smarter.
        </p>

        {/* CTA Buttons */}
        <div
          className="animate-fade-up flex flex-col sm:flex-row gap-4 items-center"
          style={{ animationDelay: "0.3s" }}
        >
          <a
            href="#projects"
            className="px-8 py-4 text-lg uppercase font-bold tracking-wider transition-all duration-200 hover:translate-x-[-2px] hover:translate-y-[-2px]"
            style={{
              fontFamily: "var(--font-anton)",
              background: WHITE,
              color: BLACK,
              border: `3px solid ${BLACK}`,
              borderRadius: "0px",
              boxShadow: `6px 6px 0 ${NEON_ORANGE}`,
              textDecoration: "none",
            }}
          >
            See My Work
          </a>
          <a
            href="#contact"
            className="px-8 py-4 text-lg uppercase font-bold tracking-wider transition-all duration-200 hover:translate-x-[-2px] hover:translate-y-[-2px]"
            style={{
              fontFamily: "var(--font-anton)",
              background: WHITE,
              color: BLACK,
              border: `3px solid ${BLACK}`,
              borderRadius: "0px",
              boxShadow: `6px 6px 0 ${NEON_PINK}`,
              textDecoration: "none",
            }}
          >
            Get In Touch
          </a>
        </div>

        {/* Decorative sticker bottom-left */}
        <div className="absolute bottom-4 left-6 md:bottom-10 md:left-16 hidden md:block">
          <StickerBadge
            text="2024"
            color={NEON_PURPLE}
            rotation="4deg"
            style={{ color: WHITE, fontSize: "14px" }}
          />
        </div>
      </section>

      {/* Thick divider */}
      <div className="w-full" style={{ height: "3px", background: BLACK }} />

      {/* ═══════════════════════════════════════════════
          SECTION 2: ABOUT
      ═══════════════════════════════════════════════ */}
      <section
        className="w-full px-6 py-16 md:py-24"
        style={{ background: WHITE }}
      >
        <div className="max-w-5xl mx-auto">
          {/* Section Label */}
          <div className="mb-10">
            <span
              className="inline-block px-4 py-2 text-sm uppercase font-bold tracking-widest"
              style={{
                fontFamily: "var(--font-lexend)",
                background: NEON_PINK,
                color: WHITE,
                border: `3px solid ${BLACK}`,
                boxShadow: `3px 3px 0 ${BLACK}`,
                borderRadius: "0px",
              }}
            >
              About Me
            </span>
          </div>

          {/* About Card */}
          <div
            className="animate-fade-up bg-white p-8 md:p-12"
            style={{
              border: `3px solid ${BLACK}`,
              borderRadius: "0px",
              boxShadow: `8px 8px 0 ${NEON_PURPLE}`,
            }}
          >
            <div className="flex flex-col md:flex-row gap-10 items-start">
              {/* Profile Placeholder */}
              <div
                className="flex-shrink-0 w-40 h-40 md:w-52 md:h-52 flex items-center justify-center text-6xl"
                style={{
                  border: `3px solid ${BLACK}`,
                  borderRadius: "20px",
                  boxShadow: `5px 5px 0 ${NEON_ORANGE}`,
                  background: `${NEON_ORANGE}10`,
                  fontFamily: "var(--font-anton)",
                  color: NEON_ORANGE,
                }}
              >
                M
              </div>

              {/* Bio Text */}
              <div className="flex-1">
                <h2
                  className="text-3xl md:text-4xl uppercase tracking-wide mb-4"
                  style={{ fontFamily: "var(--font-anton)", color: BLACK }}
                >
                  Hey, I&apos;m Methkal.
                </h2>
                <p
                  className="text-base md:text-lg leading-relaxed mb-4"
                  style={{ fontFamily: "var(--font-lexend)", color: "#333" }}
                >
                  I&apos;m a software engineer and AI consultant who is deeply passionate
                  about artificial intelligence and its potential to transform businesses.
                  I spend my days building AI-powered products, writing about the latest
                  developments in AI, and helping companies navigate the rapidly evolving
                  landscape of machine learning and automation.
                </p>
                <p
                  className="text-base md:text-lg leading-relaxed mb-6"
                  style={{ fontFamily: "var(--font-lexend)", color: "#333" }}
                >
                  Whether it&apos;s through my newsletter, my consultancy services, or the
                  AI projects I build, my goal is always the same: make AI accessible,
                  practical, and impactful. No hype. Just real results.
                </p>

                {/* Inline sticker */}
                <StickerBadge
                  text="Building with AI since day one"
                  color={NEON_GREEN}
                  rotation="-2deg"
                />
              </div>
            </div>

            {/* Stats Row */}
            <div
              className="mt-12 pt-8 grid grid-cols-2 md:grid-cols-4 gap-8"
              style={{ borderTop: `3px solid ${BLACK}` }}
            >
              <StatBlock value="50+" label="Projects Shipped" color={NEON_ORANGE} />
              <StatBlock value="10K+" label="Newsletter Subs" color={NEON_PINK} />
              <StatBlock value="8+" label="Years Experience" color={NEON_GREEN} />
              <StatBlock value="30+" label="Clients Served" color={NEON_PURPLE} />
            </div>
          </div>
        </div>
      </section>

      {/* Thick divider */}
      <div className="w-full" style={{ height: "3px", background: BLACK }} />

      {/* ═══════════════════════════════════════════════
          SECTION 3: PROJECTS
      ═══════════════════════════════════════════════ */}
      <section
        id="projects"
        className="w-full px-6 py-16 md:py-24"
        style={{ background: WHITE }}
      >
        <div className="max-w-6xl mx-auto">
          {/* Section Label */}
          <div className="mb-4 flex items-center gap-4 flex-wrap">
            <span
              className="inline-block px-4 py-2 text-sm uppercase font-bold tracking-widest"
              style={{
                fontFamily: "var(--font-lexend)",
                background: NEON_ORANGE,
                color: BLACK,
                border: `3px solid ${BLACK}`,
                boxShadow: `3px 3px 0 ${BLACK}`,
                borderRadius: "0px",
              }}
            >
              Projects
            </span>
            <StickerBadge text="Shipped & Live" color={NEON_GREEN} rotation="3deg" />
          </div>

          <h2
            className="text-4xl md:text-6xl uppercase tracking-wide mb-12"
            style={{ fontFamily: "var(--font-anton)", color: BLACK }}
          >
            Things I&apos;ve Built
          </h2>

          {/* Project Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {PROJECTS.map((project, i) => (
              <ProjectCard
                key={project.name}
                {...project}
                style={{ animationDelay: `${i * 0.1}s` }}
              />
            ))}
          </div>

          {/* Extra decorative element */}
          <div className="mt-10 flex justify-center">
            <StickerBadge
              text="More coming soon..."
              color={NEON_PURPLE}
              rotation="-2deg"
              style={{ color: WHITE, padding: "12px 24px", fontSize: "15px" }}
            />
          </div>
        </div>
      </section>

      {/* Thick divider */}
      <div className="w-full" style={{ height: "3px", background: BLACK }} />

      {/* ═══════════════════════════════════════════════
          SECTION 4: SERVICES
      ═══════════════════════════════════════════════ */}
      <section
        className="w-full px-6 py-16 md:py-24"
        style={{
          background: NEON_PINK,
          borderTop: `3px solid ${BLACK}`,
          borderBottom: `3px solid ${BLACK}`,
        }}
      >
        <div className="max-w-6xl mx-auto">
          {/* Section Label */}
          <div className="mb-4 flex items-center gap-4 flex-wrap">
            <span
              className="inline-block px-4 py-2 text-sm uppercase font-bold tracking-widest"
              style={{
                fontFamily: "var(--font-lexend)",
                background: WHITE,
                color: BLACK,
                border: `3px solid ${BLACK}`,
                boxShadow: `3px 3px 0 ${BLACK}`,
                borderRadius: "0px",
              }}
            >
              Services
            </span>
            <StickerBadge text="Let&apos;s work together" color={NEON_GREEN} rotation="-4deg" />
          </div>

          <h2
            className="text-4xl md:text-6xl uppercase tracking-wide mb-4"
            style={{ fontFamily: "var(--font-anton)", color: WHITE }}
          >
            How I Can Help
          </h2>
          <p
            className="text-lg mb-12 max-w-2xl"
            style={{ fontFamily: "var(--font-lexend)", color: WHITE }}
          >
            I offer focused services that help businesses and teams
            unlock the power of AI. No fluff, no buzzwords. Just
            practical, high-impact work.
          </p>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {SERVICES.map((service, i) => (
              <ServiceCard
                key={service.title}
                {...service}
                style={{ animationDelay: `${i * 0.1}s` }}
              />
            ))}
          </div>

          {/* CTA within services */}
          <div className="mt-12 flex justify-center">
            <a
              href="#contact"
              className="px-10 py-5 text-lg uppercase font-bold tracking-wider transition-all duration-200 hover:translate-x-[-2px] hover:translate-y-[-2px]"
              style={{
                fontFamily: "var(--font-anton)",
                background: WHITE,
                color: BLACK,
                border: `3px solid ${BLACK}`,
                borderRadius: "0px",
                boxShadow: `6px 6px 0 ${BLACK}`,
                textDecoration: "none",
              }}
            >
              Book a Call
            </a>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          SECTION 5: NEWSLETTER
      ═══════════════════════════════════════════════ */}
      <section
        className="w-full px-6 py-16 md:py-24"
        style={{ background: WHITE }}
      >
        <div className="max-w-3xl mx-auto">
          {/* Newsletter Card */}
          <div
            className="animate-fade-up relative bg-white p-8 md:p-12"
            style={{
              border: `3px solid ${BLACK}`,
              borderRadius: "0px",
              boxShadow: `8px 8px 0 ${NEON_PURPLE}`,
            }}
          >
            {/* FREE sticker */}
            <div className="absolute -top-5 -right-5 z-10">
              <StickerBadge
                text="FREE"
                color={NEON_ORANGE}
                rotation="8deg"
                style={{
                  fontSize: "18px",
                  padding: "10px 20px",
                  borderRadius: "8px",
                }}
              />
            </div>

            {/* Heading */}
            <h2
              className="text-4xl md:text-5xl uppercase tracking-wide mb-3"
              style={{ fontFamily: "var(--font-anton)", color: BLACK }}
            >
              Get My Newsletter.
            </h2>
            <h3
              className="text-2xl md:text-3xl uppercase tracking-wide mb-6"
              style={{ fontFamily: "var(--font-anton)", color: NEON_PINK }}
            >
              No Spam.
            </h3>
            <p
              className="text-base md:text-lg leading-relaxed mb-8"
              style={{ fontFamily: "var(--font-lexend)", color: "#333" }}
            >
              Weekly insights on AI, software engineering, and building
              products in the age of machine learning. Practical tips,
              honest takes, and zero filler. Join 10,000+ readers who
              get smarter about AI every week.
            </p>

            {/* Email Form */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="w-full px-5 py-4 text-base outline-none"
                  style={{
                    fontFamily: "var(--font-lexend)",
                    border: `3px solid ${BLACK}`,
                    borderRadius: "0px",
                    background: WHITE,
                    color: BLACK,
                    boxShadow: `3px 3px 0 ${BLACK}`,
                  }}
                  readOnly
                />
              </div>
              <button
                className="px-8 py-4 text-lg uppercase font-bold tracking-wider transition-all duration-200 hover:translate-x-[-2px] hover:translate-y-[-2px] cursor-pointer"
                style={{
                  fontFamily: "var(--font-anton)",
                  background: NEON_ORANGE,
                  color: BLACK,
                  border: `3px solid ${BLACK}`,
                  borderRadius: "0px",
                  boxShadow: `4px 4px 0 ${BLACK}`,
                }}
              >
                Subscribe
              </button>
            </div>

            {/* Trust line */}
            <p
              className="mt-4 text-xs uppercase tracking-wider font-bold"
              style={{ fontFamily: "var(--font-lexend)", color: "#999" }}
            >
              No spam. Unsubscribe anytime. Seriously.
            </p>

            {/* Decorative sticker bottom-left */}
            <div className="absolute -bottom-4 -left-4 hidden md:block">
              <StickerBadge
                text="Join 10K+ readers"
                color={NEON_GREEN}
                rotation="-6deg"
                style={{ fontSize: "11px" }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Thick divider */}
      <div className="w-full" style={{ height: "3px", background: BLACK }} />

      {/* ═══════════════════════════════════════════════
          SECTION 6: CONTACT / FOOTER
      ═══════════════════════════════════════════════ */}
      <section
        id="contact"
        className="w-full px-6 py-16 md:py-24"
        style={{ background: WHITE }}
      >
        <div className="max-w-4xl mx-auto text-center">
          {/* Section Label */}
          <div className="mb-6">
            <span
              className="inline-block px-4 py-2 text-sm uppercase font-bold tracking-widest"
              style={{
                fontFamily: "var(--font-lexend)",
                background: NEON_GREEN,
                color: BLACK,
                border: `3px solid ${BLACK}`,
                boxShadow: `3px 3px 0 ${BLACK}`,
                borderRadius: "0px",
              }}
            >
              Contact
            </span>
          </div>

          <h2
            className="text-4xl md:text-6xl uppercase tracking-wide mb-4"
            style={{ fontFamily: "var(--font-anton)", color: BLACK }}
          >
            Let&apos;s Talk.
          </h2>
          <p
            className="text-lg mb-10 max-w-xl mx-auto"
            style={{ fontFamily: "var(--font-lexend)", color: "#333" }}
          >
            Got a project idea? Need AI consulting? Want to collaborate?
            Reach out through any of these channels. I respond fast.
          </p>

          {/* Social Pill Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <SocialPill label="Twitter / X" href="https://twitter.com/methkal" shadowColor={NEON_ORANGE} />
            <SocialPill label="LinkedIn" href="https://linkedin.com/in/methkal" shadowColor={NEON_PINK} />
            <SocialPill label="GitHub" href="https://github.com/methkal" shadowColor={NEON_GREEN} />
            <SocialPill label="Email" href="mailto:hello@methkal.dev" shadowColor={NEON_PURPLE} />
          </div>

          {/* Extra CTA */}
          <div className="mt-6 flex justify-center">
            <a
              href="mailto:hello@methkal.dev"
              className="px-10 py-5 text-xl uppercase font-bold tracking-wider transition-all duration-200 hover:translate-x-[-3px] hover:translate-y-[-3px]"
              style={{
                fontFamily: "var(--font-anton)",
                background: NEON_PURPLE,
                color: WHITE,
                border: `3px solid ${BLACK}`,
                borderRadius: "0px",
                boxShadow: `6px 6px 0 ${BLACK}`,
                textDecoration: "none",
              }}
            >
              Send Me an Email
            </a>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          FOOTER
      ═══════════════════════════════════════════════ */}
      <footer
        className="w-full px-6 py-10 md:py-16"
        style={{
          background: WHITE,
          borderTop: `4px solid ${BLACK}`,
        }}
      >
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Footer Name */}
          <div>
            <span
              className="text-4xl md:text-5xl uppercase tracking-tight"
              style={{ fontFamily: "var(--font-anton)", color: BLACK }}
            >
              METHKAL
            </span>
            <p
              className="text-sm mt-1 uppercase tracking-wider"
              style={{ fontFamily: "var(--font-lexend)", color: "#666" }}
            >
              Software Engineer &amp; AI Consultant
            </p>
          </div>

          {/* Footer Links */}
          <div className="flex flex-wrap gap-6 items-center">
            <a
              href="#projects"
              className="text-sm uppercase font-bold tracking-wider hover:underline"
              style={{
                fontFamily: "var(--font-lexend)",
                color: BLACK,
                textDecoration: "none",
              }}
            >
              Projects
            </a>
            <a
              href="#contact"
              className="text-sm uppercase font-bold tracking-wider hover:underline"
              style={{
                fontFamily: "var(--font-lexend)",
                color: BLACK,
                textDecoration: "none",
              }}
            >
              Contact
            </a>
            <span
              className="text-sm uppercase tracking-wider"
              style={{ fontFamily: "var(--font-lexend)", color: "#999" }}
            >
              &copy; 2024 Methkal
            </span>
          </div>

          {/* Footer sticker decoration */}
          <div className="hidden md:block">
            <StickerBadge
              text="Built Different"
              color={NEON_ORANGE}
              rotation="-4deg"
              style={{ fontSize: "12px" }}
            />
          </div>
        </div>

        {/* Bottom bar with large text */}
        <div
          className="mt-10 pt-8 text-center"
          style={{ borderTop: `3px solid ${BLACK}` }}
        >
          <p
            className="text-6xl md:text-8xl lg:text-[10rem] uppercase tracking-tighter leading-none opacity-5 select-none"
            style={{ fontFamily: "var(--font-anton)", color: BLACK }}
          >
            METHKAL
          </p>
        </div>
      </footer>
    </div>
  );
}
