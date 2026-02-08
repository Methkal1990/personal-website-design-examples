import Link from "next/link";

/* ═══════════════════════════════════════════════════════════════════
   HELPER COMPONENTS — Medieval Illuminated Manuscript
   ═══════════════════════════════════════════════════════════════════ */

/** Illuminated Capital — ornate drop-cap with gold background, vine SVG */
function IlluminatedCapital({
  letter,
  className,
  style,
}: {
  letter: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <span
      className={`relative inline-block float-left mr-3 mb-1 select-none ${className || ""}`}
      style={{
        width: 90,
        height: 90,
        lineHeight: "90px",
        fontSize: 64,
        fontFamily: "var(--font-medieval-sharp)",
        color: "#2c1810",
        background: "linear-gradient(135deg, #c5a54e 0%, #e8d48b 40%, #c5a54e 60%, #a88a2e 100%)",
        border: "3px solid #8b1a1a",
        borderRadius: 4,
        textAlign: "center",
        boxShadow:
          "inset 0 0 12px rgba(139,26,26,0.3), 0 4px 12px rgba(44,24,16,0.4)",
        ...style,
      }}
      aria-hidden="true"
    >
      {/* Vine decoration — top-left corner */}
      <svg
        className="absolute -top-2 -left-2 pointer-events-none"
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
      >
        <path
          d="M2 30 C2 16 8 8 16 4 C20 2 26 2 30 2"
          stroke="#1a4332"
          strokeWidth="1.5"
          fill="none"
        />
        <circle cx="16" cy="4" r="2.5" fill="#8b1a1a" />
        <path
          d="M10 12 C6 10 4 14 8 16"
          stroke="#1a4332"
          strokeWidth="1"
          fill="none"
        />
        <circle cx="30" cy="2" r="2" fill="#c5a54e" />
      </svg>
      {/* Vine decoration — bottom-right corner */}
      <svg
        className="absolute -bottom-2 -right-2 pointer-events-none"
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
      >
        <path
          d="M30 2 C30 16 24 24 16 28 C12 30 6 30 2 30"
          stroke="#1a4332"
          strokeWidth="1.5"
          fill="none"
        />
        <circle cx="16" cy="28" r="2.5" fill="#8b1a1a" />
        <path
          d="M22 20 C26 22 28 18 24 16"
          stroke="#1a4332"
          strokeWidth="1"
          fill="none"
        />
        <circle cx="2" cy="30" r="2" fill="#c5a54e" />
      </svg>
      {letter}
    </span>
  );
}

/** ManuscriptBorder — ornate border frame around content */
function ManuscriptBorder({
  children,
  className,
  style,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={`relative ${className || ""}`}
      style={{
        border: "3px solid #4a3728",
        borderRadius: 2,
        padding: "2.5rem",
        background:
          "linear-gradient(135deg, rgba(197,165,78,0.06) 0%, transparent 50%, rgba(197,165,78,0.06) 100%)",
        boxShadow:
          "inset 0 0 0 1px #c5a54e, inset 0 0 30px rgba(74,55,40,0.08), 0 2px 20px rgba(44,24,16,0.15)",
        ...style,
      }}
    >
      {/* Corner knot — top-left */}
      <svg className="absolute -top-3 -left-3" width="24" height="24" viewBox="0 0 24 24">
        <rect x="2" y="2" width="20" height="20" rx="3" fill="#c5a54e" stroke="#4a3728" strokeWidth="1.5" />
        <path d="M7 7 L17 17 M17 7 L7 17" stroke="#8b1a1a" strokeWidth="1.5" />
      </svg>
      {/* Corner knot — top-right */}
      <svg className="absolute -top-3 -right-3" width="24" height="24" viewBox="0 0 24 24">
        <rect x="2" y="2" width="20" height="20" rx="3" fill="#c5a54e" stroke="#4a3728" strokeWidth="1.5" />
        <circle cx="12" cy="12" r="5" fill="none" stroke="#8b1a1a" strokeWidth="1.5" />
      </svg>
      {/* Corner knot — bottom-left */}
      <svg className="absolute -bottom-3 -left-3" width="24" height="24" viewBox="0 0 24 24">
        <rect x="2" y="2" width="20" height="20" rx="3" fill="#c5a54e" stroke="#4a3728" strokeWidth="1.5" />
        <circle cx="12" cy="12" r="5" fill="none" stroke="#8b1a1a" strokeWidth="1.5" />
      </svg>
      {/* Corner knot — bottom-right */}
      <svg className="absolute -bottom-3 -right-3" width="24" height="24" viewBox="0 0 24 24">
        <rect x="2" y="2" width="20" height="20" rx="3" fill="#c5a54e" stroke="#4a3728" strokeWidth="1.5" />
        <path d="M7 7 L17 17 M17 7 L7 17" stroke="#8b1a1a" strokeWidth="1.5" />
      </svg>
      {children}
    </div>
  );
}

/** GoldLeaf — decorative gold accent elements with shimmer */
function GoldLeaf({
  variant = "circle",
  className,
  style,
}: {
  variant?: "circle" | "diamond" | "dot";
  className?: string;
  style?: React.CSSProperties;
}) {
  const size = variant === "dot" ? 6 : variant === "diamond" ? 12 : 10;
  return (
    <span
      className={`inline-block animate-shimmer ${className || ""}`}
      style={{
        width: size,
        height: size,
        background:
          "linear-gradient(90deg, #c5a54e, #e8d48b, #c5a54e, #a88a2e, #c5a54e)",
        backgroundSize: "200% 100%",
        borderRadius: variant === "diamond" ? 2 : "50%",
        transform: variant === "diamond" ? "rotate(45deg)" : undefined,
        boxShadow: "0 0 6px rgba(197,165,78,0.5)",
        ...style,
      }}
      aria-hidden="true"
    />
  );
}

/** Placeholder — parchment-style image placeholder with gold corners */
function Placeholder({
  label,
  className,
  style,
}: {
  label: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={`relative flex items-center justify-center ${className || ""}`}
      style={{
        background:
          "linear-gradient(145deg, #f5e6c8 0%, #e8d5a8 50%, #f5e6c8 100%)",
        border: "2px solid #4a3728",
        boxShadow: "inset 0 0 20px rgba(74,55,40,0.12)",
        ...style,
      }}
    >
      {/* Gold corner accents */}
      <span
        className="absolute top-1 left-1 w-4 h-4 border-t-2 border-l-2"
        style={{ borderColor: "#c5a54e" }}
      />
      <span
        className="absolute top-1 right-1 w-4 h-4 border-t-2 border-r-2"
        style={{ borderColor: "#c5a54e" }}
      />
      <span
        className="absolute bottom-1 left-1 w-4 h-4 border-b-2 border-l-2"
        style={{ borderColor: "#c5a54e" }}
      />
      <span
        className="absolute bottom-1 right-1 w-4 h-4 border-b-2 border-r-2"
        style={{ borderColor: "#c5a54e" }}
      />
      <span
        className="text-xs uppercase tracking-widest"
        style={{
          color: "rgba(74,55,40,0.45)",
          fontFamily: "var(--font-medieval-sharp)",
        }}
      >
        [{label}]
      </span>
    </div>
  );
}

/** VineBorder — decorative vine/tendril SVG pattern */
function VineBorder({
  className,
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div className={`w-full overflow-hidden ${className || ""}`} style={style} aria-hidden="true">
      <svg
        width="100%"
        height="24"
        viewBox="0 0 800 24"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          d="M0 12 C50 4, 100 20, 150 12 C200 4, 250 20, 300 12 C350 4, 400 20, 450 12 C500 4, 550 20, 600 12 C650 4, 700 20, 750 12 C780 6, 790 18, 800 12"
          stroke="#1a4332"
          strokeWidth="1.5"
          fill="none"
        />
        {/* Leaves along the vine */}
        <path d="M75 8 C72 4, 68 6, 70 10 C72 8, 74 6, 75 8Z" fill="#1a4332" />
        <path d="M225 16 C228 20, 232 18, 230 14 C228 16, 226 18, 225 16Z" fill="#1a4332" />
        <path d="M375 8 C372 4, 368 6, 370 10 C372 8, 374 6, 375 8Z" fill="#1a4332" />
        <path d="M525 16 C528 20, 532 18, 530 14 C528 16, 526 18, 525 16Z" fill="#1a4332" />
        <path d="M675 8 C672 4, 668 6, 670 10 C672 8, 674 6, 675 8Z" fill="#1a4332" />
        {/* Gold berries */}
        <circle cx="150" cy="12" r="2.5" fill="#c5a54e" />
        <circle cx="300" cy="12" r="2.5" fill="#c5a54e" />
        <circle cx="450" cy="12" r="2.5" fill="#c5a54e" />
        <circle cx="600" cy="12" r="2.5" fill="#c5a54e" />
        {/* Red berries */}
        <circle cx="100" cy="6" r="2" fill="#8b1a1a" />
        <circle cx="400" cy="6" r="2" fill="#8b1a1a" />
        <circle cx="700" cy="6" r="2" fill="#8b1a1a" />
      </svg>
    </div>
  );
}

/** GoldDivider — horizontal rule with gold leaf ornament */
function GoldDivider({ style }: { style?: React.CSSProperties }) {
  return (
    <div className="flex items-center justify-center gap-3 my-10" style={style} aria-hidden="true">
      <span className="flex-1 h-px" style={{ background: "linear-gradient(to right, transparent, #c5a54e, #4a3728)" }} />
      <GoldLeaf variant="diamond" />
      <GoldLeaf variant="dot" />
      <svg width="20" height="20" viewBox="0 0 20 20">
        <path d="M10 2 L18 10 L10 18 L2 10 Z" fill="none" stroke="#8b1a1a" strokeWidth="1" />
        <circle cx="10" cy="10" r="3" fill="#c5a54e" />
      </svg>
      <GoldLeaf variant="dot" />
      <GoldLeaf variant="diamond" />
      <span className="flex-1 h-px" style={{ background: "linear-gradient(to left, transparent, #c5a54e, #4a3728)" }} />
    </div>
  );
}

/** WaxSeal — decorative circular seal element */
function WaxSeal({
  className,
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={`relative inline-flex items-center justify-center ${className || ""}`}
      style={{
        width: 72,
        height: 72,
        borderRadius: "50%",
        background: "radial-gradient(circle at 40% 35%, #c93c3c, #8b1a1a 60%, #5a1010)",
        boxShadow:
          "0 4px 16px rgba(139,26,26,0.5), inset 0 -2px 6px rgba(0,0,0,0.3), inset 0 2px 4px rgba(255,255,255,0.15)",
        ...style,
      }}
      aria-hidden="true"
    >
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="20" r="14" stroke="#c5a54e" strokeWidth="1.5" fill="none" />
        <path d="M20 8 L22 16 L30 14 L24 20 L30 26 L22 24 L20 32 L18 24 L10 26 L16 20 L10 14 L18 16 Z" fill="#c5a54e" opacity="0.8" />
        <circle cx="20" cy="20" r="4" fill="#c5a54e" />
      </svg>
    </div>
  );
}

/** ShieldIcon — small gold heraldic shield */
function ShieldIcon({ style }: { style?: React.CSSProperties }) {
  return (
    <svg width="28" height="32" viewBox="0 0 28 32" fill="none" style={style}>
      <path
        d="M14 2 L26 6 L26 16 C26 24 14 30 14 30 C14 30 2 24 2 16 L2 6 Z"
        fill="url(#shieldGold)"
        stroke="#4a3728"
        strokeWidth="1.5"
      />
      <path d="M14 8 L18 14 L14 20 L10 14 Z" fill="#8b1a1a" />
      <circle cx="14" cy="14" r="2" fill="#c5a54e" />
      <defs>
        <linearGradient id="shieldGold" x1="2" y1="2" x2="26" y2="30">
          <stop offset="0%" stopColor="#e8d48b" />
          <stop offset="50%" stopColor="#c5a54e" />
          <stop offset="100%" stopColor="#a88a2e" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   PARCHMENT BACKGROUND STYLE — aged paper texture via CSS gradients
   ═══════════════════════════════════════════════════════════════════ */
const parchmentBg = {
  background: `
    radial-gradient(ellipse at 20% 50%, rgba(197,165,78,0.08) 0%, transparent 50%),
    radial-gradient(ellipse at 80% 20%, rgba(139,26,26,0.04) 0%, transparent 40%),
    radial-gradient(ellipse at 50% 80%, rgba(74,55,40,0.06) 0%, transparent 45%),
    radial-gradient(circle at 30% 30%, rgba(232,212,139,0.1) 0%, transparent 30%),
    radial-gradient(circle at 70% 70%, rgba(168,138,46,0.08) 0%, transparent 30%),
    linear-gradient(180deg, #f5e6c8 0%, #eddcb4 30%, #f0e0be 60%, #e8d5a8 100%)
  `,
};

/* ═══════════════════════════════════════════════════════════════════
   MAIN PAGE COMPONENT
   ═══════════════════════════════════════════════════════════════════ */

export default function MedievalManuscriptPage() {
  return (
    <div
      className="min-h-screen"
      style={{
        ...parchmentBg,
        color: "#2c1810",
        fontFamily: "var(--font-eb-garamond)",
      }}
    >
      {/* =========================================================
          BACK LINK — small navigation strip
          ========================================================= */}
      <div
        className="px-4 py-2 border-b"
        style={{ borderColor: "#4a3728", background: "rgba(74,55,40,0.06)" }}
      >
        <Link
          href="/"
          className="text-sm tracking-wide hover:underline transition-colors"
          style={{
            color: "#8b1a1a",
            fontFamily: "var(--font-medieval-sharp)",
          }}
        >
          &larr; Return to the Archive
        </Link>
      </div>

      {/* =========================================================
          SECTION 1 — HERO: The Grand Manuscript Opening
          ========================================================= */}
      <section
        className="relative min-h-screen flex flex-col items-center justify-center px-6 py-20 overflow-hidden"
      >
        {/* Outer ornate manuscript border */}
        <div
          className="absolute inset-4 md:inset-8 pointer-events-none"
          style={{
            border: "2px solid #4a3728",
            boxShadow:
              "inset 0 0 0 4px #f5e6c8, inset 0 0 0 6px #c5a54e, inset 0 0 0 10px #f5e6c8, inset 0 0 0 12px #4a3728",
          }}
          aria-hidden="true"
        >
          {/* Corner vine ornaments */}
          <svg className="absolute -top-1 -left-1 w-20 h-20" viewBox="0 0 80 80" fill="none">
            <path d="M4 76 C4 40 20 20 40 10 C50 6 60 4 76 4" stroke="#1a4332" strokeWidth="1.5" />
            <path d="M4 60 C10 40 20 30 36 20" stroke="#1a4332" strokeWidth="1" />
            <path d="M20 76 C22 56 30 44 44 36" stroke="#1a4332" strokeWidth="1" />
            <circle cx="40" cy="10" r="3" fill="#8b1a1a" />
            <circle cx="76" cy="4" r="3" fill="#c5a54e" />
            <circle cx="36" cy="20" r="2" fill="#c5a54e" />
            <path d="M12 52 C8 48 6 52 10 54" stroke="#1a4332" strokeWidth="1" fill="#1a4332" opacity="0.6" />
            <path d="M28 36 C24 32 22 36 26 38" stroke="#1a4332" strokeWidth="1" fill="#1a4332" opacity="0.6" />
          </svg>
          <svg className="absolute -top-1 -right-1 w-20 h-20" viewBox="0 0 80 80" fill="none" style={{ transform: "scaleX(-1)" }}>
            <path d="M4 76 C4 40 20 20 40 10 C50 6 60 4 76 4" stroke="#1a4332" strokeWidth="1.5" />
            <path d="M4 60 C10 40 20 30 36 20" stroke="#1a4332" strokeWidth="1" />
            <circle cx="40" cy="10" r="3" fill="#8b1a1a" />
            <circle cx="76" cy="4" r="3" fill="#c5a54e" />
          </svg>
          <svg className="absolute -bottom-1 -left-1 w-20 h-20" viewBox="0 0 80 80" fill="none" style={{ transform: "scaleY(-1)" }}>
            <path d="M4 76 C4 40 20 20 40 10 C50 6 60 4 76 4" stroke="#1a4332" strokeWidth="1.5" />
            <path d="M4 60 C10 40 20 30 36 20" stroke="#1a4332" strokeWidth="1" />
            <circle cx="40" cy="10" r="3" fill="#8b1a1a" />
            <circle cx="76" cy="4" r="3" fill="#c5a54e" />
          </svg>
          <svg className="absolute -bottom-1 -right-1 w-20 h-20" viewBox="0 0 80 80" fill="none" style={{ transform: "scale(-1, -1)" }}>
            <path d="M4 76 C4 40 20 20 40 10 C50 6 60 4 76 4" stroke="#1a4332" strokeWidth="1.5" />
            <path d="M4 60 C10 40 20 30 36 20" stroke="#1a4332" strokeWidth="1" />
            <circle cx="40" cy="10" r="3" fill="#8b1a1a" />
            <circle cx="76" cy="4" r="3" fill="#c5a54e" />
          </svg>
        </div>

        {/* Scattered gold leaf accents */}
        <GoldLeaf variant="dot" className="absolute top-16 left-20" />
        <GoldLeaf variant="circle" className="absolute top-28 right-24" />
        <GoldLeaf variant="diamond" className="absolute bottom-32 left-16" />
        <GoldLeaf variant="dot" className="absolute bottom-20 right-32" />
        <GoldLeaf variant="circle" className="absolute top-1/3 left-12" />
        <GoldLeaf variant="diamond" className="absolute top-2/3 right-16" />

        {/* Central content */}
        <div className="relative z-10 text-center animate-fade-in">
          {/* Decorative vine tendril above title */}
          <VineBorder className="max-w-xs mx-auto mb-8 opacity-60" />

          {/* The illuminated "M" — central decorative element */}
          <div className="flex justify-center mb-6 animate-fade-up" style={{ animationDelay: "0.2s" }}>
            <span
              className="relative inline-flex items-center justify-center select-none"
              style={{
                width: 130,
                height: 130,
                fontSize: 88,
                lineHeight: "130px",
                fontFamily: "var(--font-medieval-sharp)",
                color: "#2c1810",
                background:
                  "linear-gradient(135deg, #c5a54e 0%, #e8d48b 30%, #f0e4a8 50%, #e8d48b 70%, #c5a54e 100%)",
                border: "4px solid #8b1a1a",
                borderRadius: 6,
                boxShadow:
                  "0 0 0 2px #c5a54e, 0 0 0 5px #4a3728, inset 0 0 20px rgba(139,26,26,0.2), 0 8px 32px rgba(44,24,16,0.4)",
              }}
            >
              {/* Vine SVG overlay */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 130 130" fill="none">
                <path d="M4 4 C20 10, 10 30, 4 40" stroke="#1a4332" strokeWidth="1.2" opacity="0.7" />
                <path d="M126 4 C110 10, 120 30, 126 40" stroke="#1a4332" strokeWidth="1.2" opacity="0.7" />
                <path d="M4 126 C20 120, 10 100, 4 90" stroke="#1a4332" strokeWidth="1.2" opacity="0.7" />
                <path d="M126 126 C110 120, 120 100, 126 90" stroke="#1a4332" strokeWidth="1.2" opacity="0.7" />
                <circle cx="10" cy="10" r="3" fill="#8b1a1a" opacity="0.6" />
                <circle cx="120" cy="10" r="3" fill="#8b1a1a" opacity="0.6" />
                <circle cx="10" cy="120" r="3" fill="#8b1a1a" opacity="0.6" />
                <circle cx="120" cy="120" r="3" fill="#8b1a1a" opacity="0.6" />
                <path d="M8 18 C4 14 2 18 6 20" fill="#1a4332" opacity="0.5" />
                <path d="M122 18 C126 14 128 18 124 20" fill="#1a4332" opacity="0.5" />
              </svg>
              M
            </span>
          </div>

          {/* Title: METHKAL */}
          <h1
            className="animate-fade-up"
            style={{
              fontFamily: "var(--font-medieval-sharp)",
              fontSize: "clamp(2.5rem, 8vw, 5rem)",
              color: "#c5a54e",
              textShadow:
                "2px 2px 0 #4a3728, 0 0 20px rgba(197,165,78,0.3), 0 0 40px rgba(197,165,78,0.1)",
              letterSpacing: "0.15em",
              lineHeight: 1.1,
              animationDelay: "0.3s",
            }}
          >
            METHKAL
          </h1>

          {/* Subtitle */}
          <p
            className="mt-4 text-xl md:text-2xl italic animate-fade-up"
            style={{
              fontFamily: "var(--font-eb-garamond)",
              color: "#4a3728",
              animationDelay: "0.5s",
            }}
          >
            Software Engineer &amp; Artificer of Intelligence
          </p>
          <p
            className="mt-2 text-base md:text-lg animate-fade-up"
            style={{
              fontFamily: "var(--font-eb-garamond)",
              color: "#8b1a1a",
              animationDelay: "0.6s",
            }}
          >
            Consultant &middot; Builder &middot; Chronicler
          </p>

          {/* Gold leaf dot row */}
          <div
            className="flex items-center justify-center gap-3 mt-6 animate-fade-up"
            style={{ animationDelay: "0.7s" }}
          >
            <GoldLeaf variant="dot" />
            <GoldLeaf variant="diamond" />
            <GoldLeaf variant="circle" />
            <GoldLeaf variant="diamond" />
            <GoldLeaf variant="dot" />
          </div>

          {/* Scroll CTA */}
          <div className="mt-10 animate-fade-up" style={{ animationDelay: "0.8s" }}>
            <a
              href="#about"
              className="inline-block px-8 py-3 text-lg tracking-wide transition-all duration-300 hover:scale-105"
              style={{
                fontFamily: "var(--font-medieval-sharp)",
                color: "#f5e6c8",
                background:
                  "linear-gradient(135deg, #8b1a1a 0%, #6b1414 100%)",
                border: "2px solid #c5a54e",
                borderRadius: 4,
                boxShadow:
                  "0 4px 16px rgba(139,26,26,0.3), inset 0 1px 0 rgba(197,165,78,0.3)",
              }}
            >
              Enter the Scriptorium
            </a>
          </div>

          {/* Vine tendril below */}
          <VineBorder className="max-w-xs mx-auto mt-10 opacity-60" />
        </div>
      </section>

      <GoldDivider />

      {/* =========================================================
          SECTION 2 — ABOUT: The Manuscript Page
          ========================================================= */}
      <section id="about" className="px-6 py-16 max-w-4xl mx-auto">
        <div className="text-center mb-12 animate-fade-in">
          <h2
            className="text-3xl md:text-4xl mb-2"
            style={{
              fontFamily: "var(--font-medieval-sharp)",
              color: "#8b1a1a",
              textShadow: "1px 1px 0 rgba(197,165,78,0.3)",
            }}
          >
            Of the Author &amp; His Works
          </h2>
          <VineBorder className="max-w-sm mx-auto mt-4" />
        </div>

        <ManuscriptBorder className="animate-fade-up">
          <div className="flex flex-col md:flex-row gap-8">
            {/* Portrait placeholder */}
            <div className="flex-shrink-0 mx-auto md:mx-0">
              <div
                className="relative"
                style={{
                  padding: 6,
                  background:
                    "linear-gradient(135deg, #c5a54e, #4a3728, #c5a54e, #4a3728, #c5a54e)",
                  borderRadius: 4,
                }}
              >
                <Placeholder
                  label="Portrait"
                  className="w-48 h-56 md:w-52 md:h-64"
                  style={{ borderRadius: 2 }}
                />
              </div>
              {/* "Marginal annotation" style stats */}
              <div
                className="mt-4 text-center italic text-sm leading-relaxed"
                style={{
                  fontFamily: "var(--font-eb-garamond)",
                  color: "#4a3728",
                }}
              >
                <p className="mb-1" style={{ color: "#8b1a1a" }}>
                  <span style={{ fontFamily: "var(--font-medieval-sharp)", color: "#c5a54e" }}>Anno Domini</span>
                </p>
                <p>In the Year of Our Lord, MMXXVI</p>
                <p className="mt-2">
                  <span style={{ color: "#c5a54e" }}>&#10038;</span>{" "}
                  Practitioner of the Digital Arts
                </p>
                <p>
                  <span style={{ color: "#c5a54e" }}>&#10038;</span>{" "}
                  Seeker of Artificial Wisdom
                </p>
                <p>
                  <span style={{ color: "#c5a54e" }}>&#10038;</span>{" "}
                  Counselor to Merchants &amp; Guilds
                </p>
              </div>
            </div>

            {/* Body text with illuminated capital */}
            <div
              className="flex-1 text-lg leading-8 text-justify"
              style={{
                fontFamily: "var(--font-eb-garamond)",
                color: "#2c1810",
              }}
            >
              <p className="mb-5">
                <IlluminatedCapital letter="M" />
                ethkal is a Software Engineer and Artificer of Intelligence, devoted to the craft of building
                wondrous instruments powered by Artificial Intelligence. With a keen mind sharpened by years of
                study in the computational arts, he hath dedicated his labours to the creation of AI-powered
                products that serve both common folk and great enterprises alike. His counsel is sought by
                merchants and guild masters who wish to harness the extraordinary powers of machine learning
                and intelligent automation for their ventures.
              </p>
              <p className="mb-5">
                Beyond the forge of code, Methkal doth maintain a Chronicle &mdash; a newsletter of great repute
                &mdash; wherein he doth inscribe his observations upon the ever-shifting landscape of artificial
                intelligence, the art of software engineering, and the wisdom gained from building products that
                endure. This Chronicle reacheth many readers who seek enlightenment in these matters.
              </p>
              <p>
                As a Consultant of the highest order, he doth guide businesses through the labyrinth of
                AI adoption, helping them discern which enchantments of technology shall best serve their
                purpose. His projects, wrought with care and precision, stand as testament to the marriage
                of craftsmanship and innovation &mdash; each one a carefully illuminated page in the great
                manuscript of modern technology.
              </p>
            </div>
          </div>
        </ManuscriptBorder>
      </section>

      <GoldDivider />

      {/* =========================================================
          SECTION 3 — PROJECTS: Works & Accomplishments
          ========================================================= */}
      <section className="px-6 py-16 max-w-4xl mx-auto">
        <div className="text-center mb-12 animate-fade-in">
          <h2
            className="text-3xl md:text-4xl mb-2"
            style={{
              fontFamily: "var(--font-medieval-sharp)",
              color: "#8b1a1a",
              textShadow: "1px 1px 0 rgba(197,165,78,0.3)",
            }}
          >
            Works &amp; Accomplishments
          </h2>
          <p
            className="italic text-lg mt-2"
            style={{ fontFamily: "var(--font-eb-garamond)", color: "#4a3728" }}
          >
            A catalogue of notable endeavours, each wrought with diligence and care
          </p>
          <VineBorder className="max-w-sm mx-auto mt-4" />
        </div>

        {/* Project Entries */}
        <div className="space-y-8">
          {/* Project 1 */}
          <ManuscriptBorder className="animate-fade-up">
            <div>
              <h3
                className="text-xl md:text-2xl mb-3"
                style={{
                  fontFamily: "var(--font-medieval-sharp)",
                  color: "#c5a54e",
                  textShadow: "1px 1px 0 rgba(74,55,40,0.3)",
                }}
              >
                <IlluminatedCapital
                  letter="T"
                  style={{ width: 50, height: 50, fontSize: 34, lineHeight: "50px" }}
                />
                <span className="ml-1">The Oracle Engine</span>
              </h3>
              <p
                className="text-lg leading-8 text-justify mt-14 md:mt-0"
                style={{ fontFamily: "var(--font-eb-garamond)", color: "#2c1810" }}
              >
                A most ingenious apparatus of Artificial Intelligence, designed to bestow upon its wielder
                the gift of foresight in matters of commerce. This Engine doth parse great volumes of data
                with remarkable swiftness, extracting patterns and prophecies that guide the decisions of
                merchants and trade guilds. Built upon the foundations of modern machine learning, it hath
                proven its worth many times over.
              </p>
              {/* Scrollwork footer */}
              <div
                className="mt-4 pt-3 flex flex-wrap gap-3"
                style={{ borderTop: "1px solid #c5a54e" }}
              >
                {["Python", "LLMs", "RAG", "Vector Search"].map((tech) => (
                  <span
                    key={tech}
                    className="text-xs px-3 py-1 tracking-wide"
                    style={{
                      fontFamily: "var(--font-medieval-sharp)",
                      color: "#4a3728",
                      background: "rgba(197,165,78,0.15)",
                      border: "1px solid rgba(197,165,78,0.4)",
                      borderRadius: 2,
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </ManuscriptBorder>

          {/* Red and gold divider */}
          <div className="flex items-center justify-center gap-2" aria-hidden="true">
            <GoldLeaf variant="dot" />
            <span className="w-16 h-px" style={{ background: "#8b1a1a" }} />
            <GoldLeaf variant="diamond" />
            <span className="w-16 h-px" style={{ background: "#8b1a1a" }} />
            <GoldLeaf variant="dot" />
          </div>

          {/* Project 2 */}
          <ManuscriptBorder className="animate-fade-up" style={{ animationDelay: "0.15s" }}>
            <div>
              <h3
                className="text-xl md:text-2xl mb-3"
                style={{
                  fontFamily: "var(--font-medieval-sharp)",
                  color: "#c5a54e",
                  textShadow: "1px 1px 0 rgba(74,55,40,0.3)",
                }}
              >
                <IlluminatedCapital
                  letter="T"
                  style={{ width: 50, height: 50, fontSize: 34, lineHeight: "50px" }}
                />
                <span className="ml-1">The Chronicle Press</span>
              </h3>
              <p
                className="text-lg leading-8 text-justify mt-14 md:mt-0"
                style={{ fontFamily: "var(--font-eb-garamond)", color: "#2c1810" }}
              >
                An automated Scriptorium of the digital age, wherein the ancient art of newsletter
                composition is married with the sorcery of AI. This system doth assist in the crafting,
                curation, and distribution of written chronicles to subscribers numbering in the thousands.
                It employs intelligent agents to gather news, summarise tomes of knowledge, and present
                them in a manner most pleasing to the reader.
              </p>
              <div
                className="mt-4 pt-3 flex flex-wrap gap-3"
                style={{ borderTop: "1px solid #c5a54e" }}
              >
                {["Next.js", "AI Agents", "NLP", "Automation"].map((tech) => (
                  <span
                    key={tech}
                    className="text-xs px-3 py-1 tracking-wide"
                    style={{
                      fontFamily: "var(--font-medieval-sharp)",
                      color: "#4a3728",
                      background: "rgba(197,165,78,0.15)",
                      border: "1px solid rgba(197,165,78,0.4)",
                      borderRadius: 2,
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </ManuscriptBorder>

          {/* Red and gold divider */}
          <div className="flex items-center justify-center gap-2" aria-hidden="true">
            <GoldLeaf variant="dot" />
            <span className="w-16 h-px" style={{ background: "#8b1a1a" }} />
            <GoldLeaf variant="diamond" />
            <span className="w-16 h-px" style={{ background: "#8b1a1a" }} />
            <GoldLeaf variant="dot" />
          </div>

          {/* Project 3 */}
          <ManuscriptBorder className="animate-fade-up" style={{ animationDelay: "0.3s" }}>
            <div>
              <h3
                className="text-xl md:text-2xl mb-3"
                style={{
                  fontFamily: "var(--font-medieval-sharp)",
                  color: "#c5a54e",
                  textShadow: "1px 1px 0 rgba(74,55,40,0.3)",
                }}
              >
                <IlluminatedCapital
                  letter="T"
                  style={{ width: 50, height: 50, fontSize: 34, lineHeight: "50px" }}
                />
                <span className="ml-1">The Alchemist&apos;s Toolkit</span>
              </h3>
              <p
                className="text-lg leading-8 text-justify mt-14 md:mt-0"
                style={{ fontFamily: "var(--font-eb-garamond)", color: "#2c1810" }}
              >
                A collection of potent instruments and elixirs for the modern AI practitioner. This
                Toolkit doth provide frameworks, utilities, and enchanted components that hasten the
                creation of intelligent applications. From the transmutation of raw data into golden
                insights, to the conjuring of conversational spirits &mdash; each tool within hath
                been refined through many seasons of practice.
              </p>
              <div
                className="mt-4 pt-3 flex flex-wrap gap-3"
                style={{ borderTop: "1px solid #c5a54e" }}
              >
                {["TypeScript", "React", "OpenAI", "LangChain"].map((tech) => (
                  <span
                    key={tech}
                    className="text-xs px-3 py-1 tracking-wide"
                    style={{
                      fontFamily: "var(--font-medieval-sharp)",
                      color: "#4a3728",
                      background: "rgba(197,165,78,0.15)",
                      border: "1px solid rgba(197,165,78,0.4)",
                      borderRadius: 2,
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </ManuscriptBorder>
        </div>
      </section>

      <GoldDivider />

      {/* =========================================================
          SECTION 4 — SERVICES: Services of the Guild
          ========================================================= */}
      <section className="px-6 py-16 max-w-4xl mx-auto">
        <div className="text-center mb-12 animate-fade-in">
          <h2
            className="text-3xl md:text-4xl mb-2"
            style={{
              fontFamily: "var(--font-medieval-sharp)",
              color: "#8b1a1a",
              textShadow: "1px 1px 0 rgba(197,165,78,0.3)",
            }}
          >
            Services of the Guild
          </h2>
          <p
            className="italic text-lg mt-2"
            style={{ fontFamily: "var(--font-eb-garamond)", color: "#4a3728" }}
          >
            Herein are set forth the services offered unto those who seek mastery of the digital arts
          </p>
          <VineBorder className="max-w-sm mx-auto mt-4" />
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Service 1: AI Consultancy */}
          <ManuscriptBorder className="animate-fade-up">
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <ShieldIcon />
              </div>
              <h3
                className="text-xl mb-3"
                style={{
                  fontFamily: "var(--font-medieval-sharp)",
                  color: "#c5a54e",
                }}
              >
                AI Counsel &amp; Strategy
              </h3>
              <p
                className="text-base leading-7 text-justify"
                style={{ fontFamily: "var(--font-eb-garamond)", color: "#2c1810" }}
              >
                As a trusted counsellor in the arts of Artificial Intelligence, Methkal doth
                offer his wisdom to guilds and enterprises seeking to harness the power of
                machine learning. From the initial assessment of thy needs to the crafting of a
                grand strategy, he shall guide thee through every step of the journey toward
                intelligent automation.
              </p>
            </div>
          </ManuscriptBorder>

          {/* Service 2: AI Product Development */}
          <ManuscriptBorder className="animate-fade-up" style={{ animationDelay: "0.1s" }}>
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <ShieldIcon />
              </div>
              <h3
                className="text-xl mb-3"
                style={{
                  fontFamily: "var(--font-medieval-sharp)",
                  color: "#c5a54e",
                }}
              >
                Product Forging
              </h3>
              <p
                className="text-base leading-7 text-justify"
                style={{ fontFamily: "var(--font-eb-garamond)", color: "#2c1810" }}
              >
                The crafting of AI-powered products requireth both the mind of an engineer and the
                soul of an artisan. Methkal doth bring these qualities together in the forge of
                creation, building applications that are both powerful in their intelligence and
                elegant in their design. Each product is wrought with care, tested by fire, and
                delivered with pride.
              </p>
            </div>
          </ManuscriptBorder>

          <VineBorder className="md:col-span-2 my-2" />

          {/* Service 3: Newsletter & Content */}
          <ManuscriptBorder className="animate-fade-up" style={{ animationDelay: "0.2s" }}>
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <ShieldIcon />
              </div>
              <h3
                className="text-xl mb-3"
                style={{
                  fontFamily: "var(--font-medieval-sharp)",
                  color: "#c5a54e",
                }}
              >
                The Chronicle &amp; Scribe Arts
              </h3>
              <p
                className="text-base leading-7 text-justify"
                style={{ fontFamily: "var(--font-eb-garamond)", color: "#2c1810" }}
              >
                Through the ancient art of the written word, Methkal doth share the knowledge
                gathered from his labours. His newsletter &mdash; The Chronicle &mdash; delivereth unto
                subscribers the latest discoveries in AI, practical wisdom for builders, and
                insights that illuminate the path forward. Subscribe, and let the Chronicle
                arrive at thy doorstep.
              </p>
            </div>
          </ManuscriptBorder>

          {/* Service 4: Technical Training */}
          <ManuscriptBorder className="animate-fade-up" style={{ animationDelay: "0.3s" }}>
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <ShieldIcon />
              </div>
              <h3
                className="text-xl mb-3"
                style={{
                  fontFamily: "var(--font-medieval-sharp)",
                  color: "#c5a54e",
                }}
              >
                Apprenticeship &amp; Training
              </h3>
              <p
                className="text-base leading-7 text-justify"
                style={{ fontFamily: "var(--font-eb-garamond)", color: "#2c1810" }}
              >
                In the tradition of the great guilds, Methkal doth offer tutelage to those who
                wish to master the arts of AI and software engineering. Whether thou art a
                journeyman seeking to refine thy craft or an apprentice taking thy first steps,
                his instruction shall illuminate the way. Workshops, courses, and direct
                mentorship are all within his offering.
              </p>
            </div>
          </ManuscriptBorder>
        </div>
      </section>

      <GoldDivider />

      {/* =========================================================
          SECTION 5 — NEWSLETTER: Subscribe to the Chronicles
          ========================================================= */}
      <section className="px-6 py-16 max-w-3xl mx-auto">
        <div className="text-center mb-10 animate-fade-in">
          <h2
            className="text-3xl md:text-4xl mb-2"
            style={{
              fontFamily: "var(--font-medieval-sharp)",
              color: "#8b1a1a",
              textShadow: "1px 1px 0 rgba(197,165,78,0.3)",
            }}
          >
            Subscribe to the Chronicles
          </h2>
          <VineBorder className="max-w-sm mx-auto mt-4" />
        </div>

        <ManuscriptBorder className="animate-fade-up">
          <div className="text-center">
            {/* Proclamation heading */}
            <p
              className="text-2xl mb-2"
              style={{
                fontFamily: "var(--font-medieval-sharp)",
                color: "#c5a54e",
              }}
            >
              Hear Ye, Hear Ye!
            </p>
            <p
              className="text-lg leading-8 mb-8 max-w-xl mx-auto"
              style={{
                fontFamily: "var(--font-eb-garamond)",
                color: "#2c1810",
              }}
            >
              Let it be known throughout the land that Methkal, Artificer of Intelligence,
              doth publish a Chronicle of great wisdom and import. Those who subscribe shall
              receive, by digital messenger, the latest discoveries in the arts of AI, insights
              from the forge of product creation, and counsel for those who seek to master
              the computational mysteries.
            </p>

            {/* Wax seal decoration */}
            <div className="flex justify-center mb-8">
              <WaxSeal />
            </div>

            {/* Email form (decorative — no server action) */}
            <div
              className="max-w-md mx-auto p-6 relative"
              style={{
                background:
                  "linear-gradient(145deg, #f5e6c8, #eddcb4, #f5e6c8)",
                border: "2px solid #4a3728",
                borderRadius: 4,
                boxShadow: "inset 0 0 20px rgba(74,55,40,0.08)",
              }}
            >
              {/* Gold corners */}
              <span
                className="absolute top-2 left-2 w-5 h-5 border-t-2 border-l-2"
                style={{ borderColor: "#c5a54e" }}
              />
              <span
                className="absolute top-2 right-2 w-5 h-5 border-t-2 border-r-2"
                style={{ borderColor: "#c5a54e" }}
              />
              <span
                className="absolute bottom-2 left-2 w-5 h-5 border-b-2 border-l-2"
                style={{ borderColor: "#c5a54e" }}
              />
              <span
                className="absolute bottom-2 right-2 w-5 h-5 border-b-2 border-r-2"
                style={{ borderColor: "#c5a54e" }}
              />

              <label
                className="block text-sm mb-2 tracking-wide"
                style={{
                  fontFamily: "var(--font-medieval-sharp)",
                  color: "#4a3728",
                }}
              >
                Thy Address of Electronic Post
              </label>
              <input
                type="email"
                placeholder="scribe@thy-domain.com"
                className="w-full px-4 py-3 text-base outline-none transition-all duration-300 focus:ring-2"
                style={{
                  fontFamily: "var(--font-eb-garamond)",
                  color: "#2c1810",
                  background: "rgba(255,255,255,0.5)",
                  border: "1px solid #4a3728",
                  borderRadius: 2,
                  // @ts-expect-error -- Tailwind ring color via inline
                  "--tw-ring-color": "#c5a54e",
                }}
                readOnly
              />
              <button
                className="mt-4 w-full px-6 py-3 text-lg tracking-wide transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
                style={{
                  fontFamily: "var(--font-medieval-sharp)",
                  color: "#f5e6c8",
                  background:
                    "linear-gradient(135deg, #8b1a1a 0%, #6b1414 100%)",
                  border: "2px solid #c5a54e",
                  borderRadius: 4,
                  boxShadow:
                    "0 4px 12px rgba(139,26,26,0.3), inset 0 1px 0 rgba(197,165,78,0.3)",
                  cursor: "pointer",
                }}
              >
                Inscribe My Name
              </button>
            </div>

            <p
              className="mt-6 text-sm italic"
              style={{
                fontFamily: "var(--font-eb-garamond)",
                color: "#4a3728",
                opacity: 0.7,
              }}
            >
              Thy address shall be guarded with the honour of a knight&apos;s oath.
              No ravens shall be sent without thy consent.
            </p>
          </div>
        </ManuscriptBorder>
      </section>

      <GoldDivider />

      {/* =========================================================
          SECTION 6 — CONTACT / FOOTER: Send a Raven
          ========================================================= */}
      <section className="px-6 py-16 max-w-3xl mx-auto">
        <div className="text-center mb-10 animate-fade-in">
          <h2
            className="text-3xl md:text-4xl mb-2"
            style={{
              fontFamily: "var(--font-medieval-sharp)",
              color: "#8b1a1a",
              textShadow: "1px 1px 0 rgba(197,165,78,0.3)",
            }}
          >
            Send a Raven
          </h2>
          <p
            className="italic text-lg mt-2"
            style={{ fontFamily: "var(--font-eb-garamond)", color: "#4a3728" }}
          >
            Should thou wish to correspond, dispatch a message by one of these channels
          </p>
          <VineBorder className="max-w-sm mx-auto mt-4" />
        </div>

        <ManuscriptBorder className="animate-fade-up">
          <div className="text-center">
            {/* Raven SVG decoration */}
            <div className="flex justify-center mb-6" aria-hidden="true">
              <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                <path
                  d="M24 6 C20 6 16 10 14 16 C10 14 6 16 6 20 C6 24 10 26 14 26 C14 30 16 36 20 40 L24 44 L28 40 C32 36 34 30 34 26 C38 26 42 24 42 20 C42 16 38 14 34 16 C32 10 28 6 24 6Z"
                  fill="#2c1810"
                  opacity="0.8"
                />
                <circle cx="20" cy="18" r="2" fill="#c5a54e" />
                <path d="M22 22 L26 24 L22 26" fill="#4a3728" />
              </svg>
            </div>

            {/* Social links in medieval style */}
            <div className="space-y-4 max-w-sm mx-auto">
              {[
                { label: "The Electronic Post", value: "methkal@mail.com", icon: "&#9993;" },
                { label: "The Twitter Scroll", value: "@methkal", icon: "&#10070;" },
                { label: "The GitHub Repository", value: "github.com/methkal", icon: "&#9733;" },
                { label: "The LinkedIn Guild", value: "linkedin.com/in/methkal", icon: "&#9830;" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-4 px-4 py-3 transition-colors duration-300 group"
                  style={{
                    border: "1px solid rgba(74,55,40,0.2)",
                    borderRadius: 2,
                    background: "rgba(197,165,78,0.04)",
                  }}
                >
                  <span
                    className="text-xl flex-shrink-0"
                    style={{ color: "#c5a54e" }}
                    dangerouslySetInnerHTML={{ __html: item.icon }}
                  />
                  <div className="text-left">
                    <span
                      className="block text-sm tracking-wide"
                      style={{
                        fontFamily: "var(--font-medieval-sharp)",
                        color: "#8b1a1a",
                      }}
                    >
                      {item.label}
                    </span>
                    <span
                      className="text-base"
                      style={{
                        fontFamily: "var(--font-eb-garamond)",
                        color: "#4a3728",
                      }}
                    >
                      {item.value}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </ManuscriptBorder>
      </section>

      {/* =========================================================
          FOOTER — Vine border, knot design, copyright, Finis
          ========================================================= */}
      <footer className="mt-8">
        <VineBorder />
        <div
          className="px-6 py-12 text-center"
          style={{
            background: "linear-gradient(180deg, rgba(74,55,40,0.06) 0%, rgba(74,55,40,0.12) 100%)",
          }}
        >
          {/* Celtic knot / cross decoration */}
          <div className="flex justify-center mb-6" aria-hidden="true">
            <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
              {/* Outer circle */}
              <circle cx="30" cy="30" r="26" stroke="#4a3728" strokeWidth="1.5" fill="none" />
              <circle cx="30" cy="30" r="22" stroke="#c5a54e" strokeWidth="1" fill="none" />
              {/* Cross */}
              <line x1="30" y1="8" x2="30" y2="52" stroke="#8b1a1a" strokeWidth="2" />
              <line x1="8" y1="30" x2="52" y2="30" stroke="#8b1a1a" strokeWidth="2" />
              {/* Knot interlacing */}
              <circle cx="30" cy="30" r="10" stroke="#c5a54e" strokeWidth="1.5" fill="none" />
              <circle cx="30" cy="20" r="4" stroke="#1a4332" strokeWidth="1" fill="rgba(197,165,78,0.3)" />
              <circle cx="30" cy="40" r="4" stroke="#1a4332" strokeWidth="1" fill="rgba(197,165,78,0.3)" />
              <circle cx="20" cy="30" r="4" stroke="#1a4332" strokeWidth="1" fill="rgba(197,165,78,0.3)" />
              <circle cx="40" cy="30" r="4" stroke="#1a4332" strokeWidth="1" fill="rgba(197,165,78,0.3)" />
              {/* Center jewel */}
              <circle cx="30" cy="30" r="3" fill="#8b1a1a" />
              <circle cx="30" cy="30" r="1.5" fill="#c5a54e" />
            </svg>
          </div>

          {/* Gold leaf row */}
          <div className="flex items-center justify-center gap-2 mb-6" aria-hidden="true">
            <GoldLeaf variant="dot" />
            <GoldLeaf variant="diamond" />
            <GoldLeaf variant="circle" />
            <GoldLeaf variant="diamond" />
            <GoldLeaf variant="dot" />
          </div>

          <p
            className="text-sm tracking-wide mb-2"
            style={{
              fontFamily: "var(--font-eb-garamond)",
              color: "#4a3728",
            }}
          >
            Inscribed in the Year of Our Lord{" "}
            <span style={{ fontFamily: "var(--font-medieval-sharp)", color: "#c5a54e" }}>
              MMXXVI
            </span>
          </p>
          <p
            className="text-sm mb-4"
            style={{
              fontFamily: "var(--font-eb-garamond)",
              color: "#4a3728",
              opacity: 0.8,
            }}
          >
            All rights reserved by the hand of{" "}
            <span style={{ color: "#8b1a1a" }}>Methkal</span>, Artificer of Intelligence.
          </p>
          <p
            className="text-xs italic mb-6"
            style={{
              fontFamily: "var(--font-eb-garamond)",
              color: "#4a3728",
              opacity: 0.6,
            }}
          >
            This manuscript was composed with care, its letters set by the digital press,
            its borders drawn by steady hand and code alike.
          </p>

          {/* Back to top as medieval link */}
          <a
            href="#"
            className="inline-block text-sm tracking-wide transition-colors duration-300 hover:underline mb-8"
            style={{
              fontFamily: "var(--font-medieval-sharp)",
              color: "#8b1a1a",
            }}
          >
            &uarr; Return to the Top of the Scroll
          </a>

          {/* Final vine border */}
          <VineBorder className="max-w-xs mx-auto mb-6" />

          {/* Finis */}
          <p
            className="text-3xl"
            style={{
              fontFamily: "var(--font-medieval-sharp)",
              color: "#c5a54e",
              textShadow: "1px 1px 0 rgba(74,55,40,0.3)",
            }}
          >
            Finis
          </p>

          {/* Final gold leaf */}
          <div className="flex justify-center mt-4">
            <GoldLeaf variant="diamond" />
          </div>
        </div>
      </footer>
    </div>
  );
}
