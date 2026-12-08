import type { MetadataRoute } from "next";

const BASE_URL = "https://rkdevstudios.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: "", priority: 1 },
    { path: "/about", priority: 0.8 },
    { path: "/privacy", priority: 0.8 },
    { path: "/support", priority: 0.8 },
    { path: "/terms", priority: 0.8 },
    { path: "/products/medisave", priority: 0.8 },
    { path: "/products/orbit-music", priority: 0.8 },
    { path: "/products/subscan", priority: 0.8 },
  ];

  return routes.map(({ path, priority }) => ({
    url: `${BASE_URL}${path}`,
    lastModified: new Date("2026-12-09"),
    changeFrequency: "monthly" as const,
    priority,
  }));
}
