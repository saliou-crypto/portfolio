import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { Badge, FeatureStatusBadge, ProjectStatusBadge, TechBadge } from "@/components/common/Badge";
import { ButtonLink } from "@/components/common/ButtonLink";
import { Container } from "@/components/common/Container";
import { PageHeader } from "@/components/common/PageHeader";
import { ArchitectureDiagram } from "@/components/projects/ArchitectureDiagram";
import { Gallery } from "@/components/projects/Gallery";
import { VideoDemo } from "@/components/projects/VideoDemo";
import { ProjectCover } from "@/components/projects/ProjectCover";
import { categoryLabels, getProject, projects, statusLabels } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projets/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    // Redéfinir openGraph remplace celui du layout : on reprécise donc l'image de partage.
    openGraph: {
      title: `${project.title} — Cheikh Saliou DIENG`,
      description: project.summary,
      images: [{ url: "/opengraph-image.jpg", width: 1200, height: 630, alt: "Cheikh Saliou DIENG — portfolio" }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} — Cheikh Saliou DIENG`,
      description: project.summary,
      images: ["/twitter-image.jpg"],
    },
  };
}

function Block({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="border-t border-line pt-9">
      <h2 id={id} className="reveal mb-4 text-2xl font-extrabold text-heading">
        {title}
      </h2>
      {children}
    </section>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-2.5 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item} className="flex gap-3 rounded-xl border border-line bg-card px-4 py-3 text-[15px] text-body">
          <span aria-hidden="true" className="mt-2 size-1.5 flex-none rounded-full bg-brand dark:bg-sky" />
          {item}
        </li>
      ))}
    </ul>
  );
}

export default async function ProjectPage({ params }: PageProps<"/projets/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === project.slug);
  const prev = projects[index - 1];
  const next = projects[index + 1];
  const allDone = project.features.length > 0 && project.features.every((f) => f.status === "realise");
  const gallery = project.images.slice(1);

  return (
    <>
      <PageHeader title={project.title} breadcrumb={[{ href: "/", label: "Accueil" }, { href: "/projets", label: "Projets" }]}>
        <div className="mt-5 flex flex-wrap gap-2">
          <Badge className="bg-white/10 text-white">{project.label}</Badge>
          <ProjectStatusBadge status={project.status} />
        </div>
        {project.fullTitle && <p className="mt-5 max-w-3xl text-lg font-semibold text-sky-soft">{project.fullTitle}</p>}
        <p className="mt-4 max-w-2xl text-mist sm:text-[17px]">{project.summary}</p>
        {project.links.length > 0 && (
          <div className="mt-7 flex flex-wrap gap-3">
            {project.links.map((l, i) => (
              <ButtonLink key={l.url} href={l.url} external variant={i === 0 ? "primary" : "outline-light"}>
                {l.label} <ExternalLink aria-hidden="true" className="size-4" />
              </ButtonLink>
            ))}
          </div>
        )}
      </PageHeader>

      <div className="bg-surface">
        {/* Image principale affichée seulement si une capture réelle est fournie */}
        {project.images.length > 0 && (
          <Container className="relative -top-6 sm:-top-10">
            <ProjectCover
              project={project}
              dark
              priority
              sizes="(min-width: 1200px) 1120px, 100vw"
              className="aspect-[16/8] w-full rounded-[20px] shadow-[0_18px_48px_rgba(20,43,74,.18)] ring-1 ring-line"
            />
          </Container>
        )}

        <Container
          className={`grid gap-12 pb-20 lg:grid-cols-[minmax(0,1fr)_320px] ${project.images.length > 0 ? "pt-4" : "pt-14"}`}
        >
          <div className="space-y-10 [&>section:first-child]:border-t-0 [&>section:first-child]:pt-0">
            {(project.context || project.problem) && (
              <Block id="contexte" title="Contexte et problématique">
                {project.context && <p className="mb-4 text-body">{project.context}</p>}
                {project.problem && (
                  <blockquote className="rounded-2xl border border-line-blue bg-pale p-6 text-lg font-semibold leading-relaxed text-heading">
                    {project.problem}
                  </blockquote>
                )}
              </Block>
            )}

            {project.videos && project.videos.length > 0 && (
              <Block id="demo" title={project.videos.length > 1 ? "Démonstrations vidéo" : "Démonstration vidéo"}>
                <div className="space-y-10">
                  {project.videos.map((v) => (
                    <VideoDemo key={v.src} video={v} />
                  ))}
                </div>
              </Block>
            )}

            {project.objectives && project.objectives.length > 0 && (
              <Block id="objectifs" title="Objectifs">
                <List items={project.objectives} />
              </Block>
            )}

            {project.applications && project.applications.length > 0 && (
              <Block id="applications" title="Applications développées">
                <List items={project.applications} />
              </Block>
            )}

            {project.features.length > 0 && (
              <Block id="fonctionnalites" title={allDone ? "Fonctionnalités" : "Fonctionnalités et avancement"}>
                <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-card">
                  {project.features.map((f) => (
                    <li key={f.label} className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5">
                      <span className="text-[15px] font-semibold text-heading">{f.label}</span>
                      <FeatureStatusBadge status={f.status} />
                    </li>
                  ))}
                </ul>
              </Block>
            )}

            {project.architecture && (
              <Block id="architecture" title="Architecture technique">
                <ArchitectureDiagram architecture={project.architecture} large />
              </Block>
            )}

            {project.contributions && project.contributions.length > 0 && (
              <Block id="contributions" title="Mes contributions">
                {project.role && (
                  <p className="mb-4 rounded-xl bg-navy px-5 py-4 font-semibold text-white">
                    <span className="block text-[13px] font-bold text-sky-soft">Mon rôle</span>
                    {project.role}
                  </p>
                )}
                <List items={project.contributions} />
              </Block>
            )}

            {project.challenges && project.challenges.length > 0 && (
              <Block id="difficultes" title="Difficultés rencontrées et solutions">
                <ul className="space-y-3">
                  {project.challenges.map((c) => {
                    const [problem, solution] = c.split(" → ");
                    return (
                      <li key={c} className="grid overflow-hidden rounded-xl border border-line bg-card sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
                        <p className="border-b border-line bg-surface px-4 py-3 text-[15px] font-bold text-heading sm:border-b-0 sm:border-r">
                          {problem}
                        </p>
                        {solution && <p className="px-4 py-3 text-[15px] text-body first-letter:uppercase">{solution}</p>}
                      </li>
                    );
                  })}
                </ul>
              </Block>
            )}

            {gallery.length > 0 && (
              <Block id="captures" title="Captures d'écran">
                <Gallery images={gallery} />
              </Block>
            )}
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-[18px] border border-line bg-card p-6 shadow-[0_10px_28px_rgba(20,43,74,.06)]">
              <h2 className="text-lg font-extrabold text-heading">Fiche du projet</h2>
              <dl className="mt-4 space-y-4 text-[15px]">
                <div>
                  <dt className="text-[13px] font-bold text-muted">État</dt>
                  <dd className="mt-1 font-semibold text-heading">{statusLabels[project.status]}</dd>
                  {project.statusDetail && <dd className="mt-0.5 text-[14px] text-muted">{project.statusDetail}</dd>}
                </div>
                {project.year && (
                  <div>
                    <dt className="text-[13px] font-bold text-muted">Année</dt>
                    <dd className="mt-1 font-semibold text-heading">{project.year}</dd>
                  </div>
                )}
                <div>
                  <dt className="text-[13px] font-bold text-muted">Catégories</dt>
                  <dd className="mt-1 font-semibold text-heading">
                    {project.categories.map((c) => categoryLabels[c]).join(" · ")}
                  </dd>
                </div>
                {project.technologies.length > 0 && (
                  <div>
                    <dt className="text-[13px] font-bold text-muted">Technologies</dt>
                    <dd className="mt-2 flex flex-wrap gap-1.5">
                      {project.technologies.map((t) => (
                        <TechBadge key={t}>{t}</TechBadge>
                      ))}
                    </dd>
                  </div>
                )}
                {project.links.length > 0 && (
                  <div>
                    <dt className="text-[13px] font-bold text-muted">Liens</dt>
                    <dd className="mt-1 space-y-1">
                      {project.links.map((l) => (
                        <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className="block font-bold text-brand hover:text-heading dark:text-sky">
                          {l.label} ↗
                        </a>
                      ))}
                    </dd>
                  </div>
                )}
              </dl>
            </div>
            {project.highlights && project.highlights.length > 0 && (
              <div className="mt-5 grid grid-cols-2 gap-3">
                {project.highlights.map((h) => (
                  <div key={h.label} className="rounded-2xl bg-navy p-4 text-white">
                    <p className="text-2xl font-extrabold">{h.value}</p>
                    <p className="text-[13px] font-semibold text-sky-soft">{h.label}</p>
                  </div>
                ))}
              </div>
            )}
          </aside>
        </Container>

        <nav aria-label="Autres projets" className="border-t border-line bg-bg">
          <Container className="grid gap-4 py-8 sm:grid-cols-2">
            {prev ? (
              <Link href={`/projets/${prev.slug}`} className="group rounded-xl p-3 hover:bg-pale">
                <span className="flex items-center gap-2 text-[13px] font-bold text-muted">
                  <ArrowLeft aria-hidden="true" className="size-4" /> Projet précédent
                </span>
                <span className="mt-1 block font-bold text-heading">{prev.title}</span>
              </Link>
            ) : (
              <span />
            )}
            {next && (
              <Link href={`/projets/${next.slug}`} className="group rounded-xl p-3 text-right hover:bg-pale">
                <span className="flex items-center justify-end gap-2 text-[13px] font-bold text-muted">
                  Projet suivant <ArrowRight aria-hidden="true" className="size-4" />
                </span>
                <span className="mt-1 block font-bold text-heading">{next.title}</span>
              </Link>
            )}
          </Container>
        </nav>
      </div>
    </>
  );
}
