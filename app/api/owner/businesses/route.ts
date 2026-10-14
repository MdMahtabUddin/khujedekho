// app/api/owner/businesses/route.ts
import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { getBusinessStatus } from "@/lib/openingHours";

export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const all = db.getBusinesses();
    // Either claimed/assigned to user or if user is owner
    let owned = all.filter((b) => b.ownerId === user.id);

    // If owner user has no business explicitly assigned yet, allow demo Aarong for demo owner
    if (owned.length === 0 && user.email === "owner@aarong.com") {
      const aarong = db.getBusinessBySlug("aarong-dhanmondi");
      if (aarong) {
        db.updateBusiness(aarong.id, { ownerId: user.id, ownerVerified: true });
        owned = [db.getBusinessById(aarong.id)!];
      }
    }

    const categories = db.getCategories();
    const areas = db.getAreas();

    const result = owned.map((b) => {
      const oh = db.getOpeningHours(b.id);
      const sh = db.getSpecialHours(b.id);
      const liveStatus = getBusinessStatus(b, oh, sh);
      return {
        ...b,
        category: categories.find((c) => c.id === b.categoryId),
        area: areas.find((a) => a.id === b.areaId),
        openingHours: oh,
        specialHours: sh,
        liveStatus,
      };
    });

    return NextResponse.json({ businesses: result });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
