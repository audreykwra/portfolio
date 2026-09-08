import {
  Award,
  Bookmark,
  Clock,
  Coffee,
  Gauge,
  Gift,
  House,
  Mail,
  MessageCircle,
  PenLine,
  PersonStanding,
  Route,
  Shirt,
  Sparkles,
  Tag,
  UserRound,
  Users,
} from "lucide-react";
import type { ProcessPoint } from "@/components/projects";

// Icons available to the "features" layout. A point names one with its `icon`
// field (see ProcessPoint in components/projects.ts); anything unrecognized
// falls back to the sparkles mark so a typo never breaks the card.
const ICONS: Record<string, typeof Sparkles> = {
  sparkles: Sparkles,
  shirt: Shirt,
  "person-standing": PersonStanding,
  bookmark: Bookmark,
  "message-circle": MessageCircle,
  tag: Tag,
  gift: Gift,
  clock: Clock,
  "pen-line": PenLine,
  mail: Mail,
  route: Route,
  coffee: Coffee,
  users: Users,
  gauge: Gauge,
  house: House,
  award: Award,
  "user-round": UserRound,
};

// Desktop column count for the "features" layout, keyed by how many cards there
// are. Tailwind only sees class names it can find in the source, so these are
// spelled out rather than built from a number. Six or more wrap onto a second
// row of five.
const FEATURE_COLUMNS: Record<number, string> = {
  1: "lg:grid-cols-1",
  2: "lg:grid-cols-2",
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
  5: "lg:grid-cols-5",
};

// ── Title + paragraph point group ──
// The case studies repeat one shape over and over: a short bold heading
// followed by a short explanation (Key Findings, Key Insights, Priority
// Legend, Final Solution, Validation Signals, Overall Design Phase, the
// "What I learn.." lessons). This renders that shape in the portfolio's
// existing card aesthetic.
//
//   layout "stack" (default) — full-width cards, one per row.
//   layout "grid"            — three pastel cards side by side on desktop,
//                              stacked on mobile (used for Overall Design Phase).
//   layout "features"        — compact icon cards, one column per card up to
//                              five across on desktop, for short feature lists
//                              (STYLD's prototype features, PathPal's final
//                              solution) that would otherwise stack forever.
//
// Edit the COPY in components/projects.ts, not here.

// Soft pastel backgrounds for the grid layout, cycled in order — same palette
// the Results metric cards use, so the pages stay visually consistent.
const gridStyles = ["bg-sky-soft", "bg-grass-soft", "bg-sunshine-soft"];

// Chevron that flips when its parent <details> opens.
function Chevron() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 20 20"
      className="h-5 w-5 flex-none text-ink/40 transition-transform duration-200 group-open:rotate-180"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 7.5 10 12.5 15 7.5" />
    </svg>
  );
}

export default function ProcessPoints({
  points,
  layout = "stack",
  collapsible = false,
}: {
  points: ProcessPoint[];
  layout?: "stack" | "grid" | "features";
  collapsible?: boolean;
}) {
  // ── Accordion variant ──
  // Built on native <details>/<summary>: keyboard accessible and works with no
  // client-side JavaScript. The first item starts open so the section never
  // reads as empty.
  if (collapsible && layout !== "grid") {
    return (
      <div className="mt-6 space-y-4">
        {points.map((point, i) => (
          <details
            key={point.title}
            open={i === 0}
            className="group overflow-hidden rounded-card border border-sand bg-white shadow-soft"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-6 focus:outline-none focus-visible:ring-4 focus-visible:ring-sky/60 md:p-7 [&::-webkit-details-marker]:hidden">
              <span className="text-lg font-extrabold text-ink">
                {point.title}
              </span>
              <Chevron />
            </summary>
            <div className="border-t border-sand px-6 pb-6 pt-4 md:px-7 md:pb-7">
              <p className="leading-relaxed text-ink/75">{point.text}</p>
            </div>
          </details>
        ))}
      </div>
    );
  }

  // ── Compact feature cards ──
  // Five across on desktop, two up on small screens, one on the narrowest.
  // Each card is an icon, a short title, and its sentence, so a five-feature
  // list reads as one band instead of five stacked full-width cards.
  if (layout === "features") {
    // Four cards get four columns rather than five and a gap at the end.
    let columns = FEATURE_COLUMNS[points.length];
    if (!columns) {
      columns = "lg:grid-cols-5";
    }

    return (
      <div className={`mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 ${columns}`}>
        {points.map((point) => {
          const Icon = (point.icon && ICONS[point.icon]) || Sparkles;
          return (
            <div
              key={point.title}
              className="flex flex-col rounded-card border border-sand bg-white p-5 shadow-soft transition-transform duration-200 hover:-translate-y-1.5 hover:shadow-lift"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-cream-deep">
                <Icon className="h-5 w-5 text-chai" aria-hidden />
              </span>
              <p className="mt-4 text-base font-extrabold leading-snug text-ink">
                {point.title}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink/75">
                {point.text}
              </p>
            </div>
          );
        })}
      </div>
    );
  }

  if (layout === "grid") {
    return (
      <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
        {points.map((point, i) => (
          <div
            key={point.title}
            className={`rounded-card border border-sand p-6 shadow-soft transition-transform duration-200 hover:-translate-y-1.5 hover:shadow-lift md:p-7 ${gridStyles[i % gridStyles.length]}`}
          >
            <p className="text-lg font-extrabold text-ink">{point.title}</p>
            <p className="mt-2 leading-relaxed text-ink/75">{point.text}</p>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="mt-6 space-y-5">
      {points.map((point) => (
        <div
          key={point.title}
          className="rounded-card border border-sand bg-white p-6 shadow-soft md:p-7"
        >
          <p className="text-lg font-extrabold text-ink">{point.title}</p>
          <p className="mt-2 leading-relaxed text-ink/75">{point.text}</p>
        </div>
      ))}
    </div>
  );
}
