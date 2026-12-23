import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { getProjects, siteUrl } from "@/lib/content";

export const dynamic = "force-static";

const routes = ["", "/projects", "/about", "/hobbies", "/contact"] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const projectRoutes = getProjects().map((project) => `/projects/${project.slug}`);

  return routing.locales.flatMap((locale) => [
    ...routes.map((route) => ({
      url: `${siteUrl}/${locale}${route}/`,
      lastModified: new Date(),
      changeFrequency: route === "" ? ("weekly" as const) : ("monthly" as const),
      priority: route === "" ? 1 : 0.8,
    })),
    ...projectRoutes.map((route) => ({
      url: `${siteUrl}/${locale}${route}/`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ]);
}
