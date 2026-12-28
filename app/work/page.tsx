import type { Metadata } from "next";
import GardenFooter from "@/components/GardenFooter";
import WorkWall from "@/components/WorkWall";
import { projects } from "@/components/projects";

// ── My Work ──
// One garden door per project, in the order of components/projects.ts.

export const metadata: Metadata = {
  title: "My Work · Audrey Kowara",
};

export default function WorkPage() {
  const doors = projects.map(
    ({ slug, title, description, role, category, duration, imageAlt }) => ({
      slug,
      title,
      description,
      role,
      category,
      duration,
      imageAlt,
    }),
  );

  return (
    <div className="g">
      <WorkWall projects={doors} />
      <GardenFooter />
    </div>
  );
}
