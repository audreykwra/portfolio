# Audrey Kowara — Portfolio

A simple, playful one-page portfolio built with **Next.js + TypeScript + Tailwind CSS**.
Snoopy/Peanuts-inspired (sky blue, cream, soft shadows, rounded cards) — original
styling only, no copyrighted assets.

## Run it locally

```bash
npm install      # install dependencies (only needed once)
npm run dev      # start the dev server
```

Then open http://localhost:3000

Other commands:

```bash
npm run build    # production build
npm start        # run the production build locally
```

## Project structure

```
app/
  layout.tsx        # fonts, page <title>, global wrapper
  page.tsx          # Home: the bush intro and the garden door
  work/page.tsx     # My Work: the wall of garden doors
  garden.css        # Secret Garden theme styles (everything under .g)
  globals.css       # Tailwind + a few custom helpers (clouds, tags, scroll offset)
components/
  GardenCaseStudy.tsx # the one template behind every /work/<slug> page
  GardenJourney.tsx # About: the moving stones
  GardenTools.tsx   # About: the flower pots
  GardenLife.tsx    # About: the photo cards
  GardenHeader.tsx  # shared header for the garden pages
  GardenFooter.tsx  # shared footer for the garden pages
  GardenHero.tsx    # the home page markup and its text
  heroStage.ts      # the home intro timeline (bushes, door, walk)
  gardenSound.ts    # the home page sound: leaves, notes and birds, made in code
  GardenSoundButton.tsx # the sound switch on the home page
  WorkWall.tsx      # the project doors and their opening animation
  garden.ts         # the picture shown on each door
  Navbar.tsx        # sticky, responsive nav + logo
  HeroSection.tsx   # intro text + hanging ID card
  IDCard.tsx        # draggable Framer Motion badge
  WorkSection.tsx   # "My Work" heading + the two cards' data
  WorkCard.tsx      # one reusable work card
  AboutSection.tsx  # bio + bento grid data
  BentoCard.tsx     # one reusable bento tile
  ContactFooter.tsx # contact footer
  Button.tsx        # reusable rounded button
public/
  images/           # drop your real images here (see images/README.md)
  resume.pdf        # replace with your real resume
tailwind.config.ts  # colors, fonts, shadows (the design system)
```

## Where to edit things

| What you want to change | File | What to look for |
|---|---|---|
| Your name / intro / hero buttons | `components/HeroSection.tsx` | the JSX text |
| ID card name, role, tags, photo | `components/IDCard.tsx` | the `badge` object at the top |
| Nav links / labels | `components/Navbar.tsx` | the links inside `<nav>` |
| Logo letters / brand name | `components/Navbar.tsx` | the brand `<Link>` (currently "AK") |
| Work cards (titles, tags, buttons) | `components/WorkSection.tsx` | the `workCards` array |
| Bio + skill tiles | `components/AboutSection.tsx` | the `bio` string and `skills` array |
| Email / LinkedIn / copyright | `components/ContactFooter.tsx` | the `contact` object |
| Colors & fonts (whole-site theme) | `tailwind.config.ts` | the `colors` and `fontFamily` blocks |
| Browser tab title/description | `app/layout.tsx` | the `metadata` object |

### Adding real images

1. Put your image files in `public/images/` using the filenames listed in
   `public/images/README.md`.
2. In the component, search for the word **`swap`** — there's a comment showing the
   exact `<img>` tag to paste in place of the colored placeholder block.

### Updating the Resume

The navbar links to `/resume`. Edit the experience list in `app/resume/page.tsx`.

## Deploy to Vercel (free)

1. Push this folder to a GitHub repo.
2. Go to https://vercel.com, sign in with GitHub, and click **Add New → Project**.
3. Import the repo. Vercel auto-detects Next.js — no settings needed. Click **Deploy**.
4. You'll get a free URL like `https://audreykowara.vercel.app`.

**About the domain:** `audreykowara.portfolio.com` isn't available as a free domain
(`portfolio.com` is owned by someone else, so you can't get a subdomain of it). The
free option is the `*.vercel.app` URL above. To use a custom domain like
`audreykowara.com`, buy it from any registrar, then add it in Vercel under
**Project → Settings → Domains**.

## Notes

- **Framer Motion** is used for the draggable ID card. It's already in `package.json`,
  so `npm install` covers it. (If you ever add it manually: `npm install framer-motion`.)
- No backend, no CMS, no MDX — this is intentionally a simple first version.
