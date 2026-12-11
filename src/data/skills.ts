import type { SkillCategory } from "@/types/content";

/**
 * Compétences reprises du CV.
 * `level` reste vide tant que le niveau n'est pas confirmé
 * (notions / intermediaire / bonne-maitrise).
 */
export const skillCategories: SkillCategory[] = [
  {
    id: "developpement",
    title: "Développement logiciel",
    description: "Langages, frameworks et API.",
    skills: [
      { name: "Java" }, { name: "C#" }, { name: "PHP" }, { name: "Python" },
      { name: "JavaScript" }, { name: "TypeScript" }, { name: "Spring Boot" },
      { name: "Laravel" }, { name: "Symfony" }, { name: "Django" },
      { name: "ASP.NET" }, { name: "React" }, { name: "Node.js / Express" },
      { name: "Flutter" }, { name: "API REST" },
    ],
  },
  {
    id: "bases-de-donnees",
    title: "Bases de données & BI",
    description: "Conception, administration et requêtes.",
    skills: [
      { name: "MySQL" }, { name: "PostgreSQL" }, { name: "SQL Server" },
      { name: "Oracle Database" }, { name: "Firebase" }, { name: "SQL avancé" },
      { name: "Modélisation de bases de données" }, { name: "Business Intelligence", level: "notions" },
    ],
  },
  {
    id: "securite",
    title: "Sécurité applicative",
    description: "Authentification et bonnes pratiques.",
    skills: [
      { name: "Authentification et autorisation" }, { name: "JWT" },
      { name: "Gestion des rôles et utilisateurs" }, { name: "Bonnes pratiques de sécurité web" },
    ],
  },
  {
    id: "reseaux",
    title: "Réseaux & télécommunications",
    description: "Administration, maintenance et diagnostic.",
    skills: [
      { name: "CCNA (Cisco)", level: "notions" }, { name: "TCP/IP" },
      { name: "Administration réseau" }, { name: "Réseaux mobiles" },
      { name: "Maintenance et diagnostic réseau" },
    ],
  },
  {
    id: "systemes",
    title: "Systèmes & IoT",
    description: "Systèmes d'exploitation et objets connectés.",
    skills: [
      { name: "Linux (Ubuntu, Debian)" }, { name: "Windows" },
      { name: "Internet des objets (IoT)", level: "notions" },
    ],
  },
  {
    id: "cloud",
    title: "Cloud & DevOps",
    description: "Conteneurs, intégration et déploiement.",
    skills: [
      { name: "AWS", level: "notions" }, { name: "Docker" },
      { name: "CI/CD (GitHub Actions, Jenkins)" }, { name: "Kubernetes", level: "notions" },
    ],
  },
  {
    id: "outils",
    title: "Outils",
    description: "Au quotidien.",
    skills: [
      { name: "Git" }, { name: "GitHub" }, { name: "GitLab" }, { name: "VS Code" },
      { name: "Eclipse" }, { name: "Figma" }, { name: "Jira" }, { name: "Trello" },
    ],
  },
];
