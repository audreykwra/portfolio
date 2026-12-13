import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import ContactFooter from "@/components/ContactFooter";

export const metadata: Metadata = {
  title: "Resume — Audrey Kowara",
};

const experience = [
  {
    company: "ONTRAC Homeservice Marketing",
    location: "Grand Rapids, MI",
    dates: "June 2026 – December 2026",
    role: "Digital Marketing & Web Specialist",
    highlights: [
      "Built, launched, and managed Meta lead-generation campaigns for multiple home service clients, owning audiences, ad copy, and offers such as 0% financing, and designed static ads in Adobe Illustrator and short-form promotional videos in Premiere Pro and CapCut",
      "Created Lead Engine, a template of 20 automated lead workflows in GoHighLevel and Zapier with AI chat and voice follow-up, connected to Meta Conversions API tracking, raising one client’s booked appointments from 15% to 55% of leads in one month",
      "Wrote SEO blog posts and service pages and designed 8+ client websites in Webflow on a reusable component library, shipping monthly updates and reporting website performance to clients",
    ],
  },
  {
    company: "Bloom Meadworks",
    location: "Ann Arbor, MI",
    dates: "September 2025 – December 2025",
    role: "UX Associate & Email Marketing",
    highlights: [
      "Analyzed Mailchimp data for a 6,840-subscriber list, ran a 46-response customer survey and interviews, and audited 4 competitors to find what would turn site visitors into subscribers",
      "Wrote and designed a sign-up pop-up, 10% first-purchase offer, and 3-email welcome series that led with the offer, since 97.8% of surveyed customers wanted deals in their first email",
    ],
  },
  {
    company: "SampleServe, Inc.",
    location: "Traverse City, MI",
    dates: "August 2025 – May 2026",
    role: "UX Researcher & Designer",
    highlights: [
      "Analyzed 12 months of FullStory behavior data from 268 users to find where users dropped off, then validated the causes through surveys, interviews, and usability testing",
      "Explained findings in plain language through clear reports and helped redesign the onboarding flow, cutting user errors by 62% and the help users needed by 53%",
    ],
  },
  {
    company: "Collaborative Lab for Advancing Work in Space – CLAWS UM",
    location: "Ann Arbor, MI",
    dates: "September 2024 – May 2026",
    role: "UX & Visual Designer",
    highlights: [
      "Shot, edited, and produced a NASA mid-year project update video and an end-of-year highlight reel in Adobe Premiere Pro",
      "Managed the team’s Instagram and TikTok accounts, creating short-form video content for each platform",
    ],
  },
  {
    company: "PT. Steel Pipe Industry of Indonesia, Tbk.",
    location: "Indonesia",
    dates: "July 2023 – September 2023",
    role: "Digital Marketing Intern",
    highlights: [
      "Created promotional content for an industrial products manufacturer and launched its first Instagram Reel, reaching 1,000+ views",
    ],
  },
  {
    company: "De Anza Student Government",
    location: "Cupertino, CA",
    dates: "November 2022 – September 2023",
    role: "Finance Committee Intern",
    highlights: [
      "Helped allocate a $1.1M annual budget and an $86K fee account, reviewing each funding request against its expected impact",
    ],
  },
];

export default function ResumePage() {
  return (
    <>
      <Navbar />
      <main className="bg-cream text-ink">
        <div className="mx-auto max-w-4xl px-5 py-12 md:py-20">
          <header className="mb-8 text-center">
            <p className="font-hand text-3xl font-semibold text-chai">Resume</p>
            <h1 className="mt-1 text-3xl font-extrabold md:text-4xl">
              Professional Experience
            </h1>
          </header>
          {experience.map(({ company, location, dates, role, highlights }) => (
            <section key={company} className="border-t border-sand py-8">
              <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between md:gap-6">
                <h2 className="text-xl font-extrabold">{company}</h2>
                <p className="shrink-0 text-sm font-semibold text-ink/75">{dates}</p>
              </div>
              <p className="mt-1">
                <strong>{role}</strong> · {location}
              </p>
              <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-ink/90 marker:text-chai">
                {highlights.map((highlight) => (
                  <li key={highlight} className="pl-1">{highlight}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </main>
      <ContactFooter />
    </>
  );
}
