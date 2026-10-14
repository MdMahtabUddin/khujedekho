// app/api/reports/route.ts
import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { BusinessReport } from "@/lib/types";

export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user || user.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
    }

    const reports = db.getReports();
    return NextResponse.json({ reports });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const user = await getCurrentUser();
    const body = await req.json();

    const { businessId, reportType, details, userEmail } = body;

    if (!businessId || !reportType || !details) {
      return NextResponse.json(
        { error: "Business ID, report type, and details are required" },
        { status: 400 }
      );
    }

    const business = db.getBusinessById(businessId);
    if (!business) {
      return NextResponse.json({ error: "Business not found" }, { status: 404 });
    }

    const report: BusinessReport = {
      id: `rep-${Date.now()}`,
      businessId,
      userId: user?.id,
      userEmail: userEmail || user?.email,
      reportType,
      details,
      status: "PENDING",
      createdAt: new Date().toISOString(),
    };

    db.createReport(report);

    return NextResponse.json({
      success: true,
      message: "Report submitted. Thank you for keeping KholaAche accurate!",
      report,
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Failed to submit report" }, { status: 500 });
  }
}
