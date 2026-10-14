// app/api/admin/stats/route.ts
import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";

export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user || user.role !== "ADMIN") {
      return NextResponse.json({ error: "Admin access required" }, { status: 403 });
    }

    const stats = db.getStats();
    const businesses = db.getBusinesses();
    const claims = db.getClaims();
    const reports = db.getReports();
    const users = db.getUsers();

    return NextResponse.json({
      stats,
      businesses: businesses.slice(0, 100),
      claims,
      reports,
      users: users.map(({ passwordHash: _, ...u }) => u),
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
