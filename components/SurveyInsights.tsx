"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { ArrowDown, ArrowUp } from "lucide-react";
import type {
  SurveyMetric,
  SurveyPanel,
  SurveySegment,
  SurveyStat,
} from "@/components/projects";

// ── Animated survey result panels ──
// The quantitative half of a research section, drawn instead of retyped as
// bullets: meters for standalone percentages, counted-up figures for platform
// metrics, a diverging bar for a five-point scale, and ranked horizontal bars
// for a pick-your-answer question.
//
// Bars fill once, when the panel first scrolls into view, and stay filled. They
// never loop — six charts replaying forever would fight the copy around them.
// `prefers-reduced-motion` skips the fill and paints the finished state.
//
// Every chart carries its values three ways: on the mark, in the legend, and in
// a "View As Table" twin underneath, so nothing is reachable only by hovering.
//
// Edit the DATA in components/projects.ts → the block's `survey` array.

// One hue for the ranked bars: the categories are nominal, so bar length is the
// only thing encoding a value. Checked against the cream card: contrast 5.21:1.
const BAR_FILL = "#BF2F78";
// The unfilled track is a lighter step of the same ramp, so an empty bar still
// reads as part of the scale rather than as a hole in the card.
const BAR_TRACK = "#F3D9D0";

// Five-point scale, most negative to most positive: a warm pole, a neutral gray
// midpoint that reads as "no opinion", and a cool pole. Checked as a set:
// worst adjacent pair ΔE 11.4 normal / 9.1 deuteranopia, and every segment is
// also separated by a gap and labeled with its value. The gray midpoint sits under the chroma floor on purpose:
// a diverging scale's middle is meant to read as nothing.
const SCALE_COLORS = ["#8E2C49", "#D9607A", "#A9AE9F", "#5F9AA2", "#22565E"];

// Reserved for whether a movement is good or bad news — never reused as a
// series color. Both clear 3:1 on a white card, and both always ship with a
// direction arrow and a sentence, so the color is never carrying it alone.
const TONE_COLORS = { good: "#2E7D52", bad: "#B3402C" };

// How long a figure takes to count up from zero.
const COUNT_MS = 1100;

// Plays the fill once the panel is on screen. Charts that animate while still
// below the fold have already finished by the time anyone scrolls to them.
function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) {
      return;
    }

    // No IntersectionObserver (old browser, jsdom): show the finished bars
    // rather than leaving every chart empty.
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            observer.disconnect();
          }
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return { ref, inView };
}

// Counts a figure up from zero once its panel is on screen. Returns null until
// there is something to show, and for anyone who prefers reduced motion, so the
// caller falls back to the figure as written.
function useCountUp(
  target: number | undefined,
  decimals: number,
  active: boolean,
  delayMs: number,
) {
  const [current, setCurrent] = useState<number | null>(null);

  useEffect(() => {
    if (target === undefined || !active) {
      return;
    }

    // A count-up is motion in the same sense a slide is; honour the setting and
    // let the caller print the finished figure instead.
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) {
      return;
    }

    let frame = 0;
    let start = 0;
    const step = (now: number) => {
      if (!start) {
        start = now;
      }
      const elapsed = now - start - delayMs;
      if (elapsed < 0) {
        frame = requestAnimationFrame(step);
        return;
      }
      const progress = Math.min(elapsed / COUNT_MS, 1);
      // Ease out, so the figure sprints and then settles rather than ticking
      // over at a constant rate like an odometer.
      const eased = 1 - Math.pow(1 - progress, 3);
      setCurrent(Number((target * eased).toFixed(decimals)));
      if (progress < 1) {
        frame = requestAnimationFrame(step);
      }
    };

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [target, decimals, active, delayMs]);

  return current;
}

// The gap between touching segments, omitted after the last one so the bar
// doesn't end on 2px of empty card.
function segmentGap(index: number, total: number) {
  if (index === total - 1) {
    return undefined;
  }
  return "2px";
}

// Width the fill should have right now: zero until the panel is seen, then its
// real share. The transition on the element turns the jump into a sweep.
function fillWidth(percent: number, inView: boolean) {
  if (!inView) {
    return "0%";
  }
  return `${percent}%`;
}

function PanelCard({
  title,
  question,
  responses,
  children,
}: {
  title: string;
  question?: string;
  responses?: number;
  children: ReactNode;
}) {
  return (
    <div className="rounded-card border border-sand bg-white p-6 shadow-soft md:p-8">
      <p className="text-lg font-extrabold text-ink md:text-xl">{title}</p>
      {question && (
        <p className="mt-1 text-sm leading-snug text-ink/60 md:text-base">
          {question}
        </p>
      )}
      {responses !== undefined && (
        <p className="mt-1 text-xs font-bold uppercase tracking-wide text-ink/40">
          {responses} Responses
        </p>
      )}
      <div className="mt-6">{children}</div>
    </div>
  );
}

// The WCAG-clean twin of every chart. Collapsed by default so it never competes
// with the graphic, but it means no value is locked behind a hover.
function TableView({
  rows,
  unit,
}: {
  rows: { label: string; count?: number; percent: number }[];
  unit: string;
}) {
  const showCounts = rows.some((row) => row.count !== undefined);

  return (
    <details className="mt-6 border-t border-sand pt-4">
      <summary className="cursor-pointer text-sm font-bold text-chai">
        View As Table
      </summary>
      <table className="mt-3 w-full border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-sand">
            <th scope="col" className="py-2 pr-4 font-extrabold text-ink">
              {unit}
            </th>
            {showCounts && (
              <th scope="col" className="py-2 pr-4 font-extrabold text-ink">
                Responses
              </th>
            )}
            <th scope="col" className="py-2 font-extrabold text-ink">
              Share
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label} className="border-b border-sand/60">
              <th scope="row" className="py-2 pr-4 font-normal text-ink/80">
                {row.label}
              </th>
              {showCounts && (
                <td className="py-2 pr-4 tabular-nums text-ink/80">{row.count}</td>
              )}
              <td className="py-2 tabular-nums text-ink/80">{row.percent}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </details>
  );
}

// Hover/focus readout. Text sits in ink on a dark chip, never in the mark's own
// color, and it only ever repeats what the legend or the tip label already say.
function Tooltip({ text }: { text: string }) {
  return (
    <span
      role="tooltip"
      className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 -translate-x-1/2 whitespace-nowrap rounded-xl bg-ink px-2.5 py-1.5 text-xs font-bold text-white opacity-0 shadow-lift transition-opacity duration-150 group-hover/mark:opacity-100 group-focus-visible/mark:opacity-100"
    >
      {text}
    </span>
  );
}

// ── "stats": independent percentages that share no whole ──
// A figure per number with a meter under it. There is no total to compare
// against, so these are stat tiles rather than a chart.
function StatsPanel({ title, stats }: { title: string; stats: SurveyStat[] }) {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <PanelCard title={title}>
      <div ref={ref} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <div key={stat.label}>
            {/* Proportional figures, not tabular: these stand alone rather than
                lining up in a column. */}
            <p className="text-3xl font-extrabold leading-none text-ink md:text-4xl">
              {stat.value}
            </p>
            <div
              className="mt-3 h-2 w-full overflow-hidden rounded-full"
              style={{ background: BAR_TRACK }}
            >
              <div
                className="h-full rounded-full transition-[width] duration-1000 ease-out motion-reduce:transition-none"
                style={{
                  width: fillWidth(stat.percent, inView),
                  background: BAR_FILL,
                  transitionDelay: `${i * 90}ms`,
                }}
              />
            </div>
            <p className="mt-2 text-sm leading-snug text-ink/70">{stat.label}</p>
          </div>
        ))}
      </div>
    </PanelCard>
  );
}

// One counted-up figure with its movement underneath.
function MetricTile({
  metric,
  inView,
  delayMs,
}: {
  metric: SurveyMetric;
  inView: boolean;
  delayMs: number;
}) {
  let decimals = 0;
  if (metric.count?.decimals !== undefined) {
    decimals = metric.count.decimals;
  }

  const counted = useCountUp(metric.count?.to, decimals, inView, delayMs);

  // `value` is the source of truth for what the figure says. The counted text
  // only stands in while the number is still climbing.
  let figure = metric.value;
  if (metric.count && counted !== null) {
    let prefix = "";
    if (metric.count.prefix) {
      prefix = metric.count.prefix;
    }
    let suffix = "";
    if (metric.count.suffix) {
      suffix = metric.count.suffix;
    }
    const formatted = counted.toLocaleString("en-US", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });
    figure = `${prefix}${formatted}${suffix}`;
  }

  let Arrow = ArrowUp;
  if (metric.delta?.direction === "down") {
    Arrow = ArrowDown;
  }

  return (
    <div>
      {/* Proportional figures, not tabular: these are display numbers, not a
          column that has to line up. */}
      <p className="text-3xl font-extrabold leading-none text-ink md:text-4xl">
        {figure}
      </p>
      <p className="mt-2 text-sm font-bold leading-snug text-ink">
        {metric.label}
      </p>
      {metric.delta && (
        <p
          className="mt-2 flex items-start gap-1.5 text-sm leading-snug"
          style={{ color: TONE_COLORS[metric.delta.tone] }}
        >
          <Arrow className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
          <span>{metric.delta.text}</span>
        </p>
      )}
    </div>
  );
}

// ── "metrics": platform figures that aren't shares of one whole ──
// A subscriber count and a click rate have no common denominator, so there is
// nothing to plot them against. The figure is the chart.
function MetricsPanel({
  title,
  metrics,
}: {
  title: string;
  metrics: SurveyMetric[];
}) {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <PanelCard title={title}>
      <div ref={ref} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {metrics.map((metric, i) => (
          <MetricTile
            key={metric.label}
            metric={metric}
            inView={inView}
            delayMs={i * 90}
          />
        ))}
      </div>
    </PanelCard>
  );
}

// ── "likert": one question on a five-point scale ──
// A single diverging bar. The two poles read as opposites and the gray midpoint
// reads as nothing, so the balance between them is the shape you see first.
function LikertPanel({
  title,
  question,
  responses,
  segments,
  takeaway,
}: {
  title: string;
  question: string;
  responses: number;
  segments: SurveySegment[];
  takeaway: string;
}) {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <PanelCard title={title} question={question} responses={responses}>
      {/* The bar is capped at 24px, which is also the full height of each
          segment's hover target. A 2.2% sliver is narrow enough to be an
          awkward target even so, which is why the legend below prints every
          value and the table view repeats them. */}
      <div ref={ref} className="flex h-6 w-full overflow-hidden rounded-lg">
        {segments.map((segment, i) => (
          <div
            key={segment.label}
            tabIndex={0}
            aria-label={`${segment.label}: ${segment.count} of ${responses} (${segment.percent}%)`}
            className="group/mark relative h-full rounded-sm transition-[width] duration-1000 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink motion-reduce:transition-none"
            style={{
              width: fillWidth(segment.percent, inView),
              transitionDelay: `${i * 90}ms`,
            }}
          >
            <div
              className="h-full"
              // A 2px gap in the card color separates touching segments. No
              // stroke: a border would add ink that isn't data.
              style={{
                background: SCALE_COLORS[i],
                marginRight: segmentGap(i, segments.length),
              }}
            />
            <Tooltip
              text={`${segment.label}: ${segment.count} of ${responses} (${segment.percent}%)`}
            />
          </div>
        ))}
      </div>

      {/* Legend carries identity and the value together, so the reader never has
          to match a color to a number by eye. */}
      <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
        {segments.map((segment, i) => (
          <li
            key={segment.label}
            className="flex items-center gap-2 text-sm text-ink/70"
          >
            <span
              aria-hidden
              className="h-3 w-3 shrink-0 rounded-full"
              style={{ background: SCALE_COLORS[i] }}
            />
            <span>{segment.label}</span>
            <span className="font-bold tabular-nums text-ink">
              {segment.percent}%
            </span>
          </li>
        ))}
      </ul>

      <p className="mt-5 text-base leading-relaxed text-ink/75">{takeaway}</p>

      <TableView rows={segments} unit="Answer" />
    </PanelCard>
  );
}

// ── "bars": one question, several answer options, ranked ──
// One color for every bar: the categories have no order of their own, so length
// is doing all the work and a value ramp would just repeat it in hue.
function BarsPanel({
  title,
  question,
  responses,
  bars,
  takeaway,
}: {
  title: string;
  question: string;
  responses: number;
  bars: SurveySegment[];
  takeaway: string;
}) {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <PanelCard title={title} question={question} responses={responses}>
      <div ref={ref} className="space-y-4">
        {bars.map((bar, i) => (
          <div key={bar.label} className="sm:flex sm:items-center sm:gap-4">
            <span className="block text-sm leading-snug text-ink/75 sm:w-[38%] sm:shrink-0">
              {bar.label}
            </span>
            <div className="mt-1 flex flex-1 items-center gap-3 sm:mt-0">
              <div
                className="h-5 flex-1 overflow-hidden rounded-lg"
                style={{ background: BAR_TRACK }}
              >
                <div
                  className="group/mark relative h-full rounded-r-[4px] transition-[width] duration-1000 ease-out motion-reduce:transition-none"
                  style={{
                    width: fillWidth(bar.percent, inView),
                    background: BAR_FILL,
                    transitionDelay: `${i * 90}ms`,
                  }}
                  tabIndex={0}
                  aria-label={`${bar.label}: ${bar.count} of ${responses} (${bar.percent}%)`}
                >
                  <Tooltip
                    text={`${bar.label}: ${bar.count} of ${responses} (${bar.percent}%)`}
                  />
                </div>
              </div>
              {/* The value rides outside the bar end, so it can never be clipped
                  by a short bar. Tabular figures keep the column aligned. */}
              <span className="w-14 shrink-0 text-right text-sm font-bold tabular-nums text-ink">
                {bar.percent}%
              </span>
            </div>
          </div>
        ))}
      </div>

      <p className="mt-6 text-base leading-relaxed text-ink/75">{takeaway}</p>

      <TableView rows={bars} unit="Answer" />
    </PanelCard>
  );
}

export default function SurveyInsights({ panels }: { panels: SurveyPanel[] }) {
  return (
    <div className="mt-8 space-y-6">
      {panels.map((panel) => {
        if (panel.kind === "stats") {
          return (
            <StatsPanel key={panel.title} title={panel.title} stats={panel.stats} />
          );
        }

        if (panel.kind === "metrics") {
          return (
            <MetricsPanel
              key={panel.title}
              title={panel.title}
              metrics={panel.metrics}
            />
          );
        }

        if (panel.kind === "likert") {
          return (
            <LikertPanel
              key={panel.title}
              title={panel.title}
              question={panel.question}
              responses={panel.responses}
              segments={panel.segments}
              takeaway={panel.takeaway}
            />
          );
        }

        return (
          <BarsPanel
            key={panel.title}
            title={panel.title}
            question={panel.question}
            responses={panel.responses}
            bars={panel.bars}
            takeaway={panel.takeaway}
          />
        );
      })}
    </div>
  );
}
