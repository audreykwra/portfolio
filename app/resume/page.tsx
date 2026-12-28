import type { Metadata } from "next";
import { contact } from "@/components/ContactFooter";
import GardenFooter from "@/components/GardenFooter";
import GardenHeader from "@/components/GardenHeader";

// ── Resume: a sheet of paper laid on the garden bed ──

export const metadata: Metadata = {
  title: "Resume — Audrey Kowara",
};

// Wrap the results worth noticing in *asterisks* to set them in bold.
const experience = [
  {
    company: "ONTRAC Homeservice Marketing",
    location: "Grand Rapids, MI",
    dates: "June 2026 – December 2026",
    role: "Marketing Automation & Web Design Specialist",
    highlights: [
      "Mapped the end-to-end customer lead journey, from instant bridged calls and AI chatbot interactions to 30-day follow-ups and call outcome tracking, and built it into Lead Engine, a reusable system of 20 automated workflows in GoHighLevel and Zapier",
      "Built API-integrated reporting dashboards that centralized campaign metrics and lead tracking across 17+ paid advertising campaigns and 9+ client accounts, turning complex data into clear visualizations",
      "Designed and developed 8+ subscription-based client websites in Webflow using a scalable design system and component library, and created SEO blogs plus ad visuals and videos in Adobe Illustrator and Premiere Pro",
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
      "Iterated prototypes through repeated testing, *reducing moderator assistance by 53% and user errors by 62%* and achieving a *System Usability Scale score of 77*, above the industry benchmark of 68",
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

function Highlight({ text }: { text: string }) {
  // Splitting on the asterisks leaves the marked parts at the odd positions.
  return (
    <li>
      {text.split("*").map((part, index) => {
        if (index % 2 === 1) {
          return <b key={index}>{part}</b>;
        }
        return part;
      })}
    </li>
  );
}

export default function ResumePage() {
  return (
    <div className="g resume">
      <main className="bed">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="fill" src="/images/garden/wall-moss.webp" alt="" />
        <div className="tp" aria-hidden="true" />
        <div className="lt">
          <GardenHeader current="resume" />
        </div>
        <article className="paper">
          <div className="top">
            <h1>Resume</h1>
            <div className="cn">
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
              <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </div>
          </div>
          {experience.map(({ company, location, dates, role, highlights }) => (
            <section key={company}>
              <div className="d">
                <p>{dates}</p>
                <p>{location}</p>
              </div>
              <div>
                <h2>{company}</h2>
                <p className="ro">{role}</p>
                <ul>
                  {highlights.map((highlight) => (
                    <Highlight key={highlight} text={highlight} />
                  ))}
                </ul>
              </div>
            </section>
          ))}
        </article>
      </main>
      <GardenFooter />
    </div>
  );
}
