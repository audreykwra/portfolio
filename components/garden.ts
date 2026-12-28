// ── The picture hung on each project's door ──
// `background` fills the space around a picture whose proportions differ from
// the door's, so nothing is ever cropped.
export type DoorPicture = {
  src: string;
  width: number;
  height: number;
  background: string;
  position?: string;
};

export const doorPictures: Record<string, DoorPicture> = {
  pathpal: {
    src: "/images/garden/pathpal-hifi-prototype.webp",
    width: 1700,
    height: 956,
    background: "#2B2D2E",
  },
  sampleserve: {
    src: "/images/garden/project-sampleserve.webp",
    width: 1000,
    height: 750,
    background: "#FBF8EF",
  },
  styld: {
    src: "/images/garden/project-styld.webp",
    width: 1000,
    height: 872,
    background: "#A8D6D5",
  },
  npcompanion: {
    src: "/images/garden/project-npcompanion.webp",
    width: 1000,
    height: 637,
    background: "#FFFFFF",
    position: "100% 50%",
  },
  eventra: {
    src: "/images/garden/project-eventra.webp",
    width: 1000,
    height: 872,
    background: "#FAF4F4",
  },
  "bloom-meadworks": {
    src: "/images/garden/project-bloom-meadworks.webp",
    width: 937,
    height: 667,
    background: "#FDFBF8",
  },
  prepmate: {
    src: "/images/garden/project-prepmate.webp",
    width: 1000,
    height: 747,
    background: "#DEDEDE",
  },
  "cups-n-chai": {
    src: "/images/garden/project-cups-n-chai.webp",
    width: 1000,
    height: 759,
    background: "#F6F6F6",
  },
};

// Eight painted stone frames exist; a ninth project would start again at the first.
export const DOOR_FRAME_COUNT = 8;

// Neighbouring methods that sit side by side on a project page, each named by
// the anchor of its left half. Only pictures that stay readable at half width
// are paired; dense boards keep a row of their own.
export const pairedMethods: Record<string, string[]> = {
  pathpal: ["research-1", "design-0"],
  sampleserve: ["research-5", "design-0"],
  eventra: ["research-1", "design-1"],
  prepmate: ["design-0"],
};

// ── About page art ──
// Lighter copies of the photos in components/about.ts, by the same file name,
// shown whole at their own proportions.
export const lifePhotos: Record<
  string,
  { src: string; width: number; height: number; alt: string }
> = {
  "kenzo": {
    src: "/images/garden/life-kenzo.webp",
    width: 640,
    height: 900,
    alt: "Kenzo, a fluffy white dog",
  },
  "hobby": {
    src: "/images/garden/life-broadway.webp",
    width: 774,
    height: 900,
    alt: "Shrek the Musical tickets held up in a theater",
  },
  "cooking": {
    src: "/images/garden/life-cooking.webp",
    width: 398,
    height: 280,
    alt: "Cooking with fresh vegetables",
  },
  "surabaya": {
    src: "/images/garden/life-surabaya.webp",
    width: 678,
    height: 452,
    alt: "Surabaya at sunset",
  },
  "finland": {
    src: "/images/garden/life-finland.webp",
    width: 900,
    height: 611,
    alt: "Glass igloos in the snow under green northern lights",
  },
  "travel-2": {
    src: "/images/garden/life-travel-2.webp",
    width: 895,
    height: 900,
    alt: "Audrey in a pink kimono on a path of orange shrine gates",
  },
  "boston": {
    src: "/images/garden/life-boston.webp",
    width: 506,
    height: 900,
    alt: "Audrey on a sunny garden path in Boston",
  },
  "tacos": {
    src: "/images/garden/life-tacos.webp",
    width: 900,
    height: 675,
    alt: "Trays of tacos with lime",
  },
  "donuts": {
    src: "/images/garden/life-donuts.webp",
    width: 900,
    height: 900,
    alt: "Glazed donuts",
  },
  "bowl": {
    src: "/images/garden/life-bowl.webp",
    width: 506,
    height: 900,
    alt: "Rice bowl with salmon, prawns and roe",
  },
  "taiwan-dessert": {
    src: "/images/garden/life-taiwan-dessert.webp",
    width: 900,
    height: 600,
    alt: "Taiwanese taro ball dessert",
  },
};

// ── Tools on the About page ──
// One entry per flower pot. `icon` is a logo in /public/images/tools/.
export const toolPots: { label: string; tools: { name: string; icon: string }[] }[] = [
  {
    label: "Design",
    tools: [
      { name: "Figma", icon: "/images/tools/figma.svg" },
      { name: "Canva", icon: "/images/tools/canva.svg" },
      { name: "Adobe Illustrator", icon: "/images/tools/illustrator.svg" },
      { name: "Adobe Premiere Pro", icon: "/images/tools/premiere-pro.svg" },
    ],
  },
  {
    label: "Websites & Apps",
    tools: [
      { name: "Webflow", icon: "/images/tools/webflow.svg" },
      { name: "Squarespace", icon: "/images/tools/squarespace.svg" },
      { name: "Framer", icon: "/images/tools/framer.svg" },
      { name: "React Native", icon: "/images/tools/react-native.svg" },
      { name: "Expo", icon: "/images/tools/expo.svg" },
    ],
  },
  {
    label: "Code",
    tools: [
      { name: "HTML5", icon: "/images/tools/html5.svg" },
      { name: "CSS3", icon: "/images/tools/css3.svg" },
      { name: "JavaScript", icon: "/images/tools/javascript.svg" },
      { name: "Python", icon: "/images/tools/python.svg" },
      { name: "JSON", icon: "/images/tools/json.svg" },
      { name: "Claude Code", icon: "/images/tools/claude-code.svg" },
    ],
  },
  {
    label: "Marketing & Automation",
    tools: [
      { name: "Mailchimp", icon: "/images/tools/mailchimp.svg" },
      { name: "Meta Ads Manager", icon: "/images/tools/meta-ads.svg" },
      { name: "Google Ads", icon: "/images/tools/google-ads.svg" },
      { name: "HubSpot", icon: "/images/tools/hubspot.svg" },
      { name: "GoHighLevel", icon: "/images/tools/gohighlevel.svg" },
      { name: "Zapier", icon: "/images/tools/zapier.svg" },
    ],
  },
  {
    label: "Planning",
    tools: [
      { name: "Notion", icon: "/images/tools/notion.svg" },
      { name: "Basecamp", icon: "/images/tools/basecamp.svg" },
      { name: "Miro", icon: "/images/tools/miro.svg" },
    ],
  },
  {
    label: "Office",
    tools: [
      { name: "Google Workspace", icon: "/images/tools/google-workspace.svg" },
      { name: "Google Docs", icon: "/images/tools/google-docs.svg" },
      { name: "Google Sheets", icon: "/images/tools/google-sheets.svg" },
      { name: "Microsoft Word", icon: "/images/tools/word.svg" },
      { name: "Microsoft PowerPoint", icon: "/images/tools/powerpoint.svg" },
      { name: "Microsoft Excel", icon: "/images/tools/excel.svg" },
    ],
  },
];
