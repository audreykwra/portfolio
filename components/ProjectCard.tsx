import { ArrowRight, User, Wrench } from "lucide-react";
import Link from "next/link";
import ProjectImage from "@/components/ProjectImage";
import type { Accent, Project } from "@/components/projects";

// ── One large stacked project card ──
// The data for each card lives in components/projects.ts (the `projects`
// array). This file just decides how a single card LOOKS. You normally only
// edit projects.ts; come here only to tweak the card design itself.

export type { Accent, Project };

// ── Color themes per accent ──
// Each card picks one of these via its `accent` field. Edit the hex/Tailwind
// classes here (and in tailwind.config.ts) to recolor the whole set at once.
export const accents: Record<
  Accent,
  {
    panel: string; // soft background panel of the whole card
    block: string; // bold color block behind the image
    blob1: string; // decorative shape colors
    blob2: string;
    tag: string; // category tag pill
    primaryBtn: string; // filled CTA button
  }
> = {
  blue: {
    panel: "bg-sky-soft",
    block: "bg-sky",
    blob1: "bg-sky",
    blob2: "bg-sunshine",
    tag: "bg-white text-ink",
    primaryBtn: "bg-cherry text-white hover:bg-cherry/90",
  },
  red: {
    panel: "bg-cherry-soft",
    block: "bg-cherry",
    blob1: "bg-cherry",
    blob2: "bg-sunshine",
    tag: "bg-white text-ink",
    primaryBtn: "bg-cherry text-white hover:bg-cherry/90",
  },
  yellow: {
    panel: "bg-sunshine-soft",
    block: "bg-sunshine",
    blob1: "bg-sunshine",
    blob2: "bg-sky",
    tag: "bg-white text-ink",
    primaryBtn: "bg-cherry text-white hover:bg-cherry/90",
  },
  green: {
    panel: "bg-grass-soft",
    block: "bg-grass",
    blob1: "bg-grass",
    blob2: "bg-sky",
    tag: "bg-white text-ink",
    primaryBtn: "bg-cherry text-white hover:bg-cherry/90",
  },
  orange: {
    panel: "bg-chai-soft",
    block: "bg-chai",
    blob1: "bg-chai",
    blob2: "bg-sunshine",
    tag: "bg-white text-ink",
    primaryBtn: "bg-cherry text-white hover:bg-cherry/90",
  },
  cream: {
    panel: "bg-cream-deep",
    block: "bg-sand",
    blob1: "bg-sky",
    blob2: "bg-cherry",
    tag: "bg-white text-ink",
    primaryBtn: "bg-cherry text-white hover:bg-cherry/90",
  },
  // ── New accents for the added projects ──
  teal: {
    panel: "bg-teal-soft",
    block: "bg-teal",
    blob1: "bg-teal",
    blob2: "bg-sky",
    tag: "bg-white text-ink",
    primaryBtn: "bg-cherry text-white hover:bg-cherry/90",
  },
  pink: {
    panel: "bg-pink-soft",
    block: "bg-pink",
    blob1: "bg-pink",
    blob2: "bg-sunshine",
    tag: "bg-white text-ink",
    primaryBtn: "bg-cherry text-white hover:bg-cherry/90",
  },
  lavender: {
    panel: "bg-lavender-soft",
    block: "bg-lavender",
    blob1: "bg-lavender",
    blob2: "bg-sky",
    tag: "bg-white text-ink",
    primaryBtn: "bg-cherry text-white hover:bg-cherry/90",
  },
  honey: {
    panel: "bg-honey-soft",
    block: "bg-honey",
    blob1: "bg-honey",
    blob2: "bg-grass",
    tag: "bg-white text-ink",
    primaryBtn: "bg-cherry text-white hover:bg-cherry/90",
  },
};

const baseBtn =
  "inline-flex items-center justify-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-bold transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 focus:outline-none focus-visible:ring-4 focus-visible:ring-sky/60";

// The same gingham as the hero cloth and the footer mat, run as a narrow band
// down the edge of each project card.
const ginghamBand = {
  backgroundImage:
    "repeating-linear-gradient(90deg, rgba(216,92,92,0.30) 0 14px, rgba(216,92,92,0) 14px 28px), repeating-linear-gradient(0deg, rgba(216,92,92,0.30) 0 14px, rgba(216,92,92,0) 14px 28px)",
};

export default function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const a = accents[project.accent];

  return (
    <article
      className={`relative overflow-hidden rounded-card border border-sand shadow-lift ${a.panel}`}
    >
      {/* ── Playful background shapes (decorative only) ── */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {/* big soft blob, alternates side per card for variety */}
        <div
          className={`absolute -top-16 h-56 w-56 rounded-full opacity-30 blur-md ${a.blob1} ${
            index % 2 === 0 ? "-right-10" : "-left-10"
          }`}
        />
        {/* small accent circle */}
        <div
          className={`absolute bottom-6 left-8 h-16 w-16 rounded-full opacity-40 ${a.blob2}`}
        />

        {/* A gingham band down one edge, so each project reads as something
            laid out on the picnic cloth. It alternates sides with the blob so
            the two decorations never stack on the same corner. */}
        <div
          className={`absolute inset-y-0 w-8 opacity-45 md:w-12 ${
            index % 2 === 0 ? "left-0" : "right-0"
          }`}
          style={ginghamBand}
        />

        {/* the strip of tape holding the card down */}
        <span
          className={`absolute -top-3 h-7 w-24 rotate-[-4deg] rounded-sm bg-cream/85 shadow-soft ${
            index % 2 === 0 ? "right-12" : "left-12"
          }`}
        />
      </div>

      <div className="relative grid gap-8 p-7 md:grid-cols-2 md:items-center md:gap-10 md:p-10">
        {/* ── Left: text content ── */}
        <div className="order-2 md:order-1">
          {/* Category chip + duration beside it */}
          <div className="flex flex-wrap items-center gap-2">
            <span className={`tag border-none font-bold ${a.tag}`}>
              {project.category}
            </span>
            <span className="font-hand text-xl text-ink/60">
              {project.duration}
            </span>
          </div>

          <h3 className="mt-4 text-2xl font-extrabold leading-tight text-ink md:text-3xl">
            {project.title}
          </h3>
          <p className="mt-3 text-base text-ink/75 md:text-lg">
            {project.description}
          </p>

          {/* Row 1: Role chip on its own line (person icon) */}
          <div className="mt-5 flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-sand bg-white/70 px-3 py-1 text-xs font-semibold text-ink/70">
              <User className="h-3.5 w-3.5" aria-hidden />
              {project.role}
            </span>
          </div>

          {/* Row 2: Tool chips wrap underneath (tool icon each) */}
          {project.tools.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-2">
              {project.tools.map((tool) => (
                <span
                  key={tool}
                  className="inline-flex items-center gap-1.5 rounded-full border border-sand bg-white/70 px-3 py-1 text-xs font-semibold text-ink/70"
                >
                  <Wrench className="h-3.5 w-3.5" aria-hidden />
                  {tool}
                </span>
              ))}
            </div>
          )}

          {/* Single button → the project's detail page */}
          <div className="mt-6">
            <Link
              href={`/work/${project.slug}`}
              className={`${baseBtn} ${a.primaryBtn} shadow-soft`}
            >
              {project.cta}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>

        {/* ── Right: project image / mockup ── */}
        <div className="order-1 md:order-2">
          <ProjectImage
            src={project.image}
            alt={project.imageAlt}
            blockClass={a.block}
          />
        </div>
      </div>
    </article>
  );
}
