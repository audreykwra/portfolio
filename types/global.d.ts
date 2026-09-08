// Ambient type declarations for global (non-module) stylesheet imports.
//
// Next.js 14 ships type declarations for `*.module.css` only (see
// node_modules/next/types/global.d.ts). It does not declare plain `*.css`,
// so a side-effect import such as `import "./globals.css"` has no type
// declaration to resolve to. TypeScript 5.6+ reports that as
// TS2882 "Cannot find module or type declarations for side-effect import".
//
// Declaring the module here is the same fix Next.js adopted upstream in v15.
// It affects types only — the CSS is still handled by the Next.js compiler,
// so there is no change to the bundle, the styles, or runtime behavior.

declare module "*.css";
declare module "*.scss";
declare module "*.sass";
