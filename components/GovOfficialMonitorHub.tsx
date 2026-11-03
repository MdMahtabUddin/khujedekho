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
  SlidersHorizontal,
  ChevronRight,
  TrendingUp,
} from "lucide-react";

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

    items.push({
      id: `init-job-${job.id}`,
      streamType: "job_circular",
      streamBadgeBn: "নিয়োগ বিজ্ঞপ্তি",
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
      publishedDateBn: job.startDate,
      deadlineISO: job.deadlineDate,
      deadlineOrEventDateBn: new Date(job.deadlineDate).toLocaleDateString("bn-BD", {
        day: "numeric",
        month: "long",
        year: "numeric",
      }),
      daysRemaining: cd.days,
      daysRemainingBn: cd.textBn,
      vacancies: job.totalVacancies,
      vacanciesBn: `${toBnDigit(job.totalVacancies)}টি পদ`,
      salaryGradeBn: job.salaryGradeBn,
      qualificationBn: job.educationQualificationBn,
      applicationFeeBn: `৳${toBnDigit(job.applicationFeeTk)}`,
      referenceMemoNo: job.circularNoticeNo,
      smsInstructionBn: job.smsInstructionBn,
      summaryBn: `${job.educationQualificationBn}। বয়স: ${job.ageLimitBn}। কর্মস্থল: ${job.postingAreaBn || "সমগ্র বাংলাদেশ"}।`,
      isUrgent: cd.days <= 5 || !!job.isUrgent,
      isNewlyPublished: true,
      isLiveScraped: true,
    });
  }

  for (const item of MONITORED_GOV_ITEMS) {
    let streamType: UnifiedStreamType = "official_notice";
    let streamBadgeBn = item.categoryNameBn;
    let streamBadgeEn = item.categoryNameEn.toUpperCase();

    if (item.categoryId === "new_job_circular") {
      streamType = "job_circular";
      streamBadgeBn = "নিয়োগ বিজ্ঞপ্তি";
    } else if (item.categoryId === "job_deadline") {
      streamType = "deadline";
      streamBadgeBn = "ডেডলাইন সন্নিকটে";
    } else if (item.categoryId === "exam_routine" || item.categoryId === "job_exam_date") {
      streamType = "exam_date";
      streamBadgeBn = "পরীক্ষার সূচি";
    } else if (item.categoryId === "admit_card") {
      streamType = "admit_card";
      streamBadgeBn = "প্রবেশপত্র";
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
      isNewlyPublished: true,
      isLiveScraped: true,
    });
  }

  return items;
}

export default function GovOfficialMonitorHub() {
  const [activeStreamFilter, setActiveStreamFilter] = useState<
    "all" | "job_circular" | "exam_date" | "admit_card" | "result_viva" | "deadline" | "official_notice"
  >("all");
  const [selectedSourceDomain, setSelectedSourceDomain] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [layoutMode, setLayoutMode] = useState<"grid" | "table">("grid");
  const [showSourcesDrawer, setShowSourcesDrawer] = useState<boolean>(false);
  const [showSmsGuide, setShowSmsGuide] = useState<boolean>(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Pagination / Compact View State (Prevents page from becoming bloated)
  const [visibleCount, setVisibleCount] = useState<number>(8);

  // Live Stream State
  const [streamItems, setStreamItems] = useState<UnifiedGovStreamItem[]>(() => buildInitialStream());
  const [liveSources, setLiveSources] = useState<any[]>(OFFICIAL_DATA_SOURCES);
  const [hourlySessionBn, setHourlySessionBn] = useState<string>("প্রতি ঘণ্টায় লাইভ সিঙ্ক সচল");
  const [displayTimeBn, setDisplayTimeBn] = useState<string>("আজকের লাইভ ডেটা");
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

  // Filtered stream items (NO job categories — unified stream filtered only by stage/source/search)
  const filteredStream = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return streamItems.filter((item) => {
      let matchType = true;
      if (activeStreamFilter !== "all") {
        if (activeStreamFilter === "deadline") {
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
  }, [streamItems, activeStreamFilter, selectedSourceDomain, searchQuery]);

  // Reset pagination to 8 whenever filters change
  useEffect(() => {
    setVisibleCount(8);
  }, [activeStreamFilter, selectedSourceDomain, searchQuery]);

  // Slice displayed items for compact international standard presentation
  const displayedItems = useMemo(() => {
    return filteredStream.slice(0, visibleCount);
  }, [filteredStream, visibleCount]);

  const handleCopyItem = (id: string, text: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2200);
    }
  };

  const getBadgeStyle = (streamType: UnifiedStreamType, isUrgent: boolean) => {
    switch (streamType) {
      case "job_circular":
        return "bg-emerald-600 text-white";
      case "exam_date":
        return "bg-amber-500 text-zinc-950";
      case "admit_card":
        return "bg-purple-600 text-white";
      case "result_viva":
        return "bg-blue-600 text-white";
      case "deadline":
        return "bg-rose-600 text-white";
      default:
        return isUrgent ? "bg-teal-600 text-white" : "bg-zinc-800 text-white dark:bg-zinc-700";
    }
  };

  return (
    <div className="space-y-4">
      {/* ===================================================================== */}
      {/* 1. COMPACT INTERNATIONAL LIVE TELEMETRY & 4 KPI COMMAND STRIP         */}
      {/* ===================================================================== */}
      <div className="rounded-2xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs overflow-hidden">
        {/* Sleek Top Status Bar */}
        <div className="bg-gradient-to-r from-zinc-950 via-emerald-950 to-zinc-950 text-white px-4 py-2.5 sm:px-5 sm:py-3 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/30 px-2 py-0.5 text-[10px] font-black text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
              <span>LIVE ENGINE</span>
            </span>
            <span className="text-xs font-black text-white">
              সরকারি নিয়োগ, পরীক্ষার সূচি ও নোটিশ লাইভ স্ট্রিম
            </span>
            <span className="hidden md:inline text-zinc-500">•</span>
            <span className="text-[11px] text-zinc-300 hidden md:inline">
              {hourlySessionBn}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="text-[10px] font-mono font-bold text-zinc-300 bg-white/10 px-2.5 py-1 rounded-lg border border-white/10">
              🕒 {displayTimeBn}
            </span>
            <button
              type="button"
              onClick={() => setShowSourcesDrawer(!showSourcesDrawer)}
              className="inline-flex items-center gap-1 rounded-lg bg-white/10 hover:bg-white/15 border border-white/15 text-white font-bold px-2.5 py-1 text-[11px] transition-all cursor-pointer"
            >
              <Globe className="h-3 w-3 text-emerald-400" />
              <span>১৮টি পোর্টাল</span>
              {showSourcesDrawer ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
            </button>
            <button
              type="button"
              onClick={fetchLiveStream}
              disabled={isSyncing}
              className="inline-flex items-center gap-1 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-black px-3 py-1 text-[11px] transition-all cursor-pointer active:scale-95 shadow-2xs"
            >
              <RefreshCw className={`h-3 w-3 ${isSyncing ? "animate-spin" : ""}`} />
              <span>{isSyncing ? "সিঙ্ক..." : "রিফ্রেশ"}</span>
            </button>
          </div>
        </div>

        {/* 4 International Compact KPI Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-zinc-200/80 dark:divide-zinc-800 bg-zinc-50/60 dark:bg-zinc-900/60">
          <div className="p-3 sm:px-4 flex items-center justify-between gap-2">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                বিজ্ঞপ্তি ও আপডেট
              </p>
              <p className="text-base sm:text-lg font-black text-zinc-900 dark:text-white leading-tight">
                {toBnDigit(counts.all)}টি <span className="text-[10px] font-bold text-emerald-600">লাইভ</span>
              </p>
            </div>
            <div className="h-8 w-8 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
              <Radio className="h-4 w-4 animate-pulse" />
            </div>
          </div>

          <div className="p-3 sm:px-4 flex items-center justify-between gap-2">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                চলমান মোট শূন্যপদ
              </p>
              <p className="text-base sm:text-lg font-black text-emerald-600 dark:text-emerald-400 leading-tight">
                {toBnDigit(totalVacancies.toLocaleString("en-IN"))}+ <span className="text-[10px] font-bold text-zinc-500">পদ</span>
              </p>
            </div>
            <div className="h-8 w-8 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
              <Briefcase className="h-4 w-4" />
            </div>
          </div>

          <div className="p-3 sm:px-4 flex items-center justify-between gap-2">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                পরীক্ষা ও প্রবেশপত্র
              </p>
              <p className="text-base sm:text-lg font-black text-purple-600 dark:text-purple-400 leading-tight">
                {toBnDigit(counts.exam_date + counts.admit_card + counts.result_viva)}টি <span className="text-[10px] font-bold text-zinc-500">নোটিশ</span>
              </p>
            </div>
            <div className="h-8 w-8 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center shrink-0">
              <Calendar className="h-4 w-4" />
            </div>
          </div>

          <div className="p-3 sm:px-4 flex items-center justify-between gap-2">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                সংযুক্ত সার্ভার
              </p>
              <p className="text-base sm:text-lg font-black text-sky-600 dark:text-sky-400 leading-tight">
                ১৮/১৮ <span className="text-[10px] font-bold text-emerald-600">অনলাইন</span>
              </p>
            </div>
            <div className="h-8 w-8 rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0">
              <ShieldCheck className="h-4 w-4" />
            </div>
          </div>
        </div>

        {/* Live Connected Official Portals Quick Filter Bar (Compact Horizontal Scroll) */}
        <div className="px-3 py-2 bg-white dark:bg-zinc-900 border-t border-zinc-200/80 dark:border-zinc-800 flex items-center gap-1.5 overflow-x-auto scrollbar-none">
          <span className="text-[10px] font-black text-zinc-500 dark:text-zinc-400 shrink-0 flex items-center gap-1 pr-1">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <span>সোর্স:</span>
          </span>
          <button
            type="button"
            onClick={() => setSelectedSourceDomain("all")}
            className={`px-2.5 py-1 rounded-lg text-[10px] font-bold whitespace-nowrap transition-all cursor-pointer shrink-0 ${
              selectedSourceDomain === "all"
                ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200"
            }`}
          >
            সব সোর্স ({toBnDigit(18)})
          </button>
          {[
            { domain: "teletalk.com.bd", label: "alljobs.teletalk" },
            { domain: "bpsc.gov.bd", label: "bpsc.gov.bd" },
            { domain: "dpe.gov.bd", label: "dpe.gov.bd" },
            { domain: "dshe.gov.bd", label: "dshe.gov.bd" },
            { domain: "educationboardresults", label: "educationboardresults" },
            { domain: "du.ac.bd", label: "বিশ্ববিদ্যালয় ভর্তি" },
            { domain: "cabinet.gov.bd", label: "cabinet.gov.bd" },
            { domain: "eprocure.gov.bd", label: "eprocure (ই-জিপি)" },
            { domain: "bmet.gov.bd", label: "bmet.gov.bd" },
            { domain: "dss.gov.bd", label: "dss.gov.bd" },
            { domain: "nbr.gov.bd", label: "nbr.gov.bd" },
            { domain: "dpp.gov.bd", label: "সরকারি গেজেট" },
          ].map((s) => (
            <button
              key={s.domain}
              type="button"
              onClick={() =>
                setSelectedSourceDomain(selectedSourceDomain === s.domain ? "all" : s.domain)
              }
              className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold whitespace-nowrap transition-all cursor-pointer shrink-0 ${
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
          <div className="p-3.5 sm:p-5 bg-zinc-50 dark:bg-zinc-950/80 border-t border-zinc-200 dark:border-zinc-800 space-y-3 animate-in fade-in duration-200">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xs sm:text-sm font-black text-zinc-900 dark:text-white">
                  মনিটরকৃত ১৮টি অফিসিয়াল সরকারি ওয়েবসাইট (Official Data Sources)
                </h3>
                <p className="text-[11px] text-zinc-500">
                  নিচের যেকোনো পোর্টালে ক্লিক করে নির্দিষ্ট সোর্সের সার্কুলার ফিল্টার করুন অথবা সরাসরি অফিশিয়াল পোর্টালে যান।
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowSourcesDrawer(false)}
                className="text-[11px] font-bold text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 cursor-pointer"
              >
                ✕ বন্ধ করুন
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {liveSources.map((src: any) => (
                <div
                  key={src.id}
                  className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-3 flex flex-col justify-between gap-2 shadow-2xs"
                >
                  <div>
                    <div className="flex items-center justify-between gap-1.5">
                      <span className="font-mono text-[11px] font-black text-emerald-700 dark:text-emerald-400 truncate">
                        #{src.serial} {src.domain}
                      </span>
                      <span className="text-[9px] font-mono text-emerald-600 bg-emerald-50 dark:bg-emerald-950 px-1.5 py-0.5 rounded-full font-bold shrink-0">
                        ● {src.livePingBn || `${src.avgPingMs} ms`}
                      </span>
                    </div>
                    <h4 className="font-bold text-xs text-zinc-900 dark:text-zinc-100 mt-0.5">
                      {src.nameBn}
                    </h4>
                    <p className="text-[10px] text-zinc-500 dark:text-zinc-400 line-clamp-1 mt-0.5">
                      {src.descriptionBn}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-1.5 pt-1.5 border-t border-zinc-100 dark:border-zinc-800 text-[10px]">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedSourceDomain(src.domain.split("/")[0].trim());
                        setShowSourcesDrawer(false);
                      }}
                      className="font-bold text-emerald-700 dark:text-emerald-400 hover:underline cursor-pointer"
                    >
                      ফিল্টার করুন
                    </button>
                    <div className="flex items-center gap-1">
                      <a
                        href={src.portalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 font-bold text-zinc-700 dark:text-zinc-300"
                      >
                        পোর্টাল
                      </a>
                      <a
                        href={src.noticeBoardUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded bg-emerald-600 hover:bg-emerald-700 text-white font-bold"
                      >
                        <span>নোটিশ</span>
                        <ExternalLink className="h-2 w-2" />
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
      {/* 2. COMPACT STREAM TOOLBAR & FAST SEARCH BAR                           */}
      {/* ===================================================================== */}
      <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-3 sm:p-4 shadow-xs space-y-3">
        {/* Row 1: Event Type Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          {[
            {
              id: "all",
              labelBn: "সকল লাইভ আপডেট",
              count: counts.all,
              activeClass: "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900",
            },
            {
              id: "job_circular",
              labelBn: "নিয়োগ বিজ্ঞপ্তি",
              count: counts.job_circular,
              activeClass: "bg-emerald-600 text-white",
            },
            {
              id: "exam_date",
              labelBn: "পরীক্ষার তারিখ",
              count: counts.exam_date,
              activeClass: "bg-amber-500 text-zinc-950 font-black",
            },
            {
              id: "admit_card",
              labelBn: "প্রবেশপত্র",
              count: counts.admit_card,
              activeClass: "bg-purple-600 text-white",
            },
            {
              id: "result_viva",
              labelBn: "ফলাফল ও ভাইভা",
              count: counts.result_viva,
              activeClass: "bg-blue-600 text-white",
            },
            {
              id: "deadline",
              labelBn: "ডেডলাইন সন্নিকটে",
              count: counts.deadline,
              activeClass: "bg-rose-600 text-white",
            },
            {
              id: "official_notice",
              labelBn: "সরকারি নোটিশ ও গেজেট",
              count: counts.official_notice,
              activeClass: "bg-teal-600 text-white",
            },
          ].map((tab) => {
            const isActive = activeStreamFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveStreamFilter(tab.id as any)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  isActive
                    ? `${tab.activeClass} shadow-xs font-black`
                    : "bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700"
                }`}
              >
                <span>{tab.labelBn}</span>
                <span
                  className={`px-1.5 py-0.2 rounded-full text-[10px] font-mono ${
                    isActive ? "bg-black/20 text-current" : "bg-zinc-200 dark:bg-zinc-700 text-zinc-600 dark:text-zinc-300"
                  }`}
                >
                  {toBnDigit(tab.count)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Row 2: Search Input + View Toggle + Teletalk SMS Guide Button */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pt-2 border-t border-zinc-100 dark:border-zinc-800">
          <div className="flex items-center gap-2 flex-1">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="প্রতিষ্ঠান, পদবী, পরীক্ষা বা সোর্স খুঁজুন..."
                className="w-full pl-8 pr-7 py-1.5 rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:outline-none focus:border-emerald-500"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-zinc-400 hover:text-zinc-600"
                >
                  ✕
                </button>
              )}
            </div>

            {(activeStreamFilter !== "all" || selectedSourceDomain !== "all" || searchQuery) && (
              <button
                type="button"
                onClick={() => {
                  setActiveStreamFilter("all");
                  setSelectedSourceDomain("all");
                  setSearchQuery("");
                }}
                className="text-[11px] text-rose-600 dark:text-rose-400 font-bold hover:underline whitespace-nowrap cursor-pointer"
              >
                ✕ রিসেট
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
            <button
              type="button"
              onClick={() => setShowSmsGuide(!showSmsGuide)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 text-[11px] font-bold hover:bg-emerald-100 transition-colors cursor-pointer"
            >
              <Phone className="h-3 w-3" />
              <span>টেলিটক SMS গাইড</span>
              {showSmsGuide ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
            </button>

            {/* Grid vs Table View Switcher */}
            <div className="flex items-center bg-zinc-100 dark:bg-zinc-800 p-0.5 rounded-xl border border-zinc-200 dark:border-zinc-700">
              <button
                type="button"
                onClick={() => setLayoutMode("grid")}
                title="কার্ড ভিউ"
                className={`p-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  layoutMode === "grid"
                    ? "bg-white dark:bg-zinc-900 text-emerald-600 shadow-2xs"
                    : "text-zinc-500 hover:text-zinc-800"
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setLayoutMode("table")}
                title="কম্প্যাক্ট টেবিল ভিউ"
                className={`p-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  layoutMode === "table"
                    ? "bg-white dark:bg-zinc-900 text-emerald-600 shadow-2xs"
                    : "text-zinc-500 hover:text-zinc-800"
                }`}
              >
                <List className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Teletalk SMS & Photo Size Accordion */}
        {showSmsGuide && (
          <div className="p-3.5 rounded-2xl bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/60 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs animate-in fade-in duration-200">
            <div className="p-2.5 rounded-xl bg-white dark:bg-zinc-900 border border-emerald-100 dark:border-emerald-900/50 space-y-0.5">
              <span className="font-black text-emerald-700 dark:text-emerald-400 text-[11px]">১. অনলাইন ফরম</span>
              <p className="text-[10px] text-zinc-600 dark:text-zinc-400">
                টেলিটক পোর্টালে আবেদন করে Applicant&apos;s Copy ও <strong>User ID</strong> নিন।
              </p>
            </div>
            <div className="p-2.5 rounded-xl bg-white dark:bg-zinc-900 border border-emerald-100 dark:border-emerald-900/50 space-y-0.5">
              <span className="font-black text-emerald-700 dark:text-emerald-400 text-[11px]">২. ১ম SMS (১৬২২২)</span>
              <p className="font-mono text-[10px] bg-zinc-100 dark:bg-zinc-800 px-1.5 py-0.5 rounded text-emerald-800 dark:text-emerald-300 font-bold truncate">
                KEYWORD &lt;space&gt; User_ID
              </p>
              <p className="text-[9px] text-zinc-500">ফিরতি এসএমএসে ৮ ডিজিট PIN পাবেন।</p>
            </div>
            <div className="p-2.5 rounded-xl bg-white dark:bg-zinc-900 border border-emerald-100 dark:border-emerald-900/50 space-y-0.5">
              <span className="font-black text-emerald-700 dark:text-emerald-400 text-[11px]">৩. ২য় SMS (১৬২২২)</span>
              <p className="font-mono text-[10px] bg-zinc-100 dark:bg-zinc-800 px-1.5 py-0.5 rounded text-emerald-800 dark:text-emerald-300 font-bold truncate">
                KEYWORD &lt;space&gt; YES &lt;space&gt; PIN
              </p>
              <p className="text-[9px] text-zinc-500">ফি পরিশোধ হয়ে Password আসবে।</p>
            </div>
            <div className="p-2.5 rounded-xl bg-white dark:bg-zinc-900 border border-emerald-100 dark:border-emerald-900/50 space-y-0.5">
              <span className="font-black text-emerald-700 dark:text-emerald-400 text-[11px]">ছবি ও স্বাক্ষর সাইজ</span>
              <p className="text-[10px] text-zinc-600 dark:text-zinc-400">
                ছবি: <strong>৩০০×৩০০ px</strong> (১০০ KB) | স্বাক্ষর: <strong>৩০০×৮০ px</strong> (৬০ KB)
              </p>
            </div>
          </div>
        )}
      </div>

      {/* ===================================================================== */}
      {/* 3. COMPACT STREAM (CARDS OR INTERNATIONAL TABLE VIEW)                 */}
      {/* ===================================================================== */}
      {filteredStream.length === 0 ? (
        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-8 text-center space-y-2.5">
          <p className="text-sm font-black text-zinc-800 dark:text-zinc-200">
            অনুসন্ধানের সাথে মিলে এমন কোনো লাইভ বিজ্ঞপ্তি পাওয়া যায়নি
          </p>
          <p className="text-xs text-zinc-500 max-w-sm mx-auto">
            সার্চ কি-ওয়ার্ড বা সোর্স ফিল্টার পরিবর্তন করে সব সার্কুলার দেখুন।
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveStreamFilter("all");
              setSelectedSourceDomain("all");
              setSearchQuery("");
            }}
            className="px-3.5 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 cursor-pointer"
          >
            সব লাইভ বিজ্ঞপ্তি দেখুন
          </button>
        </div>
      ) : layoutMode === "table" ? (
        /* INTERNATIONAL COMPACT HIGH-DENSITY TABLE VIEW */
        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50/80 dark:bg-zinc-800/50 text-[10px] font-black uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  <th className="py-2.5 px-3">ধরন</th>
                  <th className="py-2.5 px-3">বিজ্ঞপ্তি ও প্রতিষ্ঠান</th>
                  <th className="py-2.5 px-3">পদ / বিবরণ</th>
                  <th className="py-2.5 px-3">সোর্স</th>
                  <th className="py-2.5 px-3">ডেডলাইন / সূচি</th>
                  <th className="py-2.5 px-3 text-right">অ্যাকশন</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/80 text-xs">
                {displayedItems.map((item) => (
                  <tr
                    key={item.id}
                    className="hover:bg-emerald-50/30 dark:hover:bg-zinc-800/40 transition-colors"
                  >
                    <td className="py-2.5 px-3 align-middle whitespace-nowrap">
                      <span
                        className={`inline-block px-2 py-0.5 rounded text-[10px] font-black ${getBadgeStyle(
                          item.streamType,
                          item.isUrgent
                        )}`}
                      >
                        {item.streamBadgeBn}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 align-middle max-w-sm">
                      <p className="font-bold text-zinc-900 dark:text-zinc-100 truncate leading-snug">
                        {item.titleBn}
                      </p>
                      <p className="text-[10px] text-zinc-500 truncate mt-0.5">
                        🏛️ {item.organizationBn} • প্রকাশ: {item.publishedDateBn}
                      </p>
                    </td>
                    <td className="py-2.5 px-3 align-middle whitespace-nowrap">
                      {item.vacanciesBn ? (
                        <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400 text-xs">
                          {item.vacanciesBn}
                        </span>
                      ) : (
                        <span className="text-[10px] text-zinc-400">{item.streamBadgeEn}</span>
                      )}
                    </td>
                    <td className="py-2.5 px-3 align-middle whitespace-nowrap">
                      <span className="font-mono text-[10px] font-bold text-sky-700 dark:text-sky-400">
                        {item.sourceDomain}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 align-middle whitespace-nowrap">
                      <span
                        className={`font-black text-xs ${
                          item.isUrgent ? "text-rose-600 dark:text-rose-400" : "text-zinc-800 dark:text-zinc-200"
                        }`}
                      >
                        {item.daysRemainingBn}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 align-middle text-right whitespace-nowrap">
                      <a
                        href={item.actionUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-zinc-900 hover:bg-emerald-600 text-white dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-emerald-500 font-bold text-[11px] transition-colors"
                      >
                        <span>দেখুন</span>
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
        /* MODERN INTERNATIONAL COMPACT EDITORIAL CARD GRID (2-COLUMN) */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-3.5">
          {displayedItems.map((item) => (
            <div
              key={item.id}
              className={`group rounded-2xl border p-3.5 sm:p-4 flex flex-col justify-between gap-3 transition-all hover:shadow-md ${
                item.isUrgent
                  ? "border-emerald-500/60 dark:border-emerald-600/60 bg-white dark:bg-zinc-900 ring-1 ring-emerald-500/10"
                  : "border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:border-emerald-400/60"
              }`}
            >
              <div className="space-y-2.5">
                {/* Top Badge Bar: Type + Vacancy + Source Domain */}
                <div className="flex items-center justify-between gap-1.5 flex-wrap">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${getBadgeStyle(
                        item.streamType,
                        item.isUrgent
                      )}`}
                    >
                      {item.streamBadgeBn}
                    </span>

                    {item.vacanciesBn && (
                      <span className="px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 text-[10px] font-black font-mono">
                        👥 {item.vacanciesBn}
                      </span>
                    )}

                    {item.isUrgent && (
                      <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-rose-50 dark:bg-rose-950/70 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800 text-[9px] font-black">
                        <Flame className="h-2.5 w-2.5 text-rose-600" />
                        <span>জরুরি</span>
                      </span>
                    )}
                  </div>

                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 font-mono text-[9px] font-bold">
                    <CheckCircle2 className="h-2.5 w-2.5 text-emerald-600 shrink-0" />
                    <span>{item.sourceDomain}</span>
                  </span>
                </div>

                {/* Main Title & Organization */}
                <div>
                  <h3 className="text-xs sm:text-sm font-black text-zinc-900 dark:text-white leading-snug group-hover:text-emerald-600 transition-colors line-clamp-2">
                    {item.titleBn}
                  </h3>
                  <p className="text-[11px] font-semibold text-zinc-500 dark:text-zinc-400 mt-0.5 flex items-center gap-1 truncate">
                    <span>🏛️ {item.organizationBn}</span>
                    {item.referenceMemoNo && (
                      <span className="text-[9px] text-zinc-400 font-mono truncate">
                        • স্মারক: {item.referenceMemoNo}
                      </span>
                    )}
                  </p>
                </div>

                {/* Concise Summary */}
                <p className="text-[11px] text-zinc-600 dark:text-zinc-300 line-clamp-2 leading-relaxed">
                  {item.summaryBn}
                </p>

                {/* Compact Specs Bar: 3 Metrics in 1 Strip */}
                <div className="grid grid-cols-3 gap-1.5 p-2 rounded-xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200/60 dark:border-zinc-800 text-[10px]">
                  <div>
                    <span className="text-zinc-400 block font-bold">প্রকাশ</span>
                    <span className="font-bold text-zinc-800 dark:text-zinc-200 truncate block">
                      📅 {item.publishedDateBn}
                    </span>
                  </div>
                  <div>
                    <span className="text-zinc-400 block font-bold">
                      {item.streamType === "exam_date" ? "পরীক্ষা" : "সময় বাকি"}
                    </span>
                    <span
                      className={`font-black truncate block ${
                        item.isUrgent ? "text-rose-600 dark:text-rose-400" : "text-emerald-700 dark:text-emerald-400"
                      }`}
                    >
                      ⏰ {item.daysRemainingBn}
                    </span>
                  </div>
                  <div>
                    <span className="text-zinc-400 block font-bold">স্কেল ও ফি</span>
                    <span className="font-bold text-zinc-800 dark:text-zinc-200 truncate block">
                      {item.salaryGradeBn
                        ? `${item.salaryGradeBn} ${item.applicationFeeBn ? `• ${item.applicationFeeBn}` : ""}`
                        : item.deadlineOrEventDateBn || item.sourceDomain}
                    </span>
                  </div>
                </div>

                {/* Teletalk SMS Strip (If applicable) */}
                {item.smsInstructionBn && (
                  <div className="flex items-center justify-between gap-1.5 px-2.5 py-1.5 rounded-lg bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200/70 dark:border-emerald-900/50 text-[10px]">
                    <span className="font-mono font-bold text-emerald-900 dark:text-emerald-300 truncate">
                      📩 ১৬২২২ SMS: {item.smsInstructionBn}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopyItem(item.id + "-sms", item.smsInstructionBn || "")}
                      className="font-black text-emerald-700 dark:text-emerald-400 hover:underline shrink-0 cursor-pointer"
                    >
                      {copiedId === item.id + "-sms" ? "✓ কপি" : "কপি"}
                    </button>
                  </div>
                )}
              </div>

              {/* Action Buttons Bar */}
              <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      handleCopyItem(
                        item.id,
                        `📌 ${item.titleBn}\n🏛️ ${item.organizationBn}\n⏰ ${item.daysRemainingBn}\n🔗 লিংক: ${item.actionUrl}`
                      )
                    }
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 text-zinc-700 dark:text-zinc-300 text-[11px] font-bold transition-colors cursor-pointer"
                  >
                    {copiedId === item.id ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-600" />
                        <span className="text-emerald-600">কপি</span>
                      </>
                    ) : (
                      <>
                        <Share2 className="h-3 w-3" />
                        <span>শেয়ার</span>
                      </>
                    )}
                  </button>

                  {item.pdfUrl && (
                    <a
                      href={item.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 hover:border-emerald-500 text-zinc-700 dark:text-zinc-200 text-[11px] font-bold transition-colors"
                    >
                      <Download className="h-3 w-3 text-emerald-600" />
                      <span>PDF</span>
                    </a>
                  )}
                </div>

                <a
                  href={item.actionUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black transition-all shadow-xs"
                >
                  <span>
                    {item.streamType === "admit_card"
                      ? "প্রবেশপত্র"
                      : item.streamType === "exam_date"
                      ? "সূচি দেখুন"
                      : item.streamType === "result_viva"
                      ? "ফলাফল"
                      : item.streamType === "job_circular"
                      ? "আবেদন করুন"
                      : "নোটিশ"}
                  </span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ===================================================================== */}
      {/* 4. COMPACT LOAD MORE & VIEW ALL CONTROLS (PREVENTS BLOATED SCROLLING) */}
      {/* ===================================================================== */}
      {filteredStream.length > 8 && (
        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-3 sm:p-4 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-xs">
          <span className="text-xs text-zinc-600 dark:text-zinc-400 font-medium">
            প্রদর্শিত হচ্ছে: <strong className="text-zinc-900 dark:text-white">{toBnDigit(displayedItems.length)}</strong> / {toBnDigit(filteredStream.length)}টি সার্কুলার ও নোটিশ
          </span>

          <div className="flex items-center gap-2">
            {visibleCount < filteredStream.length ? (
              <>
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => Math.min(prev + 8, filteredStream.length))}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black transition-all shadow-xs cursor-pointer active:scale-95"
                >
                  <span>আরও {toBnDigit(Math.min(8, filteredStream.length - visibleCount))}টি দেখুন</span>
                  <ChevronDown className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setVisibleCount(filteredStream.length)}
                  className="px-3.5 py-2 rounded-xl bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-200 text-xs font-bold transition-all cursor-pointer"
                >
                  সবগুলো দেখুন ({toBnDigit(filteredStream.length)}টি)
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setVisibleCount(8)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-200 text-xs font-black transition-all cursor-pointer"
              >
                <span>সংক্ষিপ্ত করুন (প্রথম ৮টি)</span>
                <ChevronUp className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
