/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import { aboutHero } from "@/components/about";
import GardenFooter from "@/components/GardenFooter";
import GardenHeader from "@/components/GardenHeader";
import GardenJourney from "@/components/GardenJourney";
import GardenLife from "@/components/GardenLife";
import GardenTools from "@/components/GardenTools";

// ── About Me ──
// Portrait hero → How I've Grown → Tools I Grow With → Life Outside Work.
// The words live in components/about.ts, JourneySection.tsx and garden.ts.

export const metadata: Metadata = {
  title: "About Me — Audrey Kowara",
};

export default function AboutPage() {
  return (
    <div className="g about">
      <section className="hero">
        <div className="scene">
          <div className="z">
            <img
              className="me2"
              src="/images/garden/audrey-portrait.webp"
              alt="Audrey Kowara standing by stone columns"
              width={682}
              height={1024}
            />
            <img
              className="fr"
              src="/images/garden/about-wall.webp"
              alt=""
              width={1600}
              height={1000}
            />
          </div>
        </div>
        <GardenHeader current="about" />
        <div className="tx">
          {/* Asterisks mark emphasis in the copy; the garden headline is one colour. */}
          <h1>{aboutHero.headline.replaceAll("*", "")}</h1>
          <p>{aboutHero.intro}</p>
          <div className="bts">
            <Link className="btn" href="/work">
              {aboutHero.ctaLabel}
            </Link>
            <a className="btn q" href="#contact">
              Contact Me
            </a>
          </div>
        </div>
      </section>
      <main>
        <GardenJourney />
        <GardenTools />
        <GardenLife />
      </main>
      <GardenFooter />
    </div>
  );
}
