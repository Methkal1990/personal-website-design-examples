import Link from "next/link";

const versions = [
  { id: 1, name: "Brutalist", vibe: "Raw & Unfiltered" },
  { id: 2, name: "Editorial", vibe: "Luxury Magazine" },
  { id: 3, name: "Cyberpunk", vibe: "Neon Terminal" },
  { id: 4, name: "Organic", vibe: "Nature & Warmth" },
  { id: 5, name: "Art Deco", vibe: "Golden Glamour" },
  { id: 6, name: "Memphis", vibe: "Bold & Playful" },
  { id: 7, name: "Zen", vibe: "Japanese Minimal" },
  { id: 8, name: "Industrial", vibe: "Dark Blueprint" },
  { id: 9, name: "Aurora", vibe: "Gradient Dreams" },
  { id: 10, name: "Swiss", vibe: "Type Authority" },
  { id: 11, name: "Pixel", vibe: "8-bit Arcade" },
  { id: 12, name: "Neomorphism", vibe: "Soft & Tactile" },
  { id: 13, name: "Newspaper", vibe: "Classic Broadsheet" },
  { id: 14, name: "Vaporwave", vibe: "Retro Nostalgia" },
  { id: 15, name: "Moroccan", vibe: "Ornate Geometry" },
  { id: 16, name: "Bauhaus", vibe: "Primary Geometry" },
  { id: 17, name: "Cosmic", vibe: "Deep Space" },
  { id: 18, name: "Noir", vibe: "Shadow & Mystery" },
  { id: 19, name: "Groovy", vibe: "Retro 70s Funk" },
  { id: 20, name: "Steampunk", vibe: "Brass & Clockwork" },
  { id: 21, name: "Scandinavian", vibe: "Nordic Hygge" },
  { id: 22, name: "Underwater", vibe: "Deep Ocean" },
  { id: 23, name: "Pop Art", vibe: "Comic Bold" },
  { id: 24, name: "Medieval", vibe: "Illuminated Script" },
  { id: 25, name: "Glitch", vibe: "Digital Corruption" },
  { id: 26, name: "Chalkboard", vibe: "Classroom Sketch" },
  { id: 27, name: "Neon Brutal", vibe: "Raw & Electric" },
  { id: 28, name: "Polaroid", vibe: "Vintage Photo" },
  { id: 29, name: "Origami", vibe: "Paper Craft" },
  { id: 30, name: "Tropical", vibe: "Tiki Paradise" },
];

export default function Hub() {
  return (
    <div className="min-h-screen bg-[#fafafa] flex flex-col items-center justify-center px-6 py-16" style={{ fontFamily: "var(--font-geist-sans)" }}>
      <div className="max-w-3xl w-full text-center mb-16">
        <h1 className="text-5xl font-bold tracking-tight text-[#111] mb-3">
          Methkal
        </h1>
        <p className="text-[#888] text-lg">Choose a design direction</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl w-full">
        {versions.map((v) => (
          <Link
            key={v.id}
            href={`/${v.id}`}
            className="group relative flex items-center gap-5 rounded-xl border border-[#e5e5e5] bg-white px-6 py-5 transition-all duration-200 hover:border-[#111] hover:shadow-[0_2px_20px_rgba(0,0,0,0.06)]"
          >
            <span className="text-3xl font-bold text-[#ddd] transition-colors duration-200 group-hover:text-[#111]" style={{ fontFamily: "var(--font-geist-mono)" }}>
              {String(v.id).padStart(2, "0")}
            </span>
            <div className="flex flex-col">
              <span className="text-[#111] font-semibold text-sm">{v.name}</span>
              <span className="text-[#999] text-xs">{v.vibe}</span>
            </div>
            <svg className="ml-auto w-4 h-4 text-[#ccc] transition-all duration-200 group-hover:text-[#111] group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        ))}
      </div>
    </div>
  );
}
