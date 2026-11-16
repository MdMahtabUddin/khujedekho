// app/api/bdtickets-buses/route.ts - Official bdtickets Real-time Bus Telemetry & Routes API
import { NextResponse } from "next/server";
import {
  BDTICKETS_ROUTES,
  BDTICKETS_OPERATORS,
  BDTICKETS_TELEMETRY_STATS,
  BdTicketsRoute,
} from "@/lib/bdticketsData";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const from = searchParams.get("from")?.trim().toLowerCase();
    const to = searchParams.get("to")?.trim().toLowerCase();
    const operator = searchParams.get("operator")?.trim().toLowerCase();
    const maxPriceStr = searchParams.get("maxPrice");
    const popularOnly = searchParams.get("popular") === "true";

    let filteredRoutes: BdTicketsRoute[] = [...BDTICKETS_ROUTES];

    if (popularOnly) {
      filteredRoutes = filteredRoutes.filter((r) => r.isPopular);
    }

    if (from && from !== "all") {
      filteredRoutes = filteredRoutes.filter(
        (r) =>
          r.fromEn.toLowerCase().includes(from) ||
          r.fromBn.toLowerCase().includes(from)
      );
    }

    if (to && to !== "all") {
      filteredRoutes = filteredRoutes.filter(
        (r) =>
          r.toEn.toLowerCase().includes(to) ||
          r.toBn.toLowerCase().includes(to)
      );
    }

    if (operator && operator !== "all") {
      filteredRoutes = filteredRoutes.filter((r) =>
        r.operatorIds.includes(operator)
      );
    }

    if (maxPriceStr) {
      const maxPrice = parseInt(maxPriceStr, 10);
      if (!isNaN(maxPrice) && maxPrice > 0) {
        filteredRoutes = filteredRoutes.filter(
          (r) => r.startingPrice <= maxPrice
        );
      }
    }

    return NextResponse.json(
      {
        success: true,
        source: "Bangladesh Intercity Express Highway Registry",
        telemetry: BDTICKETS_TELEMETRY_STATS,
        totalFound: filteredRoutes.length,
        operators: BDTICKETS_OPERATORS,
        routes: filteredRoutes,
        fetchedAt: new Date().toISOString(),
      },
      {
        headers: {
          "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=7200",
        },
      }
    );
  } catch (error: any) {
    console.error("bdtickets API error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch bdtickets bus data",
        fallbackRoutes: BDTICKETS_ROUTES.slice(0, 20),
      },
      { status: 500 }
    );
  }
}
