"use client";

import { useRef } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import ProjectImage from "@/components/ProjectImage";
import { accents } from "@/components/ProjectCard";
import { projects } from "@/components/projects";

// ── "View More Work" — a horizontal, slide-able carousel of other projects ──
// Shows every project except the current one as a compact card. Users can
// drag/scroll horizontally; the arrow buttons scroll by one card width.
// Edit the projects themselves in components/projects.ts.
// The same gingham as the picnic blanket, run as a narrow band down the edge of
// each card so these match the project cards on the landing page.
const ginghamBand = {
  backgroundImage:
    "repeating-linear-gradient(90deg, rgba(216,92,92,0.30) 0 14px, rgba(216,92,92,0) 14px 28px), repeating-linear-gradient(0deg, rgba(216,92,92,0.30) 0 14px, rgba(216,92,92,0) 14px 28px)",
};

export default function MoreWorkCarousel({
  currentSlug,
}: {
  currentSlug: string;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const others = projects.filter((p) => p.slug !== currentSlug);

  const scrollByCards = (direction: number) => {
    scrollRef.current?.scrollBy({ left: direction * 320, behavior: "smooth" });
  };

  if (others.length === 0) return null;

  return (
    <section className="mt-20 md:mt-28">
      <div className="flex items-end justify-between gap-4">
        <h2 className="text-3xl font-extrabold text-ink md:text-4xl">
          View More Work
        </h2>

        {/* arrow controls (desktop) */}
        <div className="hidden gap-2 md:flex">
          <button
            type="button"
            onClick={() => scrollByCards(-1)}
            aria-label="Previous projects"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-sand bg-white text-lg font-bold text-ink shadow-soft transition-transform hover:-translate-y-0.5 hover:bg-cream-deep"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden />
          </button>
          <button
            type="button"
            onClick={() => scrollByCards(1)}
            aria-label="Next projects"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-sand bg-white text-lg font-bold text-ink shadow-soft transition-transform hover:-translate-y-0.5 hover:bg-cream-deep"
          >
            <ChevronRight className="h-5 w-5" aria-hidden />
          </button>
        </div>
      </div>

      {/* sliding track */}
      <div
        ref={scrollRef}
        className="mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {others.map((project, i) => {
          const a = accents[project.accent];
          return (
            <Link
              key={project.slug}
              href={`/work/${project.slug}`}
              className={`group relative w-72 flex-none snap-start overflow-hidden rounded-card border border-sand p-5 shadow-soft transition-transform duration-200 hover:-translate-y-1 hover:shadow-lift ${a.panel}`}
            >
              {/* gingham down one edge and a strip of tape, alternating sides
                  so the two marks never stack in the same corner */}
              <div aria-hidden className="pointer-events-none absolute inset-0">
                <div
                  className={`absolute inset-y-0 w-6 opacity-45 ${
                    i % 2 === 0 ? "left-0" : "right-0"
                  }`}
                  style={ginghamBand}
                />
                <span
                  className={`absolute -top-2.5 h-6 w-16 rotate-[-4deg] rounded-sm bg-cream/85 shadow-soft ${
                    i % 2 === 0 ? "right-8" : "left-8"
                  }`}
                />
              </div>

              <div className="relative">
                <ProjectImage
                  src={project.image}
                  alt={project.imageAlt}
                  blockClass={a.block}
                />
              </div>
              <div className="relative">
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span
                    className={`tag border-none text-xs font-bold ${a.tag}`}
                  >
                    {project.category}
                  </span>
                </div>
                <h3 className="mt-2 text-xl font-extrabold text-ink">
                  {project.title}
                </h3>
                <p className="mt-3 flex items-center gap-1.5 text-sm font-bold text-ink/70">
                  View Project
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
