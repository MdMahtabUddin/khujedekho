// lib/sitemapEntries.ts - shared sitemap entry generation (single file + index chunks)
import { MetadataRoute } from "next";
import { db } from "@/lib/db";

export function getSitemapEntries(): MetadataRoute.Sitemap {
  // Always enforce official production domain for Search Engine indexation
  const baseUrl = "https://khujedekho.xyz";
  const now = new Date();
  // Fixed content-update dates for static pages so <lastmod> stays truthful:
  // live-data pages keep "now", rarely-changing pages must not claim a fresh
  // modification on every sitemap regeneration. Dates below are the last
  // real content change for each section (from the repo history), not the
  // sitemap generation time. Business pages already use per-record
  // updatedAt values further down.
  const contentUpdated = new Date("2026-12-11T00:00:00+06:00");
  const bloodUpdated = new Date("2026-12-09T00:00:00+06:00");
  const touristUpdated = new Date("2026-12-12T00:00:00+06:00");
  const postCodesUpdated = new Date("2026-12-13T00:00:00+06:00");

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
      url: `${baseUrl}/transit-buses`,
      lastModified: now,
      changeFrequency: "hourly",
      priority: 0.98,
    },
    {
      url: `${baseUrl}/transit-trains`,
      lastModified: now,
      changeFrequency: "hourly",
      priority: 0.98,
    },
    {
      url: `${baseUrl}/transit-launches`,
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
      url: `${baseUrl}/transit-metro`,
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
      url: `${baseUrl}/transit-flights`,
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
      lastModified: bloodUpdated,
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
      lastModified: contentUpdated,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/holidays`,
      lastModified: contentUpdated,
      changeFrequency: "monthly",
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
      lastModified: touristUpdated,
      changeFrequency: "weekly",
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
      lastModified: contentUpdated,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    // Jobs/education/share-market change daily; the Kagojpotro guide
    // modules are static content, so they carry their real update date.
    ...["jobs", "education", "share_market"].map((tab) => ({
      url: `${baseUrl}/gov-services-${tab}`,
      lastModified: now,
      changeFrequency: "daily" as const,
      priority: 0.95,
    })),
    ...[
      "prizebond",
      "smart_tools",
      "tax_bills",
      "nid",
      "passport",
      "land_mutation",
      "bdris",
      "public_demanded",
      "dncrp",
      "bmet",
    ].map((tab) => ({
      url: `${baseUrl}/gov-services-${tab}`,
      lastModified: contentUpdated,
      changeFrequency: "weekly" as const,
      priority: 0.95,
    })),
    {
      url: `${baseUrl}/bppa-tenders`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/tolls`,
      lastModified: contentUpdated,
      changeFrequency: "monthly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/gold`,
      lastModified: now,
      changeFrequency: "hourly",
      priority: 0.98,
    },
    // English international pages (hreflang pairs of gold/prayer/tourist/forex)
    {
      url: `${baseUrl}/en`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/en/bangladesh-visa-guide`,
      lastModified: contentUpdated,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/en/gold-price`,
      lastModified: now,
      changeFrequency: "hourly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/en/prayer-times`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/en/travel-guide`,
      lastModified: touristUpdated,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/en/currency-converter`,
      lastModified: now,
      changeFrequency: "hourly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/fuel-cng`,
      lastModified: contentUpdated,
      changeFrequency: "weekly",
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
      lastModified: postCodesUpdated,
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

export const SITEMAP_CHUNK_SIZE = 500;
export const SITEMAP_BASE_URL = "https://khujedekho.xyz";

export function getSitemapChunks(): MetadataRoute.Sitemap[] {
  const entries = getSitemapEntries();
  const chunks: MetadataRoute.Sitemap[] = [];
  for (let i = 0; i < entries.length; i += SITEMAP_CHUNK_SIZE) {
    chunks.push(entries.slice(i, i + SITEMAP_CHUNK_SIZE));
  }
  return chunks;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function lastModIso(value: string | Date | undefined): string | null {
  if (!value) return null;
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
}

export function buildSitemapChunkXml(entries: MetadataRoute.Sitemap): string {
  const urls = entries
    .map((entry) => {
      const lastmod = lastModIso(entry.lastModified);
      return [
        "  <url>",
        `    <loc>${escapeXml(entry.url)}</loc>`,
        ...(lastmod ? [`    <lastmod>${lastmod}</lastmod>`] : []),
        ...(entry.changeFrequency
          ? [`    <changefreq>${entry.changeFrequency}</changefreq>`]
          : []),
        ...(entry.priority !== undefined
          ? [`    <priority>${entry.priority}</priority>`]
          : []),
        "  </url>",
      ].join("\n");
    })
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

export function buildSitemapIndexXml(chunks: MetadataRoute.Sitemap[]): string {
  const items = chunks
    .map((chunk, index) => {
      const times = chunk
        .map((entry) => lastModIso(entry.lastModified))
        .filter((value): value is string => Boolean(value))
        .sort();
      const lastmod = times[times.length - 1];
      return [
        "  <sitemap>",
        `    <loc>${SITEMAP_BASE_URL}/sitemaps/${index}.xml</loc>`,
        ...(lastmod ? [`    <lastmod>${lastmod}</lastmod>`] : []),
        "  </sitemap>",
      ].join("\n");
    })
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items}\n</sitemapindex>\n`;
}

export const SITEMAP_XML_HEADERS = {
  "Content-Type": "application/xml; charset=utf-8",
  "Cache-Control":
    "public, max-age=3600, s-maxage=21600, stale-while-revalidate=86400",
} as const;
