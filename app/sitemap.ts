// app/sitemap.ts - Complete Production SEO Sitemap for KhujeDekho
import { MetadataRoute } from "next";
import { db } from "@/lib/db";

export const revalidate = 3600;

export default function sitemap(): MetadataRoute.Sitemap {
  // Always enforce official production domain for Search Engine indexation
  const baseUrl = "https://khujedekho.xyz";
  const now = new Date();
  // Fixed content-update date for static pages so <lastmod> stays truthful:
  // live-data pages keep "now", rarely-changing pages must not claim a fresh
  // modification on every sitemap regeneration.
  const contentUpdated = new Date("2026-12-09T00:00:00+06:00");

  // Core high-traffic transit and live utility pages
  const coreHubUrls: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: "hourly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/aj-saradin`,
      lastModified: now,
      changeFrequency: "hourly",
      priority: 0.96,
    },
    {
      url: `${baseUrl}/buses`,
      lastModified: now,
      changeFrequency: "hourly",
      priority: 0.98,
    },
    {
      url: `${baseUrl}/trains`,
      lastModified: now,
      changeFrequency: "hourly",
      priority: 0.98,
    },
    {
      url: `${baseUrl}/launches`,
      lastModified: now,
      changeFrequency: "hourly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/electricity`,
      lastModified: now,
      changeFrequency: "hourly",
      priority: 0.98,
    },
    {
      url: `${baseUrl}/gas-water`,
      lastModified: now,
      changeFrequency: "hourly",
      priority: 0.98,
    },
    {
      url: `${baseUrl}/tcb-trucks`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/metro`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.92,
    },
    {
      url: `${baseUrl}/transit`,
      lastModified: now,
      changeFrequency: "hourly",
      priority: 0.96,
    },
    {
      url: `${baseUrl}/flights`,
      lastModified: now,
      changeFrequency: "hourly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/health_info`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.96,
    },
    {
      url: `${baseUrl}/emergency-helpline`,
      lastModified: contentUpdated,
      changeFrequency: "weekly",
      priority: 0.97,
    },
    {
      url: `${baseUrl}/blood`,
      lastModified: contentUpdated,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/bajaar`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.92,
    },
    {
      url: `${baseUrl}/weather-aqi`,
      lastModified: now,
      changeFrequency: "hourly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/market-holidays`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/holidays`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.96,
    },
    {
      url: `${baseUrl}/prayer-times`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.98,
    },
    {
      url: `${baseUrl}/app`,
      lastModified: contentUpdated,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/house-rent`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/tourist-places`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/forex`,
      lastModified: now,
      changeFrequency: "hourly",
      priority: 0.98,
    },
    {
      url: `${baseUrl}/gov_services`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.95,
    },
    ...[
      "jobs",
      "education",
      "prizebond",
      "smart_tools",
      "share_market",
      "tax_bills",
      "nid",
      "passport",
      "land_mutation",
      "bdris",
      "public_demanded",
      "dncrp",
      "bmet",
      "citizen_fees",
    ].map((tab) => ({
      url: `${baseUrl}/gov-services-${tab}`,
      lastModified: now,
      changeFrequency: "daily" as const,
      priority: 0.95,
    })),
    {
      url: `${baseUrl}/bppa-tenders`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/search`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/tolls`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/gold`,
      lastModified: now,
      changeFrequency: "hourly",
      priority: 0.98,
    },
    {
      url: `${baseUrl}/fuel-cng`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/gov-services-brta`,
      lastModified: contentUpdated,
      changeFrequency: "weekly",
      priority: 0.94,
    },
    {
      url: `${baseUrl}/gov-services-police-services`,
      lastModified: contentUpdated,
      changeFrequency: "weekly",
      priority: 0.93,
    },
    {
      url: `${baseUrl}/post-codes`,
      lastModified: contentUpdated,
      changeFrequency: "monthly",
      priority: 0.92,
    },
    {
      url: `${baseUrl}/add-business`,
      lastModified: contentUpdated,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: contentUpdated,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: contentUpdated,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified: contentUpdated,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: contentUpdated,
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];

  // Dynamic directory businesses (Hospitals, Pharmacies, Malls, Clinics, etc.)
  let businessUrls: MetadataRoute.Sitemap = [];
  const directoryBaselineDate = new Date("2026-11-28T00:00:00.000Z");
  try {
    const businesses = db.getBusinesses();
    businessUrls = businesses
      .filter((b) => Boolean(b && b.slug))
      .map((b) => {
        const cleanSlug = encodeURIComponent(
          String(b.slug).trim().toLowerCase().replace(/\s+/g, "-")
        );
        const parsedDate = b.updatedAt ? new Date(b.updatedAt) : directoryBaselineDate;
        const safeLastMod = Number.isNaN(parsedDate.getTime())
          ? directoryBaselineDate
          : parsedDate;
        return {
          url: `${baseUrl}/business/${cleanSlug}`,
          lastModified: safeLastMod,
          changeFrequency: "weekly",
          priority: b.verified ? 0.85 : 0.75,
        };
      });
  } catch (err) {
    console.error("Error generating business URLs for sitemap:", err);
  }

  // Deduplicate strictly by lowercase URL so sitemap.xml never contains duplicate <loc> entries
  const seenUrls = new Set<string>();
  const allEntries: MetadataRoute.Sitemap = [];
  for (const item of [...coreHubUrls, ...businessUrls]) {
    const norm = item.url.trim().toLowerCase().replace(/\/+$/, "");
    if (!seenUrls.has(norm)) {
      seenUrls.add(norm);
      allEntries.push(item);
    }
  }

  return allEntries;
}
