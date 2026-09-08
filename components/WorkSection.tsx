import { ArrowRight } from "lucide-react";
import Link from "next/link";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/components/projects";

// To edit, add, reorder, or recolor projects, open components/projects.ts.
// This file only lays out the stacked cards and the section around them.

// The green blanket the projects are spread out on. Two crossing sets of
// stripes make the check, and a third at an angle gives the squares the weave
// a flat colour would not have.
const blanket = {
  backgroundColor: "#F4FAF1",
  backgroundImage:
    "repeating-linear-gradient(135deg, rgba(255,255,255,0.5) 0 3px, rgba(255,255,255,0) 3px 9px), repeating-linear-gradient(90deg, rgba(108,187,99,0.62) 0 34px, rgba(108,187,99,0) 34px 68px), repeating-linear-gradient(0deg, rgba(108,187,99,0.62) 0 34px, rgba(108,187,99,0) 34px 68px)",
};
export default function WorkSection() {
  return (
    <section id="work" className="relative bg-cream-deep">
      <div className="mx-auto max-w-5xl px-5 py-20 md:py-28">
        {/* ── Section heading ── */}
        <div className="text-center">
          <p className="font-hand text-2xl text-chai md:text-3xl">
            spread out on the blanket
          </p>
          <h2 className="mt-1 text-3xl font-extrabold text-ink md:text-4xl">
            My Work
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-ink/70">
            A selection of projects across UX, product design, graphic design,
            branding, and communications.
          </p>
          {/* three crumbs, the way the reference marks the break */}
          <div
            aria-hidden
            className="mt-5 flex items-center justify-center gap-2"
          >
            <span className="h-2 w-2 rounded-full bg-cherry" />
            <span className="h-2 w-2 rounded-full bg-grass" />
            <span className="h-2 w-2 rounded-full bg-chai" />
          </div>
        </div>

        {/* ── Stacked project cards ──
            Each card is `position: sticky` on md+ screens, so it pins near the
            top while the next card scrolls up over it (classic stacked-card
            effect). The `top` offset grows a little per card so you can always
            see a sliver of the cards beneath. On mobile, cards just stack
            normally (no sticky) so nothing feels cramped. */}
        {/* The blanket the cards are laid out on. It wraps the stack rather
            than the whole section, so the heading stays on the page and the
            projects read as things set down on the cloth. */}
        <div
          className="mt-12 rounded-[2rem] p-4 shadow-lift md:mt-16 md:p-6"
          style={blanket}
        >
          <div className="space-y-8 md:space-y-12">
            {projects.map((project, index) => (
              <div
                key={project.slug}
                className="md:sticky"
                style={{
                  // 96px clears the sticky navbar; +18px per card = the peek.
                  top: `${96 + index * 18}px`,
                }}
              >
                <ProjectCard project={project} index={index} />
              </div>
            ))}
          </div>
        </div>

        {/* ── "Learn About Me" button, right above the footer ──
            Goes to the About page. */}
        <div className="mt-16 flex justify-center md:mt-20">
          <Link
            href="/about"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-cherry px-7 py-3.5 text-base font-bold text-white shadow-soft transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 focus:outline-none focus-visible:ring-4 focus-visible:ring-sky/60"
          >
            Learn About Me
            <ArrowRight className="h-5 w-5" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
