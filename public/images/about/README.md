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

`scrapbook/` holds the photos for Life in Full Bloom on the About page. They show
uncropped, as a row of three and a row of four set in `components/about.ts`:

- Row 1: `scrapbook/kenzo.jpg`, `hobby.jpg`, `finland.webp`
- Row 2: `scrapbook/travel-2.webp`, `boston.jpg`, `tacos.jpg`, `bowl.jpg`

The page loads lighter copies from `public/images/garden/life-*.webp`, listed in
`components/garden.ts`. A photo without a copy there shows its original.
