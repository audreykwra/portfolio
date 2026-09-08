import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Fragment } from "react";
import ProcessImage from "@/components/ProcessImage";
import type { Project } from "@/components/projects";

// ════════════════════════════════════════════════════════════════════
//  ProjectHeroEditorial — the alternative case-study intro, opted into
//  with `heroLayout: "editorial"` in components/projects.ts. Projects
//  without it keep the bento intro (ProjectDetailBento.tsx).
//
//  Stacked, full-width layout:
//    • eyebrow — project name and category tag
//    • a display headline running the full column width
//    • a single credits line (role · tools · duration · platform) with
//      the Figma button sitting at its end
//    • two columns — the overview paragraph above the Problem and
//      Solution cards on the left, the cover image on the right
//
//  It reads the same fields the bento does — overview, challenge,
//  solution, role, tools, duration, figmaUrl, heroImage — plus the
//  editorial-only `heroHeadline`, `detailPlatform`, `heroProblem`, and
//  `heroSolution`.
//
//  To edit the COPY, open components/projects.ts — not this file.
// ════════════════════════════════════════════════════════════════════

// Splits a headline on its *asterisks* so the wrapped words can carry the
// accent color. Even pieces are plain ink, odd pieces are highlighted — the
// same trick a markdown emphasis parser uses, kept to one character so the
// copy stays readable in the data file.
function headlineParts(headline: string) {
  return headline.split("*").map((text, i) => {
    let className = "";
    if (i % 2 === 1) {
      className = "text-chai";
    }
    return { text, className };
  });
}

// One of the two flat cards under the overview: a tinted panel with a small
// caps label and a short paragraph. Deliberately terse — the pair sits beside
// the cover, and the full argument is what the case-study sections are for.
function PointCard({
  label,
  cardClass,
  body,
}: {
  label: string;
  cardClass: string;
  body: string;
}) {
  return (
    <div className={`rounded-2xl p-5 ${cardClass}`}>
      <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-ink/60">
        {label}
      </p>
      <p className="mt-2.5 text-sm leading-relaxed text-ink/80">{body}</p>
    </div>
  );
}

export default function ProjectHeroEditorial({ project }: { project: Project }) {
  // Detail pages prefer the optional detail-only metadata overrides; the
  // homepage cards keep using the base fields, so the homepage never changes.
  const category = project.detailCategory ?? project.category;
  const role = project.detailRole ?? project.role;
  const duration = project.detailDuration ?? project.duration;
  const tools = project.detailTools ?? project.tools;

  // Without an editorial headline there is nothing to set in display type, so
  // the project's own name carries the h1 instead.
  let headline = project.title;
  if (project.heroHeadline) {
    headline = project.heroHeadline;
  }

  // The cards are small, so a project can supply a trimmed version of its
  // challenge and solution. Without one it falls back to the full text.
  let problem = project.challenge;
  if (project.heroProblem) {
    problem = project.heroProblem;
  }
  let solution = project.solution;
  if (project.heroSolution) {
    solution = project.heroSolution;
  }

  // The credits line is one run of text, so the pieces are collected first and
  // the dot separators are dropped between them — that way a project missing a
  // platform never leaves a dangling dot.
  const credits: string[] = [...tools, duration];
  if (project.detailPlatform) {
    credits.push(project.detailPlatform);
  }

  return (
    <div>
      {/* ── Eyebrow ── */}
      <div className="flex flex-wrap items-center gap-3">
        <span className="text-sm font-extrabold uppercase tracking-wider text-chai">
          {project.title}
        </span>
        <span className="tag border-none bg-white font-bold shadow-soft">
          {category}
        </span>
      </div>

      {/* ── Display headline ── */}
      <h1 className="mt-5 text-4xl font-extrabold leading-[1.12] tracking-tight text-ink md:text-5xl lg:text-[3.4rem]">
        {headlineParts(headline).map((part, i) => (
          <span key={i} className={part.className}>
            {part.text}
          </span>
        ))}
      </h1>

      {/* ── Overview and the Problem / Solution pair, beside the cover ── */}
      <div className="mt-8 grid gap-6 lg:grid-cols-2 lg:gap-8">
        <div className="flex flex-col gap-5">
          <p className="text-lg leading-relaxed text-ink/75">
            {project.overview}
          </p>

          <div className="grid gap-4 sm:grid-cols-2">
            <PointCard
              label="Problem"
              cardClass="bg-cherry-soft"
              body={problem}
            />
            <PointCard label="Solution" cardClass="bg-sky-soft" body={solution} />
          </div>
        </div>

        <div className="flex flex-col gap-5">
          {project.heroImage && (
            // Every cover shares one 16:9 frame so the hero reads the same from
            // project to project, whatever shape the artwork happens to be.
            <ProcessImage
              src={project.heroImage}
              alt={project.heroImageAlt ?? project.imageAlt}
              aspect="16 / 9"
              fit="cover"
            />
          )}

          {/* ── Credits line + Figma button ──
              Tucked under the cover rather than beside the headline, so the
              intro ends level with the two cards. */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-5">
            {/* Role sits on its own line so the tools, timeline, and platform
                stay together on a single run beneath it. */}
            <div className="text-sm text-ink/70">
              <p className="font-bold text-ink">{role}</p>

              <p className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1">
                {credits.map((item, i) => (
                  <Fragment key={item}>
                    {i > 0 && (
                      <span className="text-ink/30" aria-hidden>
                        ·
                      </span>
                    )}
                    <span className="whitespace-nowrap">{item}</span>
                  </Fragment>
                ))}
              </p>
            </div>

            <Link
              href={project.figmaUrl || "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-bold text-white shadow-soft transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 focus:outline-none focus-visible:ring-4 focus-visible:ring-sky/60"
            >
              View Figma File
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
