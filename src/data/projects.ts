import type { Project } from "@/types/content";

/**
 * Projets du portfolio, dans l'ordre d'affichage.
 * Pour ajouter un projet : copier un objet existant, changer le `slug`
 * et remplir les champs. Les statuts des fonctionnalités sont obligatoires.
 */
export const projects: Project[] = [
  {
    slug: "rapidhelp",
    title: "RapidHelp",
    fullTitle:
      "Conception et réalisation d'un système de gestion et de transmission d'alertes d'urgence basé sur la géolocalisation en temps réel — Cas du Sénégal",
    label: "Projet de fin d'études · DITI",
    year: "2026",
    status: "termine", // À CONFIRMER : statut au moment de la publication
    categories: ["web", "mobile", "academique"],
    featured: true,
    tags: ["Géolocalisation", "Temps réel", "Leaflet · OpenStreetMap"],
    summary:
      "Solution numérique qui facilite le signalement des situations d'urgence, leur supervision et l'affectation des équipes d'intervention.",
    problem:
      "Comment faciliter la transmission des alertes d'urgence et améliorer la coordination entre les citoyens, les opérateurs et les équipes d'intervention grâce à la géolocalisation ?",
    applications: [
      "Application mobile citoyenne",
      "Tableau de bord de supervision",
      "Application tablette pour les agents",
      "Backend centralisant les opérations",
    ],
    // À CONFIRMER : chaque statut doit refléter l'état réel du projet.
    features: [
      { label: "Signalement d'urgence sans création de compte citoyen", status: "realise" },
      { label: "Géolocalisation des alertes", status: "realise" },
      { label: "Transmission des alertes en temps réel", status: "realise" },
      { label: "Gestion des équipes", status: "realise" },
      { label: "Affectation manuelle des missions par les opérateurs", status: "realise" },
      { label: "Suivi de la position des agents", status: "realise" },
      { label: "Gestion des statuts des interventions", status: "realise" },
      { label: "Historique des alertes et missions", status: "realise" },
    ],
    technologies: [
      "Flutter",
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "Socket.IO",
      "PostgreSQL",
      "Prisma",
      "Leaflet",
      "OpenStreetMap",
      "JWT",
    ],
    architecture: {
      clients: [
        { name: "App citoyenne", tech: "Flutter" },
        { name: "Supervision", tech: "React · TS" },
        { name: "App agent", tech: "Tablette" },
      ],
      link: "temps réel · Socket.IO",
      server: [
        { name: "Backend", tech: "Node.js · Express · JWT" },
        { name: "Base de données", tech: "PostgreSQL · Prisma" },
      ],
    },
    // Captures de l'environnement de test (données fictives, aucune donnée personnelle).
    images: [
      {
        src: "/images/projects/rapidhelp/supervision-carte.webp",
        alt: "Tableau de bord RapidHelp : liste des alertes actives et carte de Dakar avec les alertes et les équipes",
        caption: "Tableau de bord de supervision : alertes actives et équipes sur la carte",
        device: "desktop",
      },
      {
        src: "/images/projects/rapidhelp/supervision-regroupement.webp",
        alt: "Tableau de bord RapidHelp : quatre signalements regroupés en un seul événement",
        caption: "Regroupement de plusieurs signalements en un seul événement",
        device: "desktop",
      },
      {
        src: "/images/projects/rapidhelp/tablette-nouvelle-mission.webp",
        alt: "Application tablette d'une équipe BNSP : nouvelle mission d'accident à accepter",
        caption: "Application agent : réception d'une nouvelle mission",
        device: "tablet",
      },
      {
        src: "/images/projects/rapidhelp/citoyen-sos.webp",
        alt: "Application citoyenne : grand bouton SOS sur l'écran d'accueil",
        caption: "Accueil : un bouton SOS",
        device: "mobile",
      },
      {
        src: "/images/projects/rapidhelp/citoyen-type-urgence.webp",
        alt: "Application citoyenne : choix du type d'urgence et ajout de photos",
        caption: "Choix du type d'urgence",
        device: "mobile",
      },
      {
        src: "/images/projects/rapidhelp/citoyen-suivi.webp",
        alt: "Application citoyenne : suivi de l'intervention, équipe en déplacement",
        caption: "Suivi de l'intervention en temps réel",
        device: "mobile",
      },
    ],
    videos: [
      {
        src: "/videos/rapidhelp-demo.mp4",
        poster: "/videos/rapidhelp-demo.jpg",
        title: "Avec RapidHelp : le parcours complet d'une alerte",
        description:
          "Du bouton SOS du citoyen jusqu'à la clôture de l'intervention : position GPS, alerte sur la carte, affectation de l'équipe, mission sur la tablette et suivi en temps réel.",
        orientation: "landscape",
        duration: "1 min 55",
      },
      {
        src: "/videos/rapidhelp-avant.mp4",
        poster: "/videos/rapidhelp-avant.jpg",
        title: "Avant RapidHelp : comment une urgence est signalée aujourd'hui",
        description:
          "Le processus actuel en 10 étapes et ses difficultés : appel, description orale du lieu, transmission par radio, équipe qui cherche le lieu.",
        orientation: "landscape",
        duration: "1 min 30",
      },
    ],
    links: [],
  },
  {
    slug: "al-mawa-collection",
    title: "AL MA'WA COLLECTION",
    fullTitle:
      "Application de gestion des ventes, du stock et de la caisse pour une boutique de parfums, pensée pour le téléphone et pour les journées sans internet",
    label: "Projet réel · Boutique de parfums",
    year: "2026",
    status: "termine",
    statusDetail: "Terminé et mis en ligne · en cours de prise en main par la boutique",
    categories: ["web", "metier"],
    featured: true,
    tags: ["PWA hors ligne", "Supabase · RLS", "PDF + WhatsApp"],
    role: "Analyse du besoin, conception, développement complet (interface et base de données), tests, mise en ligne et formation",
    summary:
      "Application web installable qui remplace le suivi papier d'une boutique de parfums : ventes en 3 touchers, stock, dépenses, caisse et suivi à distance par le patron, même sans internet.",
    context:
      "La boutique vend des parfums et des huiles parfumées, souvent en plusieurs tailles. Une vendeuse tient la boutique et le patron n'est pas sur place. Tout se faisait de mémoire et sur papier : ventes, flacons restants, dépenses et argent remis au patron. Contraintes : paiements mixtes (espèces et Wave), connexion instable et utilisatrice non technique.",
    problem:
      "Comment permettre au patron de savoir à distance ce qui est vendu, ce qui reste en stock et combien d'argent doit se trouver en caisse, avec un outil aussi simple qu'une calculatrice, qui fonctionne même sans réseau ?",
    applications: [
      "Espace vendeuse : vendre, noter les dépenses, remettre l'argent, fermer la journée",
      "Espace patron : chiffres en temps réel, validations, alertes, produits, stock, vendeurs et appareils",
    ],
    features: [
      { label: "Vente en 3 touchers : photo du parfum, taille, espèces ou Wave", status: "realise" },
      { label: "Un parfum en plusieurs tailles, rabais contrôlé, alerte en cas de vente sans stock", status: "realise" },
      { label: "Dépenses, remise d'argent au patron et fermeture de la journée avec calcul de l'écart de caisse", status: "realise" },
      { label: "Récapitulatif du soir en PDF envoyé sur WhatsApp, rappel à 20 h 30", status: "realise" },
      { label: "Fonctionnement hors ligne toute une journée, envoi dans l'ordre au retour du réseau", status: "realise" },
      { label: "Tableau de bord du patron : espèces à recevoir, ventes, Wave du jour, historique sur 30 jours", status: "realise" },
      { label: "Validations et alertes : argent remis, nouveaux appareils, écart de caisse, stock bas", status: "realise" },
      { label: "Gestion des produits, du stock, des vendeurs (codes PIN) et des appareils autorisés", status: "realise" },
      { label: "Commande au fournisseur : bon de commande PDF envoyé par WhatsApp", status: "realise" },
      { label: "Version multi-boutiques", status: "prevu" },
      { label: "Notifications sur le téléphone", status: "prevu" },
      { label: "Statistiques par mois et par produit", status: "prevu" },
    ],
    technologies: [
      "React",
      "Vite",
      "Tailwind CSS",
      "React Router",
      "PWA",
      "Supabase",
      "PostgreSQL",
      "PL/pgSQL",
      "jsPDF",
      "Vercel",
      "GitHub Actions",
      "Playwright",
    ],
    architecture: {
      clients: [
        { name: "Vendeuse", tech: "iPhone · tablette" },
        { name: "Patron", tech: "Android · iPhone · PC" },
        { name: "Hors ligne", tech: "File d'attente locale" },
      ],
      link: "HTTPS · fonctions sécurisées (RPC)",
      server: [
        { name: "Supabase", tech: "PostgreSQL · Auth · Storage · RLS" },
        { name: "Vercel · GitHub Actions", tech: "Hébergement · sauvegarde nocturne" },
      ],
    },
    contributions: [
      "Recueil du besoin auprès de la vendeuse et du patron",
      "Conception de l'interface pour une utilisatrice non technique : gros boutons, couleurs par action, français simple",
      "Base PostgreSQL sécurisée : 22 tables, 64 fonctions métier, sécurité au niveau des lignes (RLS), journal des modifications",
      "Architecture hors ligne : file d'attente ordonnée, opérations sans doublon, heure réelle conservée",
      "Sécurité à trois niveaux : compte de la boutique, appareil autorisé, code PIN haché (bcrypt)",
      "Tests de bout en bout (Playwright) et tests SQL, déploiement continu et sauvegarde automatique",
      "Mise en ligne et formation des utilisateurs",
    ],
    challenges: [
      "Connexion absente toute une journée → file d'attente locale ordonnée, opérations idempotentes et code PIN vérifié hors ligne",
      "Session expirée pendant la coupure → démarrage sur la session gardée, nouvelle session demandée au moment de l'envoi",
      "Même parfum en plusieurs tailles → regroupement par nom : une photo, puis le choix de la taille et du prix",
      "Vente d'un flacon que l'application croit épuisé → confirmation de la vendeuse et alerte « stock à vérifier » chez le patron",
      "Sécuriser un appareil partagé → autorisation par le patron, code d'ajout à 6 chiffres, retrait à distance",
    ],
    highlights: [
      { value: "17", label: "écrans" },
      { value: "22", label: "tables PostgreSQL" },
      { value: "64", label: "fonctions métier" },
      { value: "≈ 6 100", label: "lignes de code (JS + SQL)" },
    ],
    // Captures de test ; le prénom de la vendeuse a été masqué.
    images: [
      {
        src: "/images/projects/al-mawa-collection/patron-ordinateur.webp",
        alt: "Espace du patron sur ordinateur : espèces à recevoir, ventes du jour, paiements Wave et argent remis à valider",
        caption: "Espace du patron sur ordinateur",
        device: "desktop",
      },
      {
        src: "/images/projects/al-mawa-collection/architecture.webp",
        alt: "Schéma d'architecture : appareils de la vendeuse et du patron, mode hors ligne, Supabase, Vercel, GitHub Actions et WhatsApp",
        caption: "Architecture de l'application",
        device: "diagram",
      },
      {
        src: "/images/projects/al-mawa-collection/tablette-vendre.webp",
        alt: "Écran Vendre sur tablette : grille de parfums avec photos, prix et stock restant",
        caption: "Vendre sur tablette",
        device: "tablet",
      },
      {
        src: "/images/projects/al-mawa-collection/vendeuse-vendre.webp",
        alt: "Écran Vendre sur téléphone : parfums en photo avec prix et stock",
        caption: "Vendre : les parfums en photo",
        device: "mobile",
      },
      {
        src: "/images/projects/al-mawa-collection/vendeuse-paiement.webp",
        alt: "Écran de paiement : panier, total et choix entre espèces et Wave",
        caption: "Paiement en espèces ou Wave",
        device: "mobile",
      },
      {
        src: "/images/projects/al-mawa-collection/vendeuse-hors-ligne.webp",
        alt: "Accueil de la vendeuse sans internet : une opération gardée dans le téléphone",
        caption: "Sans réseau : tout est gardé",
        device: "mobile",
      },
      {
        src: "/images/projects/al-mawa-collection/vendeuse-fermer-journee.webp",
        alt: "Fermeture de la journée : caisse attendue et comptage des billets",
        caption: "Fermer la journée en comptant la caisse",
        device: "mobile",
      },
    ],
    videos: [
      {
        src: "/videos/al-mawa-presentation.mp4",
        poster: "/videos/al-mawa-presentation.jpg",
        title: "Présentation de l'application",
        description:
          "Le problème du suivi sur papier, puis la solution : vente en 3 touchers, remise d'argent confirmée par le patron, stock suivi automatiquement et commandes par WhatsApp.",
        orientation: "portrait",
        duration: "1 min 19",
      },
    ],
    links: [],
  },
  {
    slug: "rendez-vous-medicaux",
    title: "Gestion de rendez-vous médicaux",
    label: "Projet de fin d'études · Licence IAGE",
    year: "2023",
    status: "termine",
    categories: ["web", "academique"],
    summary:
      "Application web complète : utilisateurs, rendez-vous et calendrier médical, API REST sécurisée, base de données relationnelle.",
    features: [
      { label: "Gestion des utilisateurs", status: "realise" },
      { label: "Gestion des rendez-vous et du calendrier médical", status: "realise" },
      { label: "API REST sécurisée", status: "realise" },
      { label: "Base de données relationnelle", status: "realise" },
    ],
    technologies: [], // À PRÉCISER
    images: [],
    links: [],
  },
  {
    slug: "gestion-locations",
    title: "Gestion des locations d'immeubles",
    label: "Application métier · Laravel",
    status: "termine",
    categories: ["web", "metier"],
    summary:
      "Gestion des locataires, des contrats et des paiements, en architecture MVC avec base de données intégrée.",
    features: [
      { label: "Gestion des locataires", status: "realise" },
      { label: "Gestion des contrats", status: "realise" },
      { label: "Gestion des paiements", status: "realise" },
    ],
    technologies: ["Laravel", "PHP"],
    images: [],
    links: [],
  },
];

export const getProject = (slug: string) =>
  projects.find((project) => project.slug === slug);

export const featuredProjects = projects.filter((project) => project.featured);
export const otherProjects = projects.filter((project) => !project.featured);

/** Libellés des catégories (filtres de la page Projets). */
export const categoryLabels: Record<Project["categories"][number], string> = {
  web: "Développement web",
  mobile: "Développement mobile",
  metier: "Applications métier",
  systemes: "Systèmes et infrastructures",
  academique: "Projets académiques",
};

export const statusLabels: Record<Project["status"], string> = {
  termine: "Réalisé",
  "en-cours": "En cours de développement",
  conception: "En conception / développement",
};
