"use client";

import { ImageIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";

// Shows a project image, or a clean placeholder block (never a broken-image
// icon) when the file at `src` doesn't exist yet. The placeholder tells you
// exactly which path to drop the image at. Used by both the project cards
// and the project detail pages.
export default function ProjectImage({
  src,
  alt,
  blockClass,
}: {
  src: string;
  alt: string;
  blockClass: string; // background color of the image block (per-accent)
}) {
  const [imgError, setImgError] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);
  const showImage = src && !imgError;

  // A missing file's `error` event fires before hydration attaches `onError`
  // below, so also check on mount whether the element finished with no pixels.
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) setImgError(true);
  }, [src]);

  return (
    <div
      className={`relative aspect-[4/3] overflow-hidden rounded-3xl border border-sand shadow-soft ${blockClass}`}
    >
      {showImage ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          onError={() => setImgError(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 px-4 text-center text-ink/70">
          <ImageIcon className="h-10 w-10 text-ink/40" aria-hidden />
          <span className="text-sm font-bold">
            Add an image at
            <br />
            {/* font-sans overrides Tailwind preflight's monospace default on
                <code>, keeping placeholder text in the site's Nunito. */}
            <code className="font-sans text-xs">{src}</code>
          </span>
        </div>
      )}
    </div>
  );
}
