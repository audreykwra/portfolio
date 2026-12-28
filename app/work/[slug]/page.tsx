import type { Metadata } from "next";
import { notFound } from "next/navigation";
import GardenCaseStudy, { otherProjects } from "@/components/GardenCaseStudy";
import GardenFooter from "@/components/GardenFooter";
import ProjectPasswordGate from "@/components/ProjectPasswordGate";
import { getProject, projects, type Project } from "@/components/projects";

// ── Project detail pages ──
// One template (components/GardenCaseStudy.tsx) for every project, fed by the
// data in components/projects.ts.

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
    <ProjectPasswordGate
      password={project.password}
      title={project.title}
      others={otherProjects(project.slug)}
    >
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
  if (!project) {
    notFound();
  }

  return (
    <div className="g project">
      <ProjectGate project={project}>
        <GardenCaseStudy project={project} />
      </ProjectGate>
      <GardenFooter />
    </div>
  );
}
