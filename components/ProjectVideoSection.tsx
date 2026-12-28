"use client";

import { Clapperboard, Volume2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";

// ── Product video section ──
// Autoplays, loops, muted, inline — rounded with a soft border/shadow.
// If the file at `src` is missing or fails to load, a clean "Product video
// coming soon" placeholder is shown instead of a broken video UI.
// The video path lives on each project as `video` in components/projects.ts.
export default function ProjectVideoSection({
  src,
  hasAudio,
}: {
  src?: string;
  hasAudio?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const showVideo = Boolean(src) && !failed;

  // The page is server-rendered, so a missing file's `error` event usually
  // fires before React hydrates and attaches `onError` below, leaving a broken
  // video element instead of the placeholder. On mount, ask the element whether
  // it already gave up on its source. A video that was only just added to the
  // page (after unlocking, or following a link) also says "no source" until the
  // browser starts on it, so only a recorded error counts.
  useEffect(() => {
    if (videoRef.current?.error) {
      setFailed(true);
    }
  }, [src]);

  // A project with no `video` at all has no demo to record, so there is nothing
  // to promise — the whole section is dropped. The placeholder below is only for
  // a project whose recording is named but not in place yet.
  if (!src) {
    return null;
  }

  return (
    <section className="mt-16 md:mt-20">
      <div className="relative overflow-hidden rounded-card border border-sand shadow-lift">
        {showVideo ? (
          <video
            ref={videoRef}
            src={src}
            // Every recording autoplays muted, so nobody is startled by sound
            // they did not ask for. A narrated one also gets controls, so the
            // volume is theirs to raise, and does not loop, because a
            // three-minute walkthrough restarting on its own is not ambient.
            autoPlay
            muted
            loop={!hasAudio}
            controls={hasAudio}
            playsInline
            onError={() => setFailed(true)}
            // No forced aspect ratio and no object-fit: the recording fills the
            // card's width and takes its natural height, so nothing is ever
            // cropped or letterboxed, whatever shape the capture is.
            className="block h-auto w-full bg-ink/5"
          />
        ) : (
          // Clean placeholder — no broken-video icon.
          <div className="flex aspect-video w-full flex-col items-center justify-center gap-3 bg-sky-soft text-center text-ink/70">
            <Clapperboard className="h-12 w-12 text-ink/40" aria-hidden />
            <span className="text-lg font-bold">Product video coming soon</span>
            {/* font-sans overrides Tailwind preflight's monospace default on
                <code>, keeping placeholder text in the site's Nunito. */}
            <code className="font-sans text-xs text-ink/50">{src}</code>
          </div>
        )}
      </div>

      {showVideo && hasAudio && (
        <p className="mt-3 flex items-center justify-center gap-2 text-sm italic text-ink/50">
          <Volume2 className="h-4 w-4 flex-none not-italic" aria-hidden />
          This walkthrough has audio. It starts muted, so turn the volume up in
          the player to hear it.
        </p>
      )}
    </section>
  );
}
