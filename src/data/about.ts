import type { About } from "@/types/content";

/**
 * Textes de la page À propos.
 * Rédigés à partir du CV et du cahier des charges : à relire et personnaliser.
 */
export const about: About = {
  intro: [
    "Élève ingénieur en Techniques Informatiques à l'ISI Dakar, je suis titulaire d'une Licence en Informatique Appliquée à la Gestion des Entreprises et d'une Licence en Développement Web et Mobile.",
    "Polyvalent et orienté solutions, je travaille sur l'ensemble de la chaîne : développement logiciel, administration systèmes et réseaux, gestion de bases de données et conception de systèmes d'information.",
  ],
  interests: [
    {
      title: "Ingénierie logicielle",
      description: "Concevoir des applications web et mobiles fiables, de l'analyse des besoins à l'API.",
    },
    {
      title: "Systèmes d'information",
      description: "Modéliser les données et les processus métier pour des outils réellement utiles.",
    },
    {
      title: "Infrastructures, cloud et DevOps",
      description: "Systèmes, réseaux, conteneurs et déploiement continu : faire tourner les applications en production.",
    },
    {
      title: "Données et technologies émergentes",
      description: "Bases de données, notions de Business Intelligence et d'Internet des objets.",
    },
  ],
  goals: [
    "Rejoindre une équipe en stage ou en emploi pour contribuer à des projets informatiques à forte valeur ajoutée.",
    "Continuer à développer mes compétences techniques et professionnelles, en particulier vers le cloud, le DevOps et les infrastructures, sans perdre la polyvalence de mon profil.",
  ],
  workStyle: [
    "Travail en équipe",
    "Communication professionnelle",
    "Gestion de projet informatique",
    "Résolution de problèmes",
    "Adaptabilité et autonomie",
  ],
  languages: [
    { name: "Français", level: "Très bon niveau" },
    { name: "Anglais", level: "Niveau intermédiaire" },
  ],
};
