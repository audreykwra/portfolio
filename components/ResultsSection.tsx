import { Check, ClipboardList } from "lucide-react";
import ImpactCharts from "@/components/ImpactCharts";
import type { ResultsSectionData } from "@/components/projects";

// ── Playful "Mission Complete" Results board for SampleServe ──
// Orange label → bold headline → intro → a design-decisions checklist card →
// an impact write-up → metric "badge" cards → optional supporting image.
// Matches the cream/pastel, rounded, sticker-y portfolio aesthetic.
// Edit the COPY in components/projects.ts → the project's `resultsSection`.

// Soft pastel backgrounds for the metric badge cards (cycled in order).
const metricStyles = ["bg-sky-soft", "bg-grass-soft", "bg-sunshine-soft"];

export default function ResultsSection({ data }: { data: ResultsSectionData }) {
  const hasImpact = Boolean(
    data.impactTitle ||
    data.impactHeadline ||
    data.impactText ||
    (data.impactChips && data.impactChips.length > 0) ||
    data.impactText2 ||
    (data.impactBullets && data.impactBullets.length > 0) ||
    data.impactText3,
  );

  return (
    <div>
      {/* ── Design decisions checklist card ── */}
      <div className="relative overflow-hidden rounded-card border border-sand bg-white p-7 shadow-soft md:p-9">
        <h4 className="flex items-center gap-2 text-xl font-extrabold text-ink md:text-2xl">
          <ClipboardList className="h-6 w-6 text-grass" aria-hidden />
          {data.decisionsTitle}
        </h4>

        <ul className="mt-6 space-y-5">
          {data.decisions.map((decision) => (
            <li key={decision.title} className="flex gap-4">
              {/* checkmark badge */}
              <span
                aria-hidden
                className="mt-0.5 flex h-7 w-7 flex-none items-center justify-center rounded-full bg-grass text-white shadow-soft"
              >
                <Check className="h-4 w-4" strokeWidth={3} />
              </span>
              <div>
                <p className="font-bold text-ink">{decision.title}</p>
                <p className="mt-1 text-ink/70">{decision.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* ── Impact write-up (optional — omitted when a project has none) ──
          The heading is optional on its own: a write-up that opens with a pull
          quote does not need a word above it saying what it is. */}
      {hasImpact && (
        <div className="mt-12">
          {/* orange subheading (matches the other sections' subheadings) */}
          {data.impactTitle && (
            <h4 className="text-2xl font-extrabold text-chai md:text-3xl">
              {data.impactTitle}
            </h4>
          )}
          {/* The headline result, set as a pull quote so it lands before the
              write-up rather than being one figure among several. The whole
              write-up runs the full column, matching the decisions card above
              it, so every box in Results shares one right edge. */}
          {data.impactHeadline && (
            <div
              className={`rounded-card border-l-4 border-chai bg-cream-deep px-7 py-7 md:px-9 md:py-8 ${data.impactTitle ? "mt-6" : ""}`}
            >
              <p className="text-2xl font-extrabold leading-snug text-ink md:text-3xl">
                {data.impactHeadline.text}
              </p>
              <p className="mt-4 font-mono text-sm text-ink/55">
                {data.impactHeadline.meta}
              </p>
            </div>
          )}
          {data.impactText && (
            <p className="mt-6 text-lg leading-relaxed text-ink/75">
              {data.impactText}
            </p>
          )}
          {/* The supporting figures as one row of chips, so they read as facts
              about the same result rather than as a scoreboard of their own. */}
          {data.impactChips && data.impactChips.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-3">
              {data.impactChips.map((chip) => (
                <li
                  key={chip}
                  className="rounded-full border border-sand bg-white px-5 py-2.5 text-sm font-bold text-ink shadow-soft"
                >
                  {chip}
                </li>
              ))}
            </ul>
          )}
          {data.impactText2 && (
            <p className="mt-4 text-lg leading-relaxed text-ink/75">
              {data.impactText2}
            </p>
          )}
          {data.impactBullets && data.impactBullets.length > 0 && (
            <ul className="mt-6 max-w-3xl space-y-3">
              {data.impactBullets.map((bullet, i) => (
                <li
                  key={i}
                  className="flex gap-3 text-base leading-relaxed text-ink/75 md:text-lg"
                >
                  <span aria-hidden className="mt-1 text-chai">
                    •
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          )}
          {data.impactText3 && (
            <p className="mt-6 text-lg leading-relaxed text-ink/75">
              {data.impactText3}
            </p>
          )}
        </div>
      )}

      {/* ── Animated before/after impact charts (optional) ── */}
      {data.impactCharts && data.impactCharts.length > 0 && (
        <ImpactCharts
          charts={data.impactCharts}
          highlight={data.impactHighlight}
        />
      )}

      {/* ── Metric badge cards (optional) ── */}
      {data.metrics && data.metrics.length > 0 && (
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {data.metrics.map((metric, i) => {
            // A word-shaped value ("iOS + Android") set at the numeral size
            // wraps onto two lines and dwarfs every figure beside it, which
            // reads as the most important result on the board when it isn't.
            const isFigure = metric.value.length <= 6;
            return (
              <div
                key={metric.label}
                className={`group relative flex flex-col overflow-hidden rounded-card border border-sand p-7 shadow-soft transition-transform duration-200 hover:-translate-y-1.5 hover:shadow-lift ${metricStyles[i % metricStyles.length]}`}
              >
                {/* big value */}
                <p
                  className={`font-extrabold leading-none tracking-tight text-ink ${
                    isFigure ? "text-5xl md:text-6xl" : "text-3xl md:text-4xl"
                  }`}
                >
                  {metric.value}
                </p>

                {/* A short rule under the figure, so the number reads as the
                    headline and the words below it as the caption. */}
                <span
                  aria-hidden
                  className="mt-5 h-1 w-10 rounded-full bg-ink/15"
                />

                <p className="mt-5 text-base font-bold leading-snug text-ink">
                  {metric.label}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">
                  {metric.supportingText}
                </p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
