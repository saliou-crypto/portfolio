import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { profile } from "@/data/profile";
import { siteUrl } from "@/lib/site";
import "./globals.css";

/** Manrope auto-hébergée (aucune requête vers Google Fonts). */
const manrope = localFont({
  variable: "--font-manrope",
  display: "swap",
  src: "./fonts/manrope-latin-wght-normal.woff2",
  weight: "200 800",
});

const description =
  "Portfolio de Cheikh Saliou DIENG, élève ingénieur en informatique au Sénégal : développement logiciel, systèmes d'information, réseaux, cloud et bases de données.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "./" },
  authors: [{ name: profile.fullName }],
  keywords: [
    "Cheikh Saliou DIENG",
    "portfolio",
    "élève ingénieur informatique",
    "développeur",
    "Sénégal",
    "Dakar",
    "développement web et mobile",
    "systèmes d'information",
    "DevOps",
  ],
  title: {
    default: `${profile.fullName} — ${profile.title}`,
    template: `%s — ${profile.fullName}`,
  },
  description,
  openGraph: {
    type: "website",
    locale: "fr_SN",
    siteName: profile.fullName,
    title: `${profile.fullName} — ${profile.title}`,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.fullName} — ${profile.title}`,
    description,
  },
};

/** Données structurées (schema.org) : décrivent la personne aux moteurs de recherche. */
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.fullName,
  jobTitle: profile.title,
  description,
  url: siteUrl,
  image: profile.photo ? `${siteUrl}${profile.photo.square}` : undefined,
  email: `mailto:${profile.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Rufisque", addressCountry: "SN" },
  knowsLanguage: ["fr", "en"],
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "Institut Supérieur d'Informatique (ISI)" },
    { "@type": "CollegeOrUniversity", name: "Université numérique Cheikh Hamidou Kane (UNCHK)" },
  ],
  sameAs: profile.socials.filter((s) => s.url).map((s) => s.url),
};

export const viewport: Viewport = {
  themeColor: "#142B4A",
};

/** Applique le thème mémorisé avant le premier affichage (évite le flash). */
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t==="dark"||t==="light")document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" data-theme="light" className={`${manrope.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
        />
      </head>
      <body className="flex min-h-dvh flex-col font-sans">
        <a
          href="#contenu"
          className="sr-only z-[60] rounded-lg bg-brand px-4 py-3 font-bold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Aller au contenu
        </a>
        <Header />
        <main id="contenu" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
