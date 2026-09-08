# Project videos

Drop each project's product video here as an `.mp4`, named to match the
`video` field in `components/projects.ts`. For example:

- `sampleserve.mp4`
- `npcompanion.mp4`
- `cups-n-chai.mp4`
- `prepmate.mp4`
- `eventra.mp4`
- `pathpal.mp4`
- `styld.mp4`
- `bloom-meadworks.mp4`

By default a video autoplays muted, loops, and plays inline, which suits a
short silent demo. Setting `videoHasAudio: true` on the project instead gives
it controls, keeps its sound, and waits for a press, so a narrated walkthrough
is not downloaded until someone chooses to watch it. A note saying the video
has audio is printed underneath.

Until a file exists, the detail page shows a clean "Product video coming soon"
placeholder (no broken video icon).

Keep these small. Most are 3-8MB; they are high-resolution screen recordings at
a low bitrate, which is what screen content compresses down to.

`npcompanion.mp4` is the exception at 37MB. It came from
`/videos/NP Companion Demo.mp4` (66MB, 1920x1080, 2:52) and was re-encoded to
960x540 with macOS `avconvert`, whose presets cannot target a low bitrate. It
is also a portrait phone recording letterboxed into a landscape frame, so most
of each frame is black bars. Cropping to the phone and re-encoding at ~600kbps
with a real encoder would bring it in line with the others and look better.
