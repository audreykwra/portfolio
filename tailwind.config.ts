import type { Config } from "tailwindcss";

const config: Config = {
  // Tailwind scans these files for class names. If you add new folders, list them here.
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      // ── Playful, Snoopy/Peanuts-inspired color palette ──
      // Edit these hex values to re-skin the whole site at once. The ones written
      // as var() hold their values in app/globals.css, so the garden pages can
      // swap them without a second set of components.
      colors: {
        cream: "rgb(var(--cream) / <alpha-value>)", // main page background
        "cream-deep": "rgb(var(--cream-deep) / <alpha-value>)", // slightly warmer cream for alternating sections
        sky: "#8ED8FF", // bright sky blue accent
        "sky-soft": "rgb(var(--sky-soft) / <alpha-value>)", // softer sky for backgrounds
        ink: "rgb(var(--ink) / <alpha-value>)", // soft black text
        sunshine: "#FFD166", // warm yellow / mustard accent
        "sunshine-soft": "rgb(var(--sunshine-soft) / <alpha-value>)", // softer mustard for card backgrounds
        cherry: "#D85C5C", // warm tomato red accent
        "cherry-soft": "#FBDDDD", // softer tomato for card backgrounds
        grass: "#7CC576", // friendly grass green accent
        "grass-soft": "#DDF2D8", // softer green for card backgrounds
        chai: "rgb(var(--chai) / <alpha-value>)", // warm chai / peach orange accent
        "chai-soft": "rgb(var(--chai-soft) / <alpha-value>)", // softer chai for card backgrounds
        teal: "#5FBDB0", // road-trip teal accent (PathPal)
        "teal-soft": "#D6F0EC", // softer teal for card backgrounds
        pink: "#F2A0B6", // soft pink accent (STYLD)
        "pink-soft": "#FBDDE5", // softer pink for card backgrounds
        lavender: "#B9A7E6", // soft lavender accent (Eventra)
        "lavender-soft": "#E9E2F8", // softer lavender for card backgrounds
        honey: "#F2C14E", // warm honey-yellow accent (Bloom Meadworks)
        "honey-soft": "#FBEDC4", // softer honey for card backgrounds
        sand: "rgb(var(--sand) / <alpha-value>)", // subtle border color
      },
      fontFamily: {
        // Wired up to the Google fonts loaded in app/layout.tsx
        sans: ["var(--font-nunito)", "system-ui", "sans-serif"],
        hand: ["var(--font-caveat)", "cursive"],
      },
      borderRadius: {
        card: "1.5rem",
      },
      boxShadow: {
        // Soft, friendly shadows used on cards
        soft: "0 10px 30px -12px rgba(31, 31, 31, 0.18)",
        lift: "0 18px 45px -18px rgba(31, 31, 31, 0.28)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        "float-slow": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-22px)" },
        },
        // Horizontal loop for the tools marquee (list is duplicated, so -50% = seamless)
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        // Impact chart columns grow from the baseline, hold, then reset so the
        // comparison replays on a loop (see components/ImpactCharts.tsx).
        "grow-bar": {
          "0%": { transform: "scaleY(0)" },
          "22%, 78%": { transform: "scaleY(1)" },
          "100%": { transform: "scaleY(0)" },
        },
        // ── The potted plants in ProcessBreakdown.tsx ──
        // All three share one 9s cycle so a plant grows as a single organism:
        // the stem draws up out of the soil, the leaves unfurl behind it, the
        // head opens last and nods, then the whole thing tucks back in and the
        // cycle repeats.
        "stem-grow": {
          "0%": { strokeDashoffset: "100" },
          "20%, 86%": { strokeDashoffset: "0" },
          "100%": { strokeDashoffset: "100" },
        },
        "leaf-unfurl": {
          "0%, 10%": { transform: "scale(0)", opacity: "0" },
          "22%": { transform: "scale(1.12)", opacity: "1" },
          "28%, 86%": { transform: "scale(1)", opacity: "1" },
          "100%": { transform: "scale(0)", opacity: "0" },
        },
        "bloom-open": {
          "0%, 24%": { transform: "scale(0) rotate(-25deg)", opacity: "0" },
          "38%": { transform: "scale(1.08) rotate(4deg)", opacity: "1" },
          "46%": { transform: "scale(1) rotate(0deg)", opacity: "1" },
          "58%": { transform: "scale(1) rotate(5deg)", opacity: "1" },
          "72%": { transform: "scale(1) rotate(-5deg)", opacity: "1" },
          "86%": { transform: "scale(1) rotate(0deg)", opacity: "1" },
          "100%": { transform: "scale(0) rotate(-25deg)", opacity: "0" },
        },
        // Flower heads nodding on the process-path (ProcessBreakdown.tsx)
        sway: {
          "0%, 100%": { transform: "rotate(-5deg)" },
          "50%": { transform: "rotate(5deg)" },
        },
        // Grass tufts brushing back and forth beside the stepping stones
        "grass-sway": {
          "0%, 100%": { transform: "skewX(-6deg)" },
          "50%": { transform: "skewX(6deg)" },
        },
        // Soap bubbles drifting up past the picnic cloth (HeroPicnic.tsx)
        bubble: {
          "0%": { transform: "translateY(0) scale(0.9)", opacity: "0" },
          "15%": { opacity: "0.8" },
          "75%": { opacity: "0.45" },
          "100%": { transform: "translateY(-150px) scale(1.15)", opacity: "0" },
        },
        // The little stars tucked into the lettering, catching the light
        twinkle: {
          "0%, 100%": {
            transform: "scale(0.82) rotate(-10deg)",
            opacity: "0.6",
          },
          "50%": { transform: "scale(1.12) rotate(10deg)", opacity: "1" },
        },
        // A glint travelling across a letter, like sun off a glossy surface
        glint: {
          "0%, 100%": { opacity: "0", transform: "scale(0.5) rotate(0deg)" },
          "45%": { opacity: "0.9", transform: "scale(1) rotate(35deg)" },
        },
        // The cloth settling, so the whole cover breathes rather than sitting still
        "cloth-settle": {
          "0%, 100%": { transform: "rotate(-1.6deg) translateY(0)" },
          "50%": { transform: "rotate(-1deg) translateY(-5px)" },
        },
        // The little walker travels down the roadmap and back up
        walk: {
          "0%": { top: "0%" },
          "50%": { top: "100%" },
          "100%": { top: "0%" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-slow": "float-slow 9s ease-in-out infinite",
        marquee: "marquee 30s linear infinite",
        walk: "walk 18s ease-in-out infinite",
        "grow-bar": "grow-bar 7s ease-in-out infinite",
        sway: "sway 5s ease-in-out infinite",
        "stem-grow": "stem-grow 9s ease-in-out infinite",
        "leaf-unfurl": "leaf-unfurl 9s ease-in-out infinite",
        "bloom-open": "bloom-open 9s ease-in-out infinite",
        "grass-sway": "grass-sway 4s ease-in-out infinite",
        bubble: "bubble 9s ease-in-out infinite",
        twinkle: "twinkle 3.2s ease-in-out infinite",
        glint: "glint 4.6s ease-in-out infinite",
        "cloth-settle": "cloth-settle 11s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
