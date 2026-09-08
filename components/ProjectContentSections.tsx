import ProcessMethodBlock from "@/components/ProcessMethodBlock";
import ResultsSection from "@/components/ResultsSection";
import type { Project, ProcessSection, ResearchBlock } from "@/components/projects";

// ════════════════════════════════════════════════════════════════════
//  The "My Process" case-study sections (User Research · Design · Results ·
//  What I Learned). Every section uses the SAME aesthetic: a line separator,
//  a centered section title, then one or more method blocks rendered in the
//  shared FullStory style (see ProcessMethodBlock.tsx).
//
//  A section shows its `blocks` array when present (e.g. Research's many
//  methods); otherwise it renders a single block built from the section's
//  own subheading/description/insights fields.
//
//  To edit the COPY, open components/projects.ts → each project's
//  `processSections`. (Projects without that array fall back to the simple
//  research/design/results/reflection strings, shown in the same style.)
// ════════════════════════════════════════════════════════════════════

// Build sections from the rich `processSections` if present, otherwise from
// the legacy single-string fields so every project still renders.
function getSections(project: Project): ProcessSection[] {
  if (project.processSections && project.processSections.length > 0) {
    return project.processSections;
  }
  // No orange kicker on the fallback path: the section title already names the
  // section, and repeating it under itself is not how the rich sections read.
  return [
    { id: "research", label: "User Research", subheading: "", description: project.research, insights: [], image: "", imageAlt: "", caption: "" },
    { id: "design", label: "Design", subheading: "", description: project.design, insights: [], image: "", imageAlt: "", caption: "" },
    { id: "results", label: "Results", subheading: "", description: project.results, insights: [], image: "", imageAlt: "", caption: "" },
  ];
}

// A section is either its `blocks` array or a single block from its own fields.
function getBlocks(section: ProcessSection): ResearchBlock[] {
  if (section.blocks && section.blocks.length > 0) return section.blocks;
  return [
    {
      subheading: section.subheading,
      description: section.description,
      bullets: section.insights,
      image: section.image,
      imageAlt: section.imageAlt,
      caption: section.caption,
    },
  ];
}

export default function ProjectContentSections({ project }: { project: Project }) {
  const sections = getSections(project);

  return (
    <div className="mt-16 md:mt-24">
      {sections.map((section) => {
        // The Results section has a custom achievement-board layout when the
        // project provides `resultsSection`.
        const useResultsBoard =
          section.id === "results" && project.resultsSection;

        return (
          <section
            key={section.id}
            id={section.id}
            className="scroll-mt-28 border-t border-sand py-12 md:py-16"
          >
            {/* centered section title (same treatment for every section) */}
            <h2 className="text-center text-3xl font-extrabold text-ink md:text-4xl">
              {section.label}
            </h2>

            {/* optional lead-in paragraph(s) under the section title */}
            {section.intro &&
              (Array.isArray(section.intro) ? section.intro : [section.intro]).map(
                (paragraph, i) => (
                  /* Justified rather than centered: a centered paragraph is
                     ragged on both edges, which reads as untidy at this length.
                     The block still sits centered on the page via mx-auto. */
                  <p
                    key={i}
                    className="mx-auto mt-5 max-w-3xl text-justify text-base leading-relaxed text-ink/75 md:text-lg"
                  >
                    {paragraph}
                  </p>
                ),
              )}

            {useResultsBoard ? (
              <div className="mt-10 md:mt-14">
                <ResultsSection data={project.resultsSection!} />
              </div>
            ) : (
              /* method block(s) in the shared FullStory style */
              <div className="mt-10 space-y-16 md:mt-14 md:space-y-20">
                {getBlocks(section).map((block, i) => (
                  <div key={`${section.id}-${i}`} id={`${section.id}-${i}`} className="scroll-mt-28">
                    <ProcessMethodBlock block={block} />
                  </div>
                ))}
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}
