import Link from "next/link";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import ContactFooter from "@/components/ContactFooter";
import AboutHero from "@/components/AboutHero";
import JourneyCards from "@/components/JourneyCards";
import Scrapbook from "@/components/Scrapbook";
import { journeyItems } from "@/components/JourneySection";
import { scrapbook } from "@/components/about";

// ── About Me ──
// Hero → My Journey → Life Outside Work. The journey milestones come from
// components/JourneySection.tsx, where they already lived; everything else is
// in components/about.ts.

export const metadata: Metadata = {
  title: "About Me — Audrey Kowara",
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-cream">
        <AboutHero />

        {/* ── My Journey ── */}
        <section
          id="journey"
          className="overflow-hidden bg-cream-deep py-6 md:py-7"
          style={{
            backgroundColor: "#FDF8EC",
            backgroundImage: "repeating-linear-gradient(90deg, rgba(224,201,160,0.28) 0 13px, rgba(224,201,160,0) 13px 26px), repeating-linear-gradient(0deg, rgba(224,201,160,0.28) 0 13px, rgba(224,201,160,0) 13px 26px)",
          }}
        >
          <div className="mb-5 flex flex-col items-center gap-1 px-5 text-center md:px-10">
            <p className="font-hand text-2xl font-semibold text-chai">
              where I’ve packed the basket
            </p>
            <h2 className="text-2xl font-extrabold text-ink md:text-3xl">
              My Journey
            </h2>
          </div>
          <JourneyCards stops={journeyItems} />
        </section>

        {/* ── Life Outside Work ── */}
        <section id="life" className="bg-cream-deep">
          <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
            <div className="mx-auto max-w-2xl text-center">
              <p className="font-hand text-3xl text-chai md:text-4xl">
                and off the clock
              </p>
              <h2 className="mt-2 text-3xl font-extrabold text-ink md:text-4xl">
                Life Outside Work
              </h2>
              <p className="mt-3 text-ink/70">
                A scrapbook of the things that do not fit on a resume. Turn the
                pages.
              </p>
            </div>

            <div className="mt-14">
              <Scrapbook spreads={scrapbook} />
            </div>

            {/* back to the work, for anyone who came here first */}
            <div className="mt-14 flex justify-center">
              <Link
                href="/#work"
                className="inline-flex items-center rounded-full border border-ink/25 px-6 py-3 text-xs font-bold uppercase tracking-[0.18em] text-ink transition-colors hover:border-ink/50 hover:bg-white"
              >
                View My Work
              </Link>
            </div>
          </div>
        </section>
      </main>
      <ContactFooter />
    </>
  );
}
