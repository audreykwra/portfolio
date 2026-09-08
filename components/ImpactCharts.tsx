import { ArrowDown, ArrowUp } from "lucide-react";
import type { ImpactChart, ImpactHighlight } from "@/components/projects";

// ── Animated before/after impact charts (Results section) ──
// Grouped columns comparing the existing platform against the redesign, one
// group per task. The columns grow from the baseline on a loop, staggered so
// the chart reads as a wave rather than eight bars snapping at once.
//
// Everything is CSS, so this stays a server component: the loop is a keyframe
// (`animate-grow-bar`, defined in tailwind.config.ts) and the tooltips are
// group-hover. Readers with `prefers-reduced-motion` get the finished bars with
// no animation at all (`motion-reduce:animate-none` over a scaleY(1) base).
//
// Edit the DATA in components/projects.ts → the project's
// `resultsSection.impactCharts` / `impactHighlight`.

// The two series. Both colors clear the categorical checks against a white
// card: OKLCH chroma above the gray floor, ΔE 22.6 apart under simulated
// protanopia, and 3:1+ contrast on the surface, so neither the hue difference
// nor the fill is doing the work alone (the legend and table view back it up).
const BEFORE = "#4A7DBE";
const AFTER = "#D8791F";
const BEFORE_LABEL = "Before Redesign";
const AFTER_LABEL = "After Redesign";

// One column. `pct` is its share of the plot height; the 2px floor keeps a
// zero-value column visible (and hoverable) as a flat tick on the baseline.
function Column({
  value,
  pct,
  color,
  seriesLabel,
  groupLabel,
  delayMs,
}: {
  value: number;
  pct: number;
  color: string;
  seriesLabel: string;
  groupLabel: string;
  delayMs: number;
}) {
  return (
    // The wrapper is wider than the column itself so the hover target is
    // comfortable even where the column is only a few pixels tall.
    <div className="group/bar relative flex h-full w-7 items-end justify-center">
      <div
        className="w-5 origin-bottom animate-grow-bar rounded-t-[4px] motion-reduce:animate-none"
        style={{
          height: `${pct}%`,
          minHeight: "2px",
          background: color,
          animationDelay: `${delayMs}ms`,
        }}
      />

      {/* Tooltip — hover/focus only, never printed over the plot by default */}
      <span
        role="tooltip"
        className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 -translate-x-1/2 whitespace-nowrap rounded-xl bg-ink px-2.5 py-1.5 text-xs font-bold text-white opacity-0 shadow-lift transition-opacity duration-150 group-hover/bar:opacity-100"
      >
        {groupLabel} · {seriesLabel}: {value}
      </span>
    </div>
  );
}

function ChartPlot({ chart }: { chart: ImpactChart }) {
  const max = chart.yTicks[chart.yTicks.length - 1];

  return (
    <figure className="min-w-0">
      <figcaption className="text-sm font-extrabold uppercase tracking-wide text-ink/55">
        {chart.title}
      </figcaption>

      {/* Legend — always present, so identity never rests on color alone */}
      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-bold text-ink/60">
        <span className="flex items-center gap-1.5">
          <span
            aria-hidden
            className="h-2.5 w-2.5 rounded-full"
            style={{ background: BEFORE }}
          />
          {BEFORE_LABEL}
        </span>
        <span className="flex items-center gap-1.5">
          <span
            aria-hidden
            className="h-2.5 w-2.5 rounded-full"
            style={{ background: AFTER }}
          />
          {AFTER_LABEL}
        </span>
      </div>

      <div className="mt-5 flex gap-2">
        {/* Y-axis ticks */}
        <div className="relative h-52 w-7 flex-none md:h-56">
          {chart.yTicks.map((tick) => (
            <span
              key={tick}
              className="absolute right-0 translate-y-1/2 text-[11px] font-semibold text-ink/45"
              style={{ bottom: `${(tick / max) * 100}%` }}
            >
              {tick}
            </span>
          ))}
        </div>

        <div className="min-w-0 flex-1">
          <div className="relative h-52 md:h-56">
            {/* Recessive hairline gridlines */}
            {chart.yTicks.map((tick) => (
              <span
                key={tick}
                aria-hidden
                className="absolute inset-x-0 border-t border-sand"
                style={{ bottom: `${(tick / max) * 100}%` }}
              />
            ))}

            {/* Column groups */}
            <div className="absolute inset-0 flex items-end">
              {chart.groups.map((group, g) => (
                <div
                  key={group.label}
                  // gap-[2px] is the surface gap that keeps the two touching
                  // columns reading as separate marks without a stroke.
                  className="flex h-full flex-1 items-end justify-center gap-[2px]"
                >
                  <Column
                    value={group.before}
                    pct={(group.before / max) * 100}
                    color={BEFORE}
                    seriesLabel={BEFORE_LABEL}
                    groupLabel={group.label}
                    delayMs={g * 140}
                  />
                  <Column
                    value={group.after}
                    pct={(group.after / max) * 100}
                    color={AFTER}
                    seriesLabel={AFTER_LABEL}
                    groupLabel={group.label}
                    delayMs={g * 140 + 70}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Group labels, sharing the plot's flex distribution so they line up */}
          <div className="mt-2 flex">
            {chart.groups.map((group) => (
              <span
                key={group.label}
                className="flex-1 text-center text-[11px] font-semibold text-ink/55"
              >
                {group.label}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* The same numbers as a real table, visible only to screen readers, so
          the values are never locked inside an animated graphic. */}
      <table className="sr-only">
        <caption>{chart.title}</caption>
        <thead>
          <tr>
            <th scope="col">Task</th>
            <th scope="col">{BEFORE_LABEL}</th>
            <th scope="col">{AFTER_LABEL}</th>
          </tr>
        </thead>
        <tbody>
          {chart.groups.map((group) => (
            <tr key={group.label}>
              <th scope="row">{group.label}</th>
              <td>{group.before}</td>
              <td>{group.after}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}

export default function ImpactCharts({
  charts,
  highlight,
}: {
  charts: ImpactChart[];
  highlight?: ImpactHighlight;
}) {
  return (
    <div className="mt-8 space-y-5">
      {/* Two bento tiles, side by side from md up. Inside each one the plot
          sits above its headline figure, so the evidence is read before the
          conclusion at any width. */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {charts.map((chart) => {
          const Arrow = chart.direction === "up" ? ArrowUp : ArrowDown;
          return (
            <div
              key={chart.title}
              className="flex flex-col rounded-card border border-sand bg-white p-7 shadow-soft md:p-8"
            >
              <ChartPlot chart={chart} />

              {/* mt-auto pins the figure to the bottom so both tiles line up */}
              <div className="mt-auto pt-7">
                <p className="flex items-center gap-2">
                  <Arrow
                    className="h-9 w-9 flex-none text-ink md:h-10 md:w-10"
                    strokeWidth={3}
                    aria-hidden
                  />
                  <span className="text-5xl font-extrabold leading-none text-ink">
                    {chart.value}
                  </span>
                </p>
                <p className="mt-3 text-xl font-extrabold leading-snug text-ink">
                  {chart.headline}
                </p>
                <p className="mt-2 leading-relaxed text-ink/70">
                  {chart.supportingText}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* The one metric with no before/after plot behind it */}
      {highlight && (
        <div className="grid grid-cols-1 items-center gap-6 rounded-card border border-sand bg-sunshine-soft p-7 text-center shadow-soft sm:grid-cols-[auto_1fr] sm:gap-10 sm:text-left md:p-9">
          <div>
            <p className="text-6xl font-extrabold leading-none text-ink">
              {highlight.value}
            </p>
            <p className="mt-2 text-base font-extrabold text-ink">
              {highlight.label}
            </p>
          </div>
          <div>
            <p className="text-xl font-extrabold leading-snug text-ink md:text-2xl">
              {highlight.headline}
            </p>
            <p className="mt-2 leading-relaxed text-ink/70">
              {highlight.supportingText}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
