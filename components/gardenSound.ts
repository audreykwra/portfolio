// ── The sound of the home page ──
// Leaves rustle and a few soft notes play while the bushes part, then birds sing
// around the garden door. Everything is generated here, so there are no audio
// files to download or license.

export type GardenSound = {
  // Resolves to whether sound is really playing: browsers refuse until the
  // visitor has clicked, tapped or pressed a key.
  play: () => Promise<boolean>;
  pause: () => void;
  // Follows the intro, so the sound stays in step with the picture.
  follow: (time: number, bushesGone: number) => void;
  close: () => void;
};

const VOLUME = 0.8;
const NOISE_SECONDS = 4;
const BUSHES_PART_AT = 2150;
const BIRDS_FADE_IN = 1500;
const FADE_OUT_MS = 350;
const START_LIMIT_MS = 3000;

// [when it plays in the intro (ms), pitch (Hz)]: a D major pentatonic rise, first
// under the title and again as the bushes open.
const NOTES: [number, number][] = [
  [450, 293.66],
  [700, 440],
  [950, 587.33],
  [2250, 369.99],
  [2550, 440],
  [2850, 587.33],
  [3200, 739.99],
  [3650, 880],
];

// Each call is a list of chirps: [start (s), length (s), from (Hz), to (Hz)].
const BIRD_CALLS: [number, number, number, number][][] = [
  [
    [0, 0.09, 3400, 4300],
    [0.16, 0.09, 3500, 4400],
    [0.32, 0.16, 4300, 3100],
  ],
  [
    [0, 0.22, 2900, 2500],
    [0.34, 0.3, 2500, 2750],
  ],
  [
    [0, 0.05, 4600, 3900],
    [0.09, 0.05, 4600, 3900],
    [0.18, 0.05, 4700, 3900],
    [0.27, 0.05, 4700, 3900],
    [0.36, 0.12, 4200, 4900],
  ],
  [
    [0, 0.14, 2600, 3300],
    [0.24, 0.2, 3300, 2700],
  ],
];

function between(low: number, high: number): number {
  return low + Math.random() * (high - low);
}

function clamp(value: number): number {
  return Math.max(0, Math.min(1, value));
}

// Hundreds of tiny ticks over a soft hiss: plain noise alone sounds like rain.
function leafNoise(context: BaseAudioContext): AudioBuffer {
  const rate = context.sampleRate;
  const length = rate * NOISE_SECONDS;
  const buffer = context.createBuffer(1, length, rate);
  const samples = buffer.getChannelData(0);
  for (let index = 0; index < length; index += 1) {
    samples[index] = between(-0.1, 0.1);
  }
  for (let tick = 0; tick < NOISE_SECONDS * 110; tick += 1) {
    const start = Math.floor(Math.random() * length);
    const size = Math.floor(rate * between(0.004, 0.03));
    const loudness = between(0.1, 0.7);
    for (let step = 0; step < size; step += 1) {
      // Wrapping round the end keeps the loop free of a click.
      samples[(start + step) % length] +=
        between(-1, 1) * loudness * (1 - step / size) ** 2;
    }
  }
  return buffer;
}

export function createGardenSound(): GardenSound {
  let context: AudioContext | null = null;
  let master: GainNode | null = null;
  let leaves: GainNode | null = null;
  let birds: GainNode | null = null;
  let birdTimer = 0;
  let pauseTimer = 0;
  let playing = false;
  let closed = false;
  let lastTime = Number.POSITIVE_INFINITY;

  function build(): AudioContext {
    const audio = new AudioContext();
    const output = audio.createGain();
    output.gain.value = 0;
    // Overlapping sounds must never clip into a harsh crackle.
    const limiter = audio.createDynamicsCompressor();
    output.connect(limiter);
    limiter.connect(audio.destination);

    const noise = audio.createBufferSource();
    noise.buffer = leafNoise(audio);
    noise.loop = true;

    const leafLow = audio.createBiquadFilter();
    leafLow.type = "highpass";
    leafLow.frequency.value = 1100;
    const leafHigh = audio.createBiquadFilter();
    leafHigh.type = "lowpass";
    leafHigh.frequency.value = 6500;
    leaves = audio.createGain();
    leaves.gain.value = 0;
    noise.connect(leafLow);
    leafLow.connect(leafHigh);
    leafHigh.connect(leaves);
    leaves.connect(output);

    noise.start();

    birds = audio.createGain();
    birds.gain.value = 0;
    birds.connect(output);
    // A faint, darker echo sets the birds back among the trees.
    const echo = audio.createDelay(1);
    echo.delayTime.value = 0.31;
    const echoTone = audio.createBiquadFilter();
    echoTone.type = "lowpass";
    echoTone.frequency.value = 2400;
    const echoLevel = audio.createGain();
    echoLevel.gain.value = 0.32;
    birds.connect(echo);
    echo.connect(echoTone);
    echoTone.connect(echoLevel);
    echoLevel.connect(echo);
    echoLevel.connect(output);

    context = audio;
    master = output;
    return audio;
  }

  const levels = new Map<GainNode, number>();

  // Called on every frame, so repeats are dropped: restarting a fade 60 times a
  // second can be heard as a faint buzz.
  function glide(node: GainNode | null, value: number, seconds: number) {
    if (context && node && levels.get(node) !== value) {
      levels.set(node, value);
      node.gain.setTargetAtTime(value, context.currentTime, seconds);
    }
  }

  function ringNote(pitch: number) {
    if (!context || !master) {
      return;
    }
    const now = context.currentTime;
    // The quieter octave above gives it the shimmer of a plucked harp.
    for (const [multiple, loudness] of [
      [1, 0.09],
      [2, 0.025],
    ]) {
      const tone = context.createOscillator();
      const gain = context.createGain();
      tone.frequency.value = pitch * multiple;
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(loudness, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.4);
      tone.connect(gain);
      gain.connect(master);
      tone.start(now);
      tone.stop(now + 2.5);
    }
  }

  function singOnce() {
    if (!context || !birds) {
      return;
    }
    const call = BIRD_CALLS[Math.floor(Math.random() * BIRD_CALLS.length)];
    const pitch = between(0.72, 0.9);
    const loudness = between(0.035, 0.08);
    const place = context.createStereoPanner();
    place.pan.value = between(-0.8, 0.8);
    place.connect(birds);
    const now = context.currentTime + 0.02;
    for (const [start, length, from, to] of call) {
      const tone = context.createOscillator();
      const gain = context.createGain();
      const begins = now + start;
      const ends = begins + length;
      tone.frequency.setValueAtTime(from * pitch, begins);
      tone.frequency.exponentialRampToValueAtTime(to * pitch, ends);
      gain.gain.setValueAtTime(0, begins);
      gain.gain.linearRampToValueAtTime(loudness, begins + length * 0.45);
      gain.gain.linearRampToValueAtTime(0, ends);
      tone.connect(gain);
      gain.connect(place);
      tone.start(begins);
      tone.stop(ends);
    }
  }

  function keepSinging() {
    window.clearTimeout(birdTimer);
    birdTimer = window.setTimeout(() => {
      singOnce();
      keepSinging();
    }, between(1600, 3800));
  }

  // The intro stops while the tab is hidden, so its sound has to stop as well.
  function onVisibility() {
    if (!context || !playing) {
      return;
    }
    if (document.hidden) {
      window.clearTimeout(birdTimer);
      void context.suspend();
      return;
    }
    void context.resume();
    keepSinging();
  }
  document.addEventListener("visibilitychange", onVisibility);

  return {
    async play() {
      window.clearTimeout(pauseTimer);
      const audio = context ?? build();
      // A blocked resume() stays pending instead of failing, so stop waiting at some
      // point. Waking the speakers can take over half a second, though, and giving
      // up before that made the first click look ignored.
      await Promise.race([
        // Leaving the page closes the audio, which rejects a resume still waiting.
        audio.resume().catch(() => undefined),
        new Promise((resolve) => window.setTimeout(resolve, START_LIMIT_MS)),
      ]);
      if (closed || audio.state !== "running") {
        return false;
      }
      if (!playing) {
        playing = true;
        glide(master, VOLUME, 0.25);
        keepSinging();
      }
      return true;
    },
    pause() {
      playing = false;
      window.clearTimeout(birdTimer);
      glide(master, 0, 0.08);
      pauseTimer = window.setTimeout(() => void context?.suspend(), FADE_OUT_MS);
    },
    follow(time, bushesGone) {
      const parting = clamp((time - BUSHES_PART_AT) / 700);
      const settling = 1 - clamp((time - bushesGone + 900) / 1100);
      const inGarden = clamp((time - bushesGone + BIRDS_FADE_IN) / BIRDS_FADE_IN);
      if (playing) {
        glide(leaves, (0.05 + 0.4 * parting) * settling, 0.08);
        glide(birds, inGarden, 0.2);
        for (const [at, pitch] of NOTES) {
          if (lastTime < at && time >= at) {
            ringNote(pitch);
          }
        }
      }
      lastTime = time;
    },
    close() {
      closed = true;
      playing = false;
      window.clearTimeout(birdTimer);
      window.clearTimeout(pauseTimer);
      document.removeEventListener("visibilitychange", onVisibility);
      glide(master, 0, 0.08);
      const audio = context;
      window.setTimeout(() => void audio?.close(), FADE_OUT_MS);
    },
  };
}
