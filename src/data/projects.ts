export type Project = {
  id: string; index: string; title: string; category: string;
  description: string; technologies: string[];
  website: string | null; github: string | null; image: string; alt: string;
};
// Edit this file to add projects — the showcase renders automatically.
export const PROJECTS: Project[] = [
  {
    id: "blissverify", index: "01", title: "BlissVerify", category: "Digital Services Platform",
    description: "A digital services platform providing SMS verification, virtual numbers and other digital services.",
    technologies: ["TypeScript", "Next.js", "Node.js", "PostgreSQL"],
    website: "https://blissverify.sbs", github: null,
    image: "/images/projects/blissverify.svg", alt: "BlissVerify platform preview",
  },
  {
    id: "ola-tech", index: "02", title: "Ola-Tech Computers", category: "Business Website",
    description: "A computer sales and services platform designed to showcase products and connect customers with computer solutions.",
    technologies: ["JavaScript", "React", "Tailwind CSS"],
    website: null, github: null,
    image: "/images/projects/ola-tech.svg", alt: "Ola-Tech Computers website preview",
  },
  {
    id: "femtun", index: "03", title: "Femtun Guest House", category: "Hospitality Website",
    description: "A website project for Femtun Guest House.",
    technologies: ["JavaScript", "Next.js", "Tailwind CSS"],
    website: null, github: null,
    image: "/images/projects/femtun.svg", alt: "Femtun Guest House website preview",
  },
];
