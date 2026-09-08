import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { aboutHero } from "@/components/about";

export default function AboutHero() {
  const headlineParts = aboutHero.headline.split(/(\*[^*]+\*)/g);

  return (
    <section className="relative isolate overflow-hidden bg-[#D4E8F3] px-5 py-10 sm:px-8 md:px-12 md:py-14">
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 top-[20%] -z-10 bg-[#99BC78]"
        style={{ backgroundImage: "repeating-linear-gradient(86deg, rgba(75,119,51,0.2) 0 2px, transparent 2px 10px), repeating-linear-gradient(94deg, rgba(255,255,255,0.1) 0 1px, transparent 1px 14px)" }}
      />
      <div
        className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-8 shadow-lift md:grid-cols-[0.8fr_1.2fr] md:gap-9 md:px-10 md:py-9"
        style={{
          backgroundColor: "#FFFDF5",
          backgroundImage: "repeating-linear-gradient(90deg, rgba(195,99,94,0.38) 0 45px, transparent 45px 90px), repeating-linear-gradient(0deg, rgba(195,99,94,0.38) 0 45px, transparent 45px 90px)",
          transform: "rotate(-0.5deg)",
        }}
      >
        <div className="mx-auto w-full max-w-md overflow-hidden rounded-sm shadow-lift">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={aboutHero.photo} alt={aboutHero.photoAlt} className="aspect-square w-full object-cover" />
        </div>
        <div className="bg-cream p-6 shadow-soft sm:p-8 lg:p-11" style={{ transform: "rotate(0.5deg)" }}>
          <p className="font-hand text-3xl font-semibold text-[#AF7029]">{aboutHero.script}</p>
          <h1 className="mt-5 text-3xl font-extrabold leading-[1.15] text-ink lg:text-5xl">
            {headlineParts.map((part, i) =>
              part.startsWith("*") && part.endsWith("*") ? (
                <span key={i} className={part === "*use*" ? "text-[#587D3C]" : "text-[#C56059]"}>{part.slice(1, -1)}</span>
              ) : <span key={i}>{part}</span>,
            )}
          </h1>
          <p className="mt-6 text-base leading-[1.8] text-[#5E574A]">{aboutHero.intro}</p>
          <Link href={aboutHero.ctaHref} className="mt-5 inline-flex items-center gap-2 rounded-full bg-ink px-8 py-4 font-extrabold text-white transition-colors hover:bg-ink/90 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-chai">
            {aboutHero.ctaLabel}<ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
