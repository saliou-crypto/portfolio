import type { MetadataRoute } from "next";
import { navigation } from "@/data/navigation";
import { projects } from "@/data/projects";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = navigation.map((item) => ({
    url: `${siteUrl}${item.href === "/" ? "" : item.href}`,
    changeFrequency: "monthly" as const,
    priority: item.href === "/" ? 1 : item.href === "/projets" ? 0.9 : 0.7,
  }));
  const projectPages = projects.map((p) => ({
    url: `${siteUrl}/projets/${p.slug}`,
    changeFrequency: "monthly" as const,
    priority: p.featured ? 0.8 : 0.6,
  }));
  return [...pages, ...projectPages];
}
