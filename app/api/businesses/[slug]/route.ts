// app/api/businesses/[slug]/route.ts
import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { buildBusinessDetailPayload } from "@/lib/businessDetail";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET(
  req: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const payload = buildBusinessDetailPayload(slug);

    if (!payload) {
      return NextResponse.json({ error: "Business not found" }, { status: 404 });
    }

    // Record view analytics (only for real client-side visits, not server renders/crawlers)
    db.recordAnalytics(payload.business.id, "views");

    return NextResponse.json(payload, {
      headers: {
        // Detail/status data may lag up to 2 minutes at the CDN; this
        // avoids one function run (and analytics write) per visitor.
        "Cache-Control": "public, s-maxage=120, stale-while-revalidate=300",
      },
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Failed to fetch business" }, { status: 500 });
  }
}
