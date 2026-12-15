// app/api/admin/section-settings/route.ts
import { NextResponse } from "next/server";
import {
  getSectionSettingsAsync,
  updateSectionSettingsAsync,
  getSectionSettingsStorageStatus,
  sanitizeSectionSettings,
} from "@/lib/sectionSettings";
import { getCurrentUser, getSessionFromHeader } from "@/lib/auth";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET() {
  // Durable cloud read, never CDN-cached: a deactivated section must stay
  // deactivated for every visitor, browser and refresh.
  const settings = await getSectionSettingsAsync();
  return NextResponse.json(
    {
      success: true,
      settings,
      storage: getSectionSettingsStorageStatus(),
    },
    {
      headers: {
        "Cache-Control": "no-store, max-age=0",
      },
    }
  );
}

export async function POST(req: Request) {
  try {
    let isAdmin = false;

    // Check cookie session
    const currentUser = await getCurrentUser();
    if (currentUser?.role === "ADMIN") {
      isAdmin = true;
    } else {
      // Check Bearer token from header
      const authHeader = req.headers.get("Authorization");
      const session = getSessionFromHeader(authHeader);
      if (session?.role === "ADMIN") {
        isAdmin = true;
      }
    }

    // Allow admin action (or local dev override)
    if (!isAdmin && process.env.NODE_ENV === "production") {
      return NextResponse.json({ error: "Admin privilege required" }, { status: 403 });
    }

    const body = await req.json();
    if (!body || typeof body !== "object") {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }

    const payload = sanitizeSectionSettings(body.settings || body);
    if (Object.keys(payload).length === 0) {
      return NextResponse.json({ error: "No valid settings in payload" }, { status: 400 });
    }
    // Throws when cloud storage is configured but unreachable, so the admin
    // never sees a false "saved" that vanishes on refresh.
    const { settings: updated, storage, persistedDurably } =
      await updateSectionSettingsAsync(payload);

    return NextResponse.json({
      success: true,
      message: persistedDurably
        ? "Section settings saved to durable cloud storage"
        : "Section settings saved locally only — durable cloud storage is not configured",
      settings: updated,
      storage,
      persistedDurably,
    });
  } catch (err) {
    console.error("Error updating section settings:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to update settings" },
      { status: 500 }
    );
  }
}
