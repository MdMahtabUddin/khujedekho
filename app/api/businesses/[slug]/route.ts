// app/api/businesses/[slug]/route.ts
import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getBusinessStatus, getDhakaNow } from "@/lib/openingHours";

export const dynamic = "force-dynamic";
export const revalidate = 0;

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

    // Record view analytics
    db.recordAnalytics(business.id, "views");

    const categories = db.getCategories();
    const areas = db.getAreas();
    const districts = db.getDistricts();
    const divisions = db.getDivisions();

    const category = categories.find((c) => c.id === business.categoryId);
    const area = areas.find((a) => a.id === business.areaId);
    const district = districts.find((d) => d.id === business.districtId);
    const division = divisions.find((dv) => dv.id === business.divisionId);

    const openingHours = db.getOpeningHours(business.id);
    const specialHours = db.getSpecialHours(business.id);
    const verifications = db.getVerifications(business.id);

    const liveStatus = getBusinessStatus(business, openingHours, specialHours);

    // Calculate community confirmation metrics for today
    const dhaka = getDhakaNow();
    const todayStr = dhaka.dateString;
    const todayVerifications = verifications.filter((v) =>
      v.createdAt.startsWith(todayStr)
    );
    const openConfirmationsToday = todayVerifications.filter((v) => v.isOpen).length;
    const closedConfirmationsToday = todayVerifications.filter((v) => !v.isOpen).length;

    // Time elapsed since last verification
    let lastVerifiedText = "Not verified recently";
    let lastVerifiedMinutesAgo = null;
    if (business.lastVerifiedAt) {
      const diffMs = Date.now() - new Date(business.lastVerifiedAt).getTime();
      const mins = Math.max(1, Math.floor(diffMs / (1000 * 60)));
      lastVerifiedMinutesAgo = mins;
      if (mins < 60) {
        lastVerifiedText = `${mins} minutes ago`;
      } else if (mins < 1440) {
        lastVerifiedText = `${Math.floor(mins / 60)} hours ago`;
      } else {
        lastVerifiedText = `${Math.floor(mins / 1440)} days ago`;
      }
    }

    // Nearby businesses in the same area
    const nearby = db
      .getBusinesses()
      .filter((b) => b.id !== business.id && b.areaId === business.areaId)
      .slice(0, 4)
      .map((b) => {
        const bOh = db.getOpeningHours(b.id);
        const bSh = db.getSpecialHours(b.id);
        const bStatus = getBusinessStatus(b, bOh, bSh);
        const bCat = categories.find((c) => c.id === b.categoryId);
        return {
          ...b,
          category: bCat,
          liveStatus: bStatus,
        };
      });

    return NextResponse.json({
      business: {
        ...business,
        category,
        area,
        district,
        division,
      },
      liveStatus,
      openingHours,
      specialHours,
      verifications: verifications.slice(0, 10),
      stats: {
        openConfirmationsToday,
        closedConfirmationsToday,
        totalConfirmationsToday: todayVerifications.length,
        lastVerifiedText,
        lastVerifiedMinutesAgo,
      },
      nearby,
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Failed to fetch business" }, { status: 500 });
  }
}
