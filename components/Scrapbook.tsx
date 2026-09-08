"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useState } from "react";
import ProcessImage from "@/components/ProcessImage";
import type { ScrapbookSpread } from "@/components/about";

// ── Life outside work, as a ring binder you turn ──
// The cover is a fixed object: it never moves. What turns is a single leaf of
// paper, hinged on the spine, swinging from one side to the other the way a
// page actually does. Its front is the page you were reading and its back is
// the page you are turning to, so the sheet has two sides like paper does, and
// the pages underneath are revealed as it swings clear.
//
// The book is given real depth rather than being a flat rectangle: it is tipped
// slightly toward the reader, the board has thickness, the block of pages shows
// its edges, and the gutter is shaded where the paper curves into the spine.
//
// Below md there is no room for two pages side by side, so the spread stacks
// into one page and the turn becomes a cross-fade. A page-turn needs a spine to
// hinge on, and at that width there isn't one.
//
// Edit the COPY in components/about.ts, not here.

const TURN_MS = 620;

const tapeColors: Record<string, string> = {
  chai: "bg-chai-soft",
  pink: "bg-pink-soft",
  sky: "bg-sky-soft",
  sunshine: "bg-sunshine-soft",
};

// Ruled paper, drawn rather than imaged so it stays crisp at any size.
const ruledPaper = {
  backgroundImage:
    "repeating-linear-gradient(to bottom, transparent 0 31px, rgba(31,31,31,0.07) 31px 32px)",
  backgroundPosition: "0 10px",
};

// The paper darkens as it curves into the spine, which is what makes the
// gutter read as a fold rather than a drawn line.
const gutterLeft = {
  backgroundImage:
    "linear-gradient(to left, rgba(31,31,31,0.13), rgba(31,31,31,0) 56px)",
};
const gutterRight = {
  backgroundImage:
    "linear-gradient(to right, rgba(31,31,31,0.13), rgba(31,31,31,0) 56px)",
};

function Rings({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-y-0 left-1/2 z-30 hidden -translate-x-1/2 flex-col justify-center gap-24 md:flex ${className ?? ""}`}
    >
      {[0, 1, 2].map((n) => (
        <span key={n} className="relative block h-11 w-5">
          <span className="absolute inset-x-0 top-3 h-5 rounded-full bg-ink/20" />
          <span className="absolute inset-0 rounded-full border-[3px] border-ink/30" />
          <span className="absolute inset-x-[3px] top-[3px] h-2 rounded-full bg-white/50" />
        </span>
      ))}
    </div>
  );
}

function Clip({ className }: { className: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 20 46"
      className={`absolute text-ink/35 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
    >
      <path d="M14 12v22a5 5 0 0 1-10 0V9a3 3 0 0 1 6 0v24a1.6 1.6 0 0 1-3.2 0V13" />
    </svg>
  );
}

function Photo({
  photo,
  title,
  aspect,
  size,
}: {
  photo: ScrapbookSpread["photos"][number];
  title: string;
  aspect: string;
  size: "lead" | "small";
}) {
  return (
    <figure
      className="relative md:flex md:h-full md:flex-col"
      style={{ transform: `rotate(${photo.tilt}deg)` }}
    >
      <span
        aria-hidden
        className={`absolute -top-3 z-10 rounded-sm opacity-80 ${
          size === "lead"
            ? "left-8 h-6 w-24 -rotate-6"
            : "left-1/2 h-5 w-16 -translate-x-1/2 rotate-3"
        } ${tapeColors[photo.tape] ?? "bg-chai-soft"}`}
      />
      <div
        className={`bg-white shadow-soft md:flex md:min-h-0 md:flex-1 md:flex-col ${size === "lead" ? "p-2.5 pb-0" : "p-2 pb-0"}`}
      >
        <div className="md:min-h-0 md:flex-1">
          <ProcessImage
            src={photo.src}
            alt={photo.alt || title}
            aspect={aspect}
            fit="cover"
            stretch
            imageStyle={photo.cropScale ? { transform: `scale(${photo.cropScale})`, transformOrigin: "center top" } : undefined}
          />
        </div>
        <figcaption
          className={`text-center font-hand text-ink/70 ${
            size === "lead" ? "py-2.5 text-xl" : "py-2 text-lg"
          }`}
        >
          {photo.caption}
        </figcaption>
      </div>
    </figure>
  );
}

function LeftPage({
  spread,
  photos,
  pageNo,
}: {
  spread: ScrapbookSpread;
  photos: ScrapbookSpread["photos"];
  pageNo: number;
}) {
  return (
    <div
      className="relative h-full bg-cream px-6 py-8 md:flex md:flex-col md:px-10 md:py-10"
      style={ruledPaper}
    >
      <div aria-hidden className="absolute inset-0" style={gutterRight} />
      <div className="relative md:flex md:min-h-0 md:flex-1 md:flex-col">
        <h3 className="font-hand text-3xl text-ink md:text-4xl">
          {spread.title}
        </h3>
        <div
          className={`mt-7 grid gap-4 md:min-h-0 md:flex-1 md:[grid-template-rows:minmax(0,1fr)] ${photos.length === 1 ? "grid-cols-1" : "grid-cols-2"}`}
        >
          {photos.map((photo, photoIndex) => (
            <Photo
              key={`${spread.title}-${photo.src}-${photoIndex}`}
              photo={photo}
              title={spread.title}
              aspect={photos.length === 1 ? "3 / 2" : "4 / 5"}
              size={photos.length === 1 ? "lead" : "small"}
            />
          ))}
        </div>
      </div>
      <span
        aria-hidden
        className="absolute bottom-5 left-6 font-mono text-xs text-ink/30 md:left-10"
      >
        {String(pageNo).padStart(2, "0")}
      </span>
    </div>
  );
}

function RightPage({
  spread,
  photos,
  pageNo,
}: {
  spread: ScrapbookSpread;
  photos: ScrapbookSpread["photos"];
  pageNo: number;
}) {
  return (
    <div
      className="relative h-full bg-cream px-6 py-8 md:flex md:flex-col md:px-10 md:py-10"
      style={ruledPaper}
    >
      <div aria-hidden className="absolute inset-0" style={gutterLeft} />
      <div className="relative md:flex md:min-h-0 md:flex-1 md:flex-col">
        <Clip className="-top-1 right-2 h-11 w-5" />
        {/* The facing page gives its heading a band of the sheet. Without the
            same band here, the photos on this side would be dealt the taller
            share of the page and stop matching their partners across the
            gutter. It carries the heading text so a title that wraps to two
            lines is matched too. */}
        <span
          aria-hidden
          className="hidden font-hand text-3xl text-transparent md:block md:text-4xl"
        >
          {spread.title}
        </span>
        <div className="mt-7 grid grid-cols-2 gap-4 md:min-h-0 md:flex-1 md:[grid-template-rows:minmax(0,1fr)]">
          {photos.map((photo, photoIndex) => (
            <Photo
              key={`${spread.title}-${photo.src}-${photoIndex}`}
              photo={photo}
              title={spread.title}
              aspect="4 / 5"
              size="small"
            />
          ))}
        </div>
      </div>
      <span
        aria-hidden
        className="absolute bottom-5 right-6 font-mono text-xs text-ink/30 md:right-10"
      >
        {String(pageNo).padStart(2, "0")}
      </span>
    </div>
  );
}

// A photo can name the page it is taped to. When none of them do, they are
// simply dealt evenly: the first half left, the rest right.
function halves(photos: ScrapbookSpread["photos"]) {
  if (photos.some((photo) => photo.page)) {
    return [
      photos.filter((photo) => photo.page !== "right"),
      photos.filter((photo) => photo.page === "right"),
    ] as const;
  }
  const split = Math.ceil(photos.length / 2);
  return [photos.slice(0, split), photos.slice(split)] as const;
}

export default function Scrapbook({ spreads }: { spreads: ScrapbookSpread[] }) {
  const [index, setIndex] = useState(0);
  const [turn, setTurn] = useState<null | "next" | "prev">(null);
  // The leaf has to mount unrotated and only then swing, or the browser has no
  // start state to animate from.
  const [swung, setSwung] = useState(false);

  const go = useCallback(
    (dir: "next" | "prev") => {
      const target = dir === "next" ? index + 1 : index - 1;
      if (turn || target < 0 || target >= spreads.length) {
        return;
      }
      setTurn(dir);
      requestAnimationFrame(() => requestAnimationFrame(() => setSwung(true)));
      window.setTimeout(() => {
        setIndex(target);
        setTurn(null);
        setSwung(false);
      }, TURN_MS);
    },
    [index, turn, spreads.length],
  );

  const spread = spreads[index];
  const nextSpread = spreads[index + 1];
  const prevSpread = spreads[index - 1];
  const [spreadLeft, spreadRight] = halves(spread.photos);

  // While a leaf is swinging, the page it is uncovering is already in place
  // underneath it.
  const baseLeft = turn === "prev" && prevSpread ? prevSpread : spread;
  const baseRight = turn === "next" && nextSpread ? nextSpread : spread;
  const baseLeftNo = turn === "prev" ? index * 2 - 1 : index * 2 + 1;
  const baseRightNo = turn === "next" ? index * 2 + 4 : index * 2 + 2;

  return (
    <div>
      <div className="[perspective:2600px]">
        {/* ── The cover. It is a fixed object; only the leaf inside turns. ── */}
        <div
          className="relative rounded-[1.75rem] bg-ink/85 p-3 shadow-lift md:p-4"
          style={{ transform: "rotateX(4deg)", transformStyle: "preserve-3d" }}
        >
          {/* Board thickness, and the edges of the page block inside it. */}
          <span
            aria-hidden
            className="absolute inset-x-6 -bottom-2 h-4 rounded-b-[1.5rem] bg-ink/40 blur-[2px]"
          />
          <span
            aria-hidden
            className="absolute inset-y-8 -right-1 hidden w-2 rounded-r-md bg-gradient-to-r from-cream to-sand md:block"
          />
          <span
            aria-hidden
            className="absolute inset-y-9 -left-1 hidden w-2 rounded-l-md bg-gradient-to-l from-cream to-sand md:block"
          />

          <div className="relative overflow-hidden rounded-[1.25rem] [perspective:2600px]">
            {/* ── Below md: one page, cross-faded ── */}
            <div
              className={`md:hidden ${turn ? "opacity-0" : "opacity-100"} transition-opacity duration-300`}
            >
              <LeftPage
                spread={spread}
                photos={spreadLeft}
                pageNo={index * 2 + 1}
              />
              <div className="border-t border-ink/10">
                <RightPage
                  spread={spread}
                  photos={spreadRight}
                  pageNo={index * 2 + 2}
                />
              </div>
            </div>

            {/* ── md and up: the two-page spread ──
                The ratio is the shape the first spread settles into, and every
                spread is held to it. Left to their content, a page with one big
                photo or a caption that wraps ran taller than the rest, so the
                cover grew and shrank as pages turned. Photos now give up the
                difference instead: each one fills the room its page has left. */}
            <div className="hidden md:aspect-[2.38] md:grid md:min-h-0 md:grid-cols-2 md:[grid-template-rows:minmax(0,1fr)]">
              <LeftPage
                spread={baseLeft}
                photos={halves(baseLeft.photos)[0]}
                pageNo={baseLeftNo}
              />
              <RightPage
                spread={baseRight}
                photos={halves(baseRight.photos)[1]}
                pageNo={baseRightNo}
              />
            </div>

            {/* ── The leaf that turns ──
                Hinged on the spine, with the page you are leaving on its front
                and the page you are arriving at on its back. */}
            {turn && (
              <div
                aria-hidden
                className={`absolute inset-y-0 hidden w-1/2 md:block ${
                  turn === "next"
                    ? "right-0 origin-left"
                    : "left-0 origin-right"
                }`}
                style={{
                  transformStyle: "preserve-3d",
                  transition: `transform ${TURN_MS}ms cubic-bezier(0.42, 0, 0.32, 1)`,
                  transform: swung
                    ? `rotateY(${turn === "next" ? -180 : 180}deg)`
                    : "rotateY(0deg)",
                  zIndex: 20,
                }}
              >
                <div
                  className="absolute inset-0"
                  style={{ backfaceVisibility: "hidden" }}
                >
                  {turn === "next" ? (
                    <RightPage
                      spread={spread}
                      photos={spreadRight}
                      pageNo={index * 2 + 2}
                    />
                  ) : (
                    <LeftPage
                      spread={spread}
                      photos={spreadLeft}
                      pageNo={index * 2 + 1}
                    />
                  )}
                </div>
                <div
                  className="absolute inset-0"
                  style={{
                    backfaceVisibility: "hidden",
                    transform: "rotateY(180deg)",
                  }}
                >
                  {turn === "next" && nextSpread ? (
                    <LeftPage
                      spread={nextSpread}
                      photos={halves(nextSpread.photos)[0]}
                      pageNo={index * 2 + 3}
                    />
                  ) : null}
                  {turn === "prev" && prevSpread ? (
                    <RightPage
                      spread={prevSpread}
                      photos={halves(prevSpread.photos)[1]}
                      pageNo={index * 2}
                    />
                  ) : null}
                </div>
              </div>
            )}

            <Rings />
          </div>
        </div>
      </div>

      {/* ── Turning the pages ── */}
      <div className="mt-12 flex items-center justify-center gap-5">
        <button
          type="button"
          onClick={() => go("prev")}
          disabled={index === 0}
          aria-label="Previous page"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-sand bg-white text-ink shadow-soft transition-colors hover:bg-cream-deep disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-white"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden />
        </button>

        <ol className="flex items-center gap-2.5">
          {spreads.map((s, i) => (
            <li key={s.title}>
              <span
                aria-current={i === index ? "true" : undefined}
                className={`block h-2.5 rounded-full transition-all duration-200 ${
                  i === index ? "w-7 bg-chai" : "w-2.5 bg-sand"
                }`}
              />
            </li>
          ))}
        </ol>

        <button
          type="button"
          onClick={() => go("next")}
          disabled={index === spreads.length - 1}
          aria-label="Next page"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-sand bg-white text-ink shadow-soft transition-colors hover:bg-cream-deep disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-white"
        >
          <ChevronRight className="h-5 w-5" aria-hidden />
        </button>
      </div>
    </div>
  );
}
