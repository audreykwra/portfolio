"use client";

/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent,
} from "react";
import GardenHeader from "@/components/GardenHeader";
import { DOOR_FRAME_COUNT, doorPictures } from "@/components/garden";
import type { Project } from "@/components/projects";

// ── The wall of project doors ──
// Clicking a door swings it open, zooms the wall into the doorway until the
// garden behind fills the screen, then opens the project. All timings and the
// zoom maths come from garden-handoff/work.html.

// Only what a door shows, so the full case studies stay out of the browser bundle.
export type DoorProject = Pick<
  Project,
  | "slug"
  | "title"
  | "description"
  | "role"
  | "category"
  | "duration"
  | "imageAlt"
>;

const ZOOM_START = 420;
const ROOM_START = 1420;
const NAVIGATE_AT = 1950;

// How far down the doorway the zoom aims, as a share of its height.
const DOORWAY_FOCUS = 0.66;

type RoomBox = {
  top: number;
  height: number;
  imageWidth: number;
  imageHeight: number;
  imageLeft: number;
  imageTop: number;
};

// The date breaks after its dash on wide doors, where the column is narrow.
function DoorDates({ duration }: { duration: string }) {
  const [start, end] = duration.split(" - ");
  if (!end) {
    return <>{duration}</>;
  }
  return (
    <>
      {start} - <br />
      {end}
    </>
  );
}

function Door({
  project,
  index,
  open,
  onEnter,
}: {
  project: DoorProject;
  index: number;
  open: boolean;
  onEnter: (event: MouseEvent<HTMLAnchorElement>, slug: string) => void;
}) {
  const picture = doorPictures[project.slug];
  let className: string | undefined;
  if (open) {
    className = "open";
  }
  // The first row is on screen at once; the rest can wait until scrolled to.
  let loading: "eager" | "lazy" = "lazy";
  if (index < 2) {
    loading = "eager";
  }

  return (
    <li>
      <Link
        href={`/work/${project.slug}`}
        className={className}
        onClick={(event) => onEnter(event, project.slug)}
      >
        <div className="dw">
          <div className="op">
            <img
              className="ins"
              src="/images/garden/garden-behind-doors.webp"
              alt=""
              width={1412}
              height={1375}
              loading={loading}
            />
            <div className="lf l">
              {picture && (
                <img
                  className="pic"
                  src={picture.src}
                  alt={project.imageAlt}
                  width={picture.width}
                  height={picture.height}
                  loading={loading}
                  style={{
                    background: picture.background,
                    objectPosition: picture.position,
                  }}
                />
              )}
              <img
                className="wd"
                src="/images/garden/door-wood-panel.webp"
                alt=""
                width={728}
                height={546}
                loading={loading}
              />
            </div>
          </div>
          <img
            className="fr"
            src={`/images/garden/door-stone-frame-${index % DOOR_FRAME_COUNT}.webp`}
            alt=""
            width={960}
            height={780}
            loading={loading}
          />
        </div>
        <div className="sign">
          <h2>{project.title}</h2>
          <p>{project.description}</p>
          <dl>
            <div>
              <dt>Role</dt>
              <dd>{project.role}</dd>
            </div>
            <div>
              <dt>Field</dt>
              <dd>{project.category}</dd>
            </div>
            <div>
              <dt>When</dt>
              <dd>
                <DoorDates duration={project.duration} />
              </dd>
            </div>
          </dl>
        </div>
      </Link>
    </li>
  );
}

export default function WorkWall({ projects }: { projects: DoorProject[] }) {
  const router = useRouter();
  const wallRef = useRef<HTMLElement>(null);
  const linkRef = useRef<HTMLAnchorElement | null>(null);
  const busyRef = useRef(false);
  const timersRef = useRef<number[]>([]);
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const [wallStyle, setWallStyle] = useState<CSSProperties>({});
  const [room, setRoom] = useState<RoomBox | null>(null);

  const later = useCallback((delay: number, run: () => void) => {
    timersRef.current.push(window.setTimeout(run, delay));
  }, []);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((timer) => window.clearTimeout(timer));
    timersRef.current = [];
  }, []);

  // Escape backs out of the zoom, so nobody is carried into a page by a misclick.
  const back = useCallback(() => {
    if (!busyRef.current) {
      return;
    }
    clearTimers();
    setRoom(null);
    setWallStyle((style) => ({
      ...style,
      transition: "transform .8s cubic-bezier(.3,0,.2,1)",
      transform: "none",
    }));
    later(500, () => setOpenSlug(null));
    later(850, () => {
      setWallStyle({});
      busyRef.current = false;
      linkRef.current?.focus({ preventScroll: true });
    });
  }, [clearTimers, later]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        back();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      clearTimers();
    };
  }, [back, clearTimers]);

  const enter = (event: MouseEvent<HTMLAnchorElement>, slug: string) => {
    // Opening in a new tab or with reduced motion should behave as a plain link.
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const link = event.currentTarget;
    const wall = wallRef.current;
    const root = wall?.closest<HTMLElement>(".g");
    const doorway = link.querySelector(".op")?.getBoundingClientRect();
    if (!wall || !root || !doorway) {
      return;
    }
    event.preventDefault();
    if (busyRef.current) {
      return;
    }
    busyRef.current = true;
    linkRef.current = link;

    const rootRect = root.getBoundingClientRect();
    const pageWidth = root.offsetWidth;
    const pageHeight = root.offsetHeight;
    const centerX = doorway.left + doorway.width / 2 - rootRect.left;
    const centerY = doorway.top - rootRect.top + doorway.height * DOORWAY_FOCUS;
    const height = window.innerHeight;
    const top = Math.max(0, -rootRect.top);
    const scale =
      Math.max(
        pageWidth / doorway.width,
        height / 2 / (doorway.height * (1 - DOORWAY_FOCUS)),
      ) * 1.06;
    const box: RoomBox = {
      top,
      height: Math.min(height, pageHeight - top),
      imageWidth: doorway.width * scale,
      imageHeight: doorway.height * scale,
      imageLeft: (pageWidth - doorway.width * scale) / 2,
      imageTop: height / 2 - doorway.height * scale * DOORWAY_FOCUS,
    };
    const start: CSSProperties = {
      zIndex: 5,
      transformOrigin: `${centerX}px ${centerY}px`,
    };

    setOpenSlug(slug);
    setWallStyle(start);
    router.prefetch(`/work/${slug}`);
    later(ZOOM_START, () =>
      setWallStyle({
        ...start,
        transition: "transform 1.35s cubic-bezier(.6,0,.35,1)",
        transform: `translate(${pageWidth / 2 - centerX}px,${
          top + height / 2 - centerY
        }px) scale(${scale})`,
      }),
    );
    later(ROOM_START, () => setRoom(box));
    later(NAVIGATE_AT, () => router.push(`/work/${slug}`));
  };

  return (
    <>
      {/* Outside the wall: the zoom transforms the wall, and a fixed menu inside
          a transformed box scrolls away with it. */}
      <div className="lt over">
        <GardenHeader current="work" />
      </div>
      <main className="wall lt" ref={wallRef} style={wallStyle}>
        <img
          className="fill"
          src="/images/garden/wall-roses.webp"
          alt=""
          width={1440}
          height={3860}
        />
        <div className="top" aria-hidden="true" />
        <div className="hd w">
          <h1>My Work</h1>
          <p>
            A selection of projects across UX, product design, graphic design,
            branding, and communications.
          </p>
          <p>Open a door to step inside.</p>
        </div>
        <ul className="grid">
          {projects.map((project, index) => (
            <Door
              key={project.slug}
              project={project}
              index={index}
              open={openSlug === project.slug}
              onEnter={enter}
            />
          ))}
        </ul>
        <div className="more">
          <Link className="btn" href="/about">
            Learn About Me
          </Link>
        </div>
      </main>
      {room && (
        <div
          className="room"
          aria-hidden="true"
          style={{ top: room.top, height: room.height }}
        >
          <img
            className="ri"
            src="/images/garden/garden-behind-doors.webp"
            alt=""
            style={{
              width: room.imageWidth,
              height: room.imageHeight,
              left: room.imageLeft,
              top: room.imageTop,
            }}
          />
        </div>
      )}
    </>
  );
}
