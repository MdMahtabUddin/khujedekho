// app/api/favorites/route.ts
import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { getBusinessStatus } from "@/lib/openingHours";

export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ favorites: [] });
    }

    const businesses = db.getFavorites(user.id);
    const categories = db.getCategories();
    const areas = db.getAreas();

    const withStatus = businesses.map((b) => {
      const oh = db.getOpeningHours(b.id);
      const sh = db.getSpecialHours(b.id);
      const liveStatus = getBusinessStatus(b, oh, sh);
      const category = categories.find((c) => c.id === b.categoryId);
      const area = areas.find((a) => a.id === b.areaId);

      return {
        ...b,
        category,
        area,
        liveStatus,
      };
    });

    return NextResponse.json({ favorites: withStatus });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Please log in to save favorites" }, { status: 401 });
    }

    const { businessId } = await req.json();
    if (!businessId) {
      return NextResponse.json({ error: "businessId is required" }, { status: 400 });
    }

    const isAdded = db.toggleFavorite(user.id, businessId);

    return NextResponse.json({
      success: true,
      favorited: isAdded,
      message: isAdded ? "Saved to your favorites" : "Removed from your favorites",
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
