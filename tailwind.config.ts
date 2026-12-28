import type { Config } from "tailwindcss";

const config: Config = {
  // Tailwind scans these files for class names. If you add new folders, list them here.
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      // The colours of the charts and diagrams inside the case studies. Their
      // values are in app/globals.css; everything else is styled in app/garden.css.
      colors: {
        cream: "rgb(var(--cream) / <alpha-value>)", // main page background
        "cream-deep": "rgb(var(--cream-deep) / <alpha-value>)", // slightly warmer cream for alternating sections
        "sky-soft": "rgb(var(--sky-soft) / <alpha-value>)", // softer sky for backgrounds
        ink: "rgb(var(--ink) / <alpha-value>)", // soft black text
        "sunshine-soft": "rgb(var(--sunshine-soft) / <alpha-value>)", // softer mustard for card backgrounds
        chai: "rgb(var(--chai) / <alpha-value>)", // warm chai / peach orange accent
        "chai-soft": "rgb(var(--chai-soft) / <alpha-value>)", // softer chai for card backgrounds
        sand: "rgb(var(--sand) / <alpha-value>)", // subtle border color
      },
      fontFamily: {
        // Wired up to the Google fonts loaded in app/layout.tsx
        sans: ["var(--font-hanken)", "system-ui", "sans-serif"],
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
        // Impact chart columns grow from the baseline, hold, then reset so the
        // comparison replays on a loop (see components/ImpactCharts.tsx).
        "grow-bar": {
          "0%": { transform: "scaleY(0)" },
          "22%, 78%": { transform: "scaleY(1)" },
          "100%": { transform: "scaleY(0)" },
        },
      },
      animation: {
        "grow-bar": "grow-bar 7s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
