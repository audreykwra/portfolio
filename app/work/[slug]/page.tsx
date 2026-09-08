import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import ContactFooter from "@/components/ContactFooter";
import ProjectDetailBento from "@/components/ProjectDetailBento";
import ProjectHeroEditorial from "@/components/ProjectHeroEditorial";
import ProjectPageDecor from "@/components/ProjectPageDecor";
import ProjectPasswordGate from "@/components/ProjectPasswordGate";
import ProjectVideoSection from "@/components/ProjectVideoSection";
import ProcessBreakdown from "@/components/ProcessBreakdown";
import ProjectContentSections from "@/components/ProjectContentSections";
import MoreWorkCarousel from "@/components/MoreWorkCarousel";
import {
  defaultProcessSteps,
  getProject,
  projects,
  type Project,
} from "@/components/projects";

// ── Project detail pages (case-study intro) ──
// The top section is the bento intro (components/ProjectDetailBento.tsx), or
// the editorial hero (components/ProjectHeroEditorial.tsx) for a project that
// asks for it, both fed by the data in components/projects.ts. The full
// case-study sections follow underneath.

// Pre-build a page for every project slug.
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const project = getProject(params.slug);
  return { title: project ? `${project.title} — Audrey Kowara` : "Project" };
}

// Only projects that set a password get the gate; everything else renders
// straight through.
function ProjectGate({
  project,
  children,
}: {
  project: Project;
  children: React.ReactNode;
}) {
  if (!project.password) {
    return <>{children}</>;
  }
  return (
    <ProjectPasswordGate password={project.password} title={project.title} currentSlug={project.slug}>
      {children}
    </ProjectPasswordGate>
  );
}

export default function ProjectDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const project = getProject(params.slug);
  if (!project) notFound();

  return (
    <>
      <Navbar />
      {/* overflow-x-clip, not hidden: clip lets the process section run to both
          page edges without creating a scroll container, which would break the
          sticky positioning the stacked cards rely on. */}
      <main className="relative min-h-screen overflow-x-clip bg-cream">
        {/* Sky over the intro, meadow under the close (ProjectPageDecor.tsx) */}
        <ProjectPageDecor />

        <ProjectGate project={project}>
          <div className="relative mx-auto max-w-5xl px-5 pb-44 pt-6 md:pb-56 md:pt-8">
            {/* Back to all work */}
            <Link
              href="/#work"
              className="inline-flex items-center gap-1.5 rounded-full border border-sand bg-white px-4 py-2 text-sm font-bold text-ink/80 shadow-soft transition-colors hover:bg-cream-deep"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden />
              Back to My Work
            </Link>

            {/* Case-study intro. Most projects get the bento grid; one that sets
              `heroLayout: "editorial"` gets the headline-led layout instead. */}
            <div id="context" className="mt-6 scroll-mt-28 md:mt-8">
              {project.heroLayout === "editorial" && (
                <ProjectHeroEditorial project={project} />
              )}
              {project.heroLayout !== "editorial" && (
                <ProjectDetailBento project={project} />
              )}
            </div>

            {/* "Let's break my process down:" numbered cards */}
            <ProcessBreakdown
              steps={project.processSteps ?? defaultProcessSteps}
            />

            {/* Research · Design · Results */}
            <ProjectContentSections project={project} />

            {/* Closing product video */}
            <ProjectVideoSection
              src={project.video}
              hasAudio={project.videoHasAudio}
            />

            {/* View More Work — carousel of other projects */}
            <MoreWorkCarousel currentSlug={project.slug} />
          </div>
        </ProjectGate>
      </main>
      <ContactFooter />
    </>
  );
}
