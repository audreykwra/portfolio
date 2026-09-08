import { Check, X } from "lucide-react";
import type { FindingsPanel } from "@/components/projects";

// ── What worked, beside what did not ──
// Positive and negative findings from the same study are one result, not two
// sections: read apart, a list of praise and a list of friction each look like
// the whole story. Side by side in one card, with a count on each, the balance
// between them is visible at a glance.
//
// Below md the panels stack, and the tint carries the split instead of the
// divider.
//
// Edit the COPY in components/projects.ts, not here.
export default function ProcessFindings({
  panels,
}: {
  panels: FindingsPanel[];
}) {
  return (
    <div className="mt-6 overflow-hidden rounded-card border border-sand shadow-soft">
      <div className="grid grid-cols-1 md:grid-cols-2">
        {panels.map((panel, i) => {
          const Mark = panel.tone === "positive" ? Check : X;
          return (
            <div
              key={panel.title}
              className={`border-t border-sand p-6 first:border-t-0 md:border-l md:border-t-0 md:first:border-l-0 md:p-7 ${
                i % 2 === 0 ? "bg-white" : "bg-cream-deep"
              }`}
            >
              <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="text-xl font-extrabold text-chai md:text-2xl">
                  {panel.title}
                </span>
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-ink/45">
                  {panel.count}
                </span>
              </p>

              <p className="mt-2 text-base font-bold leading-snug text-ink">
                {panel.description}
              </p>

              <ul className="mt-4 space-y-2.5">
                {panel.items.map((item) => (
                  <li key={item} className="flex gap-3">
                    <Mark
                      aria-hidden
                      className="mt-1 h-4 w-4 flex-none text-chai"
                      strokeWidth={3}
                    />
                    <span className="text-base leading-relaxed text-ink/75">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}
