import Link from "next/link";

function Enso({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className}>
      <circle
        cx="100"
        cy="100"
        r="80"
        fill="none"
        stroke="#c45c3c"
        strokeWidth="3"
        strokeDasharray="400 100"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  );
}

function Placeholder({
  label,
  className,
}: {
  label: string;
  className?: string;
}) {
  return (
    <div
      className={`flex items-center justify-center bg-[#ebe7e0] ${className || ""}`}
    >
      <span className="text-xs tracking-[0.2em] text-[#8b7355]/50">
        {label}
      </span>
    </div>
  );
}

function VerticalText({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  return (
    <span
      className={`text-[10px] tracking-[0.5em] text-[#8b7355]/30 select-none ${className || ""}`}
      style={{ writingMode: "vertical-rl" }}
    >
      {text}
    </span>
  );
}

const projects = [
  {
    title: "AI Research Tool",
    description: "Intelligent knowledge extraction",
    year: "2025",
  },
  {
    title: "Language Model Interface",
    description: "Conversational AI framework",
    year: "2024",
  },
  {
    title: "Neural Search Engine",
    description: "Semantic understanding at scale",
    year: "2024",
  },
];

const services = [
  "AI Strategy & Architecture",
  "Machine Learning Consulting",
  "Technical Advisory",
  "AI Product Development",
];

export default function JapaneseMinimalism() {
  return (
    <div
      className="min-h-screen bg-[#f7f3ee] text-[#2c2c2c]"
      style={{ fontFamily: "var(--font-noto-serif-jp)" }}
    >
      {/* Back Link */}
      <div className="fixed top-8 left-8 z-50">
        <Link
          href="/"
          className="text-[10px] tracking-[0.3em] uppercase text-[#8b7355]/40 hover:text-[#c45c3c]/60 transition-colors duration-700"
        >
          Back
        </Link>
      </div>

      {/* ============================== */}
      {/* HERO                           */}
      {/* ============================== */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-8 overflow-hidden">
        {/* Enso circle — large, positioned off-center */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.12]">
          <Enso className="w-[600px] h-[600px] md:w-[800px] md:h-[800px]" />
        </div>

        {/* Vertical decorative text — left side */}
        <div className="absolute left-8 top-1/2 -translate-y-1/2 hidden md:block">
          <VerticalText text="SOFTWARE ENGINEER" />
        </div>

        {/* Name */}
        <div className="relative z-10 text-center animate-fade-in">
          <h1
            className="text-5xl md:text-7xl lg:text-8xl tracking-[0.3em] md:tracking-[0.5em] font-light text-[#2c2c2c]"
            style={{ fontFamily: "var(--font-zen-kaku)" }}
          >
            METHKAL
          </h1>
        </div>

        {/* Small accent enso */}
        <div className="relative z-10 mt-16 animate-fade-in [animation-delay:400ms]">
          <Enso className="w-12 h-12" />
        </div>

        {/* Role — far below, barely there */}
        <div className="relative z-10 mt-24 md:mt-32 animate-fade-in [animation-delay:800ms]">
          <p className="text-[11px] tracking-[0.4em] uppercase text-[#8b7355]/60">
            Software Engineer & AI Practitioner
          </p>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-fade-in [animation-delay:1200ms]">
          <div className="w-px h-12 bg-[#8b7355]/20" />
        </div>
      </section>

      {/* ============================== */}
      {/* ABOUT                          */}
      {/* ============================== */}
      <section className="relative py-32 md:py-48 px-8">
        <div className="max-w-3xl mx-auto relative">
          {/* Vertical decorative text — right side */}
          <div className="absolute -right-16 top-0 hidden lg:block">
            <VerticalText text="ABOUT" />
          </div>

          {/* Section marker */}
          <div className="mb-20 animate-fade-in">
            <div className="flex items-center gap-4">
              <div className="w-2 h-2 rounded-full bg-[#c45c3c]/50" />
              <span
                className="text-[10px] tracking-[0.5em] uppercase text-[#8b7355]/50"
                style={{ fontFamily: "var(--font-zen-kaku)" }}
              >
                About
              </span>
            </div>
          </div>

          {/* Content — extremely minimal */}
          <div className="animate-fade-in [animation-delay:200ms]">
            <p className="text-lg md:text-xl leading-[2.2] font-light text-[#2c2c2c]/80 max-w-xl">
              Building at the intersection of software and artificial
              intelligence. Finding clarity through simplicity.
            </p>
          </div>

          <div className="mt-16 animate-fade-in [animation-delay:400ms]">
            <p className="text-sm leading-[2.4] text-[#8b7355]/70 max-w-md">
              I believe the most elegant solutions emerge from deep
              understanding and patient craft. Each project is an exercise in
              restraint — finding the essential, discarding the rest.
            </p>
          </div>

          {/* Thin line separator */}
          <div className="mt-24 animate-fade-in [animation-delay:600ms]">
            <div className="w-16 h-px bg-[#d4cfc7]" />
          </div>
        </div>
      </section>

      {/* ============================== */}
      {/* PROJECTS                       */}
      {/* ============================== */}
      <section className="relative py-32 md:py-48 px-8">
        <div className="max-w-4xl mx-auto relative">
          {/* Vertical decorative text */}
          <div className="absolute -left-16 top-0 hidden lg:block">
            <VerticalText text="SELECTED WORKS" />
          </div>

          {/* Section marker */}
          <div className="mb-24 animate-fade-in">
            <div className="flex items-center gap-4">
              <div className="w-2 h-2 rounded-full bg-[#c45c3c]/50" />
              <span
                className="text-[10px] tracking-[0.5em] uppercase text-[#8b7355]/50"
                style={{ fontFamily: "var(--font-zen-kaku)" }}
              >
                Projects
              </span>
            </div>
          </div>

          {/* Project cards — barely there */}
          <div className="space-y-0">
            {projects.map((project, i) => (
              <div
                key={project.title}
                className="animate-fade-in border-t border-[#d4cfc7]/50 py-14 md:py-20 group"
                style={{ animationDelay: `${200 + i * 200}ms` }}
              >
                <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-6">
                  {/* Title */}
                  <h3
                    className="text-lg md:text-xl tracking-[0.15em] font-light group-hover:text-[#c45c3c]/70 transition-colors duration-700"
                    style={{ fontFamily: "var(--font-zen-kaku)" }}
                  >
                    {project.title}
                  </h3>

                  {/* Meta */}
                  <div className="flex items-baseline gap-8">
                    <p className="text-xs tracking-[0.15em] text-[#8b7355]/50">
                      {project.description}
                    </p>
                    <span className="text-[10px] tracking-[0.3em] text-[#d4cfc7]">
                      {project.year}
                    </span>
                  </div>
                </div>
              </div>
            ))}
            {/* Final border */}
            <div className="border-t border-[#d4cfc7]/50" />
          </div>

          {/* Enso decoration — subtle */}
          <div className="mt-24 flex justify-end animate-fade-in [animation-delay:1000ms]">
            <Enso className="w-16 h-16 opacity-30" />
          </div>
        </div>
      </section>

      {/* ============================== */}
      {/* SERVICES                       */}
      {/* ============================== */}
      <section className="relative py-32 md:py-48 px-8">
        <div className="max-w-3xl mx-auto relative">
          {/* Vertical decorative text */}
          <div className="absolute -right-16 top-0 hidden lg:block">
            <VerticalText text="CONSULTANCY" />
          </div>

          {/* Section marker */}
          <div className="mb-24 animate-fade-in">
            <div className="flex items-center gap-4">
              <div className="w-2 h-2 rounded-full bg-[#c45c3c]/50" />
              <span
                className="text-[10px] tracking-[0.5em] uppercase text-[#8b7355]/50"
                style={{ fontFamily: "var(--font-zen-kaku)" }}
              >
                Services
              </span>
            </div>
          </div>

          {/* Service list — vertical, generous spacing, vermillion dots */}
          <div className="space-y-0">
            {services.map((service, i) => (
              <div
                key={service}
                className="animate-fade-in py-8 md:py-10"
                style={{ animationDelay: `${200 + i * 150}ms` }}
              >
                <div className="flex items-center gap-6">
                  {/* Vermillion dot marker */}
                  <div className="w-1.5 h-1.5 rounded-full bg-[#c45c3c]/60 shrink-0" />

                  <span
                    className="text-base md:text-lg tracking-[0.1em] font-light text-[#2c2c2c]/70"
                    style={{ fontFamily: "var(--font-zen-kaku)" }}
                  >
                    {service}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Thin line */}
          <div className="mt-20 animate-fade-in [animation-delay:800ms]">
            <div className="w-16 h-px bg-[#d4cfc7]" />
          </div>
        </div>
      </section>

      {/* ============================== */}
      {/* NEWSLETTER                     */}
      {/* ============================== */}
      <section className="relative py-32 md:py-48 px-8">
        <div className="max-w-2xl mx-auto relative">
          {/* Vertical decorative text */}
          <div className="absolute -left-16 top-0 hidden lg:block">
            <VerticalText text="NEWSLETTER" />
          </div>

          {/* Section marker */}
          <div className="mb-20 animate-fade-in">
            <div className="flex items-center gap-4">
              <div className="w-2 h-2 rounded-full bg-[#c45c3c]/50" />
              <span
                className="text-[10px] tracking-[0.5em] uppercase text-[#8b7355]/50"
                style={{ fontFamily: "var(--font-zen-kaku)" }}
              >
                Newsletter
              </span>
            </div>
          </div>

          {/* Quiet introduction */}
          <div className="animate-fade-in [animation-delay:200ms]">
            <p className="text-sm leading-[2.2] text-[#8b7355]/60 max-w-sm">
              Occasional reflections on AI, engineering, and the pursuit of
              simplicity.
            </p>
          </div>

          {/* Input — single line, minimal */}
          <div className="mt-16 animate-fade-in [animation-delay:400ms]">
            <div className="flex items-end gap-6 max-w-md">
              <div className="flex-1">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="w-full bg-transparent border-b border-[#d4cfc7] pb-3 text-sm tracking-[0.1em] text-[#2c2c2c]/70 placeholder:text-[#d4cfc7] focus:outline-none focus:border-[#c45c3c]/40 transition-colors duration-700"
                  style={{ fontFamily: "var(--font-noto-serif-jp)" }}
                />
              </div>
              <button
                className="text-[10px] tracking-[0.4em] uppercase text-[#8b7355]/50 hover:text-[#c45c3c]/70 transition-colors duration-700 pb-3"
                style={{ fontFamily: "var(--font-zen-kaku)" }}
              >
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ============================== */}
      {/* CONTACT                        */}
      {/* ============================== */}
      <section className="relative py-32 md:py-48 px-8">
        <div className="max-w-3xl mx-auto relative">
          {/* Vertical decorative text */}
          <div className="absolute -right-16 top-0 hidden lg:block">
            <VerticalText text="CONTACT" />
          </div>

          {/* Section marker */}
          <div className="mb-24 animate-fade-in">
            <div className="flex items-center gap-4">
              <div className="w-2 h-2 rounded-full bg-[#c45c3c]/50" />
              <span
                className="text-[10px] tracking-[0.5em] uppercase text-[#8b7355]/50"
                style={{ fontFamily: "var(--font-zen-kaku)" }}
              >
                Contact
              </span>
            </div>
          </div>

          {/* Contact — almost empty, zen-like */}
          <div className="animate-fade-in [animation-delay:200ms]">
            <p className="text-sm leading-[2.4] text-[#8b7355]/60 max-w-xs">
              For inquiries and collaborations.
            </p>
          </div>

          <div className="mt-16 space-y-8 animate-fade-in [animation-delay:400ms]">
            <a
              href="mailto:hello@methkal.dev"
              className="block text-base tracking-[0.15em] font-light text-[#2c2c2c]/60 hover:text-[#c45c3c]/70 transition-colors duration-700"
              style={{ fontFamily: "var(--font-zen-kaku)" }}
            >
              hello@methkal.dev
            </a>

            <div className="flex gap-12 pt-4">
              <a
                href="#"
                className="text-[10px] tracking-[0.4em] uppercase text-[#8b7355]/40 hover:text-[#c45c3c]/60 transition-colors duration-700"
              >
                GitHub
              </a>
              <a
                href="#"
                className="text-[10px] tracking-[0.4em] uppercase text-[#8b7355]/40 hover:text-[#c45c3c]/60 transition-colors duration-700"
              >
                LinkedIn
              </a>
              <a
                href="#"
                className="text-[10px] tracking-[0.4em] uppercase text-[#8b7355]/40 hover:text-[#c45c3c]/60 transition-colors duration-700"
              >
                Twitter
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ============================== */}
      {/* FOOTER                         */}
      {/* ============================== */}
      <footer className="py-24 md:py-32 px-8">
        <div className="max-w-3xl mx-auto">
          {/* Thin top border */}
          <div className="border-t border-[#d4cfc7]/30 pt-16" />

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
            {/* Enso */}
            <Enso className="w-10 h-10 opacity-25" />

            {/* Copyright — barely visible */}
            <p className="text-[10px] tracking-[0.3em] text-[#d4cfc7]">
              &copy; {new Date().getFullYear()} Methkal
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
