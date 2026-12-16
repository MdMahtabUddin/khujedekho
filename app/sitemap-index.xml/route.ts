import {
  buildSitemapIndexXml,
  getSitemapChunks,
  SITEMAP_XML_HEADERS,
} from "@/lib/sitemapEntries";

export const revalidate = 21600;

export function GET() {
  return new Response(buildSitemapIndexXml(getSitemapChunks()), {
    headers: SITEMAP_XML_HEADERS,
  });
}
