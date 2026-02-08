import Link from "next/link";

function Placeholder({ label, className }: { label: string; className?: string }) {
  return (
    <div className={`flex items-center justify-center border-2 border-black bg-[#f0f0f0] ${className || ""}`}>
      <span className="text-xs uppercase tracking-widest text-black/40 font-mono">[{label}]</span>
    </div>
  );
}

function SectionNumber({ n }: { n: string }) {
  return (
    <span
      className="text-[120px] leading-none font-black text-black/5 select-none absolute -top-6 -left-2 pointer-events-none"
      style={{ fontFamily: "var(--font-space-mono)" }}
      aria-hidden="true"
    >
      {n}
    </span>
  );
}

export default function BrutalistPage() {
  return (
    <div
      className="min-h-screen bg-white text-black selection:bg-[#FF4500] selection:text-white"
      style={{ fontFamily: "var(--font-jetbrains-mono)" }}
    >
      {/* ============================================= */}
      {/* BACK LINK                                     */}
      {/* ============================================= */}
      <div className="border-b-2 border-black px-4 py-2">
        <Link
          href="/"
          className="text-xs uppercase tracking-widest hover:text-[#FF4500] transition-colors"
          style={{ fontFamily: "var(--font-space-mono)" }}
        >
          &larr; Back to versions
        </Link>
      </div>

      {/* ============================================= */}
      {/* HERO / NAV                                    */}
      {/* ============================================= */}
      <header className="border-b-2 border-black">
        {/* Navigation */}
        <nav className="border-b-2 border-black px-4 py-3 flex flex-wrap items-center justify-between gap-4">
          <span
            className="text-sm uppercase tracking-[0.3em] font-bold"
            style={{ fontFamily: "var(--font-space-mono)" }}
          >
            Methkal.dev
          </span>
          <div className="flex flex-wrap gap-6">
            {["about", "projects", "services", "newsletter", "contact"].map(
              (item) => (
                <a
                  key={item}
                  href={`#${item}`}
                  className="text-xs uppercase tracking-widest hover:text-[#FF4500] hover:line-through transition-colors"
                  style={{ fontFamily: "var(--font-space-mono)" }}
                >
                  {item}
                </a>
              )
            )}
          </div>
        </nav>

        {/* Hero content */}
        <div className="grid grid-cols-1 md:grid-cols-12 border-b-0">
          {/* Left: Name block */}
          <div className="md:col-span-8 border-r-0 md:border-r-2 border-black p-6 md:p-12">
            <h1
              className="text-[clamp(4rem,15vw,12rem)] leading-[0.85] font-black uppercase tracking-tighter"
              style={{ fontFamily: "var(--font-space-mono)" }}
            >
              Meth
              <br />
              <span className="text-[#FF4500]">kal</span>
            </h1>
            <div className="mt-6 border-t-2 border-black pt-4">
              <p
                className="text-sm md:text-base uppercase tracking-[0.2em]"
                style={{ fontFamily: "var(--font-space-mono)" }}
              >
                Software Engineer // AI Consultant
              </p>
            </div>
          </div>

          {/* Right: Status block */}
          <div className="md:col-span-4 p-6 md:p-8 flex flex-col justify-between border-t-2 md:border-t-0 border-black">
            <div>
              <p className="text-[10px] uppercase tracking-[0.4em] text-black/40 mb-2">
                Status
              </p>
              <p
                className="text-sm uppercase tracking-widest"
                style={{ fontFamily: "var(--font-space-mono)" }}
              >
                Available for
                <br />
                consulting &amp;
                <br />
                collaboration
              </p>
            </div>
            <div className="mt-8">
              <p className="text-[10px] uppercase tracking-[0.4em] text-black/40 mb-2">
                Location
              </p>
              <p
                className="text-sm uppercase tracking-widest"
                style={{ fontFamily: "var(--font-space-mono)" }}
              >
                Remote // Worldwide
              </p>
            </div>
            <div className="mt-8">
              <p className="text-[10px] uppercase tracking-[0.4em] text-black/40 mb-2">
                Focus
              </p>
              <p
                className="text-sm uppercase tracking-widest"
                style={{ fontFamily: "var(--font-space-mono)" }}
              >
                Artificial
                <br />
                Intelligence
              </p>
            </div>
          </div>
        </div>

        {/* Marquee-style ticker */}
        <div className="border-t-2 border-black bg-black text-white py-2 overflow-hidden">
          <p
            className="text-[10px] uppercase tracking-[0.6em] whitespace-nowrap animate-pulse text-center"
            style={{ fontFamily: "var(--font-space-mono)" }}
          >
            Building the future with AI &mdash; One project at a time &mdash;
            Building the future with AI &mdash; One project at a time &mdash;
            Building the future with AI &mdash; One project at a time
          </p>
        </div>
      </header>

      {/* ============================================= */}
      {/* ABOUT                                         */}
      {/* ============================================= */}
      <section id="about" className="border-b-2 border-black">
        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Section label */}
          <div className="md:col-span-3 border-r-0 md:border-r-2 border-b-2 md:border-b-0 border-black p-6 md:p-8 relative overflow-hidden">
            <SectionNumber n="01" />
            <h2
              className="text-3xl md:text-4xl font-black uppercase tracking-tighter relative z-10"
              style={{ fontFamily: "var(--font-space-mono)" }}
            >
              About
            </h2>
            <div className="mt-4 w-16 h-[2px] bg-[#FF4500]" />
          </div>

          {/* Content */}
          <div className="md:col-span-5 border-r-0 md:border-r-2 border-b-2 md:border-b-0 border-black p-6 md:p-8">
            <p className="text-sm leading-relaxed mb-6">
              I&apos;m Methkal &mdash; a software engineer who wakes up every
              morning thinking about how AI can reshape the way we build, work,
              and create. I don&apos;t just follow the hype; I ship products,
              break things, and rebuild them better.
            </p>
            <p className="text-sm leading-relaxed mb-6">
              My work sits at the intersection of engineering and artificial
              intelligence. I build AI-powered tools and products from the
              ground up, and I help businesses figure out how to actually
              integrate AI into their workflows &mdash; not as a buzzword, but
              as infrastructure.
            </p>
            <p className="text-sm leading-relaxed">
              When I&apos;m not coding, I write a newsletter breaking down
              AI developments for engineers and founders who want signal, not
              noise. I believe the best way to understand AI is to build with
              it, and that&apos;s exactly what I do &mdash; every single day.
            </p>
          </div>

          {/* Side info */}
          <div className="md:col-span-4 p-6 md:p-8">
            <div className="mb-8">
              <p className="text-[10px] uppercase tracking-[0.4em] text-black/40 mb-3">
                Core Stack
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  "Python",
                  "TypeScript",
                  "Next.js",
                  "LangChain",
                  "OpenAI",
                  "PostgreSQL",
                  "RAG",
                  "Fine-tuning",
                  "Agents",
                ].map((tech) => (
                  <span
                    key={tech}
                    className="text-[10px] uppercase tracking-widest border-2 border-black px-2 py-1"
                    style={{ fontFamily: "var(--font-space-mono)" }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            <div className="mb-8">
              <p className="text-[10px] uppercase tracking-[0.4em] text-black/40 mb-3">
                Years of Experience
              </p>
              <p
                className="text-5xl font-black"
                style={{ fontFamily: "var(--font-space-mono)" }}
              >
                5+
              </p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.4em] text-black/40 mb-3">
                Projects Shipped
              </p>
              <p
                className="text-5xl font-black"
                style={{ fontFamily: "var(--font-space-mono)" }}
              >
                20+
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================= */}
      {/* PROJECTS                                      */}
      {/* ============================================= */}
      <section id="projects" className="border-b-2 border-black">
        {/* Section header */}
        <div className="border-b-2 border-black p-6 md:p-8 relative overflow-hidden">
          <SectionNumber n="02" />
          <div className="flex flex-wrap items-end justify-between gap-4 relative z-10">
            <h2
              className="text-3xl md:text-4xl font-black uppercase tracking-tighter"
              style={{ fontFamily: "var(--font-space-mono)" }}
            >
              Projects
            </h2>
            <p className="text-[10px] uppercase tracking-[0.4em] text-black/40">
              Selected works &mdash; AI-powered products
            </p>
          </div>
          <div className="mt-4 w-16 h-[2px] bg-[#FF4500]" />
        </div>

        {/* Project cards */}
        <div className="grid grid-cols-1 md:grid-cols-3">
          {/* Project 1 */}
          <div className="border-b-2 md:border-b-0 md:border-r-2 border-black">
            <Placeholder label="Project 01 Screenshot" className="h-56 md:h-64" />
            <div className="p-6 border-t-2 border-black">
              <p className="text-[10px] uppercase tracking-[0.4em] text-black/40 mb-2">
                01 // AI Agent
              </p>
              <h3
                className="text-lg font-black uppercase tracking-tight mb-3"
                style={{ fontFamily: "var(--font-space-mono)" }}
              >
                AutoResearch
              </h3>
              <p className="text-xs leading-relaxed mb-4">
                An autonomous AI agent that ingests research papers, extracts
                key insights, and generates comprehensive literature reviews.
                Built with LangChain, GPT-4, and a custom RAG pipeline for
                maximum accuracy.
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {["LangChain", "RAG", "GPT-4"].map((t) => (
                  <span
                    key={t}
                    className="text-[9px] uppercase tracking-widest border border-black px-2 py-0.5"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <a
                href="#"
                className="text-[10px] uppercase tracking-[0.3em] border-b-2 border-[#FF4500] text-[#FF4500] hover:bg-[#FF4500] hover:text-white transition-colors pb-0.5"
                style={{ fontFamily: "var(--font-space-mono)" }}
              >
                View Project &rarr;
              </a>
            </div>
          </div>

          {/* Project 2 */}
          <div className="border-b-2 md:border-b-0 md:border-r-2 border-black">
            <Placeholder label="Project 02 Screenshot" className="h-56 md:h-64" />
            <div className="p-6 border-t-2 border-black">
              <p className="text-[10px] uppercase tracking-[0.4em] text-black/40 mb-2">
                02 // SaaS Platform
              </p>
              <h3
                className="text-lg font-black uppercase tracking-tight mb-3"
                style={{ fontFamily: "var(--font-space-mono)" }}
              >
                PromptForge
              </h3>
              <p className="text-xs leading-relaxed mb-4">
                A prompt engineering platform that helps teams version, test,
                and optimize their LLM prompts at scale. Features A/B testing,
                analytics dashboards, and team collaboration tools for
                enterprise prompt management.
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {["Next.js", "OpenAI", "Postgres"].map((t) => (
                  <span
                    key={t}
                    className="text-[9px] uppercase tracking-widest border border-black px-2 py-0.5"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <a
                href="#"
                className="text-[10px] uppercase tracking-[0.3em] border-b-2 border-[#FF4500] text-[#FF4500] hover:bg-[#FF4500] hover:text-white transition-colors pb-0.5"
                style={{ fontFamily: "var(--font-space-mono)" }}
              >
                View Project &rarr;
              </a>
            </div>
          </div>

          {/* Project 3 */}
          <div>
            <Placeholder label="Project 03 Screenshot" className="h-56 md:h-64" />
            <div className="p-6 border-t-2 border-black">
              <p className="text-[10px] uppercase tracking-[0.4em] text-black/40 mb-2">
                03 // Developer Tool
              </p>
              <h3
                className="text-lg font-black uppercase tracking-tight mb-3"
                style={{ fontFamily: "var(--font-space-mono)" }}
              >
                CodeLens AI
              </h3>
              <p className="text-xs leading-relaxed mb-4">
                An AI-powered code review assistant that plugs into your CI/CD
                pipeline, catches bugs before they ship, suggests refactors,
                and auto-generates documentation. Supports 12+ languages with
                fine-tuned models.
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {["Python", "Fine-tuning", "CI/CD"].map((t) => (
                  <span
                    key={t}
                    className="text-[9px] uppercase tracking-widest border border-black px-2 py-0.5"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <a
                href="#"
                className="text-[10px] uppercase tracking-[0.3em] border-b-2 border-[#FF4500] text-[#FF4500] hover:bg-[#FF4500] hover:text-white transition-colors pb-0.5"
                style={{ fontFamily: "var(--font-space-mono)" }}
              >
                View Project &rarr;
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================= */}
      {/* SERVICES                                      */}
      {/* ============================================= */}
      <section id="services" className="border-b-2 border-black">
        {/* Section header */}
        <div className="border-b-2 border-black p-6 md:p-8 relative overflow-hidden">
          <SectionNumber n="03" />
          <div className="flex flex-wrap items-end justify-between gap-4 relative z-10">
            <h2
              className="text-3xl md:text-4xl font-black uppercase tracking-tighter"
              style={{ fontFamily: "var(--font-space-mono)" }}
            >
              Services
            </h2>
            <p className="text-[10px] uppercase tracking-[0.4em] text-black/40">
              What I can do for you
            </p>
          </div>
          <div className="mt-4 w-16 h-[2px] bg-[#FF4500]" />
        </div>

        {/* Service grid */}
        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Service 1 */}
          <div className="border-b-2 md:border-r-2 border-black p-6 md:p-8 relative group hover:bg-black hover:text-white transition-colors">
            <div className="flex items-start justify-between mb-6">
              <span
                className="text-6xl font-black text-black/10 group-hover:text-white/10 leading-none"
                style={{ fontFamily: "var(--font-space-mono)" }}
              >
                01
              </span>
              <span className="text-[10px] uppercase tracking-[0.3em] text-black/40 group-hover:text-white/40 mt-2">
                Strategy
              </span>
            </div>
            <h3
              className="text-xl font-black uppercase tracking-tight mb-4"
              style={{ fontFamily: "var(--font-space-mono)" }}
            >
              AI Strategy
              <br />
              Consulting
            </h3>
            <p className="text-xs leading-relaxed mb-6">
              I help businesses cut through the AI noise and build a practical
              roadmap. We&apos;ll identify where AI creates real value in your
              operations, evaluate build-vs-buy decisions, and design an
              implementation strategy that actually ships. No slide decks full
              of buzzwords &mdash; just actionable plans.
            </p>
            <div className="w-full h-[2px] bg-[#FF4500]" />
          </div>

          {/* Service 2 */}
          <div className="border-b-2 border-black p-6 md:p-8 relative group hover:bg-black hover:text-white transition-colors">
            <div className="flex items-start justify-between mb-6">
              <span
                className="text-6xl font-black text-black/10 group-hover:text-white/10 leading-none"
                style={{ fontFamily: "var(--font-space-mono)" }}
              >
                02
              </span>
              <span className="text-[10px] uppercase tracking-[0.3em] text-black/40 group-hover:text-white/40 mt-2">
                Development
              </span>
            </div>
            <h3
              className="text-xl font-black uppercase tracking-tight mb-4"
              style={{ fontFamily: "var(--font-space-mono)" }}
            >
              Custom AI
              <br />
              Development
            </h3>
            <p className="text-xs leading-relaxed mb-6">
              From concept to production-grade AI product. I architect and build
              custom LLM applications, RAG systems, AI agents, and intelligent
              automation tools. Full-stack development with a focus on
              reliability, performance, and maintainability. Your product, built
              right from day one.
            </p>
            <div className="w-full h-[2px] bg-[#FF4500]" />
          </div>

          {/* Service 3 */}
          <div className="border-b-2 md:border-b-0 md:border-r-2 border-black p-6 md:p-8 relative group hover:bg-black hover:text-white transition-colors">
            <div className="flex items-start justify-between mb-6">
              <span
                className="text-6xl font-black text-black/10 group-hover:text-white/10 leading-none"
                style={{ fontFamily: "var(--font-space-mono)" }}
              >
                03
              </span>
              <span className="text-[10px] uppercase tracking-[0.3em] text-black/40 group-hover:text-white/40 mt-2">
                Integration
              </span>
            </div>
            <h3
              className="text-xl font-black uppercase tracking-tight mb-4"
              style={{ fontFamily: "var(--font-space-mono)" }}
            >
              AI Integration
              <br />
              &amp; Automation
            </h3>
            <p className="text-xs leading-relaxed mb-6">
              Already have systems in place? I plug AI into your existing stack.
              Whether it&apos;s adding intelligent search to your app, automating
              repetitive workflows with LLMs, or building internal tools that
              make your team 10x more productive &mdash; I make the integration
              seamless.
            </p>
            <div className="w-full h-[2px] bg-[#FF4500]" />
          </div>

          {/* Service 4 */}
          <div className="p-6 md:p-8 relative group hover:bg-black hover:text-white transition-colors">
            <div className="flex items-start justify-between mb-6">
              <span
                className="text-6xl font-black text-black/10 group-hover:text-white/10 leading-none"
                style={{ fontFamily: "var(--font-space-mono)" }}
              >
                04
              </span>
              <span className="text-[10px] uppercase tracking-[0.3em] text-black/40 group-hover:text-white/40 mt-2">
                Education
              </span>
            </div>
            <h3
              className="text-xl font-black uppercase tracking-tight mb-4"
              style={{ fontFamily: "var(--font-space-mono)" }}
            >
              AI Training
              <br />
              &amp; Workshops
            </h3>
            <p className="text-xs leading-relaxed mb-6">
              Level up your team&apos;s AI capabilities. I run hands-on workshops
              covering prompt engineering, building with LLM APIs, RAG
              architectures, and AI product development. Custom-tailored to your
              team&apos;s skill level and your company&apos;s specific use cases.
              No theory overload &mdash; just skills they&apos;ll use on Monday.
            </p>
            <div className="w-full h-[2px] bg-[#FF4500]" />
          </div>
        </div>
      </section>

      {/* ============================================= */}
      {/* NEWSLETTER                                    */}
      {/* ============================================= */}
      <section id="newsletter" className="border-b-2 border-black">
        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Left section label */}
          <div className="md:col-span-4 border-r-0 md:border-r-2 border-b-2 md:border-b-0 border-black p-6 md:p-8 bg-black text-white relative overflow-hidden">
            <SectionNumber n="04" />
            <h2
              className="text-3xl md:text-4xl font-black uppercase tracking-tighter relative z-10 mb-4"
              style={{ fontFamily: "var(--font-space-mono)" }}
            >
              News
              <br />
              letter
            </h2>
            <div className="w-16 h-[2px] bg-[#FF4500] mb-6" />
            <p className="text-xs leading-relaxed text-white/60">
              No spam. No fluff. Just raw, unfiltered insights on AI
              engineering, product building, and what&apos;s actually worth
              paying attention to in the AI space. Delivered straight to your
              inbox.
            </p>
          </div>

          {/* Right signup area */}
          <div className="md:col-span-8 p-6 md:p-12 flex flex-col justify-center">
            <p
              className="text-2xl md:text-3xl font-black uppercase tracking-tight mb-2"
              style={{ fontFamily: "var(--font-space-mono)" }}
            >
              Get the signal.
            </p>
            <p
              className="text-2xl md:text-3xl font-black uppercase tracking-tight mb-2 text-[#FF4500]"
              style={{ fontFamily: "var(--font-space-mono)" }}
            >
              Skip the noise.
            </p>
            <p className="text-xs text-black/40 uppercase tracking-widest mb-8">
              Weekly AI insights for engineers &amp; founders
            </p>

            {/* Email form (non-functional) */}
            <div className="flex flex-col sm:flex-row gap-0">
              <input
                type="email"
                placeholder="YOUR@EMAIL.COM"
                className="flex-1 border-2 border-black px-4 py-3 text-sm uppercase tracking-widest bg-white placeholder:text-black/30 focus:outline-none focus:border-[#FF4500]"
                style={{ fontFamily: "var(--font-space-mono)" }}
                readOnly
              />
              <button
                type="button"
                className="border-2 border-black border-l-0 sm:border-l-0 border-t-0 sm:border-t-2 bg-black text-white px-6 py-3 text-sm uppercase tracking-widest hover:bg-[#FF4500] transition-colors cursor-pointer"
                style={{ fontFamily: "var(--font-space-mono)" }}
              >
                Subscribe &rarr;
              </button>
            </div>

            <p className="text-[10px] uppercase tracking-[0.3em] text-black/30 mt-4">
              Join 2,000+ readers &mdash; Unsubscribe anytime
            </p>
          </div>
        </div>
      </section>

      {/* ============================================= */}
      {/* CONTACT                                       */}
      {/* ============================================= */}
      <section id="contact" className="border-b-2 border-black">
        {/* Section header */}
        <div className="border-b-2 border-black p-6 md:p-8 relative overflow-hidden">
          <SectionNumber n="05" />
          <div className="flex flex-wrap items-end justify-between gap-4 relative z-10">
            <h2
              className="text-3xl md:text-4xl font-black uppercase tracking-tighter"
              style={{ fontFamily: "var(--font-space-mono)" }}
            >
              Contact
            </h2>
            <p className="text-[10px] uppercase tracking-[0.4em] text-black/40">
              Let&apos;s build something together
            </p>
          </div>
          <div className="mt-4 w-16 h-[2px] bg-[#FF4500]" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* CTA */}
          <div className="md:col-span-7 border-r-0 md:border-r-2 border-b-2 md:border-b-0 border-black p-6 md:p-12">
            <p
              className="text-3xl md:text-5xl font-black uppercase tracking-tighter leading-tight mb-6"
              style={{ fontFamily: "var(--font-space-mono)" }}
            >
              Got an AI
              <br />
              project?
              <br />
              <span className="text-[#FF4500]">Let&apos;s talk.</span>
            </p>
            <p className="text-sm leading-relaxed mb-8 max-w-md">
              Whether you need a full AI product built, strategic consulting,
              or just want to bounce ideas off someone who lives and breathes
              this stuff &mdash; I&apos;m here. Drop me a line.
            </p>
            <a
              href="mailto:hello@methkal.dev"
              className="inline-block border-2 border-black bg-black text-white px-8 py-4 text-sm uppercase tracking-widest hover:bg-[#FF4500] hover:border-[#FF4500] transition-colors"
              style={{ fontFamily: "var(--font-space-mono)" }}
            >
              hello@methkal.dev
            </a>
          </div>

          {/* Social + info */}
          <div className="md:col-span-5 p-6 md:p-8">
            <div className="mb-10">
              <p className="text-[10px] uppercase tracking-[0.4em] text-black/40 mb-4">
                Elsewhere on the internet
              </p>
              <div className="space-y-0">
                {[
                  { name: "GitHub", handle: "@methkal" },
                  { name: "X / Twitter", handle: "@methkal" },
                  { name: "LinkedIn", handle: "/in/methkal" },
                  { name: "YouTube", handle: "@methkal" },
                ].map((social) => (
                  <a
                    key={social.name}
                    href="#"
                    className="flex items-center justify-between border-b-2 border-black py-3 hover:bg-black hover:text-white hover:px-3 transition-all group"
                  >
                    <span
                      className="text-xs uppercase tracking-widest"
                      style={{ fontFamily: "var(--font-space-mono)" }}
                    >
                      {social.name}
                    </span>
                    <span className="text-[10px] text-black/40 group-hover:text-white/40 tracking-wider">
                      {social.handle}
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <div className="mb-10">
              <p className="text-[10px] uppercase tracking-[0.4em] text-black/40 mb-3">
                Response Time
              </p>
              <p
                className="text-2xl font-black"
                style={{ fontFamily: "var(--font-space-mono)" }}
              >
                &lt; 24 HRS
              </p>
            </div>

            <div>
              <p className="text-[10px] uppercase tracking-[0.4em] text-black/40 mb-3">
                Preferred Contact
              </p>
              <p
                className="text-sm uppercase tracking-widest"
                style={{ fontFamily: "var(--font-space-mono)" }}
              >
                Email &gt; DM &gt; Carrier Pigeon
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================= */}
      {/* FOOTER                                        */}
      {/* ============================================= */}
      <footer className="bg-black text-white">
        <div className="grid grid-cols-1 md:grid-cols-12 border-b border-white/10">
          <div className="md:col-span-6 border-r-0 md:border-r border-white/10 p-6 md:p-8">
            <p
              className="text-4xl md:text-5xl font-black uppercase tracking-tighter"
              style={{ fontFamily: "var(--font-space-mono)" }}
            >
              METHKAL<span className="text-[#FF4500]">.</span>
            </p>
          </div>
          <div className="md:col-span-3 border-r-0 md:border-r border-white/10 p-6 md:p-8">
            <p className="text-[10px] uppercase tracking-[0.4em] text-white/30 mb-3">
              Built With
            </p>
            <p
              className="text-xs uppercase tracking-widest"
              style={{ fontFamily: "var(--font-space-mono)" }}
            >
              Next.js
              <br />
              Tailwind CSS
              <br />
              Stubbornness
            </p>
          </div>
          <div className="md:col-span-3 p-6 md:p-8">
            <p className="text-[10px] uppercase tracking-[0.4em] text-white/30 mb-3">
              Philosophy
            </p>
            <p
              className="text-xs uppercase tracking-widest"
              style={{ fontFamily: "var(--font-space-mono)" }}
            >
              Form follows
              <br />
              function.
              <br />
              Always.
            </p>
          </div>
        </div>
        <div className="px-6 md:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <p className="text-[10px] uppercase tracking-[0.4em] text-white/30">
            &copy; {new Date().getFullYear()} Methkal. All rights reserved.
          </p>
          <p className="text-[10px] uppercase tracking-[0.4em] text-white/30">
            No cookies. No tracking. Just code.
          </p>
          <a
            href="#"
            className="text-[10px] uppercase tracking-[0.4em] text-white/30 hover:text-[#FF4500] transition-colors"
            style={{ fontFamily: "var(--font-space-mono)" }}
          >
            Back to top &uarr;
          </a>
        </div>
      </footer>
    </div>
  );
}
