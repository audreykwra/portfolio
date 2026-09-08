import Button from "@/components/Button";
import IDCard from "@/components/IDCard";
import HeroScene from "@/components/HeroScene";

// ── Edit your hero intro text & buttons here ──
export default function HeroSection() {
  return (
    <section id="top" className="relative overflow-hidden bg-sky-soft">
      {/* The illustrated garden the page opens on (components/HeroScene.tsx).
          It is scenery, so it sits behind everything and is not announced. */}
      <HeroScene />

      {/* No top padding on the grid: the right column (and its lanyard rope)
          starts at the very top of the hero, just under the navbar. */}
      <div className="relative mx-auto grid max-w-6xl items-start gap-12 px-5 pb-40 md:grid-cols-2 md:pb-52">
        {/* Left: intro text (pushed down a bit so the layout feels balanced) */}
        <div className="relative z-10 pt-14 md:pt-28">
          <h1 className="text-4xl font-extrabold leading-tight text-ink md:text-5xl">
            Hi, I&rsquo;m Audrey Kowara.
          </h1>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-ink/80">
            I&rsquo;m a UX/Product Designer who combines research, product
            thinking, visual design, and front-end implementation to create
            thoughtful digital experiences.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="#work" variant="primary">
              View My Work
            </Button>
            <Button href="#contact" variant="secondary">
              Contact Me
            </Button>
          </div>
        </div>

        {/* Right: the hanging, draggable ID card. Rope reaches up to the top. */}
        <div className="flex justify-center md:justify-end">
          <IDCard />
        </div>
      </div>
    </section>
  );
}
