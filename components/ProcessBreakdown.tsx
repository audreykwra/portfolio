"use client";

import { useEffect, useRef, useState } from "react";

// ── "Let's Break My Process Down" ──
// Each step is a numbered medallion: a cream halo, a ring of gingham in the
// step's own colour, and a cream disc with the number in it. The colours cycle
// so neighbouring steps never match, and the whole row sits on a faint check so
// the section reads as part of the picnic without competing with the cards
// above it.
//
// Steps come from each project's `processSteps` in components/projects.ts. They
// stay on one line whatever the count, so the section reads as a single run and
// takes as little height as possible; below sm they stack, because six columns
// on a phone would be unreadable.

// The accent each medallion is drawn in, cycled in order.
const accents = [
  { ring: "rgba(200,66,54,0.9)", text: "#B8402F" }, // cherry
  { ring: "rgba(95,168,91,0.9)", text: "#4F8F45" }, // grass
  { ring: "rgba(224,150,84,0.95)", text: "#B87333" }, // chai
  { ring: "rgba(120,150,205,0.9)", text: "#5B7BB4" }, // sky
];

// The faint check behind the whole section.
const backdrop = {
  backgroundColor: "#FDF8EC",
  backgroundImage:
    "repeating-linear-gradient(90deg, rgba(224,201,160,0.28) 0 13px, rgba(224,201,160,0) 13px 26px), repeating-linear-gradient(0deg, rgba(224,201,160,0.28) 0 13px, rgba(224,201,160,0) 13px 26px)",
};

// The gingham ring around a medallion, in that step's colour. Small checks, so
// the pattern still reads across a band only ~13px wide.
function ringStyle(color: string) {
  return {
    backgroundColor: "#FFFDF5",
    backgroundImage: `repeating-linear-gradient(90deg, ${color} 0 7px, rgba(0,0,0,0) 7px 14px), repeating-linear-gradient(0deg, ${color} 0 7px, rgba(0,0,0,0) 7px 14px)`,
  };
}

// Spelled out so the kicker reads as a sentence rather than a figure.
const NUMBER_WORDS = [
  "",
  "one",
  "two",
  "three",
  "four",
  "five",
  "six",
  "seven",
  "eight",
];

export default function ProcessBreakdown({
  steps,
}: {
  steps: { title: string; description: string; target: string }[];
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const word = NUMBER_WORDS[steps.length];
  const kicker = word ? `${word} courses, one trip` : "one course at a time";

  return (
    // Full bleed: the band runs to both page edges rather than sitting inside
    // the article column. `main` sets overflow-x-clip so the 100vw width cannot
    // open a horizontal scrollbar.
    <section className="relative left-1/2 mt-16 w-screen -translate-x-1/2 md:mt-24">
      <div
        className="border-y border-sand px-6 py-10 md:px-10"
        style={backdrop}
      >
        <div className="text-center">
          <p className="font-hand text-2xl text-chai md:text-3xl">{kicker}</p>
          <h2 className="mt-1 text-3xl font-extrabold text-ink md:text-4xl">
            Let&rsquo;s Break My Process Down
          </h2>
        </div>

        <div
          ref={ref}
          className="mx-auto mt-8 grid max-w-7xl grid-cols-1 gap-x-6 gap-y-10 sm:[grid-template-columns:repeat(var(--step-count),minmax(0,1fr))]"
          style={{ ["--step-count" as string]: steps.length }}
        >
          {steps.map((step, index) => {
            const accent = accents[index % accents.length];
            return (
              <div
                key={step.title}
                className={`flex flex-col items-center text-center transition-all duration-500 ease-out motion-reduce:transition-none ${
                  shown
                    ? "translate-y-0 opacity-100"
                    : "translate-y-6 opacity-0"
                }`}
                style={{ transitionDelay: `${index * 110}ms` }}
              >
                {/* cream halo → gingham ring → cream disc */}
                <a href={`#${step.target}`} aria-label={`Jump to ${step.title}`} className="block rounded-full bg-cream p-1 shadow-soft focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-chai">
                  <div
                    className="rounded-full p-[9px]"
                    style={ringStyle(accent.ring)}
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-cream md:h-16 md:w-16">
                      <span
                        className="text-xl font-extrabold md:text-2xl"
                        style={{ color: accent.text }}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                  </div>
                </a>

                <h3 className="mt-3 max-w-[13rem] text-base font-extrabold leading-tight text-ink">
                  {step.title}
                </h3>
                <p className="mt-1.5 max-w-[15rem] text-sm leading-snug text-ink/70">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
