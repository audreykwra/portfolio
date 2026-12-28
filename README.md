# Audrey Kowara — Portfolio

A Secret Garden themed portfolio built with **Next.js + TypeScript**. Pages are styled in
`app/garden.css`; the charts inside the case studies use **Tailwind CSS**.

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
  work/[slug]/page.tsx # every project page
  about/page.tsx    # About Me
  resume/page.tsx   # Resume
  garden.css        # Secret Garden theme styles
  globals.css       # Tailwind + the case-study chart colours
components/
  projects.ts       # all project and case-study content
  about.ts          # About page content
  garden.ts         # door pictures, photo copies and the tool pots
  JourneySection.tsx # the About page's roles and dates
  ContactFooter.tsx # email and LinkedIn
  GardenHeader.tsx  # shared menu
  GardenFooter.tsx  # shared footer
  GardenHero.tsx    # the home page markup and its text
  heroStage.ts      # the home intro timeline (bushes, door, walk)
  gardenSound.ts    # the home page sound: leaves, notes and birds, made in code
  GardenSoundButton.tsx # the sound switch on the home page
  WorkWall.tsx      # the project doors and their opening animation
  GardenCaseStudy.tsx # the one template behind every /work/<slug> page
  GardenMethod.tsx, GardenResults.tsx, GardenTable.tsx, GardenFigure.tsx # its parts
  Process*.tsx, SurveyInsights.tsx, ImpactCharts.tsx, MatchingDiagram.tsx # its charts
  NextProject.tsx   # the "Next" project and its arrows
  ProjectPasswordGate.tsx # the password screen
  GardenJourney.tsx # About: the moving stones
  GardenTools.tsx   # About: the flower pots
  GardenLife.tsx    # About: the photo cards
public/
  images/, videos/  # pictures and project videos
tailwind.config.ts  # colours, shadows and motion of the case-study charts
```

## Where to edit things

| What you want to change | File | What to look for |
|---|---|---|
| Projects and case studies | `components/projects.ts` | the `projects` array |
| About intro, roles and photos | `components/about.ts` | `aboutHero` and `scrapbook` |
| Journey roles and dates | `components/JourneySection.tsx` | `journeyItems` |
| Tools and flower pots | `components/garden.ts` | `toolPots` |
| Home headline and button | `components/GardenHero.tsx` | the text in the JSX |
| Menu links | `components/GardenHeader.tsx` | the `links` array |
| Email / LinkedIn | `components/ContactFooter.tsx` | the `contact` object |
| Theme colours and layout | `app/garden.css` | the section for each page |
| Browser tab title/description | `app/layout.tsx` | the `metadata` object |

### Updating the Resume

The menu links to `/resume`. Edit the experience list in `app/resume/page.tsx`.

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

- No backend, no CMS, no MDX — this is intentionally a simple first version.
