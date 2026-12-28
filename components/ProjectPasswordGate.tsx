"use client";

import { useEffect, useState } from "react";
import GardenHeader from "@/components/GardenHeader";
import OtherProjects, { type OtherProject } from "@/components/OtherProjects";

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
  others,
  title,
  children,
}: {
  password: string;
  others: OtherProject[];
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

  let errorId: string | undefined;
  if (wrong) {
    errorId = "project-password-error";
  }

  return (
    <>
      <section className="hero locked lt">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="fill"
          src="/images/garden/wall-ivy-dark.webp"
          alt=""
          width={1440}
          height={2400}
        />
        <div className="sh" aria-hidden="true" />
        <GardenHeader current="work" />
        <main className="gate">
          <h1>{title} Is Password Protected</h1>
          <p>
            Due to NDA Restrictions, this case study is password protected.
            Enter the password to view it, or get in touch to request access.
          </p>

          <form onSubmit={submit}>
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
              aria-describedby={errorId}
            />

            {wrong && (
              <p id="project-password-error" role="alert" className="wrong">
                That is not it. Try again?
              </p>
            )}

            <button type="submit" className="btn">
              Unlock Case Study
            </button>
          </form>
        </main>
      </section>
      <OtherProjects projects={others} />
    </>
  );
}
