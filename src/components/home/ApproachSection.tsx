import { Code2, Compass, Rocket, ShieldCheck, type LucideIcon } from "lucide-react";
import { Container } from "@/components/common/Container";
import { Dots } from "@/components/common/Decor";
import { SectionHeading } from "@/components/common/SectionHeading";
import { approach } from "@/data/profile";

/** Icône associée à chaque étape (clé = verbe dans src/data/profile.ts). */
const icons: Record<string, LucideIcon> = {
  Concevoir: Compass,
  Développer: Code2,
  Sécuriser: ShieldCheck,
  Déployer: Rocket,
};

/** Équerres décoratives aux coins de la carte, façon plan technique. */
function Corners() {
  const base = "pointer-events-none absolute size-3.5 border-brand/70 transition-all duration-300 dark:border-sky/80";
  return (
    <>
      <span aria-hidden="true" className={`${base} left-2.5 top-2.5 border-l-2 border-t-2 rounded-tl-[3px] group-hover:left-2 group-hover:top-2`} />
      <span aria-hidden="true" className={`${base} right-2.5 top-2.5 border-r-2 border-t-2 rounded-tr-[3px] group-hover:right-2 group-hover:top-2`} />
      <span aria-hidden="true" className={`${base} bottom-2.5 left-2.5 border-b-2 border-l-2 rounded-bl-[3px] group-hover:bottom-2 group-hover:left-2`} />
      <span aria-hidden="true" className={`${base} bottom-2.5 right-2.5 border-b-2 border-r-2 rounded-br-[3px] group-hover:bottom-2 group-hover:right-2`} />
    </>
  );
}

export function ApproachSection() {
  return (
    <section className="relative isolate overflow-hidden py-16 sm:py-20">
      <Container className="relative">
        <Dots className="right-0 -top-4 h-[210px] w-[340px]" />
        <SectionHeading
          title="De l'analyse au déploiement"
          link={{ href: "/competences", label: "Voir toutes les compétences" }}
        />
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {approach.map((item, i) => {
            const Icon = icons[item.verb] ?? Compass;
            return (
              <li key={item.verb} className="reveal group relative">
                {/* Bordure dégradée : un fond en dégradé visible sur 1,5 px autour de la carte */}
                <div className="h-full rounded-[18px] bg-gradient-to-br from-sky via-line-blue to-brand/60 p-[1.5px] shadow-[0_1px_2px_rgba(20,43,74,.05),0_10px_28px_rgba(20,43,74,.07)] transition-all duration-300 group-hover:-translate-y-1 group-hover:from-brand group-hover:via-sky group-hover:to-brand group-hover:shadow-[0_18px_40px_rgba(37,99,235,.22)] motion-reduce:group-hover:translate-y-0">
                  <div className="relative flex h-full flex-col overflow-hidden rounded-[16.5px] bg-card px-6 pb-7 pt-7">
                    <Corners />
                    {/* Fine grille de plan dans le coin supérieur */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-6 -top-6 size-36 rounded-full opacity-60 transition-opacity duration-300 group-hover:opacity-100"
                      style={{
                        backgroundImage:
                          "linear-gradient(var(--line-blue) 1px, transparent 1px), linear-gradient(90deg, var(--line-blue) 1px, transparent 1px)",
                        backgroundSize: "14px 14px",
                        maskImage: "radial-gradient(circle, #000 20%, transparent 70%)",
                        WebkitMaskImage: "radial-gradient(circle, #000 20%, transparent 70%)",
                      }}
                    />
                    <div className="relative flex items-center justify-between">
                      <span className="flex size-12 items-center justify-center rounded-xl bg-pale text-brand ring-1 ring-line-blue transition-colors duration-300 group-hover:bg-brand group-hover:text-white dark:text-sky dark:group-hover:text-white">
                        <Icon aria-hidden="true" className="size-6" strokeWidth={1.8} />
                      </span>
                      <span aria-hidden="true" className="text-[13px] font-extrabold text-line-blue">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <p className="relative mt-5 text-[13px] font-extrabold text-brand dark:text-sky">{item.verb}</p>
                    <h3 className="relative mt-1.5 text-[19px] font-bold leading-snug text-heading">{item.title}</h3>
                    <p className="relative mt-2.5 text-[15px] text-muted">{item.description}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
