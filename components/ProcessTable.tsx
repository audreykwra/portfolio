import { Check, TriangleAlert, X } from "lucide-react";

import type { ProcessTable as ProcessTableData } from "@/components/projects";

// ── Responsive case-study table ──
// Used for the comparison tables in the case studies (e.g. Cups N Chai's
// Competitor Analysis / Usability Testing, Eventra's Competitive Analysis).
//
// One accessible DOM, two layouts:
//   • md and up — a normal <table> with a header row.
//   • below md  — each row collapses into its own card and every cell shows
//     its column name as a small label, so nothing overflows the page.
//
// Cell text may contain "\n" to force a line break inside a cell.
// Edit the COPY in components/projects.ts, not here.

// Comparison cells open with a verdict: yes, no, or partly. The verdict stays
// in the copy because it is content rather than decoration, but it renders as a
// lucide icon here. As an emoji it was drawn by whatever font the reader's
// device supplies, which is the one thing on the page the site cannot style.
const cellMarks = [
  { emoji: "✅", Icon: Check, label: "Yes", tone: "text-grass" },
  { emoji: "❌", Icon: X, label: "No", tone: "text-cherry" },
  { emoji: "⚠️", Icon: TriangleAlert, label: "Partly", tone: "text-chai" },
] as const;

function CellText({ text }: { text: string }) {
  const mark = cellMarks.find((candidate) => text.startsWith(`${candidate.emoji} `));
  if (!mark) {
    return <>{text}</>;
  }

  const { Icon } = mark;
  return (
    <span className="flex gap-2">
      <Icon
        aria-hidden
        className={`mt-[0.3em] h-4 w-4 flex-none ${mark.tone}`}
        strokeWidth={3}
      />
      {/* The icon carries the verdict visually; this keeps it in the reading order. */}
      <span className="sr-only">{`${mark.label}: `}</span>
      <span>{text.slice(mark.emoji.length + 1)}</span>
    </span>
  );
}

export default function ProcessTable({ table }: { table: ProcessTableData }) {
  const [rowHeaderLabel, ...columnLabels] = table.columns;

  return (
    <figure className="mt-10">
      <div className="overflow-x-auto">
        {/* Below md the whole table becomes block-level so each row can render
            as its own card; from md up it is a real table again.
            `md:table-fixed` stops columns from sizing to their content, so every
            column gets an equal share of the width instead of one long cell
            stretching its column. */}
        <table className="block w-full border-collapse text-left text-sm md:table md:table-fixed md:text-base">
          {/* Optional per-column widths (desktop only — the mobile layout is
              stacked cards). Without `colWidths`, table-fixed splits the width
              evenly across every column. */}
          {table.colWidths && (
            <colgroup className="hidden md:table-column-group">
              {table.colWidths.map((width, i) => (
                <col key={i} style={{ width }} />
              ))}
            </colgroup>
          )}
          {/* Header row is only meaningful in the real table layout; on mobile
              each cell carries its own label instead. */}
          <thead className="hidden md:table-header-group">
            <tr>
              <th
                scope="col"
                className="rounded-tl-card border border-sand bg-cream-deep px-4 py-3 align-bottom font-extrabold text-ink"
              >
                {rowHeaderLabel}
              </th>
              {columnLabels.map((label, i) => (
                <th
                  key={label}
                  scope="col"
                  className={`border border-sand bg-cream-deep px-4 py-3 align-bottom font-extrabold text-ink ${
                    i === columnLabels.length - 1 ? "rounded-tr-card" : ""
                  }`}
                >
                  {label}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="block md:table-row-group">
            {table.rows.map((row, rowIndex) => {
              const [rowHeader, ...cells] = row;
              return (
                <tr
                  key={rowIndex}
                  className="mb-4 block overflow-hidden rounded-card border border-sand bg-white shadow-soft last:mb-0 md:mb-0 md:table-row md:rounded-none md:border-0 md:shadow-none"
                >
                  <th
                    scope="row"
                    className={`block px-4 py-3 text-left md:table-cell md:border md:border-sand md:align-top ${
                      table.plainRowHeader
                        ? // font-normal because a <th> is bold in the browser's
                          // own stylesheet, which preflight leaves alone.
                          "whitespace-pre-line font-normal leading-relaxed text-ink/80"
                        : "bg-cream-deep font-extrabold text-ink"
                    }`}
                  >
                    {rowHeader}
                  </th>
                  {cells.map((cell, cellIndex) => (
                    <td
                      key={cellIndex}
                      className="block whitespace-pre-line border-t border-sand px-4 py-3 align-top leading-relaxed text-ink/80 md:table-cell md:border"
                    >
                      {/* Column name — shown only in the stacked mobile layout */}
                      <span className="mb-1 block text-xs font-extrabold uppercase tracking-wide text-ink/50 md:hidden">
                        {columnLabels[cellIndex]}
                      </span>
                      <CellText text={cell} />
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {table.caption && (
        <figcaption className="mt-3 text-center text-sm italic text-ink/50">
          {table.caption}
        </figcaption>
      )}
    </figure>
  );
}
