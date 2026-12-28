import type { ImageSource } from "../types/media";
import { EMAILS, LINKS } from "./site";

import portrait from "../assets/optimized/about-portrait.webp";
import portraitSmall from "../assets/optimized/about-portrait-480.webp";

// Skills

export const SKILLS = [
  { group: "Design", items: ["Figma", "Illustrator","UI/UX","User Research","Design Critique"] },
  {
    group: "Development",
    items: [
      "Python",
      "Java",
      "C",
      "RISC-V Assembly",
      "React",
      "TypeScript",
      "JavaScript",
      "HTML",
      "CSS",
      "SQL",
    ],
  },
  { group: "Fine Arts", items: ["Oil Paint", "Drawing", "Calligraphy"] },
  {
    group: "Biology",
    items: [
      "Wilderness First Responder",
      "Cancer biology",
      "In Situ Hybridization",
      "Polymerase Chain Reaction",
      "CRISPR",
    ],
  },
];

// Education

export const EDUCATION = [
  {
    school: "Cornell University",
    program: "B.A. Computer Science · Arts & Sciences",
    year: "Class of 2029",
  },
  {
    school: "Greenwich Country Day School",
    program: "Engineering & Visual Arts Diploma",
    year: "Class of 2025",
  },
];

// Experiences

export const EXPERIENCES = [
  {
    date: "Feb 2026 — Present",
    title: "Cornell Digital Tech & Innovation Project Team",
    role: "Designer & Developer, CUApts",
  },
  {
    date: "Jun — Aug 2025, 2026",
    title: "Pine Island Wilderness Camp",
    role: "Sailing Instructor and Trip Leader",
  },
  {
    date: "Jan 2024 — Aug 2024",
    title: "Children's Brain Tumor Project @ Weill Cornell Medicine",
    role: "Research Intern",
  },
  {
    date: "2018 — 2025",
    title: "The Love4Lucas Foundation",
    role: "Volunteer",
  },
  {
    date: "May 2025",
    title: "QP Global Family Offices",
    role: "Business Analyst Intern",
  },
];

// Links

export const ABOUT_LINKS = [
  { label: "Résumé", href: LINKS.resume, external: true },
  { label: "Email", href: `mailto:${EMAILS.personal}`, external: false },
  { label: "LinkedIn", href: LINKS.linkedin, external: true },
];

// Portrait

export const ABOUT_PORTRAIT: ImageSource & {
  srcSet: string;
  sizes: string;
} = {
  src: portrait,
  srcSet: `${portraitSmall} 480w, ${portrait} 768w`,
  sizes: "(max-width: 767px) calc(100vw - 40px), 33vw",
  alt: "Kai Harashima, seen from behind, looking out over a creek in a sunlit redwood forest",
  width: 768,
  height: 1024,
};
