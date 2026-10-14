// app/sitemap.ts
import { MetadataRoute } from "next";
import { db } from "@/lib/db";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://kholaache.com";
  const businesses = db.getBusinesses();

  const businessUrls: MetadataRoute.Sitemap = businesses.map((b) => ({
    url: `${baseUrl}/business/${b.slug}`,
    lastModified: new Date(b.updatedAt || Date.now()),
    changeFrequency: "daily",
    priority: 0.8,
  }));

  const staticUrls: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "hourly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/search`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/add-business`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];

  return [...staticUrls, ...businessUrls];
}
