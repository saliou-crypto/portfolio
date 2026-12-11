import type { Metadata } from "next";
import Link from "next/link";
import { GraduationCap } from "lucide-react";
import { Badge } from "@/components/common/Badge";
import { Container } from "@/components/common/Container";
import { Dots } from "@/components/common/Decor";
import { PageHeader } from "@/components/common/PageHeader";
import { education } from "@/data/education";
import { getProject } from "@/data/projects";

export const metadata: Metadata = {
  title: "Parcours académique",
  description:
    "Parcours académique de Cheikh Saliou DIENG : Licence IAGE (ISI Dakar), Licence Développement Web et Mobile (UNCHK), formation d'ingénieur DITI (ISI Dakar).",
};

export default function EducationPage() {
  const items = [...education].reverse(); // du plus récent au plus ancien
  return (
    <>
      <PageHeader title="Parcours académique" intro="Trois formations complémentaires, de la gestion des entreprises à l'ingénierie informatique." />
      <section className="relative isolate overflow-hidden bg-surface py-14 sm:py-18">
        <Dots from="bottom left" className="bottom-0 left-0 h-[260px] w-[420px]" />
        <Container>
          <ol className="relative ml-3 max-w-3xl space-y-8 border-l-2 border-line-blue pl-8 sm:ml-6 sm:pl-12">
            {items.map((item) => {
              const current = item.status === "en-cours";
              const projects = (item.projects ?? []).map(getProject).filter((p) => p !== undefined);
              return (
                <li key={item.title} className="reveal relative">
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[47px] top-5 flex size-7 items-center justify-center rounded-full border-[3px] border-brand sm:-left-[63px] ${current ? "bg-brand text-white shadow-[0_0_0_6px_var(--pale)]" : "bg-card text-brand dark:text-sky"}`}
                  >
                    <GraduationCap className="size-3.5" />
                  </span>
                  <article className="rounded-[18px] border border-line bg-card p-6 shadow-[0_10px_28px_rgba(20,43,74,.06)] sm:p-7">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-[15px] font-extrabold text-brand dark:text-sky">
                        {item.start ? `${item.start} – ${item.end}` : item.end}
                      </p>
                      {item.status && <Badge>{current ? "En cours" : "Obtenu"}</Badge>}
                    </div>
                    <h2 className="mt-2 text-[22px] font-extrabold leading-snug text-heading">{item.title}</h2>
                    <p className="mt-1 font-semibold text-muted">
                      {item.school}, {item.city}
                    </p>
                    {item.description && <p className="mt-4 text-body">{item.description}</p>}
                    {item.skills && item.skills.length > 0 && (
                      <ul className="mt-4 flex flex-wrap gap-1.5">
                        {item.skills.map((s) => (
                          <li key={s} className="rounded-md border border-line px-2.5 py-0.5 text-[13px] font-semibold text-body">
                            {s}
                          </li>
                        ))}
                      </ul>
                    )}
                    {projects.length > 0 && (
                      <p className="mt-5 border-t border-line pt-4 text-[15px] text-muted">
                        Projet réalisé :{" "}
                        {projects.map((p, i) => (
                          <span key={p.slug}>
                            {i > 0 && ", "}
                            <Link href={`/projets/${p.slug}`} className="font-bold text-brand hover:text-heading dark:text-sky">
                              {p.title}
                            </Link>
                          </span>
                        ))}
                      </p>
                    )}
                  </article>
                </li>
              );
            })}
          </ol>
        </Container>
      </section>
    </>
  );
}
