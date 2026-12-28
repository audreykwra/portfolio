import type { Metadata } from "next";
import { Nunito, Caveat, Fraunces, Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import "./garden.css";

// Friendly, rounded body font + a handwritten font for playful accents.
// Swap these for any Google font names you like.
const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
});

// The garden theme's display and body fonts. Fraunces needs its optical-size axis
// because the large headings rely on the finer display cut.
const fraunces = Fraunces({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-fraunces",
  display: "swap",
});

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
  display: "swap",
});

const siteTitle = "Audrey Kowara · UX/Product Designer";
const siteDescription =
  "Portfolio of Audrey Kowara — a UX/Product Designer combining research, product thinking, visual design, and front-end implementation.";

// Social platforms fetch og:image over the public internet, so the tag has to
// carry an absolute URL. Vercel exposes the production domain at build time;
// set NEXT_PUBLIC_SITE_URL once a custom domain is attached.
function resolveSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL;
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  return "http://localhost:3000";
}

// ── Edit your site's browser-tab title & description here ──
// The link-preview image is app/opengraph-image.jpg, a capture of the homepage
// hero. Next.js picks it up by filename, so it is not listed here.
export const metadata: Metadata = {
  metadataBase: new URL(resolveSiteUrl()),
  title: siteTitle,
  description: siteDescription,
  openGraph: {
    type: "website",
    siteName: "Audrey Kowara",
    title: siteTitle,
    description: siteDescription,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${nunito.variable} ${caveat.variable} ${fraunces.variable} ${hanken.variable}`}
    >
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
