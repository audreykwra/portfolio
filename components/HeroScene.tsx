// ── The illustrated scene behind the homepage hero ──
// The hero used to be flat sky with clouds floating on it. This turns it into a
// place: sun, layered hills, a tree, a pond, a picnic laid out under the tree,
// and a band of flowers along the bottom, so the page opens on a garden picnic
// the way a portfolio cover would.
//
// Drawn as one SVG on a viewBox rather than positioned divs, so every element
// keeps its relation to the others at any width, and it stays crisp.
//
// It sits along the bottom of the hero and scales to the width with nothing
// cropped, so the tree and the sun stay in the picture at every viewport. The
// sky above it is the section's own background, which the scene's sky matches.
//
// The palette is the site's own: sky, grass, chai, sunshine, pink.

const SKY = "#D6F0FF";
const HILL_FAR = "#DDF2D8";
const HILL_MID = "#C4E8BD";
const HILL_NEAR = "#A9DDA2";
const GRASS = "#7CC576";
const TRUNK = "#C08A5E";
const SUN = "#FFD166";
const POND = "#8ED8FF";
const CHECK = "#D85C5C"; // the gingham on the picnic blanket
const BASKET = "#C08A5E";

// Flowers along the bottom edge: x position, colour, height, and the sway
// offset that keeps them from nodding in unison.
const flowers: { x: number; color: string; h: number; delay: string }[] = [
  { x: 60, color: "#F2A0B6", h: 30, delay: "0s" },
  { x: 148, color: "#FFD166", h: 24, delay: "-1.7s" },
  { x: 246, color: "#E8995C", h: 34, delay: "-0.6s" },
  { x: 372, color: "#F2A0B6", h: 26, delay: "-2.4s" },
  { x: 505, color: "#B9A7E6", h: 30, delay: "-1.1s" },
  { x: 640, color: "#FFD166", h: 22, delay: "-3.0s" },
  { x: 762, color: "#F2A0B6", h: 32, delay: "-0.3s" },
  { x: 880, color: "#E8995C", h: 26, delay: "-2.1s" },
  { x: 1010, color: "#B9A7E6", h: 30, delay: "-1.4s" },
  { x: 1128, color: "#FFD166", h: 24, delay: "-2.7s" },
];

function Flower({
  x,
  color,
  h,
  delay,
}: {
  x: number;
  color: string;
  h: number;
  delay: string;
}) {
  return (
    <g
      transform={`translate(${x} 620)`}
      className="origin-bottom animate-sway motion-reduce:animate-none"
      style={{ animationDelay: delay, transformBox: "fill-box" }}
    >
      <path
        d={`M0 0 C 0 ${-h * 0.5} 0 ${-h * 0.8} 0 ${-h}`}
        stroke={GRASS}
        strokeWidth="3.5"
        strokeLinecap="round"
        fill="none"
      />
      <g transform={`translate(0 ${-h - 6})`}>
        <circle cx="0" cy="-5" r="5" fill={color} />
        <circle cx="6" cy="1" r="5" fill={color} />
        <circle cx="-6" cy="1" r="5" fill={color} />
        <circle cx="3.5" cy="7" r="5" fill={color} />
        <circle cx="-3.5" cy="7" r="5" fill={color} />
        <circle cx="0" cy="1" r="3.2" fill="#FFFDF5" />
      </g>
    </g>
  );
}

export default function HeroScene() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1200 640"
      preserveAspectRatio="xMidYMax meet"
      className="absolute inset-x-0 bottom-0 h-auto w-full"
    >
      <rect width="1200" height="640" fill={SKY} />

      {/* ── Sun. Kept to the far corner so the hanging ID card does not sit
          across it. ── */}
      <circle cx="1148" cy="62" r="46" fill={SUN} opacity="0.35" />
      <circle cx="1148" cy="62" r="30" fill={SUN} />

      {/* ── Clouds. The float animations are the ones the site already uses. ── */}
      <g fill="#FFFFFF">
        <g className="animate-float-slow motion-reduce:animate-none">
          <ellipse cx="180" cy="120" rx="62" ry="21" />
          <circle cx="158" cy="105" r="26" />
          <circle cx="192" cy="99" r="31" />
          <circle cx="222" cy="110" r="21" />
        </g>
        <g
          className="animate-float motion-reduce:animate-none"
          style={{ animationDelay: "-1.4s" }}
          opacity="0.9"
        >
          <ellipse cx="640" cy="86" rx="50" ry="17" />
          <circle cx="622" cy="74" r="21" />
          <circle cx="650" cy="69" r="25" />
          <circle cx="674" cy="78" r="17" />
        </g>
        <g
          className="animate-float-slow motion-reduce:animate-none"
          style={{ animationDelay: "-2.6s" }}
          opacity="0.75"
        >
          <ellipse cx="430" cy="200" rx="40" ry="14" />
          <circle cx="416" cy="190" r="17" />
          <circle cx="438" cy="186" r="20" />
        </g>
        <g
          className="animate-float motion-reduce:animate-none"
          style={{ animationDelay: "-0.7s" }}
          opacity="0.8"
        >
          <ellipse cx="900" cy="176" rx="44" ry="15" />
          <circle cx="884" cy="164" r="19" />
          <circle cx="910" cy="160" r="22" />
        </g>
      </g>

      {/* ── Hills, far to near ── */}
      <path
        d="M0 430 C 150 372 300 396 450 420 C 620 448 780 388 930 402 C 1050 414 1140 448 1200 436 L1200 640 L0 640 Z"
        fill={HILL_FAR}
      />
      <path
        d="M0 486 C 180 442 320 470 470 486 C 640 504 820 460 980 476 C 1090 487 1150 504 1200 498 L1200 640 L0 640 Z"
        fill={HILL_MID}
      />
      <path
        d="M0 548 C 200 512 380 536 560 548 C 760 561 960 528 1200 546 L1200 640 L0 640 Z"
        fill={HILL_NEAR}
      />

      {/* ── Pond in the near hill ── */}
      <ellipse cx="915" cy="596" rx="150" ry="30" fill={POND} opacity="0.75" />
      <ellipse cx="915" cy="590" rx="150" ry="30" fill={POND} />
      <path
        d="M830 588 h44 M900 600 h58 M960 582 h30"
        stroke="#FFFFFF"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.5"
      />

      {/* ── Tree ── */}
      <g transform="translate(148 0)">
        <path
          d="M0 566 C 0 528 -4 500 -2 470"
          stroke={TRUNK}
          strokeWidth="15"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M-2 512 C -22 500 -32 488 -38 476 M-2 528 C 16 518 26 508 32 496"
          stroke={TRUNK}
          strokeWidth="8"
          strokeLinecap="round"
          fill="none"
        />
        <g fill={GRASS}>
          <circle cx="-2" cy="446" r="46" />
          <circle cx="-46" cy="468" r="34" />
          <circle cx="42" cy="466" r="36" />
          <circle cx="16" cy="418" r="30" />
          <circle cx="-30" cy="422" r="26" />
        </g>
        <g fill="#F2A0B6" opacity="0.9">
          <circle cx="-38" cy="440" r="6" />
          <circle cx="10" cy="404" r="5.5" />
          <circle cx="44" cy="452" r="5.5" />
          <circle cx="-14" cy="470" r="5" />
        </g>
      </g>

      {/* ── The picnic, laid out under the tree ──
          The blanket is a parallelogram rather than a rectangle so it lies on
          the ground in perspective instead of standing up facing the reader. */}
      <defs>
        <pattern
          id="np-gingham"
          width="26"
          height="26"
          patternUnits="userSpaceOnUse"
        >
          <rect width="26" height="26" fill="#FFFDF5" />
          <rect width="13" height="13" fill={CHECK} fillOpacity="0.55" />
          <rect
            x="13"
            y="13"
            width="13"
            height="13"
            fill={CHECK}
            fillOpacity="0.55"
          />
          <rect x="13" width="13" height="13" fill={CHECK} fillOpacity="0.22" />
          <rect y="13" width="13" height="13" fill={CHECK} fillOpacity="0.22" />
        </pattern>
      </defs>

      <g>
        <path
          d="M232 612 L330 578 L470 594 L360 632 Z"
          fill="url(#np-gingham)"
          stroke="#FFFDF5"
          strokeWidth="3"
          strokeLinejoin="round"
        />

        {/* Basket, with its lid open and a loaf standing out of it. */}
        <g transform="translate(300 574)">
          <path
            d="M-26 0 L26 0 L20 30 L-20 30 Z"
            fill={BASKET}
            stroke="#A97448"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            d="M-22 10 H22 M-24 20 H24"
            stroke="#A97448"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M-18 0 C -18 -18 18 -18 18 0"
            fill="none"
            stroke="#A97448"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <ellipse cx="10" cy="-8" rx="9" ry="6" fill="#F2C14E" />
        </g>

        {/* A cup and a couple of pieces of fruit set out on the cloth. */}
        <g transform="translate(392 604)">
          <path
            d="M-7 -9 L7 -9 L5 3 L-5 3 Z"
            fill="#FFFDF5"
            stroke="#E8DCC8"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M-7 -9 H7"
            stroke="#F2A0B6"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </g>
        <circle cx="422" cy="600" r="7" fill="#D85C5C" />
        <circle cx="436" cy="604" r="6" fill="#E8995C" />
        <path
          d="M422 593 v-4"
          stroke="#6FB86A"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>

      {/* ── Grass tufts and flowers along the very bottom ── */}
      <g
        stroke={GRASS}
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
        opacity="0.85"
      >
        <path d="M110 620 C 106 606 100 598 92 592 M110 620 C 112 606 116 596 122 588" />
        <path d="M320 620 C 316 608 310 600 302 594 M320 620 C 322 608 326 598 332 590" />
        <path d="M580 620 C 576 606 570 598 562 592 M580 620 C 582 606 586 596 592 588" />
        <path d="M700 620 C 696 608 690 600 682 594 M700 620 C 702 608 706 598 712 590" />
        <path d="M1080 620 C 1076 606 1070 598 1062 592 M1080 620 C 1082 606 1086 596 1092 588" />
      </g>

      {flowers.map((f) => (
        <Flower key={f.x} {...f} />
      ))}
    </svg>
  );
}
