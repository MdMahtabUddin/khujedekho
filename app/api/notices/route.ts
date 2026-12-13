// app/api/notices/route.ts
import { NextResponse } from "next/server";
import { getDhakaNow } from "@/lib/openingHours";
import { toBnDigit } from "@/lib/bangladeshDateHelper";

export const dynamic = "force-dynamic";

function formatRelativeTimeBn(isoDate: string): string {
  const diffMins = Math.max(1, Math.floor((Date.now() - new Date(isoDate).getTime()) / 60000));
  if (diffMins < 2) return "এইমাত্র";
  if (diffMins < 60) return `${toBnDigit(diffMins)} মিনিট আগে`;
  const hrs = Math.floor(diffMins / 60);
  const remMins = diffMins % 60;
  if (hrs < 24) {
    return remMins > 0
      ? `${toBnDigit(hrs)} ঘণ্টা ${toBnDigit(remMins)} মিনিট আগে`
      : `${toBnDigit(hrs)} ঘণ্টা আগে`;
  }
  return `${toBnDigit(Math.floor(hrs / 24))} দিন আগে`;
}

interface CommunityNotice {
  id: string;
  author: string;
  area: string;
  banglaArea: string;
  message: string;
  category: "traffic" | "electricity" | "crowd" | "offer" | "holiday";
  timeAgo: string;
  upvotes: number;
  createdAt: string;
}

// In-memory community notices. Starts EMPTY: no seed/demo posts are
// fabricated here — only real submissions via POST appear.
let communityNotices: CommunityNotice[] = [];

export async function GET() {
  const liveNotices = communityNotices.map((n) => ({
    ...n,
    timeAgo: formatRelativeTimeBn(n.createdAt),
  }));
  return NextResponse.json(
    { success: true, notices: liveNotices },
    { headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" } }
  );
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { message, area, author, category } = body;

    if (!message || message.trim().length < 5) {
      return NextResponse.json(
        { error: "বার্তাটি কমপক্ষে ৫ অক্ষরের হতে হবে।" },
        { status: 400 }
      );
    }

    const newNotice: CommunityNotice = {
      id: `not-${Date.now()}`,
      author: author?.trim() || "স্থানীয় নাগরিক",
      area: area?.trim() || "Dhaka",
      banglaArea: area?.trim() || "ঢাকা",
      message: message.trim(),
      category: category || "crowd",
      timeAgo: "এইমাত্র",
      upvotes: 1,
      createdAt: new Date().toISOString(),
    };

    // Prepend notice
    communityNotices = [newNotice, ...communityNotices.slice(0, 19)];

    return NextResponse.json({
      success: true,
      notice: newNotice,
      notices: communityNotices,
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || "Failed to post notice" },
      { status: 500 }
    );
  }
}
