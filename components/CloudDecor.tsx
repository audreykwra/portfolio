// Decorative, layered clouds for the hero background (pure SVG, no images).
// Add/remove/move clouds by editing the `clouds` array below.
// `w` = Tailwind width class, `anim` = float animation, `delay` = animation start offset.

type CloudConfig = {
  pos: string; // position classes
  w: string; // width classes
  anim: string; // animation class
  opacity: string; // opacity class
  delay?: string; // animation-delay (seconds)
};

const clouds: CloudConfig[] = [
  // ── top row ──
  { pos: "left-[3%] top-8", w: "w-32 md:w-48", anim: "animate-float-slow", opacity: "opacity-95" },
  { pos: "left-[22%] top-24", w: "w-20 md:w-28", anim: "animate-float", opacity: "opacity-80", delay: "1.5s" },
  { pos: "left-[40%] top-6", w: "w-16 md:w-24", anim: "animate-float-slow", opacity: "opacity-70", delay: "0.6s" },
  { pos: "right-[6%] top-10", w: "w-28 md:w-44", anim: "animate-float", opacity: "opacity-95", delay: "0.3s" },
  { pos: "right-[24%] top-28", w: "w-16 md:w-24", anim: "animate-float-slow", opacity: "opacity-70", delay: "2s" },

  // ── middle-left: fills space around the intro text & buttons ──
  { pos: "left-[2%] top-1/2", w: "w-24 md:w-40", anim: "animate-float", opacity: "opacity-80", delay: "0.9s" },
  { pos: "left-[28%] top-[58%]", w: "w-16 md:w-24", anim: "animate-float-slow", opacity: "opacity-70", delay: "2.2s" },

  // ── bottom row: fills the empty blue under the text/buttons ──
  { pos: "left-[6%] bottom-6", w: "w-28 md:w-44", anim: "animate-float", opacity: "opacity-90", delay: "2.5s" },
  { pos: "left-[34%] bottom-12", w: "w-20 md:w-28", anim: "animate-float-slow", opacity: "opacity-75", delay: "1.2s" },
  { pos: "right-[10%] bottom-8", w: "w-24 md:w-36", anim: "animate-float-slow", opacity: "opacity-80", delay: "0.5s" },
];

function Cloud({ className, style }: { className?: string; style?: React.CSSProperties }) {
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

export default function CloudDecor() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {clouds.map((c, i) => (
        <Cloud
          key={i}
          className={`${c.pos} ${c.w} ${c.anim} ${c.opacity} drop-shadow-sm`}
          style={c.delay ? { animationDelay: c.delay } : undefined}
        />
      ))}
    </div>
  );
}
