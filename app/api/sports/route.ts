import { NextResponse } from "next/server";
import { fetchRealTimeSportsData } from "@/lib/sportsData";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get("type"); // "cricket" | "football" | "bpl" | undefined
    const refresh = searchParams.get("refresh") === "true" || searchParams.get("force") === "true";

    const data = await fetchRealTimeSportsData(refresh);

    if (type === "cricket") {
      return NextResponse.json({
        success: true,
        live: data.liveCricket,
        upcoming: data.upcomingCricket,
        recent: data.recentCricket,
      });
    }

    if (type === "football") {
      return NextResponse.json({
        success: true,
        live: data.liveFootball,
        upcoming: data.upcomingFootball,
        recent: data.recentFootball,
      });
    }

    if (type === "bpl") {
      return NextResponse.json({
        success: true,
        pointsTable: data.bplPointsTable,
        matches: data.liveCricket.filter((m) => m.matchType === "BPL"),
      });
    }

    return NextResponse.json({
      success: true,
      lastUpdated: data.lastUpdated,
      data,
    });
  } catch (error) {
    console.error("Error in /api/sports:", error);
    return NextResponse.json(
      { success: false, message: "Failed to fetch sports data" },
      { status: 500 }
    );
  }
}
