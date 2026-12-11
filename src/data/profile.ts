import type { Approach, Profile } from "@/types/content";

export const profile: Profile = {
  fullName: "Cheikh Saliou DIENG",
  initials: "CSD",
  title: "Élève ingénieur en informatique",
  subtitle:
    "Développement logiciel, systèmes d'information et technologies numériques",
  greeting: "Bonjour, je suis",
  intro: [
    "Je m'intéresse à la conception et au développement de solutions informatiques, à l'ingénierie logicielle ainsi qu'aux systèmes d'information et aux infrastructures technologiques.",
    "À travers mes projets académiques et personnels, je cherche à transformer des problématiques concrètes en solutions fiables, utiles et évolutives.",
  ],
  availability: "Ouvert aux opportunités de stage et d'emploi",
  email: "diengcheikhsaliou5@gmail.com",
  phone: "+221 76 167 04 81",
  location: "Rufisque, Sénégal",
  coordinates: "14,72° N · 17,27° O",
  photo: {
    square: "/images/profile/cheikh-saliou-dieng.webp",
    portrait: "/images/profile/cheikh-saliou-dieng-portrait.webp",
    alt: "Portrait de Cheikh Saliou DIENG",
  },
  cvPath: "/documents/cv-cheikh-saliou-dieng.pdf",
  socials: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/cheikh-saliou-dieng-906a2a249/" },
    { label: "GitHub", url: "https://github.com/saliou-crypto" },
  ],
  domains: [
    "Développement logiciel",
    "Web & mobile",
    "Bases de données",
    "Cloud & DevOps",
    "Systèmes & réseaux",
    "Data",
    "Systèmes d'information",
  ],
};

/** Les 4 colonnes « De l'analyse au déploiement » de l'accueil. */
export const approach: Approach[] = [
  {
    verb: "Concevoir",
    title: "Analyser et modéliser",
    description:
      "Systèmes d'information, modélisation de bases de données, conception d'API REST, maquettes Figma.",
  },
  {
    verb: "Développer",
    title: "Web, mobile et backend",
    description:
      "Java, C#, PHP, Python, JavaScript · Spring Boot, Laravel, Symfony, Django, ASP.NET, Flutter, React, Node.js.",
  },
  {
    verb: "Sécuriser",
    title: "Données et accès",
    description:
      "PostgreSQL, MySQL, SQL Server, Oracle · authentification JWT, gestion des rôles, bonnes pratiques web.",
  },
  {
    verb: "Déployer",
    title: "Systèmes, réseaux et cloud",
    description:
      "Linux, TCP/IP, notions CCNA · Docker, CI/CD (GitHub Actions, Jenkins), AWS.",
  },
];
