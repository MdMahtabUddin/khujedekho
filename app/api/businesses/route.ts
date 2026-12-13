// app/api/businesses/route.ts
import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getBusinessStatus } from "@/lib/openingHours";
import { getCurrentUser } from "@/lib/auth";
import { Business, OpeningHourSlot } from "@/lib/types";
import { calculateDistanceKm } from "@/lib/geo";
import { parseMultiScriptQuery, matchesMultiScript } from "@/lib/searchHelper";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const q = (searchParams.get("q") || "").trim().toLowerCase();
    const searchIntent = q ? parseMultiScriptQuery(q) : null;
    const category = searchParams.get("category") || "";
    const division = searchParams.get("division") || "";
    const district = searchParams.get("district") || "";
    const area = searchParams.get("area") || "";
    const openStatusFilter = searchParams.get("openStatus") || ""; // "open" | "closed"
    const verifiedOnly = searchParams.get("verified") === "true";
    const sort = searchParams.get("sort") || "relevance";
    const limitParam = searchParams.get("limit");
    const limit = limitParam === "all" ? 5000 : parseInt(limitParam || "2000", 10);
    const userLat = parseFloat(searchParams.get("lat") || "");
    const userLng = parseFloat(searchParams.get("lng") || "");

    const allBusinesses = db.getBusinesses();
    const categories = db.getCategories();
    const areas = db.getAreas();
    const districts = db.getDistricts();

    // Map helpers
    const matchingArea = area
      ? areas.find((a) => a.slug === area || a.id === area)
      : undefined;
    const catMap = new Map(categories.map((c) => [c.id, c]));
    const catSlugMap = new Map(categories.map((c) => [c.slug, c.id]));
    const areaMap = new Map(areas.map((a) => [a.id, a]));
    const distMap = new Map(districts.map((d) => [d.id, d]));

    // Filter
    let filtered = allBusinesses.filter((b) => {
      // Must be ACTIVE or (if status is not suspended)
      if (b.status === "SUSPENDED") return false;

      // Category filter
      if (category) {
        const catId = catSlugMap.get(category) || category;
        if (b.categoryId !== catId) return false;
      }

      // Division filter
      if (division && b.divisionId !== division) {
        return false;
      }

      // District filter
      if (district) {
        if (b.districtId !== district) return false;
      }

      // Area filter
      if (matchingArea && b.areaId !== matchingArea.id) return false;

      // Verified filter
      if (verifiedOnly && !b.verified && !b.ownerVerified) {
        return false;
      }

      // Multi-script Fuzzy Query (Bangla + English + Banglish)
      if (searchIntent && searchIntent.cleanQuery) {
        const cat = catMap.get(b.categoryId);
        const ar = areaMap.get(b.areaId);
        const dist = distMap.get(b.districtId);

        const textToSearch = [
          b.name,
          b.banglaName,
          b.address,
          b.banglaAddress || "",
          b.description || "",
          b.banglaDescription || "",
          cat?.name || "",
          cat?.banglaName || "",
          ar?.name || "",
          ar?.banglaName || "",
          dist?.name || "",
          dist?.banglaName || "",
        ].join(" ");

        if (!matchesMultiScript(textToSearch, searchIntent)) {
          return false;
        }
      }

      return true;
    });

    const effectiveOpenFilter = openStatusFilter || (searchIntent?.wantsOpen ? "open" : searchIntent?.wantsClosed ? "closed" : "");
    const total = filtered.length;
    // Default relevance order needs no global sort/open-status pass, so
    // compute opening status only for the page actually returned.
    const businessesToDecorate =
      sort === "relevance" && !effectiveOpenFilter
        ? filtered.slice(0, limit)
        : filtered;

    // Attach real-time open/closed status to each business
    const resultsWithStatus = businessesToDecorate.map((b) => {
      const oh = db.getOpeningHours(b.id);
      const sh = db.getSpecialHours(b.id);
      const statusInfo = getBusinessStatus(b, oh, sh);
      const cat = catMap.get(b.categoryId);
      const ar = areaMap.get(b.areaId);
      const dist = distMap.get(b.districtId);

      let distanceKm: number | null = null;
      if (!isNaN(userLat) && !isNaN(userLng) && b.latitude && b.longitude) {
        distanceKm = calculateDistanceKm(userLat, userLng, b.latitude, b.longitude);
      }

      return {
        id: b.id,
        name: b.name,
        banglaName: b.banglaName,
        slug: b.slug,
        categoryId: b.categoryId,
        districtId: b.districtId,
        areaId: b.areaId,
        address: b.address,
        banglaAddress: b.banglaAddress,
        latitude: b.latitude,
        longitude: b.longitude,
        phone: b.phone,
        googleMapsUrl: b.googleMapsUrl,
        verified: b.verified,
        ownerVerified: b.ownerVerified,
        category: cat
          ? { id: cat.id, name: cat.name, banglaName: cat.banglaName, slug: cat.slug }
          : undefined,
        area: ar ? { id: ar.id, name: ar.name, banglaName: ar.banglaName, slug: ar.slug } : undefined,
        district: dist
          ? { id: dist.id, name: dist.name, banglaName: dist.banglaName, slug: dist.slug }
          : undefined,
        liveStatus: {
          status: statusInfo.status,
          isOpen: statusInfo.isOpen,
          nextChange: statusInfo.nextChange,
          banglaReason: statusInfo.banglaReason,
          todayHoursDisplay: statusInfo.todayHoursDisplay,
          banglaTodayHoursDisplay: statusInfo.banglaTodayHoursDisplay,
        },
        distanceKm,
      };
    });

    // Filter by open/closed if requested or detected in search intent
    let finalResults = resultsWithStatus;
    if (effectiveOpenFilter === "open") {
      finalResults = finalResults.filter((item) => item.liveStatus.isOpen);
    } else if (effectiveOpenFilter === "closed") {
      finalResults = finalResults.filter((item) => !item.liveStatus.isOpen);
    }

    // Sort
    if (sort === "distance") {
      finalResults.sort((a, b) => {
        const distA = a.distanceKm !== null ? a.distanceKm : 99999;
        const distB = b.distanceKm !== null ? b.distanceKm : 99999;
        return distA - distB;
      });
    } else if (sort === "open") {
      finalResults.sort((a, b) => (b.liveStatus.isOpen ? 1 : 0) - (a.liveStatus.isOpen ? 1 : 0));
    } else if (sort === "verified") {
      finalResults.sort((a, b) => {
        const aScore = (a.ownerVerified ? 2 : 0) + (a.verified ? 1 : 0);
        const bScore = (b.ownerVerified ? 2 : 0) + (b.verified ? 1 : 0);
        return bScore - aScore;
      });
    } else if (sort === "name") {
      finalResults.sort((a, b) => a.name.localeCompare(b.name));
    }

    return NextResponse.json(
      {
        total: effectiveOpenFilter ? finalResults.length : total,
        businesses: finalResults.slice(0, limit),
      },
      {
        headers: {
          // Shared CDN cache: one function run per filter variant per 2 min
          // instead of one per visitor. Open/closed status can lag <=2 min.
          "Cache-Control": "public, s-maxage=120, stale-while-revalidate=300",
        },
      }
    );
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Failed to fetch businesses" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const user = await getCurrentUser();
    const body = await req.json();

    const {
      name,
      banglaName,
      categoryId,
      divisionId,
      districtId,
      areaId,
      address,
      banglaAddress,
      latitude,
      longitude,
      phone,
      website,
      description,
      banglaDescription,
      openingHours,
    } = body;

    if (!name || !categoryId || !districtId || !areaId || !address) {
      return NextResponse.json(
        { error: "Name, category, district, area, and address are required" },
        { status: 400 }
      );
    }

    // Generate unique slug
    let baseSlug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
    if (!baseSlug) baseSlug = "biz";
    let slug = baseSlug;
    let count = 1;
    while (db.getBusinessBySlug(slug)) {
      slug = `${baseSlug}-${count}`;
      count++;
    }

    const newBusiness: Business = {
      id: `biz-${Date.now()}`,
      name,
      banglaName: banglaName || name,
      slug,
      description: description || undefined,
      banglaDescription: banglaDescription || undefined,
      categoryId,
      divisionId: divisionId || "div-dhaka",
      districtId,
      areaId,
      address,
      banglaAddress: banglaAddress || address,
      latitude: Number(latitude) || 23.75,
      longitude: Number(longitude) || 90.38,
      phone: phone || undefined,
      website: website || undefined,
      googleMapsUrl: `https://maps.google.com/?q=${latitude || 23.75},${longitude || 90.38}`,
      status: user?.role === "ADMIN" ? "ACTIVE" : "PENDING",
      verified: user?.role === "ADMIN",
      ownerVerified: false,
      confidenceScore: "MEDIUM",
      ownerId: user?.role === "OWNER" ? user.id : undefined,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      lastVerifiedAt: new Date().toISOString(),
    };

    db.createBusiness(newBusiness);

    // Save initial opening hours if provided
    if (Array.isArray(openingHours) && openingHours.length > 0) {
      const slots: OpeningHourSlot[] = openingHours.map((h: any, idx: number) => ({
        id: `oh-${newBusiness.id}-${idx}`,
        businessId: newBusiness.id,
        dayOfWeek: h.dayOfWeek,
        isClosed: !!h.isClosed,
        openTime: h.openTime,
        closeTime: h.closeTime,
        slotNumber: h.slotNumber || 1,
        note: h.note,
      }));
      db.saveOpeningHours(newBusiness.id, slots);
    } else {
      // Default standard hours: 10:00 - 20:00, 7 days
      const defaultSlots: OpeningHourSlot[] = [0, 1, 2, 3, 4, 5, 6].map((day) => ({
        id: `oh-${newBusiness.id}-${day}`,
        businessId: newBusiness.id,
        dayOfWeek: day,
        isClosed: false,
        openTime: "10:00",
        closeTime: "20:00",
        slotNumber: 1,
      }));
      db.saveOpeningHours(newBusiness.id, defaultSlots);
    }

    if (user) {
      db.updateUser(user.id, { contributionCount: user.contributionCount + 1 });
    }

    return NextResponse.json({
      success: true,
      business: newBusiness,
      message:
        user?.role === "ADMIN"
          ? "Business created and activated"
          : "Business submitted for verification",
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Failed to create business" }, { status: 500 });
  }
}
