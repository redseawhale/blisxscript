export type TechCategory = { id: string; title: string; items: string[] };
export const TECHNOLOGIES: TechCategory[] = [
  { id: "01", title: "Programming Languages", items: ["JavaScript", "TypeScript", "Python", "SQL"] },
  { id: "02", title: "Frontend Development", items: ["HTML5", "CSS3", "React", "Next.js", "Tailwind CSS"] },
  { id: "03", title: "Backend Development", items: ["Node.js", "Hono", "REST APIs"] },
  { id: "04", title: "Database Technologies", items: ["PostgreSQL"] },
  { id: "05", title: "Developer Tools", items: ["Git", "GitHub", "Visual Studio Code", "Postman"] },
];
