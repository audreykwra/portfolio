"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import ProjectWindow from "@/components/ProjectWindow";
import type { Project } from "@/components/projects";

// ── "View More Work": every other project, on a row that scrolls sideways ──
export type OtherProject = Pick<
  Project,
  "slug" | "title" | "category" | "imageAlt"
>;

const CARD_STEP = 324;

export default function OtherProjects({ projects }: { projects: OtherProject[] }) {
  const rowRef = useRef<HTMLUListElement>(null);

  const scrollByCards = (direction: number) => {
    let behavior: ScrollBehavior = "smooth";
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      behavior = "auto";
    }
    rowRef.current?.scrollBy({ left: direction * CARD_STEP, behavior });
  };

  return (
    <section className="others">
      <div className="w">
        <div className="ot">
          <h2>View More Work</h2>
          <div className="ar">
            <button
              type="button"
              aria-label="Previous projects"
              onClick={() => scrollByCards(-1)}
            >
              <ChevronLeft size={20} aria-hidden />
            </button>
            <button
              type="button"
              aria-label="Next projects"
              onClick={() => scrollByCards(1)}
            >
              <ChevronRight size={20} aria-hidden />
            </button>
          </div>
        </div>
        <ul ref={rowRef}>
          {projects.map((project) => (
            <li key={project.slug}>
              <Link href={`/work/${project.slug}`}>
                <ProjectWindow
                  slug={project.slug}
                  alt={project.imageAlt}
                  frame={2}
                />
                <h3>{project.title}</h3>
                <p>{project.category}</p>
                <p className="go">View Project</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
