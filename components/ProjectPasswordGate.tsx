"use client";

import MoreWorkCarousel from "@/components/MoreWorkCarousel";
import { Lock } from "lucide-react";
import { useEffect, useState } from "react";

// ── A password in front of a case study ──
// For work that is under NDA or otherwise not for open browsing. Until the
// right word is typed the page shows this card instead of the case study, and
// unlocking lasts only for this visit. Opening the project again asks again.
//
// This is a courtesy lock, not security. The page is statically built, so the
// case study is in the HTML that ships to the browser and anyone determined can
// read it without typing anything. It keeps the work off casual view; it does
// not keep a secret.
//
// The password lives on the project in components/projects.ts.

export default function ProjectPasswordGate({
  password,
  currentSlug,
  title,
  children,
}: {
  password: string;
  currentSlug: string;
  title: string;
  children: React.ReactNode;
}) {
  // Keep access in component state only; never restore a previous unlock.
  const [unlocked, setUnlocked] = useState(false);
  const [entry, setEntry] = useState("");
  const [wrong, setWrong] = useState(false);

  useEffect(() => {
    function reset() {
      setUnlocked(false);
      setEntry("");
      setWrong(false);
    }
    // Also relock when a browser restores this document from its back/forward cache.
    window.addEventListener("pageshow", reset);
    return () => window.removeEventListener("pageshow", reset);
  }, []);

  function submit(event: React.FormEvent) {
    event.preventDefault();
    if (entry.trim() === password) {
      setUnlocked(true);
      setWrong(false);
      return;
    }
    setWrong(true);
  }

  if (unlocked) {
    return <>{children}</>;
  }

  return (
    <div className="relative z-10 flex min-h-[70vh] flex-col items-center justify-center gap-7 px-5 py-20">
      <div className="w-full max-w-md rounded-card border border-sand bg-white p-8 text-center shadow-lift md:p-10">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-chai-soft text-chai">
          <Lock className="h-6 w-6" aria-hidden />
        </span>

        <h1 className="mt-6 text-2xl font-extrabold text-ink md:text-3xl">
          {title} Is Password Protected
        </h1>
        <p className="mt-3 text-base leading-relaxed text-ink/70">
          Due to NDA Restrictions, this case study is password protected.
          Enter the password to view it, or get in touch to request access.
        </p>

        <form onSubmit={submit} className="mt-7">
          <label htmlFor="project-password" className="sr-only">
            Password
          </label>
          <input
            id="project-password"
            type="password"
            value={entry}
            onChange={(event) => {
              setEntry(event.target.value);
              setWrong(false);
            }}
            placeholder="Password"
            autoComplete="off"
            aria-invalid={wrong}
            aria-describedby={wrong ? "project-password-error" : undefined}
            className={`w-full rounded-full border bg-cream px-5 py-3 text-center text-base text-ink outline-none transition-colors placeholder:text-ink/40 focus:border-chai ${
              wrong ? "border-cherry" : "border-sand"
            }`}
          />

          {wrong && (
            <p
              id="project-password-error"
              role="alert"
              className="mt-3 text-sm font-bold text-cherry"
            >
              That is not it. Try again?
            </p>
          )}

          <button
            type="submit"
            className="mt-5 w-full rounded-full bg-cherry px-7 py-3.5 text-base font-bold text-white shadow-soft transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 focus:outline-none focus-visible:ring-4 focus-visible:ring-sky/60"
          >
            Unlock Case Study
          </button>
        </form>
      </div>
      <div className="w-full max-w-5xl pb-24 md:pb-36">
        <MoreWorkCarousel currentSlug={currentSlug} />
      </div>
    </div>
  );
}
