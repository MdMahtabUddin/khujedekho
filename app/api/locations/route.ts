// app/api/locations/route.ts
import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const divisionId = searchParams.get("divisionId") || undefined;
  const districtId = searchParams.get("districtId") || undefined;

  const divisions = db.getDivisions();
  const districts = db.getDistricts(divisionId);
  const areas = db.getAreas(districtId);

  return NextResponse.json(
    { divisions, districts, areas },
    { headers: { "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800" } }
  );
}
