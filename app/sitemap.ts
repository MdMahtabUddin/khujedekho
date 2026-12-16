// app/sitemap.ts - single-file sitemap (kept working; index at /sitemap-index.xml)
import { MetadataRoute } from "next";
import { getSitemapEntries } from "@/lib/sitemapEntries";

export const revalidate = 21600;

export default function sitemap(): MetadataRoute.Sitemap {
  return getSitemapEntries();
}
