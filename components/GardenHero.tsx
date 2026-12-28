"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, type MouseEvent } from "react";
import GardenHeader from "@/components/GardenHeader";
import GardenSoundButton from "@/components/GardenSoundButton";
import type { GardenSound } from "@/components/gardenSound";
import { startHeroStage, type HeroStage } from "@/components/heroStage";

// ── The home page ──
// The markup is the finished hero, so it stands on its own without JavaScript or
// with reduced motion. The intro on top of it lives in components/heroStage.ts.

const WORK_PATH = "/work";

// The bushes open on a first visit, then stay out of the way until a day later.
const INTRO_KEY = "garden-intro-seen";
const INTRO_REST_MS = 24 * 60 * 60 * 1000;

function shouldPlayIntro(): boolean {
  try {
    const seenAt = Number(window.localStorage.getItem(INTRO_KEY));
    return !seenAt || Date.now() - seenAt > INTRO_REST_MS;
  } catch {
    return true;
  }
}

function rememberIntro() {
  try {
    window.localStorage.setItem(INTRO_KEY, String(Date.now()));
  } catch {
    // Private windows can refuse storage; the intro then plays on each visit.
  }
}

export default function GardenHero() {
  const router = useRouter();
  const rootRef = useRef<HTMLDivElement>(null);
  const sceneCanvasRef = useRef<HTMLCanvasElement>(null);
  const bushCanvasRef = useRef<HTMLCanvasElement>(null);
  const titleRef = useRef<HTMLParagraphElement>(null);
  const titleFirstRef = useRef<HTMLSpanElement>(null);
  const titleSecondRef = useRef<HTMLSpanElement>(null);
  const shadeRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const actionRef = useRef<HTMLDivElement>(null);
  const coverRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HeroStage | null>(null);
  const soundRef = useRef<GardenSound | null>(null);

  useEffect(() => {
    // The projects used to sit on this page, so links shared as /#work still
    // have to reach them.
    if (window.location.hash === "#work") {
      router.replace(WORK_PATH);
      return;
    }
    router.prefetch(WORK_PATH);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const root = rootRef.current;
    const nav = root?.querySelector<HTMLElement>(".nav");
    const sceneCanvas = sceneCanvasRef.current;
    const bushCanvas = bushCanvasRef.current;
    const title = titleRef.current;
    const titleFirst = titleFirstRef.current;
    const titleSecond = titleSecondRef.current;
    const shade = shadeRef.current;
    const headline = headlineRef.current;
    const text = textRef.current;
    const action = actionRef.current;
    const cover = coverRef.current;
    if (
      !root ||
      !nav ||
      !sceneCanvas ||
      !bushCanvas ||
      !title ||
      !titleFirst ||
      !titleSecond ||
      !shade ||
      !headline ||
      !text ||
      !action ||
      !cover
    ) {
      return;
    }
    const stage = startHeroStage(
      {
        root,
        nav,
        sceneCanvas,
        bushCanvas,
        title,
        titleFirst,
        titleSecond,
        shade,
        headline,
        text,
        action,
        cover,
      },
      () => router.push(WORK_PATH),
      (time, bushesGone) => soundRef.current?.follow(time, bushesGone),
      shouldPlayIntro(),
      rememberIntro,
    );
    stageRef.current = stage;
    return () => {
      stageRef.current = null;
      stage.stop();
    };
  }, [router]);

  const enter = (event: MouseEvent<HTMLElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    if (stageRef.current?.walk()) {
      event.preventDefault();
      return;
    }
    // The link opens the page by itself; the door is a button and cannot.
    if (event.currentTarget.tagName !== "A") {
      router.push(WORK_PATH);
    }
  };

  return (
    <div className="t" ref={rootRef}>
      <div className="scene">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/garden/hero-garden.webp"
          alt="An old blue garden door standing open in a wall of ivy, with a sunlit path behind it"
          width={1600}
          height={1000}
        />
        <canvas ref={sceneCanvasRef} width={1600} height={1000} aria-hidden="true" />
        <button
          type="button"
          className="dr"
          aria-label="Walk through the garden door"
          onClick={enter}
        />
      </div>
      <div className="sh" aria-hidden="true" ref={shadeRef} />
      <GardenHeader />
      <main className="c">
        <h1 ref={headlineRef}>
          I turn tangled problems into paths people can follow.
        </h1>
        <p ref={textRef}>I’m Audrey, a product designer. The door is open.</p>
        <div className="b" ref={actionRef}>
          <Link className="go" href={WORK_PATH} onClick={enter}>
            Step Inside
          </Link>
        </div>
      </main>
      <canvas className="bush" aria-hidden="true" ref={bushCanvasRef} />
      <p className="ttl" ref={titleRef}>
        <span className="a" ref={titleFirstRef}>
          Audrey Kowara’s
        </span>{" "}
        <span className="z" ref={titleSecondRef}>
          Secret Garden
        </span>
      </p>
      <div className="cover" aria-hidden="true" ref={coverRef} />
      <GardenSoundButton soundRef={soundRef} />
    </div>
  );
}
