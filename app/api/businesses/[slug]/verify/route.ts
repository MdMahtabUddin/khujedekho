// app/api/businesses/[slug]/verify/route.ts
import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { BusinessVerification } from "@/lib/types";

export async function POST(
  req: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const business = db.getBusinessBySlug(slug) || db.getBusinessById(slug);

    if (!business) {
      return NextResponse.json({ error: "Business not found" }, { status: 404 });
    }

    const user = await getCurrentUser();
    const body = await req.json();
    const { isOpen, comment, anonymousName } = body;

    if (typeof isOpen !== "boolean") {
      return NextResponse.json({ error: "isOpen (true/false) is required" }, { status: 400 });
    }

    // Determine reputation weight
    let reputationWeight = 1;
    let userName = anonymousName || "Local Contributor";

    if (user) {
      userName = user.name;
      if (user.role === "ADMIN" || user.role === "OWNER") {
        reputationWeight = 5;
      } else if (user.reputationScore >= 50) {
        reputationWeight = 4;
      } else if (user.reputationScore >= 20) {
        reputationWeight = 2;
      }
    }

    const verification: BusinessVerification = {
      id: `ver-${Date.now()}`,
      businessId: business.id,
      userId: user?.id,
      userName,
      isOpen,
      userReputationWeight: reputationWeight,
      comment: comment || undefined,
      createdAt: new Date().toISOString(),
    };

    db.addVerification(verification);

    return NextResponse.json({
      success: true,
      message: isOpen
        ? "Thank you! You confirmed this business is open."
        : "Thank you! You reported this business is currently closed.",
      verification,
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Failed to submit verification" }, { status: 500 });
  }
}
