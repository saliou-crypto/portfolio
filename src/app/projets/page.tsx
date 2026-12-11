import type { Metadata } from "next";
import { Container } from "@/components/common/Container";
import { Dots } from "@/components/common/Decor";
import { PageHeader } from "@/components/common/PageHeader";
import { ProjectsExplorer } from "@/components/projects/ProjectsExplorer";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projets",
  description:
    "Projets académiques et personnels de Cheikh Saliou DIENG : RapidHelp, applications métier, applications web et mobiles.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        title="Projets"
        intro="Des problématiques concrètes, de l'analyse à la réalisation : projets académiques et personnels, présentés avec leur état réel d'avancement."
      />
      <section className="relative isolate overflow-hidden bg-surface py-14 sm:py-18">
        <Dots className="right-0 top-0 h-[260px] w-[420px]" />
        <Container>
          <ProjectsExplorer projects={projects} />
        </Container>
      </section>
    </>
  );
}
