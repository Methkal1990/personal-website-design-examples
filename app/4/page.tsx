import Link from "next/link";

/* ---------- Placeholder ---------- */
function Placeholder({ label, className }: { label: string; className?: string }) {
  return (
    <div className={`flex items-center justify-center bg-[#e8dfd0] rounded-3xl ${className || ""}`}>
      <span className="text-sm text-[#8b6914]/60">{label}</span>
    </div>
  );
}

/* ---------- Decorative Leaf SVG ---------- */
function Leaf({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <path
        d="M32 4C32 4 8 20 8 40C8 52 18 60 32 60C46 60 56 52 56 40C56 20 32 4 32 4Z"
        fill="currentColor"
        opacity="0.15"
      />
      <path
        d="M32 12V52"
        stroke="currentColor"
        strokeWidth="1.5"
        opacity="0.25"
      />
      <path
        d="M32 24C26 20 18 22 16 28"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.2"
        fill="none"
      />
      <path
        d="M32 34C38 30 46 32 48 38"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.2"
        fill="none"
      />
    </svg>
  );
}

/* ---------- Small branch / sprout ---------- */
function Sprout({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <path
        d="M24 44V20"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.3"
      />
      <path
        d="M24 28C18 22 10 24 10 30C16 30 22 26 24 28Z"
        fill="currentColor"
        opacity="0.15"
      />
      <path
        d="M24 20C30 14 38 16 38 22C32 22 26 18 24 20Z"
        fill="currentColor"
        opacity="0.15"
      />
    </svg>
  );
}

/* ---------- Wavy Section Divider ---------- */
function WaveDivider({ flip, color }: { flip?: boolean; color: string }) {
  return (
    <div className={`w-full overflow-hidden leading-[0] ${flip ? "rotate-180" : ""}`}>
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="w-full h-16 md:h-20"
      >
        <path
          d="M0,60 C240,120 480,0 720,60 C960,120 1200,0 1440,60 L1440,120 L0,120 Z"
          fill={color}
        />
      </svg>
    </div>
  );
}

/* ---------- Data ---------- */
const projects = [
  {
    title: "AI Growth Engine",
    description:
      "An intelligent platform that helps businesses nurture their AI strategy from seed to full bloom. Automated pipelines, smart recommendations, organic growth.",
    tags: ["AI", "Strategy", "Automation"],
  },
  {
    title: "Neural Garden",
    description:
      "A visual playground for exploring neural network architectures. Watch models grow and evolve in real-time with beautiful, nature-inspired visualizations.",
    tags: ["ML", "Visualization", "Education"],
  },
  {
    title: "Rooted Analytics",
    description:
      "Deep-rooted data analytics tool that uncovers hidden patterns beneath the surface. Built for teams that want grounded, actionable insights.",
    tags: ["Analytics", "Data", "Dashboards"],
  },
];

const services = [
  {
    title: "AI Strategy Consulting",
    description:
      "I help companies plant the right seeds for their AI journey. From initial assessment to full roadmap, we grow your capabilities organically.",
    icon: "M12 3C7.03 3 3 7.03 3 12s4.03 9 9 9 9-4.03 9-9-4.03-9-9-9zm0 2c1.66 0 3.14.69 4.22 1.78L12 11V5z",
  },
  {
    title: "Technical Architecture",
    description:
      "Designing robust, well-rooted systems that stand the test of time. Clean architecture that branches out naturally as your product grows.",
    icon: "M3 13h2v-2H3v2zm4 8h2v-6H7v6zm4-4h2V3h-2v14zm4-6h2v-4h-2v4zm4 10h2V9h-2v12z",
  },
  {
    title: "AI Workshops & Training",
    description:
      "Cultivating knowledge within your team. Hands-on workshops on LLMs, RAG systems, and AI engineering best practices that help your people flourish.",
    icon: "M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71L12 2z",
  },
  {
    title: "Product Development",
    description:
      "From seedling idea to full-grown product. I build AI-powered applications with care, ensuring every feature is thoughtfully crafted and deeply rooted.",
    icon: "M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 14l-5-5 1.41-1.41L12 14.17l7.59-7.59L21 8l-9 9z",
  },
];

/* ============================== PAGE ============================== */
export default function OrganicPage() {
  return (
    <div className="min-h-screen bg-[#f4f1eb] text-[#2d5016] overflow-hidden">
      {/* ---- Back link ---- */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-[#5c3d12]/70 hover:text-[#2d5016] transition-colors"
          style={{ fontFamily: "var(--font-nunito)" }}
        >
          <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Back to versions
        </Link>
      </nav>

      {/* =========================================================
          HERO
      ========================================================= */}
      <section className="relative min-h-screen flex items-center justify-center px-6 pt-20 pb-0">
        {/* Background blobs */}
        <div
          className="absolute top-20 left-10 w-72 h-72 bg-[#3a7d44]/10 animate-float"
          style={{ borderRadius: "30% 70% 70% 30% / 30% 30% 70% 70%" }}
          aria-hidden="true"
        />
        <div
          className="absolute bottom-32 right-12 w-56 h-56 bg-[#8b6914]/10 animate-float"
          style={{
            borderRadius: "60% 40% 30% 70% / 60% 30% 70% 40%",
            animationDelay: "2s",
          }}
          aria-hidden="true"
        />
        <div
          className="absolute top-1/3 right-1/4 w-40 h-40 bg-[#2d5016]/5 animate-float"
          style={{
            borderRadius: "40% 60% 55% 45% / 55% 45% 60% 40%",
            animationDelay: "4s",
          }}
          aria-hidden="true"
        />

        {/* Decorative leaves */}
        <Leaf
          className="absolute top-28 right-20 w-16 h-16 text-[#3a7d44] animate-float"
          style={{ animationDelay: "1s" }}
        />
        <Sprout
          className="absolute bottom-40 left-16 w-12 h-12 text-[#2d5016] animate-float"
          style={{ animationDelay: "3s" }}
        />
        <Leaf
          className="absolute top-1/2 left-1/4 w-10 h-10 text-[#8b6914] rotate-45 animate-float"
          style={{ animationDelay: "5s" }}
        />

        {/* Hero content */}
        <div className="relative z-10 text-center max-w-3xl">
          <div className="mb-6">
            <span
              className="inline-block text-lg text-[#8b6914] mb-2"
              style={{ fontFamily: "var(--font-caveat)" }}
            >
              Hello, I&apos;m
            </span>
          </div>
          <h1
            className="text-7xl md:text-9xl font-bold text-[#2d5016] mb-6 leading-tight"
            style={{ fontFamily: "var(--font-caveat)" }}
          >
            Methkal
          </h1>
          <p
            className="text-xl md:text-2xl text-[#5c3d12]/80 mb-4 leading-relaxed max-w-xl mx-auto"
            style={{ fontFamily: "var(--font-nunito)" }}
          >
            Software engineer cultivating the future with{" "}
            <span className="text-[#3a7d44] font-semibold">AI</span>.
            Building tools, sharing knowledge, and growing ideas.
          </p>
          <p
            className="text-base text-[#8b6914]/70 mb-10"
            style={{ fontFamily: "var(--font-caveat)" }}
          >
            consultant &middot; builder &middot; writer
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="#projects"
              className="inline-block px-8 py-3 bg-[#2d5016] text-[#f4f1eb] rounded-full text-sm font-medium hover:bg-[#3a7d44] transition-colors shadow-[0_8px_30px_rgba(45,80,22,0.12)]"
              style={{ fontFamily: "var(--font-nunito)" }}
            >
              Explore my garden
            </a>
            <a
              href="#newsletter"
              className="inline-block px-8 py-3 border-2 border-[#8b6914]/40 text-[#5c3d12] rounded-full text-sm font-medium hover:border-[#8b6914] hover:bg-[#8b6914]/5 transition-colors"
              style={{ fontFamily: "var(--font-nunito)" }}
            >
              Grow with me
            </a>
          </div>
        </div>

        {/* Bottom vine decoration */}
        <svg
          className="absolute bottom-0 left-0 w-full h-24 text-[#3a7d44]/10"
          viewBox="0 0 1440 96"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 96L60 85.3C120 75 240 53 360 48C480 43 600 53 720 58.7C840 64 960 64 1080 58.7C1200 53 1320 43 1380 37.3L1440 32V96H0Z"
            fill="currentColor"
          />
        </svg>
      </section>

      {/* =========================================================
          ABOUT
      ========================================================= */}
      <section className="relative bg-[#f4f1eb] px-6 py-24 md:py-32">
        {/* Organic blob background */}
        <div
          className="absolute top-8 right-8 w-80 h-80 bg-[#3a7d44]/5"
          style={{ borderRadius: "50% 50% 40% 60% / 60% 40% 60% 40%" }}
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-12 md:gap-16">
            {/* Photo placeholder blob */}
            <div className="flex-shrink-0">
              <div
                className="w-56 h-56 md:w-64 md:h-64 overflow-hidden shadow-[0_8px_30px_rgba(45,80,22,0.12)]"
                style={{ borderRadius: "60% 40% 50% 50% / 50% 60% 40% 50%" }}
              >
                <Placeholder label="Photo" className="w-full h-full !rounded-none" />
              </div>
            </div>

            {/* Bio text */}
            <div>
              <h2
                className="text-4xl md:text-5xl text-[#2d5016] mb-6"
                style={{ fontFamily: "var(--font-caveat)" }}
              >
                A little about me
              </h2>
              <div
                className="space-y-4 text-[#5c3d12]/80 text-base leading-relaxed"
                style={{ fontFamily: "var(--font-nunito)" }}
              >
                <p>
                  I&apos;m a software engineer who fell in love with artificial intelligence and
                  never looked back. Like a garden, my career has grown organically, rooted in
                  curiosity and nurtured by endless experimentation.
                </p>
                <p>
                  I spend my days building AI-powered products, advising companies on their AI
                  strategy, and writing about the latest breakthroughs in my newsletter. Every
                  project is a seed I plant with care, watching it grow into something meaningful.
                </p>
                <p>
                  When I&apos;m not coding, you&apos;ll find me exploring new ideas, reading research papers,
                  or sketching out the architecture for the next thing I want to build. I believe
                  technology should feel as natural and intuitive as the world around us.
                </p>
              </div>

              {/* Organic tags */}
              <div className="flex flex-wrap gap-3 mt-8">
                {["AI Engineering", "LLMs", "Consulting", "Full Stack", "Open Source"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="px-4 py-1.5 bg-[#3a7d44]/10 text-[#2d5016] text-sm rounded-full"
                      style={{ fontFamily: "var(--font-nunito)" }}
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Wave divider */}
      <WaveDivider color="#e8dfd0" />

      {/* =========================================================
          PROJECTS
      ========================================================= */}
      <section id="projects" className="relative bg-[#e8dfd0] px-6 py-24 md:py-32">
        {/* Floating leaf decorations */}
        <Leaf
          className="absolute top-12 left-8 w-14 h-14 text-[#2d5016] animate-float opacity-40"
          style={{ animationDelay: "1.5s" }}
        />
        <Sprout
          className="absolute bottom-20 right-12 w-10 h-10 text-[#3a7d44] animate-float opacity-30"
          style={{ animationDelay: "3.5s" }}
        />

        <div className="relative z-10 max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <span
              className="text-[#8b6914] text-lg"
              style={{ fontFamily: "var(--font-caveat)" }}
            >
              What I&apos;ve been growing
            </span>
            <h2
              className="text-4xl md:text-6xl text-[#2d5016] mt-2"
              style={{ fontFamily: "var(--font-caveat)" }}
            >
              Projects
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {projects.map((project, i) => (
              <div
                key={project.title}
                className="bg-[#f4f1eb] p-8 shadow-[0_8px_30px_rgba(45,80,22,0.12)] hover:shadow-[0_12px_40px_rgba(45,80,22,0.18)] transition-shadow duration-300 group"
                style={{
                  borderRadius:
                    i === 0
                      ? "30% 70% 70% 30% / 30% 30% 70% 70%"
                      : i === 1
                      ? "50% 50% 40% 60% / 40% 60% 50% 50%"
                      : "70% 30% 30% 70% / 70% 70% 30% 30%",
                  padding: "2.5rem 2rem",
                }}
              >
                {/* Project image placeholder */}
                <Placeholder label={`${project.title} preview`} className="w-full h-40 mb-6" />

                {/* Leaf accent */}
                <div className="flex items-center gap-2 mb-3">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-[#3a7d44]">
                    <path
                      d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22L6.66 19.7C7.14 19.87 7.64 20 8.17 20C12.17 20 15.13 17.14 17 14.28C20 9 22 6 22 3C19 3 17 8 17 8Z"
                      fill="currentColor"
                    />
                  </svg>
                  <h3
                    className="text-xl text-[#2d5016] group-hover:text-[#3a7d44] transition-colors"
                    style={{ fontFamily: "var(--font-caveat)" }}
                  >
                    {project.title}
                  </h3>
                </div>

                <p
                  className="text-sm text-[#5c3d12]/70 leading-relaxed mb-5"
                  style={{ fontFamily: "var(--font-nunito)" }}
                >
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-3 py-1 bg-[#2d5016]/10 text-[#2d5016] rounded-full"
                      style={{ fontFamily: "var(--font-nunito)" }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Wave divider (flipped) */}
      <WaveDivider flip color="#e8dfd0" />

      {/* =========================================================
          SERVICES
      ========================================================= */}
      <section className="relative bg-[#f4f1eb] px-6 py-24 md:py-32">
        {/* Background blob */}
        <div
          className="absolute bottom-12 left-12 w-64 h-64 bg-[#8b6914]/5"
          style={{ borderRadius: "40% 60% 70% 30% / 40% 50% 60% 50%" }}
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <span
              className="text-[#8b6914] text-lg"
              style={{ fontFamily: "var(--font-caveat)" }}
            >
              How I can help
            </span>
            <h2
              className="text-4xl md:text-6xl text-[#2d5016] mt-2"
              style={{ fontFamily: "var(--font-caveat)" }}
            >
              Services
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, i) => (
              <div
                key={service.title}
                className="relative bg-[#f4f1eb] border-2 border-[#3a7d44]/15 p-8 hover:border-[#3a7d44]/30 transition-all duration-300 group shadow-[0_8px_30px_rgba(45,80,22,0.08)]"
                style={{
                  borderRadius:
                    i === 0
                      ? "50px 20px 50px 20px"
                      : i === 1
                      ? "20px 50px 20px 50px"
                      : i === 2
                      ? "40px 15px 40px 30px"
                      : "15px 40px 30px 40px",
                }}
              >
                {/* Small leaf decoration */}
                <div
                  className="absolute -top-3 -right-3 w-10 h-10 bg-[#3a7d44]/10 flex items-center justify-center"
                  style={{ borderRadius: "50% 50% 50% 0%" }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-[#3a7d44]">
                    <path
                      d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22L6.66 19.7C7.14 19.87 7.64 20 8.17 20C12.17 20 15.13 17.14 17 14.28C20 9 22 6 22 3C19 3 17 8 17 8Z"
                      fill="currentColor"
                    />
                  </svg>
                </div>

                {/* Service icon */}
                <div
                  className="w-14 h-14 bg-[#2d5016]/10 flex items-center justify-center mb-5"
                  style={{ borderRadius: "30% 70% 60% 40% / 50% 50% 50% 50%" }}
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" className="text-[#2d5016]">
                    <path d={service.icon} fill="currentColor" />
                  </svg>
                </div>

                <h3
                  className="text-2xl text-[#2d5016] mb-3 group-hover:text-[#3a7d44] transition-colors"
                  style={{ fontFamily: "var(--font-caveat)" }}
                >
                  {service.title}
                </h3>
                <p
                  className="text-sm text-[#5c3d12]/70 leading-relaxed"
                  style={{ fontFamily: "var(--font-nunito)" }}
                >
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          NEWSLETTER
      ========================================================= */}
      <section id="newsletter" className="relative bg-[#2d5016] px-6 py-24 md:py-32 overflow-hidden">
        {/* Organic blobs in dark green */}
        <div
          className="absolute top-0 right-0 w-96 h-96 bg-[#3a7d44]/20"
          style={{ borderRadius: "30% 70% 50% 50% / 50% 50% 70% 30%" }}
          aria-hidden="true"
        />
        <div
          className="absolute bottom-0 left-0 w-72 h-72 bg-[#3a7d44]/15"
          style={{ borderRadius: "60% 40% 60% 40% / 40% 60% 40% 60%" }}
          aria-hidden="true"
        />

        {/* Floating leaves */}
        <Leaf
          className="absolute top-16 left-20 w-12 h-12 text-[#f4f1eb] animate-float opacity-20"
          style={{ animationDelay: "2s" }}
        />
        <Sprout
          className="absolute bottom-16 right-24 w-14 h-14 text-[#f4f1eb] animate-float opacity-15"
          style={{ animationDelay: "4s" }}
        />

        <div className="relative z-10 max-w-2xl mx-auto text-center">
          {/* Decorative branch above title */}
          <svg
            viewBox="0 0 120 40"
            fill="none"
            className="w-24 h-10 mx-auto mb-6 text-[#8b6914]"
            aria-hidden="true"
          >
            <path
              d="M10 35C30 30 40 15 60 20C80 25 90 10 110 5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              opacity="0.5"
            />
            <circle cx="40" cy="17" r="3" fill="currentColor" opacity="0.3" />
            <circle cx="75" cy="19" r="2.5" fill="currentColor" opacity="0.3" />
            <circle cx="100" cy="8" r="2" fill="currentColor" opacity="0.3" />
          </svg>

          <h2
            className="text-4xl md:text-6xl text-[#f4f1eb] mb-4"
            style={{ fontFamily: "var(--font-caveat)" }}
          >
            Grow with me
          </h2>
          <p
            className="text-[#f4f1eb]/70 text-base md:text-lg mb-10 leading-relaxed"
            style={{ fontFamily: "var(--font-nunito)" }}
          >
            Join my newsletter where I share thoughts on AI, software engineering, and the projects
            I&apos;m nurturing. No spam, just carefully cultivated insights delivered to your inbox.
          </p>

          {/* Email signup */}
          <div
            className="flex flex-col sm:flex-row items-center gap-4 max-w-md mx-auto"
          >
            <div className="flex-1 w-full">
              <input
                type="email"
                placeholder="your@email.com"
                className="w-full px-6 py-3.5 bg-[#f4f1eb]/10 border border-[#f4f1eb]/20 text-[#f4f1eb] placeholder-[#f4f1eb]/40 rounded-full text-sm focus:outline-none focus:border-[#8b6914]/60 focus:bg-[#f4f1eb]/15 transition-colors"
                style={{ fontFamily: "var(--font-nunito)" }}
              />
            </div>
            <button
              className="px-8 py-3.5 bg-[#8b6914] text-[#f4f1eb] rounded-full text-sm font-medium hover:bg-[#a37d1a] transition-colors shadow-[0_8px_30px_rgba(139,105,20,0.3)] whitespace-nowrap"
              style={{ fontFamily: "var(--font-nunito)" }}
            >
              Subscribe
            </button>
          </div>

          <p
            className="text-[#f4f1eb]/40 text-xs mt-6"
            style={{ fontFamily: "var(--font-nunito)" }}
          >
            Unsubscribe anytime. Your data stays rooted safely with me.
          </p>
        </div>
      </section>

      {/* =========================================================
          CONTACT
      ========================================================= */}
      <section className="relative bg-[#f4f1eb] px-6 py-24 md:py-32">
        {/* Background blobs */}
        <div
          className="absolute top-16 right-16 w-48 h-48 bg-[#3a7d44]/5 animate-float"
          style={{
            borderRadius: "50% 50% 30% 70% / 30% 70% 50% 50%",
            animationDelay: "1s",
          }}
          aria-hidden="true"
        />
        <div
          className="absolute bottom-24 left-8 w-36 h-36 bg-[#8b6914]/5 animate-float"
          style={{
            borderRadius: "70% 30% 50% 50% / 50% 50% 30% 70%",
            animationDelay: "3s",
          }}
          aria-hidden="true"
        />

        <Leaf
          className="absolute top-32 left-1/4 w-10 h-10 text-[#3a7d44] animate-float opacity-20"
          style={{ animationDelay: "2.5s" }}
        />

        <div className="relative z-10 max-w-3xl mx-auto text-center">
          {/* Small botanical decoration */}
          <svg
            viewBox="0 0 80 30"
            fill="none"
            className="w-20 h-8 mx-auto mb-6 text-[#3a7d44]"
            aria-hidden="true"
          >
            <path
              d="M5 25C15 20 25 10 40 15C55 20 65 10 75 5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              opacity="0.3"
            />
            <circle cx="25" cy="12" r="2.5" fill="currentColor" opacity="0.2" />
            <circle cx="55" cy="14" r="2" fill="currentColor" opacity="0.2" />
          </svg>

          <h2
            className="text-4xl md:text-6xl text-[#2d5016] mb-4"
            style={{ fontFamily: "var(--font-caveat)" }}
          >
            Let&apos;s connect
          </h2>
          <p
            className="text-[#5c3d12]/70 text-base md:text-lg mb-12 leading-relaxed max-w-xl mx-auto"
            style={{ fontFamily: "var(--font-nunito)" }}
          >
            Have an idea you&apos;d like to cultivate together? A project that needs nurturing?
            I&apos;d love to hear from you. Every great collaboration starts with a simple hello.
          </p>

          {/* Contact cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
            {[
              {
                label: "Email",
                value: "hello@methkal.dev",
                icon: (
                  <path
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                ),
              },
              {
                label: "Twitter / X",
                value: "@methkal",
                icon: (
                  <path
                    d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                ),
              },
              {
                label: "GitHub",
                value: "methkal",
                icon: (
                  <path
                    d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                ),
              },
            ].map((item) => (
              <div
                key={item.label}
                className="bg-[#e8dfd0]/60 p-6 hover:bg-[#e8dfd0] transition-colors shadow-[0_4px_20px_rgba(45,80,22,0.06)]"
                style={{ borderRadius: "30px" }}
              >
                <div className="flex items-center justify-center mb-3">
                  <div
                    className="w-10 h-10 bg-[#2d5016]/10 flex items-center justify-center"
                    style={{ borderRadius: "40% 60% 50% 50% / 50% 40% 60% 50%" }}
                  >
                    <svg
                      width="18"
                      height="18"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      viewBox="0 0 24 24"
                      className="text-[#2d5016]"
                    >
                      {item.icon}
                    </svg>
                  </div>
                </div>
                <p
                  className="text-xs text-[#8b6914]/60 mb-1"
                  style={{ fontFamily: "var(--font-nunito)" }}
                >
                  {item.label}
                </p>
                <p
                  className="text-sm text-[#2d5016] font-medium"
                  style={{ fontFamily: "var(--font-nunito)" }}
                >
                  {item.value}
                </p>
              </div>
            ))}
          </div>

          {/* CTA button */}
          <a
            href="mailto:hello@methkal.dev"
            className="inline-block px-10 py-4 bg-[#2d5016] text-[#f4f1eb] rounded-full text-sm font-medium hover:bg-[#3a7d44] transition-colors shadow-[0_8px_30px_rgba(45,80,22,0.15)]"
            style={{ fontFamily: "var(--font-nunito)" }}
          >
            Send me a message
          </a>
        </div>
      </section>

      {/* =========================================================
          FOOTER
      ========================================================= */}
      <footer className="bg-[#2d5016] px-6 py-12">
        {/* Top vine */}
        <svg
          viewBox="0 0 1440 40"
          className="w-full h-6 mb-8"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 20C240 0 480 40 720 20C960 0 1200 40 1440 20"
            stroke="#3a7d44"
            strokeWidth="1.5"
            fill="none"
            opacity="0.3"
          />
        </svg>

        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            {/* Small leaf logo */}
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-[#8b6914]">
              <path
                d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22L6.66 19.7C7.14 19.87 7.64 20 8.17 20C12.17 20 15.13 17.14 17 14.28C20 9 22 6 22 3C19 3 17 8 17 8Z"
                fill="currentColor"
              />
            </svg>
            <span
              className="text-2xl text-[#f4f1eb]"
              style={{ fontFamily: "var(--font-caveat)" }}
            >
              Methkal
            </span>
          </div>

          <p
            className="text-[#f4f1eb]/40 text-sm"
            style={{ fontFamily: "var(--font-nunito)" }}
          >
            Planted with care. Growing every day.
          </p>

          <p
            className="text-[#f4f1eb]/30 text-xs"
            style={{ fontFamily: "var(--font-nunito)" }}
          >
            &copy; {new Date().getFullYear()} Methkal
          </p>
        </div>
      </footer>
    </div>
  );
}
