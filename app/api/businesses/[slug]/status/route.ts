// app/api/businesses/[slug]/status/route.ts
import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getBusinessStatus } from "@/lib/openingHours";

export async function GET(
  req: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const business = db.getBusinessBySlug(slug) || db.getBusinessById(slug);

    if (!business) {
      return NextResponse.json({ error: "Business not found" }, { status: 404 });
    }

    const openingHours = db.getOpeningHours(business.id);
    const specialHours = db.getSpecialHours(business.id);
    const liveStatus = getBusinessStatus(business, openingHours, specialHours);

    return NextResponse.json(liveStatus);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
