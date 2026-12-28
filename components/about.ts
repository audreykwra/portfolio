// ════════════════════════════════════════════════════════════════════
//  EDIT YOUR ABOUT PAGE HERE  ← single source of truth for /about
//  Journey milestones live in components/JourneySection.tsx, and the light
//  copies of the photos in components/garden.ts.
// ════════════════════════════════════════════════════════════════════

// ── Hero ──
export const aboutHero = {
  // The headline. Wrap words in *asterisks* to set them in the accent colour,
  // the same way the project hero headlines do.
  headline:
    "I'm Audrey, a UX/Product Designer who turns *research* into things people can actually *use*.",
  // The paragraph under it.
  intro:
    "I combine research, product thinking, visual design, and front-end implementation to create thoughtful digital experiences — especially the part where a messy problem finally turns into something someone can hold.",
  ctaLabel: "View My Work",
  // The roles beside the "How I've Grown" heading.
  roles: [
    "UI/UX Designer",
    "Graphic Designer",
    "Product Designer",
    "UX Researcher",
    "Digital Marketing",
    "Front-End Developer",
  ],
};

// ── Life in Full Bloom ──
// One entry per row of photos. `photos` are slots: drop files at those
// paths and they appear; until then each shows its own placeholder.
//
// The captions below are prompts, not facts. Replace them with your own
// before this page goes public.
export type ScrapbookPhoto = {
  src: string;
  alt: string;
  caption: string;
};

export type ScrapbookSpread = {
  photos: ScrapbookPhoto[];
};

export const scrapbook: ScrapbookSpread[] = [
  {
    photos: [
      {
        src: "/images/about/scrapbook/kenzo.jpg",
        alt: "Kenzo",
        caption: "My lovely dog, Kenzo",
      },
      {
        src: "/images/about/scrapbook/hobby.jpg",
        alt: "A hobby of mine",
        caption: "Let's watch broadways!",
      },
      {
        src: "/images/about/scrapbook/finland.webp",
        alt: "Finland",
        caption: "Dream Destination - Finland!!",
      },
    ],
  },
  {
    photos: [
      {
        src: "/images/about/scrapbook/travel-2.webp",
        alt: "On my travels",
        caption: "Last summer trip: Japan!<3",
      },
      {
        src: "/images/about/scrapbook/boston.jpg",
        alt: "Boston",
        caption: "Boston, I'll visit you over and over <3",
      },
      {
        src: "/images/about/scrapbook/tacos.jpg",
        alt: "A plate of tacos",
        caption: "Love Mexican food, especially tacos!!",
      },
      {
        src: "/images/about/scrapbook/bowl.jpg",
        alt: "A rice bowl",
        caption: "Love Love Love!! Japanese Food <3",
      },
    ],
  },
];
