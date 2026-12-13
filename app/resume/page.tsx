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
    dates: "July 2026 – present",
    role: "Marketing Automation & Web Design Specialist",
    highlights: [
      "Map the end-to-end customer lead journey, from instant bridged calls and AI chatbot interactions to 30-day follow-ups and call outcome tracking, and build it into Lead Engine, a reusable system of 20 automated workflows in GoHighLevel and Zapier",
      "Build API-integrated reporting dashboards that centralize campaign metrics and lead tracking across 17+ paid advertising campaigns and 9+ client accounts, turning complex data into clear visualizations",
      "Design and develop 8+ subscription-based client websites in Webflow using a scalable design system and component library, and create SEO blogs plus ad visuals and videos in Adobe Illustrator and Premiere Pro",
    ],
  },
  {
    company: "SampleServe, Inc.",
    location: "Traverse City, MI",
    dates: "August 2025 – May 2026",
    role: "UX Researcher & Designer",
    highlights: [
      "Led mixed-method research using FullStory analytics, interviews, surveys, and usability testing, synthesizing findings into key pain points across the onboarding experience",
      "Redesigned the end-to-end onboarding journey in Figma, translating research insights into wireframes, user flows, and interface designs that simplified project setup, lab integration, and sitemap configuration",
      "Iterated prototypes through repeated testing, reducing moderator assistance by 53% and user errors by 62% and achieving a System Usability Scale score of 77, above the industry benchmark of 68",
    ],
  },
  {
    company: "Collaborative Lab for Advancing Work in Space – CLAWS UM",
    location: "Ann Arbor, MI",
    dates: "September 2024 – May 2026",
    role: "UX & Visual Designer",
    highlights: [
      "Designed mission-specific AR interfaces for the NASA SUITS Challenge, including EVA vitals, suit telemetry displays, and astronaut task lists for Pressurized Rover Vehicle operations",
      "Collaborated cross-functionally with AR developers to prototype and implement immersive interfaces in Unity and ShapeXR",
    ],
  },
  {
    company: "UM School of Nursing",
    location: "Ann Arbor, MI",
    dates: "January 2025 – December 2025",
    role: "UI/UX Designer & Front-End Developer",
    highlights: [
      "Designed the interface and style guide for a nurse practitioner mentorship app, ensuring WCAG accessibility compliance",
      "Built iOS/Android features in React Native and Expo, and ran usability testing with 16 participants on a deployed iOS build, synthesizing feedback into product improvements",
    ],
  },
  {
    company: "PT. Steel Pipe Industry of Indonesia, Tbk.",
    location: "Surabaya, East Java",
    dates: "July 2023 – September 2023",
    role: "Digital Marketing Intern",
    highlights: [
      "Used SEMrush audience analysis to guide SEO/SEM strategy and designed social and promotional content, including the company’s first Instagram Reel, which earned 1,000+ views.",
    ],
  },
];

export default function ResumePage() {
  return (
    <>
      <Navbar />
      <main className="bg-cream text-ink">
        <div className="mx-auto max-w-4xl px-5 py-12 md:py-20">
          <h1 className="mb-8 text-center text-3xl font-extrabold text-chai md:text-4xl">
            Resume
          </h1>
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
