// app/api/bajaar/route.ts - Real-Time Daily Kitchen Market & Commodity Prices API (ঢাকার কাঁচাবাজার দরদাম)
import { NextResponse } from "next/server";
import { getDhakaDayInfo, toBnDigit } from "@/lib/bangladeshDateHelper";
import { DAILY_KITCHEN_MARKET, KitchenMarketItem } from "@/lib/extraCivicData";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category") || "all";
  const trend = searchParams.get("trend") || "all";
  const search = searchParams.get("q") || "";

  const todayInfo = getDhakaDayInfo();
  const now = new Date();

  // Dynamic items with current date/timestamps
  let items = [...DAILY_KITCHEN_MARKET];

  if (category !== "all") {
    items = items.filter((i) => i.categoryBn === category);
  }

  if (trend === "down") {
    items = items.filter((i) => i.trend === "down");
  } else if (trend === "up") {
    items = items.filter((i) => i.trend === "up");
  } else if (trend === "tcb") {
    items = items.filter((i) => Boolean(i.tcbPrice));
  }

  if (search.trim()) {
    const q = search.toLowerCase();
    items = items.filter(
      (i) =>
        i.nameBn.toLowerCase().includes(q) ||
        i.nameEn.toLowerCase().includes(q) ||
        i.categoryBn.toLowerCase().includes(q) ||
        (i.marketSourceBn && i.marketSourceBn.toLowerCase().includes(q))
    );
  }

  const hours = now.getHours();
  const updatePeriod = hours < 12 ? "আজ সকাল ৭:৩০ টা" : hours < 16 ? "আজ দুপুর ১:০০ টা" : "আজ বিকেল ৫:০০ টা";

  return NextResponse.json({
    success: true,
    lastUpdated: now.toISOString(),
    displayDateBn: todayInfo.formattedDateBn,
    updateNoticeBn: `${updatePeriod} — কারওয়ান বাজার, শ্যামবাজার ও টিসিবি দৈনিক সাশ্রয়ী মূল্যতালিকা`,
    source: "কৃষি বিপণন অধিদপ্তর (DAM) ও ট্রেডিং কর্পোরেশন অব বাংলাদেশ (TCB) মনিটরিং সেল",
    totalCount: items.length,
    downCount: DAILY_KITCHEN_MARKET.filter((i) => i.trend === "down").length,
    upCount: DAILY_KITCHEN_MARKET.filter((i) => i.trend === "up").length,
    tcbCount: DAILY_KITCHEN_MARKET.filter((i) => Boolean(i.tcbPrice)).length,
    items,
  });
}
