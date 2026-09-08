import type { NumberedStep } from "@/components/projects";

// ── A tight numbered run ──
// For a sequence of short phrases that is a list of what a user could do, not a
// set of stages worth their own cards. The mono numeral keeps the ordering
// visible while taking almost no width, which matters when the list shares a
// row with an image.
//
// Edit the COPY in components/projects.ts, not here.
export default function ProcessNumberedCompact({
  items,
}: {
  items: NumberedStep[];
}) {
  return (
    <ol className="mt-5 space-y-2.5">
      {items.map((item, i) => (
        <li key={item.text} className="flex gap-4">
          <span
            aria-hidden
            className="flex-none pt-0.5 font-mono text-sm text-chai"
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
