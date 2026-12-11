import { projects } from "@/data/projects";

const norm = (s: string) => s.toLowerCase().replace(/\s+/g, "");

/** Projets du portfolio qui utilisent une compétence (ex. « Node.js / Express » → RapidHelp). */
export function projectsUsing(skill: string) {
  const keys = skill
    .split(/\s*\/\s*|\s*\(/)[0]
    .split(",")
    .map(norm)
    .filter(Boolean);
  return projects.filter((p) => p.technologies.some((t) => keys.includes(norm(t))));
}
