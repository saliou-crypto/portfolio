/**
 * Adresse publique du site, utilisée pour le SEO (sitemap, robots, aperçus de partage).
 * À définir dans Vercel (ou .env.local) : NEXT_PUBLIC_SITE_URL=https://mon-domaine.com
 */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://cheikh-saliou-dieng.vercel.app").replace(/\/$/, "");
