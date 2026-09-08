import { ArrowRight } from "lucide-react";
import type { FlowStep } from "@/components/projects";

// ── Steps that hand off to each other ──
// Three separate pastel cards say the three things are alternatives. These are
// not: each one exists to get the user to the next. Putting them in a single
// card with dividers and arrows between says so, and the mono kicker names the
// job each step is doing rather than repeating its title.
//
// Below md the row becomes a column and the arrows are dropped, because a
// left-to-right arrow between stacked cards points the wrong way.
//
// Edit the COPY in components/projects.ts, not here.
export default function ProcessFlow({ steps }: { steps: FlowStep[] }) {
  return (
    <div className="mt-6 overflow-hidden rounded-card border border-sand bg-white shadow-soft">
      <div className="flex flex-col md:flex-row">
        {steps.map((step, i) => (
          <div
            key={step.title}
            className="relative flex-1 border-t border-sand p-6 first:border-t-0 md:border-l md:border-t-0 md:first:border-l-0"
          >
            <p className="flex items-center gap-3">
              <span
                aria-hidden
                className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-chai font-mono text-xs font-bold text-white"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-ink/45">
                {step.kicker}
              </span>
            </p>

            <h4 className="mt-4 text-lg font-extrabold leading-snug text-ink">
              {step.title}
            </h4>
            <p className="mt-2 text-base leading-relaxed text-ink/75">
              {step.text}
            </p>

            {/* The hand-off marker, sitting on the divider between this step and
                the next. Only between steps, so the row does not end in an
                arrow pointing at nothing.
                z-10 because that divider is the next panel's left border, and
                the next panel is both positioned and later in the DOM, so
                without it the line paints straight through this circle. */}
            {i < steps.length - 1 && (
              <span
                aria-hidden
                className="absolute -right-[0.9375rem] top-1/2 z-10 hidden h-[1.875rem] w-[1.875rem] -translate-y-1/2 items-center justify-center rounded-full border border-sand bg-white text-chai md:flex"
              >
                <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
