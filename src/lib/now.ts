export interface NowProject {
  title: string;
  subtitle?: string;
  description: string;
  tags: string[];
  link?: { href: string; label: string };
}

export interface NowContent {
  lastUpdated: string;
  activeProjects: NowProject[];
  currentFocus: string[];
  openProblems: string[];
  homeNowLine: string;
}

export const nowContent: NowContent = {
  lastUpdated: "December 2026",
  activeProjects: [
    {
      title: "Panda",
      subtitle: "Passenger travel and ticketing platform",
      description:
        "Building web and mobile experiences for coach travel, including trip discovery, seat selection and ticket management, alongside tools for transport operators.",
      tags: ["Next.js", "React", "TypeScript", "Flutter"],
    },
  ],
  currentFocus: [
    "Public-sector digital platforms: secure, accessible government systems",
    "Full-stack product craft: connecting passenger travel experiences with tools for transport operators",
    "Developer tooling: making everyday engineering workflows calmer, faster, and easier to understand",
    "Environmental data infrastructure: contributing to AirQo\u2019s platform and its community-facing products",
  ],
  openProblems: [
    "How to make sophisticated product experiences fast and trustworthy on constrained devices and connections",
    "Better ways to design resilient systems when a dependency, provider, or network connection fails",
    "Making complex data genuinely useful for non-technical community members",
    "Collecting and aggregating trustworthy data from organizations with very different digital maturity",
  ],
  homeNowLine:
    "Building Panda, a passenger travel and ticketing platform",
};
