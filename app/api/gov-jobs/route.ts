// app/api/gov-jobs/route.ts - Real-Time Government Job Circulars & Live Application Tracking API
import { NextResponse } from "next/server";
import { GOVT_JOB_CIRCULARS, GovtJobCircular } from "@/lib/citizenGovPulseData";
import { toBnDigit } from "@/lib/bangladeshDateHelper";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export interface EnrichedJobCircular extends GovtJobCircular {
  daysRemaining: number;
  daysRemainingBn: string;
  isExpired: boolean;
  isUrgent: boolean;
  statusBadgeBn: string;
  isMega: boolean;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category") || "all";
  const status = searchParams.get("status") || "active"; // "active" | "urgent" | "mega" | "all"
  const search = searchParams.get("q") || "";

  const now = new Date();
  const nowMs = now.getTime();

  // Dynamically enrich all circulars against the current live timestamp
  const enriched: EnrichedJobCircular[] = GOVT_JOB_CIRCULARS.map((job) => {
    const deadlineMs = new Date(job.deadlineDate).getTime();
    const diffMs = deadlineMs - nowMs;
    const daysRemaining = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
    const isExpired = daysRemaining < 0;
    const isUrgent = daysRemaining <= 5 && !isExpired;
    const isMega = job.totalVacancies >= 80;

    let daysRemainingBn = `${toBnDigit(Math.max(0, daysRemaining))} দিন বাকি`;
    if (isExpired) {
      daysRemainingBn = "আবেদনের সময় শেষ";
    } else if (daysRemaining === 0) {
      daysRemainingBn = "আজই আবেদনের শেষ দিন!";
    } else if (daysRemaining === 1) {
      daysRemainingBn = "আগামীকাল শেষ দিন!";
    }

    let statusBadgeBn = "আবেদন চলমান";
    if (isExpired) {
      statusBadgeBn = "সময় সমাপ্ত";
    } else if (daysRemaining <= 3) {
      statusBadgeBn = "জরুরি শেষ ৩ দিন";
    } else if (daysRemaining <= 7) {
      statusBadgeBn = "শেষ ৭ দিন";
    }

    return {
      ...job,
      daysRemaining,
      daysRemainingBn,
      isExpired,
      isUrgent,
      statusBadgeBn,
      isMega,
    };
  });

  // Filter items
  let filtered = enriched;

  if (category !== "all") {
    filtered = filtered.filter((j) => j.category === category);
  }

  if (status === "active") {
    filtered = filtered.filter((j) => !j.isExpired);
  } else if (status === "urgent") {
    filtered = filtered.filter((j) => j.isUrgent && !j.isExpired);
  } else if (status === "mega") {
    filtered = filtered.filter((j) => j.isMega && !j.isExpired);
  }

  if (search.trim()) {
    const q = search.toLowerCase();
    filtered = filtered.filter(
      (j) =>
        j.organizationBn.toLowerCase().includes(q) ||
        j.organizationEn.toLowerCase().includes(q) ||
        j.postTitleBn.toLowerCase().includes(q) ||
        j.categoryBn.toLowerCase().includes(q) ||
        (j.circularNoticeNo && j.circularNoticeNo.toLowerCase().includes(q))
    );
  }

  // Mega Highlights for top banner
  const megaHighlights = enriched
    .filter((j) => !j.isExpired && j.isMega)
    .sort((a, b) => b.totalVacancies - a.totalVacancies);

  const dhakaTimeStr = now.toLocaleTimeString("bn-BD", {
    timeZone: "Asia/Dhaka",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  return NextResponse.json({
    success: true,
    lastUpdated: now.toISOString(),
    displayTimeBn: `আজ ${dhakaTimeStr}`,
    totalJobsCount: filtered.length,
    activeCount: enriched.filter((j) => !j.isExpired).length,
    urgentCount: enriched.filter((j) => j.isUrgent).length,
    megaCount: enriched.filter((j) => j.isMega && !j.isExpired).length,
    megaHighlights: megaHighlights.slice(0, 8),
    circulars: filtered,
  });
}
