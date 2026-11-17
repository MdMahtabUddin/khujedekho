// app/api/shohoz-buses/route.ts
import { NextResponse } from "next/server";
import {
  SHOHOZ_ROUTES,
  SHOHOZ_OPERATORS,
  SHOHOZ_STATS,
  searchShohozRoutes,
  getShohozSchedulesByOperator,
} from "@/lib/shohozData";

export const dynamic = "force-dynamic";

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
        source: "shohoz.com/bus-tickets",
        operator,
        totalFound: schedules.length,
        schedules,
      });
    }

    if (from || to) {
      const filteredRoutes = searchShohozRoutes(from || undefined, to || undefined);
      return NextResponse.json({
        success: true,
        source: "shohoz.com/bus-tickets",
        from: from || null,
        to: to || null,
        totalRoutes: filteredRoutes.length,
        routes: filteredRoutes,
      });
    }

    // Default: return stats, operators, and route overview
    return NextResponse.json({
      success: true,
      source: "shohoz.com/bus-tickets",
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
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to retrieve Shohoz bus telemetry" },
      { status: 500 }
    );
  }
}
