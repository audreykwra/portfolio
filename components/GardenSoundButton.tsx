"use client";

import { useEffect, useRef, useState, type MutableRefObject } from "react";
import { createGardenSound, type GardenSound } from "@/components/gardenSound";

// ── The sound switch on the home page ──
// Sound starts by itself where the browser allows it, and otherwise on the first
// click, tap or key press. Turning it off is remembered.

const STORAGE_KEY = "garden-sound";

function remember(value: "on" | "off") {
  try {
    window.localStorage.setItem(STORAGE_KEY, value);
  } catch {
    // Private windows can refuse storage; the switch still works for this visit.
  }
}

function wasTurnedOff(): boolean {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "off";
  } catch {
    return false;
  }
}

export default function GardenSoundButton({
  soundRef,
}: {
  soundRef: MutableRefObject<GardenSound | null>;
}) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [available, setAvailable] = useState(false);
  const [on, setOn] = useState(false);

  useEffect(() => {
    // With reduced motion there is no intro for the sound to follow.
    if (
      typeof AudioContext === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const sound = createGardenSound();
    soundRef.current = sound;
    setAvailable(true);

    const gestures = ["pointerup", "keydown"] as const;
    const stopListening = () => {
      gestures.forEach((name) => window.removeEventListener(name, onGesture));
    };
    const start = async () => {
      if (await sound.play()) {
        stopListening();
        setOn(true);
      }
    };
    const onGesture = (event: Event) => {
      // The switch handles its own clicks; reacting here too would undo them.
      if (event.target instanceof Node && buttonRef.current?.contains(event.target)) {
        stopListening();
        return;
      }
      void start();
    };
    if (!wasTurnedOff()) {
      gestures.forEach((name) => window.addEventListener(name, onGesture));
      void start();
    }
    return () => {
      stopListening();
      soundRef.current = null;
      sound.close();
    };
  }, [soundRef]);

  const toggle = async () => {
    const sound = soundRef.current;
    if (!sound) {
      return;
    }
    if (on) {
      sound.pause();
      setOn(false);
      remember("off");
      return;
    }
    setOn(await sound.play());
    remember("on");
  };

  if (!available) {
    return null;
  }
  let label = "Turn Sound On";
  if (on) {
    label = "Turn Sound Off";
  }
  return (
    <button
      type="button"
      className="snd"
      ref={buttonRef}
      onClick={toggle}
      aria-label={label}
      title={label}
    >
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        <path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor" />
        {on && <path d="M15 9a4.2 4.2 0 0 1 0 6M17.6 6.4a8 8 0 0 1 0 11.2" />}
        {!on && <path d="m15.5 9.5 5 5m0-5-5 5" />}
      </svg>
    </button>
  );
}
