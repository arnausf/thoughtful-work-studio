export type Project = {
  slug: string;
  client: string;
  clientMark: string;
  name: string;
  oneLiner: string;
  year: string;
  role: string;
  duration: string;
  team: string;
  tools: string;
  preview: string;
  image?: string;
  imageAlt?: string;
  caseStudy?: boolean;
};

export const projects: Project[] = [
  {
    slug: "fc-barcelona-museum",
    client: "Immersive Museum Experience",
    clientMark: "IME",
    name: "Immersive Museum Experience",
    oneLiner:
      "Designing for a museum that kept evolving while we were building it. The challenge wasn't designing individual interfaces; it was maintaining one coherent visitor experience across dozens of installations.",
    year: "2025",
    role: "UX/UI Designer",
    duration: "Coming soon",
    team: "Future Museum",
    tools: "Figma",
    preview: "linear-gradient(135deg, oklch(0.82 0.02 250), oklch(0.7 0.035 255))",
    caseStudy: true,
  },
  {
    slug: "securitas-vr",
    client: "Securitas",
    clientMark: "SVR",
    name: "Securitas VR",
    oneLiner:
      "Learning to design in 3D, where volume, curvature and transparency shape the interaction.",
    year: "2023–2024",
    role: "UX/UI Designer",
    duration: "Coming soon",
    team: "Content in progress",
    tools: "Coming soon",
    preview: "linear-gradient(135deg, oklch(0.82 0.018 245), oklch(0.68 0.035 250))",
  },
  {
    slug: "fifa-world",
    client: "FIFA",
    clientMark: "FIFA",
    name: "FIFA World",
    oneLiner:
      "Joining a fast-moving project to create assets and support implementation ahead of the 2026 World Cup.",
    year: "2026",
    role: "UX/UI Designer",
    duration: "1–2 months",
    team: "Content in progress",
    tools: "Coming soon",
    preview: "linear-gradient(135deg, oklch(0.84 0.025 85), oklch(0.7 0.035 70))",
  },
  {
    slug: "metahype-mobile",
    client: "CUPRA",
    clientMark: "MH",
    name: "Metahype Mobile",
    oneLiner:
      "Adapting a desktop metaverse experience for mobile play, from navigation and menus to minigames and controls.",
    year: "2023",
    role: "UX/UI Designer",
    duration: "Coming soon",
    team: "Content in progress",
    tools: "Figma",
    preview: "linear-gradient(135deg, oklch(0.9 0.008 260), oklch(0.75 0.02 260))",
    image: "/images/metahype-mobile.jpg",
    imageAlt: "Metahype Mobile experience on a smartphone",
  },
  {
    slug: "cuidals",
    client: "Barcelona Zoo",
    clientMark: "CL",
    name: "Cuida'ls",
    oneLiner:
      "Designing playful animal interactions for children and families at Barcelona Zoo.",
    year: "2025",
    role: "UX/UI Designer",
    duration: "Coming soon",
    team: "Content in progress",
    tools: "Coming soon",
    preview: "linear-gradient(135deg, oklch(0.88 0.025 35), oklch(0.75 0.045 45))",
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getNextProject(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  if (i < 0) return projects[0];
  return projects[(i + 1) % projects.length];
}
