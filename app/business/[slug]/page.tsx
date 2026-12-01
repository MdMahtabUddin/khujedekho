// app/business/[slug]/page.tsx - Server-rendered business detail page (full HTML for Google, interactive after hydration)
import { notFound } from "next/navigation";
import { buildBusinessDetailPayload } from "@/lib/businessDetail";
import { BusinessDetailClient } from "@/components/BusinessDetailClient";

// Re-render at most every 10 minutes so live open/closed status stays fresh without hammering the server
export const revalidate = 600;

export default async function BusinessDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const payload = buildBusinessDetailPayload(decodeURIComponent(slug));

  if (!payload) {
    notFound();
  }

  // Ensure a plain, serializable object crosses the server → client boundary
  const initialData = JSON.parse(JSON.stringify(payload));

  return <BusinessDetailClient slug={slug} initialData={initialData} />;
}
