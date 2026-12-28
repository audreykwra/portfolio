// ── The home intro, drawn on canvas ──
// Two bushes cover the screen, the title rests on them and splits, the bushes
// part, the garden door swings open and the headline arrives. Every timing,
// easing and position is copied from the Stage class in garden-handoff/home.html.
// Unlike the reference it does not loop: the intro plays once and the open door
// stays. Without the intro, the page starts at that open door.

export type HeroElements = {
  root: HTMLElement;
  nav: HTMLElement;
  sceneCanvas: HTMLCanvasElement;
  bushCanvas: HTMLCanvasElement;
  title: HTMLElement;
  titleFirst: HTMLElement;
  titleSecond: HTMLElement;
  shade: HTMLElement;
  headline: HTMLElement;
  text: HTMLElement;
  action: HTMLElement;
  cover: HTMLElement;
};

export type HeroStage = {
  // Starts the walk. False means the caller should open the Work page directly.
  walk: () => boolean;
  stop: () => void;
};

const IMAGES = "/images/garden";
const BUSH_END = 5000;
// The door starts opening while the bushes are still parting.
const HERO_START = BUSH_END - 1500;
const BUSH_PART = 1500;
// The title is resting on closed bushes here: the one moment the intro can wait
// for the door frames without looking stuck halfway through a movement.
const HOLD_FOR_DOOR = 2100;
const COVER_LIFT = 450;
const HERO_SETTLED = 4350;
const HERO_RESTING = 4400;
const DOOR_FRAMES = 40;
const WALK_FRAMES = 24;
const WALK_FRAMES_PER_SHEET = 16;
const WALK_END = 2500;
// Only reached if the Work page never opens; the hero then comes back.
const WALK_GIVE_UP = 10000;

function clamp(value: number): number {
  return Math.max(0, Math.min(1, value));
}

function ease(value: number): number {
  const x = clamp(value);
  return x * x * (3 - 2 * x);
}

function span(time: number, from: number, to: number): number {
  return clamp((time - from) / (to - from));
}

// The frame sheets are up to 4800px wide. An <img> is unpacked on the main thread
// the first time it is drawn, which froze the intro for up to half a second; a
// bitmap is unpacked in the background instead.
async function loadImage(name: string): Promise<ImageBitmap | null> {
  try {
    const response = await fetch(`${IMAGES}/${name}.webp`);
    if (!response.ok) {
      return null;
    }
    return await createImageBitmap(await response.blob());
  } catch {
    return null;
  }
}

// Drawing any part of a sheet sends all of it to the graphics chip, which stalled
// the first step through the door. Single frames are small enough to go unnoticed.
async function cutFrames(
  sheet: ImageBitmap,
  columns: number,
  count: number,
  width: number,
  height: number,
): Promise<ImageBitmap[]> {
  const frames: ImageBitmap[] = [];
  for (let index = 0; index < count; index += 1) {
    frames.push(
      await createImageBitmap(
        sheet,
        (index % columns) * width,
        Math.floor(index / columns) * height,
        width,
        height,
      ),
    );
    // A pause per frame, so the cutting never holds up the animation.
    await new Promise((resolve) => requestAnimationFrame(resolve));
  }
  sheet.close();
  return frames;
}

function darken(image: ImageBitmap): HTMLCanvasElement | null {
  const canvas = document.createElement("canvas");
  canvas.width = image.width;
  canvas.height = image.height;
  const context = canvas.getContext("2d");
  if (!context) {
    return null;
  }
  context.drawImage(image, 0, 0);
  context.globalCompositeOperation = "source-atop";
  context.fillStyle = "rgba(8,26,13,.5)";
  context.fillRect(0, 0, canvas.width, canvas.height);
  return canvas;
}

export function startHeroStage(
  elements: HeroElements,
  onWalkedThrough: () => void,
  onTime: (time: number, bushesGone: number) => void,
  playIntro: boolean,
  onIntroSeen: () => void,
): HeroStage {
  const { root, cover } = elements;
  const scene = elements.sceneCanvas.getContext("2d");
  const bush = elements.bushCanvas.getContext("2d");

  let stopped = false;
  let running = false;
  let frameRequest = 0;
  let startedAt = 0;
  let coveredAt = 0;
  let introSeen = !playIntro;
  let walkStartedAt = 0;
  let walkedThrough = false;
  let bushes: ImageBitmap[] = [];
  let darkBushes: CanvasImageSource[] = [];
  let doorFrames: ImageBitmap[] = [];
  let walkFrames: ImageBitmap[] = [];

  // Bitmaps hold tens of megabytes until closed, so leaving the page frees them.
  function release(bitmaps: ImageBitmap[]) {
    bitmaps.forEach((bitmap) => bitmap.close());
  }

  // The reference shows the cover by script alone, so the CSS failsafe has to be
  // switched off first: a running animation would override these inline values.
  cover.style.animation = "none";
  cover.style.opacity = "1";

  function reveal(element: HTMLElement, amount: number, offset = 18) {
    element.style.opacity = String(amount);
    element.style.transform = `translateY(${(1 - amount) * offset}px)`;
    element.style.visibility = "hidden";
    if (amount > 0) {
      element.style.visibility = "visible";
    }
  }

  function drawTitle(time: number) {
    const rise = ease(span(time, 350, 1050));
    const split = ease(span(time, 2150, 3500));
    const opacity = rise * (1 - ease(span(time, 2250, 2950)));
    if (opacity <= 0) {
      elements.title.style.display = "none";
      return;
    }
    const drift = split * root.clientWidth * 0.3;
    elements.title.style.display = "flex";
    elements.title.style.opacity = String(opacity);
    elements.titleFirst.style.transform = `translate(${-drift}px,${(1 - rise) * 22}px) rotate(${-split * 4}deg)`;
    elements.titleSecond.style.transform = `translate(${drift}px,${(1 - rise) * 34}px) rotate(${split * 4}deg)`;
  }

  function drawBushes(time: number) {
    if (!bush) {
      return;
    }
    const canvas = elements.bushCanvas;
    const density = Math.min(window.devicePixelRatio || 1, 1.5);
    const width = Math.round(canvas.clientWidth * density);
    const height = Math.round(canvas.clientHeight * density);
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    bush.setTransform(1, 0, 0, 1, 0, 0);
    bush.clearRect(0, 0, width, height);
    const dim = 1 - ease(span(time, BUSH_PART + 900, BUSH_PART + 2500));
    if (dim > 0) {
      bush.fillStyle = `rgba(10,28,15,${dim})`;
      bush.fillRect(0, 0, width, height);
    }

    const bushHeight = Math.max(height * 1.16, (width * 0.7 * 1240) / 1040);
    const bushWidth = (bushHeight * 1040) / 1240;
    // The pair behind opens a beat after the pair in front.
    const layers = [
      { images: darkBushes, wait: 1150, swap: 1, size: 0.94 },
      { images: bushes, wait: 650, swap: 0, size: 1 },
    ];
    for (const { images, wait, swap, size } of layers) {
      for (const side of [-1, 1]) {
        const from = BUSH_PART + wait;
        const open = ease(span(time, from, from + 2150));
        const rustle =
          Math.sin(time / 95 + side) * 0.007 * Math.sin(Math.PI * open) +
          Math.sin(time / 800 + side + wait) * 0.004;
        const zoom = size * (1 + 0.4 * open);
        const reach =
          width * (0.5 - 0.17) - open * (width * 0.4 + bushWidth * 0.32);
        let originX = width;
        let imageIndex = 1 ^ swap;
        if (side < 0) {
          originX = 0;
          imageIndex = swap;
        }
        bush.setTransform(-side, 0, 0, 1, originX, height * (0.5 + swap * 0.03));
        bush.translate(reach, height * 0.6);
        bush.rotate(-open * 0.1 + rustle);
        bush.scale(zoom, zoom);
        bush.drawImage(
          images[imageIndex],
          -bushWidth * 0.67,
          -height * 0.6 - bushHeight / 2,
          bushWidth,
          bushHeight,
        );
      }
    }
  }

  function drawOpening(time: number) {
    if (time >= BUSH_END) {
      elements.bushCanvas.style.display = "none";
      elements.title.style.display = "none";
      elements.nav.style.opacity = "";
      return;
    }
    elements.bushCanvas.style.display = "block";
    elements.nav.style.opacity = String(ease(span(time, BUSH_END - 700, BUSH_END)));
    drawTitle(time);
    drawBushes(time);
  }

  function drawDoorFrame(index: number) {
    if (!scene || !doorFrames.length) {
      return;
    }
    scene.drawImage(doorFrames[index], 880, 200, 600, 800);
  }

  function drawHero(time: number) {
    if (!scene) {
      return;
    }
    scene.globalAlpha = 1;
    scene.clearRect(0, 0, 1600, 1000);
    if (time < 2400) {
      const position = ease(span(time, 700, 2200)) * 13;
      const index = Math.floor(position);
      drawDoorFrame(index);
      if (index < 13 && position > index) {
        scene.globalAlpha = position - index;
        drawDoorFrame(index + 1);
      }
    } else {
      drawDoorFrame(14 + Math.round(25 * span(time, 2650, 4350)));
    }
    elements.shade.style.opacity = String(ease(span(time, 3000, 3900)));
    reveal(elements.headline, ease(span(time, 3200, 4000)));
    reveal(elements.text, ease(span(time, 3700, 4400)));
    reveal(elements.action, ease(span(time, 4000, 4700)));
  }

  function drawWalkFrame(index: number) {
    if (!scene) {
      return;
    }
    scene.drawImage(walkFrames[index], 0, 0, 1600, 1000);
  }

  function drawWalk(time: number) {
    if (!scene) {
      return;
    }
    const position = span(time, 150, WALK_END) * (WALK_FRAMES - 1);
    const index = Math.floor(position);
    scene.globalAlpha = 1;
    drawWalkFrame(index);
    if (index < WALK_FRAMES - 1 && position > index) {
      scene.globalAlpha = position - index;
      drawWalkFrame(index + 1);
    }
    scene.globalAlpha = 1;
    const leaving = 1 - ease(span(time, 0, 450));
    reveal(elements.headline, leaving, -10);
    reveal(elements.text, leaving, -10);
    reveal(elements.action, leaving, -10);
    elements.shade.style.opacity = String(leaving);
    cover.style.opacity = String(ease(span(time, 2050, WALK_END)));
    if (time > WALK_END && !walkedThrough) {
      walkedThrough = true;
      onWalkedThrough();
    }
    if (time > WALK_GIVE_UP) {
      showOpenDoor();
    }
  }

  function play() {
    startedAt = performance.now();
    coveredAt = startedAt;
    walkStartedAt = 0;
    walkedThrough = false;
  }

  function showOpenDoor() {
    play();
    startedAt -= HERO_START + HERO_RESTING;
  }

  function tick(now: number) {
    if (stopped) {
      return;
    }
    frameRequest = requestAnimationFrame(tick);
    if (playIntro && !doorFrames.length && now - startedAt > HOLD_FOR_DOOR) {
      startedAt = now - HOLD_FOR_DOOR;
    }
    const time = now - startedAt;
    cover.style.opacity = String(1 - span(now - coveredAt, 0, COVER_LIFT));
    if (!introSeen && time >= BUSH_END) {
      introSeen = true;
      onIntroSeen();
    }
    onTime(time, BUSH_END);
    drawOpening(time);
    const heroTime = Math.max(0, time - HERO_START);
    if (walkStartedAt) {
      drawWalk(heroTime - walkStartedAt);
    } else {
      drawHero(heroTime);
    }
  }

  // Leaves the still picture and text exactly as the page was first served.
  function showFinishedHero() {
    running = false;
    cancelAnimationFrame(frameRequest);
    clearStyles();
    cover.style.animation = "none";
    cover.style.opacity = "0";
    onTime(HERO_START + HERO_RESTING, BUSH_END);
    if (scene) {
      scene.clearRect(0, 0, 1600, 1000);
    }
  }

  function clearStyles() {
    Object.values(elements).forEach((element) => {
      if (element !== root) {
        element.removeAttribute("style");
      }
    });
  }

  async function loadWalk() {
    const [first, second] = await Promise.all([
      loadImage("hero-walk-frames-1"),
      loadImage("hero-walk-frames-2"),
    ]);
    if (!first || !second) {
      release([first, second].filter((sheet): sheet is ImageBitmap => sheet !== null));
      return;
    }
    const rest = WALK_FRAMES - WALK_FRAMES_PER_SHEET;
    walkFrames = [
      ...(await cutFrames(first, 4, WALK_FRAMES_PER_SHEET, 1120, 700)),
      ...(await cutFrames(second, 4, rest, 1120, 700)),
    ];
    if (stopped) {
      release(walkFrames);
    }
  }

  async function begin() {
    if (!playIntro) {
      if (!scene) {
        showFinishedHero();
        return;
      }
      // The still picture already shows the open door, so only the walk is loaded.
      running = true;
      showOpenDoor();
      frameRequest = requestAnimationFrame(tick);
      await loadWalk();
      return;
    }
    // Largest files last: bushes, then the door, then the walk.
    const twigs = await Promise.all([loadImage("bush-1"), loadImage("bush-2")]);
    const loaded = twigs.filter((twig): twig is ImageBitmap => twig !== null);
    if (stopped) {
      release(loaded);
      return;
    }
    const dark = loaded
      .map(darken)
      .filter((twig): twig is HTMLCanvasElement => twig !== null);
    if (loaded.length < 2 || dark.length < 2 || !scene || !bush) {
      showFinishedHero();
      return;
    }
    bushes = loaded;
    darkBushes = dark;
    running = true;
    play();
    frameRequest = requestAnimationFrame(tick);

    const door = await loadImage("hero-door-opening-frames");
    if (!door) {
      if (!stopped) {
        showFinishedHero();
      }
      return;
    }
    doorFrames = await cutFrames(door, 8, DOOR_FRAMES, 600, 800);
    if (stopped) {
      release(doorFrames);
      return;
    }

    await loadWalk();
  }

  void begin();

  return {
    walk() {
      if (!running || walkFrames.length < WALK_FRAMES) {
        return false;
      }
      const time = performance.now() - startedAt - HERO_START;
      // The door is still swinging, or the walk has begun: ignore the click.
      if (!walkStartedAt && time >= HERO_SETTLED) {
        walkStartedAt = time;
      }
      return true;
    },
    stop() {
      stopped = true;
      cancelAnimationFrame(frameRequest);
      release([...bushes, ...doorFrames, ...walkFrames]);
      clearStyles();
    },
  };
}
