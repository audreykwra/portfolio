import type { TimelineStop } from "@/components/projects";

// ── A horizontal timeline of study stops ──
// Findings collected week after week are the same shape repeated over time, so
// stacked as separate blocks they read as unrelated sections and the reader has
// to reconstruct the run. On one rail the progression is the point.
//
// Two layouts, one DOM:
//   • md and up — a rail of numbered markers across the top, one card hanging
//     under each marker.
//   • below md  — the rail turns vertical and runs down the left of the cards,
//     because four columns of bullets do not fit a phone.
//
// Edit the COPY in components/projects.ts, not here.

// Desktop column count, keyed by how many stops there are. Tailwind only sees
// class names it can find in the source, so these are spelled out rather than
// built from a number (the same reason ProcessPoints.tsx spells out its own).
const TIMELINE_COLUMNS: Record<number, string> = {
  2: "md:grid-cols-2",
  3: "md:grid-cols-3",
  4: "md:grid-cols-4",
  5: "md:grid-cols-5",
  6: "md:grid-cols-6",
};

export default function ProcessTimeline({ stops }: { stops: TimelineStop[] }) {
  const columns = TIMELINE_COLUMNS[stops.length] ?? "md:grid-cols-4";

  // The rail stops at the first and last marker rather than running to the
  // edges: with N evenly spaced columns those centers sit at 1/2N and
  // 1 - 1/2N of the width.
  const railInset = `${100 / (2 * stops.length)}%`;

  return (
    <div className="mt-8">
      {/* ── The rail (md and up) ── */}
      {/* The same gap as the cards below, so each marker centers over its own
          card rather than drifting toward the middle of the row. */}
      <div
        aria-hidden
        className={`relative mb-6 hidden md:grid md:gap-5 ${columns}`}
      >
        <span
          className="absolute top-1/2 h-0.5 -translate-y-1/2 bg-sand"
          style={{ left: railInset, right: railInset }}
        />
        {stops.map((stop, i) => (
          <span
            key={stop.label}
            className="relative mx-auto flex h-9 w-9 items-center justify-center rounded-full border-2 border-chai bg-cream text-sm font-extrabold text-chai shadow-soft"
          >
            {i + 1}
          </span>
        ))}
      </div>

      {/* ── The cards ── */}
      <ol className={`grid grid-cols-1 gap-6 md:gap-5 ${columns}`}>
        {stops.map((stop, i) => (
          <li key={stop.label} className="relative flex gap-4 md:block">
            {/* The vertical half of the rail, drawn only in the stacked layout.
                It runs from under this marker to the next one, so nothing
                trails off the end of the last stop. */}
            {i < stops.length - 1 && (
              <span
                aria-hidden
                className="absolute bottom-0 left-[1.0625rem] top-9 w-0.5 bg-sand md:hidden"
              />
            )}

            {/* The marker for the stacked layout — above md the rail above
                carries its own, so this one is hidden rather than duplicated. */}
            <span
              aria-hidden
              className="relative z-10 flex h-9 w-9 flex-none items-center justify-center rounded-full border-2 border-chai bg-cream text-sm font-extrabold text-chai shadow-soft md:hidden"
            >
              {i + 1}
            </span>

            {/* md:h-full squares off the bottoms: the grid already stretches
                each <li> to the tallest row, and without this the card inside
                only grows to its own content. */}
            <div className="flex-1 rounded-card border border-sand bg-white p-5 shadow-soft transition-transform duration-200 hover:-translate-y-1.5 hover:shadow-lift md:h-full">
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-chai">
                {stop.label}
              </p>
              <h4 className="mt-1.5 text-lg font-extrabold leading-snug text-ink">
                {stop.title}
              </h4>
              <p className="mt-2 text-sm font-bold leading-relaxed text-ink">
                {stop.takeaway}
              </p>
              <ul className="mt-3 space-y-2">
                {stop.points.map((point) => (
                  <li
                    key={point}
                    className="flex gap-2 text-sm leading-relaxed text-ink/75"
                  >
                    <span aria-hidden className="mt-0.5 text-chai">
                      •
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
