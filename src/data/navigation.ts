import { verifiedCertifications } from "./certifications";

const allLinks = [
  { label: "Accueil", href: "/" },
  { label: "À propos", href: "/a-propos" },
  { label: "Compétences", href: "/competences" },
  { label: "Projets", href: "/projets" },
  { label: "Parcours", href: "/parcours" },
  { label: "Certifications", href: "/certifications" },
  { label: "Contact", href: "/contact" },
];

/** Le lien « Certifications » n'apparaît dans le menu que s'il y a au moins une certification vérifiée. */
export const navigation = allLinks.filter(
  (link) => link.href !== "/certifications" || verifiedCertifications.length > 0,
);
