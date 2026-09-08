import type { Metadata } from "next";
import { Nunito, Caveat } from "next/font/google";
import "./globals.css";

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

// ── Edit your site's browser-tab title & description here ──
export const metadata: Metadata = {
  title: "Audrey Kowara · UX/Product Designer",
  description:
    "Portfolio of Audrey Kowara — a UX/Product Designer combining research, product thinking, visual design, and front-end implementation.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${nunito.variable} ${caveat.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
