import {
  ArrowRight,
  CalendarDays,
  Lightbulb,
  Palette,
  Puzzle,
  User,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import ProcessImage from "@/components/ProcessImage";
import type { Project } from "@/components/projects";

// ════════════════════════════════════════════════════════════════════
//  ProjectDetailBento — the case-study intro at the top of every
//  /work/<slug> page. Renders:
//    • centered project title
//    • category + duration chips
//    • a playful bento grid: Project Overview, Challenge, Solution,
//      Role, Tools, Duration (Solution holds the "View Figma File" button)
//
//  To edit the COPY (overview / challenge / solution / role / tools /
//  duration / figma link), open components/projects.ts — not this file.
//  Edit this file only to tweak how the bento LOOKS.
// ════════════════════════════════════════════════════════════════════

// Small reusable bento card shell. `className` sets the pastel background
// and how many grid columns it spans on large screens.
function BentoCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-card border border-sand p-6 shadow-soft md:p-7 ${className}`}
    >
      {children}
    </div>
  );
}

// Tiny label that sits above each card's content. `icon` is optional — cards
// without one (e.g. Project Overview) just show the label text.
function CardLabel({
  icon: Icon,
  children,
}: {
  icon?: LucideIcon;
  children: React.ReactNode;
}) {
  return (
    <p className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-wide text-ink/55">
      {Icon && <Icon className="h-4 w-4" aria-hidden />}
      {children}
    </p>
  );
}

export default function ProjectDetailBento({ project }: { project: Project }) {
  // Detail pages prefer the optional detail-only metadata overrides; the
  // homepage cards keep using the base fields, so the homepage never changes.
  const category = project.detailCategory ?? project.category;
  const role = project.detailRole ?? project.role;
  const duration = project.detailDuration ?? project.duration;
  const tools = project.detailTools ?? project.tools;

  return (
    <div>
      {/* ── Centered category chip + title ── */}
      <div className="mx-auto max-w-3xl text-center">
        <span className="tag border-none bg-white font-bold shadow-soft">
          {category}
        </span>
        <h1 className="mt-5 text-4xl font-extrabold leading-tight text-ink md:text-6xl">
          {project.title}
        </h1>
      </div>

      {/* ── Hero cover image (only for projects that define one) ──
          Sits between the title and the bento, at the image's natural ratio
          and the same rounded/bordered treatment as every other case-study
          image. Reuses ProcessImage, so a missing file shows the standard
          placeholder instead of a broken image. */}
      {project.heroImage && (
        <div className="mt-10 md:mt-12">
          <ProcessImage
            src={project.heroImage}
            alt={project.heroImageAlt ?? project.imageAlt}
          />
        </div>
      )}

      {/* ── Bento grid ──
          Mobile: single column. sm: two columns. lg: three columns with
          varied widths for that bento feel. Edit the `lg:col-span-*` values
          below to rebalance the layout. */}
      <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 md:mt-14 md:gap-5">
        {/* Project Overview — wide hero card */}
        <BentoCard className="bg-white sm:col-span-2 lg:col-span-2">
          <CardLabel>Project Overview</CardLabel>
          <p className="mt-3 text-lg leading-relaxed text-ink/80 md:text-xl">
            {project.overview}
          </p>
          {/* soft playful blob */}
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-10 -right-8 h-32 w-32 rounded-full bg-sky-soft opacity-60 blur-md"
          />
        </BentoCard>

        {/* Role · Tools · Duration — combined details card */}
        <BentoCard className="bg-grass-soft">
          <div className="space-y-5">
            <div>
              <CardLabel icon={User}>Role</CardLabel>
              <p className="mt-2 text-lg font-bold text-ink">{role}</p>
            </div>
            <div className="border-t border-ink/10 pt-4">
              <CardLabel icon={Wrench}>Tools</CardLabel>
              <div className="mt-2 flex flex-wrap gap-2">
                {tools.map((tool) => (
                  <span
                    key={tool}
                    className="inline-flex items-center rounded-full border border-sand bg-white/80 px-3 py-1 text-sm font-semibold text-ink/75"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
            <div className="border-t border-ink/10 pt-4">
              <CardLabel icon={CalendarDays}>Duration</CardLabel>
              <p className="mt-2 text-lg font-bold text-ink">{duration}</p>
            </div>
          </div>
        </BentoCard>

        {/* Challenge — medium card */}
        <BentoCard className="bg-cherry-soft">
          <CardLabel icon={Puzzle}>Challenge</CardLabel>
          <p className="mt-3 leading-relaxed text-ink/80">{project.challenge}</p>
        </BentoCard>

        {/* Solution — wide card with the Figma button */}
        <BentoCard className="bg-sky-soft sm:col-span-2 lg:col-span-2">
          <CardLabel icon={Lightbulb}>Solution</CardLabel>
          <p className="mt-3 leading-relaxed text-ink/80">{project.solution}</p>
          <Link
            href={project.figmaUrl || "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-bold text-white shadow-soft transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 focus:outline-none focus-visible:ring-4 focus-visible:ring-sky/60"
          >
            <Palette className="h-4 w-4" aria-hidden />
            View Figma File
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </BentoCard>
      </div>
    </div>
  );
}
