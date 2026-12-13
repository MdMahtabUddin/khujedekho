// app/api/shohoz-buses/route.ts - Collected (static) Shohoz route list.
// This is NOT a live feed: data was collected on 2026-11-17 (see
// SHOHOZ_STATS.lastUpdated from lib/shohozScrapedData.json).
import { NextResponse } from "next/server";

const CDN_HEADERS = {
  "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800",
};
import {
  SHOHOZ_ROUTES,
  SHOHOZ_OPERATORS,
  SHOHOZ_STATS,
  searchShohozRoutes,
  getShohozSchedulesByOperator,
} from "@/lib/shohozData";


export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const from = searchParams.get("from");
    const to = searchParams.get("to");
    const operator = searchParams.get("operator");

    if (operator) {
      const schedules = getShohozSchedulesByOperator(operator);
      return NextResponse.json({
        success: true,
        source: "সংগৃহীত তালিকা (সর্বশেষ যাচাই: ১৭ নভেম্বর ২০২৬)",
        isLive: false,
        dataAsOf: SHOHOZ_STATS.lastUpdated,
        operator,
        totalFound: schedules.length,
        schedules,
      }, { headers: CDN_HEADERS });
    }

    if (from || to) {
      const filteredRoutes = searchShohozRoutes(from || undefined, to || undefined);
      return NextResponse.json({
        success: true,
        source: "সংগৃহীত তালিকা (সর্বশেষ যাচাই: ১৭ নভেম্বর ২০২৬)",
        isLive: false,
        dataAsOf: SHOHOZ_STATS.lastUpdated,
        from: from || null,
        to: to || null,
        totalRoutes: filteredRoutes.length,
        routes: filteredRoutes,
      }, { headers: CDN_HEADERS });
    }

    // Default: return stats, operators, and route overview
    return NextResponse.json({
      success: true,
      source: "সংগৃহীত তালিকা (সর্বশেষ যাচাই: ১৭ নভেম্বর ২০২৬)",
        isLive: false,
        dataAsOf: SHOHOZ_STATS.lastUpdated,
      stats: SHOHOZ_STATS,
      operatorsCount: SHOHOZ_OPERATORS.length,
      operators: SHOHOZ_OPERATORS,
      routesCount: SHOHOZ_ROUTES.length,
      routes: SHOHOZ_ROUTES.map(r => ({
        id: r.id,
        routeTitle: r.routeTitle,
        fromBn: r.fromBn,
        toBn: r.toBn,
        totalTrips: r.totalTrips,
        minFare: r.minFare,
        maxFare: r.maxFare,
        operatorsCount: r.operators.length,
        operators: r.operators,
      })),
    }, { headers: CDN_HEADERS });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to retrieve collected Shohoz bus list" },
      { status: 500 }
    );
  }
}
