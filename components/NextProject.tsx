"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import ProjectWindow from "@/components/ProjectWindow";
import type { Project } from "@/components/projects";

// ── The end of a project page: one project at a time, changed by the arrows ──
export type OtherProject = Pick<Project, "slug" | "title" | "imageAlt">;

export default function NextProject({ projects }: { projects: OtherProject[] }) {
  const [current, setCurrent] = useState(0);
  const count = projects.length;
  const previous = (current + count - 1) % count;
  const next = (current + 1) % count;

  const shownClass = (index: number) => {
    if (index === current) {
      return "on";
    }
    return undefined;
  };

  return (
    <div className="w next">
      <div>
        {/* Every title keeps its place, so a longer name never moves the arrows
            out from under the pointer. Only the current one is visible. */}
        <div className="nt" aria-live="polite">
          {projects.map((project, index) => (
            <h2 key={project.slug} className={shownClass(index)}>
              Next: {project.title}
            </h2>
          ))}
        </div>
        <div className="bts">
          <Link className="btn" href={`/work/${projects[current].slug}`}>
            See the Project
          </Link>
          <Link className="btn q" href="/work">
            All Projects
          </Link>
          <div className="ar">
            <button
              type="button"
              aria-label="Previous Project"
              onClick={() => setCurrent(previous)}
            >
              <ChevronLeft size={20} aria-hidden />
            </button>
            <button
              type="button"
              aria-label="Next Project"
              onClick={() => setCurrent(next)}
            >
              <ChevronRight size={20} aria-hidden />
            </button>
          </div>
        </div>
      </div>
      <div className="nw">
        {projects.map((project, index) => {
          // The pictures on either side are ready before an arrow is pressed;
          // the rest are not worth downloading yet.
          if (index !== current && index !== previous && index !== next) {
            return null;
          }
          return (
            <div
              key={project.slug}
              className={shownClass(index)}
              aria-hidden={index !== current}
            >
              <ProjectWindow
                slug={project.slug}
                alt={project.imageAlt}
                frame={2}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
