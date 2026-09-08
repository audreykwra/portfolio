import type { NumberedStep } from "@/components/projects";

// ── A short numbered sequence, drawn as oversized numerals ──
// For the two or three stages of a process, where the count itself is the
// structure. The numeral carries the ordering so the text beside it can stay
// short, which a numbered list cannot do: there the marker is small and the
// stages read as bullets that happen to be numbered.
//
// Sits on its own tinted band rather than in cards, so a run of stages reads as
// one diagram instead of a row of separate things.
//
// Edit the COPY in components/projects.ts, not here.

// Desktop column count, keyed by how many stages there are. Tailwind only sees
// class names it can find in the source, so these are spelled out rather than
// built from a number (the same reason ProcessPoints.tsx spells out its own).
const STEP_COLUMNS: Record<number, string> = {
  2: "md:grid-cols-2",
  3: "md:grid-cols-3",
  4: "md:grid-cols-2 lg:grid-cols-4",
};

export default function ProcessNumberedSteps({
  items,
}: {
  items: NumberedStep[];
}) {
  const columns = STEP_COLUMNS[items.length] ?? "md:grid-cols-2";

  return (
    <ol
      className={`mt-6 grid grid-cols-1 gap-x-10 gap-y-8 rounded-card border border-sand bg-cream-deep px-7 py-9 shadow-soft md:px-9 ${columns}`}
    >
      {items.map((item, i) => (
        <li key={item.text} className="flex items-start gap-5">
          <span
            aria-hidden
            className="flex-none text-6xl font-extrabold leading-none tracking-tight text-chai md:text-7xl"
          >
            {String(i + 1).padStart(2, "0")}
          </span>
          <div className="min-w-0 pt-1">
            <p className="text-lg font-extrabold leading-snug text-ink md:text-xl">
              {item.text}
            </p>
            {item.note && (
              <p className="mt-3 text-base leading-relaxed text-ink/75">
                {item.note}
              </p>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
