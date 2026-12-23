import type { MetadataRoute } from "next";
import { PROJECTS } from "@/data/projects";
import { STUDIO_TEAM } from "@/data/studio";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://spacezin.in";

  const staticRoutes = [
    "",
    "/about",
    "/projects",
    "/services",
    "/approach",
    "/contact",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const projectRoutes = PROJECTS.map((project) => ({
    url: `${baseUrl}/projects/${project.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const teamRoutes = STUDIO_TEAM.map((member) => ({
    url: `${baseUrl}/team/${member.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...projectRoutes, ...teamRoutes];
}
