import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/site-config";
import { getPublishedProjects } from "@/lib/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.siteUrl;
  const staticRoutes = [
    "",
    "/projects",
    "/services",
    "/services/architecture",
    "/services/interior-design",
    "/services/3d-visualization",
    "/services/site-supervision",
    "/services/construction",
    "/studio",
    "/contact",
    "/get-a-quote",
    "/privacy",
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: route === "" || route === "/projects" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route === "/projects" ? 0.9 : 0.7,
  }));

  const projectEntries: MetadataRoute.Sitemap = getPublishedProjects().map(
    (project) => ({
      url: `${baseUrl}/projects/${project.slug}`,
      changeFrequency: "monthly",
      priority: project.featured ? 0.9 : 0.8,
    })
  );

  return [...staticEntries, ...projectEntries];
}
