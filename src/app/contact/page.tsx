import type { Metadata } from "next";
import { Download, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { Container } from "@/components/common/Container";
import { PageHeader } from "@/components/common/PageHeader";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contacter Cheikh Saliou DIENG pour un stage, un emploi, une admission ou une collaboration.",
};

export default function ContactPage() {
  const items = [
    { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    ...(profile.phone ? [{ icon: Phone, label: "Téléphone", value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` }] : []),
    { icon: MapPin, label: "Localisation", value: profile.location },
  ];
  const socials = profile.socials.filter((s) => s.url);

  return (
    <>
      <PageHeader title="Contact" intro="Stage, emploi, admission ou collaboration : écrivez-moi, je vous répondrai rapidement." />
      <section className="bg-surface py-14 sm:py-18">
        <Container className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
          <div className="space-y-4">
            <ul className="space-y-3">
              {items.map(({ icon: Icon, label, value, href }) => {
                const content = (
                  <>
                    <span className="flex size-11 flex-none items-center justify-center rounded-xl bg-pale text-brand ring-1 ring-line-blue dark:text-sky">
                      <Icon aria-hidden="true" className="size-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[13px] font-bold text-muted">{label}</span>
                      <span className="block font-bold text-heading [overflow-wrap:anywhere]">{value}</span>
                    </span>
                  </>
                );
                return (
                  <li key={label}>
                    {href ? (
                      <a href={href} className="flex items-center gap-4 rounded-2xl border border-line bg-card p-4 transition-colors hover:border-line-blue">
                        {content}
                      </a>
                    ) : (
                      <div className="flex items-center gap-4 rounded-2xl border border-line bg-card p-4">{content}</div>
                    )}
                  </li>
                );
              })}
            </ul>
            {socials.length > 0 && (
              <div className="flex flex-wrap gap-3">
                {socials.map((s) => (
                  <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer" className="font-bold text-brand hover:text-heading dark:text-sky">
                    {s.label} ↗
                  </a>
                ))}
              </div>
            )}
            <a
              href={profile.cvPath}
              download=""
              className="flex items-center gap-4 rounded-2xl bg-navy p-4 text-white transition-colors hover:bg-navy-soft"
            >
              <span className="flex size-11 flex-none items-center justify-center rounded-xl bg-white/10">
                <Download aria-hidden="true" className="size-5" />
              </span>
              <span>
                <span className="block font-bold">Télécharger mon CV</span>
                <span className="block text-[13px] text-sky-soft">PDF</span>
              </span>
            </a>
          </div>
          <ContactForm />
        </Container>
      </section>
    </>
  );
}
