import type { Metadata } from "next";
import Image from "next/image";
import { Check, Download, Languages } from "lucide-react";
import { ButtonLink } from "@/components/common/ButtonLink";
import { Container } from "@/components/common/Container";
import { Dots, Glow } from "@/components/common/Decor";
import { PageHeader } from "@/components/common/PageHeader";
import { SectionHeading } from "@/components/common/SectionHeading";
import { about } from "@/data/about";
import { education } from "@/data/education";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "À propos",
  description: "Qui est Cheikh Saliou DIENG : parcours, centres d'intérêt, objectifs et manière de travailler.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader title="À propos" intro={profile.subtitle}>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={profile.cvPath} download>
            <Download aria-hidden="true" className="size-[18px]" /> Télécharger mon CV
          </ButtonLink>
          <ButtonLink href="/contact" variant="outline-light">
            Me contacter
          </ButtonLink>
        </div>
      </PageHeader>

      {/* Présentation : photo, texte et parcours en bref */}
      <section className="relative isolate overflow-hidden py-14 sm:py-18">
        <Dots className="right-0 top-0 h-[240px] w-[380px]" />
        <Container className="grid items-start gap-10 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)] lg:gap-14">
          {profile.photo && (
            <figure className="reveal relative mx-auto w-full max-w-[380px]">
              <Glow className="left-1/2 top-1/2 size-[520px] -translate-x-1/2 -translate-y-1/2" strength={0.22} />
              {/* Équerres de plan autour de la photo */}
              <span aria-hidden="true" className="absolute -left-3 -top-3 size-8 rounded-tl-md border-l-[3px] border-t-[3px] border-brand dark:border-sky" />
              <span aria-hidden="true" className="absolute -bottom-3 -right-3 size-8 rounded-br-md border-b-[3px] border-r-[3px] border-brand dark:border-sky" />
              <div className="shine relative aspect-[4/5] overflow-hidden rounded-[22px] shadow-[0_24px_60px_rgba(20,43,74,.25)] ring-1 ring-line">
                <Image src={profile.photo.portrait} alt={profile.photo.alt} fill priority sizes="(min-width: 768px) 380px, 90vw" className="object-cover" />
              </div>
              <figcaption className="absolute -bottom-5 left-6 rounded-xl bg-navy px-4 py-2.5 text-white shadow-[0_12px_30px_rgba(20,43,74,.35)]">
                <span className="block text-sm font-extrabold">{profile.fullName}</span>
                <span className="block text-xs font-semibold text-sky-soft">{profile.location}</span>
              </figcaption>
            </figure>
          )}
          <div className="space-y-8">
            <div className="reveal">
              <h2 className="text-[30px] font-extrabold leading-tight text-heading sm:text-4xl">Qui suis-je ?</h2>
              <div className="mt-5 space-y-4 text-lg text-body">
                {about.intro.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
            <aside className="reveal rounded-[18px] border border-line bg-card p-6 shadow-[0_10px_28px_rgba(20,43,74,.06)]">
              <h2 className="text-lg font-extrabold text-heading">Mon parcours en bref</h2>
              <ol className="mt-4 grid gap-4 sm:grid-cols-3">
                {[...education].reverse().map((e) => (
                  <li key={e.title} className="border-l-2 border-line-blue pl-4">
                    <p className="text-[13px] font-extrabold text-brand dark:text-sky">{e.start ? `${e.start} – ${e.end}` : e.end}</p>
                    <p className="font-bold leading-snug text-heading">{e.shortTitle ?? e.title}</p>
                    <p className="text-[15px] text-muted">{e.school}</p>
                  </li>
                ))}
              </ol>
            </aside>
          </div>
        </Container>
      </section>

      {/* Ce qui m'intéresse */}
      <section className="bg-pale py-14 sm:py-18">
        <Container>
          <SectionHeading title="Ce qui m'intéresse" />
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {about.interests.map((i) => (
              <li key={i.title} className="reveal rounded-[18px] border border-line-blue bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(37,99,235,.16)] motion-reduce:hover:translate-y-0">
                <h3 className="text-lg font-bold text-heading">{i.title}</h3>
                <p className="mt-2 text-[15px] text-muted">{i.description}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Objectifs + manière de travailler */}
      <section className="py-14 sm:py-18">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading title="Mes objectifs" className="mb-6" />
            <ul className="space-y-4">
              {about.goals.map((g) => (
                <li key={g} className="flex gap-4 text-body">
                  <span aria-hidden="true" className="mt-1 flex size-6 flex-none items-center justify-center rounded-full bg-brand text-white">
                    <Check className="size-3.5" strokeWidth={3} />
                  </span>
                  {g}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading title="Ma manière de travailler" className="mb-6" />
            <ul className="flex flex-wrap gap-2.5">
              {about.workStyle.map((w) => (
                <li key={w} className="rounded-full border border-line-blue bg-pale px-4 py-2 font-semibold text-heading">
                  {w}
                </li>
              ))}
            </ul>
            <h3 className="mt-10 flex items-center gap-2 text-lg font-extrabold text-heading">
              <Languages aria-hidden="true" className="size-5 text-brand dark:text-sky" /> Langues
            </h3>
            <dl className="mt-3 grid gap-3 sm:grid-cols-2">
              {about.languages.map((l) => (
                <div key={l.name} className="rounded-xl border border-line bg-card px-4 py-3">
                  <dt className="font-bold text-heading">{l.name}</dt>
                  <dd className="text-[15px] text-muted">{l.level}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>
    </>
  );
}
