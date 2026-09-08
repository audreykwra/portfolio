import type { ProcessGroup } from "@/components/projects";

// ── Themed groups of short items ──
// A long flat list of "next steps" reads as an undifferentiated backlog: nine
// bullets in a column say nothing about which of them belong together. Sorting
// them into named directions turns the same items into an argument about where
// the product goes next.
//
// Edit the COPY in components/projects.ts, not here.

// Desktop column count, keyed by how many groups there are. Tailwind only sees
// class names it can find in the source, so these are spelled out rather than
// built from a number (the same reason ProcessPoints.tsx spells out its own).
const GROUP_COLUMNS: Record<number, string> = {
  2: "md:grid-cols-2",
  3: "md:grid-cols-3",
  4: "md:grid-cols-2 lg:grid-cols-4",
};

export default function ProcessGroups({ groups }: { groups: ProcessGroup[] }) {
  const columns = GROUP_COLUMNS[groups.length] ?? "md:grid-cols-3";

  return (
    <div
      className={`mt-6 grid grid-cols-1 gap-5 rounded-card bg-cream-deep p-6 md:p-8 ${columns}`}
    >
      {groups.map((group) => (
        <div
          key={group.title}
          className="flex flex-col rounded-card border border-sand border-t-4 border-t-chai bg-white p-6 shadow-soft transition-transform duration-200 hover:-translate-y-1.5 hover:shadow-lift"
        >
          <h4 className="text-lg font-extrabold leading-snug text-ink">
            {group.title}
          </h4>
          <ul className="mt-4 space-y-3">
            {group.items.map((item) => (
              <li key={item} className="text-base leading-relaxed text-ink/75">
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
