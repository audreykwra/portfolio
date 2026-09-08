import Link from "next/link";

// ── Simple sticky navbar ──
// Left: brand logo (links to the homepage).
// Right: a link to the About page, and one out to the graphic design work,
// which lives in a Drive folder rather than on this site.
// To rename the brand, edit the "AK" / "Audrey Kowara" text below.
export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-sand/70 bg-cream/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        {/* ── Brand logo (top-left) → the homepage ── */}
        <Link href="/" aria-label="Audrey Kowara — Home" className="flex shrink-0 items-center gap-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/audrey-logo-line.png"
            alt="Audrey Kowara picnic basket logo"
            width={1041}
            height={1045}
            className="h-14 w-auto object-contain sm:h-16"
          />
          <span className="hidden font-hand text-2xl font-bold text-ink sm:inline">Audrey Kowara</span>
        </Link>

        {/* ── Top-right links ── */}
        <div className="flex items-center gap-1">
          <Link
            href="/about"
            className="rounded-full px-2 py-2 text-sm sm:px-4 sm:text-base font-bold text-ink transition-colors hover:bg-sky-soft"
          >
            About Me
          </Link>
          <Link
            href="/#work"
            className="rounded-full px-2 py-2 text-sm font-bold text-ink transition-colors hover:bg-sky-soft sm:px-4 sm:text-base"
          >
            UI/UX
          </Link>
          <a
            href="https://drive.google.com/file/d/1_Ug7l28p-eWJsrDuWPDy23WCY5QYrvDQ/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full px-2 py-2 text-sm sm:px-4 sm:text-base font-bold text-ink transition-colors hover:bg-sky-soft"
          >
            Graphic Design
          </a>
        </div>
      </nav>
    </header>
  );
}
