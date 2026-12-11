import Image from "next/image";
import Link from "next/link";
import { ArrowRight, PlayCircle } from "lucide-react";
import { Badge, TechBadge } from "@/components/common/Badge";
import { ButtonLink } from "@/components/common/ButtonLink";
import { Container } from "@/components/common/Container";
import { Glow, Rings, WhiteGrid } from "@/components/common/Decor";
import { SectionHeading } from "@/components/common/SectionHeading";
import { featuredProjects, otherProjects } from "@/data/projects";
import { ArchitectureDiagram } from "@/components/projects/ArchitectureDiagram";
import { ProjectCover } from "@/components/projects/ProjectCover";
import type { Project } from "@/types/content";

function MainProject({ project, reverse }: { project: Project; reverse?: boolean }) {
  return (
    <article className={`reveal group flex flex-wrap overflow-hidden rounded-[20px] ${reverse ? "lg:flex-row-reverse" : ""} bg-card shadow-[0_1px_2px_rgba(20,43,74,.06),0_12px_32px_rgba(20,43,74,.08)]`}>
      <div className="min-h-[260px] flex-[1_1_440px] sm:min-h-[420px]">
        {project.images[0] ? (
          /* Capture présentée dans une fenêtre de navigateur, sur fond plan d'architecte */
          <div className="bg-blueprint relative isolate flex size-full items-center justify-center overflow-hidden p-5 sm:p-8">
            <Glow className="left-1/2 top-1/2 size-[520px] -translate-x-1/2 -translate-y-1/2" strength={0.35} />
            <div className="shine w-full overflow-hidden rounded-xl shadow-[0_24px_60px_rgba(0,0,0,.45)] ring-1 ring-white/15 transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-[1.015] motion-reduce:group-hover:transform-none">
              <div aria-hidden="true" className="flex gap-1.5 bg-navy-deep px-3 py-2">
                <span className="size-2.5 rounded-full bg-white/25" />
                <span className="size-2.5 rounded-full bg-white/25" />
                <span className="size-2.5 rounded-full bg-white/25" />
              </div>
              <div className="relative aspect-[16/10]">
                <Image
                  src={project.images[0].src}
                  alt={project.images[0].alt}
                  fill
                  sizes="(min-width: 1024px) 520px, 100vw"
                  className="object-cover object-left-top"
                />
              </div>
            </div>
          </div>
        ) : (
          <ProjectCover project={project} dark className="size-full min-h-[260px]" />
        )}
      </div>
      <div className="flex min-w-0 flex-[1_1_460px] flex-col gap-4 p-6 sm:p-10">
        <Badge className="self-start">
          {project.label}
          {project.year && ` · ${project.year}`}
        </Badge>
        <h3 className="text-[28px] font-extrabold leading-[1.1] text-heading sm:text-[32px]">{project.title}</h3>
        <p className="text-body">{project.problem ?? project.summary}</p>

        {project.architecture && <ArchitectureDiagram architecture={project.architecture} />}

        <div className="flex flex-wrap gap-1.5">
          {(project.tags ?? project.technologies.slice(0, 3)).map((t) => (
            <TechBadge key={t}>{t}</TechBadge>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <ButtonLink href={`/projets/${project.slug}`} variant="navy">
            Lire l&apos;étude de cas <ArrowRight aria-hidden="true" className="size-[18px]" />
          </ButtonLink>
          {project.videos && project.videos.length > 0 && (
            <Link
              href={`/projets/${project.slug}#demo`}
              className="inline-flex min-h-11 items-center gap-2 font-bold text-brand hover:text-heading dark:text-sky dark:hover:text-white"
            >
              <PlayCircle aria-hidden="true" className="size-5" /> Voir la démo vidéo
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}

function SmallProject({ project }: { project: Project }) {
  return (
    <article className="reveal flex flex-col gap-2.5 rounded-2xl border border-[#d6e2f3] bg-card p-6 dark:border-line">
      <Badge className="self-start">
        {project.label}
        {project.year && ` · ${project.year}`}
      </Badge>
      <h3 className="text-xl font-bold text-heading">{project.title}</h3>
      <p className="text-[15px] text-body">{project.summary}</p>
      <Link href={`/projets/${project.slug}`} className="mt-auto pt-1 font-bold text-brand hover:text-heading dark:text-sky dark:hover:text-white">
        Voir le projet →
      </Link>
    </article>
  );
}

export function ProjectsSection() {
  return (
    <section id="projets" className="relative isolate overflow-hidden bg-pale py-18 sm:py-22">
      <WhiteGrid />
      <Glow className="-left-60 -top-60 size-[640px]" strength={0.14} />
      <Rings className="-bottom-72 -right-60 size-[620px]" color="rgba(37,99,235,.10)" />
      <Container>
        <SectionHeading title="Projets" link={{ href: "/projets", label: "Tous les projets" }} />
        <div className="space-y-8">
          {featuredProjects.map((p, i) => (
            <MainProject key={p.slug} project={p} reverse={i % 2 === 1} />
          ))}
        </div>
        {otherProjects.length > 0 && (
          <>
            <h3 className="mb-4 mt-10 text-[15px] font-extrabold text-heading">Autres réalisations</h3>
            <div className="grid gap-4 md:grid-cols-2">
              {otherProjects.map((p) => (
                <SmallProject key={p.slug} project={p} />
              ))}
            </div>
          </>
        )}
      </Container>
    </section>
  );
}
