// ════════════════════════════════════════════════════════════════════
//  EDIT YOUR PROJECTS HERE  ← this is the single source of truth
//  Both the stacked cards (WorkSection.tsx) and the detail pages
//  (app/work/[slug]/page.tsx → ProjectDetailBento.tsx) read from this array.
//
//  • Order: top of this list = first/most recent card in the stack.
//    Reorder the objects to reorder the cards.
//  • accent: "blue" | "green" | "orange" | "yellow" | "red" | "cream"
//            | "teal" | "pink" | "lavender" | "honey"
//    (defines the card's colors — see the `accents` map in ProjectCard.tsx)
//  • slug: the URL of the detail page, e.g. slug "pathpal" → /work/pathpal
//  • role: shown as a chip with a person icon.
//  • tools: each shown as its own chip.
//  • image: drop a file in /public/images/projects/ and point to it. Until a
//    file exists, a friendly placeholder is shown automatically (no broken icon).
//  • cta: single card button label (links to /work/<slug>).
//
//  ── Detail-page (case study) copy lives on each project too: ──
//  • overview / challenge / solution: the three text bento cards.
//  • figmaUrl: the "View Figma File" button inside the Solution card.
//    Use "#" until you have the real link.
// ════════════════════════════════════════════════════════════════════

export type Accent =
  | "blue"
  | "red"
  | "yellow"
  | "green"
  | "orange"
  | "cream"
  | "teal"
  | "pink"
  | "lavender"
  | "honey";

// ── A short bold heading + its explanation ──
// The shape the case studies repeat everywhere: Key Findings, Key Insights,
// Priority Legend, Final Solution, Validation Signals, Overall Design Phase,
// and the "What I learn.." lessons. Rendered by ProcessPoints.tsx.
export type ProcessPoint = {
  title: string; // bold heading, e.g. "Key actions were hard to discover"
  text: string; // the explanation underneath
  // Icon name for the "features" layout, from the ICONS map in
  // ProcessPoints.tsx (e.g. "sparkles", "shirt"). Ignored by other layouts.
  icon?: string;
};

// ── One pictogram row: N of M figures filled in, beside its finding ──
// The "4/5 users identified …" style testing signals, drawn as people icons
// instead of a bullet so the ratio reads at a glance. Rendered by
// ProcessPictograms.tsx.
export type PictogramStat = {
  filled: number; // how many figures are highlighted, e.g. 4
  total: number; // how many figures in the row, e.g. 5
  // Who the ratio counts, printed after it as "4/5 Users". Defaults to
  // "Users"; set it when the figures stand for someone else (e.g. "Testers").
  unit?: string;
  label: string; // the finding, continuing on from the ratio
};

// ── One item in a block's numbered sequence ──
// `note` renders in italics underneath its item in the list layout, and as a
// second line inside the card in the "cards" layout.
export type NumberedStep = {
  text: string;
  note?: string;
};

// ── One panel under a stat board's headline row ──
// `bars` and `compare` are shape, not measurement: they exist to give a figure
// somewhere to sit. Only fill them in when the numbers behind them are real,
// because a reader will read a length as a quantity.
export type StatPanel = {
  label: string; // small mono kicker, e.g. "Load Test Dataset"
  value: string; // the figure, e.g. "1,000"
  unit?: string; // what it counts, printed beside the figure
  // Draws an arrow before the value. Use it when the value names a movement
  // ("Reduced") rather than a quantity.
  direction?: "up" | "down";
  caption: string; // the line under the panel
  bars?: number[]; // bar heights, 0-100, drawn left to right
  compare?: {
    beforeLabel: string;
    before: number; // 0-100
    afterLabel: string;
    after: number; // 0-100
  };
};

// ── A board of validation figures ──
// A headline count with a fill bar, plus optional panels beneath it. For the
// numbers a build was signed off against, which read as a scoreboard rather
// than as a paragraph. Rendered by ProcessStatBoard.tsx.
export type StatBoard = {
  label: string; // mono kicker, e.g. "Requirements · Design Review 2"
  value: string; // the headline figure, e.g. "57"
  unit: string; // what it means, e.g. "passed · 1 in progress · 0 failed"
  note?: string; // the figure restated as a share, shown on the right
  percent: number; // 0-100, how far the headline bar fills
  panels?: StatPanel[];
};

// ── A themed group of short items ──
// For sorting a long flat list (nine "next steps") into the few directions its
// items actually belong to. Rendered by ProcessGroups.tsx.
export type ProcessGroup = {
  title: string; // the direction, e.g. "Smarter Matching"
  items: string[]; // what sits under it, as short phrases
};

// ── One step in a hand-off flow ──
// For a set of pieces that exist to pass the user along to the next one, rather
// than a set of alternatives. Rendered by ProcessFlow.tsx.
export type FlowStep = {
  kicker: string; // the job this step does, e.g. "Keep It Visible"
  title: string; // what was built, e.g. "New Matches"
  text: string; // what it does
};

// ── One side of a findings card ──
// Positive and negative findings from one study, meant to sit beside their
// opposite rather than in a section of their own. Rendered by
// ProcessFindings.tsx.
export type FindingsPanel = {
  title: string; // e.g. "What Worked"
  count: string; // how many, e.g. "6 Findings"
  description: string; // the bold line under the title
  tone: "positive" | "negative"; // picks the check or the cross
  items: string[];
};

// ── A label / value spec list ──
// A short set of "field: value" facts (a tech stack, a toolchain) that is a
// list of labels rather than prose. As bullets each row restates its own label
// mid-sentence ("Frontend: React Native and Expo."); as two columns the labels
// line up and the values are all that is left to read. Rendered by
// ProcessSpecList.tsx.
export type ProcessSpec = {
  label: string; // the small uppercase kicker, e.g. "Frontend"
  value: string; // what it holds, e.g. "React Native, Expo"
};

// ── One stop on a horizontal timeline ──
// For findings that are the same shape repeated over a run of time (the weeks
// of a longitudinal study). Stacked as separate blocks they read as unrelated
// sections; on one rail the progression between them is the point. Rendered by
// ProcessTimeline.tsx.
export type TimelineStop = {
  label: string; // the marker, e.g. "Week 1"
  title: string; // what that stop was about, e.g. "First Impressions"
  takeaway: string; // the insight the stop added up to
  points: string[]; // what was observed
};

// ── A comparison table inside a case-study section ──
// Rendered by ProcessTable.tsx: a real table on desktop, one card per row on
// mobile. `columns[0]` names the row-header column (e.g. "Features"), and each
// row is [rowHeader, ...cells] in the same order as `columns`.
// Cell text may contain "\n" to force a line break inside a cell.
export type ProcessTable = {
  columns: string[];
  rows: string[][];
  caption?: string; // italic caption under the table ("" or omit to hide)
  // Optional desktop column widths, one per entry in `columns` (e.g.
  // ["22%", "56%", "22%"]). Omit it and every column gets an equal share.
  colWidths?: string[];
  // By default the first column is styled as a row header: tinted and bold,
  // because it names what the other cells are about. Set this when the columns
  // are parallel lists rather than a label and its values, so the first one
  // does not read as more important than the rest.
  plainRowHeader?: boolean;
};

// ── Survey result panels, drawn as animated charts ──
// The quantitative half of a research section: the numbers a survey produced,
// rendered by SurveyInsights.tsx instead of being retyped as bullets.
//
// Three shapes, picked by what the numbers are doing:
//   • "stats"  — independent percentages that share no whole (demographics,
//     exposure). Each gets a figure and a meter.
//   • "metrics" — platform figures that are not percentages of one another
//     (a subscriber count, a click rate, a change since last year). A figure
//     and its movement, with no meter, because there is no whole to fill.
//   • "likert" — one question answered on a five-point agreement scale. Drawn
//     as a single diverging bar so the split between the two poles reads at a
//     glance.
//   • "bars"   — one question with several answer options, ranked. Horizontal
//     bars in a single color; the length is the whole story.
//
// `percent` values are the survey's own rounded figures, so a set may total
// slightly above or below 100.
export type SurveyStat = {
  value: string; // the figure as printed, e.g. "76.1%"
  percent: number; // 0-100, how far the meter fills
  label: string; // what the figure counts
};

// One figure in a "metrics" panel. Unlike a SurveyStat these are not shares of
// anything, so there is no meter to fill — the number itself is the whole mark.
export type SurveyMetric = {
  // Printed as-is when the figure is not a single number ("120 to 130"), and as
  // the finished state for anyone who has asked for reduced motion.
  value: string;
  // When the figure IS one number, this counts it up from zero the first time
  // the panel is seen. The rendered text is prefix + number + suffix, so keep
  // it saying the same thing as `value`.
  count?: { to: number; prefix?: string; suffix?: string; decimals?: number };
  label: string; // what the figure measures
  // Optional movement behind the figure. `direction` draws the arrow and `tone`
  // says whether that direction is good news here, because the two come apart
  // (subscribers falling is bad; unsubscribes falling would be good).
  delta?: {
    direction: "up" | "down";
    tone: "good" | "bad";
    text: string; // what moved, and over what period
  };
};

export type SurveySegment = {
  label: string; // scale point, e.g. "Very Unlikely"
  count: number; // respondents who chose it
  percent: number; // its share of respondents
};

export type SurveyPanel =
  | {
      kind: "stats";
      title: string;
      stats: SurveyStat[];
    }
  | {
      kind: "metrics";
      title: string;
      metrics: SurveyMetric[];
    }
  | {
      kind: "likert";
      title: string;
      question: string; // the question as it was asked
      responses: number; // how many people answered it
      // Ordered from the most negative scale point to the most positive; the
      // middle entry is the neutral midpoint.
      segments: SurveySegment[];
      takeaway: string; // the sentence the split adds up to
    }
  | {
      kind: "bars";
      title: string;
      question: string;
      responses: number;
      bars: SurveySegment[]; // ranked, longest first
      takeaway: string;
    };

// ── One method block in the FullStory-style case-study format ──
// Orange subheading → bold description → optional body title/bullets/paragraph
// → optional points/table → supporting image + caption. Used to list multiple
// methods inside one section (e.g. the Research section's many research methods).
export type ResearchBlock = {
  subheading: string; // orange kicker, e.g. "User Surveys"
  description: string; // bold black takeaway
  intro?: string; // optional normal-text paragraph shown under the bold description
  bodyTitle?: string; // optional bold lead-in above bullets, e.g. "Survey Insights"
  bullets?: string[]; // optional bullet insights
  bodyText?: string; // optional paragraph (use instead of, or with, bullets)
  specs?: ProcessSpec[]; // label / value rows, shown where bullets would be
  statBoard?: StatBoard; // validation figures as a scoreboard, above the body text
  groups?: ProcessGroup[]; // a long list sorted into its few real directions
  findings?: FindingsPanel[]; // what worked and what did not, in one card
  flow?: FlowStep[]; // steps that hand off to each other, in one card
  // Drops the card around the supporting image, for a phone screenshot that is
  // already its own frame.
  imageBare?: boolean;
  // A hand-drawn diagram that belongs to one case study, drawn inline in the
  // site's own palette rather than dropped in as an image. Named rather than
  // configurable, because the diagram's shape is the explanation.
  diagram?: "matching-compatibility";
  // A bold black lead-in and a plain paragraph directly above the timeline, so
  // a run of stops can sit inside a method block as one more finding rather
  // than opening its own orange-kicker section.
  timelineTitle?: string;
  timelineText?: string;
  timeline?: TimelineStop[]; // a run of stops drawn on one horizontal rail
  numberedTitle?: string; // bold lead-in above the numbered list
  // Ordered list, e.g. a set of study questions.
  numbered?: NumberedStep[];
  // "list" (default) is the plain ordered list, right for long items carrying
  // their own note. "cards" is a row of numbered pills, for a handful of short
  // steps that read better side by side than stacked down the page. "steps" is
  // oversized numerals on a tinted band, for the two or three stages of a
  // process where the count itself is the structure.
  // "compact" is a tight run of mono numerals, for short phrases that share a
  // row with an image.
  numberedLayout?: "list" | "cards" | "steps" | "compact";
  // Sits the block's body and its artwork in two columns instead of stacking
  // them, for a block whose text is short enough to read beside its screen.
  splitImage?: boolean;
  pictogramTitle?: string; // bold lead-in above the pictogram rows
  pictograms?: PictogramStat[]; // "4 of 5 users …" ratios drawn as people icons
  pointsTitle?: string; // optional bold lead-in above the points
  points?: ProcessPoint[]; // heading + explanation cards
  // "grid" = three across on desktop; "features" = compact icon cards, five
  // across, for short feature lists that would otherwise stack forever.
  pointsLayout?: "stack" | "grid" | "features";
  pointsCollapsible?: boolean; // stack layout only: render as an accordion
  table?: ProcessTable; // optional comparison table
  survey?: SurveyPanel[]; // survey results drawn as animated charts
  // By default the table renders above the supporting image. Set this when the
  // image is the study setup and the table is its result (Cups N Chai's
  // Usability Testing), so the table reads as the follow-on to the image.
  tableAfterImage?: boolean;
  closingText?: string; // optional paragraph shown after the points/table
  image: string; // supporting image path (single image)
  imageAlt: string; // alt text
  // How wide the single image renders. Defaults to "full". Use a smaller size
  // for tall/portrait artwork that would otherwise dominate the page.
  imageSize?: "full" | "medium" | "small";
  caption: string; // optional italic caption ("" to hide)
  // Optional: several images with their own captions. When set, this is shown
  // instead of the single `image`/`caption` above.
  // `imagesLayout` "grid" (default) puts them side by side; "stack" gives each
  // its own full-width row, for pairs whose proportions are too different to
  // sit next to each other (e.g. a wide wireframe above a tall mockup).
  // Per-image `size` narrows one row the way `imageSize` narrows a single image.
  imagesLayout?: "grid" | "stack";
  // Side-by-side only: the CSS ratio of the identical frame both images are
  // centered in, e.g. "16 / 9" for wide boards or "4 / 5" for portrait screens.
  // Defaults to "4 / 3". Pick the ratio closest to the pair's own shape so the
  // artwork fills its frame with as little empty air around it as possible.
  imageAspect?: string;
  images?: {
    src: string;
    alt: string;
    caption: string;
    size?: "full" | "medium" | "small";
  }[];
};

// ── One "My Process" case-study section (Research / Design / Results / …) ──
// Used by ProjectContentSections.tsx. A project can provide a `processSections`
// array for rich, editorial sections (orange subheading + bold description +
// insights + image + caption). If omitted, the page falls back to the simple
// research/design/results/reflection strings.
//
// A section can EITHER be a single block (the subheading/description/insights/
// image/caption fields below) OR hold multiple method blocks via `blocks`
// (preferred when a section has several methods, like Research). When `blocks`
// is set, it drives the rendering and the single-block fields are ignored.
export type ProcessSection = {
  id: string; // anchor target — must be "research" | "design" | "results" | "reflection"
  label: string; // section name (also the stepping-stone label)
  // Optional centered lead-in under the section title. Pass an array to render
  // several paragraphs instead of one.
  intro?: string | string[];
  subheading: string; // orange kicker, e.g. "FullStory Analysis"
  description: string; // large bold takeaway
  insights: string[]; // bullet insights (can be empty)
  image: string; // supporting image path
  imageAlt: string; // alt text
  caption: string; // optional italic caption under the image ("" to hide)
  blocks?: ResearchBlock[]; // multiple method blocks (overrides the fields above)
};

// ── One animated before/after chart in the Results impact board ──
// Grouped columns (existing platform vs redesign) beside the headline figure
// they add up to. Rendered by ImpactCharts.tsx; the columns replay on a loop.
export type ImpactChart = {
  title: string; // names what is plotted, e.g. "Assistance Needed Per Task"
  // One group of two columns per row, in the order shown left to right.
  groups: { label: string; before: number; after: number }[];
  yTicks: number[]; // gridline values, low to high; the last one is the axis top
  value: string; // headline figure beside the plot, e.g. "53%"
  direction: "down" | "up"; // which arrow sits in front of the figure
  headline: string; // bold line under the figure
  supportingText: string; // sentence under the headline
};

// ── The metric in the impact board with no before/after plot behind it ──
export type ImpactHighlight = {
  value: string; // e.g. "77"
  label: string; // e.g. "SUS Score"
  headline: string;
  supportingText: string;
};

// ── Custom "Results" achievement-board section ──
// A richer layout than a normal process section: orange label + headline +
// intro, a design-decisions checklist, an impact write-up, and metric badge
// cards. Rendered by ResultsSection.tsx when a project sets `resultsSection`.
export type ResultsSectionData = {
  decisionsTitle: string; // checklist card title
  decisions: { title: string; description: string }[]; // checklist items
  // The impact write-up and metric cards are optional: some projects only
  // documented design decisions, and nothing should be invented to fill them.
  impactTitle?: string; // e.g. "Impact"
  // The one result worth leading with, set as a pull quote above the write-up,
  // with `meta` naming the sample it came from.
  impactHeadline?: { text: string; meta: string };
  impactText?: string; // first impact paragraph
  // Short factual chips under the first paragraph. Use these instead of
  // `metrics` when the figures are one-liners that read better as a row than as
  // a board of separate cards.
  impactChips?: string[];
  impactText2?: string; // optional second impact paragraph
  impactBullets?: string[]; // optional bullets under the impact write-up
  impactText3?: string; // optional closing paragraph after the bullets
  metrics?: { value: string; label: string; supportingText: string }[]; // metric cards
  // Animated before/after charts shown under the impact write-up. Use these
  // instead of `metrics` when the numbers have a plot behind them.
  impactCharts?: ImpactChart[];
  impactHighlight?: ImpactHighlight; // the one metric with no plot (e.g. SUS)
  image?: string; // optional supporting chart/image
  imageAlt?: string;
};

export type Project = {
  title: string;
  category: string;
  duration: string; // e.g. "Jan 2026 - May 2026"
  description: string; // short blurb — used on the stacked card only
  role: string; // shown as a chip with a person icon
  tools: string[]; // each shown as a chip with a tool icon
  // ── Detail-page metadata overrides (optional) ──
  // The homepage cards (ProjectCard.tsx) always use the base category/role/
  // duration/tools above, so the homepage never changes. The case-study hero
  // (ProjectDetailBento.tsx) prefers these overrides when present, so a detail
  // page can show fuller metadata without touching the homepage card copy.
  detailCategory?: string;
  detailRole?: string;
  detailDuration?: string;
  detailTools?: string[];
  // Extra metadata row shown only by the editorial hero, e.g. "In-Vehicle ·
  // Mobile". The bento intro has no row for it and ignores it.
  detailPlatform?: string;
  image: string; // e.g. "/images/projects/pathpal.png"
  imageAlt: string; // alt text for the image
  // ── Detail-page hero cover (optional) ──
  // Shown on the case-study page between the title and the bento grid, at the
  // image's natural ratio. Omit it and the hero simply goes title → bento, so
  // projects without a cover are unaffected.
  heroImage?: string; // e.g. "/images/projects/sampleserve/cover.png"
  heroImageAlt?: string; // alt text for the hero cover
  slug: string; // detail page route → /work/<slug>
  cta: string; // single card button label, e.g. "View Project"
  accent: Accent;
  // ── Detail-page case-study copy ──
  overview: string; // "Project Overview" bento card
  challenge: string; // "Challenge" bento card
  solution: string; // "Solution" bento card
  figmaUrl: string; // "View Figma File" button (use "#" until you have it)
  // ── Case-study intro layout (optional) ──
  // "bento" (default, and what every project gets when this is omitted) is the
  // pastel card grid in ProjectDetailBento.tsx. "editorial" is the wider
  // layout in ProjectHeroEditorial.tsx: a metadata card beside a display
  // headline and the cover, with Problem and Solution as a numbered pair
  // underneath. Both read the same copy fields, so switching costs nothing.
  heroLayout?: "bento" | "editorial";
  // Editorial hero only: the display headline above the overview. Wrap words
  // in *asterisks* to set them in the accent color. Omit it and the project's
  // name is used instead.
  heroHeadline?: string;
  // Editorial hero only: trimmed versions of `challenge` and `solution` for the
  // two small cards in the left rail, which are too narrow for the full
  // paragraphs. Omit either one and the full text is used.
  heroProblem?: string;
  heroSolution?: string;
  // Product video, e.g. "/videos/projects/sampleserve.mp4". Omit it on projects
  // that have no demo to record — the section is skipped rather than showing a
  // "coming soon" card that will never be filled.
  video?: string;
  // Set to put a password in front of the case study (see
  // components/ProjectPasswordGate.tsx). A courtesy lock for client work, not
  // security: the page is statically built, so the content still ships to the
  // browser whether or not the password is typed.
  password?: string;
  // Set when the recording is narrated. A silent demo autoplays muted on a
  // loop; a narrated one waits for a press instead, keeps its sound, and says
  // so underneath.
  videoHasAudio?: boolean;
  research: string; // simple fallback copy for the Research section
  design: string; // simple fallback copy for the Design section
  results: string; // simple fallback copy for the Results section
  reflection: string; // simple fallback copy for the "What I Learned" section
  // Optional rich case-study sections (preferred over the strings above).
  processSections?: ProcessSection[];
  // Optional custom "Results" achievement board (overrides the Results
  // process section's default rendering).
  resultsSection?: ResultsSectionData;
  // Optional "Let's break my process down" cards (falls back to
  // defaultProcessSteps when omitted).
  processSteps?: { title: string; description: string; target: string }[];
};

// Order: most recent / upcoming first, older later.
export const projects: Project[] = [
  {
    title: "PathPal",
    category: "Automotive",
    duration: "Jan 2026 - May 2026",
    description:
      "An automotive customer experience concept that helps drivers plan safer long-distance trips with smarter routes, stop suggestions, fatigue support, and group coordination.",
    role: "Customer Experience Designer",
    tools: ["Figma"],
    // Detail-page metadata (per brief) — homepage card keeps the fields above.
    detailCategory: "Automotive UX",
    detailPlatform: "In-Vehicle & Mobile",
    image: "/images/projects/pathpal.png",
    imageAlt: "PathPal project preview",
    heroImage: "/images/projects/pathpal/cover.png",
    heroImageAlt:
      "PathPal cover, showing the PathPal wordmark in green with a yellow sunburst and colored road-trip shapes",
    slug: "pathpal",
    cta: "View Project",
    accent: "teal",
    overview:
      "PathPal is an in-vehicle trip planning and driver assistance platform designed to make long-distance road trips safer, less stressful, and more enjoyable. The concept helps drivers manage fatigue, coordinate group travel, and automate trip planning through intelligent route recommendations and proactive driving assistance.",
    challenge:
      "Long-distance drivers often carry the responsibility of planning routes, monitoring fatigue, and coordinating stops while remaining focused on the road. Existing navigation tools primarily optimize directions but provide limited support for reducing driver workload or improving overall road trip experiences.",
    solution:
      "Our team designed PathPal, a driver companion platform that combines smart trip planning, fatigue awareness, collaborative travel features, and automated stop recommendations into one seamless experience. By reducing cognitive load and simplifying trip management, the platform helps drivers stay safer while making road trips more enjoyable.",
    figmaUrl:
      "https://www.figma.com/slides/QncqObr5R5QiGXCt7MtJEt/Final-CX-Automotive?node-id=1-256&t=qEdnMuGsqhD7xgys-0",
    heroLayout: "editorial",
    heroHeadline:
      "Long trips ask the driver to *plan*, *pace*, and drive at once. PathPal handles the first two.",
    heroProblem:
      "Drivers plan the route, track their own fatigue, and coordinate every stop while driving. Navigation apps optimize directions and stop there.",
    heroSolution:
      "PathPal plans the trip, prompts breaks before fatigue sets in, and lets passengers add stops, so the driver is left with the driving.",
    video: "/videos/projects/pathpal.mp4",
    research:
      "I explored the pain points of long-distance driving, including fatigue, unfamiliar routes, and the difficulty of coordinating travel within a group.",
    design:
      "I designed a customer experience concept in Figma with smarter routing, stop suggestions, fatigue support, and group coordination features.",
    results:
      "This section will be updated as testing and implementation progress; the concept aims to make long trips safer and better paced.",
    reflection:
      "I learned how to design for safety and well-being within an automotive context, where attention and timing really matter.",
    processSections: [
      {
        id: "research",
        label: "Research",
        intro:
          "The project explored the challenges drivers face during long-distance travel and identified opportunities to reduce stress while improving safety and trip coordination. We evaluated existing navigation platforms and mapped the end-to-end travel experience to uncover unmet user needs.",
        subheading: "Competitor Analysis",
        description:
          "To evaluate existing navigation platforms and uncover unmet user needs.",
        insights: [],
        image: "",
        imageAlt: "",
        caption: "",
        blocks: [
          {
            subheading: "Competitor Analysis",
            description:
              "To evaluate existing navigation platforms and uncover unmet user needs.",
            bodyText:
              "We looked at three tools drivers already reach for: Waze and Google Maps for live navigation, Roadtrippers for planning a route worth taking, and A Better Route Planner for keeping an EV charged. Each is strong in its own lane, and none of them covers the whole trip.",
            table: {
              columns: [
                "Features / Criteria",
                "Waze & Google Maps",
                "Roadtrippers",
                "ABRP",
              ],
              rows: [
                [
                  "Real-Time Navigation",
                  "✅ Live ETAs and traffic rerouting",
                  "❌ Not the focus",
                  "⚠️ Routing built around charging",
                ],
                [
                  "Stops Along The Way",
                  "✅ Gas, food, and EV chargers",
                  "✅ Attractions and suggested places",
                  "⚠️ Charging stops only",
                ],
                [
                  "Trip Planning & Itineraries",
                  "❌ Built around one destination at a time",
                  "✅ Multi-stop routes with budgeting",
                  "⚠️ Charge-optimized plans only",
                ],
                [
                  "Collaborative Travel",
                  "⚠️ Shared locations and lists",
                  "❌ Not identified",
                  "❌ Not identified",
                ],
                [
                  "Energy & Range Awareness",
                  "⚠️ Charger locations only",
                  "❌ Not identified",
                  "✅ Predicts energy use and routing",
                ],
                [
                  "Fatigue & Break Support",
                  "❌ Not identified",
                  "❌ Not identified",
                  "❌ Not identified",
                ],
                [
                  "Overall Opportunity",
                  "Strong on the drive, thin on planning it",
                  "Strong on planning, absent once the trip starts",
                  "Strong for EV range, narrow everywhere else",
                ],
              ],
              caption:
                "Competitor analysis of Waze and Google Maps, Roadtrippers, and ABRP across navigation, planning, collaboration, and driver support.",
            },
            image: "",
            imageAlt: "",
            caption: "",
          },
          {
            subheading: "User Persona",
            description:
              "To represent the long-distance driver the platform is designed for.",
            image: "/images/projects/pathpal/persona.png",
            imageAlt: "User persona for a long-distance driver",
            imageSize: "medium",
            caption: "User persona for a long-distance driver.",
          },
          {
            subheading: "Journey Mapping",
            description:
              "To map the end-to-end travel experience and find where drivers lose time, focus, and confidence.",
            image: "/images/projects/pathpal/journey-map.png",
            imageAlt:
              "Journey map of the end-to-end long-distance travel experience",
            imageSize: "medium",
            caption:
              "Journey map of the end-to-end travel experience, used to uncover unmet driver needs.",
          },
          {
            subheading: "Key Insights",
            description:
              "Three insights defined where existing navigation tools left drivers unsupported.",
            pointsCollapsible: true,
            points: [
              {
                title: "Driver Workload",
                text: "Drivers often shoulder the responsibility of navigation, planning stops, and monitoring travel conditions, creating unnecessary cognitive load during long trips.",
              },
              {
                title: "Fatigue & Safety",
                text: "Users lacked timely reminders and guidance for managing fatigue, making it difficult to recognize when breaks were needed.",
              },
              {
                title: "Trip Coordination",
                text: "Existing navigation apps offered strong routing capabilities but limited support for collaborative travel planning, shared decision-making, and group coordination.",
              },
            ],
            image: "",
            imageAlt: "",
            caption: "",
          },
        ],
      },
      {
        id: "design",
        label: "Design",
        intro:
          "The design focused on creating a driving companion that proactively supports users throughout every stage of a road trip, from planning to arrival.",
        subheading: "Information Architecture",
        description:
          "Mapped user flows around trip planning, route management, navigation, and safety alerts to create an intuitive driving experience.",
        insights: [],
        image: "",
        imageAlt: "",
        caption: "",
        blocks: [
          {
            subheading: "Information Architecture",
            description:
              "Mapped user flows around trip planning, route management, navigation, and safety alerts to create an intuitive driving experience.",
            image: "/images/projects/pathpal/information-architecture.png",
            imageAlt:
              "Hand-drawn site map branching Home, Trips, Training, Vehicle, Insights, and Profile into their screens",
            caption:
              "The site map behind the flows, from the home snapshot through trips, training, vehicle status, insights, and profile.",
          },
          {
            subheading: "Wireframing",
            description:
              "Explored layouts for trip planning, route summaries, navigation, fatigue notifications, and collaborative travel features.",
            image: "/images/projects/pathpal/wireframes.png",
            imageAlt:
              "Wireframes for trip planning, route summaries, navigation, and fatigue notifications",
            caption:
              "Wireframes for trip planning, route summaries, navigation, and fatigue notifications.",
          },
          {
            subheading: "High-Fidelity Prototype",
            description:
              "Designed responsive interfaces for both the in-vehicle dashboard and companion mobile application, enabling seamless interaction before and during trips.",
            // Both boards are 16:9 exports, so they fill their shared frame.
            imageAspect: "16 / 9",
            images: [
              {
                src: "/images/projects/pathpal/hifi-prototype.png",
                alt: "High-fidelity in-vehicle dashboard beside the companion mobile app's group trip plan",
                caption:
                  "The in-vehicle dashboard and the companion app together, so a trip planned on the phone carries into the car.",
              },
              {
                src: "/images/projects/pathpal/final-screens.png",
                alt: "Four PathPal app screens: plan my route, group trip plan, suggested stops, and the vehicle dashboard",
                caption:
                  "The mobile flow end to end: plan a route, build a group trip, review suggested stops, and hand it to the car.",
              },
            ],
            image: "",
            imageAlt: "",
            caption: "",
          },
          {
            subheading: "Iteration",
            description:
              "Refined navigation hierarchy, information density, and visual prioritization to ensure critical driving information remained accessible while minimizing distraction.",
            image: "",
            imageAlt: "",
            caption: "",
          },
        ],
      },
      {
        id: "results",
        label: "Results",
        intro:
          "Although this was a conceptual academic project, the proposed design identified measurable success metrics focused on both user behavior and business value. These included increasing engagement with safety alerts, improving onboarding completion, encouraging repeated use across multiple trips, and reducing perceived travel stress while increasing driver confidence.",
        subheading: "Final Solution",
        description: "Four capabilities make up the PathPal driving companion.",
        insights: [],
        image: "",
        imageAlt: "",
        caption: "",
        blocks: [
          {
            subheading: "Final Solution",
            description:
              "Four capabilities make up the PathPal driving companion.",
            pointsLayout: "features",
            points: [
              {
                icon: "route",
                title: "Smart Trip Planning",
                text: "Drivers can create, organize, and manage road trips with automated recommendations for routes, rest stops, fuel, and food based on travel conditions.",
              },
              {
                icon: "coffee",
                title: "Fatigue Awareness",
                text: "The platform proactively recommends breaks based on trip duration and driving patterns, helping reduce fatigue and improve driver safety.",
              },
              {
                icon: "users",
                title: "Collaborative Travel",
                text: "Passengers can participate by suggesting destinations, coordinating stops, and sharing trip information, reducing the planning burden placed solely on the driver.",
              },
              {
                icon: "gauge",
                title: "Driver-Centered Dashboard",
                text: "A clean, glanceable interface prioritizes essential driving information while surfacing recommendations at appropriate moments to minimize distraction.",
              },
            ],
            image: "",
            imageAlt: "",
            caption: "",
          },
        ],
      },
      {
        id: "reflection",
        label: "Reflection",
        subheading: "What I Learned",
        description:
          "Three lessons from designing a driver companion for long-distance travel.",
        insights: [],
        image: "",
        imageAlt: "",
        caption: "",
        blocks: [
          {
            subheading: "What I Learned",
            description:
              "Three lessons from designing a driver companion for long-distance travel.",
            pointsCollapsible: true,
            points: [
              {
                title: "Function Has to Be Weighed Against Cognitive Load",
                text: "Automotive experiences require balancing functionality with minimal cognitive load, ensuring drivers receive useful information without increasing distraction.",
              },
              {
                title: "Safety Means Anticipating, Not Reacting",
                text: "Designing for safety means anticipating user needs before they become problems, rather than simply reacting to them.",
              },
              {
                title: "One Ecosystem Beats Separate Apps",
                text: "Integrating planning, navigation, and collaborative features into one ecosystem creates a more cohesive travel experience than relying on separate applications.",
              },
            ],
            image: "",
            imageAlt: "",
            caption: "",
          },
        ],
      },
    ],
    processSteps: [
      {
            "title": "The Context",
            "description": "Long-distance driving, fatigue, and group travel challenges",
            "target": "context"
      },
      {
            "title": "Initial Exploration",
            "description": "Competitor analysis, a driver persona, and journey mapping",
            "target": "research"
      },
      {
            "title": "Design",
            "description": "Trip flows, dashboard wireframes, and a companion app prototype",
            "target": "design"
      },
      {
            "title": "Refinement",
            "description": "Clarifying navigation and prioritizing critical driving information",
            "target": "design-3"
      },
      {
            "title": "Results",
            "description": "The final concept, proposed success measures, and design takeaways",
            "target": "results"
      }
],
  },
  {
    title: "STYLD",
    category: "Lifestyle",
    duration: "Jan 2026 - May 2026",
    description:
      "A styling app that helps users visualize outfits, get personalized guidance, and receive quick feedback from people they trust.",
    role: "Product Designer",
    tools: ["Figma"],
    // Detail-page metadata (from the PDF) — homepage card keeps the fields above.
    detailCategory: "Fashion Technology",
    detailRole: "Product Designer (Team Project)",
    detailDuration: "April 2026",
    detailTools: ["Figma", "FigJam"],
    detailPlatform: "Mobile App",
    image: "/images/projects/styld.png",
    imageAlt: "STYLD project preview",
    heroImage: "/images/projects/styld/cover.png",
    heroImageAlt:
      "STYLD cover, showing two phone screens with an AI Stylist outfit suggestion, mood picker, and a 3D virtual try-on",
    slug: "styld",
    cta: "View Project",
    accent: "pink",
    overview:
      "STYLD is a personalized fashion styling platform that brings AI styling recommendations, a digital wardrobe, 3D virtual try-on, and social feedback into one experience, helping users cut decision fatigue and shop online with more confidence.",
    challenge:
      "Gen Z and Millennials who love fashion and online shopping often struggle with a lack of personalized styling, low confidence in purchase decisions, uncertainty about fit, unnecessary returns, and wasted time. Users frequently move between inspiration platforms like Pinterest and separate shopping websites, creating a fragmented experience filled with guesswork.",
    solution:
      "Our team designed STYLD, a fashion styling platform that brings outfit planning, virtual try-on, wardrobe management, and social feedback into one experience. Users can visualize outfits on a 3D avatar, receive AI-powered personalized styling recommendations, test how new items work with their existing wardrobe, and get feedback from friends before making decisions.",
    figmaUrl:
      "https://www.figma.com/design/ivQ69Jsb0CfqVXBvxgF5GD/P3-Experiments---Prototypes?node-id=712-432&t=0hEzusAFWSJSPEfd-1",
    heroLayout: "editorial",
    heroHeadline:
      "Shoppers *guess* at fit and *jump* between apps to style one outfit. STYLD holds it all in one place.",
    heroProblem:
      "Styling inspiration lives on one app and shopping on another, so shoppers guess at fit and return what does not work.",
    heroSolution:
      "STYLD combines AI styling, a digital wardrobe, 3D try-on, and feedback from friends into one flow before checkout.",
    video: "/videos/projects/styld.mp4",
    research:
      "I explored how people decide what to wear and the friction around previewing outfits and getting trusted feedback in the moment.",
    design:
      "I designed a styling experience in Figma for visualizing outfits, offering personalized guidance, and collecting quick feedback from a trusted circle.",
    results:
      "This section will be updated as testing and implementation progress; the design aims to make outfit decisions faster and more confident.",
    reflection:
      "I learned how social trust and personalization can lower the pressure of everyday decisions.",
    processSections: [
      {
        id: "research",
        label: "Research",
        intro: [
          "The research and strategy phase focused on understanding the opportunity space around online shopping, outfit planning, wardrobe management, and virtual try-on. We began by defining user problems and potential features, then developed the product concept through a series of strategic frameworks before moving into design.",
          "After defining the initial concept, we used several frameworks to understand the user experience, market opportunity, service ecosystem, and potential business model.",
        ],
        subheading: "Ideation",
        description:
          "Brainstormed opportunities around a Virtual Outfit Tester, identifying potential users, technologies, features, and problems the product could address.",
        insights: [],
        image: "",
        imageAlt: "",
        caption: "",
        blocks: [
          {
            subheading: "Ideation",
            description:
              "Brainstormed opportunities around a Virtual Outfit Tester, identifying potential users, technologies, features, and problems the product could address.",
            bodyTitle: "Our initial exploration focused on:",
            bullets: [
              "Personalized virtual avatars and 3D try-on",
              "AI-powered styling recommendations",
              "Digital wardrobe management",
              "Outfit creation and mix-and-match functionality",
              "Social sharing and collaborative feedback",
              "Integration with online retailers",
            ],
            bodyText:
              "The primary target users were Gen Z and Millennials who regularly shop online, discover fashion through social platforms, and experience uncertainty around styling, fit, and purchase decisions.",
            image: "/images/projects/styld/opportunity-ideation.png",
            imageAlt:
              "Opportunity ideation board mapping users, technologies, features, and problems for a virtual outfit tester",
            caption:
              "Opportunity ideation mapping the potential users, technologies, features, and problems the product could address.",
          },
          {
            subheading: "Value Proposition Canvas",
            description:
              "Mapped users' jobs, pains, and gains against STYLD's proposed features to understand where the product could provide the strongest value.",
            bodyText:
              "The resulting value proposition centered on helping users feel more confident in their outfits while reducing the uncertainty and inefficiency of online shopping through AI styling, 3D modeling, augmented reality, and digital wardrobe management.",
            image: "/images/projects/styld/value-proposition-canvas.png",
            imageAlt:
              "Value proposition canvas mapping user jobs, pains, and gains against STYLD's features",
            caption:
              "Value proposition canvas mapping user jobs, pains, and gains against STYLD's proposed features.",
          },
          {
            subheading: "Market / Ecosystem Map",
            description:
              "Compared STYLD against traditional e-commerce platforms, digital closet and outfit-planning apps, and existing AR/AI/3D try-on tools.",
            bodyText:
              "The analysis positioned STYLD around two dimensions: personalization and interactivity. Existing solutions typically specialized in either virtual try-on or wardrobe organization. STYLD's opportunity was to combine wardrobe management, AI-personalized recommendations, AR + 3D outfit creation, online shopping, virtual fitting rooms, and social feedback within one ecosystem.",
            image: "/images/projects/styld/market-ecosystem-map.png",
            imageAlt:
              "Market map plotting STYLD and competing tools across personalization and interactivity",
            caption:
              "Market map positioning STYLD against e-commerce, digital closet, and AR/AI try-on tools across personalization and interactivity.",
          },
          {
            subheading: "Service Blueprint",
            description:
              "Mapped the complete experience from onboarding through wardrobe styling, shopping, AI recommendations, social decision-making, post-purchase wardrobe updates, and customer support.",
            bodyTitle: "The blueprint connected the customer journey with:",
            bullets: [
              "Frontstage interactions",
              "Technology requirements",
              "Backstage systems",
              "Support processes",
            ],
            bodyText:
              "This helped us understand not only what users would interact with, but also the technology and services required to support features such as 3D rendering, body modeling, AI recommendations, retailer APIs, wardrobe storage, and social collaboration.",
            image: "/images/projects/styld/service-blueprint.png",
            imageAlt:
              "Service blueprint connecting the customer journey with frontstage, technology, backstage, and support layers",
            caption:
              "Service blueprint connecting the customer journey with frontstage interactions, technology, backstage systems, and support.",
          },
          {
            subheading: "Business Model Canvas",
            description:
              "Explored how STYLD could deliver value to both users and retailers while remaining financially sustainable.",
            bodyTitle: "The initial model considered:",
            bullets: [
              "Freemium subscriptions",
              "Affiliate revenue",
              "Brand partnerships",
              "Retailer integrations",
              "B2B SaaS opportunities",
            ],
            bodyText:
              "This established an initial business hypothesis that we could later evaluate through user feedback.",
            image: "/images/projects/styld/business-model-canvas.png",
            imageAlt:
              "Business model canvas exploring how STYLD could deliver value to users and retailers",
            caption:
              "Business model canvas exploring how STYLD could deliver value to users and retailers while staying sustainable.",
          },
        ],
      },
      {
        id: "design",
        label: "Design",
        intro:
          "After defining the opportunity and product strategy, we translated the concept into an interactive prototype. The design focused on creating a personalized fashion experience that reduces uncertainty and makes outfit planning and online shopping easier, more visual, and more confidence-driven.",
        subheading: "Design & Prototype",
        description:
          "The prototype brought together the core STYLD experience.",
        insights: [],
        image: "",
        imageAlt: "",
        caption: "",
        blocks: [
          {
            subheading: "Design & Prototype",
            description:
              "The prototype brought together the core STYLD experience.",
            pointsLayout: "features",
            points: [
              {
                title: "AI-Powered Personalized Styling",
                text: "Personalized outfit recommendations help users discover combinations based on their wardrobe, preferences, occasion, trends, and other contextual factors.",
                icon: "sparkles",
              },
              {
                title: "Digital Wardrobe",
                text: "Users can organize and keep track of their existing clothing, helping them better understand what they already own and discover new combinations.",
                icon: "shirt",
              },
              {
                title: "3D Virtual Try-On",
                text: "Users can visualize clothing and outfit combinations on a personalized avatar before deciding what to wear or purchase.",
                icon: "person-standing",
              },
              {
                title: "Outfit Creation & Saving",
                text: "Users can create combinations, save favorite outfits, and revisit them when planning what to wear.",
                icon: "bookmark",
              },
              {
                title: "Social Feedback",
                text: "Users can share outfit options and receive feedback from friends, adding another source of confidence when making styling decisions.",
                icon: "message-circle",
              },
            ],
            image: "/images/projects/styld/hifi-prototype.png",
            imageAlt:
              "High-fidelity STYLD screens for AI styling, the digital wardrobe, and 3D virtual try-on",
            caption:
              "High-fidelity screens bringing together AI styling, the digital wardrobe, 3D try-on, outfit saving, and social feedback.",
          },
        ],
      },
      {
        id: "feedback-refinement",
        label: "Feedback & Refinement",
        intro: [
          "After developing the prototype, we conducted 20–30 minute semi-structured user interviews combined with moderated usability testing. Prototype testing was embedded directly within the interviews.",
          "We tested with 5 Gen Z and Millennial participants, particularly college students and young professionals who frequently shop online, have an interest in fashion, and spend time planning outfits. We collected qualitative feedback, observed usability behaviors and confusion points, and evaluated perceived value, willingness to use or pay, and feature prioritization.",
        ],
        subheading: "Affinity Diagram",
        description:
          "Synthesized interview data using thematic analysis and an affinity diagram, grouping similar quotes, behaviors, and observations to identify recurring patterns across participants.",
        insights: [],
        image: "",
        imageAlt: "",
        caption: "",
        blocks: [
          {
            subheading: "Affinity Diagram",
            description:
              "Synthesized interview data using thematic analysis and an affinity diagram, grouping similar quotes, behaviors, and observations to identify recurring patterns across participants.",
            image: "/images/projects/styld/affinity-diagram.png",
            imageAlt:
              "Affinity diagram grouping interview quotes, behaviors, and observations into themes",
            caption:
              "Affinity diagram grouping quotes, behaviors, and observations into the patterns that recurred across participants.",
          },
          {
            subheading: "Key Findings",
            description:
              "Six findings explained why getting dressed and shopping online both felt harder than they should.",
            pointsCollapsible: true,
            points: [
              {
                title:
                  "Outfit Planning Takes More Mental Effort Than It Is Time-Consuming",
                text: "Users typically make outfit decisions within 5–10 minutes, but the process involves uncertainty around coordination, repetition, and context.",
              },
              {
                title: "Lack of Wardrobe Awareness Creates Friction",
                text: "Most users were unsure of what items they owned, contributing to inefficient outfit planning and underutilization of existing clothing.",
              },
              {
                title:
                  "Users Rely on Indirect and Unreliable Methods to Determine Fit",
                text: "Reviews, recommendations, and size charts provide fragmented signals, resulting in low confidence when shopping online.",
              },
              {
                title: "Negative Shopping Experiences Reinforce Low Confidence",
                text: "Poor fit and mismatched expectations contributed to dissatisfaction, returns, and reduced trust in online shopping.",
              },
              {
                title: "Styling Inspiration Is Abundant but Disconnected",
                text: "Users frequently rely on social media and external platforms for inspiration, but those ideas are not directly integrated into their wardrobe or shopping decisions.",
              },
              {
                title: "Purchase Decisions Are Delayed by Uncertainty and Risk",
                text: "Concerns about sizing, returns, wasted time, and money made users more hesitant when purchasing clothing online.",
              },
            ],
            image: "",
            imageAlt: "",
            caption: "",
          },
          {
            subheading: "Prototype Testing",
            description:
              "Users were generally able to complete the main prototype tasks, including searching for items, using AI suggestions, saving favorites, and sharing outfits.",
            pictogramTitle:
              "However, testing revealed several important signals:",
            pictograms: [
              {
                filled: 4,
                total: 5,
                label:
                  "identified the wardrobe gallery as a must-have feature.",
              },
              {
                filled: 2,
                total: 5,
                label: "identified 3D avatar try-on as a must-have feature.",
              },
              {
                filled: 3,
                total: 5,
                label: "said they would use STYLD a couple of times per week.",
              },
              {
                filled: 2,
                total: 5,
                label:
                  "felt manually adding clothing to the wardrobe took too much time.",
              },
              {
                filled: 5,
                total: 5,
                label: "said they would not pay for STYLD.",
              },
            ],
            image: "",
            imageAlt: "",
            caption: "",
          },
          {
            subheading: "Iteration & Refinement",
            description:
              "The findings directly shaped both the product design and business strategy.",
            points: [
              {
                title: "Simplify Navigation With Labeled Icons",
                text: "We proposed replacing ambiguous icons with labeled ones and introducing lightweight onboarding cues, so core features are easier to recognize and the navigation bar is easier to move through.",
              },
              {
                title: "Scan Full Outfits to Reduce Wardrobe Setup Friction",
                text: "We proposed letting users scan full outfits at once with automatic categorization of multiple clothing items, and connecting STYLD to users' emails so purchase receipts generate wardrobe items on their own. Together these take most of the manual effort out of building a digital wardrobe.",
              },
            ],
            image: "",
            imageAlt: "",
            caption: "",
          },
          {
            subheading: "Feature Prioritization",
            description:
              "User feedback helped prioritize the features that demonstrated the strongest value.",
            bullets: ["Wardrobe management", "Virtual try-on", "Outfit saving"],
            bodyText:
              "Features such as AI suggestions, mood prompts, and in-app chat were considered less essential by some users.",
            image: "",
            imageAlt: "",
            caption: "",
          },
          {
            subheading: "Business Model Pivot",
            description:
              "The original subscription hypothesis was challenged by testing: 5/5 participants said they would not pay for STYLD.",
            bodyText:
              "This led us to reassess the business model by expanding free access to core functionality while relying more heavily on alternative revenue streams such as affiliate revenue, advertising, brand partnerships, and retailer integrations.",
            image: "",
            imageAlt: "",
            caption: "",
          },
        ],
      },
      {
        id: "results",
        label: "Results",
        subheading: "Results",
        description: "",
        insights: [],
        image: "",
        imageAlt: "",
        caption: "",
      },
      {
        id: "reflection",
        label: "Reflection",
        subheading: "What I learn..",
        description: "",
        insights: [],
        image: "",
        imageAlt: "",
        caption: "",
        blocks: [
          {
            subheading: "What I learn..",
            description:
              "Four lessons from taking a multi-feature fashion platform from strategy through testing.",
            pointsCollapsible: true,
            points: [
              {
                title:
                  "Early Strategy Connects User Needs to the Larger Product Ecosystem",
                text: "The Value Proposition Canvas, Market Map, Service Blueprint, and Business Model Canvas helped us think beyond individual screens and understand how user needs, technology, market positioning, and business viability connect.",
              },
              {
                title: "Feature Value Needs to Be Validated With Users",
                text: "Usability testing helped identify which features users actually considered essential, allowing us to prioritize wardrobe management, virtual try-on, and outfit saving.",
              },
              {
                title:
                  "Small Navigation Decisions Affect the Entire Experience",
                text: "Confusion around unlabeled icons made otherwise straightforward tasks harder to complete, reinforcing the importance of clarity over visual minimalism.",
              },
              {
                title: "Product Design Extends Beyond the Interface",
                text: "User feedback influenced not only UX improvements but also feature prioritization and the business model, showing how design research can shape broader product strategy.",
              },
            ],
            image: "",
            imageAlt: "",
            caption: "",
          },
        ],
      },
    ],
    resultsSection: {
      decisionsTitle: "Key Contributions & Design Decisions",
      decisions: [
        {
          title: "Feature Prioritization",
          description:
            "Wardrobe management, virtual try-on, and outfit saving.",
        },
        {
          title: "UX Improvements",
          description:
            "Simplified navigation, labeled icons, easier onboarding, and reduced wardrobe setup friction.",
        },
        {
          title: "Business Strategy",
          description:
            "Shift away from dependence on subscriptions toward a more accessible model supported by affiliate revenue, brand partnerships, advertising, and retailer integrations.",
        },
      ],
      impactTitle: "Validation & Impact",
      impactText:
        "Our testing showed strong desirability for STYLD's core functionality while revealing limitations in the initial usability and monetization approach.",
      impactText2: "The desirability testing supported two major hypotheses:",
      impactBullets: [
        "Users want to reduce the effort involved in planning outfits.",
        "Users experience uncertainty about fit and style when shopping online.",
      ],
      impactText3:
        "Testing also supported the viability hypothesis that users would use the app regularly, with 3/5 participants indicating weekly or more frequent use. However, willingness to pay was not validated, requiring us to reconsider the original monetization strategy.",
    },
    processSteps: [
      {
            "title": "The Context",
            "description": "Reducing outfit decision fatigue and uncertainty when shopping online",
            "target": "context"
      },
      {
            "title": "Initial Exploration",
            "description": "User value, the fashion ecosystem, and the service and business models",
            "target": "research"
      },
      {
            "title": "Design",
            "description": "Prototyping AI styling, a digital wardrobe, try-on, and sharing",
            "target": "design"
      },
      {
            "title": "Testing and Iteration",
            "description": "Interview insights, prototype feedback, and a business model pivot",
            "target": "feedback-refinement"
      },
      {
            "title": "Results",
            "description": "Feature priorities, UX improvements, and lessons from validation",
            "target": "results"
      }
],
  },
  {
    title: "SampleServe",
    category: "B2B SaaS",
    duration: "Aug 2025 - May 2026",
    description:
      "Redesigned a B2B SaaS onboarding experience to improve clarity, reduce friction, and support users through complex project setup workflows.",
    role: "UX Researcher & Designer",
    tools: ["FullStory", "Figma", "FigJam"],
    // Detail-page metadata (per brief) — homepage card keeps the fields above.
    detailRole: "UX Designer & Researcher (Team Collaboration)",
    detailTools: ["Figma"],
    detailPlatform: "Web Platform",
    image: "/images/projects/sampleserve.png",
    imageAlt: "SampleServe project preview",
    heroImage: "/images/projects/sampleserve/cover.png",
    heroImageAlt:
      "SampleServe cover — “Streamlining Environmental Project Onboarding: Simplifying SampleServe’s UX for Critical Compliance” shown across desktop screens of the Project Management Tool",
    slug: "sampleserve",
    cta: "View Project",
    accent: "blue",
    overview:
      "SampleServe is a cloud-based environmental project management platform. Our capstone team redesigned the onboarding experience of its Project Management Tool so new users can complete setup independently, with less confusion and less reliance on support.",
    challenge:
      "SampleServe wanted to support self-service onboarding, but users struggled to independently complete project setup due to unclear navigation, poor feature discoverability, fragmented workflows, and limited in-platform guidance. As a result, users frequently relied on external videos, demos, and staff assistance instead of completing onboarding within the platform itself. Our challenge was to identify the barriers preventing successful onboarding and redesign the experience to improve clarity, guidance, and user confidence.",
    solution:
      "We redesigned the onboarding experience into a structured and guided workflow that helps users progress through project setup independently. The redesign introduced a simplified navigation system, onboarding progress tracking, contextual guidance, dashboard-based information architecture, improved visual hierarchy, and a consistent design system. Together, these improvements transformed onboarding from a fragmented process into a guided experience that reduces confusion and reliance on external support.",
    figmaUrl:
      "https://www.figma.com/design/jfg5Z57PhnPgQJo4aTvH6z/SampleServe-Design-Phase?node-id=1573-4212&t=pE2v5ZyOHpQKzw1q-1",
    heroLayout: "editorial",
    heroHeadline:
      "Setup asked new users to *find* their own way, so they called support. The redesign *guides* them through it.",
    heroProblem:
      "Unclear navigation and scattered guidance stopped new users from finishing project setup, so they leaned on videos, demos, and staff.",
    heroSolution:
      "A guided setup flow with progress tracking, contextual help, and a dashboard-led structure that lets users finish onboarding on their own.",
    video: "/videos/projects/sampleserve.mp4",
    research:
      "I explored how users moved through the existing onboarding by reviewing session replays in FullStory and mapping the multi-step setup to find where people hesitated or dropped off.",
    design:
      "I redesigned the setup flow in Figma with clearer hierarchy, improved labels, progress tracking, and contextual guidance, then refined the screens through iteration.",
    results:
      "This section will be updated as testing and implementation progress, but the redesign aims to reduce setup confusion and help users complete onboarding with more confidence.",
    reflection:
      "I learned how much clarity and guidance shape a complex B2B workflow, and how research signals like session replays can ground design decisions.",
    processSections: [
      {
        id: "research",
        label: "User Research",
        intro:
          "To understand why users struggled with onboarding, our team conducted a mixed-methods UX research study combining both qualitative and quantitative approaches. We aimed to identify where users experienced friction, why onboarding completion rates were low, and how the platform could better support independent project setup.",
        // Single-block fallback (used only if `blocks` below is removed).
        subheading: "FullStory Analysis",
        description:
          "Analyzed 12 months of behavioral data from 268 users to identify drop-off points, frustration signals, completion rates, and onboarding bottlenecks.",
        insights: [],
        image: "/images/projects/sampleserve/fullstory-analysis.png",
        imageAlt:
          "FullStory analysis showing onboarding drop-off and friction points",
        caption:
          "FullStory analysis showing onboarding drop-off points, friction signals, and feature discoverability issues.",
        // ── Research methods (each renders in the FullStory style) ──
        blocks: [
          {
            subheading: "FullStory Analysis",
            description:
              "Analyzed 12 months of behavioral data from 268 users to identify drop-off points, frustration signals, completion rates, and onboarding bottlenecks.",
            bullets: [
              "Only 3.4% of users completed onboarding end-to-end, indicating a major breakdown in self-service setup.",
              "~76% drop-off occurred when users needed to locate core actions like “Add Project.”",
              "A 53-second pause to locate the “Add Event” button highlighted a visibility issue, not task difficulty, since 97% of users completed the action once found.",
              "88% drop-off occurred in lab linking because the feature was hidden and poorly understood.",
              "Help features had very low engagement, around 5–15%, indicating poor discoverability and timing.",
            ],
            image: "/images/projects/sampleserve/fullstory-analysis.png",
            imageAlt:
              "FullStory analysis showing onboarding drop-off and friction points",
            caption:
              "FullStory analysis showing onboarding drop-off points, friction signals, and feature discoverability issues.",
          },
          {
            subheading: "User Surveys",
            description:
              "Collected feedback from current and recent SampleServe users to understand onboarding difficulty, support usage, technical proficiency, and platform perceptions.",
            bullets: [
              "8/10 users relied on external resources (videos, demos) and rated them as the most helpful resources.",
              "In-platform tooltips were used by only 40% of users.",
              "60% of users previously relied on paper-based forms and adopted SampleServe to streamline project management and reduce manual work.",
              "Site map upload was rated as the most difficult onboarding step.",
              "Lab linking was never rated as “Very Easy,” indicating consistent friction.",
              "Users reported high technical proficiency, suggesting issues are design-related.",
            ],
            image: "",
            imageAlt: "",
            caption: "",
          },
          {
            subheading: "User Interviews",
            description:
              "Conducted in-depth interviews with 3 users to uncover workflow challenges, support-seeking behaviors, mental models, and onboarding experiences.",
            bullets: [
              "Onboarding is experienced as fragmented rather than guided.",
              "Users rely heavily on direct human support over built-in resources.",
              "Project setup is initially intuitive, but users lack guidance between steps.",
              "Workflows do not fully align with real-world user processes.",
              "Event setup is repetitive and manual.",
            ],
            image: "",
            imageAlt: "",
            caption: "",
          },
          {
            subheading: "Heuristic Evaluation",
            description:
              "Evaluated the Project Management Tool using Nielsen’s 10 Usability Heuristics to identify violations related to navigation, visibility, consistency, guidance, and error prevention.",
            bodyText:
              "The heuristic review helped identify usability issues that contributed to confusion during onboarding, especially around visibility of actions, guidance between steps, and consistency across setup tasks.",
            image: "/images/projects/sampleserve/heuristic-evaluation.png",
            imageAlt:
              "Heuristic evaluation checklist identifying usability issues across the workflow",
            caption:
              "Heuristic evaluation checklist identifying usability issues across the project management workflow.",
          },
          {
            subheading: "Affinity Mapping",
            description:
              "Synthesized interview and survey data into themes to uncover recurring pain points, behavioral patterns, and opportunities for improvement.",
            bodyText:
              "This synthesis helped group findings into clearer themes such as support dependency, fragmented setup behavior, discoverability issues, and differences between intended and real user workflows.",
            image: "/images/projects/sampleserve/affinity-mapping.png",
            imageAlt:
              "Affinity mapping synthesizing recurring pain points, patterns, and opportunities",
            caption:
              "Affinity mapping used to synthesize recurring pain points, patterns, and improvement opportunities.",
          },
          {
            subheading: "Persona Development",
            description:
              "Created personas to capture onboarding behaviors, goals, and emotional pain points across new and returning users.",
            bodyText:
              "The personas clarified user goals and key behaviors, making it easier to see which parts of project setup needed more guidance and support.",
            image: "/images/projects/sampleserve/persona.png",
            imageAlt:
              "SampleServe personas for new and returning platform users",
            caption:
              "Personas capturing the goals, behaviors, and frustrations of SampleServe users.",
          },
          {
            subheading: "Journey Mapping",
            description:
              "Mapped the onboarding journey to see where users lost momentum and how they felt at each stage of setup.",
            bodyText:
              "The journey map connected user actions to emotional highs and lows, exposing the moments where confusion turned into a support request.",
            image: "/images/projects/sampleserve/journey-map.png",
            imageAlt: "User journey map across the SampleServe onboarding flow",
            caption:
              "Journey map showing user actions, emotions, and friction across the onboarding flow.",
          },
          {
            subheading: "User Flow Analysis",
            description:
              "Mapped onboarding workflows to identify structural gaps, unclear transitions, and opportunities to create a more guided experience.",
            bodyText:
              "The flow analysis showed where users lost momentum between project initiation, site setup, lab linking, and execution planning, revealing the need for stronger structure and clearer next steps.",
            image: "/images/projects/sampleserve/user-flow-analysis.png",
            imageAlt:
              "User flow analysis showing gaps, unclear transitions, and opportunities",
            caption:
              "User flow analysis showing gaps, unclear transitions, and opportunities for a more guided onboarding experience.",
          },
          {
            subheading: "Priority Legend",
            description: "Design Requirements Made as Design Phase Guidance",
            intro:
              "After completing the user research phase, we translated our findings into a structured set of UX requirements. These requirements connected what we learned from users to the design decisions we made later, ensuring that each redesign choice addressed a specific onboarding challenge.",
            points: [
              {
                title: "Must Have",
                text: "Required for users to successfully complete onboarding or access core functionality. Without these, the onboarding experience would fail or exclude users.",
              },
              {
                title: "Should Have",
                text: "Strongly improves usability, clarity, and error prevention, but is not strictly required for task completion.",
              },
              {
                title: "May Have",
                text: "Enhances the overall experience or efficiency but is not essential to onboarding success and can be deprioritized if needed.",
              },
            ],
            table: {
              columns: ["Themes", "Requirements", "Priority"],
              rows: [
                [
                  "Onboarding & Project Setup Navigation",
                  "1. The workspace must clearly communicate the user\u2019s current onboarding state, completed setup tasks, and remaining required tasks.\n2. The onboarding process must follow a structured sequence in which required setup tasks are presented in an order that reflects real-world project configuration dependencies.\n3. The transitions between onboarding steps should feel predictable and manageable to prevent users from feeling lost.\n4. Users should receive clear signals that the required setup tasks are complete before moving forward.",
                  "Must Have",
                ],
                [
                  "Aesthetic & Visual Hierarchy Requirements",
                  "5. The system should follow SampleServe\u2019s established design style guide, including logos, icons, fonts, and color palettes.\n6. The interface must meet WCAG 2.1 Level AA accessibility standards to ensure usability for a wide range of users.\n7. The system should maintain a clear visual hierarchy to distinguish primary actions from secondary information.\n8. The interface should maintain visual clarity to reduce cognitive load during onboarding.",
                  "Should Have\n\nMust Have\n\nShould Have",
                ],
                [
                  "Guidance & Help Resource Requirements",
                  "9. Users should be able to access guidance without leaving or interrupting their onboarding workflow.\n10. Support and guidance tools should be contextually aligned with users\u2019 current tasks to promote independent problem-solving.\n11. The onboarding experience should reduce users\u2019 reliance on external or manual assistance.",
                  "Must Have\n\nShould Have\n\nMay Have",
                ],
              ],
              colWidths: ["24%", "58%", "18%"],
              caption:
                "UX requirements grouped by theme and prioritized to guide the design phase.",
            },
            image: "",
            imageAlt: "",
            caption: "",
          },
          {
            subheading: "Key Findings",
            description:
              "Three themes explained why users could not complete onboarding on their own.",
            pointsCollapsible: true,
            points: [
              {
                title: "Key Actions Were Hard to Discover",
                text: "Users were capable of completing tasks, but often struggled to locate important actions like Add Project, Add Event, and Lab Linking. This showed that the main issue was feature discoverability, not user ability.",
              },
              {
                title: "Users Relied Too Much on External Support",
                text: "Many users depended on videos, demos, and direct staff help instead of in-platform guidance. This revealed that SampleServe’s support system was not visible, timely, or contextual enough.",
              },
              {
                title: "Onboarding Lacked Clear Structure",
                text: "Users often became confused after completing one step because the platform did not clearly show what to do next. Missing progress indicators, weak transitions, and limited feedback made onboarding feel fragmented.",
              },
            ],
            image: "",
            imageAlt: "",
            caption: "",
          },
        ],
      },
      {
        id: "design",
        label: "Design",
        intro:
          "The design focused on creating a guided onboarding experience that helps SampleServe users navigate complex project setup workflows with greater clarity, confidence, and independence through simplified navigation, progress tracking, contextual guidance, and clearer visual hierarchy.",
        // Single-block fallback (used only if `blocks` below is removed).
        subheading: "Ideation & Sketching",
        description:
          "Explored layout, navigation, onboarding, and dashboard concepts.",
        insights: [],
        image: "",
        imageAlt: "",
        caption: "",
        // ── Design methods (each renders in the FullStory style) ──
        blocks: [
          {
            subheading: "Ideation & Sketching",
            description:
              "Explored layout, navigation, onboarding, and dashboard concepts.",
            image: "/images/projects/sampleserve/ideation-sketching.png",
            imageAlt:
              "Ideation sketches exploring layout, navigation, and onboarding",
            caption:
              "Early sketches exploring layout, navigation, onboarding, and dashboard concepts.",
          },
          {
            subheading: "Low/Mid-Fidelity Wireframes",
            description:
              "Created early flows for project setup, lab linking, site information, and event creation.",
            image: "/images/projects/sampleserve/wireframes.png",
            imageAlt:
              "Low and mid-fidelity wireframes for project setup, lab linking, and event creation",
            caption:
              "Wireframes for project setup, lab linking, site information, and event creation.",
          },
          {
            subheading: "High-Fidelity Prototyping",
            description: "Designed the guided onboarding experience in Figma.",
            image: "/images/projects/sampleserve/hifi-prototyping.png",
            imageAlt:
              "High-fidelity SampleServe screens for the guided onboarding experience",
            caption:
              "High-fidelity screens for the guided onboarding experience, built in Figma.",
          },
          {
            subheading: "Iterative User Testing",
            description:
              "Tested task clarity, navigation, and user confidence across core workflows.",
            image: "",
            imageAlt: "",
            caption: "",
          },
          {
            subheading: "Iteration & Refinement",
            description:
              "Improved labels, hierarchy, progress tracking, and contextual guidance based on feedback.",
            image: "",
            imageAlt: "",
            caption: "",
          },
          {
            subheading: "Overall Design Phase",
            description:
              "The hardest problem, the biggest win, and the change that came directly out of testing.",
            points: [
              {
                title: "Key challenge",
                text: "Simplifying a complex environmental project setup workflow without removing the technical steps users needed for compliance, lab coordination, and field sampling.",
              },
              {
                title: "Key accomplishment",
                text: "Designed a guided onboarding system with simplified navigation, progress tracking, contextual help, and clearer page structures so users could complete project setup more independently.",
              },
              {
                title: "Key iteration from feedback",
                text: "After usability testing, we refined labels, strengthened visual hierarchy, added clearer progress indicators, and made key actions like project creation, lab linking, and site setup easier to find.",
              },
            ],
            pointsLayout: "grid",
            image: "",
            imageAlt: "",
            caption: "",
          },
        ],
      },
      {
        id: "results",
        label: "Results",
        subheading: "Usability Testing Results",
        description:
          "Evaluated the redesigned onboarding experience to understand whether users could complete setup tasks with less confusion and support.",
        insights: [
          "Tracked task completion, errors, moderator interventions, ease ratings, and SUS score.",
          "Compared usability outcomes before and after redesign.",
          "Used testing results to refine labels, hierarchy, and interaction flow.",
        ],
        image: "",
        imageAlt: "",
        caption: "",
      },
      {
        id: "reflection",
        label: "Reflection",
        subheading: "What I learn..",
        description:
          "Three lessons from redesigning onboarding for a complex enterprise workflow.",
        insights: [],
        image: "",
        imageAlt: "",
        caption: "",
        blocks: [
          {
            subheading: "What I learn..",
            description:
              "Three lessons from redesigning onboarding for a complex enterprise workflow.",
            pointsCollapsible: true,
            points: [
              {
                title: "Guidance Matters Most",
                text: "Users could complete tasks, but needed clearer next steps and better visibility.",
              },
              {
                title: "Complex Workflows Need Structure",
                text: "Enterprise tools work better when information is organized into clear, manageable steps.",
              },
              {
                title: "Small Design Changes Can Have Big Impact",
                text: "Clearer navigation, progress tracking, and contextual help reduced confusion and errors.",
              },
            ],
            image: "",
            imageAlt: "",
            caption: "",
          },
        ],
      },
    ],
    resultsSection: {
      decisionsTitle: "Key Contributions & Design Decisions",
      decisions: [
        {
          title: "Simplified Navigation & Information Architecture",
          description:
            "Combined the multi-layered menus into one consistent sidebar and reorganized pages so users could better understand where they were and what to do next.",
        },
        {
          title: "Guided Onboarding & Progress Tracking",
          description:
            "Designed a “Getting Started” checklist, progress bar, and contextual pop-ups to guide users through setup and reduce reliance on external support.",
        },
        {
          title: "Core Workflow Redesigns",
          description:
            "Redesigned high-friction flows including project creation, lab linking, site information, map setup, and sampling events with clearer hierarchy, fewer steps, and more visible actions.",
        },
      ],
      impactTitle: "Impact",
      impactText:
        "To validate the redesign, we conducted moderated usability testing with 7 participants, comparing key onboarding workflows between the existing platform and the redesigned prototype.",
      impactText2:
        "We collected qualitative feedback through think-aloud sessions, observations, moderator follow-up questions, and post-test reflections. These insights were then synthesized and translated into quantitative impact metrics, including task completion rates, error rates, moderator interventions, ease ratings (SEQ), and System Usability Scale (SUS) scores, allowing us to measure the effectiveness of the redesign.",
      impactCharts: [
        {
          title: "Assistance Needed Per Task",
          groups: [
            { label: "Task 1", before: 0.8, after: 0 },
            { label: "Task 2", before: 1.4, after: 0.4 },
            { label: "Task 3", before: 0.6, after: 0.6 },
            { label: "Task 4", before: 1.8, after: 0.4 },
          ],
          yTicks: [0, 0.5, 1, 1.5, 2],
          value: "53%",
          direction: "down",
          headline: "Less Assistance Needed",
          supportingText: "Users can now complete onboarding independently.",
        },
        {
          title: "User Errors Per Task",
          groups: [
            { label: "Task 1", before: 0.4, after: 0 },
            { label: "Task 2", before: 3.4, after: 1.3 },
            { label: "Task 3", before: 2.2, after: 1.3 },
            { label: "Task 4", before: 5.8, after: 1.4 },
          ],
          yTicks: [0, 1, 2, 3, 4, 5, 6],
          value: "62%",
          direction: "down",
          headline: "Reduction in User Errors",
          supportingText:
            "Users can complete workflows more smoothly and confidently.",
        },
      ],
      impactHighlight: {
        value: "77",
        label: "SUS Score",
        headline: "SUS Score Exceeded Industry Benchmark (68+)",
        supportingText:
          "Indicating strong overall usability and user confidence.",
      },
      image: "",
      imageAlt: "",
    },
    processSteps: [
      {
            "title": "The Context",
            "description": "Helping new environmental project managers complete setup independently",
            "target": "context"
      },
      {
            "title": "Initial Exploration",
            "description": "Behavioral analytics, user research, personas, and onboarding flows",
            "target": "research"
      },
      {
            "title": "Refinement",
            "description": "Turning onboarding requirements into guided setup prototypes",
            "target": "design"
      },
      {
            "title": "Testing and Iteration",
            "description": "Testing core tasks and refining labels, progress, and guidance",
            "target": "design-3"
      },
      {
            "title": "Results",
            "description": "Changes in assistance, task errors, usability scores, and key takeaways",
            "target": "results"
      }
],
  },
  {
    title: "NPCompanion",
    category: "Healthcare",
    duration: "Jan 2025 - Dec 2025",
    description:
      "A mentorship platform connecting new nurse practitioners with experienced peers for guidance, community, and professional growth.",
    role: "UI/UX Designer, Front-End Developer",
    tools: ["Figma", "React Native", "JSON", "Expo"],
    // Detail-page metadata (per brief) — homepage card keeps the fields above.
    detailCategory: "Healthcare Mentorship Platform",
    detailRole:
      "UI/UX Designer & Front-End Developer, 6-Person Team, Sponsored by the U-M School of Nursing",
    detailDuration: "Jan 2025 - Dec 2025",
    detailPlatform: "iOS & Android",
    detailTools: [
      "Figma",
      "React Native",
      "Expo",
      "Firebase",
      "Node.js",
      "Contentful",
    ],
    image: "/images/projects/npcompanion.png",
    imageAlt: "NPCompanion project preview",
    heroImage: "/images/projects/npcompanion/cover.png",
    heroImageAlt:
      "NP Companion cover — U-M School of Nursing, a digital platform for mentoring new nurse practitioners, shown beside a nurse practitioner using her phone",
    slug: "npcompanion",
    cta: "View Project",
    accent: "green",
    overview:
      "NP Companion™ is a peer-mentorship platform designed to support nurse practitioners as they transition into clinical practice. Built with the U-M School of Nursing, the app connects NPs with peers, professional resources, and tools that support their development over time.",
    challenge:
      "New nurse practitioners can experience turnover rates of up to 27.1% during their first year, with lack of support during the transition from student to practicing clinician identified as one contributing factor. We needed to create an experience that made mentorship approachable and easy to access while still feeling professional, trustworthy, and appropriate for healthcare professionals.",
    solution:
      "We designed and developed a cross-platform mentorship app centered around peer matching, messaging, NP Journey resources, professional profiles, and certification tracking. A familiar swipe-based matching experience lowered the barrier to finding support, while the broader product encouraged ongoing professional connection and development.",
    figmaUrl:
      "https://www.figma.com/design/dwNMmgIaTIxWXzJaW6PMyc/NP-Companion?node-id=4-3855&p=f&t=oZBOXhEGwWNAjRQk-0",
    heroLayout: "editorial",
    heroHeadline:
      "New nurse practitioners start alone. NP Companion™ makes finding a *peer mentor* feel as familiar as a *swipe*.",
    heroProblem:
      "New NPs can leave the profession at rates up to 27.1% in their first year, and mentorship is hardest to reach exactly when the transition into practice is hardest.",
    heroSolution:
      "A cross-platform peer mentorship app built around swipe-based matching, messaging, NP Journey resources, professional profiles, and certification tracking.",
    video: "/videos/projects/npcompanion.mp4",
    videoHasAudio: true,
    password: "NPComp25",
    research:
      "I helped study why the transition into practice leaves new NPs unsupported, and why peer mentorship fit the realities of healthcare better than a traditional hierarchy.",
    design:
      "I designed the matching, chat, profile, and NP Journey experiences in Figma, then iterated them directly against what testing showed about how NPs actually used the app.",
    results:
      "NP Companion shipped as a functional iOS and Android application, with 57 of 58 requirements passed by Design Review 2 and every final tester rating it professional and easy to use.",
    reflection:
      "I learned that a familiar interaction is only half the work, that a match is worthless until it becomes a conversation, and that shipping responsibly sometimes means not building a feature yet.",
    processSections: [
      {
        id: "research",
        label: "Research",
        intro:
          "Our sponsors at the U-M School of Nursing identified the transition into professional practice as a difficult period for many new NPs. Beyond workload and burnout, new practitioners may lack accessible mentorship and structured support when beginning their careers. Before designing anything, our six-person team had to decide what kind of mentorship relationship the product should actually create.",
        // Single-block fallback (used only if `blocks` below is removed).
        subheading: "Understanding the Problem",
        description:
          "The transition from student to practicing clinician is where new NPs are least supported and most likely to leave.",
        insights: [],
        image: "",
        imageAlt: "",
        caption: "",
        blocks: [
          {
            subheading: "Understanding the Problem",
            description:
              "The transition from student to practicing clinician is where new NPs are least supported and most likely to leave.",
            bodyTitle: "This Led Us To Explore:",
            bullets: [
              "How might we make mentorship easier to access?",
              "What kind of mentorship relationship fits the realities of healthcare?",
              "How can we encourage NPs to continue engaging with mentors rather than creating a one-time connection?",
              "How can a matching system feel intuitive without making the experience feel too casual?",
            ],
            image: "",
            imageAlt: "",
            caption: "",
          },
          {
            subheading: "Rethinking the Mentorship Model",
            description:
              "One of the biggest product decisions was moving toward peer mentorship rather than traditional hierarchical mentorship.",
            intro:
              "We compared the two models and found peer mentorship better aligned with the experience we wanted to create.",
            table: {
              columns: ["Traditional Mentorship", "Peer Mentorship"],
              rows: [
                ["Hierarchical and structured", "Collaborative and user-led"],
                [
                  "Can feel formal or intimidating",
                  "More relatable and approachable",
                ],
                ["Difficult to scale", "Naturally supports many connections"],
                [
                  "Primarily career and skill focused",
                  "Supports professional and psychosocial needs",
                ],
              ],
              colWidths: ["50%", "50%"],
              // Two parallel lists, not a label and its values, so the first
              // column is styled like the second.
              plainRowHeader: true,
              caption:
                "Comparing traditional hierarchical mentorship with the peer model NP Companion is built around.",
            },
            closingText:
              "Instead of assigning one formal mentor, NP Companion lets users develop multiple relationships for different needs and define what each connection means to them. The product was never simply a mentor finder: we intentionally designed a system where mentorship could emerge organically from several peer relationships.",
            image: "",
            imageAlt: "",
            caption: "",
          },
        ],
      },
      {
        id: "design",
        label: "Design & Architecture",
        intro:
          "This is the interface and the logic underneath it. The design work translated peer mentorship into an experience familiar enough to learn instantly and professional enough to trust with a clinical career, while the matching system decided who each user actually saw. Matching, chat, profiles, the NP Journey, and the Certificate Tracker each started here, and each was reshaped later by what testing showed about how NPs used the app.",
        // Single-block fallback (used only if `blocks` below is removed).
        subheading: "Early Exploration",
        description:
          "We translated the mentorship concept into low-fidelity wireframes across the core areas of the product.",
        insights: [],
        image: "",
        imageAlt: "",
        caption: "",
        blocks: [
          {
            subheading: "Early Exploration",
            description:
              "We translated the mentorship concept into low-fidelity wireframes across the core areas of the product: home, matching, profiles, chat, NP Journey, navigation, and settings.",
            bodyText:
              "The early concepts helped us explore how a familiar matching interaction could coexist with the more structured information required by healthcare professionals.",
            image: "/images/projects/npcompanion/wireframes.png",
            imageAlt:
              "Hand-drawn low-fidelity wireframes for the home page, the initial and detailed matching views, chat, and the NP Journey",
            caption:
              "Low-fidelity wireframes for the home page, both matching views, chat, and the NP Journey.",
          },
          {
            subheading: "Designing the Matching Experience",
            description:
              "Matching became the most important, and most iterated, part of the product.",
            splitImage: true,
            intro:
              "Rather than a dense list, a single-card swipe experience progressively revealed information. The gesture was already familiar, so the work was making its meaning professional: each card led with years of experience, certification, specialty, and clinical setting.",
            numberedLayout: "compact",
            numbered: [
              { text: "Review a recommended NP" },
              { text: "See key characteristics immediately" },
              { text: "Expand the card for more" },
              { text: "Accept or decline the connection" },
              { text: "Revisit accepted connections in New Matches" },
            ],
            image: "/images/projects/npcompanion/matching-experience.png",
            imageBare: true,
            imageAlt:
              "Single-card swipe matching experience showing an NP's experience, certification, specialty, and setting",
            caption:
              "The single-card matching experience, built on professional characteristics rather than casual profile details.",
          },
          {
            subheading: "Matching Algorithm",
            description:
              "Underneath the interface, recommendations used a reciprocal, content-based matching system.",
            numberedTitle: "The Process Worked In Two Stages:",
            numberedLayout: "steps",
            numbered: [
              {
                text: "Filter Users",
                note: "Users first specify preferences such as certification, specialty, work setting, and experience.",
              },
              {
                text: "Score Users",
                note: "The remaining users are ranked using compatibility from both directions, rather than considering only what one user might want.",
              },
            ],
            diagram: "matching-compatibility",
            image: "",
            imageAlt: "",
            caption: "",
          },
          {
            subheading: "Connecting Matching to Conversation",
            description:
              "A successful match was not our end goal, the value came from helping two NPs begin communicating.",
            flow: [
              {
                kicker: "Keep It Visible",
                title: "New Matches",
                text: "A dedicated area preserved recent matches so users would not lose them in a long chat list.",
              },
              {
                kicker: "Start The Talk",
                title: "Reminder Card & Chat Now",
                text: "Prompts pushed users to open a conversation instead of leaving matches passive.",
              },
              {
                kicker: "Keep It Going",
                title: "Chat Filters",
                text: "Default and unread filters helped users prioritize conversations needing attention.",
              },
            ],
            closingText:
              "The final design deliberately shifted away from casual dating-style messaging and toward professional peer engagement.",
            image: "",
            imageAlt: "",
            caption: "",
          },
          {
            subheading: "Designing Unmatching",
            description:
              "Unmatching required more consideration than it would in a typical social application.",
            bodyText:
              "Originally, users could simply reject a connection. We added a confirmation and feedback flow to prevent accidental unmatches, understand why matches were unsuccessful, and create a foundation for improving recommendations later.",
            closingText:
              "Future recommendations expanded this concept into stronger blocking, reporting, content moderation, and administrative review functionality.",
            image: "",
            imageAlt: "",
            caption: "",
          },
          {
            subheading: "The Core Screens",
            description:
              "Four areas carried the experience around matching: where users landed, what they could return to, what they tracked, and how they presented themselves.",
            pointsLayout: "features",
            points: [
              {
                icon: "house",
                title: "Home Page",
                text: "The homepage evolved from a navigation screen into an engagement hub, surfacing unread messages, NP Journey shortcuts, matching actions, new matches, and certification information. Instead of asking users to remember where everything lived, it encouraged them to continue conversations and return to relevant parts of the product.",
              },
              {
                icon: "route",
                title: "NP Journey",
                text: "Not every user would immediately need a mentor, so the NP Journey organized resources around the stages of the NP transition. Its content was managed through Contentful, letting the School of Nursing update educational material without modifying the application’s code, which made NP Companion a resource users could return to rather than only a matching app.",
              },
              {
                icon: "award",
                title: "Certificate Tracker",
                text: "Grown directly from user feedback, the tracker lets users record professional certifications, see expiration information, add and update certificates, and keep important requirements visible. Testers called it a potential game changer, and it stayed among the most praised parts of the product through the four-week deployment.",
              },
              {
                icon: "user-round",
                title: "Profile Page",
                text: "The profile became increasingly important as the matching model evolved, communicating experience, specialties, certification, practice setting, and personal context. Testing led us to add clearer profile access and a profile-preview step during registration, so users could understand how others would see them before publishing.",
              },
            ],
            closingText:
              "Future iterations could expand the tracker with certificate scanning, automated data entry, secure document storage, and expiration notifications.",
            image: "",
            imageAlt: "",
            caption: "",
          },
          {
            subheading: "Design System & Accessibility",
            description:
              "To keep an expanding product consistent, we developed a shared visual system defining color, typography, buttons, icons, navigation patterns, and interactive states.",
            bodyText:
              "Accessibility requirements also considered WCAG 2.1 Level AA, including areas such as contrast, labels, and understandable interaction patterns.",
            image: "/images/projects/npcompanion/design-system.png",
            imageSize: "medium",
            imageAlt:
              "The NP Companion style guide, showing the color palette with hex values, the Poppins and Nunito type scale, button and toggle states, and the icon set",
            caption:
              "The NP Companion style guide: palette, type scale, button and toggle states, and the shared icon set.",
          },
        ],
      },
      {
        id: "build",
        label: "Build",
        intro:
          "NP Companion was a real implemented product rather than only a Figma prototype. Alongside design, I supported front-end implementation and worked with the technical team to keep the intended experience intact as it moved into code.",
        // Single-block fallback (used only if `blocks` below is removed).
        subheading: "The Stack",
        description:
          "A cross-platform build spanning frontend, backend, content, distribution, and source control.",
        insights: [],
        image: "",
        imageAlt: "",
        caption: "",
        blocks: [
          {
            subheading: "The Stack",
            description:
              "A cross-platform build spanning frontend, backend, content, distribution, and source control.",
            specs: [
              { label: "Frontend", value: "React Native, Expo" },
              {
                label: "Backend",
                value:
                  "Firebase & Firestore, Authentication, Storage, Functions, Node.js",
              },
              { label: "Content", value: "Contentful" },
              {
                label: "Distribution",
                value: "Apple TestFlight, Android beta via Expo",
              },
              { label: "Source", value: "GitHub" },
            ],
            bodyText:
              "The architecture supported authentication, profiles, real-time chat, NP Journey content, matching, certificates, and notifications across iOS and Android.",
            image: "/images/projects/npcompanion/system-architecture.png",
            imageAlt:
              "NP Companion system architecture: the React Native and Expo app on the left with login, home, matching, chat, settings, certification tracker and NP Journey, connected on the right to Firebase Auth, Storage and Firestore, a Node.js REST API, the content-based matching recommender, and Contentful for NP Journey content",
            caption:
              "The system architecture: the mobile app on the left, and the Firebase services, Node.js API, matching recommender, and Contentful CMS behind it.",
          },
          {
            subheading: "Technical Validation",
            description: "",
            statBoard: {
              label: "Requirements · Design Review 2",
              value: "57",
              unit: "passed · 1 in progress · 0 failed",
              note: "98% pass",
              percent: 98,
              panels: [
                {
                  label: "Load Test Dataset",
                  value: "1,000",
                  unit: "users",
                  caption: "concurrent messaging under load",
                  bars: [26, 34, 30, 62, 78, 92],
                },
                {
                  label: "Storage Cost, Later Testing",
                  value: "Reduced",
                  direction: "down",
                  caption: "after Firebase & caching restructure",
                  compare: {
                    beforeLabel: "before",
                    before: 100,
                    afterLabel: "after",
                    after: 56,
                  },
                },
              ],
            },
            bodyText:
              "Alongside UX testing, the team ran unit and load testing against a representative database of 1,000 users. Storage inefficiencies found along the way led to a restructured Firebase architecture and caching strategy, which cut cloud storage costs and improved scalability.",
            image: "",
            imageAlt: "",
            caption: "",
          },
        ],
      },
      {
        id: "testing",
        label: "Testing",
        intro:
          "We did not stop at a prototype. We tested NP Companion with real members of the target audience through two complementary methods: moderated one-on-one usability sessions, and a four-week longitudinal deployment in which NPs used the app on their own devices. Together they told us both whether people could use the product and whether they would keep using it.",
        // Single-block fallback (used only if `blocks` below is removed).
        subheading: "Moderated Usability Testing",
        description:
          "Sponsors facilitated one-on-one usability sessions with 8 testers, who shared their screens while task behavior, usability issues, and qualitative feedback were recorded.",
        insights: [],
        image: "",
        imageAlt: "",
        caption: "",
        blocks: [
          {
            subheading: "Moderated Usability Testing",
            description:
              "Sponsors facilitated one-on-one usability sessions with 8 testers, who shared their screens while task behavior, usability issues, and qualitative feedback were recorded.",
            numberedTitle: "Participants Completed Four Core Tasks:",
            numberedLayout: "cards",
            numbered: [
              { text: "Register and create a profile" },
              { text: "Match with another NP" },
              { text: "Initiate a chat" },
              { text: "Explore the NP Journey" },
            ],
            image: "",
            imageAlt: "",
            caption: "",
          },
          {
            // No orange kicker: the two panel titles inside the card are the
            // headings, so a third above them would just repeat them.
            subheading: "",
            description: "",
            findings: [
              {
                title: "What Worked",
                count: "6 Findings",
                tone: "positive",
                description:
                  "Users responded positively to several parts of the experience.",
                items: [
                  "Registration and navigation felt simple and intuitive.",
                  "Visual design felt professional and approachable.",
                  "Users understood the purpose of the product.",
                  "The dating-style peer-matching interaction felt familiar.",
                  "Swipe, tap, and menu interactions were easy to learn.",
                  "Labels and visual hierarchy generally supported usability.",
                ],
              },
              {
                title: "Pain Points",
                count: "6 Findings",
                tone: "negative",
                description:
                  "Testing also exposed friction that was not obvious during design.",
                items: [
                  "Profile images and fields had alignment issues.",
                  "Users wanted to preview a profile before publishing.",
                  "Preference settings sometimes failed to save.",
                  "Matching logic was unclear, with no undo after swiping.",
                  "Chats, reminders, and new matches blurred together.",
                  "Some links and elements did not appear clickable.",
                ],
              },
            ],
            image: "",
            imageAlt: "",
            caption: "",
          },
          {
            subheading: "Longitudinal Testing",
            description:
              "A one-time usability session could tell us whether users could use the product. We also wanted to understand whether they would continue using it.",
            intro:
              "We conducted a four-week deployment with 8 U-M School of Nursing DNP students, who independently used NP Companion through TestFlight and completed weekly questionnaires covering usability, engagement, satisfaction, and newly released features.",
            bodyTitle: "The Longer Testing Period Also Let Us:",
            bullets: [
              "Release improvements while testing was still running.",
              "Receive feedback on those improvements.",
              "Fix the issues testers surfaced.",
              "Determine whether the fixes actually improved the experience.",
            ],
            timelineTitle: "What We Learned Over Four Weeks",
            timelineText:
              "Each week moved testers further from first impressions and closer to routine use, and changed what they asked the product for.",
            timeline: [
              {
                label: "Week 1",
                title: "First Impressions",
                takeaway:
                  "A strong first impression, but unclear matching limited engagement.",
                points: [
                  "Registration scored around 4 to 5 out of 5.",
                  "The interface felt clean and easy to navigate.",
                  "NP Journey content was well received.",
                  "Matching logic remained unclear.",
                  "Certificate uploads had technical issues.",
                ],
              },
              {
                label: "Week 2",
                title: "Growing Familiarity",
                takeaway:
                  "Usability improved with familiarity, while the small user pool limited matching activity.",
                points: [
                  "Navigation became easier with repeated use.",
                  "Participants used the app approximately 2 to 3 times per week.",
                  "Technical profile and photo issues surfaced.",
                  "Users requested push notifications and local wellness resources.",
                ],
              },
              {
                label: "Week 3",
                title: "Routine Use",
                takeaway:
                  "Once the core interactions became familiar, users began asking for features that supported longer-term engagement.",
                points: [
                  "NP Companion began fitting into users’ weekly routines.",
                  "The new profile page was well received.",
                  "Notification requests became more prominent.",
                  "NP Journey, peer content, and the Certificate Tracker emerged as valuable features.",
                ],
              },
              {
                label: "Week 4",
                title: "Final Feedback",
                takeaway:
                  "By the end of testing, every participant rated NP Companion professional and easy to use.",
                points: [
                  "100% of testers rated the app professional and easy to use.",
                  "100% said they would continue using and recommend NP Companion.",
                  "The Certificate Tracker and the chatting experience were among the most praised features.",
                ],
              },
            ],
            // No supporting image: the timeline above is the four weeks, so a
            // placeholder here would caption what the reader just read.
            image: "",
            imageAlt: "",
            caption: "",
          },
          {
            subheading: "Design, Test, Iterate",
            description:
              "Every change below was explicitly driven by a finding from the moderated or four-week usability tests.",
            table: {
              columns: ["Testing Insight", "Design Response"],
              rows: [
                [
                  "Matching logic felt unclear",
                  "Improved matching explanations and feedback",
                ],
                [
                  "Users couldn’t easily rediscover matches",
                  "Added a New Matches area",
                ],
                [
                  "Chats were difficult to prioritize",
                  "Added timestamps, unread indicators, and filtering",
                ],
                [
                  "Users needed encouragement to engage",
                  "Added reminder cards and “Chat Now” prompts",
                ],
                [
                  "Users wanted to see profiles before committing",
                  "Added clearer profile access and a registration preview",
                ],
                [
                  "Users wanted certification support",
                  "Designed and implemented the Certificate Tracker",
                ],
                [
                  "Interactive elements weren’t obvious",
                  "Strengthened button states and interaction affordances",
                ],
                [
                  "“New Companions” was confusing",
                  "Recommended clearer “New Connections” terminology",
                ],
              ],
              colWidths: ["45%", "55%"],
              caption:
                "Each testing insight and the design response it produced.",
            },
            image: "",
            imageAlt: "",
            caption: "",
          },
        ],
      },
      {
        id: "results",
        label: "Results",
        subheading: "Results",
        description:
          "A functional cross-platform application, validated with real nurse practitioners and handed off ready to maintain.",
        insights: [],
        image: "",
        imageAlt: "",
        caption: "",
      },
      {
        id: "reflection",
        label: "Reflection",
        intro:
          "NP Companion asked me to hold two things at once: an interaction familiar enough that a stressed new clinician could learn it in seconds, and a system trustworthy enough to carry a professional relationship. Most of what I learned came from the gap between those two.",
        // Single-block fallback (used only if `blocks` below is removed).
        subheading: "What I Learned",
        description:
          "Five lessons from designing and shipping a mentorship product for healthcare.",
        insights: [],
        image: "",
        imageAlt: "",
        caption: "",
        blocks: [
          {
            subheading: "What I Learned",
            description:
              "Five lessons from designing and shipping a mentorship product for healthcare.",
            pointsCollapsible: true,
            points: [
              {
                title: "Familiar Interactions Still Need Context",
                text: "Using swipe-based matching reduced the learning curve, but users still needed to understand why a person was recommended and what the match represented. This project reinforced that good UX is not just making an interaction familiar, it is making sure the user’s mental model matches the system behind it.",
              },
              {
                title: "Matching Is Only Valuable If It Creates Conversation",
                text: "Initially we focused heavily on whether users could successfully match. Testing shifted our focus toward what happened after the match. New-match cards, reminder prompts, unread indicators, and chat filtering became essential, because mentorship only creates value when people actually interact.",
              },
              {
                title:
                  "Longitudinal Testing Revealed More Than Usability Testing",
                text: "A moderated session helped identify immediate usability issues. Four weeks of real-world usage showed us something different: engagement, routine behavior, changing expectations, and whether improvements continued working over time. Running both gave us a much more complete understanding of the product.",
              },
              {
                title: "Healthcare Products Require Careful Scope Decisions",
                text: "We explored identity verification but found that reliable NP verification was significantly more complex and expensive than expected. A third-party solution was outside the project’s budget, while state licensing databases introduced additional complexity. Rather than implementing an unreliable solution, we kept verification outside the MVP and documented it as a future priority. Good product design sometimes means deliberately not building something until it can be built responsibly.",
              },
              {
                title: "Designing For Handoff Matters",
                text: "Because the project would eventually transition to the School of Nursing and its IT team, maintainability became part of the design problem. We documented deployment, third-party accounts, Firebase, Expo, TestFlight, Contentful, GitHub, and recommendations for future development. Shipping a product isn’t finished when the interface looks complete, the next team needs to be able to understand and maintain it.",
              },
            ],
            image: "",
            imageAlt: "",
            caption: "",
          },
          {
            subheading: "Future Opportunities",
            description:
              "Testing and handoff identified three directions for the next team.",
            groups: [
              {
                title: "Smarter Matching",
                items: [
                  "Matching transparency and personalization",
                  "Peer Perspectives connected to matching",
                  "Certificate and matching notifications",
                ],
              },
              {
                title: "Trust and Safety",
                items: [
                  "Reporting, blocking management, moderation, admin tools",
                  "Stronger NP identity verification",
                  "Certification scanning and secure document storage",
                ],
              },
              {
                title: "Deeper Community",
                items: [
                  "Q&A and community functionality",
                  "Video mentorship",
                  "Local professional and wellness events",
                ],
              },
            ],
            image: "",
            imageAlt: "",
            caption: "",
          },
        ],
      },
    ],
    resultsSection: {
      decisionsTitle: "Key Design Decisions",
      decisions: [
        {
          title: "Peer Mentorship Over Hierarchy",
          description:
            "Chose a collaborative, user-led model so mentorship could emerge from several relationships instead of one assigned mentor, which also made the product easier to scale.",
        },
        {
          title: "A Familiar Gesture, A Professional Meaning",
          description:
            "Kept the swipe interaction users already understood, then rebuilt what the card actually said around years of experience, certification, specialty, and clinical setting.",
        },
        {
          title: "Designed For The Conversation, Not The Match",
          description:
            "Added the New Matches area, reminder cards, “Chat Now” prompts, and unread filtering so a match turned into an actual exchange rather than a passive connection.",
        },
        {
          title: "Content The Sponsor Can Maintain",
          description:
            "Moved NP Journey content into Contentful so the School of Nursing can update educational resources without modifying the application’s code.",
        },
        {
          title: "Scope Held To What Could Ship Responsibly",
          description:
            "Kept NP identity verification out of the MVP once reliable verification proved too complex and costly, and documented it as a future priority instead of shipping something unreliable.",
        },
      ],
      impactHeadline: {
        text: "Every tester rated NP Companion professional and easy to use, and would keep using it.",
        meta: "8 of 8 participants · four-week deployment",
      },
      impactText:
        "NP Companion shipped on iOS and Android, built with React Native and Expo and distributed through TestFlight. It was validated by moderated usability testing, a four-week deployment with DNP students, and technical testing that passed 57 of 58 requirements.",
      impactChips: [
        "8 usability testers",
        "4-week deployment",
        "57/58 requirements",
        "iOS + Android",
      ],
      impactText2:
        "The handoff included the working application, technical documentation, deployment instructions, account ownership, and recommendations for future development.",
    },
    // The research and design work itself, not the page's own sections. Five
    // steps rather than six because the pots are a fixed width and a sixth
    // overflows the shelf.
    processSteps: [
      {
            "title": "The Context",
            "description": "Supporting nurse practitioners as they transition into clinical practice",
            "target": "context"
      },
      {
            "title": "Initial Exploration",
            "description": "Framing transition challenges and choosing a peer mentorship model",
            "target": "research"
      },
      {
            "title": "Design",
            "description": "Exploring matching, conversation, tracking, and accessible interfaces",
            "target": "design"
      },
      {
            "title": "Build",
            "description": "Implementing the cross-platform product and validating the technology",
            "target": "build"
      },
      {
            "title": "Testing and Iteration",
            "description": "Moderated sessions, a four-week deployment, and insight-led changes",
            "target": "testing"
      },
      {
            "title": "Results",
            "description": "Product outcomes, handoff, and lessons for future development",
            "target": "results"
      }
],
  },
  {
    title: "Eventra",
    category: "Lifestyle",
    duration: "Oct 2025 - Dec 2025",
    description:
      "A local event discovery app that helps newcomers find things to do, connect with groups, and feel more at home in a new city.",
    role: "Product Designer",
    tools: ["Figma"],
    detailPlatform: "Mobile App",
    image: "/images/projects/eventra.png",
    imageAlt: "Eventra project preview",
    heroImage: "/images/projects/eventra/cover.png",
    heroImageAlt:
      "Eventra cover, showing two phone screens with a Soon Attending Events feed, messages, and a browsable event list",
    slug: "eventra",
    cta: "View Project",
    accent: "lavender",
    overview:
      "Eventra is a local event app that helps newcomers explore their city with ease. It brings event discovery, group connections, and photo sharing into one clean interface, making it easier to find things to do, meet people, and feel at home.",
    challenge:
      "Newcomers to a new city often struggle to find and join events that match their interests, social needs, and schedules. They either miss opportunities due to poor discovery tools or feel overwhelmed by cluttered event platforms. The challenge was to design an intuitive, inclusive platform that helps users explore, plan, and attend meaningful events with ease and confidence.",
    solution:
      "I designed Eventra, a mobile-first event discovery and planning app tailored to newcomers navigating new cities or campuses. Eventra allows users to browse curated events based on interests, filter by location, time, and category, and save or register for events directly. With a clean, community-friendly interface and thoughtful onboarding, Eventra fosters connection, belonging, and ease of access to social and professional opportunities.",
    figmaUrl:
      "https://www.figma.com/design/PLVr9jEdPq9b8vaF6I009C/Eventra?node-id=288-2325&t=a0vey5OHOuxg5web-1",
    heroLayout: "editorial",
    heroHeadline:
      "Moving somewhere new means missing everything worth *going* to. Eventra puts the city in one *feed*.",
    heroProblem:
      "Newcomers miss events that match their interests and schedule, either from weak discovery tools or from cluttered event platforms.",
    heroSolution:
      "Eventra curates events by interest, filters by location, time, and category, and lets newcomers save or register in a few taps.",
    video: "/videos/projects/eventra.mp4",
    research:
      "I explored the challenges newcomers face when settling into a new city and how event discovery can support connection and belonging.",
    design:
      "I designed an event discovery experience in Figma that surfaces interest-based local events and makes joining groups easy.",
    results:
      "This section will be updated as testing and implementation progress; the design aims to help newcomers feel more connected and at home.",
    reflection:
      "I learned how designing for belonging means considering emotional context, not just functionality.",
    processSections: [
      {
        id: "research",
        label: "Research",
        intro: [
          "The research explored how users, initially college students, later expanded to include young professionals and newcomers to a city, discover social events. While students were a natural starting point, it is discovered that event discovery challenges were shared across broader newcomer demographics.",
          "Many users expressed difficulties navigating scattered platforms, making new connections, and finding events that felt relevant and welcoming. This insight led to a broader focus on newcomers, not just students, to design a solution that is inclusive, scalable, and adaptable across life stages.",
        ],
        subheading: "User Interviews",
        description:
          "To understand behaviors, motivations, and frustrations around attending events in a new environment.",
        insights: [],
        image: "",
        imageAlt: "",
        caption: "",
        // ── One block per research method, each carrying its own evidence ──
        blocks: [
          {
            subheading: "User Interviews",
            description:
              "To understand behaviors, motivations, and frustrations around attending events in a new environment.",
            bodyTitle: "Interview Insights",
            bullets: [
              "Students often feel disconnected from social life during their first semester, especially when busy with classes or heavy course loads.",
              "Many rely on emails, word of mouth, or friends to find events, but information is scattered and easy to miss.",
              "Free food and social gatherings are the most appealing, they provide low-pressure ways to connect and save time or money.",
              "Several students mentioned missing events they would’ve attended because they didn’t hear about them in time.",
              "Discovery often depends on being part of active friend groups or following the right Instagram pages, creating unequal access to information.",
              "Students want a centralized, simple event hub that lists what’s happening around campus that is ideally updated weekly to avoid overload.",
              "Convenience and accessibility are key; students don’t want to spend time searching through emails or multiple apps.",
              "Personalization is valued, users want to see events that match their interests or what friends are attending.",
              "There’s a strong desire for something that feels authentic, social, and student-driven, not just an official university tool.",
              "Once students start attending more events, they feel more connected, comfortable, and confident navigating campus life.",
            ],
            image: "",
            imageAlt: "",
            caption: "",
          },
          {
            subheading: "Persona Development",
            description:
              "To represent newcomers, highlighting shared goals and unique constraints.",
            image: "/images/projects/eventra/persona.png",
            imageAlt:
              "Eventra persona representing a newcomer, with their goals, frustrations, and constraints",
            caption:
              "Persona representing newcomers, highlighting shared goals and unique constraints.",
          },
          {
            subheading: "Journey Mapping",
            description:
              "To visualize the emotional and practical stages users go through when discovering and planning events.",
            image: "/images/projects/eventra/journey-map.png",
            imageAlt:
              "Journey map of the emotional and practical stages of discovering and planning events",
            caption:
              "Journey map visualizing the emotional and practical stages users go through when discovering and planning events.",
          },
          {
            subheading: "Competitive Analysis",
            description:
              "To evaluate three existing platforms (CampusGroups, Eventbrite, and Meetup), identifying gaps and opportunities for improvement.",
            table: {
              columns: [
                "Features / Criteria",
                "CampusGroup",
                "MeetUp",
                "Eventbrite",
              ],
              rows: [
                ["Audience", "Student Only", "Public", "Public"],
                [
                  "Community Groups",
                  "✅ School clubs and organizations",
                  "✅ User-created Groups",
                  "❌ Events only",
                ],
                [
                  "Interest focused Event Discovery",
                  "❌ Emphasizes organizational affiliation over open discovery",
                  "✅ Strong interest filtering",
                  "✅ Some Filtering options",
                ],
                ["Pricing Visibility", "✅ Listed", "✅ Listed", "✅ Listed"],
                [
                  "Event Info Clarity",
                  "❌ Often vague or minimal",
                  "✅ Varies by organizer",
                  "✅ Clear & well-formatted",
                ],
                [
                  "Group Info Clarity",
                  "✅ Available",
                  "✅ Available",
                  "❌ Not Applicable",
                ],
                [
                  "UI Simplicity / Aesthetic",
                  "❌ Outdated, somehow cluttered",
                  "✅ Intuitive nut basic / outdated",
                  "✅ Modern & clean",
                ],
                [
                  "Mobile Experience (Engagement)",
                  "❌ Functional, but not engaging",
                  "✅ Engaging",
                  "✅ Smooth and modern",
                ],
              ],
              caption:
                "Competitive analysis of CampusGroups, Meetup, and Eventbrite across discovery, community, and mobile experience.",
            },
            image: "",
            imageAlt: "",
            caption: "",
          },
          {
            subheading: "Diary Task",
            description:
              "To track participants' thoughts, decisions, and behaviors in real-time as they tried to find and attend social events over several days.",
            numberedTitle: "Diary Study Questions",
            numbered: [
              {
                text: "What did you do today (in detailed and chronological order) that helped you explore or connect with your city?",
                note: "(e.g., attended a social event (campus or non-campus related), visited a café, joined a club, explored a new area, or even stayed in and saw something online)",
              },
              {
                text: "How did you find out about this activity or place?",
                note: "(e.g., social media, word of mouth, posters, local apps, campus newsletters, etc.)",
              },
              {
                text: "What motivated you to check it out (or not to go)?",
              },
              {
                text: "How did it make you feel?",
                note: "(e.g., welcomed, disconnected, curious, overwhelmed, inspired)",
              },
              {
                text: "What challenges did you face in finding or joining the experience, if any?",
              },
              {
                text: "What could have made discovering this event or experience easier or more enjoyable?",
              },
              {
                text: "Add any visuals if possible, like a flyer, social post, or photo that captures what you noticed today.",
              },
            ],
            image: "",
            imageAlt: "",
            caption: "",
          },
          {
            subheading: "Key Findings",
            description:
              "Three findings shaped what Eventra needed to solve for newcomers.",
            pointsCollapsible: true,
            points: [
              {
                title: "Limited Discoverability of Events",
                text: "People struggled to explore events that matched their interests. Existing platforms felt cluttered or too broad, with few tools to personalize or narrow down search results by time, interest, or location.",
              },
              {
                title: "Lack of Meaningful Community Connections",
                text: "People didn’t just want to attend events, they wanted to belong. They felt disconnected from existing groups or communities, with no clear way to join like-minded people or understand group dynamics before committing.",
              },
              {
                title: "Overwhelming Interfaces and Friction in Planning",
                text: "Participants often felt overwhelmed by dense event listings and scattered planning tools. There was a strong desire for a simplified, mobile-friendly experience that could streamline event discovery, RSVP, and calendar integration.",
              },
            ],
            image: "",
            imageAlt: "",
            caption: "",
          },
        ],
      },
      {
        id: "design",
        label: "Design",
        intro:
          "The design focused on creating a mobile-first platform that enables seamless event discovery, encourages community participation, and enhances user engagement through intuitive navigation and personalization features.",
        subheading: "Site Mapping",
        description:
          "Mapped out core user flows for exploring, joining, and creating events to ensure clarity across the platform’s structure.",
        insights: [],
        image: "",
        imageAlt: "",
        caption: "",
        blocks: [
          {
            subheading: "Site Mapping",
            description:
              "Mapped out core user flows for exploring, joining, and creating events to ensure clarity across the platform’s structure.",
            image: "/images/projects/eventra/site-map.png",
            imageAlt:
              "Site map of the core Eventra flows for exploring, joining, and creating events",
            caption: "",
          },
          {
            subheading: "Sketching",
            description:
              "Visualized early layout concepts for the home feed, event detail page, filters, and community features.",
            image: "/images/projects/eventra/sketches.png",
            imageAlt:
              "Sketches of the home feed, event detail page, filters, and community features",
            caption: "",
          },
          {
            subheading: "Wireframing",
            description:
              "Built mid-fidelity wireframes to define layout, interaction flow, and component behavior.",
            image: "/images/projects/eventra/wireframes.png",
            imageAlt:
              "Mid-fidelity wireframes defining layout, interaction flow, and component behavior",
            // Tall portrait board — narrowed so it doesn't dominate the section.
            imageSize: "medium",
            caption: "",
          },
          {
            subheading: "Hi-Fi Prototyping",
            description:
              "Developed a high-fidelity prototype to reflect brand identity and test real interactions.",
            // The high-fidelity screens are shown under Refinement below.
            image: "",
            imageAlt: "",
            caption: "",
          },
          {
            subheading: "Accessibility Testing",
            description:
              "Reviewed color contrast, touch targets, and element spacing to align with WCAG 2.1 AA standards and ensure an inclusive, mobile-accessible experience.",
            image: "",
            imageAlt: "",
            caption: "",
          },
          {
            subheading: "Progress Check",
            description:
              "Gathered targeted feedback on navigation, clarity, and accessibility",
            image: "",
            imageAlt: "",
            caption: "",
          },
          {
            subheading: "Refinement",
            description:
              "Iterated on designs based on insights (e.g., improving search filters, updating icons, and enhancing accessibility).",
            image: "/images/projects/eventra/refinement.png",
            imageAlt:
              "High-fidelity Eventra screens after refinement, with improved search filters, updated icons, and better contrast",
            caption:
              "High-fidelity screens after refinement, with improved search filters, updated icons, and stronger contrast.",
          },
          {
            subheading: "Overall Design Phase",
            description:
              "The hardest problem, the biggest win, and the change that came directly out of critique.",
            points: [
              {
                title: "Key challenge",
                text: "Balancing Eventra’s dark, vibrant visual style with readability and accessibility, especially for high-frequency actions like “Manage Reservation” and navigation buttons.",
              },
              {
                title: "Key accomplishment",
                text: "Designing separate overlay filter panels for Events and Groups so users could narrow results quickly (time, location, category, size, price) without breaking the browsing flow.",
              },
              {
                title: "Key iteration from feedback",
                text: "After my advisor's critique, I used a WCAG contrast checker to adjust button colors to a darker purple-blue, standardized icon style across screens, and updated group cards to display member count + category for faster scanning.",
              },
            ],
            pointsLayout: "grid",
            image: "",
            imageAlt: "",
            caption: "",
          },
        ],
      },
      {
        id: "results",
        label: "Results",
        subheading: "Results",
        description: "",
        insights: [],
        image: "",
        imageAlt: "",
        caption: "",
      },
      {
        id: "reflection",
        label: "Reflection",
        subheading: "What I learn..",
        description: "",
        insights: [],
        image: "",
        imageAlt: "",
        caption: "",
        blocks: [
          {
            subheading: "What I learn..",
            description: "Key takeaways from the project",
            pointsCollapsible: true,
            points: [
              {
                title: "Discoverability Is Emotional, Not Just Logical",
                text: "Users weren’t just looking for events; they were looking for belonging, identity, and low-friction discovery.",
              },
              {
                title: "Peer Presence Drives Engagement",
                text: "Seeing what friends or clubs are attending influenced event turnout more than event content or design.",
              },
            ],
            image: "",
            imageAlt: "",
            caption: "",
          },
        ],
      },
    ],
    resultsSection: {
      decisionsTitle: "Key Contributions & Design Decisions",
      decisions: [
        {
          title: "Personalized Event Feed",
          description:
            "Designed an interest-based event feed that adapts to user preferences, improving discoverability and reducing decision fatigue.",
        },
        {
          title: "Community-Centric Features",
          description:
            "Integrated follower and group functions that highlight what peers are attending, fostering social belonging and campus connection.",
        },
        {
          title: "Streamlined Exploration & Filters",
          description:
            "Created mobile-friendly filters and search interactions to help students quickly find relevant events across categories.",
        },
        {
          title: "Moments Photo Wall",
          description:
            "Introduced a dedicated space for users to share and browse event photos, helping build excitement, showcase memories, and drive post-event engagement.",
        },
      ],
    },
    processSteps: [
      {
            "title": "The Context",
            "description": "Helping newcomers find local events and build social connections",
            "target": "context"
      },
      {
            "title": "Initial Exploration",
            "description": "Interviews, personas, journey mapping, competitors, and a diary task",
            "target": "research"
      },
      {
            "title": "Design",
            "description": "Mapping event flows and developing sketches into an interactive prototype",
            "target": "design"
      },
      {
            "title": "Testing and Iteration",
            "description": "Accessibility checks and feedback on navigation, filters, and clarity",
            "target": "design-4"
      },
      {
            "title": "Results",
            "description": "Personalized discovery, community features, and project takeaways",
            "target": "results"
      }
],
  },
  {
    title: "Bloom Meadworks",
    category: "Email Onboarding UX",
    duration: "Sept 2025 - Dec 2025",
    description:
      "Improved Bloom Meadworks' email onboarding experience by identifying user needs, drop-off points, and sign-up friction through interviews, surveys, and Mailchimp data.",
    role: "UX Designer",
    tools: ["Figma", "User Interviews", "Surveys", "Mailchimp"],
    // Detail-page metadata (from the BLOM deck) — homepage card keeps the
    // fields above.
    detailCategory: "Email Marketing & Onboarding",
    detailRole: "UX Designer & Researcher (Team Client-based Project)",
    detailTools: ["Figma", "Mailchimp"],
    detailPlatform: "Email & Web",
    image: "/images/projects/bloom-meadworks.png",
    imageAlt: "Bloom Meadworks project preview",
    heroImage: "/images/projects/bloom-meadworks/cover.png",
    heroImageAlt:
      "BLOM Mead + Cider cover, showing the brand logo with a bee, wheat, and honeycomb above the BLOM Mead + Cider wordmark",
    slug: "bloom-meadworks",
    cta: "View Project",
    accent: "honey",
    overview:
      "Bløm Mead + Cider is an Ann Arbor mead and cider company built on locally sourced ingredients and community. Our team strengthened its owned marketing by redesigning how customers discover, join, and engage with its email list.",
    challenge:
      "Bløm wanted to reduce its reliance on social media marketing by strengthening email as an owned customer channel. However, the existing experience presented opportunities to improve how users discovered and joined the mailing list, as well as how new subscribers were introduced to the brand. The challenge was to understand what motivates users to subscribe, what makes email pop-ups feel intrusive, and what content keeps subscribers engaged, then translate those findings into an email onboarding experience that increases sign-ups without disrupting the browsing experience.",
    solution:
      "Our team redesigned Bløm's email onboarding experience around two key touchpoints: email capture and the welcome series. We designed a delayed email pop-up and persistent embedded form to give users multiple, low-friction opportunities to subscribe. We also created a three-email welcome series that gradually introduces subscribers to Bløm through its brand story, products, incentives, events, and community. The system was designed to increase sign-ups and engagement while maintaining Bløm's friendly, community-driven brand identity.",
    figmaUrl:
      "https://www.figma.com/design/PV8XldCZ9PHmMkqWpAxhb9/MOUX-Design?node-id=212-61&t=MzHAqOQxTSELrval-1",
    heroLayout: "editorial",
    heroHeadline:
      "Bløm’s audience lived on *social*, not on a list it *owns*. The email experience changes that.",
    heroProblem:
      "Bløm relied on social media to reach customers, and its site gave people few reasons, and few chances, to join the email list.",
    heroSolution:
      "A delayed pop-up and an embedded form capture sign-ups without interrupting browsing, then a three-email welcome series introduces the brand.",
    research:
      "I conducted user interviews and surveys and reviewed Mailchimp data to identify needs, drop-off points, and sign-up friction in the email onboarding.",
    design:
      "I reworked the onboarding flow based on the research findings to better match user expectations and reduce friction at key steps.",
    results:
      "This section will be updated as testing and implementation progress; the changes aim to reduce drop-off and improve onboarding clarity.",
    reflection:
      "I learned how combining qualitative and quantitative research builds a fuller picture of where and why users disengage.",
    processSections: [
      {
        id: "research",
        label: "Research",
        intro:
          "The research focused on understanding how users perceive email sign-ups and welcome emails, what motivates them to subscribe, and what causes them to disengage. We combined behavioral data, competitive research, quantitative feedback, and qualitative interviews to understand both what users were doing and why they were doing it. The findings were then synthesized through affinity mapping and translated directly into design recommendations.",
        subheading: "Mailchimp Analytics Review",
        description:
          "Analyzed click rates, impressions, subscriber growth trends, unsubscribe patterns, high-performing email topics, seasonal engagement shifts, and acquisition sources.",
        insights: [],
        image: "",
        imageAlt: "",
        caption: "",
        blocks: [
          {
            subheading: "Mailchimp Analytics Review",
            description:
              "Analyzed click rates, impressions, subscriber growth trends, unsubscribe patterns, high-performing email topics, seasonal engagement shifts, and acquisition sources.",
            survey: [
              {
                kind: "metrics",
                title: "Bløm's Email List At A Glance",
                metrics: [
                  {
                    value: "7.8%",
                    count: { to: 7.8, suffix: "%", decimals: 1 },
                    label: "Click Rate This Month",
                    delta: {
                      direction: "down",
                      tone: "bad",
                      text: "Off the 8% the previous few months held, with August running ahead of September",
                    },
                  },
                  {
                    // No delta: impressions held flat, and an arrow either way
                    // would claim a movement the data doesn't show.
                    value: "120 to 130",
                    label: "Impressions Per Email",
                  },
                  {
                    value: "6,840",
                    count: { to: 6840 },
                    label: "Subscribers On The List",
                  },
                  {
                    value: "-2%",
                    count: { to: 2, prefix: "-", suffix: "%" },
                    label: "Subscribers, Past 30 Days",
                    delta: {
                      direction: "down",
                      tone: "bad",
                      text: "About 35 people left, most of them around September 23",
                    },
                  },
                  {
                    value: "+297%",
                    count: { to: 297, prefix: "+", suffix: "%" },
                    label: "Subscribers, Year Over Year",
                    delta: {
                      direction: "up",
                      tone: "good",
                      text: "The list has grown almost fourfold since this point last year",
                    },
                  },
                  {
                    value: "+35.3%",
                    count: { to: 35.3, prefix: "+", suffix: "%", decimals: 1 },
                    label: "Embedded Form Sign-Ups",
                    delta: {
                      direction: "up",
                      tone: "good",
                      text: "The fastest-growing source, though Square has collected the most over time",
                    },
                  },
                ],
              },
            ],
            bodyTitle: "What The Numbers Pointed To",
            bullets: [
              "Product-led emails earned the highest click rates, including the return of the black currant mead.",
              "Impressions held around 120 to 130, with one spike on August 13 worth tracing back to the post behind it.",
              "Square has collected the most subscribers over time, but the embedded form is the source growing fastest, which made it worth designing for alongside the pop-up.",
              "The dip around September 23 was a single drop rather than a steady leak, so the year-over-year picture stayed strong.",
            ],
            image: "",
            imageAlt: "",
            caption: "",
          },
          {
            subheading: "Competitive Audit",
            description:
              "Benchmarked B. Nektar, Grizzly Peak, Virtue Cider, and Schramm's Mead to compare email capture strategies, incentives, embedded forms, website tone, and UX patterns.",
            table: {
              columns: [
                "Features / Criteria",
                "B. Nektar",
                "Grizzly Peak",
                "Virtue Cider",
                "Schramm's Mead",
              ],
              rows: [
                [
                  "Email Sign-Up",
                  "⚠️ Limited / difficult to find",
                  "✅ Footer form",
                  "✅ Newsletter banner",
                  "⚠️ Special-offer login",
                ],
                [
                  "Email Pop-Up",
                  "❌ No email pop-up",
                  "❌ None",
                  "❌ None",
                  "❌ None",
                ],
                [
                  "Embedded Email Form",
                  "❌ Not prominent",
                  "✅ Footer",
                  "✅ Prominent newsletter section",
                  "❌ Not identified",
                ],
                [
                  "Sign-Up Incentive",
                  "❌ None identified",
                  "❌ None identified",
                  "⚠️ Cider Society benefits",
                  "⚠️ Special offer",
                ],
                [
                  "Non-Intrusive Experience",
                  "✅ Minimal interruptions",
                  "✅ No pop-ups",
                  "✅ Simple sign-up",
                  "✅ Minimal interruptions",
                ],
                [
                  "Brand Consistency",
                  "✅ Strong edgy identity",
                  "✅ Strong visual consistency",
                  "✅ Strong farm-inspired identity",
                  "✅ Consistent black & white",
                ],
                [
                  "Content Clarity",
                  "✅ Concise & direct",
                  "✅ Easy to scan",
                  "✅ Simple & user-friendly",
                  "⚠️ More complex navigation",
                ],
                [
                  "Clear Online Ordering",
                  "✅ Strong purchase focus",
                  "✅ Clear ordering links",
                  "✅ Clear ordering system",
                  "✅ Add-to-cart flow",
                ],
                [
                  "Community / Events",
                  "⚠️ Limited",
                  "✅ Events highlighted",
                  "✅ Cider Society",
                  "❌ Not identified",
                ],
                [
                  "Overall Opportunity",
                  "Improve email discoverability",
                  "Strong embedded-form reference",
                  "Strong subscription visibility",
                  "Simplify email capture",
                ],
              ],
              colWidths: ["20%", "20%", "20%", "20%", "20%"],
              caption:
                "Competitive audit benchmarking Bløm against four Michigan mead and cider brands on email capture and UX.",
            },
            image: "",
            imageAlt: "",
            caption: "",
          },
          {
            subheading: "User Survey",
            description:
              "Collected quantitative feedback about pop-up perception, incentives, welcome-email behavior, preferred content, and email cadence.",
            // Percentages are the survey's own rounded figures over 46
            // responses, so a five-point scale can total 100.1 rather than 100.
            survey: [
              {
                kind: "stats",
                title: "Who We Heard From",
                stats: [
                  { value: "93%", percent: 93, label: "Aged 18 To 25" },
                  { value: "76.1%", percent: 76.1, label: "Shop On Mobile" },
                  { value: "71.7%", percent: 71.7, label: "Shop On Desktop" },
                  {
                    value: "56.5%",
                    percent: 56.5,
                    label: "Shop Weekly Or More Often",
                  },
                ],
              },
              {
                kind: "stats",
                title: "Exposure To Email Sign-Ups",
                stats: [
                  {
                    value: "95.7%",
                    percent: 95.7,
                    label:
                      "Visited or bought from a retail website in the past three months",
                  },
                  {
                    value: "87%",
                    percent: 87,
                    label: "Have seen an email sign-up or pop-up form",
                  },
                  {
                    value: "65.2%",
                    percent: 65.2,
                    label: "Have interacted with a welcome email series",
                  },
                ],
              },
              {
                kind: "likert",
                title: "Incentives Drive Sign-Ups",
                question:
                  "How likely are you to subscribe if the website offers a discount or incentive in exchange for your email?",
                responses: 46,
                segments: [
                  { label: "Very Unlikely", count: 1, percent: 2.2 },
                  { label: "Unlikely", count: 9, percent: 19.6 },
                  { label: "Neutral", count: 13, percent: 28.3 },
                  { label: "Likely", count: 17, percent: 37 },
                  { label: "Very Likely", count: 6, percent: 13 },
                ],
                takeaway:
                  "50% leaned likely or very likely to subscribe for a discount, against 21.8% leaning the other way. An incentive was the clearest lever we had for getting an address at all.",
              },
              {
                kind: "bars",
                title: "What Makes People Close A Pop-Up",
                question:
                  "What is most likely to make you close a pop-up? (Select up to two)",
                responses: 46,
                bars: [
                  {
                    label: "The message feels pushy or guilt-trippy",
                    count: 36,
                    percent: 78.3,
                  },
                  {
                    label: "It covers too much of the page",
                    count: 28,
                    percent: 60.9,
                  },
                  {
                    label: "Too many fields to fill out",
                    count: 26,
                    percent: 56.5,
                  },
                  { label: "It appears too soon", count: 24, percent: 52.2 },
                  { label: "No incentive", count: 1, percent: 2.2 },
                  { label: "No benefits to me", count: 1, percent: 2.2 },
                ],
                takeaway:
                  "Tone outranked timing. Pop-ups got closed for how they asked as often as for when they asked, so the wording mattered as much as the delay.",
              },
              {
                kind: "likert",
                title: "Welcome Emails Rarely Get Read",
                question: "How likely are you to read through a welcome email?",
                responses: 46,
                segments: [
                  { label: "Very Unlikely", count: 11, percent: 23.9 },
                  { label: "Unlikely", count: 24, percent: 52.2 },
                  { label: "Neutral", count: 6, percent: 13 },
                  { label: "Likely", count: 4, percent: 8.7 },
                  { label: "Very Likely", count: 1, percent: 2.2 },
                ],
                takeaway:
                  "76.1% leaned unlikely to read a welcome email at all, and only 10.9% leaned likely. The first email had to earn its opening in a line or two rather than assume attention.",
              },
              {
                kind: "bars",
                title: "What People Want In A Welcome Email",
                question:
                  "What kind of content would be helpful to receive in a welcome email?",
                responses: 46,
                bars: [
                  { label: "Deals & discounts", count: 45, percent: 97.8 },
                  { label: "Products", count: 21, percent: 45.7 },
                  { label: "Events", count: 15, percent: 32.6 },
                  { label: "Brand's story", count: 9, percent: 19.6 },
                ],
                takeaway:
                  "Deals and discounts were near-unanimous at 97.8%, while the brand story most welcome emails open with came last at 19.6%. The offer had to lead and the story had to follow it.",
              },
            ],
            pointsTitle: "What Customers Want",
            pointsLayout: "features",
            points: [
              {
                icon: "tag",
                title: "The Offer First",
                text: "97.8% named deals and discounts as the content worth receiving, ahead of products, events, and the brand story.",
              },
              {
                icon: "gift",
                title: "A Reason To Hand Over An Email",
                text: "An incentive moved 50% toward subscribing. Without one, the ask reads as an interruption with nothing behind it.",
              },
              {
                icon: "clock",
                title: "Room To Browse First",
                text: "52.2% close a pop-up that arrives too soon, so email capture had to follow the visit rather than open it.",
              },
              {
                icon: "pen-line",
                title: "One Field, Not Five",
                text: "56.5% close pop-ups that ask for too much. An email address is the only thing worth asking for at that moment.",
              },
              {
                icon: "mail",
                title: "Three To Four Emails, Two Weeks",
                text: "Short, clean, value-first messages with one clear call to action each, at a pace that does not wear out its welcome.",
              },
            ],
            image: "",
            imageAlt: "",
            caption: "",
          },
          {
            subheading: "User Interviews & Affinity Mapping",
            description:
              "Explored deeper motivations and emotions surrounding email sign-ups, including trust, value, tone, frequency, and common annoyance triggers.",
            bodyText:
              "We then synthesized those findings into recurring themes around content clarity, visual design, brand voice, personalization, frequency, trust, pop-up timing, placement, and user frustration, mapping the email series and the pop-up separately.",
            imageAspect: "1 / 1",
            images: [
              {
                src: "/images/projects/bloom-meadworks/affinity-email.jpg",
                alt: "Affinity map of interview findings about the welcome email series",
                caption: "Affinity map for the welcome email series.",
              },
              {
                src: "/images/projects/bloom-meadworks/affinity-popup.jpg",
                alt: "Affinity map of interview findings about the email capture pop-up",
                caption: "Affinity map for the email capture pop-up.",
              },
            ],
            image: "",
            imageAlt: "",
            caption: "",
          },
          {
            subheading: "Key Findings",
            description:
              "Three findings shaped what the email onboarding experience had to get right.",
            pointsCollapsible: true,
            points: [
              {
                title: "Incentives Drive Sign-Ups",
                text: "Discounts emerged as one of the strongest motivators for subscribing. Survey findings showed that users were more willing to provide their email when they received a clear, tangible benefit, while 97.8% identified deals and discounts as content they wanted to receive in welcome emails.",
              },
              {
                title: "Timing & Intrusiveness Matter",
                text: "Users strongly disliked email pop-ups that interrupted their browsing experience. 52.2% disliked pop-ups that appeared too soon, while other major frustrations included pushy messaging, oversized pop-ups, and forms requiring too many fields. This showed that email capture needed to happen at the right moment rather than immediately demanding attention.",
              },
              {
                title: "Clarity, Control & Relevance Build Trust",
                text: "Users preferred straightforward, useful emails over aggressive promotional messaging. They wanted concise content, clear visual hierarchy, friendly brand language, manageable frequency, and greater control over how often they heard from a brand. These findings showed that successful email onboarding was not simply about capturing an address, it was about respecting users' attention after they subscribed.",
              },
            ],
            image: "",
            imageAlt: "",
            caption: "",
          },
        ],
      },
      {
        id: "design",
        label: "Design",
        intro:
          "The design focused on creating an email system that increases sign-ups and engagement without disrupting the user experience, while remaining consistent with Bløm's existing brand. Research findings shaped two primary areas of the experience: email capture and the welcome email series.",
        subheading: "Create Design System",
        description:
          "Built a reusable design system so every email capture and welcome-email screen draws from the same palette, type styles, and components.",
        insights: [],
        image: "",
        imageAlt: "",
        caption: "",
        blocks: [
          {
            subheading: "Create Design System",
            description:
              "Built a reusable design system so every email capture and welcome-email screen draws from the same palette, type styles, and components.",
            bodyText:
              "Defining the system first meant imagery, offers, and events could be swapped without rebuilding a layout, and it kept the pop-up and the welcome series unmistakably Bløm across desktop and mobile.",
            image: "/images/projects/bloom-meadworks/design-system.png",
            imageAlt:
              "Bløm design system with the color palette, type styles, and reusable email components",
            caption:
              "The Bløm design system: color palette, type styles, and the reusable components behind every template.",
          },
          {
            subheading: "Wireframes",
            description:
              "Wireframed both touchpoints before visual design: the three-email welcome series and the delayed email capture pop-up.",
            bodyText:
              "Working in low fidelity kept the focus on structure, so we could settle content order, form length, and where the embedded form sat on the site before committing to visuals.",
            imageAspect: "16 / 9",
            images: [
              {
                src: "/images/projects/bloom-meadworks/email-wireframe.png",
                alt: "Wireframes for the three welcome emails",
                caption: "Wireframes for the three-email welcome sequence.",
              },
              {
                src: "/images/projects/bloom-meadworks/popup-wireframe.png",
                alt: "Wireframes for the delayed email capture pop-up and embedded form",
                caption:
                  "Wireframes for the delayed pop-up and persistent embedded form.",
              },
            ],
            image: "",
            imageAlt: "",
            caption: "",
          },
          {
            subheading: "Iteration & Refinement",
            description:
              "Refined messaging, visual hierarchy, timing, content structure, and brand consistency based on research findings and team feedback.",
            // Both high-fidelity boards are tall portraits, so the shared frame
            // is portrait too and neither loses much height to letterboxing.
            imageAspect: "4 / 5",
            images: [
              {
                src: "/images/projects/bloom-meadworks/email-hifi.png",
                alt: "The three finished welcome emails: brand story, flavors and offer reminder, and community",
                caption:
                  "The finished sequence: Welcome & Thank You, Flavors & Offer Reminder, and Join the Community.",
              },
              {
                src: "/images/projects/bloom-meadworks/popup-hifi.png",
                alt: "High-fidelity Join the Hive pop-up and embedded email form, in desktop and mobile",
                caption:
                  "High-fidelity email capture: the delayed pop-up and the embedded form at the bottom of the site.",
              },
            ],
            image: "",
            imageAlt: "",
            caption: "",
          },
          {
            subheading: "Overall Design Phase",
            description:
              "The hardest problem, the biggest win, and the decision that shaped the whole system.",
            points: [
              {
                title: "Key challenge",
                text: "Increasing email sign-ups without creating another disruptive marketing experience. Users wanted incentives, but they also strongly disliked intrusive pop-ups, aggressive messaging, and excessive email frequency.",
              },
              {
                title: "Key accomplishment",
                text: "Designed a complete email onboarding system consisting of a delayed email pop-up, persistent embedded form, and three-email welcome series that balances conversion goals with user trust and Bløm's brand identity.",
              },
              {
                title: "Key design decision",
                text: "Instead of relying on one aggressive email capture moment, we created multiple opportunities for users to subscribe. The pop-up appears after 5 seconds of browsing, while the embedded form remains available at the bottom of the website for users who prefer to subscribe on their own terms.",
              },
            ],
            pointsLayout: "grid",
            image: "",
            imageAlt: "",
            caption: "",
          },
        ],
      },
      {
        id: "results",
        label: "Results",
        subheading: "Results",
        description: "",
        insights: [],
        image: "",
        imageAlt: "",
        caption: "",
      },
      {
        id: "reflection",
        label: "Reflection",
        subheading: "What I learn..",
        description: "",
        insights: [],
        image: "",
        imageAlt: "",
        caption: "",
        blocks: [
          {
            subheading: "What I learn..",
            description:
              "Three lessons from designing an email onboarding system for a client.",
            pointsCollapsible: true,
            points: [
              {
                title: "Conversion and User Experience Need to Work Together",
                text: "Increasing email capture wasn't about showing users more pop-ups. Research showed that timing, tone, visual simplicity, and user control were just as important as the incentive itself.",
              },
              {
                title: "Research Should Directly Shape Design Decisions",
                text: "Findings such as users disliking immediate pop-ups, preferring discounts, and wanting concise visual emails translated directly into the delayed pop-up, 10% incentive, embedded form, and three-email welcome sequence.",
              },
              {
                title:
                  "Designing for the Client Means Designing Beyond Handoff",
                text: "Creating reusable templates made the solution easier for Bløm to maintain, update, and adapt for future products, events, and campaigns without redesigning the entire system.",
              },
            ],
            image: "",
            imageAlt: "",
            caption: "",
          },
        ],
      },
    ],
    resultsSection: {
      decisionsTitle: "Key Contributions & Design Decisions",
      decisions: [
        {
          title: "Delayed Email Pop-Up",
          description:
            "Designed desktop and mobile pop-ups that appear after five seconds of browsing, giving users time to engage with the website before being prompted to subscribe.",
        },
        {
          title: "Embedded Email Capture",
          description:
            "Added a persistent embedded form near the bottom of the website, providing a lower-pressure alternative for users who prefer to subscribe on their own terms.",
        },
        {
          title: "Clear Incentive Strategy",
          description:
            "Introduced the message “Join the Hive for 10% off your first purchase”, making the value of subscribing immediately understandable.",
        },
        {
          title: "Three-Email Welcome Series",
          description:
            "Structured onboarding around three stages: Welcome & Thank You, Flavors & Offer Reminder, and Join the Community, moving users from brand trust to product awareness and eventually community connection.",
        },
        {
          title: "Visual & Brand Consistency",
          description:
            "Used Bløm's product photography, existing visual identity, concise content, and clear hierarchy to create a system that feels integrated with the broader brand rather than like generic marketing.",
        },
        {
          title: "Sustainable Design System",
          description:
            "Created reusable templates whose imagery, offers, event information, and content can be updated as Bløm's business priorities evolve without requiring the underlying design to be rebuilt.",
        },
      ],
      impactTitle: "Business Value",
      impactText:
        "Implementation happens after handoff, so there is no post-launch performance data yet. What follows are the outcomes the research supports, rather than results already measured.",
      impactText2:
        "The redesigned system creates opportunities to improve three areas of Bløm's email funnel:",
      impactBullets: [
        "More Subscribers: research indicated that incentives increase willingness to subscribe, supporting the decision to prominently feature a discount in the email capture experience.",
        "More Interaction: once subscribed, users showed interest beyond discounts, with 45.7% wanting product content and 32.6% wanting event content, informing the structure of the welcome series.",
        "More Retention: the system prioritizes concise content, manageable frequency, visual storytelling, and a friendly tone to build a longer-term relationship instead of overwhelming new subscribers immediately after sign-up.",
      ],
    },
    processSteps: [
      {
            "title": "The Context",
            "description": "Strengthening a local meadery’s email sign-up and welcome experience",
            "target": "context"
      },
      {
            "title": "Initial Exploration",
            "description": "Email analytics, competitor patterns, surveys, and customer interviews",
            "target": "research"
      },
      {
            "title": "Design",
            "description": "A shared visual system and wireframes for capture and welcome emails",
            "target": "design"
      },
      {
            "title": "Refinement",
            "description": "Using research and team feedback to refine timing, messaging, and hierarchy",
            "target": "design-2"
      },
      {
            "title": "Results",
            "description": "Email capture and welcome-series deliverables, with lessons for the client",
            "target": "results"
      }
],
  },
  {
    title: "PrepMate",
    category: "Lifestyle",
    duration: "Sept 2025 - Nov 2025",
    description:
      "A meal planning app that helps busy college students simplify meal prep, stay on budget, and cook more efficiently.",
    role: "UX/UI Designer (Individual)",
    tools: ["Figma"],
    detailPlatform: "Mobile App",
    image: "/images/projects/prepmate.png",
    imageAlt: "PrepMate project preview",
    heroImage: "/images/projects/prepmate/cover.png",
    heroImageAlt:
      "PrepMate cover — two phone screens showing the daily cooking home screen and a Pad Kra Pao recipe with nutrition, servings, and instructions",
    slug: "prepmate",
    cta: "View Project",
    accent: "yellow",
    overview:
      "PrepMate is a meal planning app that helps busy college students cook smarter, not harder. It simplifies weekly prep through personalized scheduling, recipe discovery, and auto-generated grocery lists, so eating well takes less time and money.",
    challenge:
      "Busy college students often struggle to balance academics, social life, and healthy eating. Many rely on repetitive meals or takeout due to limited time, energy, and equipment. The challenge was to design an interactive, accessible app that helps students plan and prepare nutritious, budget-friendly meals, making meal prep easier, faster, and more enjoyable.",
    solution:
      "I designed PrepMate, an app that streamlines meal planning for busy students through smart scheduling, personalized recipe recommendations, recipe exploration, auto-generated grocery lists, and in-app grocery checkout integrated with third-party supermarkets. The app encourages healthier habits by combining intuitive planning tools and engaging recipe discovery, all within a clean, motivating, and user-friendly interface.",
    figmaUrl:
      "https://www.figma.com/design/hRwIsqxEav5FYKiyKAkQqg/PrepMate?node-id=1-6033&t=wioMwiNGuNYh2Vuf-1",
    heroLayout: "editorial",
    heroHeadline:
      "Between classes and a tight budget, students *default* to takeout. PrepMate *plans* the week instead.",
    heroProblem:
      "Students juggling academics, work, and a budget fall back on takeout or the same few meals, with little time or equipment to cook.",
    heroSolution:
      "PrepMate builds the week: smart scheduling, personalized recipes, auto-generated grocery lists, and checkout with third-party supermarkets.",
    video: "/videos/projects/prepmate.mp4",
    research:
      "I looked into how busy college students plan meals around tight schedules and budgets, and where existing tools fall short.",
    design:
      "I designed an individual concept in Figma focused on streamlined meal selection, budgeting support, and easy prep-ahead planning.",
    results:
      "This section will be updated as testing and implementation progress; the concept aims to make meal planning simpler and more affordable.",
    reflection:
      "I learned how to scope a focused solution as a solo designer and prioritize the features that matter most.",
    processSections: [
      {
        id: "research",
        label: "Research",
        intro:
          "The research explored how college students manage meal preparation amid packed academic and social schedules. Findings revealed a strong need for a tool that simplifies planning, introduces variety, and reduces the stress of daily cooking decisions. Students wanted a system that helps them save time, maintain healthy habits, and stay within budget, without sacrificing taste or comfort.",
        subheading: "User Interviews",
        description:
          "To understand student behaviors, pain points, and motivations related to meal planning and cooking routines.",
        insights: [],
        image: "",
        imageAlt: "",
        caption: "",
        blocks: [
          {
            subheading: "User Interviews",
            description:
              "To understand student behaviors, pain points, and motivations related to meal planning and cooking routines.",
            bodyTitle: "Interview Insights",
            bullets: [
              "Students balance packed schedules with flexible eating habits.",
              "Some students skip or delay breakfast, while others meal-prep to save time during busy class days.",
              "Meal choices center on affordable, versatile ingredients valued for taste, nutrition, and easy preparation.",
              "When workloads spike, students often put convenience first, turning to fast food or repeating the same meals, though they still try to aim for balanced diets with vegetables and proteins.",
              "Meal plays an important emotional role, providing comfort and cultural connection to family and home.",
              "Many desire more variety and freshness in their diets but feel limited by time, energy, or equipment.",
              "Eating out is treated as a social or occasional treat, helping students manage both cost and enjoyment.",
              "Cooking can be a source of stress relief and enjoyment, particularly when experimenting with different cuisines.",
            ],
            image: "",
            imageAlt: "",
            caption: "",
          },
          {
            subheading: "Persona Development",
            description:
              "To capture key user segments like busy students and student-athletes, highlighting their distinct goals and constraints.",
            imageAspect: "4 / 5",
            images: [
              {
                src: "/images/projects/prepmate/persona-1.png",
                alt: "Persona 1 — busy college student",
                caption: "Persona 1: a busy college student.",
              },
              {
                src: "/images/projects/prepmate/persona-2.png",
                alt: "Persona 2 — student-athlete",
                caption: "Persona 2: a student-athlete.",
              },
            ],
            image: "",
            imageAlt: "",
            caption: "",
          },
          {
            subheading: "Journey Mapping",
            description:
              "To visualize the meal prep process from planning to cooking, uncovering friction points and opportunities for improvement.",
            image: "/images/projects/prepmate/journey-map.png",
            imageAlt:
              "Journey map of the meal prep process from planning to cooking",
            caption:
              "Journey map visualizing the meal prep process from planning to cooking, and the friction points along the way.",
          },
          {
            subheading: "Key Findings",
            description:
              "Three themes shaped what PrepMate needed to solve for students.",
            pointsCollapsible: true,
            points: [
              {
                title: "Time Management",
                text: "Students struggled to balance cooking, studying, and social commitments. They desired an easier way to organize their weekly meal prep and grocery planning.",
              },
              {
                title: "Variety and Engagement",
                text: "Repetitive meals led to boredom and reduced motivation. Students wanted quick access to new, budget-friendly recipes that fit their taste and dietary goals.",
              },
              {
                title: "Accessibility and Convenience",
                text: "Many relied on limited kitchen tools or had unpredictable schedules. They needed a simple, mobile-first app that streamlines meal prep, grocery shopping, and recipe discovery.",
              },
            ],
            image: "",
            imageAlt: "",
            caption: "",
          },
        ],
      },
      {
        id: "design",
        label: "Design",
        intro:
          "The design concept focused on creating a seamless and motivating experience that helps students plan, prep, and cook efficiently. PrepMate was designed to simplify meal organization while keeping the process engaging and visually clean.",
        subheading: "Site Mapping",
        description:
          "Outlined the core user flows for planning meals, exploring recipes, and generating grocery lists to ensure intuitive navigation.",
        insights: [],
        image: "",
        imageAlt: "",
        caption: "",
        blocks: [
          {
            subheading: "Site Mapping",
            description:
              "Outlined the core user flows for planning meals, exploring recipes, and generating grocery lists to ensure intuitive navigation.",
            image: "/images/projects/prepmate/site-map.png",
            imageAlt:
              "Site map of the core PrepMate flows for planning, recipes, and grocery lists",
            caption: "",
          },
          {
            subheading: "Sketching",
            description:
              "Explored layout ideas for the homepage, weekly schedule view, and recipe detail screens.",
            image: "/images/projects/prepmate/sketches.png",
            imageAlt:
              "Sketches exploring the homepage, weekly schedule, and recipe detail layouts",
            // Tall board, and the file is only 892px wide — narrowed so it
            // stays crisp instead of being upscaled to the full column.
            imageSize: "medium",
            caption: "",
          },
          {
            subheading: "Wireframing",
            description:
              "Translated sketches into low-fidelity screens to visualize hierarchy, interactions, and feature placement.",
            // The annotated sketches above stand in for this stage.
            image: "",
            imageAlt: "",
            caption: "",
          },
          {
            subheading: "High-Fidelity Prototyping",
            description:
              "Built a polished prototype in Figma to demonstrate real user flows such as scheduling, grocery checkout, and recipe exploration.",
            image: "/images/projects/prepmate/hifi-prototype.png",
            imageAlt:
              "High-fidelity PrepMate screens for scheduling, grocery checkout, and recipe exploration",
            caption: "",
          },
          {
            subheading: "Refinement",
            description:
              "Incorporated usability feedback to improve accessibility, visual hierarchy, and clarity in the scheduling and recipe features.",
            image: "",
            imageAlt: "",
            caption: "",
          },
        ],
      },
      {
        id: "results",
        label: "Results",
        subheading: "Results",
        description: "",
        insights: [],
        image: "",
        imageAlt: "",
        caption: "",
      },
      {
        id: "reflection",
        label: "Reflection",
        subheading: "What I learn..",
        description: "",
        insights: [],
        image: "",
        imageAlt: "",
        caption: "",
        blocks: [
          {
            subheading: "What I learn..",
            description:
              "Two lessons from designing a meal planning app around real student routines.",
            pointsCollapsible: true,
            points: [
              {
                title: "User Needs Go Beyond Functionality",
                text: "Students didn’t just want tools, they wanted comfort, efficiency, and support around food and routines.",
              },
              {
                title: "Small Details Impact Engagement",
                text: "Elements like prep reminders, visual meal variety, and grocery list formatting had a bigger impact than expected.",
              },
            ],
            image: "",
            imageAlt: "",
            caption: "",
          },
        ],
      },
    ],
    resultsSection: {
      decisionsTitle: "Key Contributions & Design Decisions",
      decisions: [
        {
          title: "Smart Meal Planning System",
          description:
            "Designed a personalized scheduling feature that helps students plan meals around classes and commitments, reducing the stress of daily decision-making.",
        },
        {
          title: "Automated Grocery Lists",
          description:
            "Built a dynamic grocery list generator that syncs directly with planned recipes and allows in-app checkout through third-party supermarkets for convenience and accessibility.",
        },
        {
          title: "Recipe Exploration Hub",
          description:
            "Introduced a discovery section for budget-friendly, diverse recipes that cater to dietary preferences, cultural comfort foods, and weekly inspiration.",
        },
        {
          title: "Visual Consistency & Clarity",
          description:
            "Refined the app’s visual hierarchy, color system, and layout to create an intuitive, student-friendly interface that balances simplicity with motivation.",
        },
      ],
    },
    processSteps: [
      {
            "title": "The Context",
            "description": "Making meal planning fit students’ schedules, budgets, and routines",
            "target": "context"
      },
      {
            "title": "Initial Exploration",
            "description": "Student interviews, personas, and meal-prep journey mapping",
            "target": "research"
      },
      {
            "title": "Design",
            "description": "Planning flows, recipe screens, and grocery lists from sketches to prototype",
            "target": "design"
      },
      {
            "title": "Refinement",
            "description": "Applying usability feedback to accessibility, hierarchy, and scheduling clarity",
            "target": "design-4"
      },
      {
            "title": "Results",
            "description": "The meal-planning concept, grocery features, and design takeaways",
            "target": "results"
      }
],
  },
  {
    title: "Cups N Chai",
    category: "Online Ordering Systems",
    duration: "Aug 2025 - Oct 2025",
    description:
      "Designed a mobile ordering app for a South Asian café, blending cultural warmth, convenience, and a modern ordering experience.",
    role: "UI/UX Designer",
    tools: ["Figma", "UserTesting"],
    // Detail-page metadata (per brief) — homepage card keeps the fields above.
    detailRole: "UI/UX Designer (Individual)",
    detailPlatform: "Mobile Ordering",
    image: "/images/projects/cups-n-chai.png",
    imageAlt: "Cups N Chai project preview",
    heroImage: "/images/projects/cups-n-chai/cover.png",
    heroImageAlt:
      "Cups N Chai cover — two phone screens showing the rewards home screen with a fall promotion and a chai product detail page",
    slug: "cups-n-chai",
    cta: "View Project",
    accent: "orange",
    overview:
      "Cups N Chai is a South Asian café in Ann Arbor celebrated for its cultural comfort and warm hospitality. Its signature chai, street food, and desserts have made it a local favorite among students, families, and food lovers.",
    challenge:
      "Cups N Chai currently relies on a third-party ordering system that limits their control over user experience and brand consistency. Customers face extra steps, unclear flows, and no loyalty or personalization features. This creates friction in mobile ordering and weakens opportunities to strengthen customer relationships.",
    solution:
      "I designed a custom ordering system tailored to Cups n Chai’s needs. The goal was to build a seamless, branded digital experience that feels as warm and welcoming as their café, while introducing features like loyalty rewards, quick reordering, and clearer navigation. This system empowers Cups n Chai to own their customer journey end-to-end instead of relying on a generic third-party platform.",
    figmaUrl:
      "https://www.figma.com/design/q5eoKaZVFJdFfHHUTqt62r/407_ResponsiveProject_akowara?t=QpjGIgDNhPxM2cF4-0",
    heroLayout: "editorial",
    heroHeadline:
      "Regulars order the same chai every week and *start over* every time. The new app *remembers* them.",
    heroProblem:
      "A third-party ordering system adds steps, blurs the brand, and leaves no room for loyalty or personalization in mobile ordering.",
    heroSolution:
      "A custom ordering experience with quick reordering, loyalty rewards, and clearer navigation, owned end to end by the café.",
    video: "/videos/projects/cups-n-chai.mp4",
    research:
      "I explored what regular café customers value in a mobile ordering experience and how cultural identity could carry through a digital product.",
    design:
      "I designed a mobile ordering flow in Figma with simple browsing, quick checkout, and a visual style reflecting the café's warmth, then validated it through user testing.",
    results:
      "This section will be updated as testing and implementation progress; the design aims to make ordering faster while keeping the café's character.",
    reflection:
      "I learned how visual identity and usability can reinforce each other, and how testing surfaces small but meaningful friction.",
    processSections: [
      {
        id: "research",
        label: "Research",
        intro:
          "The research highlighted a gap in Cups n Chai’s digital experience caused by reliance on a third-party ordering platform. Our findings underscored the need for a dedicated, branded ordering system with streamlined navigation, loyalty features, and personalized reordering to better serve repeat customers.",
        subheading: "Heuristic Evaluation",
        description:
          "To identify usability pain points in the current mobile flow.",
        insights: [],
        image: "",
        imageAlt: "",
        caption: "",
        blocks: [
          {
            subheading: "Heuristic Evaluation",
            description:
              "To identify usability pain points in the current mobile flow.",
            image: "/images/projects/cups-n-chai/heuristic-evaluation.png",
            imageAlt:
              "Heuristic evaluation of the Cups N Chai mobile site, annotated with navigation, menu, and form issues",
            // Tall portrait board — narrowed so it doesn't dominate the section.
            imageSize: "medium",
            caption:
              "Heuristic evaluation annotating usability pain points across the current mobile ordering flow.",
          },
          {
            subheading: "Competitor Analysis",
            description:
              "To benchmark against local cafés (Socotra Coffee House and RoosRoast Coffee) and uncover opportunities in loyalty, branding, and engagement.",
            table: {
              columns: [
                "Features",
                "Socotra Coffee House",
                "RoosRoast Coffee",
                "Cups N Chai",
              ],
              rows: [
                [
                  "Cultural Identity / Storytelling",
                  "✅ Highlights Yemeni culture",
                  "❌ Less cultural emphasis, more quirky branding",
                  "✅ Strong South Asian identity",
                ],
                [
                  "Loyalty Program / Rewards",
                  "❌ None",
                  "✅ Subscription + “Subscribe & Save” program",
                  "❌ None",
                ],
                [
                  "Online Ordering Experience",
                  "❌ No in-website ordering experience",
                  "✅ Streamlined, strong e-commerce",
                  "❌ Relies on third-party system",
                ],
                [
                  "Social Media Presence",
                  "❌ Inconsistent, less creative (3K followers)",
                  "✅ Strong branding, consistent content (16K+ followers)",
                  "✅ Active with promotions/events (6.5K followers)",
                ],
                [
                  "Customer Ratings (Google)",
                  "✅ 4.7 (565 reviews)",
                  "✅ 4.7–4.8 (600–1K reviews)",
                  "✅ 4.9 (226 reviews)",
                ],
              ],
              caption:
                "Competitor analysis benchmarking Cups N Chai against Socotra Coffee House and RoosRoast Coffee.",
            },
            image: "",
            imageAlt: "",
            caption: "",
          },
          {
            subheading: "Persona Development",
            description:
              "To capture the motivations and frustrations of core users like students and young professionals.",
            image: "/images/projects/cups-n-chai/persona.png",
            imageAlt:
              "Persona for Cups N Chai capturing the motivations and frustrations of core users",
            caption:
              "Persona capturing the motivations and frustrations of core users like students and young professionals.",
          },
          {
            subheading: "Usability Testing",
            description:
              "To observe how target users interacted with the prototype, validating design decisions and uncovering friction points in navigation and ordering.",
            table: {
              columns: ["Participants", "Original Website", "Prototype"],
              rows: [
                [
                  "P1",
                  "✅ Modern homepage, menu variety, easy to order\n\n❌ Guest info required, limited payments, no sugar/ice options",
                  "✅ User-friendly, easy navigation, clear payment, intuitive customization\n\n❌ Confused by “Recent Orders,” suggested voice-order feature",
                ],
                [
                  "P2",
                  "✅ Simple homepage, clear menu/prices\n\n❌ Overloaded homepage, confusing customization, unclear hot/iced flow",
                  "✅ Clear homescreen, built-in customization, better payment & tips\n\n❌ Wanted ability to save customizations",
                ],
                [
                  "P3",
                  "✅ Cute homepage, straightforward menu\n\n❌ Pickup hard to find, poor flow, no customization options",
                  "✅ Appealing colors, easy navigation, interactive customization\n\n❌ Elements too small",
                ],
              ],
              colWidths: ["16%", "42%", "42%"],
              caption:
                "Usability testing comparing participant feedback on the original website and the prototype.",
            },
            // The study setup is shown first, then the results table below it.
            tableAfterImage: true,
            image: "/images/projects/cups-n-chai/usability-testing.png",
            imageAlt:
              "UserTesting study setup for Cups N Chai, listing the verbal, rating scale, and task prompts",
            caption:
              "Usability study set up in UserTesting, with the tasks and questions each participant worked through.",
          },
          {
            subheading: "Key Findings",
            description:
              "Three findings defined what a dedicated ordering system had to fix.",
            pointsCollapsible: true,
            points: [
              {
                title: "Ordering Flow Inefficiency",
                text: "Heuristic evaluation and usability testings revealed friction in the ordering process: unclear “location” steps, missing built-in detailed customization (sugar/ice level), and extra effort for guest checkout. These issues slowed down ordering and frustrated repeat users",
              },
              {
                title: "Loyalty & Competitive Edge",
                text: "Competitive analysis showed that Socotra emphasized culture but lacked digital convenience, while RoosRoast offered strong loyalty and subscriptions. Cups n Chai currently has neither, leaving a gap in retaining repeat customers and competing effectively",
              },
              {
                title: "User Needs & Expectations",
                text: "The persona (Isabela, a student/influencer) and usability testing highlighted the demand for a seamless, mobile-first experience with clear navigation, rewards, and quick reordering. Users valued cultural ambiance but also expected modern app conveniences like personalization and efficient payments.",
              },
            ],
            image: "",
            imageAlt: "",
            caption: "",
          },
        ],
      },
      {
        id: "design",
        label: "Design",
        intro:
          "The design concept centered around building a dedicated ordering system that simplifies the customer journey, introduces loyalty and personalization, and reflects Cups n Chai’s cultural identity.",
        subheading: "Sketching & Ideation",
        description:
          "Explored layout concepts for homepage, menu flow, and loyalty features.",
        insights: [],
        image: "",
        imageAlt: "",
        caption: "",
        blocks: [
          {
            subheading: "Sketching & Ideation",
            description:
              "Explored layout concepts for homepage, menu flow, and loyalty features.",
            image: "/images/projects/cups-n-chai/sketches.gif",
            imageAlt:
              "Sketches exploring homepage, menu flow, and loyalty feature concepts",
            // Tall portrait board — narrowed so it doesn't dominate the section.
            imageSize: "medium",
            caption: "",
          },
          {
            subheading: "Prototyping",
            description:
              "Built an interactive prototype to test ordering, customization, and rewards.",
            image: "/images/projects/cups-n-chai/hifi-prototyping.png",
            imageAlt:
              "High-fidelity Cups N Chai screens for the menu, drink customization, cart, and order tracking",
            caption:
              "High-fidelity screens for browsing the menu, customizing a drink, checking out, and tracking an order.",
          },
          {
            subheading: "Accessibility Testing",
            description:
              "Reviewed color contrast, typography, and touch targets to ensure compliance with WCAG standards and create an inclusive, user-friendly experience.",
            image: "",
            imageAlt: "",
            caption: "",
          },
          {
            subheading: "Usability Testing",
            description:
              "Compared the prototype against the existing website, identifying improvements in navigation, customization, and payment flow.",
            image: "",
            imageAlt: "",
            caption: "",
          },
          {
            subheading: "Iteration & Refinement",
            description:
              "Incorporated user feedback (e.g., saving custom orders, clearer “Recent Orders,” adjusting element sizes) to enhance clarity and usability.",
            // The refined screens are shown under Prototyping above.
            image: "",
            imageAlt: "",
            caption: "",
          },
        ],
      },
      {
        id: "results",
        label: "Results",
        subheading: "Results",
        description: "",
        insights: [],
        image: "",
        imageAlt: "",
        caption: "",
      },
      {
        id: "reflection",
        label: "Reflection",
        subheading: "What I learn..",
        description: "",
        insights: [],
        image: "",
        imageAlt: "",
        caption: "",
        blocks: [
          {
            subheading: "What I learn..",
            description:
              "Two lessons from designing a café’s first in-house ordering experience.",
            pointsCollapsible: true,
            points: [
              {
                title: "Convenience Drives Loyalty",
                text: "Built-in customization and quick reordering features directly addressed pain points and encouraged repeat engagement.",
              },
              {
                title: "Clarity Reduces Decision Friction",
                text: "Clear navigation, simplified menu categories, and a straightforward drink customization process helped people quickly find what they wanted and feel confident ordering.",
              },
            ],
            image: "",
            imageAlt: "",
            caption: "",
          },
        ],
      },
    ],
    resultsSection: {
      decisionsTitle: "Key Contributions & Design Decisions",
      decisions: [
        {
          title: "Dedicated Ordering System",
          description:
            "Designed Cups n Chai’s first in-house ordering platform, replacing reliance on third-party tools and giving the brand full control over the customer journey.",
        },
        {
          title: "Streamlined Ordering Flow",
          description:
            "Reduced steps and clarified navigation, ensuring customers can access the menu and complete orders quickly with less friction.",
        },
        {
          title: "Built-In Customization",
          description:
            "Introduced interactive sugar/ice sliders, moving customization out of “special instructions” and into the UI for greater accuracy and user satisfaction.",
        },
        {
          title: "Loyalty & Quick Reorder Features",
          description:
            "Implemented concepts for loyalty rewards and saved orders, boosting retention and providing Cups n Chai with a competitive digital edge while reinforcing their cultural brand identity.",
        },
      ],
    },
    processSteps: [
      {
            "title": "The Context",
            "description": "Creating a café ordering experience that reflects its hospitality",
            "target": "context"
      },
      {
            "title": "Initial Exploration",
            "description": "Evaluating the current flow, competitor cafés, and customer needs",
            "target": "research"
      },
      {
            "title": "Design",
            "description": "Sketching and prototyping ordering, customization, and rewards",
            "target": "design"
      },
      {
            "title": "Testing and Iteration",
            "description": "Comparing ordering flows and refining accessibility, payment, and reorders",
            "target": "design-2"
      },
      {
            "title": "Results",
            "description": "The dedicated ordering concept, loyalty features, and project lessons",
            "target": "results"
      }
],
  },
];

// Look up a single project by its slug (used by the detail pages).
export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

// ── "Let's break my process down" cards ──
// The numbered process-breakdown cards on each detail page. A project can
// override these with its own `processSteps`; otherwise this default (a
// general UX process) is shown. Edit a project's `processSteps` in its object
// above to tailor the breakdown to that project.
export const defaultProcessSteps: { title: string; description: string; target: string }[] = [
  {
    title: "Initial Exploration",
    target: "research",
    description:
      "User personas, interaction and context research, wireframes, and flows",
  },
  {
    title: "Refinement",
    target: "design",
    description: "Iterating within development and user confines",
  },
  {
    title: "Testing and Iteration",
    target: "design",
    description: "Conducting usability tests and iterating",
  },
  { title: "Results", target: "results", description: "Impact, takeaways, and significance" },
];
