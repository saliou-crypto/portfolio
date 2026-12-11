import Link from "next/link";
import { ArrowRight, PlayCircle } from "lucide-react";
import { Badge, ProjectStatusBadge, TechBadge } from "@/components/common/Badge";
import type { Project } from "@/types/content";
import { ProjectCover } from "./ProjectCover";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="reveal group relative flex flex-col overflow-hidden rounded-[18px] border border-line bg-card shadow-[0_1px_2px_rgba(20,43,74,.05),0_10px_28px_rgba(20,43,74,.06)] transition-all duration-300 hover:-translate-y-1 hover:border-line-blue hover:shadow-[0_18px_40px_rgba(37,99,235,.16)] motion-reduce:hover:translate-y-0">
      <ProjectCover project={project} className="shine aspect-[16/10] w-full" sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw" />
      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex flex-wrap gap-2">
          <ProjectStatusBadge status={project.status} />
          {project.year && <Badge>{project.year}</Badge>}
          {project.videos && project.videos.length > 0 && (
            <Badge className="gap-1">
              <PlayCircle aria-hidden="true" className="size-3.5" /> Démo vidéo
            </Badge>
          )}
        </div>
        <p className="text-[13px] font-bold text-muted">{project.label}</p>
        <h2 className="-mt-1.5 text-[21px] font-bold leading-snug text-heading">
          {/* Le lien couvre toute la carte */}
          <Link href={`/projets/${project.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none">
            {project.title}
          </Link>
        </h2>
        <p className="text-[15px] text-body">{project.summary}</p>
        {project.technologies.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.slice(0, 5).map((t) => (
              <TechBadge key={t}>{t}</TechBadge>
            ))}
            {project.technologies.length > 5 && <TechBadge>+{project.technologies.length - 5}</TechBadge>}
          </div>
        )}
        <span className="mt-auto inline-flex items-center gap-1.5 pt-2 font-bold text-brand group-hover:gap-2.5 dark:text-sky">
          Voir le projet <ArrowRight aria-hidden="true" className="size-4 transition-all" />
        </span>
      </div>
      {/* Contour visible au focus clavier sur la carte */}
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[18px] ring-sky group-has-[a:focus-visible]:ring-[3px]" />
    </article>
  );
}
