/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import type { ReactNode } from "react";
import GardenHeader from "@/components/GardenHeader";
import GardenMethod, { columnsFor } from "@/components/GardenMethod";
import GardenResults from "@/components/GardenResults";
import OtherProjects from "@/components/OtherProjects";
import ProjectVideoSection from "@/components/ProjectVideoSection";
import ProjectWindow from "@/components/ProjectWindow";
import { pairedMethods } from "@/components/garden";
import {
  defaultProcessSteps,
  projects,
  type ProcessSection,
  type Project,
  type ResearchBlock,
} from "@/components/projects";

// ── The project page, one template for every project ──
// The layout is garden-handoff/pathpal.html. All of the words come from
// components/projects.ts; only the garden wording ("The Path I Took", "Next:")
// is written here.

const STONE_SHAPES = 5;
const FLOWERS = 3;

function toList(value: string | string[] | undefined): string[] {
  if (!value) {
    return [];
  }
  if (Array.isArray(value)) {
    return value;
  }
  return [value];
}

// Projects without `processSections` fall back to their one-paragraph summaries.
function getSections(project: Project): ProcessSection[] {
  if (project.processSections && project.processSections.length > 0) {
    return project.processSections;
  }
  const empty = {
    subheading: "",
    insights: [],
    image: "",
    imageAlt: "",
    caption: "",
  };
  return [
    { ...empty, id: "research", label: "User Research", description: project.research },
    { ...empty, id: "design", label: "Design", description: project.design },
    { ...empty, id: "results", label: "Results", description: project.results },
  ];
}

function getBlocks(section: ProcessSection): ResearchBlock[] {
  if (section.blocks && section.blocks.length > 0) {
    return section.blocks;
  }
  const { subheading, description, insights, image, imageAlt, caption } = section;
  return [{ subheading, description, bullets: insights, image, imageAlt, caption }];
}

// The flower that carries the number of the stone leading here.
function FlowerNumber({ step }: { step: number }) {
  // The first flowered stone is number 2, and it starts the run of colours.
  const flower = ((step + FLOWERS - 2) % FLOWERS) + 1;
  return (
    <div className="mk">
      <img
        src={`/images/garden/flower-number-${flower}.webp`}
        alt=""
        width={474}
        height={318}
        loading="lazy"
      />
      <span>{step}</span>
    </div>
  );
}

function Methods({
  project,
  section,
  stepFor,
}: {
  project: Project;
  section: ProcessSection;
  stepFor: (target: string) => number;
}) {
  const blocks = getBlocks(section);
  const pairs = pairedMethods[project.slug] ?? [];
  const rows: ReactNode[] = [];

  for (let index = 0; index < blocks.length; index += 1) {
    const id = `${section.id}-${index}`;
    const next = blocks[index + 1];
    if (pairs.includes(id) && next) {
      rows.push(
        <div className="pair" key={id}>
          <GardenMethod block={blocks[index]} id={id} half />
          <GardenMethod block={next} id={`${section.id}-${index + 1}`} half />
        </div>,
      );
      index += 1;
      continue;
    }
    const step = stepFor(id);
    if (step > 0) {
      rows.push(
        <div className="sec" key={id}>
          <GardenMethod
            block={blocks[index]}
            id={id}
            stepMark={<FlowerNumber step={step} />}
          />
        </div>,
      );
      continue;
    }
    rows.push(<GardenMethod key={id} block={blocks[index]} id={id} />);
  }
  return <>{rows}</>;
}

function Section({
  project,
  section,
  stepFor,
}: {
  project: Project;
  section: ProcessSection;
  stepFor: (target: string) => number;
}) {
  const step = stepFor(section.id);
  let body: ReactNode = (
    <Methods project={project} section={section} stepFor={stepFor} />
  );
  if (section.id === "results" && project.resultsSection) {
    body = <GardenResults data={project.resultsSection} />;
  }
  return (
    <section className="sec" id={section.id}>
      <div className="hh">
        {step > 0 && <FlowerNumber step={step} />}
        <h2>{section.label}</h2>
      </div>
      {toList(section.intro).map((paragraph) => (
        <p className="in" key={paragraph}>
          {paragraph}
        </p>
      ))}
      {body}
    </section>
  );
}

// "What I Learned", on the rose band.
function Reflection({ section }: { section: ProcessSection }) {
  const [lessons, ...rest] = getBlocks(section);
  return (
    <section className="rose" id={section.id}>
      <div className="w">
        <p className="nm">{section.label}</p>
        <h2>{lessons.subheading}</h2>
        {toList(section.intro).map((paragraph) => (
          <p className="in" key={paragraph}>
            {paragraph}
          </p>
        ))}
        {lessons.description && <p className="in">{lessons.description}</p>}
        {lessons.points && (
          <div className={columnsFor(lessons.points.length)}>
            {lessons.points.map((point, index) => (
              <div key={point.title}>
                <img
                  className="bm"
                  src={`/images/garden/flower-cluster-${(index % FLOWERS) + 1}.webp`}
                  alt=""
                  width={316}
                  height={212}
                  loading="lazy"
                />
                <h3>{point.title}</h3>
                <p>{point.text}</p>
              </div>
            ))}
          </div>
        )}
        {rest.map((block, index) => (
          <GardenMethod
            key={block.subheading}
            block={block}
            id={`${section.id}-${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}

export function otherProjects(currentSlug: string) {
  return projects
    .filter((project) => project.slug !== currentSlug)
    .map(({ slug, title, category, imageAlt }) => ({
      slug,
      title,
      category,
      imageAlt,
    }));
}

export default function GardenCaseStudy({ project }: { project: Project }) {
  const role = project.detailRole ?? project.role;
  const duration = project.detailDuration ?? project.duration;
  const tools = project.detailTools ?? project.tools;
  const field = project.detailCategory ?? project.category;
  const steps = project.processSteps ?? defaultProcessSteps;
  const sections = getSections(project);
  const caseSections = sections.filter((section) => section.id !== "reflection");
  const reflection = sections.find((section) => section.id === "reflection");
  const nextProject =
    projects[(projects.indexOf(project) + 1) % projects.length];

  // Asterisks mark emphasis in the copy; the garden headline is one colour.
  const headline = (project.heroHeadline ?? project.title).replaceAll("*", "");
  const stepFor = (target: string) =>
    steps.findIndex((step) => step.target === target) + 1;

  let toolLabel = "Tools";
  if (tools.length === 1) {
    toolLabel = "Tool";
  }
  let stonesClass = "stones";
  if (steps.length > STONE_SHAPES) {
    stonesClass = "stones six";
  }

  return (
    <>
      <section className="hero lt">
        <img
          className="fill"
          src="/images/garden/wall-ivy-dark.webp"
          alt=""
          width={1440}
          height={2400}
        />
        <div className="sh" aria-hidden="true" />
        <GardenHeader current="work" />
        <div className="in">
          <div>
            <p className="nm">{project.title}</p>
            <h1>{headline}</h1>
          </div>
          <ProjectWindow
            slug={project.slug}
            alt={project.imageAlt}
            frame={5}
            lazy={false}
          />
        </div>
        <div className="strip">
          <div className="facts">
            <div>
              <b>Role</b>
              {role}
            </div>
            <div>
              <b>When</b>
              {duration}
            </div>
            {project.detailPlatform && (
              <div>
                <b>Where It Lives</b>
                {project.detailPlatform}
              </div>
            )}
            <div>
              <b>{toolLabel}</b>
              {tools.join(", ")}
            </div>
            <div>
              <b>Field</b>
              {field}
            </div>
            <a
              className="btn go"
              href={project.figmaUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              View Figma File
            </a>
          </div>
        </div>
      </section>

      <main>
        <div className="w">
          <p className="lead">{project.overview}</p>
          <div className="two" id="context">
            <div>
              <h2>Problem</h2>
              <p>{project.heroProblem ?? project.challenge}</p>
            </div>
            <div>
              <h2>Solution</h2>
              <p>{project.heroSolution ?? project.solution}</p>
            </div>
          </div>
        </div>

        <section className="moss">
          <img
            className="fill"
            src="/images/garden/wall-moss.webp"
            alt=""
            loading="lazy"
          />
          <div className="shade" aria-hidden="true" />
          <div className="w">
            <h2>The Path I Took</h2>
            <ol className={stonesClass}>
              {steps.map((step, index) => (
                <li key={step.title}>
                  <a href={`#${step.target}`}>
                    <img
                      src={`/images/garden/stone-number-${(index % STONE_SHAPES) + 1}.webp`}
                      alt=""
                      width={400}
                      height={320}
                      loading="lazy"
                    />
                    <span>
                      <b>{step.title}</b>
                    </span>
                  </a>
                  <p>{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <div className="w">
          {caseSections.map((section) => (
            <Section
              key={section.id}
              project={project}
              section={section}
              stepFor={stepFor}
            />
          ))}
          {project.video && (
            <div className="film kit">
              <ProjectVideoSection
                src={project.video}
                hasAudio={project.videoHasAudio}
              />
            </div>
          )}
        </div>

        {reflection && <Reflection section={reflection} />}

        <div className="w next">
          <div>
            <h2>Next: {nextProject.title}</h2>
            <div className="bts">
              <Link className="btn" href={`/work/${nextProject.slug}`}>
                See the Project
              </Link>
              <Link className="btn q" href="/work">
                All Projects
              </Link>
            </div>
          </div>
          <ProjectWindow
            slug={nextProject.slug}
            alt={nextProject.imageAlt}
            frame={2}
          />
        </div>
        <OtherProjects projects={otherProjects(project.slug)} />
      </main>
    </>
  );
}
