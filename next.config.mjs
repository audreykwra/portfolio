import { PHASE_DEVELOPMENT_SERVER } from "next/constants.js";

// Keep development chunks separate from production builds so verification
// cannot overwrite files used by the running local server.
export default function nextConfig(phase) {
  return {
    distDir:
      process.env.NEXT_DIST_DIR ||
      (phase === PHASE_DEVELOPMENT_SERVER ? ".next-dev" : ".next"),
  };
}
