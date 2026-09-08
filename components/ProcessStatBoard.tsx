import { ArrowDown, ArrowUp } from "lucide-react";
import type { StatBoard, StatPanel } from "@/components/projects";

// ── A board of validation figures ──
// The numbers a build was signed off against read as a scoreboard, not as a
// sentence: a headline count with its fill bar, then the supporting figures in
// panels beneath it. Mono kickers match the spec list in ProcessSpecList.tsx so
// the two technical blocks feel like one family.
//
// Edit the COPY in components/projects.ts, not here.

const KICKER = "font-mono text-xs uppercase tracking-[0.18em] text-ink/45";

function Panel({ panel }: { panel: StatPanel }) {
  const Arrow = panel.direction === "up" ? ArrowUp : ArrowDown;

  return (
    <div className="flex flex-col rounded-card border border-sand bg-white p-6 shadow-soft">
      <p className={KICKER}>{panel.label}</p>

      <p className="mt-4 flex items-baseline gap-2">
        {panel.direction && (
          <Arrow
            aria-hidden
            className="h-7 w-7 flex-none self-center text-chai"
            strokeWidth={2.5}
          />
        )}
        <span className="text-4xl font-extrabold leading-none tracking-tight text-ink md:text-5xl">
          {panel.value}
        </span>
        {panel.unit && (
          <span className="text-lg text-ink/70">{panel.unit}</span>
        )}
      </p>

      {/* Ascending bars. Heights are proportions of the row, so the tallest bar
          should be 100. */}
      {panel.bars && panel.bars.length > 0 && (
        <div aria-hidden className="mt-6 flex h-16 items-end gap-2">
          {panel.bars.map((height, i) => (
            <span
              key={i}
              className={`flex-1 rounded-md ${
                height >= 60 ? "bg-chai" : "bg-chai-soft"
              }`}
              style={{ height: `${height}%` }}
            />
          ))}
        </div>
      )}

      {/* A before/after pair, each bar a share of the row's width. */}
      {panel.compare && (
        <div aria-hidden className="mt-6 space-y-2">
          {[
            { label: panel.compare.beforeLabel, value: panel.compare.before },
            { label: panel.compare.afterLabel, value: panel.compare.after },
          ].map((row, i) => (
            <div key={row.label} className="flex items-center gap-3">
              <span className="w-14 flex-none font-mono text-xs lowercase text-ink/45">
                {row.label}
              </span>
              <span className="h-3 flex-1 overflow-hidden rounded-full bg-sand/60">
                <span
                  className={`block h-full rounded-full ${
                    i === 0 ? "bg-sand" : "bg-chai"
                  }`}
                  style={{ width: `${row.value}%` }}
                />
              </span>
            </div>
          ))}
        </div>
      )}

      <p className="mt-5 text-sm leading-relaxed text-ink/70">
        {panel.caption}
      </p>
    </div>
  );
}

export default function ProcessStatBoard({ board }: { board: StatBoard }) {
  return (
    <div className="mt-8 space-y-5">
      {/* ── Headline row ── */}
      <div className="rounded-card border border-sand bg-white p-6 shadow-soft md:p-7">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className={KICKER}>{board.label}</p>
          {board.note && (
            <p className="text-sm font-bold text-chai">{board.note}</p>
          )}
        </div>

        <p className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className="text-5xl font-extrabold leading-none tracking-tight text-ink md:text-6xl">
            {board.value}
          </span>
          <span className="text-lg text-ink/70">{board.unit}</span>
        </p>

        <span
          aria-hidden
          className="mt-6 block h-2.5 overflow-hidden rounded-full bg-sand/60"
        >
          <span
            className="block h-full rounded-full bg-chai"
            style={{ width: `${board.percent}%` }}
          />
        </span>
      </div>

      {/* ── Supporting panels ── */}
      {board.panels && board.panels.length > 0 && (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {board.panels.map((panel) => (
            <Panel key={panel.label} panel={panel} />
          ))}
        </div>
      )}
    </div>
  );
}
