// app/api/businesses/[slug]/claim/route.ts
import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { OwnerClaim } from "@/lib/types";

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
    if (!user) {
      return NextResponse.json({ error: "Please log in or create an account to claim this business" }, { status: 401 });
    }

    if (business.ownerVerified && business.ownerId === user.id) {
      return NextResponse.json({ error: "You are already verified as the owner of this business" }, { status: 400 });
    }

    const body = await req.json();
    const { applicantName, applicantPhone, businessEmail, proofDescription } = body;

    if (!applicantName || !applicantPhone || !proofDescription) {
      return NextResponse.json(
        { error: "Name, phone number, and proof description are required" },
        { status: 400 }
      );
    }

    const claim: OwnerClaim = {
      id: `claim-${Date.now()}`,
      businessId: business.id,
      userId: user.id,
      applicantName,
      applicantPhone,
      businessEmail: businessEmail || user.email,
      proofDescription,
      status: "PENDING",
      createdAt: new Date().toISOString(),
    };

    db.createClaim(claim);

    return NextResponse.json({
      success: true,
      message: "Your ownership claim has been submitted. Our team will review your trade license/proof and verify your business.",
      claim,
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Failed to submit claim" }, { status: 500 });
  }
}
