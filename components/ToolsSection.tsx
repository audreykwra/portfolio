"use client";

import { useEffect, useRef, useState } from "react";

// ── Edit your tools here ──
// `name` is the logo's alt text. It is not shown: the plates carry the logos
// alone, so a screen reader still gets the name while the row stays uncluttered.
// `icon` is a logo in /public/images/tools/.
const tools = [
  { name: "Figma", icon: "/images/tools/figma.svg" },
  { name: "Canva", icon: "/images/tools/canva.svg" },
  { name: "Miro", icon: "/images/tools/miro.svg" },
  { name: "Framer", icon: "/images/tools/framer.svg" },
  { name: "Webflow", icon: "/images/tools/webflow.svg" },
  { name: "Squarespace", icon: "/images/tools/squarespace.svg" },
  { name: "HTML5", icon: "/images/tools/html5.svg" },
  { name: "CSS3", icon: "/images/tools/css3.svg" },
  { name: "JavaScript", icon: "/images/tools/javascript.svg" },
  { name: "Python", icon: "/images/tools/python.svg" },
  { name: "JSON", icon: "/images/tools/json.svg" },
  { name: "React Native", icon: "/images/tools/react-native.svg" },
  { name: "Expo", icon: "/images/tools/expo.svg" },
  { name: "Claude Code", icon: "/images/tools/claude-code.svg" },
  { name: "Zapier", icon: "/images/tools/zapier.svg" },
  { name: "Mailchimp", icon: "/images/tools/mailchimp.svg" },
  { name: "Meta Ads Manager", icon: "/images/tools/meta-ads.svg" },
  { name: "Google Workspace", icon: "/images/tools/google-workspace.svg" },
  { name: "Google Docs", icon: "/images/tools/google-docs.svg" },
  { name: "Google Sheets", icon: "/images/tools/google-sheets.svg" },
  { name: "Microsoft Word", icon: "/images/tools/word.svg" },
  { name: "Microsoft PowerPoint", icon: "/images/tools/powerpoint.svg" },
  { name: "Microsoft Excel", icon: "/images/tools/excel.svg" },
];

// The blanket the plates are laid on: the same red gingham as the rest of the
// picnic, in square checks, run edge to edge across the page.
const blanket = {
  backgroundColor: "#FFFDF5",
  backgroundImage:
    "repeating-linear-gradient(90deg, rgba(198,66,44,0.78) 0 30px, rgba(198,66,44,0) 30px 60px), repeating-linear-gradient(0deg, rgba(198,66,44,0.78) 0 30px, rgba(198,66,44,0) 30px 60px)",
};

// The row fades out at both ends. A mask does this over a patterned background,
// where a gradient overlay in one flat colour could not.
const fadeEdges = {
  maskImage:
    "linear-gradient(to right, transparent, #000 6%, #000 94%, transparent)",
  WebkitMaskImage:
    "linear-gradient(to right, transparent, #000 6%, #000 94%, transparent)",
};

// The crimped edge of a paper plate: a ring of small circles around the rim,
// filled the same colour as the disc so they read as one fluted outline.
const FLUTES = 32;
const flutes = Array.from({ length: FLUTES }, (_, i) => {
  const angle = (i / FLUTES) * Math.PI * 2;
  return {
    x: 50 + Math.cos(angle) * 44.5,
    y: 50 + Math.sin(angle) * 44.5,
  };
});

// One paper plate: a fluted rim, a raised ring, and a recessed well with the
// logo sitting in it.
function Plate({ name, icon }: { name: string; icon?: string }) {
  const [imageOk, setImageOk] = useState(true);
  const imgRef = useRef<HTMLImageElement>(null);

  // The page is server-rendered, so a missing file's `error` event fires before
  // React attaches `onError` below. On mount, ask the element whether it
  // already finished with no pixels.
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) {
      setImageOk(false);
    }
  }, [icon]);

  const initials = name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="relative h-[4.75rem] w-[4.75rem] shrink-0 transition-transform duration-200 hover:scale-105 md:h-[6.5rem] md:w-[6.5rem]">
      <svg
        aria-hidden
        viewBox="0 0 100 100"
        className="absolute inset-0 h-full w-full drop-shadow-[0_6px_10px_rgba(31,31,31,0.28)]"
      >
        {/* the crimped rim */}
        <g fill="#FFFDF5">
          {flutes.map((f, i) => (
            <circle key={i} cx={f.x} cy={f.y} r="5.2" />
          ))}
          <circle cx="50" cy="50" r="44.5" />
        </g>
        {/* the step down from rim to well */}
        <circle cx="50" cy="50" r="37" fill="#F7F0E1" />
        <circle
          cx="50"
          cy="50"
          r="37"
          fill="none"
          stroke="#E4D7C1"
          strokeWidth="1.4"
        />
        {/* the well itself, a touch lighter so it reads as a dish not a hole */}
        <circle cx="50" cy="50" r="28" fill="#FFFDF5" />
        <circle
          cx="50"
          cy="50"
          r="28"
          fill="none"
          stroke="#E4D7C1"
          strokeWidth="1.1"
          opacity="0.8"
        />
      </svg>

      <div className="absolute inset-0 flex items-center justify-center">
        {icon && imageOk ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            ref={imgRef}
            src={icon}
            alt={name}
            onError={() => setImageOk(false)}
            className="h-7 w-7 object-contain md:h-10 md:w-10"
          />
        ) : (
          <span className="text-sm font-extrabold text-ink/55 md:text-base">
            {initials}
          </span>
        )}
      </div>
    </div>
  );
}

export default function ToolsSection() {
  // render the list twice so the marquee loops seamlessly
  const loop = [...tools, ...tools];

  return (
    // Full bleed: the blanket is the section, so it runs to both page edges
    // with no cream showing beside it.
    <section
      id="tools"
      className="relative overflow-hidden py-8 md:py-10"
      style={blanket}
    >
      {/* ── Heading, above the plates ── */}
      <div className="px-5 text-center">
        {/* Both lines carry a red halo as well as a shadow: white type over a
            red-and-white check disappears wherever it crosses a white square,
            and the thin script needs it most. */}
        <p className="font-hand text-xl leading-none text-white [text-shadow:0_0_10px_rgba(158,53,32,0.95),0_1px_3px_rgba(0,0,0,0.5)] md:text-2xl">
          help yourself
        </p>
        <h2 className="mt-1 text-2xl font-extrabold leading-tight text-white [text-shadow:0_0_12px_rgba(158,53,32,0.95),0_1px_3px_rgba(0,0,0,0.45)] md:text-3xl">
          What I&rsquo;m Bringing
        </h2>
        <span
          aria-hidden
          className="mx-auto mt-3 block h-1 w-14 rounded-full bg-white/75"
        />
      </div>

      {/* ── The plates, laid out and moving on their own ── */}
      <div className="relative mt-6 overflow-hidden" style={fadeEdges}>
        <div className="flex w-max animate-marquee items-center gap-5 hover:[animation-play-state:paused] motion-reduce:animate-none md:gap-7">
          {loop.map((tool, i) => (
            <Plate key={i} name={tool.name} icon={tool.icon} />
          ))}
        </div>
      </div>
    </section>
  );
}
