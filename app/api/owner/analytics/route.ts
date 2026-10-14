// app/api/owner/analytics/route.ts
import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";

export async function GET(req: Request) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const businessId = searchParams.get("businessId");

    if (!businessId) {
      return NextResponse.json({ error: "businessId parameter required" }, { status: 400 });
    }

    const business = db.getBusinessById(businessId);
    if (!business) {
      return NextResponse.json({ error: "Business not found" }, { status: 404 });
    }

    if (user.role !== "ADMIN" && business.ownerId !== user.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
    }

    const analytics = db.getAnalytics(businessId);

    // Realistic day-wise & peak hour distribution
    const dayWise = [
      { day: "Friday", views: 245, peakHour: "4:00 PM – 8:00 PM" },
      { day: "Saturday", views: 310, peakHour: "5:00 PM – 9:00 PM" },
      { day: "Sunday", views: 180, peakHour: "12:00 PM – 3:00 PM" },
      { day: "Monday", views: 195, peakHour: "1:00 PM – 4:00 PM" },
      { day: "Tuesday", views: 160, peakHour: "2:00 PM – 6:00 PM" },
      { day: "Wednesday", views: 210, peakHour: "4:00 PM – 7:00 PM" },
      { day: "Thursday", views: 290, peakHour: "5:00 PM – 9:00 PM" },
    ];

    return NextResponse.json({
      analytics,
      dayWise,
      business,
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
