# Portfolio — Cheikh Saliou DIENG

Portfolio personnel : Next.js (App Router), TypeScript, Tailwind CSS, Lucide et Motion.

## Lancer le projet

Prérequis : Node.js (version LTS) et npm.

```bash
cd ~/Desktop/portfolio
npm install      # la première fois seulement
npm run dev      # puis ouvrir http://localhost:3000
```

Autres commandes :

| Commande | Rôle |
|---|---|
| `npm run build` | Construit la version de production (à lancer avant chaque mise en ligne) |
| `npm start` | Lance la version de production en local |
| `npm run lint` | Vérifie la qualité du code |

## Où modifier le contenu

Tout le texte du site se trouve dans `src/data/` — pas besoin de toucher aux composants.

| Fichier | Contenu |
|---|---|
| `src/data/profile.ts` | Nom, titre, présentation, disponibilité, contacts, liens LinkedIn/GitHub, colonnes « De l'analyse au déploiement » |
| `src/data/projects.ts` | Projets (statut de chaque fonctionnalité **obligatoire** : `realise`, `en-cours` ou `prevu`) |
| `src/data/skills.ts` | Compétences par catégorie, niveaux à confirmer |
| `src/data/education.ts` | Parcours académique |
| `src/data/certifications.ts` | Certifications (affichées seulement si `verified: true`) |
| `src/data/navigation.ts` | Liens du menu |

Les points à compléter sont marqués `TODO` ou `À CONFIRMER` / `À PRÉCISER` dans ces fichiers.

## Organisation du code

```
public/
  documents/        CV téléchargeable
  images/           photos, captures de projets, certificats
src/
  app/              pages (une route = un dossier) et mise en page globale
  components/
    common/         éléments réutilisables : boutons, badges, décors…
    home/           sections de la page d'accueil
    layout/         en-tête, pied de page, bouton de thème
  data/             contenu du site
  types/            modèles TypeScript du contenu
  lib/              fonctions utilitaires
```

## Avancement

- [x] Initialisation, thème (clair/sombre mémorisé), police Manrope auto-hébergée
- [x] Données centralisées
- [x] Page d'accueil (fidèle à la maquette V2)
- [x] Pages Projets et fiches détaillées (captures RapidHelp)
- [x] Compétences, Parcours, Certifications, À propos (photo)
- [x] Contact (formulaire Formspree — identifiant à renseigner)
- [x] SEO : sitemap, robots.txt, image de partage, icônes, données structurées
- [ ] Mise en ligne : GitHub + Vercel

## Variables d'environnement

Copier `.env.example` en `.env.local` (en local) et les déclarer aussi dans Vercel :

| Variable | Rôle |
|---|---|
| `NEXT_PUBLIC_FORMSPREE_ID` | Identifiant du formulaire Formspree (formulaire de contact) |
| `NEXT_PUBLIC_SITE_URL` | Adresse publique du site, utilisée par le SEO |
