// app/api/polls/route.ts
import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const voterToken = searchParams.get("voterToken") || req.headers.get("x-voter-token") || "";

    const categories = db.getPollCategories(voterToken);
    return NextResponse.json({
      success: true,
      categories,
    });
  } catch (err: any) {
    console.error("GET /api/polls error:", err);
    return NextResponse.json({ error: "Failed to fetch poll categories" }, { status: 500 });
  }
}
