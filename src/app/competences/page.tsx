import type { Metadata } from "next";
import Link from "next/link";
import { Cloud, Code2, Database, Network, Server, ShieldCheck, Wrench, type LucideIcon } from "lucide-react";
import { Container } from "@/components/common/Container";
import { Dots } from "@/components/common/Decor";
import { PageHeader } from "@/components/common/PageHeader";
import { skillCategories } from "@/data/skills";
import { projectsUsing } from "@/lib/skills";
import type { SkillLevel } from "@/types/content";

export const metadata: Metadata = {
  title: "Compétences",
  description:
    "Compétences techniques de Cheikh Saliou DIENG : développement logiciel, bases de données, sécurité, réseaux, systèmes, cloud et DevOps.",
};

const icons: Record<string, LucideIcon> = {
  developpement: Code2,
  "bases-de-donnees": Database,
  securite: ShieldCheck,
  reseaux: Network,
  systemes: Server,
  cloud: Cloud,
  outils: Wrench,
};

const levelLabels: Record<SkillLevel, string> = {
  notions: "Notions",
  intermediaire: "Intermédiaire",
  "bonne-maitrise": "Bonne maîtrise",
};

export default function SkillsPage() {
  return (
    <>
      <PageHeader
        title="Compétences"
        intro="Un profil polyvalent : du développement à l'infrastructure. Quand une compétence a servi dans un de mes projets, le projet est indiqué."
      />
      <section className="relative isolate overflow-hidden bg-surface py-14 sm:py-18">
        <Dots className="right-0 top-0 h-[260px] w-[420px]" />
        <Container className="grid gap-6 md:grid-cols-2">
          {skillCategories.map((cat) => {
            const Icon = icons[cat.id] ?? Code2;
            return (
              <article
                key={cat.id}
                className="reveal rounded-[18px] border border-line bg-card p-6 shadow-[0_1px_2px_rgba(20,43,74,.05),0_10px_28px_rgba(20,43,74,.06)] sm:p-7"
              >
                <div className="flex items-center gap-4">
                  <span className="flex size-12 flex-none items-center justify-center rounded-xl bg-pale text-brand ring-1 ring-line-blue dark:text-sky">
                    <Icon aria-hidden="true" className="size-6" strokeWidth={1.8} />
                  </span>
                  <div>
                    <h2 className="text-xl font-extrabold text-heading">{cat.title}</h2>
                    <p className="text-[15px] text-muted">{cat.description}</p>
                  </div>
                </div>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {cat.skills.map((skill) => {
                    const used = projectsUsing(skill.name);
                    return (
                      <li
                        key={skill.name}
                        className="flex flex-wrap items-center gap-x-2 gap-y-1 rounded-lg border border-line bg-surface px-3 py-1.5 text-[15px] font-semibold text-heading"
                      >
                        {skill.name}
                        {skill.level && (
                          <span className="rounded-full bg-pale px-2 text-xs font-bold text-muted">{levelLabels[skill.level]}</span>
                        )}
                        {used.map((p) => (
                          <Link
                            key={p.slug}
                            href={`/projets/${p.slug}`}
                            className="rounded-full bg-brand/10 px-2 text-xs font-bold text-brand hover:bg-brand hover:text-white dark:text-sky"
                          >
                            {p.title}
                          </Link>
                        ))}
                      </li>
                    );
                  })}
                </ul>
              </article>
            );
          })}
        </Container>
      </section>
    </>
  );
}
