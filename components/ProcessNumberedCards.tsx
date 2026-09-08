import type { NumberedStep } from "@/components/projects";

// ── A short numbered sequence, drawn as pills instead of a list ──
// The default `numbered` list is right for long items that need their own
// italic note underneath. A handful of short steps (the tasks in a usability
// script) read better as pills two across: the count stays visible, each step
// gets the same weight, and the row stays short instead of trailing off down
// the page. The block is centred in its column; the contents stay left-aligned,
// so the numerals line up down the grid.
//
// Edit the COPY in components/projects.ts, not here.
export default function ProcessNumberedCards({
  items,
}: {
  items: NumberedStep[];
}) {
  return (
    <ol className="mx-auto mt-4 grid max-w-3xl grid-cols-1 gap-3 sm:grid-cols-2">
      {items.map((item, i) => (
        <li
          key={item.text}
          className="flex items-center gap-4 rounded-full border border-sand bg-white px-5 py-4 shadow-soft transition-transform duration-200 hover:-translate-y-1 hover:shadow-lift"
        >
          <span
            aria-hidden
            className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-chai-soft font-mono text-sm font-bold text-chai"
          >
            {String(i + 1).padStart(2, "0")}
          </span>
          <div className="min-w-0">
            <p className="text-base leading-snug text-ink">{item.text}</p>
            {item.note && (
              <p className="mt-1 text-sm leading-relaxed text-ink/70">
                {item.note}
              </p>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
