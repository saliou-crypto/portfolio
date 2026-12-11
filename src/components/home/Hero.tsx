import { ArrowRight, Download } from "lucide-react";
import { ButtonLink } from "@/components/common/ButtonLink";
import { Crosshair, Glow, MajorGrid, Rings, Ruler } from "@/components/common/Decor";
import { profile } from "@/data/profile";
import { DomainDiagram } from "./DomainDiagram";
import { TypewriterName } from "./TypewriterName";

export function Hero() {
  const socials = profile.socials.filter((s) => s.url);

  return (
    <section className="bg-blueprint relative isolate overflow-hidden text-white">
      <Glow drift className="-right-52 top-5 size-[860px]" />
      <MajorGrid />
      <Rings className="-bottom-72 -left-64 size-[620px]" />
      <Ruler vertical className="hidden sm:block" />
      <Ruler />
      <Crosshair className="left-[7%] top-[74%] hidden sm:block" />
      <Crosshair className="right-[5%] top-[16%]" />
      <Crosshair className="bottom-16 left-[47%] hidden sm:block" />
      {profile.coordinates && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-5 right-5 -z-10 text-xs font-semibold text-sky-soft/75 sm:bottom-8 sm:right-10 sm:text-[13px]"
        >
          {profile.coordinates} — {profile.location}
        </span>
      )}

      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-14 px-5 pb-20 pt-12 sm:px-10 sm:pb-26 sm:pt-20">
        <div className="min-w-0 flex-[1_1_460px]">
          {profile.availability && (
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-sky/45 bg-brand/20 px-3.5 py-1.5 text-[13px] font-bold">
              <span className="size-2 rounded-full bg-sky shadow-[0_0_0_4px_rgba(96,165,250,.25)]" aria-hidden="true" />
              {profile.availability}
            </p>
          )}
          <p className="mb-3 text-base font-semibold text-sky sm:text-lg">{profile.greeting}</p>
          <h1 aria-label={profile.fullName} className="text-[40px] font-extrabold leading-[1.03] tracking-tight sm:text-[64px]">
            <TypewriterName text={profile.fullName} />
          </h1>
          <p className="mt-5 text-lg font-bold sm:text-[21px]">{profile.title}</p>
          <p className="mt-1.5 font-semibold text-sky-soft">{profile.subtitle}</p>
          <div className="mt-6 max-w-[560px] space-y-3 text-mist sm:text-[17px]">
            {profile.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ButtonLink href="/projets">
              Découvrir mes projets <ArrowRight aria-hidden="true" className="size-[18px]" />
            </ButtonLink>
            <ButtonLink href={profile.cvPath} variant="outline-light" download>
              <Download aria-hidden="true" className="size-[18px]" /> Télécharger mon CV
            </ButtonLink>
          </div>
          {socials.length > 0 && (
            <div className="mt-6 flex gap-5 text-[15px] font-semibold">
              {socials.map((s) => (
                <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer" className="text-sky-soft hover:text-white">
                  {s.label} ↗
                </a>
              ))}
            </div>
          )}
        </div>

        <div className="min-w-0 flex-[1_1_420px]">
          <DomainDiagram domains={profile.domains} photo={profile.photo} />
        </div>
      </div>
    </section>
  );
}
