/**
 * Modèles de données du portfolio.
 * Tout le contenu du site vient des fichiers de `src/data/`.
 * Règle : aucune fonctionnalité prévue ne doit être présentée comme réalisée.
 */

export type SocialLink = {
  label: string;
  url: string;
};

export type Profile = {
  fullName: string;
  initials: string;
  title: string;
  subtitle: string;
  greeting: string;
  intro: string[];
  /** Afficher uniquement si l'information est exacte. */
  availability?: string;
  email: string;
  phone?: string;
  location: string;
  coordinates?: string;
  /** Photo de profil (carrée et portrait). */
  photo?: { square: string; portrait: string; alt: string };
  /** Chemin du CV dans /public. */
  cvPath: string;
  /** LinkedIn, GitHub… Un lien sans URL n'est pas affiché. */
  socials: SocialLink[];
  domains: string[];
};

export type Language = {
  name: string;
  level: string;
};

/** Contenu de la page À propos (textes à valider par le propriétaire). */
export type About = {
  intro: string[];
  interests: { title: string; description: string }[];
  goals: string[];
  workStyle: string[];
  languages: Language[];
};

/** Statut d'une fonctionnalité : affiché par un badge sur la fiche projet. */
export type FeatureStatus = "realise" | "en-cours" | "prevu";

export type Feature = {
  label: string;
  status: FeatureStatus;
};

/** Statut global d'un projet. */
export type ProjectStatus = "termine" | "en-cours" | "conception";

export type ProjectCategory =
  | "web"
  | "mobile"
  | "metier"
  | "systemes"
  | "academique";

export type ArchitectureNode = {
  name: string;
  tech: string;
};

export type Architecture = {
  clients: ArchitectureNode[];
  link: string;
  server: ArchitectureNode[];
};

export type ProjectImage = {
  src: string;
  alt: string;
  /** Légende affichée sous la capture. */
  caption?: string;
  /** Format de l'écran : les captures mobiles sont affichées en portrait. */
  device?: "desktop" | "tablet" | "mobile" | "diagram";
};

export type ProjectVideo = {
  src: string;
  poster: string;
  title: string;
  description?: string;
  /** Vidéo verticale (téléphone) ou horizontale. */
  orientation: "landscape" | "portrait";
  /** Durée affichée, ex. « 1 min 55 ». */
  duration?: string;
};

export type Project = {
  slug: string;
  title: string;
  /** Intitulé long (titre officiel du projet, du mémoire…). */
  fullTitle?: string;
  label: string;
  year?: string;
  status: ProjectStatus;
  categories: ProjectCategory[];
  /** Mis en avant sur la page d'accueil. */
  featured?: boolean;
  /** Précision sur l'état (ex. « mis en ligne, en cours de prise en main »). */
  statusDetail?: string;
  /** Mots-clés affichés sur la carte de l'accueil. */
  tags?: string[];
  /** Chiffres clés réels du projet. */
  highlights?: { value: string; label: string }[];
  /** Rôle tenu sur le projet. */
  role?: string;
  summary: string;
  problem?: string;
  context?: string;
  objectives?: string[];
  applications?: string[];
  features: Feature[];
  technologies: string[];
  architecture?: Architecture;
  contributions?: string[];
  challenges?: string[];
  images: ProjectImage[];
  /** Vidéos de démonstration (sans son). */
  videos?: ProjectVideo[];
  links: SocialLink[];
};

export type Approach = {
  verb: string;
  title: string;
  description: string;
};

export type SkillLevel = "notions" | "intermediaire" | "bonne-maitrise";

export type Skill = {
  name: string;
  /** À confirmer par le propriétaire avant affichage. */
  level?: SkillLevel;
};

export type SkillCategory = {
  id: string;
  title: string;
  description: string;
  skills: Skill[];
};

export type EducationStatus = "obtenu" | "en-cours";

export type Education = {
  title: string;
  shortTitle?: string;
  school: string;
  city: string;
  start?: string;
  end: string;
  /** Non renseigné tant que le statut n'est pas confirmé. */
  status?: EducationStatus;
  description?: string;
  skills?: string[];
  /** Slugs des projets réalisés pendant cette formation. */
  projects?: string[];
};

export type Certification = {
  title: string;
  issuer: string;
  year: string;
  domain?: string;
  url?: string;
  /** Une certification n'est affichée qu'une fois vérifiée sur le justificatif. */
  verified: boolean;
};
