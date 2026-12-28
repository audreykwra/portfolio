import type { ProcessTable } from "@/components/projects";

// ── A comparison table on a project page ──
// Cells that open with a verdict emoji in the copy show it as a coloured word,
// so the verdict looks the same on every device.
const verdicts = [
  { emoji: "✅", label: "Yes", className: "yes" },
  { emoji: "❌", label: "No", className: "no" },
  { emoji: "⚠️", label: "Partly", className: "partly" },
];

// One cell can hold several verdicts, each on its own paragraph.
function Verdict({ text }: { text: string }) {
  const verdict = verdicts.find(({ emoji }) => text.startsWith(`${emoji} `));
  if (!verdict) {
    return <span className="v">{text}</span>;
  }
  return (
    <span className={`v ${verdict.className}`}>
      <b>{verdict.label}</b>
      {text.slice(verdict.emoji.length + 1)}
    </span>
  );
}

function Cell({ text }: { text: string }) {
  return (
    <td>
      {text.split("\n\n").map((part) => (
        <Verdict key={part} text={part} />
      ))}
    </td>
  );
}

export default function GardenTable({
  table,
  label,
}: {
  table: ProcessTable;
  label: string;
}) {
  let rowHeaderClass: string | undefined;
  if (table.plainRowHeader) {
    rowHeaderClass = "plain";
  }
  return (
    <figure>
      <div className="tb" tabIndex={0} role="region" aria-label={label}>
        <table aria-label={label}>
          {table.colWidths && (
            <colgroup>
              {table.colWidths.map((width, index) => (
                <col key={index} style={{ width }} />
              ))}
            </colgroup>
          )}
          <thead>
            <tr>
              {table.columns.map((column) => (
                <th key={column} scope="col">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map(([rowHeader, ...cells], rowIndex) => (
              <tr key={rowIndex}>
                <th scope="row" className={rowHeaderClass}>
                  {rowHeader}
                </th>
                {cells.map((cell, cellIndex) => (
                  <Cell key={cellIndex} text={cell} />
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {table.caption && <figcaption>{table.caption}</figcaption>}
    </figure>
  );
}
