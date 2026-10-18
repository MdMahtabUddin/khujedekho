// app/gov-services/page.tsx - Comprehensive Bangladesh National Civic Portal: Govt Jobs, Education, Vaccines, Tax/Bills, Share Market & Fees
"use client";

import React, { useState, useEffect, useMemo, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useLanguage } from "@/components/LanguageContext";
import {
  GOVT_JOB_CIRCULARS,
  getJobDeadlineCountdown,
  EDUCATION_BOARD_UPDATES,
  VACCINATION_SCHEDULE,
  INCOME_TAX_SLABS,
  UTILITY_BILL_GUIDELINES,
  SHARE_MARKET_DATA,
  getDseMarketStatus,
  GovtJobCircular,
} from "@/lib/citizenGovPulseData";
import {
  ePassportFeeList,
  nidServiceFeeList,
  brtaFeeList,
  consumerRightsGuide,
} from "@/lib/govCitizenServicesData";
import {
  Briefcase,
  GraduationCap,
  HeartPulse,
  Receipt,
  TrendingUp,
  ShieldCheck,
  Search,
  Clock,
  Calendar,
  ExternalLink,
  Phone,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Sparkles,
  FileText,
  CreditCard,
  Building,
  Activity,
  Zap,
  Droplet,
  Flame,
  BadgeAlert,
  Copy,
  Check,
  ChevronDown,
  ChevronUp,
  RefreshCw,
  Info,
  Scale,
  Award,
} from "lucide-react";

function GovServicesContent() {
  const { lang } = useLanguage();
  const searchParams = useSearchParams();

  // Tab state
  type TabKey = "jobs" | "education" | "health_vaccine" | "tax_bills" | "share_market" | "citizen_fees";
  const requestedTab = (searchParams?.get("tab") as TabKey) || "jobs";
  const [activeTab, setActiveTab] = useState<TabKey>(requestedTab);

  // Sync with query param if it changes
  useEffect(() => {
    if (searchParams?.get("tab")) {
      setActiveTab(searchParams.get("tab") as TabKey);
    }
  }, [searchParams]);

  // Clock for real-time countdown updates
  const [ticker, setTicker] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => setTicker((t) => t + 1), 60000); // 1-min update
    return () => clearInterval(timer);
  }, []);

  // 1. JOBS FILTERS
  const [jobCategoryFilter, setJobCategoryFilter] = useState<string>("all");
  const [jobSearchQuery, setJobSearchQuery] = useState("");

  const filteredJobs = useMemo(() => {
    return GOVT_JOB_CIRCULARS.filter((job) => {
      const matchCat = jobCategoryFilter === "all" || job.category === jobCategoryFilter;
      const q = jobSearchQuery.toLowerCase().trim();
      const matchQ =
        !q ||
        job.postTitleBn.toLowerCase().includes(q) ||
        job.organizationBn.toLowerCase().includes(q) ||
        job.organizationEn.toLowerCase().includes(q) ||
        job.educationQualificationBn.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [jobCategoryFilter, jobSearchQuery]);

  // 2. EDUCATION COPY SMS TO CLIPBOARD
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  // 3. VACCINE FILTER
  const [vaccineAgeFilter, setVaccineAgeFilter] = useState<string>("all");
  const filteredVaccines = useMemo(() => {
    if (vaccineAgeFilter === "all") return VACCINATION_SCHEDULE;
    return VACCINATION_SCHEDULE.filter((v) =>
      vaccineAgeFilter === "child" ? !v.id.includes("hpv") : v.id.includes("hpv")
    );
  }, [vaccineAgeFilter]);

  // 4. TAX CALCULATOR
  const [annualIncome, setAnnualIncome] = useState<number>(600000);
  const [isFemaleOrSenior, setIsFemaleOrSenior] = useState(false);

  const calculatedTax = useMemo(() => {
    const taxFreeLimit = isFemaleOrSenior ? 400000 : 350000;
    let taxable = Math.max(0, annualIncome - taxFreeLimit);
    if (taxable === 0) return 0;

    let totalTax = 0;
    // Next 100,000 @ 5%
    const slab1 = Math.min(taxable, 100000);
    totalTax += slab1 * 0.05;
    taxable -= slab1;

    // Next 400,000 @ 10%
    if (taxable > 0) {
      const slab2 = Math.min(taxable, 400000);
      totalTax += slab2 * 0.1;
      taxable -= slab2;
    }

    // Next 500,000 @ 15%
    if (taxable > 0) {
      const slab3 = Math.min(taxable, 500000);
      totalTax += slab3 * 0.15;
      taxable -= slab3;
    }

    // Next 500,000 @ 20%
    if (taxable > 0) {
      const slab4 = Math.min(taxable, 500000);
      totalTax += slab4 * 0.2;
      taxable -= slab4;
    }

    // Remaining @ 25%
    if (taxable > 0) {
      totalTax += taxable * 0.25;
    }

    return Math.round(totalTax);
  }, [annualIncome, isFemaleOrSenior]);

  // 5. SHARE MARKET STATUS
  const marketStatus = useMemo(() => getDseMarketStatus(), [ticker]);
  const [shareTab, setShareTab] = useState<"gainers" | "losers" | "most_active">("gainers");

  // 6. CITIZEN FEES SUB-TAB
  const [feeSubTab, setFeeSubTab] = useState<"passport" | "nid" | "brta" | "dncrp">("passport");

  return (
    <div className="min-h-screen bg-zinc-50/60 dark:bg-zinc-950 py-6 sm:py-10 px-4 sm:px-6 lg:px-8 space-y-8">
      {/* Top Breadcrumb & Live BST Clock */}
      <div className="mx-auto max-w-7xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline"
        >
          <ArrowRight className="h-4 w-4 rotate-180" />
          <span>{lang === "bn" ? "মূল পাতায় ফিরুন" : "Back to Home"}</span>
        </Link>
        <div className="flex items-center gap-2 flex-wrap">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 dark:bg-emerald-950/80 px-3 py-1 text-xs font-bold text-emerald-800 dark:text-emerald-300">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>{lang === "bn" ? "বাংলাদেশ জাতীয় নাগরিক ও পাবলিক পালস পোর্টাল" : "Bangladesh National Citizen & Public Pulse"}</span>
          </span>
        </div>
      </div>

      {/* Hero Header */}
      <div className="mx-auto max-w-7xl rounded-3xl bg-gradient-to-r from-emerald-950 via-teal-900 to-zinc-950 text-white p-6 sm:p-10 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 h-72 w-72 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-emerald-200 backdrop-blur-md">
            <Sparkles className="h-4 w-4 text-amber-300" />
            <span>{lang === "bn" ? "চাকরি, শিক্ষা, স্বাস্থ্য, কর, ইউটিলিটি ও শেয়ার বাজার" : "Jobs, Education, Health, Tax, Utility & Stocks"}</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
            {lang === "bn"
              ? "সরকারি চাকরির ডেডলাইন, বোর্ড পরীক্ষার আপডেট, টিকাদান, আয়কর ও শেয়ার বাজার"
              : "Govt Job Circulars, Education, Vaccines, Income Tax & DSE Share Market"}
          </h1>
          <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed max-w-2xl">
            {lang === "bn"
              ? "বিসিএস ও সরকারি চাকরির লাইভ ডেডলাইন কাউন্টডাউন, এসএসসি-এইচএসসি রুটিন ও ফলাফল, শিশুদের সরকারি ইপিআই টিকাদান শিডিউল, অনলাইন আয়কর রিটার্ন (e-Return) গাইড এবং ঢাকা স্টক এক্সচেঞ্জ (DSE) রিয়েল-টাইম তথ্য।"
              : "Track govt job application deadlines with live countdown, SSC/HSC exam routine & results, national EPI child vaccination, income tax slabs, and DSE live market indices."}
          </p>
        </div>
      </div>

      {/* PRIMARY NAVIGATION TABS */}
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none border-b border-zinc-200 dark:border-zinc-800">
          {[
            { id: "jobs", labelBn: "সরকারি চাকরির সার্কুলার ও ডেডলাইন", icon: Briefcase, count: GOVT_JOB_CIRCULARS.length },
            { id: "education", labelBn: "এসএসসি ও এইচএসসি লাইভ", icon: GraduationCap },
            { id: "health_vaccine", labelBn: "স্বাস্থ্য ও ইপিআই টিকাদান", icon: HeartPulse, count: VACCINATION_SCHEDULE.length },
            { id: "tax_bills", labelBn: "আয়কর রিটার্ন ও সরকারি বিল", icon: Receipt },
            { id: "share_market", labelBn: "শেয়ার বাজার লাইভ (DSE/CSE)", icon: TrendingUp },
            { id: "citizen_fees", labelBn: "ই-পাসপোর্ট, এনআইডি ও বিআরটিএ", icon: ShieldCheck },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as TabKey)}
                className={`flex items-center gap-2 px-4 py-3 rounded-2xl font-bold text-xs sm:text-sm transition-all whitespace-nowrap cursor-pointer ${
                  isActive
                    ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20"
                    : "bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 border border-zinc-200/80 dark:border-zinc-800"
                }`}
              >
                <Icon className={`h-4 w-4 ${isActive ? "text-white" : "text-emerald-600 dark:text-emerald-400"}`} />
                <span>{tab.labelBn}</span>
                {tab.count !== undefined && (
                  <span
                    className={`ml-1 px-2 py-0.5 rounded-full text-[10px] font-black ${
                      isActive ? "bg-white/20 text-white" : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400"
                    }`}
                  >
                    {tab.count}টি
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB CONTENT 1: GOVT JOBS & DEADLINE COUNTDOWN */}
      {activeTab === "jobs" && (
        <div className="mx-auto max-w-7xl space-y-6 animate-in fade-in duration-200">
          {/* Filter Bar & Search */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-zinc-900 p-4 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-xs">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
              {[
                { id: "all", label: "সকল চাকরি" },
                { id: "bcs", label: "বিসিএস" },
                { id: "bank", label: "সরকারি ব্যাংক" },
                { id: "primary", label: "প্রাথমিক শিক্ষক" },
                { id: "railway", label: "রেলওয়ে" },
                { id: "ministry", label: "মন্ত্রণালয় ও রাজস্ব" },
                { id: "defense", label: "পুলিশ ও প্রতিরক্ষা" },
              ].map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setJobCategoryFilter(cat.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                    jobCategoryFilter === cat.id
                      ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                      : "bg-zinc-100 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-zinc-400" />
              <input
                type="text"
                value={jobSearchQuery}
                onChange={(e) => setJobSearchQuery(e.target.value)}
                placeholder="পদবী, শিক্ষাগত যোগ্যতা বা মন্ত্রণালয় খুঁজুন..."
                className="w-full pl-9 pr-4 py-2 rounded-2xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:outline-hidden focus:border-emerald-500"
              />
            </div>
          </div>

          {/* Jobs Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredJobs.map((job) => {
              const countdown = getJobDeadlineCountdown(job.deadlineDate);
              const isUrgent = countdown.days <= 3 && !countdown.isExpired;

              return (
                <div
                  key={job.id}
                  className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 flex flex-col justify-between space-y-4 hover:shadow-lg transition-all relative overflow-hidden group"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
                      <div>
                        <span className="rounded-full bg-emerald-50 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 px-2.5 py-0.5 text-[10px] font-black border border-emerald-200 dark:border-emerald-800">
                          {job.categoryBn}
                        </span>
                        <h3 className="font-black text-sm text-zinc-900 dark:text-white mt-2 leading-snug">
                          {job.postTitleBn}
                        </h3>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400 font-medium mt-0.5">
                          {job.organizationBn}
                        </p>
                      </div>
                    </div>

                    {/* Deadline Countdown Box */}
                    <div
                      className={`p-3 rounded-2xl border text-center ${
                        countdown.isExpired
                          ? "bg-zinc-100 dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700 text-zinc-500"
                          : isUrgent
                          ? "bg-rose-50 dark:bg-rose-950/60 border-rose-300 dark:border-rose-800 text-rose-800 dark:text-rose-300 animate-pulse"
                          : "bg-amber-50 dark:bg-amber-950/50 border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-300"
                      }`}
                    >
                      <div className="flex items-center justify-center gap-1.5 text-[10px] font-bold">
                        <Clock className="h-3 w-3" />
                        <span>আবেদনের শেষ সময়:</span>
                      </div>
                      <p className="text-base font-black font-mono mt-0.5">
                        {countdown.textBn}
                      </p>
                      <span className="text-[10px] text-zinc-500 dark:text-zinc-400 block mt-0.5">
                        ডেডলাইন: {new Date(job.deadlineDate).toLocaleDateString("bn-BD", { day: "numeric", month: "long", year: "numeric" })} বিকাল ৫:০০টা
                      </span>
                    </div>

                    {/* Details List */}
                    <div className="space-y-2 text-xs text-zinc-600 dark:text-zinc-300 bg-zinc-50 dark:bg-zinc-800/50 p-3 rounded-2xl">
                      <div className="flex items-center justify-between">
                        <span className="text-zinc-400">মোট পদসংখ্যা:</span>
                        <span className="font-black text-emerald-700 dark:text-emerald-400 font-mono">
                          {job.totalVacancies.toLocaleString("bn-BD")} টি
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-zinc-400">বেতন স্কেল:</span>
                        <span className="font-bold text-zinc-800 dark:text-zinc-200">{job.salaryGradeBn}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-zinc-400">বয়সসীমা:</span>
                        <span className="font-bold text-zinc-800 dark:text-zinc-200">{job.ageLimitBn}</span>
                      </div>
                      <div className="pt-1 border-t border-zinc-200/60 dark:border-zinc-700/60">
                        <span className="text-[10px] text-zinc-400 block">শিক্ষাগত যোগ্যতা:</span>
                        <p className="text-xs font-semibold text-zinc-800 dark:text-zinc-200 mt-0.5 line-clamp-2">
                          {job.educationQualificationBn}
                        </p>
                      </div>
                      <div className="flex items-center justify-between pt-1 text-[11px]">
                        <span className="text-zinc-400">পরীক্ষার আবেদন ফি:</span>
                        <span className="font-bold text-amber-700 dark:text-amber-400">৳ {job.applicationFeeTk} টাকা</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2">
                    <a
                      href={job.applyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-center gap-2 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 px-4 text-xs transition-colors shadow-xs"
                    >
                      <span>টেলিটকে অনলাইনে আবেদন করুন</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB CONTENT 2: EDUCATION BOARD SSC & HSC */}
      {activeTab === "education" && (
        <div className="mx-auto max-w-7xl space-y-6 animate-in fade-in duration-200">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {EDUCATION_BOARD_UPDATES.map((edu) => (
              <div
                key={edu.id}
                className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-7 shadow-xs space-y-6"
              >
                <div className="border-b border-zinc-100 dark:border-zinc-800 pb-4">
                  <span className="rounded-full bg-blue-100 text-blue-900 dark:bg-blue-950 dark:text-blue-300 px-3 py-1 text-xs font-black">
                    {edu.statusBadgeBn}
                  </span>
                  <h3 className="text-lg font-black text-zinc-900 dark:text-zinc-100 mt-2">
                    {edu.titleBn}
                  </h3>
                  <span className="text-xs text-zinc-400 block mt-1">
                    হালনাগাদ: {edu.announcementDateBn} • ঢাকা শিক্ষা বোর্ড কন্ট্রোল রুম
                  </span>
                </div>

                {/* Timeline progression */}
                <div className="space-y-3">
                  <h4 className="text-xs font-black text-zinc-500 uppercase tracking-wider">পরীক্ষা ও ফলাফলের ধাপসমূহ:</h4>
                  <div className="space-y-2.5">
                    {edu.timeline.map((item, idx) => (
                      <div
                        key={idx}
                        className={`flex items-start gap-3 p-3 rounded-2xl text-xs ${
                          item.isCompleted
                            ? "bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-200/80 dark:border-emerald-800/80"
                            : "bg-zinc-50 dark:bg-zinc-800/40 border border-zinc-200 dark:border-zinc-800"
                        }`}
                      >
                        <div className="mt-0.5">
                          {item.isCompleted ? (
                            <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                          ) : (
                            <Clock className="h-4 w-4 text-zinc-400" />
                          )}
                        </div>
                        <div className="flex-1 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                          <span className={`font-bold ${item.isCompleted ? "text-emerald-950 dark:text-emerald-200" : "text-zinc-700 dark:text-zinc-300"}`}>
                            {item.eventBn}
                          </span>
                          <span className="text-[11px] font-mono text-zinc-500 font-semibold">{item.dateBn}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* SMS Result Checking Rule */}
                <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-amber-900 dark:text-amber-200 flex items-center gap-1.5">
                      <Phone className="h-3.5 w-3.5" />
                      এসএমএসে ফল ও খাতা পুনর্নিরীক্ষণ ফরম্যাট:
                    </span>
                    <button
                      onClick={() => handleCopy(edu.id, edu.smsRuleBn)}
                      className="inline-flex items-center gap-1 text-[11px] font-black text-amber-800 dark:text-amber-300 hover:underline cursor-pointer"
                    >
                      {copiedId === edu.id ? <Check className="h-3 w-3 text-emerald-600" /> : <Copy className="h-3 w-3" />}
                      <span>{copiedId === edu.id ? "কপি হয়েছে!" : "কপি করুন"}</span>
                    </button>
                  </div>
                  <p className="font-mono text-xs font-bold text-zinc-800 dark:text-zinc-200 bg-white/80 dark:bg-zinc-900/80 p-2 rounded-xl border border-amber-100 dark:border-amber-900">
                    {edu.smsRuleBn}
                  </p>
                  <p className="text-[11px] text-zinc-600 dark:text-zinc-400">
                    খাতা পুনর্নিরীক্ষণের ফি প্রতি বিষয়: ৳ {edu.reScrutinyFeePerSubject} টাকা।
                  </p>
                </div>

                {/* Direct Action Link */}
                <div className="flex items-center gap-3 pt-2">
                  <a
                    href={edu.resultPortalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 rounded-2xl bg-zinc-900 hover:bg-zinc-800 text-white dark:bg-zinc-100 dark:text-zinc-900 font-bold py-3 px-4 text-xs transition-colors shadow-xs"
                  >
                    <span>অফিশিয়াল রেজাল্ট পোর্টালে যান</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB CONTENT 3: HEALTH, HOSPITALS & VACCINES */}
      {activeTab === "health_vaccine" && (
        <div className="mx-auto max-w-7xl space-y-6 animate-in fade-in duration-200">
          {/* Header & Filter */}
          <div className="bg-white dark:bg-zinc-900 p-5 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-black uppercase text-rose-600 bg-rose-50 dark:bg-rose-950/80 px-2.5 py-0.5 rounded-full border border-rose-200 dark:border-rose-900">
                জাতীয় সম্প্রসারিত টিকাদান কর্মসূচি (EPI)
              </span>
              <h3 className="text-lg font-black text-zinc-900 dark:text-white mt-1">
                শিশু ও কিশোরীদের সরকারি টিকাদান শিডিউল ও স্বাস্থ্য সতর্কতা
              </h3>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setVaccineAgeFilter("all")}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  vaccineAgeFilter === "all"
                    ? "bg-rose-600 text-white"
                    : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300"
                }`}
              >
                সকল টিকা ({VACCINATION_SCHEDULE.length})
              </button>
              <button
                onClick={() => setVaccineAgeFilter("child")}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  vaccineAgeFilter === "child"
                    ? "bg-rose-600 text-white"
                    : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300"
                }`}
              >
                শিশু ইপিআই (০-১৫ মাস)
              </button>
              <button
                onClick={() => setVaccineAgeFilter("hpv")}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  vaccineAgeFilter === "hpv"
                    ? "bg-rose-600 text-white"
                    : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300"
                }`}
              >
                এইচপিভি (কিশোরী)
              </button>
            </div>
          </div>

          {/* Emergency Helplines Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-2xl p-4 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 flex items-center gap-3">
              <div className="h-10 w-10 rounded-2xl bg-rose-600 text-white flex items-center justify-center shrink-0">
                <HeartPulse className="h-5 w-5" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-rose-700 dark:text-rose-300 block">স্বাস্থ্য বাতায়ন (ডাক্তার পরামর্শ)</span>
                <p className="text-lg font-black font-mono text-zinc-900 dark:text-white">১৬২৬৩</p>
              </div>
            </div>
            <div className="rounded-2xl p-4 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 flex items-center gap-3">
              <div className="h-10 w-10 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-300 block">আইইডিসিআর (মহামারি ও সংক্রামক)</span>
                <p className="text-lg font-black font-mono text-zinc-900 dark:text-white">১০৬৫৫</p>
              </div>
            </div>
            <div className="rounded-2xl p-4 bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900 flex items-center gap-3">
              <div className="h-10 w-10 rounded-2xl bg-blue-600 text-white flex items-center justify-center shrink-0">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-blue-700 dark:text-blue-300 block">জাতীয় জরুরি সেবা (অ্যাম্বুলেন্স)</span>
                <p className="text-lg font-black font-mono text-zinc-900 dark:text-white">৯৯৯</p>
              </div>
            </div>
          </div>

          {/* Vaccines Schedule Table / Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredVaccines.map((vax) => (
              <div
                key={vax.id}
                className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 shadow-xs space-y-3.5 flex flex-col justify-between"
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-2.5">
                    <div>
                      <h4 className="font-black text-sm text-zinc-900 dark:text-white">
                        {vax.vaccineNameBn}
                      </h4>
                      <span className="text-[10px] text-zinc-400 font-mono block">
                        {vax.vaccineNameEn}
                      </span>
                    </div>
                    <span className="rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 px-2 py-0.5 text-[10px] font-black shrink-0">
                      {vax.costBn}
                    </span>
                  </div>

                  <div className="bg-rose-50/60 dark:bg-rose-950/30 p-2.5 rounded-2xl border border-rose-100 dark:border-rose-900/60">
                    <span className="text-[10px] font-bold text-rose-700 dark:text-rose-300 block">টিকা দেওয়ার বয়স:</span>
                    <p className="text-xs font-black text-zinc-900 dark:text-white mt-0.5">{vax.targetAgeBn}</p>
                  </div>

                  <div className="space-y-1.5 text-xs text-zinc-600 dark:text-zinc-300">
                    <p>
                      🛡️ <strong>প্রতিরোধক রোগ:</strong> {vax.preventsDiseaseBn}
                    </p>
                    <p>
                      💉 <strong>ডোজ:</strong> {vax.doseNumberBn}
                    </p>
                    <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-relaxed">
                      💡 <strong>পরামর্শ:</strong> {vax.importantNotesBn}
                    </p>
                  </div>
                </div>

                <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800 text-[11px] text-zinc-500 flex items-center justify-between">
                  <span>টিকাদান কেন্দ্র: সরকারি ক্লিনিক</span>
                  {vax.id.includes("hpv") && (
                    <a
                      href="https://vaxepi.gov.bd"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-rose-600 dark:text-rose-400 font-bold hover:underline"
                    >
                      vaxepi.gov.bd ↗
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB CONTENT 4: INCOME TAX & UTILITY BILLS */}
      {activeTab === "tax_bills" && (
        <div className="mx-auto max-w-7xl space-y-8 animate-in fade-in duration-200">
          {/* Income Tax Calculator & Slabs */}
          <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8 shadow-xs space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-100 dark:border-zinc-800 pb-5">
              <div>
                <span className="rounded-full bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-300 px-3 py-1 text-xs font-black">
                  জাতীয় রাজস্ব বোর্ড (NBR) কর নির্ধারণ ও স্ল্যাব ২০২৬
                </span>
                <h3 className="text-xl font-black text-zinc-900 dark:text-white mt-2">
                  অনলাইন আয়কর হিসাব ও করমুক্ত আয়সীমা
                </h3>
              </div>
              <a
                href="https://etaxnbr.gov.bd"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 px-4 text-xs transition-colors self-start md:self-auto shadow-xs"
              >
                <span>ই-রিটার্ন পোর্টাল (etaxnbr.gov.bd)</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            {/* Interactive Calculator */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 bg-zinc-50 dark:bg-zinc-800/40 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-700/60">
              <div className="lg:col-span-2 space-y-4">
                <label className="block text-xs font-black text-zinc-700 dark:text-zinc-300">
                  আপনার বার্ষিক মোট আয় (টাকা):
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-3 text-sm font-bold text-zinc-400">৳</span>
                  <input
                    type="number"
                    value={annualIncome}
                    onChange={(e) => setAnnualIncome(Math.max(0, Number(e.target.value)))}
                    step={10000}
                    className="w-full pl-9 pr-4 py-3 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 text-base font-mono font-black text-zinc-900 dark:text-zinc-100 focus:outline-hidden focus:border-emerald-500"
                  />
                </div>

                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id="femaleOrSenior"
                    checked={isFemaleOrSenior}
                    onChange={(e) => setIsFemaleOrSenior(e.target.checked)}
                    className="h-4 w-4 rounded-md border-zinc-300 text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                  />
                  <label htmlFor="femaleOrSenior" className="text-xs font-bold text-zinc-700 dark:text-zinc-300 cursor-pointer">
                    আমি মহিলা করদাতা অথবা ৬৫ বছর বা তার বেশি বয়সী জ্যেষ্ঠ নাগরিক (করমুক্ত সীমা ৪,০০,০০০ টাকা)
                  </label>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 text-center flex flex-col justify-center">
                <span className="text-xs font-bold text-zinc-400">আনুমানিক প্রদেয় কর (Net Payable Tax):</span>
                <p className="text-2xl sm:text-3xl font-black font-mono text-emerald-600 dark:text-emerald-400 mt-1">
                  ৳ {calculatedTax.toLocaleString("bn-BD")}
                </p>
                <span className="text-[10px] text-zinc-500 dark:text-zinc-400 mt-1">
                  {calculatedTax === 0 ? "🎉 আপনার কোনো কর দিতে হবে না (জিরো রিটার্ন)" : "কর রেয়াত ও বিনিয়োগ বাদে আনুমানিক সাধারণ কর"}
                </span>
              </div>
            </div>

            {/* Slabs Table */}
            <div>
              <h4 className="text-xs font-black text-zinc-500 uppercase tracking-wider mb-3">সরকারি আয়কর হার ও স্ল্যাব তালিকা:</h4>
              <div className="overflow-x-auto rounded-2xl border border-zinc-200 dark:border-zinc-800">
                <table className="w-full text-left text-xs">
                  <thead className="bg-zinc-50 dark:bg-zinc-800/80 border-b border-zinc-200 dark:border-zinc-800 text-zinc-500">
                    <tr>
                      <th className="py-2.5 px-4 font-bold">আয়সীমার স্তর (Income Tier)</th>
                      <th className="py-2.5 px-4 font-bold text-right">করের হার (%)</th>
                      <th className="py-2.5 px-4 font-bold">বিবরণ</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                    {INCOME_TAX_SLABS.map((slab, i) => (
                      <tr key={i} className="hover:bg-zinc-50 dark:hover:bg-zinc-850">
                        <td className="py-2.5 px-4 font-bold text-zinc-800 dark:text-zinc-200">{slab.tierBn}</td>
                        <td className="py-2.5 px-4 font-mono font-black text-right text-amber-700 dark:text-amber-400">
                          {slab.taxRatePercent}%
                        </td>
                        <td className="py-2.5 px-4 text-zinc-500">{slab.descriptionBn}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Government Utility Bills Payment Guidelines */}
          <div className="space-y-4">
            <h3 className="text-xl font-black text-zinc-900 dark:text-white">
              সরকারি ইউটিলিটি বিল পরিশোধ ও প্রিপেইড কার্ড রিচার্জ নির্দেশিকা
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {UTILITY_BILL_GUIDELINES.map((util) => (
                <div
                  key={util.id}
                  className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 shadow-xs space-y-4"
                >
                  <div className="flex items-start justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
                    <div>
                      <h4 className="font-black text-sm text-zinc-900 dark:text-white">{util.serviceCategoryBn}</h4>
                      <span className="text-xs text-zinc-400 mt-0.5 block">{util.organizationBn}</span>
                    </div>
                    <span className="rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 px-2.5 py-0.5 text-[10px] font-black shrink-0">
                      সহজ সমাধান
                    </span>
                  </div>

                  <div className="space-y-2">
                    <span className="text-[10px] font-bold text-zinc-400 uppercase">পরিশোধের মাধ্যম:</span>
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {util.supportedMethods.map((m, idx) => (
                        <span key={idx} className="rounded-xl bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 px-2.5 py-1 text-[11px] font-bold">
                          {m}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <span className="text-[10px] font-bold text-zinc-400 uppercase">ধাপসমূহ:</span>
                    <ol className="space-y-1.5 list-decimal list-inside text-xs text-zinc-600 dark:text-zinc-300">
                      {util.stepsBn.map((st, sIdx) => (
                        <li key={sIdx} className="leading-relaxed">
                          {st}
                        </li>
                      ))}
                    </ol>
                  </div>

                  {util.prepaidCardRechargeInfoBn && (
                    <div className="p-3 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-xs text-amber-900 dark:text-amber-300">
                      💡 <strong>প্রিপেইড টিপ:</strong> {util.prepaidCardRechargeInfoBn}
                    </div>
                  )}

                  <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800 text-xs text-zinc-500 flex items-center justify-between">
                    <span>হটলাইন: {util.helpline}</span>
                    <a
                      href={util.officialPortalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-600 dark:text-emerald-400 font-bold hover:underline flex items-center gap-1"
                    >
                      <span>পোর্টাল</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT 5: SHARE MARKET (DSE & CSE) */}
      {activeTab === "share_market" && (
        <div className="mx-auto max-w-7xl space-y-6 animate-in fade-in duration-200">
          {/* Market Status Card */}
          <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-xs font-black text-zinc-500 uppercase tracking-wider">ঢাকা স্টক এক্সচেঞ্জ (DSE) ও সিএসই</span>
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-black border ${marketStatus.colorClass}`}>
                  {marketStatus.statusTextBn}
                </span>
              </div>
              <h3 className="text-xl font-black text-zinc-900 dark:text-white">
                বাংলাদেশের পুঁজিবাজার লাইভ ইনডেক্স ও লেনদেন চিত্র
              </h3>
              <p className="text-xs text-zinc-500">
                লেনদেনের সময়: {SHARE_MARKET_DATA.tradingHoursBn}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-zinc-50 dark:bg-zinc-800 text-center border border-zinc-200 dark:border-zinc-700">
                <span className="text-[10px] text-zinc-400 font-bold block">দৈনিক টার্নওভার (লেনদেন)</span>
                <p className="text-base font-black font-mono text-emerald-600 dark:text-emerald-400 mt-0.5">
                  ৳ {SHARE_MARKET_DATA.dailyTurnoverCrore.toLocaleString("bn-BD")} কোটি
                </p>
              </div>
            </div>
          </div>

          {/* Indices Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { name: "DSEX প্রধান সূচক", val: SHARE_MARKET_DATA.dsex.index, change: SHARE_MARKET_DATA.dsex.change, pct: SHARE_MARKET_DATA.dsex.changePercent },
              { name: "DSE30 ব্লু চিপ", val: SHARE_MARKET_DATA.dse30.index, change: SHARE_MARKET_DATA.dse30.change, pct: SHARE_MARKET_DATA.dse30.changePercent },
              { name: "DSES শরিয়াহ সূচক", val: SHARE_MARKET_DATA.dses.index, change: SHARE_MARKET_DATA.dses.change, pct: SHARE_MARKET_DATA.dses.changePercent },
              { name: "CASPI (সিএসই সামগ্রিক)", val: SHARE_MARKET_DATA.caspi.index, change: SHARE_MARKET_DATA.caspi.change, pct: SHARE_MARKET_DATA.caspi.changePercent },
            ].map((idx, i) => (
              <div key={i} className="p-4 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xs">
                <span className="text-xs font-bold text-zinc-500 block truncate">{idx.name}</span>
                <p className="text-xl font-black font-mono text-zinc-900 dark:text-white mt-1">
                  {idx.val.toFixed(2)}
                </p>
                <div className="flex items-center gap-1 text-xs font-bold font-mono text-emerald-600 dark:text-emerald-400 mt-1">
                  <span>+{idx.change.toFixed(2)}</span>
                  <span>(+{idx.pct}%)</span>
                </div>
              </div>
            ))}
          </div>

          {/* Market Breadth Summary */}
          <div className="p-4 rounded-2xl bg-zinc-100 dark:bg-zinc-800/60 flex items-center justify-around text-center text-xs">
            <div>
              <span className="text-zinc-500 block">দর বৃদ্ধি</span>
              <span className="font-black font-mono text-emerald-600 text-sm">{SHARE_MARKET_DATA.advancedCount}টি</span>
            </div>
            <div className="border-x border-zinc-300 dark:border-zinc-700 px-6">
              <span className="text-zinc-500 block">দর পতন</span>
              <span className="font-black font-mono text-rose-600 text-sm">{SHARE_MARKET_DATA.declinedCount}টি</span>
            </div>
            <div>
              <span className="text-zinc-500 block">অপরিবর্তিত</span>
              <span className="font-black font-mono text-zinc-700 dark:text-zinc-300 text-sm">{SHARE_MARKET_DATA.unchangedCount}টি</span>
            </div>
          </div>

          {/* Stocks Tables Sub-Tabs */}
          <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 p-6 shadow-xs space-y-4">
            <div className="flex items-center gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
              {[
                { id: "gainers", label: "শীর্ষ দর বৃদ্ধি (Top Gainers)" },
                { id: "losers", label: "শীর্ষ দর পতন (Top Losers)" },
                { id: "most_active", label: "সর্বাধিক লেনদেনকৃত শেয়ার" },
              ].map((st) => (
                <button
                  key={st.id}
                  onClick={() => setShareTab(st.id as any)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    shareTab === st.id
                      ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                      : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200"
                  }`}
                >
                  {st.label}
                </button>
              ))}
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800/60 text-zinc-500 font-bold">
                    <th className="py-2.5 px-3">কোম্পানির নাম (Ticker)</th>
                    <th className="py-2.5 px-3 text-right">ক্লোজিং দর (৳)</th>
                    <th className="py-2.5 px-3 text-right">পরিবর্তন (৳)</th>
                    <th className="py-2.5 px-3 text-right">শতাংশ (%)</th>
                    <th className="py-2.5 px-3 text-right">লেনদেন (কোটি)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                  {(shareTab === "gainers"
                    ? SHARE_MARKET_DATA.topGainers
                    : shareTab === "losers"
                    ? SHARE_MARKET_DATA.topLosers
                    : SHARE_MARKET_DATA.mostActive
                  ).map((stock, idx) => {
                    const isPositive = stock.changePrice >= 0;
                    return (
                      <tr key={idx} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/40">
                        <td className="py-2.5 px-3 font-bold text-zinc-900 dark:text-white">
                          <span>{stock.nameBn}</span>
                          <span className="text-[10px] text-zinc-400 font-mono ml-1.5 bg-zinc-100 dark:bg-zinc-800 px-1.5 py-0.5 rounded">
                            {stock.ticker}
                          </span>
                        </td>
                        <td className="py-2.5 px-3 font-mono font-black text-right text-zinc-800 dark:text-zinc-200">
                          ৳ {stock.closePrice.toFixed(2)}
                        </td>
                        <td className={`py-2.5 px-3 font-mono font-bold text-right ${isPositive ? "text-emerald-600" : "text-rose-600"}`}>
                          {isPositive ? `+${stock.changePrice.toFixed(2)}` : stock.changePrice.toFixed(2)}
                        </td>
                        <td className={`py-2.5 px-3 font-mono font-black text-right ${isPositive ? "text-emerald-600" : "text-rose-600"}`}>
                          {isPositive ? `+${stock.changePercent}%` : `${stock.changePercent}%`}
                        </td>
                        <td className="py-2.5 px-3 font-mono font-bold text-right text-zinc-600 dark:text-zinc-400">
                          ৳ {stock.turnoverCrore} কোটি
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT 6: PASSPORT, NID & BRTA OFFICIAL FEES */}
      {activeTab === "citizen_fees" && (
        <div className="mx-auto max-w-7xl space-y-6 animate-in fade-in duration-200">
          <div className="flex items-center gap-2 border-b border-zinc-200 dark:border-zinc-800 pb-3">
            {[
              { id: "passport", label: "ই-পাসপোর্ট সরকারি ফি তালিকা" },
              { id: "nid", label: "জাতীয় পরিচয়পত্র (NID) ফি ও সংশোধন" },
              { id: "brta", label: "বিআরটিএ ড্রাইভিং লাইসেন্স ও ফি" },
              { id: "dncrp", label: "ভোক্তা অধিকার সংরক্ষণ অভিযোগ" },
            ].map((sub) => (
              <button
                key={sub.id}
                onClick={() => setFeeSubTab(sub.id as any)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                  feeSubTab === sub.id
                    ? "bg-emerald-600 text-white"
                    : "bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300"
                }`}
              >
                {sub.label}
              </button>
            ))}
          </div>

          {/* Sub-tab 1: e-Passport */}
          {feeSubTab === "passport" && (
            <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 shadow-xs space-y-4">
              <h4 className="font-black text-sm text-zinc-900 dark:text-white">ই-পাসপোর্ট অফিশিয়াল সরকারি ফি চার্ট (১৫% ভ্যাট সহ)</h4>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-zinc-50 dark:bg-zinc-800/60 border-b border-zinc-200 dark:border-zinc-800 text-zinc-500 font-bold">
                    <tr>
                      <th className="py-2.5 px-3">পৃষ্ঠা ও মেয়াদ</th>
                      <th className="py-2.5 px-3">সাধারণ (১৫-২১ দিন)</th>
                      <th className="py-2.5 px-3">জরুরি (৭-১০ দিন)</th>
                      <th className="py-2.5 px-3">সুপার এক্সপ্রেস (২ দিন)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                    {ePassportFeeList.map((pass, idx) => (
                      <tr key={idx} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/40">
                        <td className="py-2.5 px-3 font-bold text-zinc-900 dark:text-white">
                          {pass.pages} পৃষ্ঠা • {pass.validityYears} বছর মেয়াদ
                        </td>
                        <td className="py-2.5 px-3 font-mono font-black text-emerald-700 dark:text-emerald-400">
                          ৳ {pass.regularFee.toLocaleString("bn-BD")}
                        </td>
                        <td className="py-2.5 px-3 font-mono font-black text-blue-700 dark:text-blue-400">
                          ৳ {pass.expressFee.toLocaleString("bn-BD")}
                        </td>
                        <td className="py-2.5 px-3 font-mono font-black text-purple-700 dark:text-purple-400">
                          ৳ {pass.superExpressFee.toLocaleString("bn-BD")}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Sub-tab 2: NID */}
          {feeSubTab === "nid" && (
            <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 shadow-xs space-y-4">
              <h4 className="font-black text-sm text-zinc-900 dark:text-white">জাতীয় পরিচয়পত্র (NID) সংশোধন ও রি-ইস্যু সরকারি ফি তালিকা</h4>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-zinc-50 dark:bg-zinc-800/60 border-b border-zinc-200 dark:border-zinc-800 text-zinc-500 font-bold">
                    <tr>
                      <th className="py-2.5 px-3">সেবার বিবরণ</th>
                      <th className="py-2.5 px-3">ধরন</th>
                      <th className="py-2.5 px-3 text-right">মোট ফি (১৫% ভ্যাট সহ)</th>
                      <th className="py-2.5 px-3">বিতরণের সময়</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                    {nidServiceFeeList.map((nid, idx) => (
                      <tr key={idx} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/40">
                        <td className="py-2.5 px-3 font-bold text-zinc-900 dark:text-white">{nid.serviceNameBn}</td>
                        <td className="py-2.5 px-3 text-zinc-500">{nid.type}</td>
                        <td className="py-2.5 px-3 font-mono font-black text-right text-emerald-700 dark:text-emerald-400">
                          ৳ {nid.totalFee.toLocaleString("bn-BD")}
                        </td>
                        <td className="py-2.5 px-3 text-zinc-600 dark:text-zinc-300">{nid.deliveryTimeBn}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Sub-tab 3: BRTA */}
          {feeSubTab === "brta" && (
            <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 shadow-xs space-y-4">
              <h4 className="font-black text-sm text-zinc-900 dark:text-white">বিআরটিএ ড্রাইভিং লাইসেন্স ও যানবাহন রেজিস্ট্রেশন ফি</h4>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-zinc-50 dark:bg-zinc-800/60 border-b border-zinc-200 dark:border-zinc-800 text-zinc-500 font-bold">
                    <tr>
                      <th className="py-2.5 px-3">সেবার শ্রেণি</th>
                      <th className="py-2.5 px-3">উদ্দেশ্য</th>
                      <th className="py-2.5 px-3 text-right">অফিশিয়াল ফি (৳)</th>
                      <th className="py-2.5 px-3">মেয়াদ</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                    {brtaFeeList.map((brta, idx) => (
                      <tr key={idx} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/40">
                        <td className="py-2.5 px-3 font-bold text-zinc-900 dark:text-white">{brta.categoryBn}</td>
                        <td className="py-2.5 px-3 text-zinc-600 dark:text-zinc-300">{brta.purposeBn}</td>
                        <td className="py-2.5 px-3 font-mono font-black text-right text-amber-700 dark:text-amber-400">
                          ৳ {brta.feeAmount.toLocaleString("bn-BD")}
                        </td>
                        <td className="py-2.5 px-3 text-zinc-500">{brta.validityBn}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Sub-tab 4: DNCRP */}
          {feeSubTab === "dncrp" && (
            <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 shadow-xs space-y-4">
              <h4 className="font-black text-sm text-zinc-900 dark:text-white">জাতীয় ভোক্তা অধিকার সংরক্ষণ অধিদপ্তর (DNCRP) অভিযোগ নির্দেশিকা</h4>
              <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                কোনো দোকান বা ব্যবসায়ী যদি পণ্যের গায়ে লেখা মূল্যের চেয়ে বেশি দাম রাখে, মেয়াদোত্তীর্ণ পণ্য বিক্রি করে, ওজনে কম দেয় বা প্রতারণা করে—তাহলে ভোক্তা অধিকার সংরক্ষণ আইন ২০০৯ অনুযায়ী অভিযোগ করে আরোপিত জরিমানার ২৫% নগদ পুরস্কার পাওয়া যায়।
              </p>
              <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-950 dark:text-emerald-200 flex items-center justify-between">
                <span>ভোক্তা বাতায়ন হটলাইন (টোল-ফ্রি): <strong>১৬১২১</strong></span>
                <a
                  href="https://dncrp.portal.gov.bd"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold underline"
                >
                  অনলাইনে অভিযোগ পোর্টাল ↗
                </a>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function GovServicesPage() {
  return (
    <Suspense fallback={<div className="min-h-screen p-8 text-center text-xs text-zinc-500">লোড হচ্ছে...</div>}>
      <GovServicesContent />
    </Suspense>
  );
}
