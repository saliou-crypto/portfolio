"use client";

import { useState } from "react";
import { categoryLabels } from "@/data/projects";
import { cn } from "@/lib/utils";
import type { Project, ProjectCategory } from "@/types/content";
import { ProjectCard } from "./ProjectCard";

const order: ProjectCategory[] = ["web", "mobile", "metier", "systemes", "academique"];

/** Grille de projets avec filtres. Seules les catégories réellement représentées sont proposées. */
export function ProjectsExplorer({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<ProjectCategory | "all">("all");
  const available = order.filter((c) => projects.some((p) => p.categories.includes(c)));
  const shown = filter === "all" ? projects : projects.filter((p) => p.categories.includes(filter));

  const filters: { id: ProjectCategory | "all"; label: string; count: number }[] = [
    { id: "all", label: "Tous les projets", count: projects.length },
    ...available.map((c) => ({
      id: c,
      label: categoryLabels[c],
      count: projects.filter((p) => p.categories.includes(c)).length,
    })),
  ];

  return (
    <>
      <div role="group" aria-label="Filtrer les projets" className="-mx-5 mb-9 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={filter === f.id}
            onClick={() => setFilter(f.id)}
            className={cn(
              "flex min-h-11 flex-none items-center gap-2 rounded-full border px-4 text-sm font-bold transition-colors",
              filter === f.id
                ? "border-brand bg-brand text-white"
                : "border-line bg-card text-heading hover:border-line-blue hover:bg-pale",
            )}
          >
            {f.label}
            <span className={cn("rounded-full px-1.5 text-xs", filter === f.id ? "bg-white/20" : "bg-pale text-muted")}>
              {f.count}
            </span>
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        {shown.length} projet{shown.length > 1 ? "s" : ""} affiché{shown.length > 1 ? "s" : ""}
      </p>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
    </>
  );
}
