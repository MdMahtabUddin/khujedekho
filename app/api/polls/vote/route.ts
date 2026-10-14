// app/api/polls/vote/route.ts
import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { pollCategoryId, itemId } = body;
    let voterToken = body.voterToken || req.headers.get("x-voter-token");

    if (!pollCategoryId || !itemId) {
      return NextResponse.json(
        { error: "pollCategoryId and itemId are required" },
        { status: 400 }
      );
    }

    if (!voterToken) {
      voterToken = `anon-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
    }

    const result = db.votePollItem(pollCategoryId, itemId, voterToken);

    return NextResponse.json({
      success: true,
      message: result.isChanged
        ? "আপনার ভোট সফলভাবে পরিবর্তিত হয়েছে!"
        : "আপনার মূল্যবান ভোটটি সফলভাবে যুক্ত হয়েছে!",
      category: result.category,
      votedItemId: result.votedItemId,
      voterToken,
    });
  } catch (err: any) {
    console.error("POST /api/polls/vote error:", err);
    return NextResponse.json(
      { error: err.message || "Failed to record vote" },
      { status: 500 }
    );
  }
}
