// app/api/bd-apis/route.ts - Public Next.js API endpoint for Bangladesh Free Civic APIs
import { NextResponse } from "next/server";
import { getBangladeshLiveInfo } from "@/lib/bdFreeApis";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get("type") || "all";
    const city = searchParams.get("city") || "dhaka";

    const data = await getBangladeshLiveInfo();

    if (type === "prayer") {
      return NextResponse.json({ success: true, data: data.prayer });
    }

    if (type === "weather") {
      const cityWeather = data.weather.find((w) => w.cityId === city) || data.selectedCityWeather;
      return NextResponse.json({
        success: true,
        currentCity: cityWeather,
        allCities: data.weather,
      });
    }

    if (type === "forex" || type === "currency") {
      return NextResponse.json({ success: true, data: data.currencies });
    }

    if (type === "holidays") {
      return NextResponse.json({ success: true, data: data.holidays });
    }

    if (type === "helplines") {
      return NextResponse.json({ success: true, data: data.helplines });
    }

    if (type === "fuel") {
      return NextResponse.json({ success: true, data: data.fuelPrices });
    }

    // Default: return complete consolidated payload
    return NextResponse.json({
      success: true,
      lastUpdated: data.lastUpdated,
      data,
    });
  } catch (error) {
    console.error("Error in /api/bd-apis:", error);
    return NextResponse.json(
      { success: false, message: "Failed to fetch Bangladesh civic API data" },
      { status: 500 }
    );
  }
}
