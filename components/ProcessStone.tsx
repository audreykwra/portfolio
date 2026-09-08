import Link from "next/link";

// ── One stepping stone in the "My Process Breakdown" path ──
// Presentational only — the data + scroll-reveal logic live in
// ProcessBreakdown.tsx. Each stone links to its section below (#research, …).

export type Step = {
  number: number;
  icon: string;
  label: string;
  href: string; // anchor to the matching section, e.g. "#research"
  bg: string; // pastel background class
  offset: string; // md+ vertical offset for the staggered path
};

export default function ProcessStone({
  step,
  index,
  shown,
}: {
  step: Step;
  index: number;
  shown: boolean;
}) {
  return (
    <Link
      href={step.href}
      className={`group flex w-full flex-col items-center text-center transition-all duration-500 ease-out md:w-auto ${step.offset} ${
        shown ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
      }`}
      // Stagger each stone in as the path scrolls into view.
      style={{ transitionDelay: `${index * 120}ms` }}
    >
      <div
        className={`relative flex h-28 w-28 flex-col items-center justify-center gap-1 rounded-full border border-sand shadow-soft transition-transform duration-200 group-hover:-translate-y-1.5 group-hover:shadow-lift md:h-32 md:w-32 ${step.bg}`}
      >
        <span className="text-3xl" aria-hidden>
          {step.icon}
        </span>
        <span className="absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full bg-white text-sm font-extrabold text-ink shadow-soft">
          {step.number}
        </span>
      </div>
      <span className="mt-3 text-sm font-extrabold text-ink md:text-base">
        {step.label}
      </span>
    </Link>
  );
}
