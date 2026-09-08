"use client";

import { UserRound } from "lucide-react";
import {
  motion,
  useMotionValue,
  useSpring,
  animate,
  type PanInfo,
} from "framer-motion";

// ── Edit your ID badge details here ──
const badge = {
  name: "Audrey Kowara",
  role: "UX/Product Designer",
  tags: ["UX Research", "Product Design", "Graphic Design"],
  // The profile photo. Drop a file at public/images/profile-placeholder.jpg
  // to replace the colored placeholder below.
  photo: "/images/profile-placeholder.jpg",
  passLabel: "PORTFOLIO PASS",
  passId: "DESIGNER · 2026",
};

export default function IDCard() {
  // The whole lanyard swings like a pendulum around its TOP anchor, so the
  // rope always stays "attached" no matter how you drag the card.
  const rotateRaw = useMotionValue(0);
  const rotate = useSpring(rotateRaw, { stiffness: 120, damping: 14 });

  function handleDrag(_e: unknown, info: PanInfo) {
    // turn horizontal drag distance into a gentle tilt (clamped)
    const next = Math.max(-14, Math.min(14, info.offset.x * 0.12));
    rotateRaw.set(next);
  }

  function handleDragEnd() {
    // spring back to hanging straight
    animate(rotateRaw, 0, { type: "spring", stiffness: 120, damping: 10 });
  }

  return (
    <div className="flex flex-col items-center">
      <motion.div
        // origin at the TOP center makes it swing like something on a string
        style={{ rotate, originX: 0.5, originY: 0 }}
        drag
        // lock actual movement to 0 — we only read the drag to compute rotation
        dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
        dragElastic={0}
        onDrag={handleDrag}
        onDragEnd={handleDragEnd}
        whileTap={{ cursor: "grabbing" }}
        className="flex cursor-grab flex-col items-center"
      >
        {/* ── Lanyard rope ──
            On desktop this is tall so the rope reaches the very top of the hero
            (near the navbar). Adjust these heights to lengthen/shorten the rope. */}
        <div className="h-32 w-1.5 rounded-full bg-cherry sm:h-40 md:h-64" />
        {/* metal clip */}
        <div className="-mt-1 h-4 w-7 rounded-md border-2 border-ink/30 bg-sand" />

        {/* ── The badge ── */}
        <div className="w-64 select-none rounded-card border border-sand bg-white p-5 shadow-lift sm:w-72">
          {/* hole punch for the lanyard */}
          <div className="mx-auto mb-4 h-3 w-16 rounded-full bg-ink/15" />

          {/* photo placeholder — replace this block with an <img> when ready */}
          <div className="mb-4 flex aspect-square w-full items-center justify-center rounded-2xl bg-gradient-to-br from-sky-soft to-sky shadow-inner">
            <UserRound className="h-16 w-16 text-white/80" aria-hidden />
          </div>
          {/* When you add a real photo, swap the div above for:
              <img src={badge.photo} alt={badge.name}
                   className="mb-4 aspect-square w-full rounded-2xl object-cover" /> */}

          <div className="text-center">
            <p className="font-hand text-3xl font-bold leading-none text-ink">
              {badge.name}
            </p>
            <p className="mt-1 text-sm font-semibold text-ink/70">
              {badge.role}
            </p>
          </div>

          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {badge.tags.map((tag) => (
              <span key={tag} className="tag text-xs">
                {tag}
              </span>
            ))}
          </div>

          {/* designer ID strip */}
          <div className="mt-5 flex items-center justify-between rounded-xl bg-ink px-3 py-2 text-white">
            <span className="text-[10px] font-bold tracking-widest">
              {badge.passLabel}
            </span>
            <span className="text-[10px] font-semibold text-sunshine">
              {badge.passId}
            </span>
          </div>
        </div>
      </motion.div>

      <p className="mt-4 font-hand text-lg text-ink/60">psst, drag me!</p>
    </div>
  );
}
