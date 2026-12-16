import {
  buildSitemapChunkXml,
  getSitemapChunks,
  SITEMAP_XML_HEADERS,
} from "@/lib/sitemapEntries";

export const revalidate = 21600;

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const match = /^(\d+)\.xml$/.exec(id);
  const chunks = getSitemapChunks();
  const index = match ? Number(match[1]) : NaN;
  if (!Number.isInteger(index) || index < 0 || index >= chunks.length) {
    return new Response("Not found", { status: 404 });
  }
  return new Response(buildSitemapChunkXml(chunks[index]), {
    headers: SITEMAP_XML_HEADERS,
  });
}
