// ── Garden-and-sky backdrop for the case-study pages ──
// The homepage opens on sky with floating clouds and closes on a grassy shelf
// of flowerpots. A detail page had neither, so it read as a different site. This
// puts the same two ends around the case study: sky behind the intro, a meadow
// under the closing sections, and cream in between where the reading happens.
//
// Everything here is behind the content and pointer-events-none. The middle of
// the page is deliberately left almost bare: a case study is a long read, and
// decoration behind body copy costs more than it gives.
//
// Cloud and grass shapes are the same ones used by CloudDecor.tsx and
// ProcessBreakdown.tsx, so the vocabulary matches rather than merely rhymes.

type Drift = {
  pos: string; // position classes
  w: string; // width classes
  anim: string; // float animation
  opacity: string;
  delay?: string;
};

// Clouds in the sky band at the top, over the intro.
const skyClouds: Drift[] = [
  {
    pos: "left-[4%] top-10",
    w: "w-28 md:w-44",
    anim: "animate-float-slow",
    opacity: "opacity-90",
  },
  {
    pos: "right-[5%] top-16",
    w: "w-24 md:w-40",
    anim: "animate-float",
    opacity: "opacity-80",
    delay: "0.8s",
  },
  {
    pos: "left-[26%] top-40",
    w: "w-16 md:w-24",
    anim: "animate-float",
    opacity: "opacity-60",
    delay: "1.9s",
  },
  {
    pos: "right-[28%] top-44",
    w: "w-14 md:w-20",
    anim: "animate-float-slow",
    opacity: "opacity-55",
    delay: "1.2s",
  },
];

// A few more drifting far down the page, in the gutters beside the content.
// Hidden below xl, where there is no gutter and they would sit under the text.
const gutterClouds: Drift[] = [
  {
    pos: "left-[1.5%] top-[22%]",
    w: "w-24",
    anim: "animate-float-slow",
    opacity: "opacity-40",
    delay: "0.4s",
  },
  {
    pos: "right-[2%] top-[38%]",
    w: "w-20",
    anim: "animate-float",
    opacity: "opacity-35",
    delay: "2.1s",
  },
  {
    pos: "left-[2%] top-[56%]",
    w: "w-20",
    anim: "animate-float",
    opacity: "opacity-35",
    delay: "1.4s",
  },
  {
    pos: "right-[1.5%] top-[72%]",
    w: "w-24",
    anim: "animate-float-slow",
    opacity: "opacity-40",
    delay: "0.9s",
  },
];

// Grass along the bottom edge of the meadow. `left` is a percentage across the
// page; the sizes vary so the run does not read as a repeated stamp.
const grass: { left: string; w: string; delay: string }[] = [
  { left: "2%", w: "w-16", delay: "0s" },
  { left: "9%", w: "w-12", delay: "-1.3s" },
  { left: "16%", w: "w-20", delay: "-2.4s" },
  { left: "25%", w: "w-14", delay: "-0.7s" },
  { left: "33%", w: "w-16", delay: "-1.9s" },
  { left: "41%", w: "w-12", delay: "-3.1s" },
  { left: "49%", w: "w-20", delay: "-0.4s" },
  { left: "58%", w: "w-14", delay: "-2.7s" },
  { left: "66%", w: "w-16", delay: "-1.1s" },
  { left: "74%", w: "w-12", delay: "-2.2s" },
  { left: "82%", w: "w-20", delay: "-0.9s" },
  { left: "91%", w: "w-14", delay: "-1.6s" },
];

// Small blooms dotted through the meadow, in the accents the flowerpots use.
const blooms: { left: string; bottom: string; color: string; delay: string }[] =
  [
    { left: "7%", bottom: "2.5rem", color: "#F2A0B6", delay: "-0.5s" },
    { left: "21%", bottom: "3.75rem", color: "#FFD166", delay: "-2.1s" },
    { left: "37%", bottom: "2.75rem", color: "#B9A7E6", delay: "-1.2s" },
    { left: "53%", bottom: "4rem", color: "#E8995C", delay: "-2.8s" },
    { left: "70%", bottom: "2.5rem", color: "#F2A0B6", delay: "-1.7s" },
    { left: "86%", bottom: "3.75rem", color: "#FFD166", delay: "-0.3s" },
  ];

function Cloud({
  className,
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 120 70"
      fill="white"
      className={`absolute ${className ?? ""}`}
      style={style}
      aria-hidden
    >
      <ellipse cx="60" cy="50" rx="52" ry="18" />
      <circle cx="42" cy="34" r="22" />
      <circle cx="70" cy="30" r="26" />
      <circle cx="92" cy="40" r="18" />
      <circle cx="26" cy="42" r="16" />
    </svg>
  );
}

function GrassTuft({
  className,
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 40 28"
      className={`absolute origin-bottom animate-grass-sway text-grass motion-reduce:animate-none ${className ?? ""}`}
      style={style}
    >
      <path
        d="M20 28 C 15 21 9 16 3 12 M20 28 C 16 19 14 11 12 3 M20 28 C 21 19 23 11 27 4 M20 28 C 25 21 31 16 37 13"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
        opacity="0.75"
      />
    </svg>
  );
}

function Bloom({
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
      aria-hidden
      viewBox="0 0 24 34"
      className={`absolute origin-bottom animate-sway motion-reduce:animate-none ${className ?? ""}`}
      style={style}
    >
      <path
        d="M12 34 C 12 26 12 20 12 14"
        stroke="#6FB86A"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="12" cy="6" r="4.5" fill={color} />
      <circle cx="6.5" cy="10" r="3.6" fill={color} />
      <circle cx="17.5" cy="10" r="3.6" fill={color} />
      <circle cx="12" cy="12.5" r="2.4" fill="#FFD166" />
    </svg>
  );
}

export default function ProjectPageDecor() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* ── Sky over the intro, dissolving into the page ── */}
      <div className="absolute inset-x-0 top-0 h-[26rem] bg-gradient-to-b from-sky-soft via-sky-soft/50 to-transparent md:h-[34rem]" />
      {skyClouds.map((c, i) => (
        <Cloud
          key={`sky-${i}`}
          className={`${c.pos} ${c.w} ${c.anim} ${c.opacity} drop-shadow-sm motion-reduce:animate-none`}
          style={c.delay ? { animationDelay: c.delay } : undefined}
        />
      ))}

      {/* ── Clouds drifting down the gutters beside the case study ── */}
      {gutterClouds.map((c, i) => (
        <Cloud
          key={`gutter-${i}`}
          className={`hidden xl:block ${c.pos} ${c.w} ${c.anim} ${c.opacity} motion-reduce:animate-none`}
          style={c.delay ? { animationDelay: c.delay } : undefined}
        />
      ))}

      {/* ── Meadow along the bottom, where the page hands off to the footer ──
          A gradient for the haze, then a solid band for the ground itself, so
          the grass has something to stand on rather than fading out mid-blade. */}
      <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-grass-soft via-grass-soft/50 to-transparent md:h-80" />
      <div className="absolute inset-x-0 bottom-0 h-10 bg-grass-soft md:h-12" />
      {blooms.map((b, i) => (
        <Bloom
          key={`bloom-${i}`}
          color={b.color}
          className="hidden h-14 w-10 md:block"
          style={{ left: b.left, bottom: b.bottom, animationDelay: b.delay }}
        />
      ))}
      {grass.map((g, i) => (
        <GrassTuft
          key={`grass-${i}`}
          className={`bottom-1 ${g.w}`}
          style={{ left: g.left, animationDelay: g.delay }}
        />
      ))}
    </div>
  );
}
