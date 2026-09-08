// ════════════════════════════════════════════════════════════════════
//  EDIT YOUR ABOUT PAGE HERE  ← single source of truth for /about
//  The components (AboutHero, JourneyCards, Scrapbook) read from this
//  file, so copy and photos change here rather than in the markup.
//
//  Journey milestones live in components/JourneySection.tsx, which is
//  where they already were.
// ════════════════════════════════════════════════════════════════════

// ── Hero ──
export const aboutHero = {
  // Handwritten accent above the headline.
  script: "hello – pull up a spot",
  // The headline. Wrap words in *asterisks* to set them in the accent colour,
  // the same way the project hero headlines do.
  headline:
    "I'm Audrey, a UX/Product Designer who turns *research* into things people can actually *use*.",
  // The paragraph under it.
  intro:
    "I combine research, product thinking, visual design, and front-end implementation to create thoughtful digital experiences — especially the part where a messy problem finally turns into something someone can hold.",
  ctaLabel: "View My Work",
  ctaHref: "/#work",
  // Drop a photo here. Until the file exists the page shows a labelled
  // placeholder rather than a broken image.
  photo: "/images/about/portrait.jpg",
  photoAlt: "Audrey Kowara",
  // The repeating strip along the bottom of the hero.
  marquee: "Research · Product Thinking · Visual Design · Front-End",
};

// ── Life Outside Work ──
// One entry per scrapbook spread. `photos` are slots: drop files at those
// paths and they appear; until then each shows its own placeholder.
//
// The captions below are prompts, not facts. Replace them with your own
// before this page goes public.
export type ScrapbookPhoto = {
  src: string;
  alt: string;
  caption: string;
  cropScale?: number;
  // Which page of the spread this one is taped to. Omit it and the photos are
  // simply dealt evenly, first half left and the rest right.
  page?: "left" | "right";
  // Degrees of tilt, so the photos sit on the page like taped-in prints.
  tilt: number;
  tape: "chai" | "pink" | "sky" | "sunshine";
};

export type ScrapbookSpread = {
  title: string;
  photos: ScrapbookPhoto[];
};

export const scrapbook: ScrapbookSpread[] = [
  {
    title: "Away From The Screen",
    photos: [
      {
        src: "/images/about/scrapbook/kenzo.jpg",
        alt: "Kenzo",
        caption: "My lovely dog, Kenzo",
        page: "left",
        tilt: -3,
        tape: "chai",
      },
      {
        src: "/images/about/scrapbook/hobby.jpg",
        alt: "A hobby of mine",
        caption: "Let's watch broadways!",
        page: "left",
        tilt: 2.5,
        tape: "pink",
      },
      {
        src: "/images/about/scrapbook/cooking.webp",
        alt: "Cooking",
        cropScale: 1.16,
        caption: "I love to cook!",
        page: "right",
        tilt: -1.5,
        tape: "sky",
      },
      {
        src: "/images/about/scrapbook/surabaya.jpeg",
        alt: "Surabaya",
        caption: "My Hometown",
        page: "right",
        tilt: 2.5,
        tape: "pink",
      },
    ],
  },
  {
    title: "Places I Love",
    photos: [
      {
        src: "/images/about/scrapbook/finland.webp",
        alt: "Finland",
        caption: "Dream Destination - Finland!!",
        page: "left",
        tilt: -2,
        tape: "sunshine",
      },
      {
        src: "/images/about/scrapbook/travel-2.webp",
        alt: "On my travels",
        caption: "Last summer trip: Japan!<3",
        page: "right",
        tilt: 3,
        tape: "chai",
      },
      {
        src: "/images/about/scrapbook/boston.jpg",
        alt: "Boston",
        caption: "Boston, I'll visit you over and over <3",
        page: "right",
        tilt: 1.5,
        tape: "pink",
      },
    ],
  },
  {
    title: "Yummy in My Belly",
    photos: [
      {
        src: "/images/about/scrapbook/tacos.jpg",
        alt: "A plate of tacos",
        caption: "Love Mexican food, especially tacos!!",
        page: "left",
        tilt: -2.5,
        tape: "sky",
      },
      {
        src: "/images/about/scrapbook/donuts.jpg",
        alt: "A box of donuts",
        caption: "Always carve for glazed donuts!!",
        page: "left",
        tilt: 2,
        tape: "sunshine",
      },
      {
        src: "/images/about/scrapbook/bowl.jpg",
        alt: "A rice bowl",
        caption: "Love Love Love!! Japanese Food <3",
        page: "right",
        tilt: -1.5,
        tape: "chai",
      },
      {
        src: "/images/about/scrapbook/taiwan-dessert.jpg",
        alt: "A Taiwanese dessert",
        caption: "Always down for this dessert!",
        page: "right",
        tilt: 2.5,
        tape: "pink",
      },
    ],
  },
];
