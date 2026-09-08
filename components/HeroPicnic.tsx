import Button from "@/components/Button";

// ── The homepage hero, as a portfolio cover on a picnic blanket ──
// A gingham cloth on the grass with PORT / FOLIO stacked across it in chunky
// glossy lettering, the year and the name on torn paper labels, stars tucked
// into the letters, and the rest of the picnic set out on the grass around it:
// fruit, a paper plate, a basket and a jug, with daisies nodding between them. The
// cloth settles on a long loop so the cover breathes rather than sitting still.
//
// The lettering is three copies of the same word stacked: a thick cream outline
// at the back, a dark green bevel offset below it, and the gradient face on
// top. `paint-order: stroke fill` is what keeps each stroke behind its own fill
// instead of eating into the letterform.
//
// Edit the COPY in the `hero` object below.

const hero = {
  titleTop: "Port",
  titleBottom: "Folio",
  year: "2026",
  name: "Audrey Kowara",
  roles: ["UI/UX Designer", "Graphic Designer", "Product Designer", "UX Researcher", "Digital Marketing", "Front-End Developer"],
};

// Positions keep the paper labels around the title instead of adding rows below it.
const rolePositions = [
  "left-[6%] bottom-[94px] -rotate-6 md:left-[4%] md:top-[28%] md:bottom-auto",
  "right-[5%] bottom-[82px] rotate-6 md:right-[3%] md:top-[34%] md:bottom-auto",
  "left-[4%] bottom-[53px] rotate-3 md:left-[3%] md:top-[57%] md:bottom-auto",
  "right-[7%] bottom-[43px] -rotate-6 md:right-[4%] md:top-[60%] md:bottom-auto",
  "left-[8%] bottom-[16px] -rotate-3 md:left-[12%] md:bottom-[8%]",
  "right-[3%] bottom-[9px] rotate-3 md:right-[9%] md:bottom-[6%]",
];

// Red-and-cream gingham: two sets of translucent stripes crossing, so the
// overlaps darken on their own the way woven check does.
const gingham = {
  backgroundColor: "#FFFDF5",
  backgroundImage:
    "repeating-linear-gradient(90deg, rgba(216,92,92,0.42) 0 34px, rgba(216,92,92,0) 34px 68px), repeating-linear-gradient(0deg, rgba(216,92,92,0.42) 0 34px, rgba(216,92,92,0) 34px 68px)",
};

// The cloth's edge. Uneven so it reads as fabric, not a card.
const clothClip = {
  clipPath:
    "polygon(1% 4%, 12% 0.5%, 27% 3%, 41% 0%, 56% 2.5%, 70% 0.5%, 85% 3%, 99% 1%, 98% 15%, 100% 31%, 98.5% 47%, 100% 63%, 98% 79%, 99.5% 97%, 86% 99.5%, 71% 97%, 57% 100%, 42% 97.5%, 28% 99.5%, 13% 97%, 1.5% 99%, 2.5% 82%, 0.5% 66%, 2% 50%, 0% 34%, 1.5% 18%)",
};

// Torn paper, the kind you'd label things with.
const tornPaper = {
  clipPath:
    "polygon(0.5% 10%, 18% 0%, 40% 7%, 62% 0%, 84% 8%, 99.5% 2%, 99% 90%, 82% 100%, 60% 92%, 38% 100%, 16% 92%, 1% 99%)",
};

function StackedWord({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const stroke = { paintOrder: "stroke fill" as const };
  return (
    <span
      className={`relative inline-block font-black leading-[0.82] tracking-tight drop-shadow-[0_12px_16px_rgba(31,31,31,0.3)] ${className ?? ""}`}
    >
      {/* the thick cream rim, farthest back */}
      <span
        aria-hidden
        className="absolute inset-0"
        style={{
          ...stroke,
          WebkitTextStrokeWidth: "0.2em",
          WebkitTextStrokeColor: "#FFFDF5",
          color: "#FFFDF5",
        }}
      >
        {text}
      </span>
      {/* a dark green bevel, dropped just below so the letters have thickness */}
      <span
        aria-hidden
        className="absolute inset-0 translate-y-[0.055em]"
        style={{
          ...stroke,
          WebkitTextStrokeWidth: "0.11em",
          WebkitTextStrokeColor: "#3B7530",
          color: "#3B7530",
        }}
      >
        {text}
      </span>
      {/* the glossy face */}
      <span className="relative bg-gradient-to-b from-[#C2E489] via-[#7FBF52] to-[#4E9A3C] bg-clip-text text-transparent">
        {text}
      </span>
    </span>
  );
}

function Glint({ className }: { className: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 40 40"
      className={`absolute animate-glint text-white motion-reduce:hidden ${className}`}
    >
      <path
        d="M20 0 L23 17 L40 20 L23 23 L20 40 L17 23 L0 20 L17 17 Z"
        fill="currentColor"
      />
    </svg>
  );
}

// A strawberry tucked into the lettering, where the reference has a wooden star.
function Strawberry({ className }: { className: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 40 44"
      className={`absolute animate-twinkle motion-reduce:animate-none ${className}`}
    >
      <path
        d="M20 42 C 10 42 5 33 5 24 C 5 16 12 12 20 12 C 28 12 35 16 35 24 C 35 33 30 42 20 42 Z"
        fill="#D8443F"
      />
      <g fill="#FFFDF5" opacity="0.9">
        <ellipse cx="14" cy="22" rx="1.6" ry="2.2" />
        <ellipse cx="24" cy="20" rx="1.6" ry="2.2" />
        <ellipse cx="19" cy="28" rx="1.6" ry="2.2" />
        <ellipse cx="28" cy="29" rx="1.6" ry="2.2" />
        <ellipse cx="11" cy="31" rx="1.6" ry="2.2" />
      </g>
      <path
        d="M20 14 L11 9 L18 9 L20 2 L22 9 L29 9 Z"
        fill="#5FA85B"
      />
      <path d="M20 2 v6" stroke="#4F8F45" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

function Apple({ className }: { className: string }) {
  return (
    <svg aria-hidden viewBox="0 0 60 62" className={`absolute ${className}`}>
      <path
        d="M30 16 C 22 8 8 12 8 28 C 8 46 20 60 30 60 C 40 60 52 46 52 28 C 52 12 38 8 30 16 Z"
        fill="#CE3B3B"
      />
      <path
        d="M30 16 C 30 10 31 5 34 2"
        stroke="#6E4527"
        strokeWidth="3.5"
        strokeLinecap="round"
        fill="none"
      />
      <path d="M31 11 C 38 4 48 6 48 6 C 48 6 44 15 34 14 Z" fill="#5FA85B" />
      <ellipse
        cx="18"
        cy="26"
        rx="5.5"
        ry="9"
        fill="#FFFFFF"
        opacity="0.4"
        transform="rotate(-18 18 26)"
      />
    </svg>
  );
}

function Cherries({ className }: { className: string }) {
  return (
    <svg aria-hidden viewBox="0 0 66 62" className={`absolute ${className}`}>
      <path
        d="M20 42 C 24 24 34 12 46 6 M44 44 C 44 26 46 14 46 6"
        stroke="#6E9E4A"
        strokeWidth="3.5"
        strokeLinecap="round"
        fill="none"
      />
      <path d="M46 6 C 54 2 62 6 62 6 C 62 6 56 13 47 11 Z" fill="#5FA85B" />
      <circle cx="18" cy="48" r="13" fill="#CE3B3B" />
      <circle cx="46" cy="50" r="12" fill="#B02F2F" />
      <ellipse cx="13" cy="43" rx="3.5" ry="5" fill="#FFFFFF" opacity="0.45" />
      <ellipse cx="41" cy="45" rx="3" ry="4.5" fill="#FFFFFF" opacity="0.35" />
    </svg>
  );
}

// A paper plate with the cutlery laid on it. The dashed ring is the fluted rim:
// a dashed stroke pleats itself, so the edge stays even at any size.
function PaperPlate({ className }: { className: string }) {
  return (
    <svg aria-hidden viewBox="0 0 64 64" className={`absolute ${className}`}>
      <circle cx="32" cy="33" r="26" fill="#F1E7D5" />
      <circle
        cx="32"
        cy="33"
        r="22.6"
        fill="none"
        stroke="#E3D6BE"
        strokeWidth="6"
        strokeDasharray="3 5.4"
      />
      <circle cx="32" cy="33" r="19" fill="#FFFDF5" />
      <g transform="rotate(-10 32 33)">
        <g fill="#CE3B3B">
          <rect x="21.6" y="17" width="1.9" height="8" rx="0.95" />
          <rect x="24.6" y="17" width="1.9" height="8" rx="0.95" />
          <rect x="27.6" y="17" width="1.9" height="8" rx="0.95" />
          <rect x="21.2" y="23" width="8.7" height="7" rx="2.6" />
          <rect x="23.8" y="28" width="3.5" height="24" rx="1.75" />
        </g>
      </g>
      <g transform="rotate(10 32 33)">
        <g fill="#CE3B3B">
          <path d="M38.4 18 C 42.6 20.5 43.6 26 42.6 31 L 38.4 31 Z" />
          <rect x="38.6" y="29" width="3.5" height="23" rx="1.75" />
        </g>
      </g>
    </svg>
  );
}

// The lemonade and basket that sit at the top of the cloth. Drawn flat, in the
// same vocabulary as the fruit above, because a photographic still life beside
// hand-drawn apples read as clip art borrowed from somewhere else.
function PicnicSet({ className }: { className: string }) {
  return (
    <svg aria-hidden viewBox="0 0 220 160" className={`absolute ${className}`}>
      <defs>
        {/* Gingham woven the way the cloth below is: the checks darken where
            both stripes cross. */}
        <pattern
          id="picnic-gingham"
          width="10"
          height="10"
          patternUnits="userSpaceOnUse"
        >
          <rect width="10" height="10" fill="#FFFDF5" />
          <rect width="5" height="5" fill="#D8443F" opacity="0.85" />
          <rect x="5" width="5" height="5" fill="#D8443F" opacity="0.4" />
          <rect y="5" width="5" height="5" fill="#D8443F" opacity="0.4" />
        </pattern>
      </defs>

      {/* ── Lemonade jug ── */}
      <path
        d="M84 78 C 99 80 101 103 86 108"
        stroke="#FFFDF5"
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
        opacity="0.75"
      />
      <path
        d="M32 66 C 24 62 20 56 21 50 C 27 54 33 59 36 63 Z"
        fill="#FFFDF5"
        opacity="0.6"
      />
      <path
        d="M32 66 L38 132 C 39 141 45 146 54 146 L70 146 C 79 146 85 141 86 132 L92 66 Z"
        fill="#FFFDF5"
        opacity="0.6"
      />
      <path
        d="M35 84 L40 131 C 41 138 46 142 54 142 L70 142 C 78 142 83 138 84 131 L89 84 Z"
        fill="#F4C64F"
      />
      <g>
        <circle cx="52" cy="110" r="11" fill="#FBE39B" stroke="#EFB93C" strokeWidth="2.5" />
        <g stroke="#EFB93C" strokeWidth="1.6" strokeLinecap="round">
          <path d="M52 101 v18" />
          <path d="M43 110 h18" />
        </g>
        <circle cx="72" cy="126" r="8.5" fill="#FBE39B" stroke="#EFB93C" strokeWidth="2.2" />
        <path d="M72 118 v16" stroke="#EFB93C" strokeWidth="1.6" strokeLinecap="round" />
      </g>
      <g fill="#5FA85B">
        <ellipse cx="64" cy="96" rx="7" ry="4.5" transform="rotate(-24 64 96)" />
        <ellipse cx="45" cy="129" rx="6" ry="4" transform="rotate(18 45 129)" />
      </g>
      <rect x="41" y="76" width="5" height="42" rx="2.5" fill="#FFFFFF" opacity="0.5" />

      {/* ── Basket: bread and apples first, so the rim overlaps them ── */}
      <g transform="rotate(22 188 62)">
        <ellipse cx="188" cy="62" rx="12" ry="29" fill="#E0AC69" />
        <g stroke="#C4884A" strokeWidth="3" strokeLinecap="round">
          <path d="M182 46 l10 -5" />
          <path d="M182 60 l10 -5" />
          <path d="M182 74 l10 -5" />
        </g>
      </g>
      <g>
        <circle cx="139" cy="88" r="11" fill="#CE3B3B" />
        <circle cx="161" cy="86" r="10" fill="#B02F2F" />
        <path d="M150 80 c 8 -8 18 -6 18 -6 c 0 0 -4 9 -14 8 Z" fill="#5FA85B" />
        <ellipse cx="134" cy="84" rx="2.6" ry="4" fill="#FFFFFF" opacity="0.4" />
      </g>

      {/* Handle */}
      <path
        d="M132 98 C 132 48 184 48 184 98"
        stroke="#B07A3C"
        strokeWidth="9"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M132 98 C 132 48 184 48 184 98"
        stroke="#C79557"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />

      {/* Body */}
      <rect x="98" y="92" width="116" height="15" rx="7.5" fill="#B07A3C" />
      <path
        d="M104 107 L208 107 L200 141 C 198 148 192 152 185 152 L127 152 C 120 152 114 148 112 141 Z"
        fill="#C08A4E"
      />
      <g stroke="#A2703A" strokeWidth="3" strokeLinecap="round" opacity="0.85">
        <path d="M108 118 h96" />
        <path d="M111 130 h90" />
        <path d="M115 142 h82" />
      </g>
      <g stroke="#A2703A" strokeWidth="3" strokeLinecap="round" opacity="0.5">
        <path d="M124 112 v34" />
        <path d="M144 112 v36" />
        <path d="M164 112 v36" />
        <path d="M184 112 v34" />
      </g>

      {/* The cloth tucked in, hanging over both ends of the rim */}
      <path
        d="M100 100 L152 100 L148 126 L136 139 L117 131 L103 117 Z"
        fill="url(#picnic-gingham)"
      />
      <path
        d="M194 100 L214 100 L213 129 L203 137 L195 121 Z"
        fill="url(#picnic-gingham)"
      />
    </svg>
  );
}

// Flowers dotted across the lawn around the cloth. `left`/`top` place them and
// the delay keeps them from nodding in unison.
const flowers: { className: string; color: string; delay: string }[] = [
  { className: "left-[5%] top-[16%] h-10 w-10", color: "#FFFDF5", delay: "0s" },
  {
    className: "left-[11%] top-[38%] h-8 w-8",
    color: "#F2C14E",
    delay: "-1.8s",
  },
  {
    className: "left-[3%] top-[62%] h-11 w-11",
    color: "#F2A0B6",
    delay: "-3.4s",
  },
  {
    className: "left-[17%] top-[78%] h-8 w-8",
    color: "#FFFDF5",
    delay: "-2.2s",
  },
  {
    className: "right-[6%] top-[20%] h-10 w-10",
    color: "#F2A0B6",
    delay: "-1.1s",
  },
  {
    className: "right-[12%] top-[46%] h-8 w-8",
    color: "#FFFDF5",
    delay: "-4.1s",
  },
  {
    className: "right-[4%] top-[70%] h-11 w-11",
    color: "#F2C14E",
    delay: "-2.7s",
  },
  {
    className: "right-[19%] top-[86%] h-8 w-8",
    color: "#B9A7E6",
    delay: "-0.6s",
  },
];

// A daisy on the lawn: a stem, two leaves, and a ring of petals.
function LawnFlower({
  className,
  color,
  delay,
}: {
  className: string;
  color: string;
  delay: string;
}) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 40 56"
      className={`pointer-events-none absolute origin-bottom animate-sway motion-reduce:animate-none ${className}`}
      style={{ animationDelay: delay }}
    >
      <path
        d="M20 56 C 20 44 20 34 20 26"
        stroke="#4F8F45"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      <path d="M20 42 C 13 40 9 36 8 31 C 14 31 18 35 20 42 Z" fill="#5FA85B" />
      <path
        d="M20 48 C 27 46 31 42 32 37 C 26 37 22 41 20 48 Z"
        fill="#6FBB63"
      />
      <g fill={color}>
        <ellipse cx="20" cy="9" rx="5" ry="7" />
        <ellipse cx="29" cy="16" rx="7" ry="5" />
        <ellipse cx="26" cy="25" rx="5" ry="7" />
        <ellipse cx="14" cy="25" rx="5" ry="7" />
        <ellipse cx="11" cy="16" rx="7" ry="5" />
      </g>
      <circle cx="20" cy="17" r="4.5" fill="#F2C14E" />
    </svg>
  );
}

// A wicker basket and a jug, set out on the grass beside the cloth.
export default function HeroPicnic() {
  return (
    <section id="top" className="relative overflow-hidden">
      {/* ── The lawn ── */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          backgroundColor: "#8FCB7E",
          backgroundImage:
            "radial-gradient(ellipse at 50% 0%, rgba(190,225,150,0.85), rgba(190,225,150,0) 60%), repeating-linear-gradient(78deg, rgba(74,138,60,0.20) 0 2px, rgba(74,138,60,0) 2px 7px), repeating-linear-gradient(102deg, rgba(255,255,255,0.14) 0 2px, rgba(255,255,255,0) 2px 9px), repeating-linear-gradient(90deg, rgba(58,116,46,0.10) 0 3px, rgba(58,116,46,0) 3px 11px)",
        }}
      />

      {/* ── Foliage blurred across the corners, the way a lens throws the
          nearest leaves out of focus ── */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#7CB463] opacity-70 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-28 -left-24 h-80 w-80 rounded-full bg-[#6FAF58] opacity-60 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-16 right-[8%] h-56 w-56 rounded-full bg-[#87C06E] opacity-50 blur-3xl"
      />

      {/* ── Flowers on the lawn ── */}
      {flowers.map((f, i) => (
        <LawnFlower
          key={i}
          className={f.className}
          color={f.color}
          delay={f.delay}
        />
      ))}



      <div className="relative mx-auto max-w-5xl px-5 py-16 md:py-24">
        <div className="relative mx-auto max-w-3xl">
          {/* ── Set around the cloth ── */}
          <Apple className="z-20 -left-2 top-4 h-16 w-16 md:-left-14 md:h-28 md:w-28" />
          <Cherries className="z-20 -right-2 bottom-6 h-16 w-16 md:-right-14 md:h-28 md:w-28" />
          <PaperPlate className="z-20 -left-3 bottom-24 h-14 w-14 md:-left-16 md:h-24 md:w-24" />

          {/* ── The picnic itself, set out on the top-right of the cloth ── */}
          <PicnicSet className="pointer-events-none -top-7 right-0 z-30 w-32 drop-shadow-md md:-top-12 md:right-2 md:w-52" />

          {/* ── The cloth ── */}
          <div
            className="relative animate-cloth-settle px-6 pb-36 pt-12 shadow-lift motion-reduce:animate-none md:px-12 md:pb-24 md:pt-16"
            style={{ ...gingham, ...clothClip }}
          >
            {/* ── PORT · 2026 ── */}
            <div className="relative flex items-end justify-center gap-2 md:gap-4">
              <div className="relative -rotate-[3deg]">
                <StackedWord
                  text={hero.titleTop}
                  className="text-[3.6rem] sm:text-7xl md:text-8xl"
                />
                <Strawberry className="-left-4 top-4 h-8 w-8 md:-left-7 md:h-12 md:w-12" />
                <Glint className="right-2 top-0 h-8 w-8 md:h-12 md:w-12" />
              </div>

              <span
                className="relative mb-3 inline-block -rotate-2 bg-cream px-3 py-1 shadow-soft md:px-5 md:py-1.5"
                style={tornPaper}
              >
                <span className="text-lg font-extrabold text-[#4F7A3C] md:text-2xl">
                  {hero.year}
                </span>
              </span>
            </div>

            {/* ── FOLIO ── */}
            <div className="relative -mt-1 flex justify-center md:-mt-2">
              <div className="relative -rotate-[1.5deg]">
                <StackedWord
                  text={hero.titleBottom}
                  className="text-[4.2rem] sm:text-8xl md:text-9xl"
                />
                <Glint className="left-6 bottom-3 h-7 w-7 md:h-11 md:w-11" />
              </div>
            </div>

            {/* ── Name, then role, on torn labels ── */}
            <div className="relative mt-7 flex justify-center md:mt-9">
              <span
                className="inline-block rotate-[0.6deg] bg-cream px-7 py-2.5 shadow-soft md:px-12 md:py-3"
                style={tornPaper}
              >
                <span className="font-hand text-3xl text-[#5A4632] md:text-4xl">
                  {hero.name}
                </span>
              </span>
            </div>

            <div aria-label="Design and marketing specialties">
              {hero.roles.map((role, index) => (
                <span
                  key={role}
                  className={`absolute z-10 ${rolePositions[index]}`}
                >
                  <span
                    className="block whitespace-nowrap bg-cream px-3 py-2 font-hand text-base text-[#5A4632] shadow-soft sm:text-lg md:px-4 md:text-xl"
                    style={tornPaper}
                  >
                    {role}
                  </span>
                  <span
                    aria-hidden
                    className="absolute -top-1 left-1/2 h-2 w-8 -translate-x-1/2 rounded-sm bg-[#7FA85C] shadow-soft md:h-2.5 md:w-10"
                  />
                </span>
              ))}
            </div>
          </div>

          {/* ── Where to go next, on the grass below the cloth so the cover
              itself stays as clean as the reference. ── */}
          <div className="relative mt-10 text-center">
            <div className="flex flex-wrap justify-center gap-3">
              <Button href="#work" variant="primary">
                View My Work
              </Button>
              <Button href="#contact" variant="secondary">
                Contact Me
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
