import type { Metadata } from "next";
import { Award, ExternalLink } from "lucide-react";
import { Container } from "@/components/common/Container";
import { PageHeader } from "@/components/common/PageHeader";
import { verifiedCertifications } from "@/data/certifications";

export const metadata: Metadata = {
  title: "Certifications",
  description: "Certifications et attestations de Cheikh Saliou DIENG.",
};

export default function CertificationsPage() {
  // Seules les certifications vérifiées sur leur justificatif sont affichées.
  const verified = verifiedCertifications;
  return (
    <>
      <PageHeader title="Certifications" intro="Diplômes, certifications et attestations obtenus en complément de ma formation." />
      <section className="bg-surface py-14 sm:py-18">
        <Container>
          {verified.length > 0 ? (
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {verified.map((c) => (
                <li key={c.title} className="flex flex-col rounded-[18px] border border-line bg-card p-6 shadow-[0_10px_28px_rgba(20,43,74,.06)]">
                  <span className="flex size-12 items-center justify-center rounded-xl bg-pale text-brand ring-1 ring-line-blue dark:text-sky">
                    <Award aria-hidden="true" className="size-6" strokeWidth={1.8} />
                  </span>
                  <p className="mt-5 text-[15px] font-extrabold text-brand dark:text-sky">{c.year}</p>
                  <h2 className="mt-1 text-xl font-extrabold text-heading">{c.title}</h2>
                  <p className="mt-1 font-semibold text-muted">{c.issuer}</p>
                  {c.domain && <p className="mt-3 text-[15px] text-body">{c.domain}</p>}
                  {c.url && (
                    <a href={c.url} target="_blank" rel="noopener noreferrer" className="mt-auto inline-flex items-center gap-1.5 pt-4 font-bold text-brand hover:text-heading dark:text-sky">
                      Voir le justificatif <ExternalLink aria-hidden="true" className="size-4" />
                    </a>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <div className="mx-auto max-w-xl rounded-[18px] border border-dashed border-line-blue bg-card p-10 text-center">
              <span className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-pale text-brand dark:text-sky">
                <Award aria-hidden="true" className="size-7" strokeWidth={1.8} />
              </span>
              <h2 className="mt-5 text-xl font-extrabold text-heading">Aucune certification pour le moment</h2>
              <p className="mt-2 text-muted">Mes prochaines certifications seront présentées ici.</p>
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
