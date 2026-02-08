import Link from "next/link";

/* ================================================================
   Tropical / Tiki Paradise — Personal Website for Methkal
   Theme #30
   ================================================================ */

/* ─── Palette ─── */
const DEEP_NIGHT = "#0d1f2d";
const SUNSET_ORANGE = "#ff6b35";
const JUNGLE_GREEN = "#1db954";
const GOLDEN_SUN = "#ffd700";
const HIBISCUS_PINK = "#ff1493";
const LAGOON = "#40e0d0";

const HEADING_FONT = "var(--font-pacifico), cursive";
const BODY_FONT = "var(--font-rubik), sans-serif";

/* ─── Reusable tiny helpers ─── */

function Section({
  children,
  id,
  style,
}: {
  children?: React.ReactNode;
  id?: string;
  style?: React.CSSProperties;
}) {
  return (
    <section
      id={id}
      style={{
        position: "relative",
        width: "100%",
        overflow: "hidden",
        ...style,
      }}
    >
      {children}
    </section>
  );
}

function Container({
  children,
  style,
}: {
  children?: React.ReactNode;
  style?: React.CSSProperties;
}) {
  return (
    <div
      style={{
        maxWidth: 1120,
        margin: "0 auto",
        padding: "0 24px",
        position: "relative",
        zIndex: 2,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function SectionHeading({
  children,
  color,
  style,
}: {
  children?: React.ReactNode;
  color?: string;
  style?: React.CSSProperties;
}) {
  return (
    <h2
      style={{
        fontFamily: HEADING_FONT,
        fontSize: "clamp(2rem, 5vw, 3rem)",
        color: color ?? GOLDEN_SUN,
        textAlign: "center",
        marginBottom: 12,
        animation: "fade-up 0.7s ease-out both",
        ...style,
      }}
    >
      {children}
    </h2>
  );
}

function SectionSubtitle({
  children,
  style,
}: {
  children?: React.ReactNode;
  style?: React.CSSProperties;
}) {
  return (
    <p
      style={{
        fontFamily: BODY_FONT,
        fontSize: "1.05rem",
        color: "rgba(255,255,255,0.65)",
        textAlign: "center",
        maxWidth: 600,
        margin: "0 auto 48px",
        lineHeight: 1.6,
        ...style,
      }}
    >
      {children}
    </p>
  );
}

/* ─── SVG Decorations ─── */

function PalmTree({
  side,
  style,
}: {
  side: "left" | "right";
  style?: React.CSSProperties;
}) {
  const flip = side === "right" ? "scaleX(-1)" : "scaleX(1)";
  return (
    <svg
      width="160"
      height="320"
      viewBox="0 0 160 320"
      fill="none"
      style={{
        position: "absolute",
        bottom: 0,
        [side]: 0,
        transform: flip,
        opacity: 0.18,
        animation: "palm-sway 5s ease-in-out infinite",
        pointerEvents: "none",
        ...style,
      }}
    >
      {/* trunk */}
      <path
        d="M78 320 C78 240 82 180 80 120"
        stroke={JUNGLE_GREEN}
        strokeWidth="8"
        strokeLinecap="round"
      />
      {/* fronds */}
      <path
        d="M80 120 C60 80 20 60 0 70 C30 55 55 40 80 50"
        fill={JUNGLE_GREEN}
        opacity="0.7"
      />
      <path
        d="M80 120 C75 70 50 30 30 10 C55 25 75 50 80 80"
        fill={JUNGLE_GREEN}
        opacity="0.6"
      />
      <path
        d="M80 120 C100 70 130 30 155 15 C130 35 105 65 85 90"
        fill={JUNGLE_GREEN}
        opacity="0.65"
      />
      <path
        d="M80 120 C110 85 145 70 160 75 C135 65 105 55 80 60"
        fill={JUNGLE_GREEN}
        opacity="0.55"
      />
      <path
        d="M80 120 C85 65 95 20 110 0 C95 25 85 60 82 95"
        fill={JUNGLE_GREEN}
        opacity="0.5"
      />
    </svg>
  );
}

function MonsteraLeaf({
  side,
  style,
}: {
  side: "left" | "right";
  style?: React.CSSProperties;
}) {
  const flip = side === "right" ? "scaleX(-1)" : "scaleX(1)";
  return (
    <svg
      width="180"
      height="200"
      viewBox="0 0 180 200"
      fill="none"
      style={{
        position: "absolute",
        [side]: -10,
        transform: flip,
        opacity: 0.15,
        animation: "palm-sway 5s ease-in-out infinite",
        animationDelay: side === "right" ? "-2.5s" : "0s",
        pointerEvents: "none",
        ...style,
      }}
    >
      <path
        d="M90 190 C90 140 40 120 15 80 C30 100 60 100 70 80 C50 90 30 70 10 50 C35 65 55 55 65 35 C50 45 25 30 5 20 C40 25 65 20 80 10 C70 30 75 60 90 80 C100 50 110 25 140 15 C120 30 110 55 105 75 C125 55 150 50 170 55 C140 60 120 75 115 95 C135 80 155 80 175 90 C145 90 120 105 110 130 C130 120 155 125 170 135 C140 130 115 140 100 160 C100 170 95 180 90 190Z"
        fill={JUNGLE_GREEN}
      />
      {/* leaf holes */}
      <ellipse cx="55" cy="70" rx="8" ry="12" fill={DEEP_NIGHT} />
      <ellipse cx="75" cy="48" rx="6" ry="10" fill={DEEP_NIGHT} />
      <ellipse cx="115" cy="65" rx="7" ry="11" fill={DEEP_NIGHT} />
      <ellipse cx="128" cy="95" rx="6" ry="9" fill={DEEP_NIGHT} />
    </svg>
  );
}

function HibiscusFlower({
  color,
  size,
  style,
}: {
  color?: string;
  size?: number;
  style?: React.CSSProperties;
}) {
  const c = color ?? HIBISCUS_PINK;
  const s = size ?? 48;
  return (
    <svg
      width={s}
      height={s}
      viewBox="0 0 60 60"
      fill="none"
      style={{
        position: "absolute",
        pointerEvents: "none",
        animation: "float 6s ease-in-out infinite",
        ...style,
      }}
    >
      {/* 5 petals */}
      <ellipse cx="30" cy="14" rx="10" ry="14" fill={c} opacity="0.85" />
      <ellipse
        cx="46" cy="24"
        rx="10" ry="14"
        fill={c}
        opacity="0.8"
        transform="rotate(72 46 24)"
      />
      <ellipse
        cx="42" cy="44"
        rx="10" ry="14"
        fill={c}
        opacity="0.8"
        transform="rotate(144 42 44)"
      />
      <ellipse
        cx="18" cy="44"
        rx="10" ry="14"
        fill={c}
        opacity="0.8"
        transform="rotate(216 18 44)"
      />
      <ellipse
        cx="14" cy="24"
        rx="10" ry="14"
        fill={c}
        opacity="0.8"
        transform="rotate(288 14 24)"
      />
      {/* center */}
      <circle cx="30" cy="30" r="6" fill={GOLDEN_SUN} />
      <circle cx="30" cy="30" r="3" fill={SUNSET_ORANGE} />
    </svg>
  );
}

function TikiMask({
  size,
  color,
  style,
}: {
  size?: number;
  color?: string;
  style?: React.CSSProperties;
}) {
  const s = size ?? 80;
  const c = color ?? SUNSET_ORANGE;
  return (
    <svg
      width={s}
      height={s * 1.4}
      viewBox="0 0 80 112"
      fill="none"
      style={{
        position: "absolute",
        pointerEvents: "none",
        opacity: 0.2,
        ...style,
      }}
    >
      {/* face outline */}
      <path
        d="M40 4 C60 4 72 20 72 40 C72 70 60 100 40 108 C20 100 8 70 8 40 C8 20 20 4 40 4Z"
        fill={c}
      />
      {/* brow */}
      <path
        d="M18 30 C25 22 35 22 40 28 C45 22 55 22 62 30"
        stroke={DEEP_NIGHT}
        strokeWidth="3"
        fill="none"
      />
      {/* eyes */}
      <ellipse cx="28" cy="40" rx="8" ry="10" fill={DEEP_NIGHT} />
      <ellipse cx="52" cy="40" rx="8" ry="10" fill={DEEP_NIGHT} />
      <circle cx="28" cy="38" r="3" fill={GOLDEN_SUN} />
      <circle cx="52" cy="38" r="3" fill={GOLDEN_SUN} />
      {/* nose */}
      <path
        d="M36 52 C38 58 42 58 44 52"
        stroke={DEEP_NIGHT}
        strokeWidth="2"
        fill="none"
      />
      {/* mouth */}
      <path
        d="M24 68 C28 78 52 78 56 68"
        stroke={DEEP_NIGHT}
        strokeWidth="3"
        fill="none"
      />
      <line x1="32" y1="68" x2="32" y2="76" stroke={DEEP_NIGHT} strokeWidth="2" />
      <line x1="40" y1="68" x2="40" y2="78" stroke={DEEP_NIGHT} strokeWidth="2" />
      <line x1="48" y1="68" x2="48" y2="76" stroke={DEEP_NIGHT} strokeWidth="2" />
      {/* side patterns */}
      <path d="M12 50 L6 55 L12 60" stroke={c} strokeWidth="2" fill="none" />
      <path d="M68 50 L74 55 L68 60" stroke={c} strokeWidth="2" fill="none" />
    </svg>
  );
}

function WaveDivider({
  color,
  flip,
  style,
}: {
  color?: string;
  flip?: boolean;
  style?: React.CSSProperties;
}) {
  const c = color ?? DEEP_NIGHT;
  return (
    <div
      style={{
        width: "100%",
        lineHeight: 0,
        transform: flip ? "rotate(180deg)" : undefined,
        marginTop: flip ? 0 : -1,
        marginBottom: flip ? -1 : 0,
        ...style,
      }}
    >
      <svg
        viewBox="0 0 1440 80"
        fill="none"
        preserveAspectRatio="none"
        style={{ width: "100%", height: 60, display: "block" }}
      >
        <path
          d="M0 40 C240 80 480 0 720 40 C960 80 1200 0 1440 40 L1440 80 L0 80Z"
          fill={c}
        />
      </svg>
    </div>
  );
}

function BambooBorder({ style }: { style?: React.CSSProperties }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        gap: 0,
        width: "100%",
        height: 12,
        overflow: "hidden",
        opacity: 0.3,
        ...style,
      }}
    >
      {Array.from({ length: 40 }).map((_, i) => (
        <div
          key={i}
          style={{
            width: 36,
            height: 12,
            background: `linear-gradient(180deg, #c4a35a 0%, #8b6914 40%, #6b4f0a 60%, #c4a35a 100%)`,
            borderRight: "1px solid rgba(0,0,0,0.25)",
            borderRadius: "1px",
            position: "relative",
          }}
        />
      ))}
    </div>
  );
}

function Fireflies({ count, style }: { count?: number; style?: React.CSSProperties }) {
  const n = count ?? 12;
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        overflow: "hidden",
        ...style,
      }}
    >
      {Array.from({ length: n }).map((_, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            width: 4,
            height: 4,
            borderRadius: "50%",
            background: GOLDEN_SUN,
            boxShadow: `0 0 8px 3px ${GOLDEN_SUN}`,
            opacity: 0.4 + (i % 4) * 0.15,
            left: `${(i * 29 + 7) % 100}%`,
            top: `${(i * 37 + 13) % 100}%`,
            animation: `float 6s ease-in-out infinite`,
            animationDelay: `${(i * 0.7) % 5}s`,
          }}
        />
      ))}
    </div>
  );
}

function CocktailUmbrella({ style }: { style?: React.CSSProperties }) {
  return (
    <svg
      width="50"
      height="60"
      viewBox="0 0 50 60"
      fill="none"
      style={{
        position: "absolute",
        pointerEvents: "none",
        opacity: 0.2,
        ...style,
      }}
    >
      {/* umbrella canopy */}
      <path d="M25 5 L5 30 L45 30 Z" fill={HIBISCUS_PINK} />
      <path d="M25 5 L15 30 L25 30 Z" fill={SUNSET_ORANGE} opacity="0.6" />
      <path d="M25 5 L35 30 L25 30 Z" fill={LAGOON} opacity="0.5" />
      {/* stick */}
      <line x1="25" y1="5" x2="25" y2="58" stroke={GOLDEN_SUN} strokeWidth="2" />
      {/* curl at bottom */}
      <path d="M25 58 C22 62 18 58 20 55" stroke={GOLDEN_SUN} strokeWidth="1.5" fill="none" />
    </svg>
  );
}

function TropicalDrink({ style }: { style?: React.CSSProperties }) {
  return (
    <svg
      width="44"
      height="60"
      viewBox="0 0 44 60"
      fill="none"
      style={{
        position: "absolute",
        pointerEvents: "none",
        opacity: 0.18,
        ...style,
      }}
    >
      {/* glass */}
      <path d="M10 18 L14 52 L30 52 L34 18 Z" fill={LAGOON} opacity="0.5" />
      {/* liquid */}
      <path d="M11 24 L14 52 L30 52 L33 24 Z" fill={SUNSET_ORANGE} opacity="0.6" />
      {/* rim */}
      <ellipse cx="22" cy="18" rx="12" ry="3" fill={LAGOON} opacity="0.3" />
      {/* straw */}
      <line x1="28" y1="4" x2="24" y2="35" stroke={HIBISCUS_PINK} strokeWidth="2" />
      {/* fruit slice */}
      <circle cx="28" cy="14" r="5" fill={GOLDEN_SUN} opacity="0.8" />
      <path d="M25 14 L28 10 L31 14" fill={SUNSET_ORANGE} opacity="0.6" />
      {/* stem */}
      <rect x="20" y="52" width="4" height="4" fill="rgba(255,255,255,0.15)" />
      <rect x="16" y="56" width="12" height="2" rx="1" fill="rgba(255,255,255,0.15)" />
    </svg>
  );
}

/* ─── Card Components ─── */

function ProjectCard({
  title,
  description,
  tag,
  tagColor,
  icon,
  style,
}: {
  title: string;
  description: string;
  tag: string;
  tagColor: string;
  icon: React.ReactNode;
  style?: React.CSSProperties;
}) {
  return (
    <div
      style={{
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: 16,
        padding: "32px 28px",
        transition: "transform 0.3s, box-shadow 0.3s",
        position: "relative",
        overflow: "hidden",
        ...style,
      }}
    >
      {/* bamboo top accent */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 3,
          background: `linear-gradient(90deg, ${SUNSET_ORANGE}, ${HIBISCUS_PINK}, ${LAGOON})`,
        }}
      />
      <div style={{ marginBottom: 16 }}>{icon}</div>
      <span
        style={{
          fontFamily: BODY_FONT,
          fontSize: "0.7rem",
          fontWeight: 600,
          color: tagColor,
          textTransform: "uppercase",
          letterSpacing: "0.1em",
          background: `${tagColor}18`,
          padding: "4px 10px",
          borderRadius: 20,
          display: "inline-block",
          marginBottom: 12,
        }}
      >
        {tag}
      </span>
      <h3
        style={{
          fontFamily: HEADING_FONT,
          fontSize: "1.35rem",
          color: "#fff",
          marginBottom: 10,
        }}
      >
        {title}
      </h3>
      <p
        style={{
          fontFamily: BODY_FONT,
          fontSize: "0.92rem",
          color: "rgba(255,255,255,0.55)",
          lineHeight: 1.6,
        }}
      >
        {description}
      </p>
      <div
        style={{
          marginTop: 20,
          display: "flex",
          alignItems: "center",
          gap: 6,
          color: LAGOON,
          fontFamily: BODY_FONT,
          fontSize: "0.85rem",
          fontWeight: 500,
        }}
      >
        View Project
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path
            d="M3 8h10M9 4l4 4-4 4"
            stroke={LAGOON}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}

function ServiceCard({
  title,
  description,
  icon,
  accentColor,
  style,
}: {
  title: string;
  description: string;
  icon: React.ReactNode;
  accentColor: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      style={{
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: 16,
        padding: "36px 28px",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
        ...style,
      }}
    >
      <div
        style={{
          width: 64,
          height: 64,
          borderRadius: "50%",
          background: `${accentColor}15`,
          border: `2px solid ${accentColor}40`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          margin: "0 auto 20px",
        }}
      >
        {icon}
      </div>
      <h3
        style={{
          fontFamily: HEADING_FONT,
          fontSize: "1.25rem",
          color: "#fff",
          marginBottom: 10,
        }}
      >
        {title}
      </h3>
      <p
        style={{
          fontFamily: BODY_FONT,
          fontSize: "0.9rem",
          color: "rgba(255,255,255,0.55)",
          lineHeight: 1.6,
        }}
      >
        {description}
      </p>
    </div>
  );
}

function StatBlock({
  value,
  label,
  color,
  style,
}: {
  value: string;
  label: string;
  color: string;
  style?: React.CSSProperties;
}) {
  return (
    <div style={{ textAlign: "center", ...style }}>
      <div
        style={{
          fontFamily: HEADING_FONT,
          fontSize: "2rem",
          color,
          lineHeight: 1.2,
        }}
      >
        {value}
      </div>
      <div
        style={{
          fontFamily: BODY_FONT,
          fontSize: "0.82rem",
          color: "rgba(255,255,255,0.5)",
          marginTop: 4,
          textTransform: "uppercase",
          letterSpacing: "0.08em",
        }}
      >
        {label}
      </div>
    </div>
  );
}

/* ─── Small Icon SVGs ─── */

function IconBrain() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
      <path
        d="M16 4c-3 0-5.5 1.5-7 4C7 9 5 11.5 5 15c0 3 1.5 5 4 6v5a2 2 0 002 2h10a2 2 0 002-2v-5c2.5-1 4-3 4-6 0-3.5-2-6-4-7-1.5-2.5-4-4-7-4z"
        stroke={LAGOON}
        strokeWidth="1.5"
        fill="none"
      />
      <path d="M16 8v12M12 12h8M12 16h8" stroke={LAGOON} strokeWidth="1" opacity="0.6" />
    </svg>
  );
}

function IconPipeline() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
      <rect x="3" y="6" width="8" height="6" rx="2" stroke={JUNGLE_GREEN} strokeWidth="1.5" />
      <rect x="21" y="6" width="8" height="6" rx="2" stroke={JUNGLE_GREEN} strokeWidth="1.5" />
      <rect x="12" y="20" width="8" height="6" rx="2" stroke={JUNGLE_GREEN} strokeWidth="1.5" />
      <path d="M11 9h10M7 12v5l9 3M25 12v5l-9 3" stroke={JUNGLE_GREEN} strokeWidth="1" opacity="0.6" />
    </svg>
  );
}

function IconVoice() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
      <rect x="12" y="4" width="8" height="14" rx="4" stroke={HIBISCUS_PINK} strokeWidth="1.5" />
      <path d="M8 16c0 4.4 3.6 8 8 8s8-3.6 8-8" stroke={HIBISCUS_PINK} strokeWidth="1.5" fill="none" />
      <line x1="16" y1="24" x2="16" y2="28" stroke={HIBISCUS_PINK} strokeWidth="1.5" />
      <line x1="12" y1="28" x2="20" y2="28" stroke={HIBISCUS_PINK} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function IconCode() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
      <path d="M12 10L6 16l6 6" stroke={GOLDEN_SUN} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M20 10l6 6-6 6" stroke={GOLDEN_SUN} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="18" y1="6" x2="14" y2="26" stroke={GOLDEN_SUN} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function IconStrategy() {
  return (
    <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
      <circle cx="15" cy="15" r="12" stroke={SUNSET_ORANGE} strokeWidth="1.5" />
      <path d="M15 7v8l5 4" stroke={SUNSET_ORANGE} strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="15" cy="15" r="2" fill={SUNSET_ORANGE} />
    </svg>
  );
}

function IconModel() {
  return (
    <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
      <path
        d="M15 3l10 6v12l-10 6L5 21V9l10-6z"
        stroke={LAGOON}
        strokeWidth="1.5"
        fill="none"
      />
      <path d="M15 3v12l10 6M15 15L5 9" stroke={LAGOON} strokeWidth="1" opacity="0.5" />
    </svg>
  );
}

function IconIntegration() {
  return (
    <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
      <circle cx="8" cy="15" r="4" stroke={JUNGLE_GREEN} strokeWidth="1.5" />
      <circle cx="22" cy="8" r="4" stroke={JUNGLE_GREEN} strokeWidth="1.5" />
      <circle cx="22" cy="22" r="4" stroke={JUNGLE_GREEN} strokeWidth="1.5" />
      <path d="M12 14l6-4M12 16l6 4" stroke={JUNGLE_GREEN} strokeWidth="1.5" />
    </svg>
  );
}

function IconWorkshop() {
  return (
    <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
      <rect x="4" y="6" width="22" height="16" rx="2" stroke={HIBISCUS_PINK} strokeWidth="1.5" fill="none" />
      <path d="M4 11h22" stroke={HIBISCUS_PINK} strokeWidth="1" opacity="0.5" />
      <circle cx="15" cy="17" r="3" stroke={HIBISCUS_PINK} strokeWidth="1.5" />
      <line x1="11" y1="25" x2="19" y2="25" stroke={HIBISCUS_PINK} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

/* ─── Sunset gradient background for hero ─── */
const heroGradient =
  "linear-gradient(180deg, #ff6b35 0%, #ff1493 25%, #8b1a8f 55%, #2d1454 80%, #0d1f2d 100%)";

/* ================================================================
   MAIN PAGE
   ================================================================ */

export default function TropicalTikiPage() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: DEEP_NIGHT,
        color: "#fff",
        fontFamily: BODY_FONT,
        overflowX: "hidden",
      }}
    >
      {/* ─── Top Nav Bar ─── */}
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          background: "rgba(13,31,45,0.85)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          padding: "14px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Link
          href="/"
          style={{
            fontFamily: HEADING_FONT,
            fontSize: "1.3rem",
            color: GOLDEN_SUN,
            textDecoration: "none",
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            <path
              d="M14 4l-7 7 7 7"
              stroke={GOLDEN_SUN}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Home
        </Link>
        <div style={{ display: "flex", gap: 28, alignItems: "center" }}>
          {["About", "Projects", "Services", "Newsletter", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              style={{
                fontFamily: BODY_FONT,
                fontSize: "0.85rem",
                color: "rgba(255,255,255,0.65)",
                textDecoration: "none",
                letterSpacing: "0.03em",
                fontWeight: 500,
              }}
            >
              {item}
            </a>
          ))}
        </div>
      </nav>

      {/* ================================================================
          HERO SECTION
         ================================================================ */}
      <Section
        id="hero"
        style={{
          background: heroGradient,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          paddingTop: 80,
        }}
      >
        {/* Decorative elements */}
        <PalmTree side="left" style={{ bottom: 0, opacity: 0.22, height: 400 }} />
        <PalmTree side="right" style={{ bottom: 0, opacity: 0.18, height: 360 }} />

        <HibiscusFlower
          color={HIBISCUS_PINK}
          size={60}
          style={{ top: "15%", left: "8%", animationDelay: "-1s" }}
        />
        <HibiscusFlower
          color={GOLDEN_SUN}
          size={44}
          style={{ top: "25%", right: "12%", animationDelay: "-3s" }}
        />
        <HibiscusFlower
          color={LAGOON}
          size={36}
          style={{ bottom: "20%", left: "15%", animationDelay: "-2s" }}
        />

        <CocktailUmbrella style={{ top: "12%", right: "6%", opacity: 0.15 }} />
        <TropicalDrink style={{ bottom: "15%", right: "8%", opacity: 0.12 }} />

        <TikiMask
          size={70}
          color={GOLDEN_SUN}
          style={{ bottom: "10%", left: "5%", opacity: 0.1 }}
        />

        {/* Fireflies in hero */}
        <Fireflies count={16} />

        <Container
          style={{
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          {/* Tiki greeting */}
          <div
            style={{
              fontFamily: BODY_FONT,
              fontSize: "0.85rem",
              color: GOLDEN_SUN,
              textTransform: "uppercase",
              letterSpacing: "0.25em",
              marginBottom: 16,
              animation: "fade-in 0.6s ease-out both",
            }}
          >
            Aloha! Welcome to my island
          </div>

          {/* Name */}
          <h1
            style={{
              fontFamily: HEADING_FONT,
              fontSize: "clamp(3rem, 10vw, 6.5rem)",
              color: "#fff",
              margin: "0 0 8px",
              textShadow: `0 0 40px rgba(255,107,53,0.4), 0 0 80px rgba(255,20,147,0.2)`,
              animation: "fade-up 0.7s ease-out both",
              lineHeight: 1.1,
            }}
          >
            Methkal
          </h1>

          {/* Title */}
          <h2
            style={{
              fontFamily: BODY_FONT,
              fontSize: "clamp(1.1rem, 3vw, 1.5rem)",
              fontWeight: 500,
              color: GOLDEN_SUN,
              marginBottom: 20,
              animation: "fade-up 0.7s ease-out both",
              animationDelay: "0.15s",
            }}
          >
            Software Engineer &amp; AI Consultant
          </h2>

          {/* Subtitle */}
          <p
            style={{
              fontFamily: BODY_FONT,
              fontSize: "clamp(0.95rem, 2vw, 1.15rem)",
              color: "rgba(255,255,255,0.8)",
              maxWidth: 620,
              lineHeight: 1.7,
              marginBottom: 40,
              animation: "fade-up 0.7s ease-out both",
              animationDelay: "0.3s",
            }}
          >
            I build AI-powered products, write about machine learning, and help
            companies integrate AI into their workflows.
          </p>

          {/* CTA buttons */}
          <div
            style={{
              display: "flex",
              gap: 16,
              flexWrap: "wrap",
              justifyContent: "center",
              animation: "fade-up 0.7s ease-out both",
              animationDelay: "0.45s",
            }}
          >
            <a
              href="#projects"
              style={{
                fontFamily: BODY_FONT,
                fontWeight: 600,
                fontSize: "0.95rem",
                padding: "14px 36px",
                background: `linear-gradient(135deg, ${SUNSET_ORANGE}, ${HIBISCUS_PINK})`,
                color: "#fff",
                borderRadius: 50,
                textDecoration: "none",
                border: "none",
                boxShadow: `0 4px 20px rgba(255,107,53,0.35)`,
                display: "inline-block",
              }}
            >
              View Projects
            </a>
            <a
              href="#contact"
              style={{
                fontFamily: BODY_FONT,
                fontWeight: 600,
                fontSize: "0.95rem",
                padding: "14px 36px",
                background: "transparent",
                color: "#fff",
                borderRadius: 50,
                textDecoration: "none",
                border: `2px solid rgba(255,255,255,0.3)`,
                display: "inline-block",
              }}
            >
              Get in Touch
            </a>
          </div>

          {/* Scroll indicator */}
          <div
            style={{
              marginTop: 60,
              animation: "float 6s ease-in-out infinite",
            }}
          >
            <svg width="24" height="36" viewBox="0 0 24 36" fill="none">
              <rect
                x="1"
                y="1"
                width="22"
                height="34"
                rx="11"
                stroke="rgba(255,255,255,0.3)"
                strokeWidth="2"
              />
              <circle cx="12" cy="12" r="3" fill="rgba(255,255,255,0.5)" />
            </svg>
          </div>
        </Container>
      </Section>

      {/* Wave transition from hero to about */}
      <WaveDivider color="#0f2a3d" />

      {/* ================================================================
          ABOUT SECTION
         ================================================================ */}
      <Section
        id="about"
        style={{
          background: "#0f2a3d",
          padding: "100px 0 80px",
        }}
      >
        <Fireflies count={8} />
        <MonsteraLeaf side="left" style={{ top: 40 }} />
        <MonsteraLeaf side="right" style={{ top: 200 }} />

        <HibiscusFlower
          color={HIBISCUS_PINK}
          size={32}
          style={{ top: 20, right: "20%", animationDelay: "-1.5s" }}
        />

        <Container>
          <SectionHeading>About Me</SectionHeading>
          <BambooBorder style={{ marginBottom: 48 }} />

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "280px 1fr",
              gap: 48,
              alignItems: "start",
              animation: "fade-up 0.7s ease-out both",
              animationDelay: "0.2s",
            }}
          >
            {/* Profile photo placeholder */}
            <div
              style={{
                width: 280,
                height: 320,
                borderRadius: 20,
                background: `linear-gradient(135deg, ${SUNSET_ORANGE}25, ${HIBISCUS_PINK}25, ${LAGOON}25)`,
                border: `3px solid ${SUNSET_ORANGE}30`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                position: "relative",
                overflow: "hidden",
              }}
            >
              {/* Tiki mask inside profile area */}
              <svg width="100" height="120" viewBox="0 0 80 112" fill="none">
                <path
                  d="M40 4 C60 4 72 20 72 40 C72 70 60 100 40 108 C20 100 8 70 8 40 C8 20 20 4 40 4Z"
                  fill={SUNSET_ORANGE}
                  opacity="0.3"
                />
                <ellipse cx="28" cy="40" rx="8" ry="10" fill={DEEP_NIGHT} opacity="0.5" />
                <ellipse cx="52" cy="40" rx="8" ry="10" fill={DEEP_NIGHT} opacity="0.5" />
                <circle cx="28" cy="38" r="3" fill={GOLDEN_SUN} opacity="0.7" />
                <circle cx="52" cy="38" r="3" fill={GOLDEN_SUN} opacity="0.7" />
                <path
                  d="M24 68 C28 78 52 78 56 68"
                  stroke={DEEP_NIGHT}
                  strokeWidth="2"
                  fill="none"
                  opacity="0.4"
                />
              </svg>
              <span
                style={{
                  fontFamily: HEADING_FONT,
                  fontSize: "0.9rem",
                  color: "rgba(255,255,255,0.4)",
                  marginTop: 12,
                }}
              >
                Profile Photo
              </span>
              {/* corner hibiscus */}
              <HibiscusFlower
                color={HIBISCUS_PINK}
                size={36}
                style={{ top: -8, right: -8, opacity: 0.5, animation: "none" }}
              />
            </div>

            {/* Bio text */}
            <div>
              <p
                style={{
                  fontFamily: BODY_FONT,
                  fontSize: "1.05rem",
                  color: "rgba(255,255,255,0.75)",
                  lineHeight: 1.8,
                  marginBottom: 20,
                }}
              >
                Hi there! I&apos;m Methkal, a software engineer and AI consultant
                with over 8 years of experience building intelligent systems. I
                specialize in machine learning, natural language processing, and
                computer vision -- crafting AI-powered products that solve real
                problems.
              </p>
              <p
                style={{
                  fontFamily: BODY_FONT,
                  fontSize: "1.05rem",
                  color: "rgba(255,255,255,0.75)",
                  lineHeight: 1.8,
                  marginBottom: 20,
                }}
              >
                When I&apos;m not training models or writing code, you&apos;ll find me
                publishing insights in my weekly newsletter, consulting with
                companies on AI strategy, or mentoring the next generation of ML
                engineers. I believe in making AI accessible and practical for
                everyone.
              </p>
              <p
                style={{
                  fontFamily: BODY_FONT,
                  fontSize: "1.05rem",
                  color: "rgba(255,255,255,0.75)",
                  lineHeight: 1.8,
                  marginBottom: 32,
                }}
              >
                My approach blends deep technical expertise with a keen eye for
                product design, ensuring every solution I build is not just
                powerful -- but delightful to use.
              </p>

              {/* Stats row */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(4, 1fr)",
                  gap: 24,
                  padding: "28px 0",
                  borderTop: "1px solid rgba(255,255,255,0.08)",
                  borderBottom: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                <StatBlock value="20+" label="AI Projects" color={SUNSET_ORANGE} />
                <StatBlock value="5K+" label="Subscribers" color={LAGOON} />
                <StatBlock value="30+" label="Clients" color={HIBISCUS_PINK} />
                <StatBlock value="8+" label="Years" color={GOLDEN_SUN} />
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Wave transition */}
      <WaveDivider color={DEEP_NIGHT} />

      {/* ================================================================
          PROJECTS SECTION
         ================================================================ */}
      <Section
        id="projects"
        style={{
          background: DEEP_NIGHT,
          padding: "100px 0 80px",
        }}
      >
        <Fireflies count={10} />

        <PalmTree side="right" style={{ bottom: 0, opacity: 0.1, height: 300 }} />

        <HibiscusFlower
          color={GOLDEN_SUN}
          size={40}
          style={{ top: 60, left: "5%", animationDelay: "-0.5s" }}
        />
        <TikiMask
          size={60}
          color={SUNSET_ORANGE}
          style={{ top: 40, right: "4%", opacity: 0.08 }}
        />
        <CocktailUmbrella style={{ bottom: 80, left: "3%", opacity: 0.1 }} />

        <Container>
          <SectionHeading color={LAGOON}>Projects</SectionHeading>
          <SectionSubtitle>
            A curated collection of AI-powered products and tools that push the
            boundaries of what machines can do.
          </SectionSubtitle>
          <BambooBorder style={{ marginBottom: 48 }} />

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: 24,
            }}
          >
            <ProjectCard
              title="Neural Canvas"
              description="An AI-powered art generation platform that transforms text prompts into stunning visual masterpieces using cutting-edge diffusion models and custom-trained style adapters."
              tag="Generative AI"
              tagColor={HIBISCUS_PINK}
              icon={<IconBrain />}
              style={{
                animation: "fade-up 0.7s ease-out both",
                animationDelay: "0.1s",
              }}
            />
            <ProjectCard
              title="DataFlow"
              description="A visual ML pipeline orchestrator that lets teams build, version, and deploy machine learning workflows with drag-and-drop simplicity and enterprise-grade reliability."
              tag="ML Ops"
              tagColor={JUNGLE_GREEN}
              icon={<IconPipeline />}
              style={{
                animation: "fade-up 0.7s ease-out both",
                animationDelay: "0.2s",
              }}
            />
            <ProjectCard
              title="SynthVoice"
              description="A voice cloning platform powered by advanced neural TTS that creates lifelike speech synthesis from just minutes of sample audio, supporting 40+ languages."
              tag="Voice AI"
              tagColor={SUNSET_ORANGE}
              icon={<IconVoice />}
              style={{
                animation: "fade-up 0.7s ease-out both",
                animationDelay: "0.3s",
              }}
            />
            <ProjectCard
              title="CodeMentor AI"
              description="An AI pair programming assistant that understands your codebase context, suggests refactors, catches bugs in real-time, and explains complex code in plain language."
              tag="Developer Tools"
              tagColor={GOLDEN_SUN}
              icon={<IconCode />}
              style={{
                animation: "fade-up 0.7s ease-out both",
                animationDelay: "0.4s",
              }}
            />
          </div>
        </Container>
      </Section>

      {/* Wave transition */}
      <WaveDivider color="#0f2a3d" />

      {/* ================================================================
          SERVICES SECTION
         ================================================================ */}
      <Section
        id="services"
        style={{
          background: "#0f2a3d",
          padding: "100px 0 80px",
        }}
      >
        <Fireflies count={6} />
        <MonsteraLeaf side="right" style={{ top: 60 }} />
        <HibiscusFlower
          color={LAGOON}
          size={42}
          style={{ bottom: 60, right: "10%", animationDelay: "-2s" }}
        />
        <TropicalDrink style={{ top: 30, left: "6%", opacity: 0.1 }} />

        <Container>
          <SectionHeading color={SUNSET_ORANGE}>Services</SectionHeading>
          <SectionSubtitle>
            From strategy to deployment, I help companies harness the full power
            of artificial intelligence.
          </SectionSubtitle>
          <BambooBorder style={{ marginBottom: 48 }} />

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: 24,
            }}
          >
            <ServiceCard
              title="AI Strategy Consulting"
              description="Comprehensive AI roadmaps tailored to your business goals, identifying high-impact opportunities and building a phased implementation plan."
              icon={<IconStrategy />}
              accentColor={SUNSET_ORANGE}
              style={{
                animation: "fade-up 0.7s ease-out both",
                animationDelay: "0.1s",
              }}
            />
            <ServiceCard
              title="Custom Model Development"
              description="End-to-end development of bespoke ML models, from data collection and labeling to training, evaluation, and production deployment."
              icon={<IconModel />}
              accentColor={LAGOON}
              style={{
                animation: "fade-up 0.7s ease-out both",
                animationDelay: "0.2s",
              }}
            />
            <ServiceCard
              title="AI Integration & APIs"
              description="Seamlessly integrate AI capabilities into your existing products through robust APIs, SDKs, and microservice architectures that scale."
              icon={<IconIntegration />}
              accentColor={JUNGLE_GREEN}
              style={{
                animation: "fade-up 0.7s ease-out both",
                animationDelay: "0.3s",
              }}
            />
            <ServiceCard
              title="AI Training & Workshops"
              description="Hands-on workshops and training programs for your team, from ML fundamentals to advanced deep learning and prompt engineering."
              icon={<IconWorkshop />}
              accentColor={HIBISCUS_PINK}
              style={{
                animation: "fade-up 0.7s ease-out both",
                animationDelay: "0.4s",
              }}
            />
          </div>
        </Container>
      </Section>

      {/* Wave transition */}
      <WaveDivider color={DEEP_NIGHT} />

      {/* ================================================================
          NEWSLETTER SECTION
         ================================================================ */}
      <Section
        id="newsletter"
        style={{
          background: DEEP_NIGHT,
          padding: "100px 0 80px",
          position: "relative",
        }}
      >
        <Fireflies count={14} />
        <PalmTree side="left" style={{ bottom: 0, opacity: 0.08, height: 280 }} />
        <PalmTree side="right" style={{ bottom: 0, opacity: 0.06, height: 240 }} />

        <HibiscusFlower
          color={HIBISCUS_PINK}
          size={48}
          style={{ top: "10%", right: "8%", animationDelay: "-1s" }}
        />
        <HibiscusFlower
          color={GOLDEN_SUN}
          size={34}
          style={{ bottom: "15%", left: "6%", animationDelay: "-3.5s" }}
        />

        <TikiMask
          size={55}
          color={LAGOON}
          style={{ top: "5%", left: "4%", opacity: 0.07 }}
        />

        <Container>
          <div
            style={{
              maxWidth: 640,
              margin: "0 auto",
              textAlign: "center",
              animation: "fade-up 0.7s ease-out both",
            }}
          >
            {/* Newsletter icon */}
            <div
              style={{
                width: 80,
                height: 80,
                borderRadius: "50%",
                background: `linear-gradient(135deg, ${SUNSET_ORANGE}20, ${HIBISCUS_PINK}20)`,
                border: `2px solid ${SUNSET_ORANGE}35`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 24px",
                animation: "float 6s ease-in-out infinite",
              }}
            >
              <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                <rect
                  x="4"
                  y="8"
                  width="28"
                  height="20"
                  rx="3"
                  stroke={SUNSET_ORANGE}
                  strokeWidth="2"
                  fill="none"
                />
                <path
                  d="M4 11l14 9 14-9"
                  stroke={SUNSET_ORANGE}
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <SectionHeading color={HIBISCUS_PINK}>The AI Pulse</SectionHeading>
            <p
              style={{
                fontFamily: BODY_FONT,
                fontSize: "1.05rem",
                color: "rgba(255,255,255,0.7)",
                lineHeight: 1.7,
                marginBottom: 8,
              }}
            >
              A weekly newsletter covering the latest in AI, machine learning
              breakthroughs, practical tutorials, and industry insights. Join
              5,000+ subscribers who stay ahead of the curve.
            </p>
            <p
              style={{
                fontFamily: BODY_FONT,
                fontSize: "0.85rem",
                color: "rgba(255,255,255,0.4)",
                marginBottom: 32,
              }}
            >
              Delivered every Tuesday. No spam. Unsubscribe anytime.
            </p>

            <BambooBorder style={{ marginBottom: 32 }} />

            {/* Email signup form placeholder */}
            <div
              style={{
                display: "flex",
                gap: 12,
                maxWidth: 480,
                margin: "0 auto",
                animation: "fade-up 0.7s ease-out both",
                animationDelay: "0.2s",
              }}
            >
              <div
                style={{
                  flex: 1,
                  height: 52,
                  borderRadius: 50,
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  display: "flex",
                  alignItems: "center",
                  padding: "0 20px",
                  fontFamily: BODY_FONT,
                  fontSize: "0.9rem",
                  color: "rgba(255,255,255,0.35)",
                }}
              >
                Enter your email address...
              </div>
              <div
                style={{
                  height: 52,
                  padding: "0 28px",
                  borderRadius: 50,
                  background: `linear-gradient(135deg, ${SUNSET_ORANGE}, ${HIBISCUS_PINK})`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: BODY_FONT,
                  fontWeight: 600,
                  fontSize: "0.9rem",
                  color: "#fff",
                  cursor: "pointer",
                  boxShadow: `0 4px 16px rgba(255,107,53,0.3)`,
                  whiteSpace: "nowrap",
                }}
              >
                Subscribe
              </div>
            </div>

            {/* Trust signals */}
            <div
              style={{
                display: "flex",
                gap: 24,
                justifyContent: "center",
                marginTop: 24,
                flexWrap: "wrap",
              }}
            >
              {[
                { icon: "5K+", label: "subscribers" },
                { icon: "150+", label: "editions" },
                { icon: "4.9", label: "avg rating" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    fontFamily: BODY_FONT,
                    fontSize: "0.8rem",
                    color: "rgba(255,255,255,0.4)",
                  }}
                >
                  <span style={{ color: GOLDEN_SUN, fontWeight: 600 }}>
                    {stat.icon}
                  </span>
                  {stat.label}
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* Wave transition */}
      <WaveDivider color="#0a1922" />

      {/* ================================================================
          CONTACT SECTION
         ================================================================ */}
      <Section
        id="contact"
        style={{
          background: "#0a1922",
          padding: "100px 0 40px",
        }}
      >
        <Fireflies count={8} />
        <MonsteraLeaf side="left" style={{ bottom: 100 }} />
        <MonsteraLeaf side="right" style={{ bottom: 60 }} />

        <HibiscusFlower
          color={LAGOON}
          size={38}
          style={{ top: "8%", left: "12%", animationDelay: "-1.5s" }}
        />
        <CocktailUmbrella style={{ top: "5%", right: "10%", opacity: 0.1 }} />

        <Container>
          <SectionHeading color={LAGOON}>Get in Touch</SectionHeading>
          <SectionSubtitle>
            Have a project in mind or just want to say aloha? Reach out through
            any of these channels.
          </SectionSubtitle>
          <BambooBorder style={{ marginBottom: 48 }} />

          {/* Social Links */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: 20,
              maxWidth: 800,
              margin: "0 auto 60px",
              animation: "fade-up 0.7s ease-out both",
              animationDelay: "0.2s",
            }}
          >
            {/* Twitter */}
            <a
              href="https://twitter.com/methkal_"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 12,
                padding: "28px 16px",
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.06)",
                borderRadius: 16,
                textDecoration: "none",
                transition: "transform 0.3s",
              }}
            >
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: "50%",
                  background: `${LAGOON}15`,
                  border: `2px solid ${LAGOON}30`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill={LAGOON}>
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </div>
              <span
                style={{
                  fontFamily: BODY_FONT,
                  fontSize: "0.9rem",
                  color: "#fff",
                  fontWeight: 500,
                }}
              >
                Twitter
              </span>
              <span
                style={{
                  fontFamily: BODY_FONT,
                  fontSize: "0.78rem",
                  color: "rgba(255,255,255,0.4)",
                }}
              >
                @methkal_
              </span>
            </a>

            {/* LinkedIn */}
            <a
              href="https://linkedin.com/in/methkal"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 12,
                padding: "28px 16px",
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.06)",
                borderRadius: 16,
                textDecoration: "none",
                transition: "transform 0.3s",
              }}
            >
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: "50%",
                  background: `${SUNSET_ORANGE}15`,
                  border: `2px solid ${SUNSET_ORANGE}30`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill={SUNSET_ORANGE}>
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </div>
              <span
                style={{
                  fontFamily: BODY_FONT,
                  fontSize: "0.9rem",
                  color: "#fff",
                  fontWeight: 500,
                }}
              >
                LinkedIn
              </span>
              <span
                style={{
                  fontFamily: BODY_FONT,
                  fontSize: "0.78rem",
                  color: "rgba(255,255,255,0.4)",
                }}
              >
                /in/methkal
              </span>
            </a>

            {/* GitHub */}
            <a
              href="https://github.com/methkal"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 12,
                padding: "28px 16px",
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.06)",
                borderRadius: 16,
                textDecoration: "none",
                transition: "transform 0.3s",
              }}
            >
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: "50%",
                  background: `${JUNGLE_GREEN}15`,
                  border: `2px solid ${JUNGLE_GREEN}30`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill={JUNGLE_GREEN}>
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                </svg>
              </div>
              <span
                style={{
                  fontFamily: BODY_FONT,
                  fontSize: "0.9rem",
                  color: "#fff",
                  fontWeight: 500,
                }}
              >
                GitHub
              </span>
              <span
                style={{
                  fontFamily: BODY_FONT,
                  fontSize: "0.78rem",
                  color: "rgba(255,255,255,0.4)",
                }}
              >
                @methkal
              </span>
            </a>

            {/* Newsletter */}
            <a
              href="#newsletter"
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 12,
                padding: "28px 16px",
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.06)",
                borderRadius: 16,
                textDecoration: "none",
                transition: "transform 0.3s",
              }}
            >
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: "50%",
                  background: `${HIBISCUS_PINK}15`,
                  border: `2px solid ${HIBISCUS_PINK}30`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                  <rect
                    x="3"
                    y="5"
                    width="18"
                    height="14"
                    rx="2"
                    stroke={HIBISCUS_PINK}
                    strokeWidth="1.5"
                  />
                  <path
                    d="M3 8l9 6 9-6"
                    stroke={HIBISCUS_PINK}
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <span
                style={{
                  fontFamily: BODY_FONT,
                  fontSize: "0.9rem",
                  color: "#fff",
                  fontWeight: 500,
                }}
              >
                Newsletter
              </span>
              <span
                style={{
                  fontFamily: BODY_FONT,
                  fontSize: "0.78rem",
                  color: "rgba(255,255,255,0.4)",
                }}
              >
                The AI Pulse
              </span>
            </a>
          </div>

          {/* Tiki divider */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 16,
              marginBottom: 40,
            }}
          >
            <div
              style={{
                height: 1,
                flex: 1,
                maxWidth: 200,
                background: `linear-gradient(90deg, transparent, ${SUNSET_ORANGE}30, transparent)`,
              }}
            />
            <svg width="40" height="56" viewBox="0 0 80 112" fill="none" style={{ opacity: 0.2 }}>
              <path
                d="M40 4 C60 4 72 20 72 40 C72 70 60 100 40 108 C20 100 8 70 8 40 C8 20 20 4 40 4Z"
                fill={GOLDEN_SUN}
              />
              <ellipse cx="28" cy="40" rx="8" ry="10" fill={DEEP_NIGHT} />
              <ellipse cx="52" cy="40" rx="8" ry="10" fill={DEEP_NIGHT} />
              <circle cx="28" cy="38" r="3" fill={GOLDEN_SUN} />
              <circle cx="52" cy="38" r="3" fill={GOLDEN_SUN} />
              <path
                d="M24 68 C28 78 52 78 56 68"
                stroke={DEEP_NIGHT}
                strokeWidth="2"
                fill="none"
              />
            </svg>
            <div
              style={{
                height: 1,
                flex: 1,
                maxWidth: 200,
                background: `linear-gradient(90deg, transparent, ${SUNSET_ORANGE}30, transparent)`,
              }}
            />
          </div>

          {/* Footer / Copyright */}
          <footer
            style={{
              textAlign: "center",
              padding: "20px 0 40px",
            }}
          >
            <p
              style={{
                fontFamily: HEADING_FONT,
                fontSize: "1.6rem",
                color: GOLDEN_SUN,
                marginBottom: 12,
              }}
            >
              Methkal
            </p>
            <p
              style={{
                fontFamily: BODY_FONT,
                fontSize: "0.82rem",
                color: "rgba(255,255,255,0.35)",
                marginBottom: 8,
                lineHeight: 1.6,
              }}
            >
              Built with passion, powered by AI, inspired by the tropics.
            </p>
            <p
              style={{
                fontFamily: BODY_FONT,
                fontSize: "0.78rem",
                color: "rgba(255,255,255,0.25)",
              }}
            >
              &copy; {new Date().getFullYear()} Methkal. All rights reserved.
            </p>

            {/* Bottom decorative hibiscus row */}
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: 12,
                marginTop: 24,
                opacity: 0.15,
              }}
            >
              {[HIBISCUS_PINK, SUNSET_ORANGE, GOLDEN_SUN, LAGOON, JUNGLE_GREEN].map(
                (c, i) => (
                  <svg key={i} width="18" height="18" viewBox="0 0 60 60" fill="none">
                    <ellipse cx="30" cy="14" rx="10" ry="14" fill={c} opacity="0.85" />
                    <ellipse
                      cx="46" cy="24"
                      rx="10" ry="14"
                      fill={c}
                      opacity="0.8"
                      transform="rotate(72 46 24)"
                    />
                    <ellipse
                      cx="42" cy="44"
                      rx="10" ry="14"
                      fill={c}
                      opacity="0.8"
                      transform="rotate(144 42 44)"
                    />
                    <ellipse
                      cx="18" cy="44"
                      rx="10" ry="14"
                      fill={c}
                      opacity="0.8"
                      transform="rotate(216 18 44)"
                    />
                    <ellipse
                      cx="14" cy="24"
                      rx="10" ry="14"
                      fill={c}
                      opacity="0.8"
                      transform="rotate(288 14 24)"
                    />
                    <circle cx="30" cy="30" r="5" fill={GOLDEN_SUN} />
                  </svg>
                )
              )}
            </div>
          </footer>
        </Container>
      </Section>
    </div>
  );
}
