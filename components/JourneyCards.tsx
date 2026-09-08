import type { JourneyStop } from "@/components/Roadmap";

const ACCENTS = ["text-[#895b26]", "text-[#527d36]", "text-[#ad4138]"];

// Keep each milestone visible in a compact, horizontally scrollable strip.
export default function JourneyCards({ stops }: { stops: JourneyStop[] }) {
  return (
    <div
      tabIndex={0}
      role="region"
      aria-label="Experience timeline; scroll horizontally to explore all roles"
      className="journey-scroll overflow-x-auto px-5 pb-2 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-chai md:px-10"
    >
      <div className="journey-track flex w-max">
      {[0, 1].map((copy) => (
      <ol key={copy} aria-hidden={copy === 1 ? true : undefined} className="flex w-max items-stretch gap-4 pr-4">
        {stops.map((stop, i) => {
          return (
            <li
              key={`${stop.org}-${stop.role}`}
              className="flex w-[340px] flex-none snap-start items-center gap-4 rounded-2xl border border-sand/50 bg-cream p-4 shadow-soft sm:w-[420px]"
            >
              <div
                className="h-24 w-20 flex-none overflow-hidden rounded-xl sm:w-24"
              >
                {stop.logo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={stop.logo}
                  alt={`${stop.org} logo`}
                  width={96}
                  height={96}
                  className="h-full w-full object-cover"
                />
                ) : (
                  <span className="flex h-full w-full items-center justify-center bg-sand/40 text-2xl font-extrabold text-ink/70" aria-hidden>
                    {stop.org === "Foodelico" ? "F" : "CL"}
                  </span>
                )}
              </div>
              <div className="min-w-0">
                <p className="font-hand text-xl font-semibold leading-tight text-[#807562]">
                  {stop.date}
                </p>
                <h3 className="mt-1 text-lg font-extrabold leading-tight text-ink">
                  {stop.role}
                </h3>
                <p className={`mt-1.5 text-sm font-bold leading-snug ${ACCENTS[i % ACCENTS.length]}`}>
                  {stop.org}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
      ))}
      </div>
    </div>
  );
}
