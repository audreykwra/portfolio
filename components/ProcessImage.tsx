"use client";

import { ImageIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";

// Supporting image for a "My Process" case-study section. Displays the image
// at its natural ratio with rounded corners, a soft border, and shadow. If the
// file is missing or fails to load, it shows a clean placeholder block stating
// the path to add (never a broken-image icon).
//
// `aspect` (a CSS aspect-ratio like "4 / 3") switches it to a fixed-size frame
// with the artwork centered inside it. Side-by-side pairs use this so both
// images occupy an identical box no matter how differently they are
// proportioned, instead of one towering over the other.
//
// `fit` decides what a differently-proportioned image does inside that frame:
// "contain" (the default) shows all of it and leaves bars, "cover" fills the
// frame edge to edge and crops the overflow.
//
// `stretch` lets the frame fill a parent whose height is already decided,
// instead of deriving its own from `aspect`. The scrapbook sizes every spread
// from the first one, so a photo there has to fit the room it is given. Where
// the parent height is auto — the stacked mobile layout — `aspect` still rules.
//
// `bare` drops the card entirely — no border, background, padding, or shadow —
// and rounds the artwork's own corners. For a phone screenshot, where the card
// reads as a second frame around something that already looks like a device,
// and for a photo that should read as a print rather than a framed picture. It
// fills its container, so constrain the width from the caller.
export default function ProcessImage({
  src,
  alt,
  aspect,
  fit = "contain",
  bare = false,
  stretch = false,
  imageStyle,
}: {
  src: string;
  alt: string;
  aspect?: string;
  fit?: "contain" | "cover";
  bare?: boolean;
  stretch?: boolean;
  imageStyle?: CSSProperties;
}) {
  const [failed, setFailed] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);
  const showImage = Boolean(src) && !failed;

  // The page is server-rendered, so a missing file's `error` event usually
  // fires before React hydrates and attaches `onError` below — which used to
  // leave a broken-image icon on screen forever. On mount, ask the element
  // whether it already finished loading with no pixels, and fall back then.
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, [src]);

  if (showImage && bare) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        onError={() => setFailed(true)}
        className="mx-auto w-full rounded-[2rem]"
      />
    );
  }

  if (showImage && aspect) {
    let frameClass =
      "flex w-full items-center justify-center overflow-hidden rounded-card border border-sand bg-white p-3 shadow-soft";
    let imageClass = "max-h-full max-w-full object-contain";
    // A cover fill leaves no bars to pad, so the frame hugs the artwork.
    if (fit === "cover") {
      frameClass =
        "w-full overflow-hidden rounded-card border border-sand bg-white shadow-soft";
      imageClass = "h-full w-full object-cover";
    }
    if (stretch) {
      frameClass = `h-full ${frameClass}`;
    }

    return (
      <div className={frameClass} style={{ aspectRatio: aspect }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          onError={() => setFailed(true)}
          className={imageClass}
          style={imageStyle}
        />
      </div>
    );
  }

  if (showImage) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        onError={() => setFailed(true)}
        className="w-full rounded-card border border-sand shadow-soft"
      />
    );
  }

  // The placeholder takes the same frame as the artwork would, so a missing file
  // never knocks a side-by-side pair out of alignment, and never reserves more
  // room than the real image will. The min-height is only for the unframed
  // case, where there is no ratio to give the box a size.
  const placeholderStyle: CSSProperties = {};
  if (aspect) {
    placeholderStyle.aspectRatio = aspect;
  }

  return (
    <div
      style={placeholderStyle}
      className={`flex w-full flex-col items-center justify-center gap-2 overflow-hidden rounded-card border border-sand bg-cream-deep p-6 text-center shadow-soft ${
        stretch ? "h-full" : ""
      } ${
        aspect ? "" : "min-h-[220px] p-8 md:min-h-[300px]"
      }`}
    >
      <ImageIcon className="h-10 w-10 text-ink/40" aria-hidden />
      <span className="text-sm font-bold text-ink/70">Add an image at</span>
      {/* font-sans overrides Tailwind preflight's monospace default on <code>,
          so placeholder text stays in the site's Nunito like everything else. */}
      <code className="break-all font-sans text-xs text-ink/60">{src}</code>
    </div>
  );
}
