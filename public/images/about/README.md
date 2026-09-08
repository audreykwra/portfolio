# About page images

Drop these files here to fill the About page. Until a file exists, its slot
shows a clean placeholder stating the path (no broken image icon). Paths must
match the fields in `components/about.ts`.

- `portrait.jpg` - the hero photo, rendered in a 4:5 frame

`journey/` holds one photo per milestone. Each slides up out of its card when
the card is hovered. Each is the full width of its card, in a 4:3 frame
cropped to fill:

- `journey/steel-pipe.png`, `permias.png`, `claws-graphic.png`,
  `nursing.png`, `sampleserve.png`, `moux.png`, `claws-ux.png`, `ontrac.png`

`scrapbook/` holds Life Outside Work, three spreads of three photos each. Each photo names the page it is taped to with `page: "left" | "right"`. Omit it
and the photos are simply dealt evenly, first half left and the rest right. All
render in 4:5 frames cropped to fill, so a portrait crop works best:

- `scrapbook/kenzo.jpg`, `hobby.jpg` (left), `cooking.webp` (right) - spread 1, "Away From The Screen"
- `scrapbook/finland.webp` (left), `travel-2.webp`, `boston.jpg` (right) - spread 2, "Places I Love"
- `scrapbook/tacos.jpg`, `donuts.jpg` (left), `bowl.jpg`, `taiwan-dessert.jpg` (right) - spread 3, "Yummy in My Belly"

The captions, the handwritten note on each spread, and the spread titles are
placeholders in `components/about.ts` ("add a caption", "add a line about this
page"). Replace them with your own before the page goes public - they are
prompts, not copy.
