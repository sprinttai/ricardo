import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://ricardobuilds.com";

  const routes = [
    { url: "/", priority: 1.0, changeFrequency: "monthly" as const },
    { url: "/about", priority: 0.9, changeFrequency: "monthly" as const },
    { url: "/resources", priority: 0.9, changeFrequency: "weekly" as const },
    {
      url: "/work/govtech-delivery",
      priority: 0.9,
      changeFrequency: "monthly" as const,
    },
    {
      url: "/work/govtech-ai",
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    {
      url: "/work/cloudbees",
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    {
      url: "/work/netwitness",
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    { url: "/work/civix", priority: 0.8, changeFrequency: "monthly" as const },
    {
      url: "/resources/product-builder",
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    {
      url: "/resources/prompt-guide",
      priority: 0.7,
      changeFrequency: "monthly" as const,
    },
    {
      url: "/resources/data-governance",
      priority: 0.7,
      changeFrequency: "monthly" as const,
    },
    {
      url: "/resources/claude-code-getting-started",
      priority: 0.7,
      changeFrequency: "monthly" as const,
    },
    {
      url: "/resources/claude-code-guide",
      priority: 0.7,
      changeFrequency: "monthly" as const,
    },
    {
      url: "/resources/claude-plugins",
      priority: 0.7,
      changeFrequency: "monthly" as const,
    },
    {
      url: "/resources/claude-skills",
      priority: 0.7,
      changeFrequency: "monthly" as const,
    },
  ];

  return routes.map((route) => ({
    url: `${base}${route.url}`,
    lastModified: new Date(),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
