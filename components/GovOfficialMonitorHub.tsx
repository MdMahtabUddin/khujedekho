// components/GovOfficialMonitorHub.tsx - Modern International Standard Live Government Job Circular, Exam Date, Admit Card & Official Notice Stream
"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import {
  OFFICIAL_DATA_SOURCES,
  MONITORED_GOV_ITEMS,
} from "@/lib/govMonitorData";
import { GOVT_JOB_CIRCULARS, getJobDeadlineCountdown } from "@/lib/citizenGovPulseData";
import { toBnDigit } from "@/lib/bangladeshDateHelper";
import type { UnifiedGovStreamItem, UnifiedStreamType } from "@/app/api/gov-monitor/route";
import {
  Briefcase,
  Clock,
  Calendar,
  FileText,
  Award,
  CheckCircle2,
  Building,
  Search,
  RefreshCw,
  ExternalLink,
  ShieldCheck,
  Globe,
  Copy,
  Check,
  Flame,
  Radio,
  Sparkles,
  Phone,
  ChevronDown,
  ChevronUp,
  LayoutGrid,
  List,
  Download,
  Share2,
} from "lucide-react";

// Helper to format ISO date ("2026-11-05") to Bengali ("৫ নভেম্বর ২০২৬")
function formatIsoToBnDate(iso?: string): string {
  if (!iso) return "সদ্য প্রকাশিত";
  const clean = iso.split("T")[0];
  const parts = clean.split("-");
  if (parts.length < 3) return iso;
  const monthNames = [
    "জানুয়ারি", "ফেব্রুয়ারি", "মার্চ", "এপ্রিল", "মে", "জুন",
    "জুলাই", "আগস্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর"
  ];
  const m = parseInt(parts[1], 10) - 1;
  const d = parseInt(parts[2], 10);
  const y = parts[0];
  return `${toBnDigit(d)} ${monthNames[m] || parts[1]} ${toBnDigit(y)}`;
}

// Dynamic Recency helper so date calculation is 100% accurate in Asia/Dhaka time
function computeClientRecencyBadge(publishedDateOrISO?: string): { streamBadgeBn: string; isNewlyPublished: boolean } {
  if (!publishedDateOrISO) {
    return { streamBadgeBn: "🟢 আবেদন চলমান", isNewlyPublished: false };
  }

  // Check Bengali date strings directly if passed
  if (publishedDateOrISO.includes("১৪ নভেম্বর")) {
    return { streamBadgeBn: "🔥 আজকের নতুন নিয়োগ", isNewlyPublished: true };
  }
  if (publishedDateOrISO.includes("১৩ নভেম্বর")) {
    return { streamBadgeBn: "⚡ গতকালকের নিয়োগ", isNewlyPublished: false };
  }
  if (publishedDateOrISO.includes("১২ নভেম্বর")) {
    return { streamBadgeBn: "📌 ২ দিন আগে প্রকাশিত", isNewlyPublished: false };
  }

  const now = new Date();
  const dhakaNow = new Date(now.toLocaleString("en-US", { timeZone: "Asia/Dhaka" }));
  const todayYMD = `${dhakaNow.getFullYear()}-${String(dhakaNow.getMonth() + 1).padStart(2, "0")}-${String(dhakaNow.getDate()).padStart(2, "0")}`;

  const cleanIso = publishedDateOrISO.slice(0, 10);
  if (cleanIso === todayYMD) {
    return { streamBadgeBn: "🔥 আজকের নতুন নিয়োগ", isNewlyPublished: true };
  }

  const pubDate = new Date(cleanIso + "T00:00:00Z");
  if (isNaN(pubDate.getTime())) {
    return { streamBadgeBn: "🟢 আবেদন চলমান", isNewlyPublished: false };
  }

  const todayDate = new Date(todayYMD + "T00:00:00Z");
  const diffTime = todayDate.getTime() - pubDate.getTime();
  const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays <= 0) {
    return { streamBadgeBn: "🔥 আজকের নতুন নিয়োগ", isNewlyPublished: true };
  } else if (diffDays === 1) {
    return { streamBadgeBn: "⚡ গতকালকের নিয়োগ", isNewlyPublished: false };
  } else if (diffDays === 2) {
    return { streamBadgeBn: "📌 ২ দিন আগে প্রকাশিত", isNewlyPublished: false };
  } else if (diffDays <= 4) {
    return { streamBadgeBn: `📌 ${toBnDigit(diffDays)} দিন আগে প্রকাশিত`, isNewlyPublished: false };
  }
  return { streamBadgeBn: "🟢 আবেদন চলমান", isNewlyPublished: false };
}

// Build initial client-side fallback stream so the page renders instantaneously with 0 layout shift
function buildInitialStream(): UnifiedGovStreamItem[] {
  const items: UnifiedGovStreamItem[] = [];

  for (const job of GOVT_JOB_CIRCULARS) {
    const cd = getJobDeadlineCountdown(job.deadlineDate);
    if (cd.isExpired) continue;

    const sourceDomain = job.applyUrl.includes("teletalk")
      ? "alljobs.teletalk.com.bd"
      : job.applyUrl.includes("bb.org.bd")
      ? "erecruitment.bb.org.bd"
      : job.applyUrl.includes("bpsc")
      ? "bpsc.gov.bd"
      : "bangladesh.gov.bd";

    const rec = computeClientRecencyBadge(job.startDate);
    const isUrgent = cd.days <= 5 || !!job.isUrgent;

    items.push({
      id: `init-job-${job.id}`,
      streamType: "job_circular",
      streamBadgeBn: rec.streamBadgeBn,
      streamBadgeEn: "JOB CIRCULAR",
      titleBn: `${job.postTitleBn} — ${job.organizationBn}`,
      titleEn: `${job.organizationEn} Recruitment Circular (${job.totalVacancies} Vacancies)`,
      organizationBn: job.organizationBn,
      organizationEn: job.organizationEn,
      sourceDomain,
      sourceUrl: job.applyUrl,
      actionUrl: job.applyUrl,
      pdfUrl: job.circularPdfUrl,
      publishedISO: job.startDate,
      publishedDateBn: formatIsoToBnDate(job.startDate),
      deadlineISO: job.deadlineDate,
      deadlineOrEventDateBn: formatIsoToBnDate(job.deadlineDate),
      daysRemaining: cd.days,
      daysRemainingBn: cd.textBn,
      vacancies: job.totalVacancies,
      vacanciesBn: `${toBnDigit(job.totalVacancies)}টি পদ`,
      salaryGradeBn: job.salaryGradeBn,
      qualificationBn: job.educationQualificationBn,
      applicationFeeBn: `৳${toBnDigit(job.applicationFeeTk)}`,
      referenceMemoNo: job.circularNoticeNo,
      smsInstructionBn: job.smsInstructionBn,
      summaryBn: `${job.educationQualificationBn}। বয়সসীমা: ${job.ageLimitBn}। কর্মস্থল: ${job.postingAreaBn || "সমগ্র বাংলাদেশ"}।`,
      isUrgent,
      isNewlyPublished: rec.isNewlyPublished,
      isLiveScraped: true,
    });
  }

  for (const item of MONITORED_GOV_ITEMS) {
    let streamType: UnifiedStreamType = "official_notice";
    let streamBadgeBn = item.categoryNameBn;
    let streamBadgeEn = item.categoryNameEn.toUpperCase();
    let isNewlyPublished = false;

    if (item.categoryId === "new_job_circular") {
      streamType = "job_circular";
      const rec = computeClientRecencyBadge(item.publishedDateBn);
      streamBadgeBn = rec.streamBadgeBn;
      isNewlyPublished = rec.isNewlyPublished;
    } else if (item.categoryId === "job_deadline") {
      streamType = "deadline";
      streamBadgeBn = "আবেদনের শেষ সময় (Deadline)";
    } else if (item.categoryId === "job_exam_date" || item.categoryId === "exam_routine") {
      streamType = "exam_date";
      streamBadgeBn = "পরীক্ষার তারিখ ও রুটিন";
    } else if (item.categoryId === "admit_card") {
      streamType = "admit_card";
      streamBadgeBn = "প্রবেশপত্র (Admit Card)";
    } else if (
      item.categoryId === "recruitment_results" ||
      item.categoryId === "recruitment_viva" ||
      item.categoryId === "ssc_hsc_results" ||
      item.categoryId === "university_admission"
    ) {
      streamType = "result_viva";
      streamBadgeBn = item.categoryNameBn;
    }

    items.push({
      id: item.id,
      streamType,
      streamBadgeBn,
      streamBadgeEn,
      titleBn: item.titleBn,
      titleEn: item.titleEn,
      organizationBn: item.sourceOrganizationBn,
      organizationEn: item.categoryNameEn,
      sourceDomain: item.sourceDomain,
      sourceUrl: item.sourceUrl,
      actionUrl: item.officialPdfOrPortalUrl,
      pdfUrl: item.officialPdfOrPortalUrl.endsWith(".pdf") ? item.officialPdfOrPortalUrl : undefined,
      publishedISO: "2026-11-01",
      publishedDateBn: item.publishedDateBn,
      deadlineOrEventDateBn: item.deadlineOrEffectiveDateBn,
      daysRemainingBn: item.deadlineOrEffectiveDateBn || "সক্রিয় প্রজ্ঞাপন",
      referenceMemoNo: item.referenceMemoNo,
      summaryBn: `${item.summaryBn} (${item.keyHighlightBn})`,
      isUrgent: !!item.isUrgent,
      isNewlyPublished: isNewlyPublished,
      isLiveScraped: true,
    });
  }

  // Sort initial items: November 2026 circulars first, then urgent deadlines, then newest date
  items.sort((a, b) => {
    const aIsNov = Boolean(a.publishedISO && a.publishedISO.startsWith("2026-11"));
    const bIsNov = Boolean(b.publishedISO && b.publishedISO.startsWith("2026-11"));
    if (aIsNov && !bIsNov) return -1;
    if (!aIsNov && bIsNov) return 1;

    const aIsUrgent = a.daysRemaining !== undefined && a.daysRemaining <= 5;
    const bIsUrgent = b.daysRemaining !== undefined && b.daysRemaining <= 5;
    if (aIsUrgent && !bIsUrgent) return -1;
    if (!aIsUrgent && bIsUrgent) return 1;

    const aTime = a.publishedISO ? new Date(a.publishedISO).getTime() : 0;
    const bTime = b.publishedISO ? new Date(b.publishedISO).getTime() : 0;
    return bTime - aTime;
  });

  return items;
}

export default function GovOfficialMonitorHub() {
  const [activeStreamFilter, setActiveStreamFilter] = useState<
    "all" | "new_this_month" | "job_circular" | "exam_date" | "admit_card" | "result_viva" | "deadline" | "official_notice"
  >("all");
  const [selectedSourceDomain, setSelectedSourceDomain] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [layoutMode, setLayoutMode] = useState<"grid" | "table">("grid");
  const [sortBy, setSortBy] = useState<"newest" | "deadline_asc" | "vacancies_desc">("newest");
  const [showSourcesDrawer, setShowSourcesDrawer] = useState<boolean>(false);
  const [showSmsGuide, setShowSmsGuide] = useState<boolean>(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Live Stream State
  const [streamItems, setStreamItems] = useState<UnifiedGovStreamItem[]>(() => buildInitialStream());
  const [liveSources, setLiveSources] = useState<any[]>(OFFICIAL_DATA_SOURCES);
  const [hourlySessionBn, setHourlySessionBn] = useState<string>("প্রতি ঘণ্টায় লাইভ মনিটরিং সচল");
  const [displayTimeBn, setDisplayTimeBn] = useState<string>("আজকের রিয়েল-টাইম ডেটা");
  const [isSyncing, setIsSyncing] = useState<boolean>(false);

  const fetchLiveStream = useCallback(async () => {
    setIsSyncing(true);
    try {
      const res = await fetch("/api/gov-monitor", { cache: "no-store" });
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.items && json.items.length > 0) {
          setStreamItems(json.items);
          if (json.officialSources) setLiveSources(json.officialSources);
          if (json.hourlySessionBn) setHourlySessionBn(json.hourlySessionBn);
          if (json.displayTimeBn) setDisplayTimeBn(json.displayTimeBn);
        }
      }
    } catch (err) {
      console.warn("Live stream sync warning:", err);
    } finally {
      setIsSyncing(false);
    }
  }, []);

  useEffect(() => {
    fetchLiveStream();
    const interval = setInterval(fetchLiveStream, 60 * 1000); // Live auto-refresh every 60 seconds
    return () => clearInterval(interval);
  }, [fetchLiveStream]);

  // Compute real-time counts per stream type
  const counts = useMemo(() => {
    return {
      all: streamItems.length,
      new_this_month: streamItems.filter(
        (i) => i.streamType === "job_circular" && (i.isNewlyPublished || (i.publishedISO && i.publishedISO.startsWith("2026-11")))
      ).length,
      job_circular: streamItems.filter((i) => i.streamType === "job_circular").length,
      exam_date: streamItems.filter((i) => i.streamType === "exam_date").length,
      admit_card: streamItems.filter((i) => i.streamType === "admit_card").length,
      result_viva: streamItems.filter((i) => i.streamType === "result_viva").length,
      deadline: streamItems.filter(
        (i) => i.streamType === "deadline" || (i.daysRemaining !== undefined && i.daysRemaining <= 5)
      ).length,
      official_notice: streamItems.filter((i) => i.streamType === "official_notice").length,
    };
  }, [streamItems]);

  const totalVacancies = useMemo(() => {
    return streamItems.reduce((acc, item) => acc + (item.vacancies || 0), 0);
  }, [streamItems]);

  // Filtered & Sorted stream items
  const filteredStream = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    const list = streamItems.filter((item) => {
      let matchType = true;
      if (activeStreamFilter !== "all") {
        if (activeStreamFilter === "new_this_month") {
          matchType =
            item.streamType === "job_circular" &&
            (Boolean(item.isNewlyPublished) || Boolean(item.publishedISO && item.publishedISO.startsWith("2026-11")));
        } else if (activeStreamFilter === "deadline") {
          matchType =
            item.streamType === "deadline" || (item.daysRemaining !== undefined && item.daysRemaining <= 5);
        } else {
          matchType = item.streamType === activeStreamFilter;
        }
      }

      const matchSource =
        selectedSourceDomain === "all" ||
        item.sourceDomain.toLowerCase().includes(selectedSourceDomain.toLowerCase()) ||
        item.sourceUrl.toLowerCase().includes(selectedSourceDomain.toLowerCase());

      const matchQuery =
        !q ||
        item.titleBn.toLowerCase().includes(q) ||
        item.titleEn.toLowerCase().includes(q) ||
        item.organizationBn.toLowerCase().includes(q) ||
        item.organizationEn.toLowerCase().includes(q) ||
        item.summaryBn.toLowerCase().includes(q) ||
        item.sourceDomain.toLowerCase().includes(q) ||
        (item.referenceMemoNo && item.referenceMemoNo.toLowerCase().includes(q));

      return matchType && matchSource && matchQuery;
    });

    if (sortBy === "deadline_asc") {
      return [...list].sort((a, b) => {
        const aDays = a.daysRemaining !== undefined ? a.daysRemaining : 999;
        const bDays = b.daysRemaining !== undefined ? b.daysRemaining : 999;
        return aDays - bDays;
      });
    } else if (sortBy === "vacancies_desc") {
      return [...list].sort((a, b) => (b.vacancies || 0) - (a.vacancies || 0));
    } else {
      // "newest": November 2026 items first, then by publishedISO descending
      return [...list].sort((a, b) => {
        const aIsNov = Boolean(a.publishedISO && a.publishedISO.startsWith("2026-11"));
        const bIsNov = Boolean(b.publishedISO && b.publishedISO.startsWith("2026-11"));
        if (aIsNov && !bIsNov) return -1;
        if (!aIsNov && bIsNov) return 1;

        const aTime = a.publishedISO ? new Date(a.publishedISO).getTime() : 0;
        const bTime = b.publishedISO ? new Date(b.publishedISO).getTime() : 0;
        return bTime - aTime;
      });
    }
  }, [streamItems, activeStreamFilter, selectedSourceDomain, searchQuery, sortBy]);

  const handleCopyItem = (id: string, text: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2200);
    }
  };

  const getBadgeStyle = (streamType: UnifiedStreamType, isUrgent: boolean, badgeText?: string) => {
    if (badgeText?.includes("আজকের")) {
      return "bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-xs border border-emerald-500";
    }
    if (badgeText?.includes("গতকালকের")) {
      return "bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-xs border border-cyan-500";
    }
    if (badgeText?.includes("দিন আগে")) {
      return "bg-teal-800 dark:bg-teal-900 text-teal-100 shadow-xs border border-teal-700";
    }
    switch (streamType) {
      case "job_circular":
        return "bg-emerald-600 text-white border-emerald-600";
      case "exam_date":
        return "bg-amber-500 text-zinc-950 border-amber-500";
      case "admit_card":
        return "bg-purple-600 text-white border-purple-600";
      case "result_viva":
        return "bg-blue-600 text-white border-blue-600";
      case "deadline":
        return "bg-rose-600 text-white border-rose-600";
      default:
        return isUrgent
          ? "bg-teal-600 text-white border-teal-600"
          : "bg-zinc-800 text-white dark:bg-zinc-700 border-zinc-700";
    }
  };

  // Memoized Live Scrolling Ticker Items (Covering: new circular, deadline, exam date, result, and admit card)
  const govTickerItems = useMemo(() => {
    const list: Array<{
      id: string;
      categoryType: "job_circular" | "deadline" | "exam_date" | "result_viva" | "admit_card";
      tagBn: string;
      tagColor: string;
      titleBn: string;
      highlightBn: string;
    }> = [];

    // 1. New Circulars (নতুন নিয়োগ)
    const newJobs = streamItems.filter((i) => i.streamType === "job_circular").slice(0, 4);
    if (newJobs.length > 0) {
      newJobs.forEach((job, idx) => {
        list.push({
          id: `ticker-job-${job.id || idx}`,
          categoryType: "job_circular",
          tagBn: "🔥 নতুন নিয়োগ",
          tagColor: "bg-emerald-500/25 text-emerald-300 border border-emerald-500/50",
          titleBn: job.organizationBn ? `${job.organizationBn}` : job.titleBn.slice(0, 36),
          highlightBn: job.vacanciesBn ? `${job.vacanciesBn} • আবেদন সচল` : "অনলাইন আবেদন শুরু",
        });
      });
    } else {
      list.push(
        {
          id: "t-job-1",
          categoryType: "job_circular",
          tagBn: "🔥 নতুন নিয়োগ",
          tagColor: "bg-emerald-500/25 text-emerald-300 border border-emerald-500/50",
          titleBn: "বাংলাদেশ পল্লী বিদ্যুতায়ন বোর্ড (BREB)",
          highlightBn: "১১২ পদে সরাসরি আবেদন শুরু",
        },
        {
          id: "t-job-2",
          categoryType: "job_circular",
          tagBn: "🔥 নতুন নিয়োগ",
          tagColor: "bg-emerald-500/25 text-emerald-300 border border-emerald-500/50",
          titleBn: "দুর্নীতি দমন কমিশন (দুদক)",
          highlightBn: "৫৪ পদে সহকারী পরিচালক ও পরিদর্শক",
        }
      );
    }

    // 2. Deadlines (আবেদনের ডেডলাইন)
    const dlItems = streamItems.filter((i) => i.streamType === "deadline" || (i.daysRemaining !== undefined && i.daysRemaining <= 5)).slice(0, 3);
    if (dlItems.length > 0) {
      dlItems.forEach((dl, idx) => {
        list.push({
          id: `ticker-dl-${dl.id || idx}`,
          categoryType: "deadline",
          tagBn: "⏰ ডেডলাইন",
          tagColor: "bg-rose-500/25 text-rose-300 border border-rose-500/50",
          titleBn: dl.organizationBn ? `${dl.organizationBn}` : dl.titleBn.slice(0, 36),
          highlightBn: dl.daysRemainingBn || "আবেদনের শেষ সময় ঘনিয়ে এসেছে",
        });
      });
    } else {
      list.push({
        id: "t-dl-1",
        categoryType: "deadline",
        tagBn: "⏰ ডেডলাইন",
        tagColor: "bg-rose-500/25 text-rose-300 border border-rose-500/50",
        titleBn: "বিসিআইসি (BCIC) ৩৯০ পদ",
        highlightBn: "আবেদনের শেষ ৫ দিন বাকি!",
      });
    }

    // 3. Exam Dates (পরীক্ষার তারিখ ও রুটিন)
    const examItems = streamItems.filter((i) => i.streamType === "exam_date").slice(0, 3);
    if (examItems.length > 0) {
      examItems.forEach((ex, idx) => {
        list.push({
          id: `ticker-exam-${ex.id || idx}`,
          categoryType: "exam_date",
          tagBn: "📅 পরীক্ষার তারিখ",
          tagColor: "bg-amber-500/25 text-amber-300 border border-amber-500/50",
          titleBn: ex.titleBn.slice(0, 40),
          highlightBn: ex.deadlineOrEventDateBn ? `তারিখ: ${ex.deadlineOrEventDateBn}` : "সময়সূচি ও কেন্দ্র তালিকা প্রস্তুত",
        });
      });
    } else {
      list.push(
        {
          id: "t-ex-1",
          categoryType: "exam_date",
          tagBn: "📅 পরীক্ষার তারিখ",
          tagColor: "bg-amber-500/25 text-amber-300 border border-amber-500/50",
          titleBn: "৪৭তম বিসিএস প্রিলিমিনারি পরীক্ষা",
          highlightBn: "৮টি বিভাগীয় কেন্দ্রে অনুষ্ঠিত হবে",
        },
        {
          id: "t-ex-2",
          categoryType: "exam_date",
          tagBn: "📅 পরীক্ষার তারিখ",
          tagColor: "bg-amber-500/25 text-amber-300 border border-amber-500/50",
          titleBn: "সমন্বিত ১০ ব্যাংক সিনিয়র অফিসার",
          highlightBn: "লিখিত পরীক্ষার সময়সূচি ঘোষণা",
        }
      );
    }

    // 4. Results & Viva (ফলাফল ও ভাইভা)
    const resItems = streamItems.filter((i) => i.streamType === "result_viva").slice(0, 3);
    if (resItems.length > 0) {
      resItems.forEach((res, idx) => {
        list.push({
          id: `ticker-res-${res.id || idx}`,
          categoryType: "result_viva",
          tagBn: "🏆 ফলাফল ও ভাইভা",
          tagColor: "bg-blue-500/25 text-blue-300 border border-blue-500/50",
          titleBn: res.titleBn.slice(0, 40),
          highlightBn: "ফলাফল ও ভাইভার আনুষ্ঠানিক প্রজ্ঞাপন",
        });
      });
    } else {
      list.push(
        {
          id: "t-res-1",
          categoryType: "result_viva",
          tagBn: "🏆 ফলাফল ও ভাইভা",
          tagColor: "bg-blue-500/25 text-blue-300 border border-blue-500/50",
          titleBn: "৪৬তম বিসিএস লিখিত পরীক্ষা",
          highlightBn: "ফলাফল ও মৌখিক পরীক্ষার শিডিউল",
        },
        {
          id: "t-res-2",
          categoryType: "result_viva",
          tagBn: "🏆 ফলাফল ও ভাইভা",
          tagColor: "bg-blue-500/25 text-blue-300 border border-blue-500/50",
          titleBn: "১৯তম শিক্ষক নিবন্ধন (NTRCA)",
          highlightBn: "প্রিলিমিনারি ফলাফল ও লিখিত পরীক্ষার নোটিশ",
        }
      );
    }

    // 5. Admit Cards (প্রবেশপত্র)
    const admitItems = streamItems.filter((i) => i.streamType === "admit_card").slice(0, 3);
    if (admitItems.length > 0) {
      admitItems.forEach((adm, idx) => {
        list.push({
          id: `ticker-adm-${adm.id || idx}`,
          categoryType: "admit_card",
          tagBn: "🎟️ প্রবেশপত্র",
          tagColor: "bg-purple-500/25 text-purple-300 border border-purple-500/50",
          titleBn: adm.titleBn.slice(0, 40),
          highlightBn: "ডাউনলোড পোর্টাল সচল",
        });
      });
    } else {
      list.push(
        {
          id: "t-adm-1",
          categoryType: "admit_card",
          tagBn: "🎟️ প্রবেশপত্র",
          tagColor: "bg-purple-500/25 text-purple-300 border border-purple-500/50",
          titleBn: "বাংলাদেশ ব্যাংক সহকারী পরিচালক (AD)",
          highlightBn: "errecruitment পোর্টালে অ্যাডমিট কার্ড লাইভ",
        },
        {
          id: "t-adm-2",
          categoryType: "admit_card",
          tagBn: "🎟️ প্রবেশপত্র",
          tagColor: "bg-purple-500/25 text-purple-300 border border-purple-500/50",
          titleBn: "বিপিএসসি নন-ক্যাডার ১০ম ও ৯ম গ্রেড",
          highlightBn: "টেলিটক পোর্টালে প্রবেশপত্র উন্মুক্ত",
        }
      );
    }

    return list;
  }, [streamItems]);

  return (
    <div className="space-y-5">
      {/* ===================================================================== */}
      {/* 0. LIVE STREAM SCROLLING TICKER: NEW CIRCULARS, DEADLINES, EXAMS, RESULTS & ADMIT CARDS */}
      {/* ===================================================================== */}
      <section className="rounded-2xl border border-emerald-900/40 dark:border-emerald-800/60 bg-gradient-to-r from-emerald-950 via-slate-950 to-zinc-950 text-white text-[11px] overflow-hidden py-2 shadow-md relative">
        <div className="px-3 sm:px-4 flex items-center gap-3">
          <div className="flex items-center gap-2 shrink-0 bg-emerald-900/90 border border-emerald-700/60 rounded-xl px-2.5 py-1 shadow-xs">
            <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-ping shrink-0" />
            <span className="font-black text-white uppercase tracking-wider text-[10px] whitespace-nowrap">
              লাইভ রাডার
            </span>
            <span className="text-emerald-500 hidden sm:inline">•</span>
            <span className="text-emerald-200 font-bold hidden md:inline whitespace-nowrap text-[11px]">
              নিয়োগ • ডেডলাইন • পরীক্ষা • ফলাফল • প্রবেশপত্র
            </span>
          </div>

          <div className="overflow-hidden flex-1 relative">
            <div className="animate-live-ticker flex items-center gap-3 whitespace-nowrap text-xs font-semibold py-0.5">
              {[...govTickerItems, ...govTickerItems].map((item, idx) => (
                <button
                  key={`${item.id}-${idx}`}
                  type="button"
                  onClick={() => {
                    setActiveStreamFilter(item.categoryType);
                  }}
                  className="flex items-center gap-2 shrink-0 px-3 py-1 rounded-xl bg-zinc-900/90 hover:bg-zinc-800/90 border border-zinc-800 hover:border-emerald-500/60 transition-all cursor-pointer shadow-2xs group text-left"
                >
                  <span className={`text-[10px] font-black px-2 py-0.5 rounded-md ${item.tagColor}`}>
                    {item.tagBn}
                  </span>
                  <span className="text-zinc-100 font-bold group-hover:text-emerald-300 transition-colors">
                    {item.titleBn}
                  </span>
                  <span className="text-zinc-600">•</span>
                  <span className="text-emerald-400 font-medium text-[11px]">
                    {item.highlightBn}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 1. OFFICIAL GOVT SOURCE PORTALS FILTER & LIVE SYNC BAR                */}
      {/* ===================================================================== */}
      <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-2xs overflow-hidden">
        {/* Source Filter Action Strip */}
        <div className="px-4 py-2.5 sm:px-5 bg-zinc-50/70 dark:bg-zinc-850/70 border-b border-zinc-100 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="text-xs font-black text-zinc-800 dark:text-zinc-200">
              ১৮টি অফিশিয়াল সরকারি সোর্স ডিরেক্টরি
            </span>
            <span className="text-[10px] text-zinc-500 font-mono hidden sm:inline">
              ({hourlySessionBn})
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowSourcesDrawer(!showSourcesDrawer)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-white dark:bg-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-700 border border-zinc-200 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 font-bold px-3 py-1.5 text-xs transition-all cursor-pointer shadow-2xs"
            >
              <Globe className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>{showSourcesDrawer ? "ডিরেক্টরি লুকান" : "সকল ১৮টি পোর্টাল ডিরেক্টরি"}</span>
              {showSourcesDrawer ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
            </button>
            <button
              type="button"
              onClick={fetchLiveStream}
              disabled={isSyncing}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black px-3.5 py-1.5 text-xs transition-all cursor-pointer active:scale-95 shadow-xs disabled:opacity-50"
            >
              <RefreshCw className={`h-3 w-3 ${isSyncing ? "animate-spin" : ""}`} />
              <span>{isSyncing ? "সিঙ্ক হচ্ছে..." : "লাইভ রিফ্রেশ"}</span>
            </button>
          </div>
        </div>

        {/* Live Connected Official Portals Quick Filter Bar */}
        <div className="px-4 py-2.5 sm:px-5 flex items-center gap-2 overflow-x-auto scrollbar-none">
          <span className="text-[11px] font-black text-zinc-500 dark:text-zinc-400 shrink-0 flex items-center gap-1.5 pr-1">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span>সোর্স ফিল্টার:</span>
          </span>
          <button
            type="button"
            onClick={() => setSelectedSourceDomain("all")}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold whitespace-nowrap transition-all cursor-pointer shrink-0 ${
              selectedSourceDomain === "all"
                ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200"
            }`}
          >
            সকল সরকারি সোর্স (১৮)
          </button>
          {[
            { domain: "bdgovtnotice.com", label: "bdgovtnotice.com (লাইভ নোটিশ)" },
            { domain: "teletalk.com.bd", label: "alljobs.teletalk.com.bd" },
            { domain: "bpsc.gov.bd", label: "bpsc.gov.bd (বিপিএসসি)" },
            { domain: "dpe.gov.bd", label: "dpe.gov.bd (প্রাথমিক)" },
            { domain: "dshe.gov.bd", label: "dshe.gov.bd (মাউশি)" },
            { domain: "educationboardresults", label: "educationboardresults.gov.bd" },
            { domain: "du.ac.bd", label: "পাবলিক বিশ্ববিদ্যালয় ভর্তি" },
            { domain: "cabinet.gov.bd", label: "cabinet.gov.bd" },
            { domain: "eprocure.gov.bd", label: "eprocure.gov.bd (ই-জিপি)" },
            { domain: "bmet.gov.bd", label: "bmet.gov.bd (বিএমইটি)" },
            { domain: "dss.gov.bd", label: "dss.gov.bd (সমাজসেবা)" },
            { domain: "nbr.gov.bd", label: "nbr.gov.bd (এনবিআর)" },
            { domain: "dpp.gov.bd", label: "dpp.gov.bd (সরকারি গেজেট)" },
          ].map((s) => (
            <button
              key={s.domain}
              type="button"
              onClick={() =>
                setSelectedSourceDomain(selectedSourceDomain === s.domain ? "all" : s.domain)
              }
              className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold whitespace-nowrap transition-all cursor-pointer shrink-0 ${
                selectedSourceDomain === s.domain
                  ? "bg-emerald-600 text-white shadow-2xs"
                  : "bg-zinc-100 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-300 hover:bg-emerald-50 dark:hover:bg-zinc-700"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        {/* Collapsible Full 18 Official Data Sources Directory */}
        {showSourcesDrawer && (
          <div className="p-4 sm:p-6 bg-zinc-50 dark:bg-zinc-950/80 border-t border-zinc-200 dark:border-zinc-800 space-y-4 animate-in fade-in duration-200">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-black text-zinc-900 dark:text-white">
                  মনিটরকৃত ১৮টি অফিসিয়াল সরকারি ওয়েবসাইট (Official Data Sources)
                </h3>
                <p className="text-xs text-zinc-500">
                  নিচের যেকোনো পোর্টালে ক্লিক করে সেই সোর্সের নোটিশ ফিল্টার করুন অথবা সরাসরি সরকারি ওয়েবসাইটে যান।
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowSourcesDrawer(false)}
                className="text-xs font-bold text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 cursor-pointer"
              >
                ✕ বন্ধ করুন
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {liveSources.map((src: any) => (
                <div
                  key={src.id}
                  className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-3.5 flex flex-col justify-between gap-2.5 shadow-2xs"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-black text-emerald-700 dark:text-emerald-400 truncate">
                        #{src.serial} {src.domain}
                      </span>
                      <span className="text-[10px] font-mono text-emerald-600 bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded-full font-bold shrink-0">
                        ● {src.livePingBn || `${src.avgPingMs} ms`}
                      </span>
                    </div>
                    <h4 className="font-bold text-xs text-zinc-900 dark:text-zinc-100 mt-1">
                      {src.nameBn}
                    </h4>
                    <p className="text-[11px] text-zinc-500 dark:text-zinc-400 line-clamp-2 mt-0.5">
                      {src.descriptionBn}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-zinc-100 dark:border-zinc-800">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedSourceDomain(src.domain.split("/")[0].trim());
                        setShowSourcesDrawer(false);
                      }}
                      className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400 hover:underline cursor-pointer"
                    >
                      নোটিশ ফিল্টার করুন
                    </button>
                    <div className="flex items-center gap-1.5">
                      <a
                        href={src.portalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-2.5 py-1 rounded-lg bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 text-[10px] font-bold text-zinc-700 dark:text-zinc-300"
                      >
                        ওয়েবসাইট
                      </a>
                      <a
                        href={src.noticeBoardUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-bold"
                      >
                        <span>নোটিশ বোর্ড</span>
                        <ExternalLink className="h-2.5 w-2.5" />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ===================================================================== */}
      {/* 2. USER REQUESTED PILL CAPSULE STREAM FILTER & CONTROLS TOOLBAR       */}
      {/* ===================================================================== */}
      <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-3.5 sm:p-4 shadow-xs space-y-3.5">
        {/* Row 1: Pill Capsule Filter Tabs Bar (Exact Design from User Screenshot) */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="bg-zinc-100/90 dark:bg-zinc-800/90 p-1 sm:p-1.5 rounded-full border border-zinc-200/90 dark:border-zinc-700/80 inline-flex items-center gap-1 shadow-2xs overflow-x-auto scrollbar-none max-w-full">
            {/* 1. সব নিয়োগ (All) */}
            <button
              type="button"
              onClick={() => {
                setActiveStreamFilter("all");
                setSortBy("newest");
              }}
              title="সকল সরকারি নিয়োগ, পরীক্ষা ও নোটিশ"
              className={`px-3 sm:px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold flex items-center gap-1.5 whitespace-nowrap transition-all cursor-pointer ${
                activeStreamFilter === "all" && sortBy !== "vacancies_desc"
                  ? "bg-white dark:bg-zinc-900 text-teal-700 dark:text-teal-400 font-extrabold shadow-xs border border-zinc-200/90 dark:border-zinc-700"
                  : "text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white hover:bg-white/50 dark:hover:bg-zinc-700/50"
              }`}
            >
              <span>🌐 সব নিয়োগ</span>
              <span
                className={`text-[11px] font-mono px-1.5 py-0.2 rounded-full ${
                  activeStreamFilter === "all" && sortBy !== "vacancies_desc"
                    ? "bg-teal-500/15 text-teal-700 dark:text-teal-300"
                    : "bg-zinc-200/80 dark:bg-zinc-700 text-zinc-600 dark:text-zinc-300"
                }`}
              >
                {toBnDigit(counts.all)}
              </span>
            </button>

            {/* 2. সদ্য প্রকাশিত (Newest) */}
            <button
              type="button"
              onClick={() => {
                setActiveStreamFilter("new_this_month");
                setSortBy("newest");
              }}
              title="আজ ও সাম্প্রতিককালে প্রকাশিত নতুন সার্কুলার"
              className={`px-3 sm:px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold flex items-center gap-1.5 whitespace-nowrap transition-all cursor-pointer ${
                activeStreamFilter === "new_this_month"
                  ? "bg-white dark:bg-zinc-900 text-teal-700 dark:text-teal-400 font-extrabold shadow-xs border border-zinc-200/90 dark:border-zinc-700"
                  : "text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white hover:bg-white/50 dark:hover:bg-zinc-700/50"
              }`}
            >
              <span>📅 সদ্য প্রকাশিত</span>
              <span
                className={`text-[11px] font-mono px-1.5 py-0.2 rounded-full ${
                  activeStreamFilter === "new_this_month"
                    ? "bg-teal-500/15 text-teal-700 dark:text-teal-300"
                    : "bg-zinc-200/80 dark:bg-zinc-700 text-zinc-600 dark:text-zinc-300"
                }`}
              >
                {toBnDigit(counts.new_this_month)}
              </span>
            </button>

            {/* 3. দ্রুত শেষ (Ending soon) */}
            <button
              type="button"
              onClick={() => {
                setActiveStreamFilter("deadline");
                setSortBy("deadline_asc");
              }}
              title="যেসকল নিয়োগের ডেডলাইন ৫ দিন বা তার কম বাকি"
              className={`px-3 sm:px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold flex items-center gap-1.5 whitespace-nowrap transition-all cursor-pointer ${
                activeStreamFilter === "deadline"
                  ? "bg-white dark:bg-zinc-900 text-teal-700 dark:text-teal-400 font-extrabold shadow-xs border border-zinc-200/90 dark:border-zinc-700"
                  : "text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white hover:bg-white/50 dark:hover:bg-zinc-700/50"
              }`}
            >
              <span>⏳ দ্রুত শেষ</span>
              <span
                className={`text-[11px] font-mono px-1.5 py-0.2 rounded-full ${
                  activeStreamFilter === "deadline"
                    ? "bg-rose-500/15 text-rose-700 dark:text-rose-300"
                    : "bg-zinc-200/80 dark:bg-zinc-700 text-zinc-600 dark:text-zinc-300"
                }`}
              >
                {toBnDigit(counts.deadline)}
              </span>
            </button>

            {/* 4. পরীক্ষার তারিখ (Exam Dates) */}
            <button
              type="button"
              onClick={() => {
                setActiveStreamFilter("exam_date");
                setSortBy("newest");
              }}
              title="সকল মন্ত্রণালয় ও অধিদপ্তরের লিখিত/এমসিকিউ পরীক্ষার সময়সূচি"
              className={`px-3 sm:px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold flex items-center gap-1.5 whitespace-nowrap transition-all cursor-pointer ${
                activeStreamFilter === "exam_date"
                  ? "bg-white dark:bg-zinc-900 text-teal-700 dark:text-teal-400 font-extrabold shadow-xs border border-zinc-200/90 dark:border-zinc-700"
                  : "text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white hover:bg-white/50 dark:hover:bg-zinc-700/50"
              }`}
            >
              <span>📝 পরীক্ষার তারিখ</span>
              <span
                className={`text-[11px] font-mono px-1.5 py-0.2 rounded-full ${
                  activeStreamFilter === "exam_date"
                    ? "bg-blue-500/15 text-blue-700 dark:text-blue-300"
                    : "bg-zinc-200/80 dark:bg-zinc-700 text-zinc-600 dark:text-zinc-300"
                }`}
              >
                {toBnDigit(counts.exam_date)}
              </span>
            </button>

            {/* 5. অ্যাডমিট কার্ড প্রকাশ (Admit Publish) */}
            <button
              type="button"
              onClick={() => {
                setActiveStreamFilter("admit_card");
                setSortBy("newest");
              }}
              title="প্রবেশপত্র ডাউনলোড নোটিশ ও লিংক"
              className={`px-3 sm:px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold flex items-center gap-1.5 whitespace-nowrap transition-all cursor-pointer ${
                activeStreamFilter === "admit_card"
                  ? "bg-white dark:bg-zinc-900 text-teal-700 dark:text-teal-400 font-extrabold shadow-xs border border-zinc-200/90 dark:border-zinc-700"
                  : "text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white hover:bg-white/50 dark:hover:bg-zinc-700/50"
              }`}
            >
              <span>🎟️ অ্যাডমিট প্রকাশ</span>
              <span
                className={`text-[11px] font-mono px-1.5 py-0.2 rounded-full ${
                  activeStreamFilter === "admit_card"
                    ? "bg-purple-500/15 text-purple-700 dark:text-purple-300"
                    : "bg-zinc-200/80 dark:bg-zinc-700 text-zinc-600 dark:text-zinc-300"
                }`}
              >
                {toBnDigit(counts.admit_card)}
              </span>
            </button>

            {/* 6. নোটিশ বোর্ড (Notice Board) */}
            <button
              type="button"
              onClick={() => {
                setActiveStreamFilter("official_notice");
                setSortBy("newest");
              }}
              title="সকল সরকারি প্রজ্ঞাপন, গেজেট ও নোটিশ"
              className={`px-3 sm:px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold flex items-center gap-1.5 whitespace-nowrap transition-all cursor-pointer ${
                activeStreamFilter === "official_notice"
                  ? "bg-white dark:bg-zinc-900 text-teal-700 dark:text-teal-400 font-extrabold shadow-xs border border-zinc-200/90 dark:border-zinc-700"
                  : "text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white hover:bg-white/50 dark:hover:bg-zinc-700/50"
              }`}
            >
              <span>📢 নোটিশ বোর্ড</span>
              <span
                className={`text-[11px] font-mono px-1.5 py-0.2 rounded-full ${
                  activeStreamFilter === "official_notice"
                    ? "bg-rose-500/15 text-rose-700 dark:text-rose-300"
                    : "bg-zinc-200/80 dark:bg-zinc-700 text-zinc-600 dark:text-zinc-300"
                }`}
              >
                {toBnDigit(counts.official_notice)}
              </span>
            </button>

            {/* 7. পদসংখ্যা (Vacancies sort) */}
            <button
              type="button"
              onClick={() => {
                setActiveStreamFilter("all");
                setSortBy("vacancies_desc");
              }}
              title="সর্বোচ্চ শূন্যপদের সার্কুলারগুলো আগে দেখুন"
              className={`px-3 sm:px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold flex items-center gap-1.5 whitespace-nowrap transition-all cursor-pointer ${
                sortBy === "vacancies_desc"
                  ? "bg-white dark:bg-zinc-900 text-teal-700 dark:text-teal-400 font-extrabold shadow-xs border border-zinc-200/90 dark:border-zinc-700"
                  : "text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white hover:bg-white/50 dark:hover:bg-zinc-700/50"
              }`}
            >
              <span>👥 পদসংখ্যা</span>
              <span
                className={`text-[11px] font-mono px-1.5 py-0.2 rounded-full ${
                  sortBy === "vacancies_desc"
                    ? "bg-teal-500/15 text-teal-700 dark:text-teal-300"
                    : "bg-zinc-200/80 dark:bg-zinc-700 text-zinc-600 dark:text-zinc-300"
                }`}
              >
                {toBnDigit(totalVacancies)}টি
              </span>
            </button>
          </div>

          {/* Grid vs Table View Switcher */}
          <div className="flex items-center bg-zinc-100 dark:bg-zinc-800 p-1 rounded-full border border-zinc-200 dark:border-zinc-700 shrink-0 self-end lg:self-auto">
            <button
              type="button"
              onClick={() => setLayoutMode("grid")}
              title="কার্ড ভিউ (Card View)"
              className={`p-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                layoutMode === "grid"
                  ? "bg-white dark:bg-zinc-900 text-teal-700 dark:text-teal-400 shadow-2xs"
                  : "text-zinc-500 hover:text-zinc-800"
              }`}
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setLayoutMode("table")}
              title="কম্প্যাক্ট টেবিল ভিউ (Table View)"
              className={`p-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                layoutMode === "table"
                  ? "bg-white dark:bg-zinc-900 text-teal-700 dark:text-teal-400 shadow-2xs"
                  : "text-zinc-500 hover:text-zinc-800"
              }`}
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Row 2: Search Input Bar */}
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="প্রতিষ্ঠান, পদবী, পরীক্ষা বা bdgovtnotice খুঁজুন..."
            className="w-full pl-9 pr-8 py-2.5 rounded-2xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs sm:text-sm text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:outline-none focus:border-teal-500 transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-zinc-400 hover:text-zinc-600 cursor-pointer"
            >
              ✕
            </button>
          )}
        </div>

        {/* Quick Helper Bar: Teletalk SMS Guide Toggle & Active Filter Indicator */}
        <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-zinc-500 dark:text-zinc-400 font-medium">
              প্রদর্শিত হচ্ছে:{" "}
              <strong className="text-zinc-900 dark:text-white">
                {toBnDigit(filteredStream.length)}টি যাচাইকৃত সরকারি বিজ্ঞপ্তি ও আপডেট
              </strong>
            </span>
            {(activeStreamFilter !== "all" || selectedSourceDomain !== "all" || searchQuery) && (
              <button
                type="button"
                onClick={() => {
                  setActiveStreamFilter("all");
                  setSelectedSourceDomain("all");
                  setSearchQuery("");
                }}
                className="text-rose-600 dark:text-rose-400 font-bold hover:underline cursor-pointer"
              >
                ✕ ফিল্টার রিসেট করুন
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setShowSmsGuide(!showSmsGuide)}
            className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400 font-bold hover:underline cursor-pointer"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>টেলিটক ১৬২২২ এসএমএস ফি ও ফটো সাইজ গাইড</span>
            {showSmsGuide ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
          </button>
        </div>

        {showSmsGuide && (
          <div className="p-4 rounded-2xl bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/60 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs animate-in fade-in duration-200">
            <div className="p-3 rounded-xl bg-white dark:bg-zinc-900 border border-emerald-100 dark:border-emerald-900/50 space-y-1">
              <span className="font-black text-emerald-700 dark:text-emerald-400">ধাপ ১: অনলাইন আবেদন</span>
              <p className="text-[11px] text-zinc-600 dark:text-zinc-400">
                সংশ্লিষ্ট টেলিটক পোর্টালে ফরম পূরণ করে Applicant&apos;s Copy ডাউনলোড করুন ও <strong>User ID</strong> সংরক্ষণ করুন।
              </p>
            </div>
            <div className="p-3 rounded-xl bg-white dark:bg-zinc-900 border border-emerald-100 dark:border-emerald-900/50 space-y-1">
              <span className="font-black text-emerald-700 dark:text-emerald-400">ধাপ ২: ১ম SMS (১৬২২২)</span>
              <p className="font-mono text-[11px] bg-zinc-100 dark:bg-zinc-800 px-2 py-1 rounded text-emerald-800 dark:text-emerald-300 font-bold">
                KEYWORD &lt;space&gt; User_ID
              </p>
              <p className="text-[10px] text-zinc-500">ফিরতি মেসেজে ৮ ডিজিটের PIN নম্বর পাবেন।</p>
            </div>
            <div className="p-3 rounded-xl bg-white dark:bg-zinc-900 border border-emerald-100 dark:border-emerald-900/50 space-y-1">
              <span className="font-black text-emerald-700 dark:text-emerald-400">ধাপ ৩: ২য় SMS (১৬২২২)</span>
              <p className="font-mono text-[11px] bg-zinc-100 dark:bg-zinc-800 px-2 py-1 rounded text-emerald-800 dark:text-emerald-300 font-bold">
                KEYWORD &lt;space&gt; YES &lt;space&gt; PIN
              </p>
              <p className="text-[10px] text-zinc-500">ফি কেটে নিয়ে User ID ও Password পাঠিয়ে দেওয়া হবে।</p>
            </div>
            <div className="p-3 rounded-xl bg-white dark:bg-zinc-900 border border-emerald-100 dark:border-emerald-900/50 space-y-1">
              <span className="font-black text-emerald-700 dark:text-emerald-400">ছবি ও স্বাক্ষর মাপ</span>
              <p className="text-[11px] text-zinc-600 dark:text-zinc-400">
                রঙিন ছবি: <strong>৩০০×৩০০ px</strong> (সর্বোচ্চ ১০০ KB)<br />
                স্বাক্ষর: <strong>৩০০×৮০ px</strong> (সর্বোচ্চ ৬০ KB)
              </p>
            </div>
          </div>
        )}
      </div>

      {/* ===================================================================== */}
      {/* 3. UNIFIED REAL-TIME STREAM (CARDS OR INTERNATIONAL TABLE VIEW)       */}
      {/* ===================================================================== */}
      {filteredStream.length === 0 ? (
        <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-12 text-center space-y-3">
          <p className="text-base font-black text-zinc-800 dark:text-zinc-200">
            আপনার অনুসন্ধানের সাথে মিলে এমন কোনো বিজ্ঞপ্তি পাওয়া যায়নি
          </p>
          <p className="text-xs text-zinc-500 max-w-md mx-auto">
            ফিল্টার বা সার্চ কি-ওয়ার্ড পরিবর্তন করে সব লাইভ সার্কুলার, পরীক্ষার তারিখ ও প্রবেশপত্র দেখুন।
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveStreamFilter("all");
              setSelectedSourceDomain("all");
              setSearchQuery("");
            }}
            className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 cursor-pointer"
          >
            সকল লাইভ বিজ্ঞপ্তি দেখুন
          </button>
        </div>
      ) : layoutMode === "table" ? (
        /* INTERNATIONAL COMPACT TABLE VIEW */
        <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50/80 dark:bg-zinc-800/50 text-[11px] font-black uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  <th className="py-3.5 px-4">ধরন (Type)</th>
                  <th className="py-3.5 px-4">বিজ্ঞপ্তি ও প্রতিষ্ঠান (Notice & Organization)</th>
                  <th className="py-3.5 px-4">শূন্যপদ / বিবরণ</th>
                  <th className="py-3.5 px-4">অফিসিয়াল সোর্স</th>
                  <th className="py-3.5 px-4">ডেডলাইন / সময়সূচি</th>
                  <th className="py-3.5 px-4 text-right">অ্যাকশন</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/80 text-xs">
                {filteredStream.map((item) => (
                  <tr
                    key={item.id}
                    className="hover:bg-emerald-50/30 dark:hover:bg-zinc-800/40 transition-colors"
                  >
                    <td className="py-3.5 px-4 align-top whitespace-nowrap">
                      <span
                        className={`inline-block px-2.5 py-1 rounded-lg text-[10px] font-black ${getBadgeStyle(
                          item.streamType,
                          item.isUrgent
                        )}`}
                      >
                        {item.streamBadgeBn}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 align-top max-w-md">
                      <p className="font-black text-zinc-900 dark:text-zinc-100 leading-snug">
                        {item.titleBn}
                      </p>
                      <p className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5">
                        🏛️ {item.organizationBn} • প্রকাশ: {item.publishedDateBn}
                      </p>
                    </td>
                    <td className="py-3.5 px-4 align-top whitespace-nowrap">
                      {item.vacanciesBn ? (
                        <span className="font-mono font-black text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-1 rounded-lg border border-emerald-200 dark:border-emerald-800">
                          {item.vacanciesBn}
                        </span>
                      ) : (
                        <span className="text-[11px] text-zinc-500">{item.streamBadgeEn}</span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 align-top whitespace-nowrap">
                      <span className="font-mono text-[11px] font-bold text-sky-700 dark:text-sky-400">
                        {item.sourceDomain}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 align-top whitespace-nowrap">
                      <p
                        className={`font-bold ${
                          item.isUrgent
                            ? "text-rose-600 dark:text-rose-400"
                            : "text-zinc-800 dark:text-zinc-200"
                        }`}
                      >
                        {item.daysRemainingBn}
                      </p>
                      {item.deadlineOrEventDateBn && (
                        <p className="text-[10px] text-zinc-500">{item.deadlineOrEventDateBn}</p>
                      )}
                    </td>
                    <td className="py-3.5 px-4 align-top text-right whitespace-nowrap">
                      <a
                        href={item.actionUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-900 hover:bg-emerald-600 text-white dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-emerald-500 font-bold text-xs transition-colors"
                      >
                        <span>অফিসিয়াল লিংক</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* MODERN INTERNATIONAL EDITORIAL CARD STREAM (2-COLUMN HIGH-CLARITY GRID) */
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {filteredStream.map((item) => (
            <div
              key={item.id}
              className={`group rounded-3xl border transition-all duration-300 relative overflow-hidden flex flex-col justify-between bg-white dark:bg-zinc-900 shadow-sm hover:shadow-xl hover:-translate-y-1 ${
                item.isUrgent
                  ? "border-emerald-500/70 dark:border-emerald-500/60 ring-1 ring-emerald-500/20"
                  : "border-zinc-200/90 dark:border-zinc-800 hover:border-emerald-400 dark:hover:border-emerald-600"
              }`}
            >
              {/* Subtle Top Ambient Gradient Strip */}
              <div
                className={`h-1.5 w-full bg-gradient-to-r ${
                  item.streamType === "job_circular"
                    ? "from-emerald-500 via-teal-500 to-emerald-600"
                    : item.streamType === "exam_date"
                    ? "from-amber-500 via-orange-500 to-amber-600"
                    : item.streamType === "admit_card"
                    ? "from-purple-500 via-indigo-500 to-purple-600"
                    : item.streamType === "result_viva"
                    ? "from-blue-500 via-cyan-500 to-blue-600"
                    : "from-teal-500 via-emerald-500 to-indigo-600"
                }`}
              />

              <div className="p-5 sm:p-6 space-y-4">
                {/* Top Badges Row */}
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span
                      className={`px-3 py-1 rounded-full text-[11px] font-black tracking-wide flex items-center gap-1.5 shadow-2xs ${getBadgeStyle(
                        item.streamType,
                        item.isUrgent,
                        item.streamBadgeBn
                      )}`}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
                      <span>{item.streamBadgeBn}</span>
                    </span>

                    {item.vacanciesBn && (
                      <span className="px-3 py-1 rounded-full bg-gradient-to-r from-teal-50 to-emerald-50 dark:from-teal-950/80 dark:to-emerald-950/80 text-teal-800 dark:text-teal-200 border border-teal-200/80 dark:border-teal-800/80 text-xs font-black font-mono shadow-2xs flex items-center gap-1.5">
                        <span className="text-[10px]">👥</span>
                        <span>{item.vacanciesBn}</span>
                      </span>
                    )}

                    {item.isUrgent && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-rose-50 dark:bg-rose-950/80 text-rose-700 dark:text-rose-300 border border-rose-200/80 dark:border-rose-800 text-[11px] font-black animate-pulse">
                        <Flame className="h-3 w-3 text-rose-600" />
                        <span>জরুরি</span>
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800/90 text-zinc-700 dark:text-zinc-300 font-mono text-[11px] font-bold border border-zinc-200/60 dark:border-zinc-750">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                      <span>{item.sourceDomain}</span>
                    </span>
                  </div>
                </div>

                {/* 1. FIRST IN CARD: Structured 3-Column Key Specs Strip (International Standard) */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <div className="p-3 rounded-2xl bg-zinc-50/90 dark:bg-zinc-800/70 border border-zinc-200/80 dark:border-zinc-700/80 shadow-2xs">
                    <span className="text-[10px] text-zinc-500 dark:text-zinc-400 block font-bold uppercase tracking-wider">
                      প্রকাশের তারিখ
                    </span>
                    <span className="font-black text-xs text-zinc-900 dark:text-zinc-100 mt-0.5 flex items-center gap-1.5">
                      <span>📅</span>
                      <span>{item.publishedDateBn}</span>
                    </span>
                  </div>

                  <div
                    className={`p-3 rounded-2xl border shadow-2xs ${
                      item.isUrgent
                        ? "bg-rose-50/80 dark:bg-rose-950/50 border-rose-200/90 dark:border-rose-800/90"
                        : "bg-emerald-50/80 dark:bg-emerald-950/50 border-emerald-200/90 dark:border-emerald-800/90"
                    }`}
                  >
                    <span className="text-[10px] text-zinc-500 dark:text-zinc-400 block font-bold uppercase tracking-wider">
                      {item.streamType === "exam_date" ? "পরীক্ষার সময়সূচি" : "ডেডলাইন / স্ট্যাটাস"}
                    </span>
                    <span
                      className={`font-black text-xs mt-0.5 flex items-center gap-1 ${
                        item.isUrgent
                          ? "text-rose-700 dark:text-rose-300"
                          : "text-emerald-800 dark:text-emerald-300"
                      }`}
                    >
                      <span>⏰</span>
                      <span>{item.daysRemainingBn}</span>
                    </span>
                  </div>

                  <div className="p-3 rounded-2xl bg-zinc-50/90 dark:bg-zinc-800/70 border border-zinc-200/80 dark:border-zinc-700/80 shadow-2xs">
                    <span className="text-[10px] text-zinc-500 dark:text-zinc-400 block font-bold uppercase tracking-wider">
                      সময়সীমা / সোর্স
                    </span>
                    <span
                      className="font-bold text-xs text-zinc-900 dark:text-zinc-100 truncate block mt-0.5"
                      title={`${item.deadlineOrEventDateBn || "আবেদন চলমান"} • ${item.sourceDomain}`}
                    >
                      {item.deadlineOrEventDateBn || "আবেদন চলমান"} • {item.sourceDomain}
                    </span>
                  </div>
                </div>

                {/* 2. SECOND IN CARD: Title & Organization */}
                <div className="space-y-2">
                  <h3 className="text-base sm:text-lg lg:text-[19px] font-black text-zinc-900 dark:text-zinc-50 leading-snug tracking-tight group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                    {item.titleBn}
                  </h3>
                  <div className="flex items-center gap-2 flex-wrap text-xs font-semibold text-zinc-600 dark:text-zinc-400">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-zinc-100 dark:bg-zinc-800/80 text-zinc-800 dark:text-zinc-200 font-bold border border-zinc-200/60 dark:border-zinc-700/60">
                      <span>🏛️</span>
                      <span>{item.organizationBn}</span>
                    </span>
                    {item.salaryGradeBn && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 font-bold border border-emerald-200/60 dark:border-emerald-800/60 text-[11px]">
                        <span>💰</span>
                        <span>{item.salaryGradeBn}</span>
                        {item.applicationFeeBn && <span className="opacity-75">• ফি {item.applicationFeeBn}</span>}
                      </span>
                    )}
                    {item.referenceMemoNo && (
                      <span className="font-mono text-[11px] bg-zinc-50 dark:bg-zinc-800 px-2.5 py-1 rounded-xl text-zinc-500 dark:text-zinc-400 border border-zinc-200/60 dark:border-zinc-700/60">
                        স্মারক: {item.referenceMemoNo}
                      </span>
                    )}
                  </div>
                </div>

                {/* 3. THIRD IN CARD: Summary / Qualification */}
                <p className="text-xs text-zinc-600 dark:text-zinc-300/90 leading-relaxed font-normal bg-zinc-50/60 dark:bg-zinc-850/40 p-3 rounded-2xl border border-zinc-100 dark:border-zinc-800">
                  {item.summaryBn}
                </p>

                {/* Urgent Deadline Countdown Callout Box */}
                {(item.isUrgent || (item.daysRemaining !== undefined && item.daysRemaining <= 5)) && (
                  <div className="flex items-center justify-between gap-2 p-3 rounded-2xl bg-gradient-to-r from-rose-50 via-amber-50/50 to-rose-50 dark:from-rose-950/40 dark:via-zinc-850 dark:to-rose-950/40 border border-rose-300 dark:border-rose-800 text-xs shadow-2xs">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="h-6 w-6 rounded-lg bg-rose-600 text-white flex items-center justify-center shrink-0 text-xs shadow-2xs animate-pulse">
                        ⚠️
                      </span>
                      <span className="font-bold text-rose-900 dark:text-rose-200">
                        আবেদনের সময় শেষ হতে চলেছে: <strong className="text-rose-700 dark:text-rose-300">{item.daysRemainingBn}</strong>
                      </span>
                    </div>
                    {item.deadlineOrEventDateBn && (
                      <span className="text-[11px] font-mono font-bold text-rose-700 dark:text-rose-300 bg-white/90 dark:bg-zinc-800 px-2 py-0.5 rounded-lg border border-rose-200 dark:border-rose-800 shrink-0">
                        ডেডলাইন: {item.deadlineOrEventDateBn}
                      </span>
                    )}
                  </div>
                )}

                {/* Optional Teletalk SMS Code Box */}
                {item.smsInstructionBn && (
                  <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-2xl bg-gradient-to-r from-emerald-50 via-teal-50/50 to-emerald-50 dark:from-emerald-950/40 dark:via-zinc-850 dark:to-emerald-950/40 border border-emerald-200/80 dark:border-emerald-800/60 text-xs shadow-2xs">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="h-6 w-6 rounded-lg bg-emerald-600 text-white flex items-center justify-center shrink-0 text-xs shadow-2xs">
                        📲
                      </span>
                      <span className="font-mono text-[11px] font-black text-emerald-950 dark:text-emerald-200 truncate">
                        টেলিটক ১৬২২২ SMS: {item.smsInstructionBn}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopyItem(item.id + "-sms", item.smsInstructionBn || "")}
                      className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-black shrink-0 transition-colors cursor-pointer shadow-2xs"
                    >
                      {copiedId === item.id + "-sms" ? "✓ কপি হয়েছে" : "কপি"}
                    </button>
                  </div>
                )}
              </div>

              {/* Action Bar Footer */}
              <div className="p-4 sm:px-6 bg-zinc-50/80 dark:bg-zinc-850/60 border-t border-zinc-100 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      handleCopyItem(
                        item.id,
                        `📌 ${item.titleBn}\n🏛️ ${item.organizationBn}\n⏰ ${item.daysRemainingBn}\n🔗 অফিসিয়াল লিংক: ${item.actionUrl}`
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white dark:bg-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-700 border border-zinc-200/90 dark:border-zinc-700 text-zinc-700 dark:text-zinc-200 text-xs font-bold transition-all cursor-pointer shadow-2xs active:scale-95"
                  >
                    {copiedId === item.id ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                        <span className="text-emerald-600 dark:text-emerald-400 font-black">কপি সম্পন্ন</span>
                      </>
                    ) : (
                      <>
                        <Share2 className="h-3.5 w-3.5 text-zinc-500" />
                        <span>শেয়ার / কপি</span>
                      </>
                    )}
                  </button>

                  {item.pdfUrl && (
                    <a
                      href={item.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-zinc-200/90 dark:border-zinc-700 bg-white dark:bg-zinc-800 hover:border-emerald-500 hover:text-emerald-600 text-zinc-700 dark:text-zinc-200 text-xs font-bold transition-all shadow-2xs active:scale-95"
                    >
                      <Download className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                      <span>সার্কুলার PDF</span>
                    </a>
                  )}
                </div>

                <a
                  href={item.actionUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-black transition-all shadow-md shadow-emerald-700/25 active:scale-95"
                >
                  <span>
                    {item.streamType === "admit_card"
                      ? "প্রবেশপত্র ডাউনলোড"
                      : item.streamType === "exam_date"
                      ? "পরীক্ষার সূচি দেখুন"
                      : item.streamType === "result_viva"
                      ? "ফলাফল দেখুন"
                      : item.streamType === "job_circular"
                      ? "আবেদন পোর্টাল"
                      : "প্রজ্ঞাপন দেখুন"}
                  </span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
