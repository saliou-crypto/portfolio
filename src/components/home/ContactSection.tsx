import { ButtonLink } from "@/components/common/ButtonLink";
import { Crosshair, Glow, Rings } from "@/components/common/Decor";
import { profile } from "@/data/profile";

export function ContactSection() {
  const items = [
    { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    ...(profile.phone
      ? [{ label: "Téléphone", value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` }]
      : []),
    ...profile.socials.filter((s) => s.url).map((s) => ({ label: s.label, value: s.url.replace(/^https?:\/\/(www\.)?/, ""), href: s.url })),
  ];

  return (
    <section id="contact" className="bg-blueprint relative isolate overflow-hidden text-white">
      <Glow drift className="-left-56 -top-64 size-[760px]" strength={0.34} />
      <Rings className="-right-52 -top-56 size-[600px]" color="rgba(96,165,250,.18)" />
      <Crosshair className="bottom-28 right-[9%] hidden sm:block" />
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-start gap-12 px-5 py-18 sm:px-10 sm:py-22">
        <div className="flex-[1_1_420px]">
          <h2 className="text-[30px] font-extrabold leading-[1.08] sm:text-[40px]">Travaillons ensemble</h2>
          <p className="mt-3.5 max-w-[480px] text-mist">
            Stage, emploi, admission ou collaboration : découvrez mon profil complet ou écrivez-moi directement. Basé à{" "}
            {profile.location}.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ButtonLink href="/contact">Envoyer un message</ButtonLink>
            <ButtonLink href="/a-propos" variant="outline-light">
              À propos de moi
            </ButtonLink>
          </div>
        </div>
        <ul className="reveal grid flex-[1_1_420px] gap-3 sm:grid-cols-2">
          {items.map((item, i) => (
            <li key={item.label} className={i === 0 ? "sm:col-span-2" : undefined}>
              <a
                href={item.href}
                className="block rounded-xl border border-sky/25 bg-white/[.06] px-5 py-4 transition-colors hover:bg-white/10"
              >
                <span className="block text-[13px] text-sky-soft">{item.label}</span>
                <span className="block font-bold [overflow-wrap:anywhere]">{item.value}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
