import type { Certification } from "@/types/content";

/**
 * Certifications obtenues. Une certification n'est affichée que si `verified: true`.
 * Exemple :
 * {
 *   title: "Intitulé exact du certificat",
 *   issuer: "Organisme",
 *   year: "2025",
 *   domain: "Cloud computing",
 *   url: "https://lien-de-verification",
 *   verified: true,
 * },
 */
export const certifications: Certification[] = [];

export const verifiedCertifications = certifications.filter((c) => c.verified);
