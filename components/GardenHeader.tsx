"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

// ── The header on every garden page ──
// `current` underlines the page you are on. The menu is fixed to the window; the
// wrapper keeps its space in the page. It has no background at the very top, so
// each page's picture still runs behind it.

export type GardenPage = "work" | "about" | "resume";

const links: { label: string; href: string; page?: GardenPage }[] = [
  { label: "About Me", href: "/about", page: "about" },
  { label: "UI/UX", href: "/work", page: "work" },
  {
    label: "Graphic Design",
    href: "https://drive.google.com/file/d/1_Ug7l28p-eWJsrDuWPDy23WCY5QYrvDQ/view?usp=sharing",
  },
  { label: "Resume", href: "/resume", page: "resume" },
];

export default function GardenHeader({ current }: { current?: GardenPage }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  let className = "nav";
  if (scrolled) {
    className = "nav stuck";
  }

  return (
    <div className="bar">
      <header className={className}>
        <Link className="me" href="/">
          Audrey Kowara
        </Link>
        <nav className="links" aria-label="Main">
          {links.map(({ label, href, page }) => {
            if (!page) {
              return (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer">
                  {label}
                </a>
              );
            }
            let ariaCurrent: "page" | undefined;
            if (page === current) {
              ariaCurrent = "page";
            }
            return (
              <Link key={label} href={href} aria-current={ariaCurrent}>
                {label}
              </Link>
            );
          })}
        </nav>
      </header>
    </div>
  );
}
