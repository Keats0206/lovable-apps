import { MetadataRoute } from "next";
import { apps, getAllCategorySlugs } from "@/lib/data";

const BASE_URL = "https://lovable-apps.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const categorySlugs = getAllCategorySlugs();

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1.0,
    },
  ];

  // Category landing pages
  const categoryPages: MetadataRoute.Sitemap = categorySlugs.map((slug) => ({
    url: `${BASE_URL}/categories/${slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  // Individual app pages (future-proofing)
  const appPages: MetadataRoute.Sitemap = apps.map((app) => ({
    url: `${BASE_URL}/apps/${app.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticPages, ...categoryPages, ...appPages];
}