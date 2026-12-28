import {
  Factory,
  Megaphone,
  Palette,
  Rocket,
  Search,
  Stethoscope,
  Target,
  Globe,
} from "lucide-react";
import Roadmap, { type JourneyStop } from "@/components/Roadmap";

// ── Edit your journey milestones here (top to bottom = order shown) ──
// Company, dates, and role only, taken from the resume. Ordered by most recent end date,
// with current roles first and start date breaking ties.
//
// `photo` is a slot: drop a file at that path and it slides up out of the card
// on hover. See public/images/about/README.md.
export const journeyItems: JourneyStop[] = [
  {
    org: "ONTRAC Marketing Agency",
    role: "Digital Marketing & Web Design Specialist",
    date: "Jun 2026 – Dec 2026",
    icon: Globe,
    logo: "/images/about/logos/ontrac.jpg",
    photo: "/images/about/journey/ontrac.png",
  },
  {
    org: "Collaborative Lab for Advancing Work in Space (CLAWS), UM",
    role: "UX Designer",
    date: "Sept 2025 – May 2026",
    icon: Rocket,
    logo: "/images/about/logos/claws.jpg",
    photo: "/images/about/journey/claws-ux.png",
  },
  {
    org: "SampleServe, Inc. Onboarding Redesign",
    role: "UX Researcher & Designer",
    date: "Aug 2025 – May 2026",
    icon: Search,
    logo: "/images/about/logos/sampleserve.jpeg",
    photo: "/images/about/journey/sampleserve.png",
  },
  {
    org: "Indonesian Student Associations at UMich",
    role: "Head of Publication and Communication",
    date: "Aug 2024 – May 2026",
    icon: Megaphone,
    logo: "/images/about/logos/isa.jpeg",
    photo: "/images/about/journey/permias.png",
  },
  {
    org: "Michigan Open UX (MOUX)",
    role: "UI/UX Designer Associate",
    date: "Sept 2025 – Dec 2025",
    icon: Target,
    logo: "/images/about/logos/moux.jpeg",
    photo: "/images/about/journey/moux.png",
  },
  {
    org: "UM School of Nursing",
    role: "UI/UX Designer, Front-End Developer",
    date: "Jan 2025 – Dec 2025",
    icon: Stethoscope,
    logo: "/images/about/logos/um-nursing.png",
    photo: "/images/about/journey/nursing.png",
  },
  {
    org: "Collaborative Lab for Advancing Work in Space (CLAWS), UM",
    role: "Graphic Designer",
    date: "Sept 2024 – Sept 2025",
    icon: Palette,
    logo: "/images/about/logos/claws.jpg",
    photo: "/images/about/journey/claws-graphic.png",
  },
  {
    org: "College Leap @De Anza",
    logo: "/images/about/logos/college-leap.png",
    role: "Marketing & Membership Officer",
    date: "Jul 2023 – Jul 2024",
    icon: Megaphone,
  },
  {
    org: "Foodelico",
    logo: "/images/about/logos/foodelico.jpg",
    role: "Co-Founder & Marketing Manager",
    date: "May 2023 – May 2024",
    icon: Globe,
  },
  {
    org: "PT. Steel Pipe Industry of Indonesia, Tbk.",
    role: "Digital Marketing Intern",
    date: "Jul 2023 – Sept 2023",
    icon: Factory,
    logo: "/images/about/logos/spindo.jpeg",
    photo: "/images/about/journey/steel-pipe.png",
  },
];

export default function JourneySection() {
  return (
    <section id="journey" className="bg-cream">
      <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-extrabold text-ink md:text-4xl">
            My Journey
          </h2>
          <p className="mt-3 text-ink/70">
            My journey blends design, research, communication, and front-end
            implementation across student organizations, startups, internships,
            and product teams.
          </p>
        </div>

        <div className="mt-16">
          <Roadmap stops={journeyItems} />
        </div>
      </div>
    </section>
  );
}
