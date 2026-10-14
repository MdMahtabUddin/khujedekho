// app/api/owner/hours/route.ts
import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { OpeningHourSlot, SpecialHour } from "@/lib/types";

export async function PUT(req: Request) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { businessId, openingHours, specialHour, deleteSpecialHourId } = body;

    const business = db.getBusinessById(businessId);
    if (!business) {
      return NextResponse.json({ error: "Business not found" }, { status: 404 });
    }

    // Permission check: admin or verified owner of this business
    if (user.role !== "ADMIN" && business.ownerId !== user.id) {
      return NextResponse.json({ error: "You are not authorized to edit hours for this business" }, { status: 403 });
    }

    if (Array.isArray(openingHours)) {
      const slots: OpeningHourSlot[] = openingHours.map((h: any, idx: number) => ({
        id: h.id || `oh-${business.id}-${h.dayOfWeek}-${idx}`,
        businessId: business.id,
        dayOfWeek: Number(h.dayOfWeek),
        isClosed: Boolean(h.isClosed),
        openTime: h.openTime || undefined,
        closeTime: h.closeTime || undefined,
        slotNumber: Number(h.slotNumber || 1),
        note: h.note || undefined,
      }));
      db.saveOpeningHours(business.id, slots);
    }

    if (specialHour) {
      const newSpecial: SpecialHour = {
        id: `sh-${Date.now()}`,
        businessId: business.id,
        startDate: specialHour.startDate,
        endDate: specialHour.endDate,
        title: specialHour.title,
        banglaTitle: specialHour.banglaTitle || specialHour.title,
        isClosed: Boolean(specialHour.isClosed),
        openTime: specialHour.openTime || undefined,
        closeTime: specialHour.closeTime || undefined,
        reasonType: specialHour.reasonType || "CUSTOM",
        note: specialHour.note || undefined,
      };
      db.addSpecialHour(newSpecial);
    }

    if (deleteSpecialHourId) {
      db.deleteSpecialHour(deleteSpecialHourId);
    }

    return NextResponse.json({
      success: true,
      message: "Opening hours updated successfully",
      openingHours: db.getOpeningHours(business.id),
      specialHours: db.getSpecialHours(business.id),
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Failed to update hours" }, { status: 500 });
  }
}
