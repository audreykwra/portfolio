import type { PictogramStat } from "@/components/projects";

// ── "4 of 5 users …" ratios drawn as people ──
// Testing signals that are all N-out-of-M read poorly as a bullet list: the
// ratio is the point, and it gets lost in the sentence. Each stat becomes a
// tile with its five figures, the ratio, and the finding, and the tiles sit in
// one row so a whole set of signals is a single band rather than a long stack.
// Every tile uses the same figure count, so the proportions can be compared
// straight across.
//
// Edit the COPY in components/projects.ts, not here.

// One standing figure — a head and a body, filled with `currentColor` so the
// filled/empty state is a single class change on the wrapper.
function Figure({ className }: { className: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 32"
      className={`h-7 w-5 flex-none ${className}`}
      fill="currentColor"
    >
      <circle cx="12" cy="5.5" r="5" />
      <path d="M12 12c-4.4 0-7 2.4-7 6.2V22a1.6 1.6 0 0 0 3.2 0v8.4a1.6 1.6 0 0 0 3.2 0V25h1.2v5.4a1.6 1.6 0 0 0 3.2 0V22a1.6 1.6 0 0 0 3.2 0v-3.8c0-3.8-2.6-6.2-7-6.2Z" />
    </svg>
  );
}

export default function ProcessPictograms({
  stats,
}: {
  stats: PictogramStat[];
}) {
  return (
    <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="flex flex-col rounded-card border border-sand bg-white p-5 shadow-soft transition-transform duration-200 hover:-translate-y-1.5 hover:shadow-lift"
        >
          {/* the figures — decorative, the ratio below carries the meaning */}
          <div className="flex items-end gap-1" aria-hidden>
            {Array.from({ length: stat.total }, (_, i) => (
              <Figure
                key={i}
                className={i < stat.filled ? "text-chai" : "text-sand"}
              />
            ))}
          </div>

          {/* the ratio, then who it counts: "4/5 Users" */}
          <p className="mt-3 flex items-baseline gap-1.5 text-2xl font-extrabold leading-none text-ink/35">
            <span>
              <span className="text-chai">{stat.filled}</span>/{stat.total}
            </span>
            <span className="text-base font-bold text-ink/70">
              {stat.unit ?? "Users"}
            </span>
          </p>

          <p className="mt-2 text-sm leading-relaxed text-ink/75">
            {stat.label}
          </p>
        </div>
      ))}
    </div>
  );
}
