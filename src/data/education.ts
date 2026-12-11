import type { Education } from "@/types/content";

/** Du plus ancien au plus récent. */
export const education: Education[] = [
  {
    title: "Licence en Informatique Appliquée à la Gestion des Entreprises",
    shortTitle: "Licence IAGE",
    school: "Institut Supérieur d'Informatique (ISI)",
    city: "Dakar",
    end: "2023",
    projects: ["rendez-vous-medicaux"],
    // status : à confirmer
  },
  {
    title: "Licence en Développement Web et Mobile",
    school: "UNCHK (ex-UVS)",
    city: "Dakar",
    end: "2024",
    // status : à confirmer — intitulé exact à vérifier (« et Gaming » ?)
  },
  {
    title: "Diplôme d'Ingénieur en Techniques Informatiques (DITI)",
    shortTitle: "DITI",
    school: "Institut Supérieur d'Informatique (ISI)",
    city: "Dakar",
    start: "2024",
    end: "2026",
    status: "en-cours",
    projects: ["rapidhelp"],
  },
];
