# NP Companion process images

Drop these files here to fill the case-study sections. Until each file
exists, the page shows a clean placeholder stating the path (no broken
image icon). Paths must match the image fields in `components/projects.ts`.

Present:

- `cover.png` - hero cover, between the page title and the bento grid
- `wireframes.png` - Design & Architecture, under "Early Exploration" (the LoFi
  board from `/images/NP Companion - LoFi.png`, 1974x1722)
- `design-system.png` - Design & Architecture, under "Design System &
  Accessibility" (the style guide from `/images/NP Companion - Design System
  .png`, 803x532, so it renders at `imageSize: "medium"` rather than upscaled)
- `system-architecture.png` - Build, under "The Stack" (2000x1357)

Still missing - each block renders its placeholder until the file is added:

- `moderated-usability-testing.png` - Testing, under "Moderated Usability Testing"
- `matching-experience.png` - Design & Architecture, under "Designing the
  Matching Experience"
- `chat-experience.png` - Design & Architecture, under "Connecting Matching to
  Conversation"

Kept but no longer referenced:

- `matching-compatibility.png` and `matching-legend.png` were the original
  compatibility diagram and its legend. That diagram is now drawn inline in the
  site's own palette by `components/MatchingDiagram.tsx`, so these two are here
  only as the source it was redrawn from. Delete them if you are happy with the
  drawn version.
