import { Badge } from "@/components/common/Badge";
import { Container } from "@/components/common/Container";
import { Dots } from "@/components/common/Decor";
import { SectionHeading } from "@/components/common/SectionHeading";
import { education } from "@/data/education";

export function EducationSection() {
  return (
    <section className="relative isolate overflow-hidden py-18 sm:py-22">
      <Container className="relative">
        <Dots from="bottom left" className="-bottom-16 left-0 h-[180px] w-[300px]" />
        <SectionHeading title="Parcours académique" link={{ href: "/parcours", label: "Voir le parcours détaillé" }} />
        <ol className="ml-2 grid gap-7 border-l-2 border-line-blue pl-7 md:ml-0 md:grid-cols-3 md:gap-6 md:border-l-0 md:border-t-2 md:pl-0 md:pt-7">
          {education.map((item) => {
            const current = item.status === "en-cours";
            return (
              <li key={item.title} className="reveal relative">
                <span
                  aria-hidden="true"
                  className={`absolute -left-[37px] top-1 size-4 rounded-full border-[3px] border-brand md:-top-[37px] md:left-0 ${current ? "bg-brand shadow-[0_0_0_5px_var(--pale)]" : "bg-bg"}`}
                />
                <p className="text-[15px] font-extrabold text-brand dark:text-sky">
                  {item.start ? `${item.start} – ${item.end}` : item.end}
                </p>
                <h3 className="mt-1.5 text-[19px] font-bold leading-snug text-heading">{item.title}</h3>
                <p className="mt-1 text-[15px] text-muted">
                  {item.school}, {item.city}
                </p>
                {current && <Badge className="mt-2.5">En cours</Badge>}
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
