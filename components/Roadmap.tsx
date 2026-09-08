import { PersonStanding, type LucideIcon } from "lucide-react";

// A playful illustrated roadmap: a soft "road" with a dashed center line,
// pin markers for each milestone, and a little walker travelling along it.
// - Desktop/tablet: cards alternate left/right of a centered road (winding feel).
// - Mobile: a vertical road on the left with cards stacked to the right.
// This adapts automatically to however many items you list in JourneySection.

export type JourneyStop = {
  org: string;
  role: string;
  date: string;
  focus?: string;
  icon: LucideIcon; // Lucide icon shown in the pin marker
  // Optional photo. The roadmap ignores it; JourneyCards.tsx slides it up out
  // of the card on hover. Drop files in /public/images/about/journey/.
  photo?: string;
  logo?: string;
};

// The road colors (warm tan road + yellow dashes). Edit to taste.
const ROAD_COLOR = "#F6E0BE";
const DASHES =
  "repeating-linear-gradient(to bottom, #FFD166 0 14px, transparent 14px 30px)";

export default function Roadmap({ stops }: { stops: JourneyStop[] }) {
  return (
    <div className="relative">
      {/* ── the road ── */}
      <div
        aria-hidden
        className="absolute left-6 top-0 h-full w-4 -translate-x-1/2 rounded-full border border-sand md:left-1/2 md:w-5"
        style={{ background: ROAD_COLOR }}
      >
        {/* dashed center line */}
        <div className="mx-auto h-full w-1" style={{ background: DASHES }} />
      </div>

      {/* ── the walker, gently travelling down (and back up) the road ── */}
      <span
        aria-hidden
        className="absolute left-6 z-30 -translate-x-1/2 animate-walk md:left-1/2"
        style={{ top: 0 }}
      >
        <PersonStanding className="h-7 w-7 text-cherry" />
      </span>

      <ol className="relative space-y-10 md:space-y-16">
        {stops.map((stop, i) => {
          const onLeft = i % 2 === 0;
          const Icon = stop.icon;
          return (
            <li
              key={stop.org}
              className="relative md:grid md:grid-cols-2 md:items-center md:gap-16"
            >
              {/* pin marker on the road */}
              <span
                aria-hidden
                className="absolute left-6 top-5 z-20 flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full border-2 border-cherry bg-white shadow-soft md:left-1/2 md:top-1/2 md:-translate-y-1/2"
              >
                <Icon className="h-5 w-5 text-cherry" />
              </span>

              {/* milestone card */}
              <div
                className={
                  onLeft
                    ? "ml-16 md:col-start-1 md:ml-0 md:pr-10 md:text-right"
                    : "ml-16 md:col-start-2 md:ml-0 md:pl-10"
                }
              >
                <div className="inline-block w-full rounded-card border border-sand bg-white p-5 text-left shadow-soft transition-transform duration-300 hover:-translate-y-1 md:max-w-sm">
                  <p className="text-xs font-bold uppercase tracking-wide text-cherry">
                    {stop.date}
                  </p>
                  <h3 className="mt-1 text-lg font-extrabold leading-snug text-ink">
                    {stop.org}
                  </h3>
                  <p className="mt-0.5 font-semibold text-ink/80">
                    {stop.role}
                  </p>
                  {stop.focus && (
                    <p className="mt-2 text-sm text-ink/70">{stop.focus}</p>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
