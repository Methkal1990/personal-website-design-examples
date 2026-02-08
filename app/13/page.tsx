import Link from "next/link";

/* ------------------------------------------------------------------ */
/*  Helper Components                                                  */
/* ------------------------------------------------------------------ */

function DoubleRule({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <div className={className} style={style}>
      <div style={{ borderTop: "2px solid #1a1a1a", marginBottom: "3px" }} />
      <div style={{ borderTop: "1px solid #1a1a1a" }} />
    </div>
  );
}

function ThinRule({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <div
      className={className}
      style={{ borderTop: "1px solid #1a1a1a", ...style }}
    />
  );
}

function SectionLabel({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <div className="mb-4" style={style}>
      <div className="inline-block border border-[#1a1a1a] px-3 py-1">
        <span
          className="text-xs tracking-[0.3em] uppercase font-bold"
          style={{ fontFamily: "var(--font-old-standard)", color: "#1a1a1a" }}
        >
          {children}
        </span>
      </div>
    </div>
  );
}

function Byline({ name, date, style }: { name: string; date: string; style?: React.CSSProperties }) {
  return (
    <p
      className="text-xs tracking-wide mt-1 mb-2"
      style={{ fontFamily: "var(--font-crimson-pro)", color: "#4a4a4a", fontStyle: "italic", ...style }}
    >
      By <span className="font-semibold not-italic">{name}</span> &mdash; {date}
    </p>
  );
}

function ImagePlaceholder({ label, className, style }: { label: string; className?: string; style?: React.CSSProperties }) {
  return (
    <div
      className={`flex items-center justify-center border border-[#d4c5a9] ${className || ""}`}
      style={{
        background: "linear-gradient(135deg, #e8dcc8 0%, #d4c5a9 50%, #c9b896 100%)",
        ...style,
      }}
    >
      <div className="text-center p-4">
        <div
          className="text-xs uppercase tracking-[0.2em] mb-1"
          style={{ color: "#8b7355", fontFamily: "var(--font-old-standard)" }}
        >
          Photograph
        </div>
        <div
          className="text-[10px] uppercase tracking-widest"
          style={{ color: "#a09070", fontFamily: "var(--font-crimson-pro)" }}
        >
          {label}
        </div>
      </div>
    </div>
  );
}

function ClassifiedAd({
  title,
  description,
  category,
  style,
}: {
  title: string;
  description: string;
  category: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className="border-b border-[#b0a080] pb-3 mb-3"
      style={{ ...style }}
    >
      <p
        className="text-[10px] uppercase tracking-[0.2em] mb-1"
        style={{ fontFamily: "var(--font-old-standard)", color: "#8b0000" }}
      >
        {category}
      </p>
      <h4
        className="text-sm font-bold uppercase leading-tight mb-1"
        style={{ fontFamily: "var(--font-old-standard)", color: "#1a1a1a" }}
      >
        {title}
      </h4>
      <p
        className="text-xs leading-relaxed mb-1"
        style={{ fontFamily: "var(--font-crimson-pro)", color: "#4a4a4a", textAlign: "justify" }}
      >
        {description}
      </p>
      <p
        className="text-[10px] italic"
        style={{ fontFamily: "var(--font-crimson-pro)", color: "#8b0000" }}
      >
        Contact: methkal@consulting.ai
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Main Page                                                          */
/* ------------------------------------------------------------------ */

export default function NewspaperPage() {
  const today = new Date();
  const dateStr = today.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div
      className="min-h-screen"
      style={{
        background: "linear-gradient(180deg, #f5f1e8 0%, #efe9da 40%, #f5f1e8 100%)",
        fontFamily: "var(--font-crimson-pro)",
        color: "#1a1a1a",
      }}
    >
      {/* ============================================================ */}
      {/* BREAKING NEWS TICKER                                         */}
      {/* ============================================================ */}
      <div
        className="animate-fade-in overflow-hidden relative"
        style={{
          background: "#8b0000",
          borderBottom: "2px solid #6b0000",
        }}
      >
        <div className="flex items-center">
          <div
            className="px-3 py-1.5 flex-shrink-0 z-10 relative"
            style={{
              background: "#1a1a1a",
              fontFamily: "var(--font-old-standard)",
            }}
          >
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white">
              Breaking News
            </span>
          </div>
          <div className="overflow-hidden flex-1">
            <div
              className="animate-marquee whitespace-nowrap py-1.5 text-white"
              style={{ fontFamily: "var(--font-crimson-pro)" }}
            >
              <span className="text-xs tracking-wide mx-8">
                BREAKING: AI Revolution Continues as New Models Surpass Human Benchmarks
              </span>
              <span className="text-xs mx-4" style={{ color: "#ffcccc" }}>&#9670;</span>
              <span className="text-xs tracking-wide mx-8">
                TECH: Autonomous Agents Transform Enterprise Workflows Across Industries
              </span>
              <span className="text-xs mx-4" style={{ color: "#ffcccc" }}>&#9670;</span>
              <span className="text-xs tracking-wide mx-8">
                EXCLUSIVE: Software Engineer Methkal Launches New AI Consultancy Practice
              </span>
              <span className="text-xs mx-4" style={{ color: "#ffcccc" }}>&#9670;</span>
              <span className="text-xs tracking-wide mx-8">
                MARKETS: AI-Powered Solutions Sector Sees Record Growth in Q1
              </span>
              <span className="text-xs mx-4" style={{ color: "#ffcccc" }}>&#9670;</span>
              <span className="text-xs tracking-wide mx-8">
                OPINION: Why Every Business Needs an AI Strategy in 2025
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ============================================================ */}
      {/* BACK LINK                                                    */}
      {/* ============================================================ */}
      <div className="px-4 py-2 border-b border-[#d4c5a9]" style={{ background: "#f5f1e8" }}>
        <Link
          href="/"
          className="text-xs uppercase tracking-[0.2em] hover:underline"
          style={{
            fontFamily: "var(--font-old-standard)",
            color: "#8b0000",
          }}
        >
          &larr; Back to Editions
        </Link>
      </div>

      {/* ============================================================ */}
      {/* MASTHEAD                                                     */}
      {/* ============================================================ */}
      <header
        className="animate-fade-in max-w-6xl mx-auto px-4 pt-6"
      >
        {/* Top thin rule */}
        <ThinRule className="mb-2" />

        {/* Top bar: Date, Vol info, Edition tag */}
        <div className="flex items-center justify-between mb-2">
          <p
            className="text-[11px] tracking-wide"
            style={{ fontFamily: "var(--font-crimson-pro)", color: "#4a4a4a" }}
          >
            {dateStr}
          </p>
          <p
            className="text-[11px] tracking-wide text-center"
            style={{ fontFamily: "var(--font-crimson-pro)", color: "#4a4a4a" }}
          >
            Vol. I &bull; No. 1 &bull; Digital Edition
          </p>
          <div
            className="border px-2 py-0.5"
            style={{
              borderColor: "#8b0000",
              fontFamily: "var(--font-old-standard)",
            }}
          >
            <span
              className="text-[10px] font-bold uppercase tracking-[0.15em]"
              style={{ color: "#8b0000" }}
            >
              Final Edition
            </span>
          </div>
        </div>

        <ThinRule className="mb-3" />

        {/* Masthead Title */}
        <div className="text-center mb-3">
          <div className="flex items-center justify-center gap-4 mb-1">
            <div className="flex-1 h-px" style={{ background: "#1a1a1a" }} />
            <span
              className="text-[10px] tracking-[0.4em] uppercase"
              style={{ fontFamily: "var(--font-old-standard)", color: "#4a4a4a" }}
            >
              Est. 2024
            </span>
            <div className="flex-1 h-px" style={{ background: "#1a1a1a" }} />
          </div>

          <h1
            className="leading-none mb-1"
            style={{
              fontFamily: "var(--font-old-standard)",
              fontSize: "clamp(2.5rem, 7vw, 5rem)",
              fontWeight: 700,
              letterSpacing: "0.04em",
              color: "#1a1a1a",
            }}
          >
            THE METHKAL TIMES
          </h1>

          <div className="flex items-center justify-center gap-4 mt-1">
            <div className="flex-1 h-px" style={{ background: "#1a1a1a" }} />
            <span
              className="text-[10px] tracking-[0.3em] uppercase"
              style={{ fontFamily: "var(--font-crimson-pro)", color: "#4a4a4a" }}
            >
              &ldquo;All the AI That&rsquo;s Fit to Ship&rdquo;
            </span>
            <div className="flex-1 h-px" style={{ background: "#1a1a1a" }} />
          </div>
        </div>

        <DoubleRule className="mb-6" />

        {/* ============================================================ */}
        {/* BANNER HEADLINE                                              */}
        {/* ============================================================ */}
        <div
          className="animate-fade-up text-center mb-6"
          style={{ animationDelay: "0.15s" }}
        >
          <h2
            className="uppercase leading-[1.05] mb-3"
            style={{
              fontFamily: "var(--font-old-standard)",
              fontSize: "clamp(1.6rem, 4.5vw, 3rem)",
              fontWeight: 700,
              letterSpacing: "0.02em",
              color: "#1a1a1a",
            }}
          >
            Engineer Builds Bridge Between
            <br />
            Artificial Intelligence &amp; Business
          </h2>

          <ThinRule className="max-w-md mx-auto mb-3" />

          <p
            className="text-base leading-relaxed max-w-2xl mx-auto mb-2"
            style={{
              fontFamily: "var(--font-crimson-pro)",
              color: "#4a4a4a",
              fontStyle: "italic",
            }}
          >
            Software Engineer &amp; AI Consultant Methkal leverages cutting-edge
            artificial intelligence to transform how businesses operate, innovate,
            and compete in an increasingly automated world.
          </p>

          <Byline name="Staff Reporter" date={dateStr} />
        </div>

        {/* Front Page Photo */}
        <div
          className="animate-fade-up mb-2"
          style={{ animationDelay: "0.3s" }}
        >
          <ImagePlaceholder
            label="The Newsroom &mdash; Where AI Meets Enterprise"
            className="w-full h-64 md:h-80"
          />
          <p
            className="text-[10px] mt-1 italic"
            style={{
              fontFamily: "var(--font-crimson-pro)",
              color: "#4a4a4a",
            }}
          >
            Above: The digital workspace where innovation takes shape. Methkal at
            the intersection of AI research and practical business application.
            &mdash; Staff Photo
          </p>
        </div>

        <DoubleRule className="mt-4 mb-1" />
      </header>

      {/* ============================================================ */}
      {/* SECTION: ABOUT / PROFILE                                     */}
      {/* ============================================================ */}
      <section
        className="animate-fade-up max-w-6xl mx-auto px-4 py-8"
        style={{ animationDelay: "0.4s" }}
      >
        <SectionLabel>Profile</SectionLabel>

        <h3
          className="text-2xl md:text-3xl font-bold uppercase mb-1 leading-tight"
          style={{ fontFamily: "var(--font-old-standard)", color: "#1a1a1a" }}
        >
          The Man Behind the Machine: A Portrait of Methkal
        </h3>
        <Byline name="Methkal" date={dateStr} />
        <p
          className="text-[10px] uppercase tracking-[0.2em] mb-4"
          style={{ fontFamily: "var(--font-old-standard)", color: "#8b0000" }}
        >
          Continued from Page A1
        </p>

        {/* Multi-column article body */}
        <div className="md:flex gap-6">
          {/* Main columns */}
          <div className="flex-1">
            <div
              style={{
                columnCount: 2,
                columnGap: "2rem",
                columnRule: "1px solid #d4c5a9",
              }}
              className="hidden md:block"
            >
              <p
                className="text-sm leading-relaxed mb-4"
                style={{
                  fontFamily: "var(--font-crimson-pro)",
                  color: "#4a4a4a",
                  textAlign: "justify",
                }}
              >
                <span
                  className="float-left mr-2 leading-[0.8]"
                  style={{
                    fontFamily: "var(--font-old-standard)",
                    fontSize: "3.8rem",
                    fontWeight: 700,
                    color: "#8b0000",
                    marginTop: "0.05em",
                  }}
                >
                  I
                </span>
                n the rapidly shifting landscape of artificial intelligence,
                few practitioners manage to straddle the divide between deep
                technical expertise and practical business acumen. Methkal
                is one such figure &mdash; a software engineer whose passion
                for AI has led him to build products, consult for businesses,
                and publish a newsletter that reaches a growing community
                of technologists and entrepreneurs alike.
              </p>
              <p
                className="text-sm leading-relaxed mb-4"
                style={{
                  fontFamily: "var(--font-crimson-pro)",
                  color: "#4a4a4a",
                  textAlign: "justify",
                }}
              >
                His journey began not in the boardroom but at the command
                line, writing code, debugging neural networks, and
                experimenting with the nascent frameworks that would
                later power a revolution. &ldquo;I was fascinated by
                the idea that machines could learn,&rdquo; Methkal
                recalls. &ldquo;Not just execute instructions, but
                actually learn from data and improve.&rdquo;
              </p>
              <p
                className="text-sm leading-relaxed mb-4"
                style={{
                  fontFamily: "var(--font-crimson-pro)",
                  color: "#4a4a4a",
                  textAlign: "justify",
                }}
              >
                Today, that fascination has matured into a multi-faceted
                career. As a consultant, Methkal works directly with
                businesses to identify where artificial intelligence
                can create the most leverage &mdash; from automating
                repetitive workflows to building entirely new
                AI-powered product lines. His approach is pragmatic:
                understand the business problem first, then apply
                the right technology.
              </p>
              <p
                className="text-sm leading-relaxed mb-4"
                style={{
                  fontFamily: "var(--font-crimson-pro)",
                  color: "#4a4a4a",
                  textAlign: "justify",
                }}
              >
                Beyond consultancy, Methkal actively builds AI
                projects &mdash; autonomous agents, intelligent
                automation tools, and experimental prototypes that
                push the boundaries of what current models can
                achieve. Each project serves a dual purpose: solving
                a real problem and deepening his understanding of the
                technology itself.
              </p>
              <p
                className="text-sm leading-relaxed mb-4"
                style={{
                  fontFamily: "var(--font-crimson-pro)",
                  color: "#4a4a4a",
                  textAlign: "justify",
                }}
              >
                His newsletter, a weekly dispatch to subscribers
                around the globe, distills complex AI developments
                into actionable insights. &ldquo;People don&rsquo;t
                need another hype piece,&rdquo; he says. &ldquo;They
                need to know what&rsquo;s real, what works, and how
                to apply it to their specific situation.&rdquo;
              </p>
            </div>

            {/* Mobile: single column fallback */}
            <div className="md:hidden">
              <p
                className="text-sm leading-relaxed mb-4"
                style={{
                  fontFamily: "var(--font-crimson-pro)",
                  color: "#4a4a4a",
                  textAlign: "justify",
                }}
              >
                <span
                  className="float-left mr-2 leading-[0.8]"
                  style={{
                    fontFamily: "var(--font-old-standard)",
                    fontSize: "3.8rem",
                    fontWeight: 700,
                    color: "#8b0000",
                    marginTop: "0.05em",
                  }}
                >
                  I
                </span>
                n the rapidly shifting landscape of artificial intelligence,
                few practitioners manage to straddle the divide between deep
                technical expertise and practical business acumen. Methkal
                is one such figure &mdash; a software engineer whose passion
                for AI has led him to build products, consult for businesses,
                and publish a newsletter that reaches a growing community
                of technologists and entrepreneurs alike.
              </p>
              <p
                className="text-sm leading-relaxed mb-4"
                style={{
                  fontFamily: "var(--font-crimson-pro)",
                  color: "#4a4a4a",
                  textAlign: "justify",
                }}
              >
                His journey began not in the boardroom but at the command
                line, writing code, debugging neural networks, and
                experimenting with the nascent frameworks that would
                later power a revolution. Today, that fascination has
                matured into a multi-faceted career spanning consultancy,
                product development, and thought leadership through his
                widely-read newsletter.
              </p>
            </div>
          </div>

          {/* Sidebar pull quote */}
          <div
            className="md:w-56 flex-shrink-0 mt-6 md:mt-0 md:border-l md:pl-6"
            style={{ borderColor: "#d4c5a9" }}
          >
            <div
              className="border-t-2 border-b-2 py-4 my-2"
              style={{ borderColor: "#8b0000" }}
            >
              <span
                className="block text-4xl leading-none mb-1"
                style={{
                  fontFamily: "var(--font-old-standard)",
                  color: "#8b0000",
                }}
              >
                &ldquo;
              </span>
              <p
                className="text-base leading-snug italic mb-1"
                style={{
                  fontFamily: "var(--font-crimson-pro)",
                  color: "#1a1a1a",
                }}
              >
                People don&rsquo;t need another hype piece. They need to know
                what&rsquo;s real, what works, and how to apply it.
              </p>
              <span
                className="block text-4xl leading-none text-right"
                style={{
                  fontFamily: "var(--font-old-standard)",
                  color: "#8b0000",
                }}
              >
                &rdquo;
              </span>
              <p
                className="text-[10px] uppercase tracking-[0.15em] mt-2 text-right"
                style={{
                  fontFamily: "var(--font-old-standard)",
                  color: "#4a4a4a",
                }}
              >
                &mdash; Methkal
              </p>
            </div>

            <div className="mt-4">
              <ImagePlaceholder
                label="Portrait"
                className="w-full h-40"
              />
              <p
                className="text-[10px] mt-1 italic"
                style={{
                  fontFamily: "var(--font-crimson-pro)",
                  color: "#4a4a4a",
                }}
              >
                Methkal in his workspace, surrounded by the tools of modern
                AI development. &mdash; Staff Photo
              </p>
            </div>
          </div>
        </div>

        <p
          className="text-[10px] uppercase tracking-[0.2em] mt-4 text-right"
          style={{ fontFamily: "var(--font-old-standard)", color: "#4a4a4a" }}
        >
          See PROJECTS, Page A3 &rarr;
        </p>

        <DoubleRule className="mt-6" />
      </section>

      {/* ============================================================ */}
      {/* SECTION: PROJECTS                                            */}
      {/* ============================================================ */}
      <section
        className="animate-fade-up max-w-6xl mx-auto px-4 py-8"
        style={{ animationDelay: "0.55s" }}
      >
        <SectionLabel>Technology &amp; Innovation</SectionLabel>

        <p
          className="text-[10px] uppercase tracking-[0.2em] mb-4"
          style={{ fontFamily: "var(--font-old-standard)", color: "#8b0000" }}
        >
          Continued from Page A1
        </p>

        {/* Featured Story */}
        <div className="md:flex gap-6 mb-8">
          <div className="md:w-2/3">
            <h3
              className="text-2xl md:text-3xl font-bold uppercase leading-tight mb-1"
              style={{
                fontFamily: "var(--font-old-standard)",
                color: "#1a1a1a",
              }}
            >
              <span style={{ color: "#8b0000" }}>Breaking:</span> New AI Agent
              Framework Released to Open Source Community
            </h3>
            <Byline name="Methkal" date={dateStr} />

            <ImagePlaceholder
              label="AI Agent Architecture Diagram"
              className="w-full h-48 mb-3"
            />
            <p
              className="text-[10px] mt-[-8px] mb-3 italic"
              style={{
                fontFamily: "var(--font-crimson-pro)",
                color: "#4a4a4a",
              }}
            >
              A schematic representation of the multi-agent orchestration
              system. &mdash; Technical Illustration
            </p>

            <div
              style={{
                columnCount: 2,
                columnGap: "1.5rem",
                columnRule: "1px solid #d4c5a9",
              }}
              className="hidden md:block"
            >
              <p
                className="text-sm leading-relaxed mb-3"
                style={{
                  fontFamily: "var(--font-crimson-pro)",
                  color: "#4a4a4a",
                  textAlign: "justify",
                }}
              >
                <span
                  className="float-left mr-2 leading-[0.8]"
                  style={{
                    fontFamily: "var(--font-old-standard)",
                    fontSize: "3rem",
                    fontWeight: 700,
                    color: "#8b0000",
                    marginTop: "0.05em",
                  }}
                >
                  A
                </span>
                revolutionary new framework for building autonomous AI agents
                has been released, marking a significant milestone in the field
                of applied artificial intelligence. Developed by Methkal over
                the course of several months, the framework provides developers
                with a structured approach to creating agents that can reason,
                plan, and execute complex tasks with minimal human intervention.
              </p>
              <p
                className="text-sm leading-relaxed mb-3"
                style={{
                  fontFamily: "var(--font-crimson-pro)",
                  color: "#4a4a4a",
                  textAlign: "justify",
                }}
              >
                The framework introduces a novel orchestration layer that
                allows multiple specialized agents to collaborate on tasks,
                passing context and results between them in a structured
                pipeline. Early adopters report significant improvements
                in both reliability and output quality compared to
                single-agent approaches.
              </p>
              <p
                className="text-sm leading-relaxed mb-3"
                style={{
                  fontFamily: "var(--font-crimson-pro)",
                  color: "#4a4a4a",
                  textAlign: "justify",
                }}
              >
                &ldquo;The key insight was treating agents not as
                monolithic systems but as composable units,&rdquo;
                Methkal explained in an exclusive interview.
                &ldquo;Each agent has a clear responsibility and
                communicates through well-defined interfaces.&rdquo;
              </p>
            </div>
            {/* Mobile fallback */}
            <div className="md:hidden">
              <p
                className="text-sm leading-relaxed mb-3"
                style={{
                  fontFamily: "var(--font-crimson-pro)",
                  color: "#4a4a4a",
                  textAlign: "justify",
                }}
              >
                <span
                  className="float-left mr-2 leading-[0.8]"
                  style={{
                    fontFamily: "var(--font-old-standard)",
                    fontSize: "3rem",
                    fontWeight: 700,
                    color: "#8b0000",
                    marginTop: "0.05em",
                  }}
                >
                  A
                </span>
                revolutionary new framework for building autonomous AI agents
                has been released, marking a significant milestone in the field
                of applied artificial intelligence. The framework provides
                developers with a structured approach to creating agents that
                can reason, plan, and execute complex tasks autonomously.
              </p>
            </div>
          </div>

          {/* Sidebar stories */}
          <div
            className="md:w-1/3 md:border-l md:pl-6 mt-8 md:mt-0"
            style={{ borderColor: "#d4c5a9" }}
          >
            {/* Story 2 */}
            <div className="mb-6">
              <h4
                className="text-lg font-bold uppercase leading-tight mb-1"
                style={{
                  fontFamily: "var(--font-old-standard)",
                  color: "#1a1a1a",
                }}
              >
                Intelligent Automation Platform Streamlines Business Workflows
              </h4>
              <Byline name="Methkal" date={dateStr} />
              <p
                className="text-sm leading-relaxed"
                style={{
                  fontFamily: "var(--font-crimson-pro)",
                  color: "#4a4a4a",
                  textAlign: "justify",
                }}
              >
                A new automation platform designed to identify and eliminate
                bottlenecks in enterprise workflows has entered beta testing.
                The system uses machine learning to analyze process data
                and suggest optimizations, reducing manual intervention
                by an estimated 60 percent in early trials.
              </p>
              <p
                className="text-[10px] uppercase tracking-[0.15em] mt-2"
                style={{ fontFamily: "var(--font-old-standard)", color: "#4a4a4a" }}
              >
                See AUTOMATION, Page B2 &rarr;
              </p>
            </div>

            <ThinRule className="mb-6" style={{ borderColor: "#d4c5a9" }} />

            {/* Story 3 */}
            <div className="mb-6">
              <h4
                className="text-lg font-bold uppercase leading-tight mb-1"
                style={{
                  fontFamily: "var(--font-old-standard)",
                  color: "#1a1a1a",
                }}
              >
                AI-Powered Analytics Dashboard Reveals Hidden Patterns
              </h4>
              <Byline name="Methkal" date={dateStr} />
              <p
                className="text-sm leading-relaxed"
                style={{
                  fontFamily: "var(--font-crimson-pro)",
                  color: "#4a4a4a",
                  textAlign: "justify",
                }}
              >
                An analytics tool leveraging natural language processing
                allows business users to query complex datasets using
                plain English. The dashboard automatically generates
                visualizations and identifies statistically significant
                trends, democratizing data analysis for non-technical
                stakeholders.
              </p>
              <p
                className="text-[10px] uppercase tracking-[0.15em] mt-2"
                style={{ fontFamily: "var(--font-old-standard)", color: "#4a4a4a" }}
              >
                See ANALYTICS, Page B4 &rarr;
              </p>
            </div>

            <ThinRule className="mb-6" style={{ borderColor: "#d4c5a9" }} />

            {/* Story 4 */}
            <div>
              <ImagePlaceholder
                label="RAG Pipeline Diagram"
                className="w-full h-32 mb-2"
              />
              <h4
                className="text-lg font-bold uppercase leading-tight mb-1"
                style={{
                  fontFamily: "var(--font-old-standard)",
                  color: "#1a1a1a",
                }}
              >
                Custom RAG System Delivers Enterprise-Grade Knowledge Retrieval
              </h4>
              <Byline name="Methkal" date={dateStr} />
              <p
                className="text-sm leading-relaxed"
                style={{
                  fontFamily: "var(--font-crimson-pro)",
                  color: "#4a4a4a",
                  textAlign: "justify",
                }}
              >
                A retrieval-augmented generation system built to integrate
                with existing corporate knowledge bases has demonstrated
                remarkable accuracy in answering domain-specific queries.
                The system combines vector search with intelligent
                re-ranking to surface the most relevant documents.
              </p>
            </div>
          </div>
        </div>

        {/* Additional small stories row */}
        <ThinRule className="mb-6" style={{ borderColor: "#d4c5a9" }} />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <h4
              className="text-base font-bold uppercase leading-tight mb-1"
              style={{
                fontFamily: "var(--font-old-standard)",
                color: "#1a1a1a",
              }}
            >
              Conversational AI Chatbot Deployed for Customer Support
            </h4>
            <Byline name="Methkal" date={dateStr} />
            <p
              className="text-xs leading-relaxed"
              style={{
                fontFamily: "var(--font-crimson-pro)",
                color: "#4a4a4a",
                textAlign: "justify",
              }}
            >
              A sophisticated chatbot system capable of handling complex
              multi-turn conversations has been deployed for customer
              service applications. Built on fine-tuned language models,
              it resolves 85% of inquiries without human escalation.
            </p>
          </div>

          <div
            className="md:border-l md:border-r md:px-6"
            style={{ borderColor: "#d4c5a9" }}
          >
            <h4
              className="text-base font-bold uppercase leading-tight mb-1"
              style={{
                fontFamily: "var(--font-old-standard)",
                color: "#1a1a1a",
              }}
            >
              Machine Learning Pipeline Reduces Model Training Time by 40%
            </h4>
            <Byline name="Methkal" date={dateStr} />
            <p
              className="text-xs leading-relaxed"
              style={{
                fontFamily: "var(--font-crimson-pro)",
                color: "#4a4a4a",
                textAlign: "justify",
              }}
            >
              A newly optimized ML pipeline architecture significantly
              cuts training cycles while maintaining model performance.
              The approach uses adaptive batch sizing and intelligent
              data sampling to maximize computational efficiency.
            </p>
          </div>

          <div>
            <h4
              className="text-base font-bold uppercase leading-tight mb-1"
              style={{
                fontFamily: "var(--font-old-standard)",
                color: "#1a1a1a",
              }}
            >
              Open-Source Toolkit Simplifies LLM Fine-Tuning for Small Teams
            </h4>
            <Byline name="Methkal" date={dateStr} />
            <p
              className="text-xs leading-relaxed"
              style={{
                fontFamily: "var(--font-crimson-pro)",
                color: "#4a4a4a",
                textAlign: "justify",
              }}
            >
              A developer toolkit that abstracts the complexity of
              large language model fine-tuning has been released.
              Small teams can now customize foundation models with
              as few as 100 domain-specific examples, dramatically
              lowering the barrier to entry.
            </p>
          </div>
        </div>

        <DoubleRule className="mt-8" />
      </section>

      {/* ============================================================ */}
      {/* SECTION: CLASSIFIEDS / SERVICES                              */}
      {/* ============================================================ */}
      <section
        className="animate-fade-up"
        style={{
          animationDelay: "0.7s",
          background: "linear-gradient(180deg, #d4c5a9 0%, #c9b896 100%)",
          borderTop: "3px double #1a1a1a",
          borderBottom: "3px double #1a1a1a",
        }}
      >
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="text-center mb-6">
            <DoubleRule className="mb-3" />
            <h3
              className="text-xl md:text-2xl font-bold uppercase tracking-[0.15em]"
              style={{
                fontFamily: "var(--font-old-standard)",
                color: "#1a1a1a",
              }}
            >
              Professional Services &amp; Classifieds
            </h3>
            <p
              className="text-[10px] uppercase tracking-[0.3em] mt-1"
              style={{
                fontFamily: "var(--font-old-standard)",
                color: "#4a4a4a",
              }}
            >
              Section C &bull; Advertisements &bull; Rates on Request
            </p>
            <DoubleRule className="mt-3" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2">
            <ClassifiedAd
              category="AI Consulting"
              title="AI Strategy &amp; Implementation"
              description="Comprehensive AI strategy development for businesses of all sizes. Assessment of AI readiness, identification of high-impact use cases, technology selection, roadmap planning, and hands-on implementation support. From proof-of-concept to production deployment."
            />
            <ClassifiedAd
              category="Development"
              title="Custom AI Agent Development"
              description="Bespoke autonomous AI agents tailored to your business processes. Multi-agent orchestration, tool integration, memory systems, and robust error handling. Full lifecycle development from requirements through deployment and monitoring."
            />
            <ClassifiedAd
              category="Integration"
              title="LLM Integration &amp; Fine-Tuning"
              description="Expert integration of large language models into existing applications and workflows. Custom fine-tuning on domain-specific data, prompt engineering, RAG system design, and performance optimization for production workloads."
            />
            <ClassifiedAd
              category="Automation"
              title="Workflow Automation &amp; Optimization"
              description="Intelligent process automation powered by machine learning. Identify repetitive tasks, design automated pipelines, implement monitoring and alerting. Proven track record of reducing manual effort by 40-70% across diverse industries."
            />
            <ClassifiedAd
              category="Advisory"
              title="Technical Advisory &amp; Fractional CTO"
              description="Part-time technical leadership for startups and growing companies. Architecture review, team building, technology stack decisions, code quality standards, and engineering process optimization. Flexible engagement models available."
            />
            <ClassifiedAd
              category="Training"
              title="AI Workshop &amp; Team Training"
              description="Customized training programs for engineering and product teams. Hands-on workshops covering prompt engineering, agent development, ML fundamentals, and AI product design. Remote and on-site options. Group discounts available."
            />
          </div>

          <div className="text-center mt-4">
            <p
              className="text-[10px] uppercase tracking-[0.2em]"
              style={{
                fontFamily: "var(--font-old-standard)",
                color: "#4a4a4a",
              }}
            >
              To place an advertisement, contact the classified desk &bull;
              All enquiries treated in strict confidence
            </p>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION: NEWSLETTER / SUBSCRIBE                              */}
      {/* ============================================================ */}
      <section
        className="animate-fade-up max-w-6xl mx-auto px-4 py-10"
        style={{ animationDelay: "0.85s" }}
      >
        <DoubleRule className="mb-6" />

        <div className="md:flex gap-8 items-start">
          {/* Main CTA */}
          <div className="md:w-2/3">
            <SectionLabel>Subscriptions</SectionLabel>

            <h3
              className="text-2xl md:text-3xl font-bold uppercase leading-tight mb-2"
              style={{
                fontFamily: "var(--font-old-standard)",
                color: "#1a1a1a",
              }}
            >
              Subscribe to Our Daily Dispatch
            </h3>

            <p
              className="text-sm leading-relaxed mb-4"
              style={{
                fontFamily: "var(--font-crimson-pro)",
                color: "#4a4a4a",
                textAlign: "justify",
              }}
            >
              <span
                className="float-left mr-2 leading-[0.8]"
                style={{
                  fontFamily: "var(--font-old-standard)",
                  fontSize: "3rem",
                  fontWeight: 700,
                  color: "#8b0000",
                  marginTop: "0.05em",
                }}
              >
                J
              </span>
              oin thousands of discerning readers who rely on The Methkal
              Times for their weekly intelligence briefing on artificial
              intelligence. Each edition delivers curated analysis of the
              most significant developments in AI, practical tutorials
              for builders, and strategic insights for business leaders
              navigating the technological transformation.
            </p>

            {/* Subscribe form (visual only) */}
            <div
              className="border-2 p-4 mb-4"
              style={{ borderColor: "#1a1a1a", background: "rgba(245, 241, 232, 0.6)" }}
            >
              <p
                className="text-xs uppercase tracking-[0.15em] mb-3 font-bold"
                style={{ fontFamily: "var(--font-old-standard)", color: "#1a1a1a" }}
              >
                Enter Your Particulars Below
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <div
                  className="flex-1 border px-3 py-2 text-sm"
                  style={{
                    borderColor: "#4a4a4a",
                    background: "#f5f1e8",
                    fontFamily: "var(--font-crimson-pro)",
                    color: "#999",
                  }}
                >
                  your.address@post-office.com
                </div>
                <div
                  className="px-6 py-2 text-center text-sm font-bold uppercase tracking-[0.1em] cursor-pointer transition-colors"
                  style={{
                    background: "#8b0000",
                    color: "#f5f1e8",
                    fontFamily: "var(--font-old-standard)",
                    letterSpacing: "0.1em",
                  }}
                >
                  Subscribe
                </div>
              </div>
              <p
                className="text-[10px] mt-2 italic"
                style={{
                  fontFamily: "var(--font-crimson-pro)",
                  color: "#4a4a4a",
                }}
              >
                We respect your privacy. Unsubscribe at any time. No
                advertisements, no spam, no exceptions.
              </p>
            </div>
          </div>

          {/* Sidebar: Subscriber Benefits */}
          <div
            className="md:w-1/3 md:border-l md:pl-6 mt-6 md:mt-0"
            style={{ borderColor: "#d4c5a9" }}
          >
            <div
              className="border-t-2 border-b-2 py-4"
              style={{ borderColor: "#1a1a1a" }}
            >
              <h4
                className="text-sm font-bold uppercase tracking-[0.1em] mb-3"
                style={{
                  fontFamily: "var(--font-old-standard)",
                  color: "#1a1a1a",
                }}
              >
                Subscriber Benefits
              </h4>
              <ul className="space-y-2">
                {[
                  "Weekly deep-dive analysis of AI developments",
                  "Exclusive tutorials and code walkthroughs",
                  "Early access to new project releases",
                  "Curated reading list from across the industry",
                  "Subscriber-only Q&A sessions",
                  "Archive access to all previous editions",
                ].map((benefit, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span
                      className="text-xs mt-0.5 flex-shrink-0"
                      style={{ color: "#8b0000", fontFamily: "var(--font-old-standard)" }}
                    >
                      &#9758;
                    </span>
                    <span
                      className="text-xs leading-relaxed"
                      style={{
                        fontFamily: "var(--font-crimson-pro)",
                        color: "#4a4a4a",
                      }}
                    >
                      {benefit}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-4 text-center">
              <p
                className="text-[10px] uppercase tracking-[0.2em]"
                style={{
                  fontFamily: "var(--font-old-standard)",
                  color: "#4a4a4a",
                }}
              >
                &ldquo;Indispensable reading for anyone serious about AI.&rdquo;
              </p>
              <p
                className="text-[10px] italic mt-1"
                style={{
                  fontFamily: "var(--font-crimson-pro)",
                  color: "#4a4a4a",
                }}
              >
                &mdash; A Satisfied Subscriber
              </p>
            </div>
          </div>
        </div>

        <DoubleRule className="mt-6" />
      </section>

      {/* ============================================================ */}
      {/* FOOTER                                                       */}
      {/* ============================================================ */}
      <footer
        className="animate-fade-up max-w-6xl mx-auto px-4 pt-6 pb-10"
        style={{ animationDelay: "1.0s" }}
      >
        {/* Double rule top */}
        <div className="mb-6">
          <div style={{ borderTop: "2px solid #1a1a1a", marginBottom: "3px" }} />
          <div style={{ borderTop: "2px solid #1a1a1a" }} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Index */}
          <div>
            <h4
              className="text-sm font-bold uppercase tracking-[0.1em] mb-3"
              style={{ fontFamily: "var(--font-old-standard)", color: "#1a1a1a" }}
            >
              Index
            </h4>
            <ul className="space-y-1">
              {[
                { section: "Profile", page: "A1" },
                { section: "Technology", page: "A3" },
                { section: "Classifieds", page: "C1" },
                { section: "Subscriptions", page: "D1" },
                { section: "Opinion", page: "E1" },
                { section: "Letters to the Editor", page: "E4" },
              ].map((item, i) => (
                <li
                  key={i}
                  className="flex justify-between text-xs"
                  style={{
                    fontFamily: "var(--font-crimson-pro)",
                    color: "#4a4a4a",
                    borderBottom: "1px dotted #d4c5a9",
                    paddingBottom: "2px",
                  }}
                >
                  <span>{item.section}</span>
                  <span>{item.page}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Weather (decorative) */}
          <div>
            <h4
              className="text-sm font-bold uppercase tracking-[0.1em] mb-3"
              style={{ fontFamily: "var(--font-old-standard)", color: "#1a1a1a" }}
            >
              Weather
            </h4>
            <div
              className="border p-3"
              style={{ borderColor: "#d4c5a9" }}
            >
              <p
                className="text-xs mb-1"
                style={{ fontFamily: "var(--font-crimson-pro)", color: "#4a4a4a" }}
              >
                <span className="font-bold" style={{ color: "#1a1a1a" }}>Today:</span>{" "}
                Cloudy with a chance of breakthroughs.
              </p>
              <p
                className="text-xs mb-1"
                style={{ fontFamily: "var(--font-crimson-pro)", color: "#4a4a4a" }}
              >
                <span className="font-bold" style={{ color: "#1a1a1a" }}>High:</span>{" "}
                98% model accuracy.
              </p>
              <p
                className="text-xs mb-1"
                style={{ fontFamily: "var(--font-crimson-pro)", color: "#4a4a4a" }}
              >
                <span className="font-bold" style={{ color: "#1a1a1a" }}>Low:</span>{" "}
                0.003 loss function.
              </p>
              <p
                className="text-xs"
                style={{ fontFamily: "var(--font-crimson-pro)", color: "#4a4a4a" }}
              >
                <span className="font-bold" style={{ color: "#1a1a1a" }}>
                  Forecast:
                </span>{" "}
                Continued innovation through the week.
              </p>
            </div>
          </div>

          {/* Continued on... */}
          <div>
            <h4
              className="text-sm font-bold uppercase tracking-[0.1em] mb-3"
              style={{ fontFamily: "var(--font-old-standard)", color: "#1a1a1a" }}
            >
              Corrections
            </h4>
            <p
              className="text-xs leading-relaxed mb-3"
              style={{
                fontFamily: "var(--font-crimson-pro)",
                color: "#4a4a4a",
                textAlign: "justify",
              }}
            >
              The Methkal Times is committed to accuracy. If you
              believe a factual error has been made, please contact
              the corrections desk. We take every report seriously
              and publish corrections promptly.
            </p>
            <p
              className="text-[10px] uppercase tracking-[0.15em] italic"
              style={{ fontFamily: "var(--font-old-standard)", color: "#4a4a4a" }}
            >
              Continued on Page A12...
            </p>
          </div>

          {/* Colophon */}
          <div>
            <h4
              className="text-sm font-bold uppercase tracking-[0.1em] mb-3"
              style={{ fontFamily: "var(--font-old-standard)", color: "#1a1a1a" }}
            >
              About This Edition
            </h4>
            <p
              className="text-xs leading-relaxed mb-2"
              style={{
                fontFamily: "var(--font-crimson-pro)",
                color: "#4a4a4a",
              }}
            >
              The Methkal Times is published digitally from the
              intersection of code and commerce. All articles,
              projects, and services represent the work of Methkal,
              Software Engineer &amp; AI Consultant.
            </p>
            <p
              className="text-xs leading-relaxed"
              style={{
                fontFamily: "var(--font-crimson-pro)",
                color: "#4a4a4a",
              }}
            >
              Set in Old Standard TT and Crimson Pro. Printed on
              finest digital newsprint. Distributed via hypertext
              transfer protocol.
            </p>
          </div>
        </div>

        <ThinRule className="mt-6 mb-4" style={{ borderColor: "#d4c5a9" }} />

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
          <p
            className="text-[10px] tracking-[0.15em] uppercase"
            style={{
              fontFamily: "var(--font-old-standard)",
              color: "#4a4a4a",
            }}
          >
            &copy; {today.getFullYear()} The Methkal Times. All rights reserved.
          </p>
          <p
            className="text-[10px] tracking-[0.1em]"
            style={{
              fontFamily: "var(--font-crimson-pro)",
              color: "#4a4a4a",
              fontStyle: "italic",
            }}
          >
            &ldquo;All the AI That&rsquo;s Fit to Ship&rdquo;
          </p>
          <p
            className="text-[10px] tracking-[0.15em] uppercase"
            style={{
              fontFamily: "var(--font-old-standard)",
              color: "#4a4a4a",
            }}
          >
            Newspaper Design &bull; Edition 13
          </p>
        </div>

        <div className="mt-6 text-center">
          <div className="mb-2">
            <div style={{ borderTop: "1px solid #d4c5a9" }} />
          </div>
          <p
            className="text-[10px] uppercase tracking-[0.3em]"
            style={{
              fontFamily: "var(--font-old-standard)",
              color: "#b0a080",
            }}
          >
            End of Today&rsquo;s Edition
          </p>
          <div className="flex items-center justify-center gap-3 mt-2">
            <div className="w-2 h-2" style={{ background: "#1a1a1a" }} />
            <div className="w-2 h-2" style={{ background: "#8b0000" }} />
            <div className="w-2 h-2" style={{ background: "#1a1a1a" }} />
          </div>
        </div>
      </footer>
    </div>
  );
}
