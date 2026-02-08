import Link from "next/link";

/* ──────────────────────────────────────────────
   Decorative Shape Components
   ────────────────────────────────────────────── */

function Circle({
  color,
  size,
  className,
  style,
}: {
  color: string;
  size: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={`absolute rounded-full ${className || ""}`}
      style={{ width: size, height: size, backgroundColor: color, ...style }}
    />
  );
}

function Triangle({
  color,
  size,
  className,
  style,
}: {
  color: string;
  size: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={`absolute ${className || ""}`}
      style={{
        width: 0,
        height: 0,
        borderLeft: `${size / 2}px solid transparent`,
        borderRight: `${size / 2}px solid transparent`,
        borderBottom: `${size}px solid ${color}`,
        ...style,
      }}
    />
  );
}

function Squiggle({
  color,
  className,
  style,
}: {
  color: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      className={`absolute ${className || ""}`}
      width="60"
      height="20"
      viewBox="0 0 60 20"
      fill="none"
      style={style}
    >
      <path
        d="M0 10 Q10 0 20 10 Q30 20 40 10 Q50 0 60 10"
        stroke={color}
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Cross({
  color,
  size,
  className,
  style,
}: {
  color: string;
  size: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div className={`absolute ${className || ""}`} style={{ width: size, height: size, ...style }}>
      <div
        className="absolute top-1/2 left-0 -translate-y-1/2 rounded-full"
        style={{ width: size, height: size * 0.22, backgroundColor: color }}
      />
      <div
        className="absolute left-1/2 top-0 -translate-x-1/2 rounded-full"
        style={{ width: size * 0.22, height: size, backgroundColor: color }}
      />
    </div>
  );
}

function Diamond({
  color,
  size,
  className,
  style,
}: {
  color: string;
  size: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={`absolute rotate-45 ${className || ""}`}
      style={{ width: size, height: size, backgroundColor: color, ...style }}
    />
  );
}

/* ──────────────────────────────────────────────
   Image Placeholder
   ────────────────────────────────────────────── */

function Placeholder({
  label,
  className,
}: {
  label: string;
  className?: string;
}) {
  return (
    <div
      className={`flex items-center justify-center bg-[#FFE66D] rounded-2xl border-3 border-dashed border-[#2C3E50] ${className || ""}`}
    >
      <span className="text-sm font-bold text-[#2C3E50]">{label}</span>
    </div>
  );
}

/* ──────────────────────────────────────────────
   Main Page
   ────────────────────────────────────────────── */

export default function MemphisPage() {
  const fredoka = { fontFamily: "var(--font-fredoka)" };
  const outfit = { fontFamily: "var(--font-outfit)" };

  const projects = [
    {
      title: "AI Copilot Studio",
      desc: "A drag-and-drop builder for creating custom AI assistants. Ship smarter workflows in minutes, not weeks.",
      bg: "#FF6B6B",
      text: "#fff",
      border: "#2C3E50",
    },
    {
      title: "Prompt Playground",
      desc: "An interactive sandbox for testing, refining, and sharing LLM prompts with real-time streaming output.",
      bg: "#4ECDC4",
      text: "#2C3E50",
      border: "#2C3E50",
    },
    {
      title: "DataPipe AI",
      desc: "Intelligent data pipelines that auto-clean, transform, and label datasets using multi-model orchestration.",
      bg: "#FFE66D",
      text: "#2C3E50",
      border: "#FF6B6B",
    },
    {
      title: "Voice Agent Kit",
      desc: "Open-source toolkit for building conversational voice agents with real-time speech-to-speech capabilities.",
      bg: "#FF69B4",
      text: "#fff",
      border: "#2C3E50",
    },
  ];

  const services = [
    { label: "AI Strategy Consulting", bg: "#FF6B6B", text: "#fff" },
    { label: "LLM Fine-Tuning", bg: "#4ECDC4", text: "#2C3E50" },
    { label: "RAG Architecture", bg: "#FFE66D", text: "#2C3E50" },
    { label: "AI Agent Development", bg: "#FF69B4", text: "#fff" },
    { label: "ML Ops & Deployment", bg: "#45B7D1", text: "#fff" },
    { label: "Technical Workshops", bg: "#2C3E50", text: "#FFE66D" },
    { label: "Prompt Engineering", bg: "#FF6B6B", text: "#fff" },
    { label: "AI Product Reviews", bg: "#4ECDC4", text: "#2C3E50" },
  ];

  return (
    <div className="min-h-screen overflow-hidden" style={outfit}>
      {/* ─── BACK LINK ─── */}
      <div className="fixed top-4 left-4 z-50">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#2C3E50] text-[#FFE66D] text-sm font-bold hover:scale-110 hover:rotate-[-3deg] transition-all duration-200 border-3 border-[#FFE66D] shadow-[3px_3px_0_#FF6B6B]"
          style={fredoka}
        >
          <span className="text-lg">&larr;</span> Back
        </Link>
      </div>

      {/* ══════════════════════════════════════════
          SECTION 1 — HERO
          ══════════════════════════════════════════ */}
      <section className="relative min-h-screen flex items-center justify-center bg-[#f8f8f8] overflow-hidden px-6">
        {/* Scattered shapes */}
        <Circle color="#FF6B6B" size={80} className="top-12 left-[8%] animate-float opacity-70" />
        <Triangle color="#4ECDC4" size={60} className="top-24 right-[12%] animate-float opacity-60" style={{ animationDelay: "1s" } as React.CSSProperties} />
        <Circle color="#FFE66D" size={40} className="bottom-32 left-[15%] animate-float opacity-80" style={{ animationDelay: "2s" } as React.CSSProperties} />
        <Squiggle color="#FF69B4" className="top-40 left-[30%] animate-wave opacity-60" />
        <Diamond color="#45B7D1" size={30} className="bottom-20 right-[20%] animate-float opacity-50" style={{ animationDelay: "3s" } as React.CSSProperties} />
        <Cross color="#FF6B6B" size={35} className="top-[60%] left-[5%] animate-wave opacity-40" style={{ animationDelay: "1.5s" } as React.CSSProperties} />
        <Triangle color="#FFE66D" size={45} className="bottom-44 right-[8%] animate-float opacity-50" style={{ animationDelay: "0.5s" } as React.CSSProperties} />
        <Circle color="#FF69B4" size={20} className="top-[30%] right-[30%] animate-float" style={{ animationDelay: "2.5s" } as React.CSSProperties} />
        <Squiggle color="#4ECDC4" className="bottom-60 right-[35%] animate-wave opacity-50" style={{ animationDelay: "1s" } as React.CSSProperties} />

        {/* Big zigzag line across the top */}
        <svg className="absolute top-0 left-0 w-full h-8 opacity-30" viewBox="0 0 1200 30" preserveAspectRatio="none">
          <path
            d="M0 15 L30 0 L60 15 L90 0 L120 15 L150 0 L180 15 L210 0 L240 15 L270 0 L300 15 L330 0 L360 15 L390 0 L420 15 L450 0 L480 15 L510 0 L540 15 L570 0 L600 15 L630 0 L660 15 L690 0 L720 15 L750 0 L780 15 L810 0 L840 15 L870 0 L900 15 L930 0 L960 15 L990 0 L1020 15 L1050 0 L1080 15 L1110 0 L1140 15 L1170 0 L1200 15"
            stroke="#FF6B6B"
            strokeWidth="3"
            fill="none"
          />
        </svg>

        <div className="text-center relative z-10 animate-bounce-in">
          <p
            className="text-lg md:text-xl text-[#FF69B4] font-bold tracking-widest uppercase mb-4"
            style={fredoka}
          >
            Hey there! I&apos;m
          </p>

          <h1
            className="text-7xl md:text-9xl font-bold leading-none mb-2"
            style={fredoka}
          >
            <span className="text-[#FF6B6B]">M</span>
            <span className="text-[#4ECDC4]">e</span>
            <span className="text-[#FFE66D]">t</span>
            <span className="text-[#FF69B4]">h</span>
            <span className="text-[#45B7D1]">k</span>
            <span className="text-[#FF6B6B]">a</span>
            <span className="text-[#4ECDC4]">l</span>
          </h1>

          {/* Wavy underline */}
          <svg className="mx-auto mb-6" width="280" height="20" viewBox="0 0 280 20">
            <path
              d="M0 10 Q35 0 70 10 Q105 20 140 10 Q175 0 210 10 Q245 20 280 10"
              stroke="#FFE66D"
              strokeWidth="4"
              fill="none"
              strokeLinecap="round"
              className="animate-wave"
            />
          </svg>

          <p
            className="text-xl md:text-2xl text-[#2C3E50] max-w-xl mx-auto leading-relaxed"
            style={outfit}
          >
            Software Engineer &bull; AI Enthusiast &bull; Builder of cool things
            <br />
            <span className="text-[#FF6B6B] font-bold">Making AI fun &amp; accessible!</span>
          </p>

          <div className="flex flex-wrap justify-center gap-4 mt-10">
            <a
              href="#projects"
              className="px-8 py-3 bg-[#FF6B6B] text-white rounded-full font-bold text-lg border-3 border-[#2C3E50] shadow-[4px_4px_0_#2C3E50] hover:shadow-[6px_6px_0_#2C3E50] hover:scale-105 hover:rotate-1 transition-all duration-200"
              style={fredoka}
            >
              See My Work
            </a>
            <a
              href="#contact"
              className="px-8 py-3 bg-[#FFE66D] text-[#2C3E50] rounded-full font-bold text-lg border-3 border-[#2C3E50] shadow-[4px_4px_0_#FF6B6B] hover:shadow-[6px_6px_0_#FF6B6B] hover:scale-105 hover:rotate-[-1deg] transition-all duration-200"
              style={fredoka}
            >
              Let&apos;s Talk!
            </a>
          </div>
        </div>

        {/* Bottom zigzag */}
        <svg className="absolute bottom-0 left-0 w-full h-8 opacity-30" viewBox="0 0 1200 30" preserveAspectRatio="none">
          <path
            d="M0 15 L30 30 L60 15 L90 30 L120 15 L150 30 L180 15 L210 30 L240 15 L270 30 L300 15 L330 30 L360 15 L390 30 L420 15 L450 30 L480 15 L510 30 L540 15 L570 30 L600 15 L630 30 L660 15 L690 30 L720 15 L750 30 L780 15 L810 30 L840 15 L870 30 L900 15 L930 30 L960 15 L990 30 L1020 15 L1050 30 L1080 15 L1110 30 L1140 15 L1170 30 L1200 15"
            stroke="#4ECDC4"
            strokeWidth="3"
            fill="none"
          />
        </svg>
      </section>

      {/* ══════════════════════════════════════════
          SECTION 2 — ABOUT
          ══════════════════════════════════════════ */}
      <section className="relative bg-[#4ECDC4] py-24 px-6 overflow-hidden">
        <Circle color="#FFE66D" size={100} className="top-[-20px] right-[10%] animate-float opacity-50" />
        <Triangle color="#FF6B6B" size={50} className="bottom-12 left-[5%] animate-float opacity-60" style={{ animationDelay: "1s" } as React.CSSProperties} />
        <Cross color="#fff" size={40} className="top-20 left-[85%] animate-wave opacity-30" />
        <Diamond color="#FF69B4" size={25} className="bottom-28 right-[15%] animate-float opacity-40" style={{ animationDelay: "2s" } as React.CSSProperties} />

        <div className="max-w-4xl mx-auto">
          <h2
            className="text-5xl md:text-6xl font-bold text-white mb-12 text-center animate-bounce-in"
            style={fredoka}
          >
            About Me
            <span className="text-[#FFE66D]">!</span>
          </h2>

          <div className="bg-white rounded-3xl border-4 border-dashed border-[#2C3E50] p-8 md:p-12 shadow-[8px_8px_0_#2C3E50] animate-bounce-in relative">
            <Circle color="#FF6B6B" size={15} className="top-4 right-4" />
            <Circle color="#FFE66D" size={15} className="top-4 right-10" />
            <Circle color="#4ECDC4" size={15} className="top-4 right-16" />

            <div className="flex flex-col md:flex-row gap-8 items-center">
              <Placeholder label="Photo" className="w-48 h-48 shrink-0" />

              <div>
                <h3
                  className="text-2xl font-bold text-[#FF6B6B] mb-3"
                  style={fredoka}
                >
                  Hi, I&apos;m Methkal!
                </h3>
                <p className="text-[#2C3E50] text-lg leading-relaxed mb-4" style={outfit}>
                  I&apos;m a software engineer who fell head-over-heels in love with artificial intelligence.
                  By day, I help companies navigate the wild world of AI through consulting and hands-on
                  engineering. By night, I&apos;m building tools, writing about breakthroughs in my newsletter,
                  and generally geeking out over what machines can learn.
                </p>
                <p className="text-[#2C3E50] text-lg leading-relaxed" style={outfit}>
                  My mission? Make AI approachable, useful, and dare I say it &mdash;{" "}
                  <span className="font-bold text-[#FF69B4] underline decoration-wavy decoration-[#FFE66D]">
                    fun
                  </span>
                  . Whether it&apos;s fine-tuning models, architecting RAG systems, or prototyping
                  the next big thing, I bring curiosity and craft to everything I build.
                </p>
              </div>
            </div>

            {/* Fun stat bubbles */}
            <div className="flex flex-wrap gap-4 mt-8 justify-center">
              {[
                { num: "5+", label: "Years in AI", bg: "#FF6B6B" },
                { num: "20+", label: "Projects Shipped", bg: "#4ECDC4" },
                { num: "1K+", label: "Newsletter Readers", bg: "#FFE66D" },
                { num: "10+", label: "Happy Clients", bg: "#FF69B4" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="flex flex-col items-center px-6 py-4 rounded-2xl border-3 border-[#2C3E50] shadow-[3px_3px_0_#2C3E50] hover:scale-110 hover:rotate-2 transition-all duration-200 cursor-default"
                  style={{ backgroundColor: stat.bg }}
                >
                  <span className="text-2xl font-bold text-white" style={fredoka}>
                    {stat.num}
                  </span>
                  <span className="text-xs font-bold text-white/90" style={outfit}>
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          SECTION 3 — PROJECTS
          ══════════════════════════════════════════ */}
      <section
        id="projects"
        className="relative bg-[#f8f8f8] py-24 px-6 overflow-hidden"
      >
        <Circle color="#4ECDC4" size={70} className="top-16 left-[3%] animate-float opacity-40" />
        <Squiggle color="#FF6B6B" className="top-28 right-[8%] animate-wave opacity-50" />
        <Triangle color="#FFE66D" size={55} className="bottom-20 left-[10%] animate-float opacity-40" style={{ animationDelay: "1.5s" } as React.CSSProperties} />
        <Cross color="#FF69B4" size={30} className="bottom-40 right-[5%] animate-wave opacity-30" style={{ animationDelay: "2s" } as React.CSSProperties} />
        <Diamond color="#45B7D1" size={20} className="top-[50%] right-[2%] animate-float opacity-30" />

        <div className="max-w-5xl mx-auto">
          <h2
            className="text-5xl md:text-6xl font-bold text-[#2C3E50] mb-4 text-center animate-bounce-in"
            style={fredoka}
          >
            Cool Stuff I&apos;ve Built
          </h2>
          <p className="text-center text-[#2C3E50]/70 text-lg mb-14 max-w-lg mx-auto" style={outfit}>
            Each project is a new adventure. Here are some of my favourites!
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, i) => (
              <div
                key={project.title}
                className="rounded-3xl border-4 p-8 shadow-[6px_6px_0_#2C3E50] hover:shadow-[10px_10px_0_#2C3E50] hover:scale-[1.02] hover:rotate-[0.5deg] transition-all duration-200 relative overflow-hidden group"
                style={{
                  backgroundColor: project.bg,
                  borderColor: project.border,
                  animationDelay: `${i * 0.15}s`,
                }}
              >
                {/* Decorative corner shape */}
                <div
                  className="absolute top-3 right-3 w-8 h-8 rounded-full opacity-30 group-hover:scale-150 transition-transform duration-300"
                  style={{ backgroundColor: project.text === "#fff" ? "rgba(255,255,255,0.3)" : "rgba(0,0,0,0.1)" }}
                />

                <Placeholder label="Screenshot" className="w-full h-40 mb-5 !bg-white/20 !border-white/40" />

                <h3
                  className="text-2xl font-bold mb-2"
                  style={{ ...fredoka, color: project.text }}
                >
                  {project.title}
                </h3>
                <p
                  className="text-base leading-relaxed opacity-90"
                  style={{ ...outfit, color: project.text }}
                >
                  {project.desc}
                </p>

                <div className="mt-5">
                  <span
                    className="inline-block px-5 py-2 rounded-full font-bold text-sm border-2 hover:scale-105 transition-transform duration-200 cursor-pointer"
                    style={{
                      backgroundColor: project.text === "#fff" ? "rgba(255,255,255,0.25)" : "rgba(0,0,0,0.08)",
                      borderColor: project.text === "#fff" ? "rgba(255,255,255,0.5)" : "rgba(0,0,0,0.15)",
                      color: project.text,
                      ...fredoka,
                    }}
                  >
                    View Project &rarr;
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          SECTION 4 — SERVICES
          ══════════════════════════════════════════ */}
      <section className="relative bg-[#FF69B4] py-24 px-6 overflow-hidden">
        <Circle color="#fff" size={90} className="top-10 right-[5%] animate-float opacity-20" />
        <Triangle color="#FFE66D" size={50} className="top-32 left-[8%] animate-float opacity-40" style={{ animationDelay: "1s" } as React.CSSProperties} />
        <Squiggle color="#fff" className="bottom-16 left-[20%] animate-wave opacity-30" />
        <Diamond color="#4ECDC4" size={28} className="bottom-24 right-[12%] animate-float opacity-30" style={{ animationDelay: "2s" } as React.CSSProperties} />

        <div className="max-w-4xl mx-auto text-center">
          <h2
            className="text-5xl md:text-6xl font-bold text-white mb-4 animate-bounce-in"
            style={fredoka}
          >
            How I Can Help
          </h2>
          <p className="text-white/80 text-lg mb-14 max-w-lg mx-auto" style={outfit}>
            Need an AI brain on your team? Here&apos;s what I bring to the table.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            {services.map((svc, i) => (
              <div
                key={svc.label}
                className="px-7 py-4 rounded-full font-bold text-lg border-3 border-[#2C3E50] shadow-[4px_4px_0_#2C3E50] hover:shadow-[6px_6px_0_#2C3E50] hover:scale-110 hover:rotate-[-2deg] transition-all duration-200 cursor-default animate-bounce-in"
                style={{
                  backgroundColor: svc.bg,
                  color: svc.text,
                  animationDelay: `${i * 0.1}s`,
                  ...fredoka,
                }}
              >
                {svc.label}
              </div>
            ))}
          </div>

          <div className="mt-16 bg-white/20 backdrop-blur-sm rounded-3xl border-3 border-dashed border-white p-8 max-w-xl mx-auto">
            <p className="text-white text-xl font-bold mb-2" style={fredoka}>
              Custom project in mind?
            </p>
            <p className="text-white/80 mb-6" style={outfit}>
              I love tackling unique challenges. Tell me what you&apos;re building and let&apos;s brainstorm together.
            </p>
            <a
              href="#contact"
              className="inline-block px-8 py-3 bg-[#FFE66D] text-[#2C3E50] rounded-full font-bold text-lg border-3 border-[#2C3E50] shadow-[4px_4px_0_#2C3E50] hover:shadow-[6px_6px_0_#2C3E50] hover:scale-105 transition-all duration-200"
              style={fredoka}
            >
              Start a Conversation
            </a>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          SECTION 5 — NEWSLETTER
          ══════════════════════════════════════════ */}
      <section className="relative bg-[#FFE66D] py-24 px-6 overflow-hidden">
        <Circle color="#FF6B6B" size={60} className="top-8 left-[6%] animate-float opacity-50" />
        <Triangle color="#4ECDC4" size={40} className="bottom-12 right-[8%] animate-float opacity-40" style={{ animationDelay: "1s" } as React.CSSProperties} />
        <Cross color="#FF69B4" size={35} className="top-20 right-[25%] animate-wave opacity-30" />
        <Squiggle color="#2C3E50" className="bottom-20 left-[30%] animate-wave opacity-20" style={{ animationDelay: "2s" } as React.CSSProperties} />
        <Diamond color="#FF6B6B" size={22} className="top-[40%] left-[2%] animate-float opacity-30" style={{ animationDelay: "1.5s" } as React.CSSProperties} />

        <div className="max-w-2xl mx-auto text-center">
          <div
            className="inline-block px-5 py-2 bg-[#FF6B6B] text-white rounded-full font-bold text-sm mb-6 border-2 border-[#2C3E50] shadow-[3px_3px_0_#2C3E50] animate-wave"
            style={fredoka}
          >
            FREE &bull; WEEKLY &bull; NO SPAM
          </div>

          <h2
            className="text-5xl md:text-6xl font-bold text-[#2C3E50] mb-4 animate-bounce-in"
            style={fredoka}
          >
            Join the Fun!
          </h2>
          <p className="text-[#2C3E50]/80 text-lg mb-10" style={outfit}>
            Get the latest AI tips, project breakdowns, and behind-the-scenes stories
            delivered straight to your inbox every week. No boring stuff &mdash; promise!
          </p>

          <div className="bg-white rounded-2xl border-4 border-[#2C3E50] p-6 shadow-[6px_6px_0_#FF6B6B] max-w-md mx-auto">
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 px-5 py-3 rounded-full border-3 border-[#2C3E50] text-[#2C3E50] font-medium placeholder:text-[#2C3E50]/40 focus:outline-none focus:border-[#FF6B6B] transition-colors"
                style={outfit}
              />
              <button
                className="px-6 py-3 bg-[#FF6B6B] text-white rounded-full font-bold border-3 border-[#2C3E50] shadow-[3px_3px_0_#2C3E50] hover:shadow-[5px_5px_0_#2C3E50] hover:scale-105 transition-all duration-200 whitespace-nowrap"
                style={fredoka}
              >
                Subscribe!
              </button>
            </div>
            <p className="text-xs text-[#2C3E50]/50 mt-3" style={outfit}>
              Join 1,000+ readers. Unsubscribe anytime. Your data is safe with me!
            </p>
          </div>

          {/* Fun testimonial bubbles */}
          <div className="flex flex-wrap justify-center gap-4 mt-12">
            {[
              { quote: "Best AI newsletter out there!", author: "Sarah K." },
              { quote: "Always learn something new.", author: "James T." },
              { quote: "Fun AND informative. Rare combo!", author: "Priya M." },
            ].map((t) => (
              <div
                key={t.author}
                className="bg-white rounded-2xl border-3 border-[#2C3E50] px-5 py-3 shadow-[3px_3px_0_#4ECDC4] hover:scale-105 hover:rotate-1 transition-all duration-200"
              >
                <p className="text-sm text-[#2C3E50] font-medium" style={outfit}>
                  &ldquo;{t.quote}&rdquo;
                </p>
                <p className="text-xs text-[#FF6B6B] font-bold mt-1" style={fredoka}>
                  &mdash; {t.author}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          SECTION 6 — CONTACT / FOOTER
          ══════════════════════════════════════════ */}
      <section
        id="contact"
        className="relative bg-[#2C3E50] py-24 px-6 overflow-hidden"
      >
        <Circle color="#FF6B6B" size={70} className="top-12 left-[7%] animate-float opacity-30" />
        <Triangle color="#4ECDC4" size={50} className="top-20 right-[10%] animate-float opacity-25" style={{ animationDelay: "1.5s" } as React.CSSProperties} />
        <Squiggle color="#FFE66D" className="bottom-32 left-[15%] animate-wave opacity-20" />
        <Circle color="#FF69B4" size={30} className="bottom-16 right-[20%] animate-float opacity-20" style={{ animationDelay: "2s" } as React.CSSProperties} />
        <Diamond color="#45B7D1" size={24} className="top-[50%] right-[3%] animate-float opacity-20" style={{ animationDelay: "1s" } as React.CSSProperties} />
        <Cross color="#FFE66D" size={28} className="top-40 left-[40%] animate-wave opacity-15" />

        <div className="max-w-3xl mx-auto text-center relative z-10">
          <h2
            className="text-5xl md:text-7xl font-bold text-white mb-4 animate-bounce-in"
            style={fredoka}
          >
            Let&apos;s{" "}
            <span className="text-[#FFE66D]">Build</span>{" "}
            <span className="text-[#FF6B6B]">Something</span>{" "}
            <span className="text-[#4ECDC4]">Amazing!</span>
          </h2>

          {/* Wavy underline */}
          <svg className="mx-auto mb-8" width="200" height="16" viewBox="0 0 200 16">
            <path
              d="M0 8 Q25 0 50 8 Q75 16 100 8 Q125 0 150 8 Q175 16 200 8"
              stroke="#FF69B4"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
              className="animate-wave"
            />
          </svg>

          <p className="text-white/70 text-lg mb-12 max-w-lg mx-auto" style={outfit}>
            Whether you have a wild AI idea, need consulting, or just want to chat about
            the future of technology &mdash; I&apos;d love to hear from you!
          </p>

          <div className="flex flex-wrap justify-center gap-5 mb-16">
            {[
              { label: "Email Me", bg: "#FF6B6B", href: "mailto:hello@methkal.dev" },
              { label: "Twitter/X", bg: "#45B7D1", href: "#" },
              { label: "GitHub", bg: "#4ECDC4", href: "#" },
              { label: "LinkedIn", bg: "#FF69B4", href: "#" },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="px-7 py-3 rounded-full font-bold text-white text-lg border-3 border-white/30 shadow-[4px_4px_0_rgba(255,255,255,0.15)] hover:shadow-[6px_6px_0_rgba(255,255,255,0.25)] hover:scale-110 hover:rotate-[-2deg] transition-all duration-200"
                style={{ backgroundColor: link.bg, ...fredoka }}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Dotted divider */}
          <div className="border-t-3 border-dotted border-white/20 pt-8">
            <div className="flex flex-wrap justify-center items-center gap-3 mb-4">
              {["#FF6B6B", "#4ECDC4", "#FFE66D", "#FF69B4", "#45B7D1"].map((c) => (
                <div
                  key={c}
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
            <p className="text-white/40 text-sm" style={outfit}>
              Designed with maximum fun energy by{" "}
              <span className="text-[#FFE66D] font-bold" style={fredoka}>
                Methkal
              </span>{" "}
              &bull; {new Date().getFullYear()}
            </p>
            <p className="text-white/25 text-xs mt-2" style={outfit}>
              Built with Next.js, Tailwind CSS, and a whole lot of joy.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
