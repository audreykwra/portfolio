// ── Edit your journey milestones here (top to bottom = order shown) ──
// Company, dates, and role only, taken from the resume. Ordered by most recent end date,
// with current roles first and start date breaking ties.
type JourneyStop = {
  org: string;
  role: string;
  date: string;
  logo: string;
};

export const journeyItems: JourneyStop[] = [
  {
    org: "ONTRAC Marketing Agency",
    role: "Digital Marketing & Web Design Specialist",
    date: "Jun 2026 – Dec 2026",
    logo: "/images/about/logos/ontrac.jpg",
  },
  {
    org: "Collaborative Lab for Advancing Work in Space (CLAWS), UM",
    role: "UX Designer",
    date: "Sept 2025 – May 2026",
    logo: "/images/about/logos/claws.jpg",
  },
  {
    org: "SampleServe, Inc. Onboarding Redesign",
    role: "UX Researcher & Designer",
    date: "Aug 2025 – May 2026",
    logo: "/images/about/logos/sampleserve.jpeg",
  },
  {
    org: "Indonesian Student Associations at UMich",
    role: "Head of Publication and Communication",
    date: "Aug 2024 – May 2026",
    logo: "/images/about/logos/isa.jpeg",
  },
  {
    org: "Michigan Open UX (MOUX)",
    role: "UI/UX Designer Associate",
    date: "Sept 2025 – Dec 2025",
    logo: "/images/about/logos/moux.jpeg",
  },
  {
    org: "UM School of Nursing",
    role: "UI/UX Designer, Front-End Developer",
    date: "Jan 2025 – Dec 2025",
    logo: "/images/about/logos/um-nursing.png",
  },
  {
    org: "Collaborative Lab for Advancing Work in Space (CLAWS), UM",
    role: "Graphic Designer",
    date: "Sept 2024 – Sept 2025",
    logo: "/images/about/logos/claws.jpg",
  },
  {
    org: "College Leap @De Anza",
    logo: "/images/about/logos/college-leap.png",
    role: "Marketing & Membership Officer",
    date: "Jul 2023 – Jul 2024",
  },
  {
    org: "Foodelico",
    logo: "/images/about/logos/foodelico.jpg",
    role: "Co-Founder & Marketing Manager",
    date: "May 2023 – May 2024",
  },
  {
    org: "PT. Steel Pipe Industry of Indonesia, Tbk.",
    role: "Digital Marketing Intern",
    date: "Jul 2023 – Sept 2023",
    logo: "/images/about/logos/spindo.jpeg",
  },
];
