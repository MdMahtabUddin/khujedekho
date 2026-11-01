// app/gov-services/page.tsx - Comprehensive Bangladesh National Civic Portal: Govt Jobs, Education, Vaccines, Tax/Bills, Share Market & Fees
"use client";

import React, { useState, useEffect, useMemo, useCallback, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useLanguage } from "@/components/LanguageContext";
import {
  GOVT_JOB_CIRCULARS,
  getJobDeadlineCountdown,
  EDUCATION_BOARD_UPDATES,
  getLiveEducationUpdates,
  VACCINATION_SCHEDULE,
  INCOME_TAX_SLABS,
  UTILITY_BILL_GUIDELINES,
  SHARE_MARKET_DATA,
  getDseMarketStatus,
  GovtJobCircular,
  PRIZE_BOND_DRAWS,
  checkPrizeBondMatch,
  UNIVERSITY_ADMISSIONS,
  calculateElectricityBill,
  convertLandArea,
  calculateZakat,
  CITIZEN_RIGHTS_SERVICES,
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
  Calculator,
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
  Share2,
  Download,
  MapPin,
  Radio,
} from "lucide-react";

function GovServicesContent() {
  const { lang } = useLanguage();
  const searchParams = useSearchParams();

  // Tab state
  type TabKey =
    | "jobs"
    | "education"
    | "prizebond"
    | "smart_tools"
    | "share_market"
    | "tax_bills"
    | "health_vaccine"
    | "citizen_fees";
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

  // Live education-board status (re-evaluated every minute against the Dhaka clock)
  const [eduNow, setEduNow] = useState<Date | null>(null);
  useEffect(() => {
    setEduNow(new Date());
  }, [ticker]);
  const liveEduUpdates = useMemo(() => getLiveEducationUpdates(eduNow), [eduNow]);

  // 1. JOBS FILTERS, COUNTERS & STATE (STRICT LIVE DATA - NO EXPIRED DEFAULT)
  const [jobCategoryFilter, setJobCategoryFilter] = useState<string>("all");
  const [jobStatusFilter, setJobStatusFilter] = useState<"active" | "urgent" | "mega" | "all" | "closed">("active");
  const [jobSearchQuery, setJobSearchQuery] = useState("");
  const [showSmsGuide, setShowSmsGuide] = useState(false);
  const [jobCopiedId, setJobCopiedId] = useState<string | null>(null);

  // Live Notice Board Scraper Feed State (Teletalk & Bangladesh Bank Live)
  const [liveNoticeFeed, setLiveNoticeFeed] = useState<any[]>([]);
  const [liveFeedLastSync, setLiveFeedLastSync] = useState<string>("লাইভ সিঙ্ক হচ্ছে...");
  const [isFetchingLiveJobs, setIsFetchingLiveJobs] = useState<boolean>(false);
  const [jobViewTab, setJobViewTab] = useState<"detailed" | "live_feed">("detailed");

  const fetchGovJobsApi = useCallback(async () => {
    setIsFetchingLiveJobs(true);
    try {
      const res = await fetch("/api/gov-jobs?includeFeed=true", { cache: "no-store" });
      if (res.ok) {
        const json = await res.json();
        if (json.success) {
          if (json.liveFeed && json.liveFeed.length > 0) {
            setLiveNoticeFeed(json.liveFeed);
          }
          setLiveFeedLastSync(json.displayTimeBn || "আজকের লাইভ ডাটা");
        }
      }
    } catch (err) {
      console.warn("Failed to load /api/gov-jobs:", err);
    } finally {
      setIsFetchingLiveJobs(false);
    }
  }, []);

  useEffect(() => {
    fetchGovJobsApi();
    const interval = setInterval(fetchGovJobsApi, 10 * 60 * 1000);
    return () => clearInterval(interval);
  }, [fetchGovJobsApi]);

  const activeJobsCount = useMemo(() => {
    return GOVT_JOB_CIRCULARS.filter((j) => !getJobDeadlineCountdown(j.deadlineDate).isExpired).length;
  }, [ticker]);

  const activeVacanciesCount = useMemo(() => {
    return GOVT_JOB_CIRCULARS.filter((j) => !getJobDeadlineCountdown(j.deadlineDate).isExpired).reduce(
      (sum, j) => sum + j.totalVacancies,
      0
    );
  }, [ticker]);

  const urgentJobsCount = useMemo(() => {
    return GOVT_JOB_CIRCULARS.filter((j) => {
      const cd = getJobDeadlineCountdown(j.deadlineDate);
      return !cd.isExpired && (cd.days <= 3 || !!j.isUrgent);
    }).length;
  }, [ticker]);

  const megaJobsCount = useMemo(() => {
    return GOVT_JOB_CIRCULARS.filter((j) => !getJobDeadlineCountdown(j.deadlineDate).isExpired && j.totalVacancies >= 80).length;
  }, [ticker]);

  const filteredJobs = useMemo(() => {
    return GOVT_JOB_CIRCULARS.filter((job) => {
      const matchCat = jobCategoryFilter === "all" || job.category === jobCategoryFilter;
      const cd = getJobDeadlineCountdown(job.deadlineDate);
      let matchStatus = true;
      if (jobStatusFilter === "active") {
        matchStatus = !cd.isExpired;
      } else if (jobStatusFilter === "urgent") {
        matchStatus = !cd.isExpired && (cd.days <= 3 || !!job.isUrgent);
      } else if (jobStatusFilter === "mega") {
        matchStatus = !cd.isExpired && job.totalVacancies >= 80;
      } else if (jobStatusFilter === "closed") {
        matchStatus = cd.isExpired;
      }
      const q = jobSearchQuery.toLowerCase().trim();
      const matchQ =
        !q ||
        job.postTitleBn.toLowerCase().includes(q) ||
        job.organizationBn.toLowerCase().includes(q) ||
        job.organizationEn.toLowerCase().includes(q) ||
        job.educationQualificationBn.toLowerCase().includes(q) ||
        (job.circularNoticeNo && job.circularNoticeNo.toLowerCase().includes(q)) ||
        (job.postingAreaBn && job.postingAreaBn.toLowerCase().includes(q));
      return matchCat && matchStatus && matchQ;
    });
  }, [jobCategoryFilter, jobStatusFilter, jobSearchQuery, ticker]);

  const handleShareJob = async (job: GovtJobCircular) => {
    const cd = getJobDeadlineCountdown(job.deadlineDate);
    const shareText = `📌 সরকারি চাকরি সার্কুলার: ${job.postTitleBn}\n🏢 প্রতিষ্ঠান: ${job.organizationBn}\n👥 শূন্যপদ: ${job.totalVacancies.toLocaleString("bn-BD")} টি | বেতন: ${job.salaryGradeBn}\n⏰ ডেডলাইন: ${cd.textBn}\n🔗 অনলাইন আবেদন: ${job.applyUrl}\n\nখুঁজে দেখুন বাংলাদেশ: https://khujedekho.vercel.app/gov-services?tab=jobs`;

    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: job.postTitleBn,
          text: shareText,
          url: job.applyUrl,
        });
        return;
      } catch (e) {
        // Fallback to clipboard
      }
    }
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(shareText);
      setJobCopiedId(job.id);
      setTimeout(() => setJobCopiedId(null), 2500);
    }
  };

  // 2. EDUCATION: BOARD + UNIVERSITY SUB-TAB
  const [eduSubTab, setEduSubTab] = useState<"board" | "live_notices" | "university">("board");
  const [univSearchQuery, setUnivSearchQuery] = useState("");
  const [eduNoticeSearchQuery, setEduNoticeSearchQuery] = useState("");
  const [eduNoticeCategory, setEduNoticeCategory] = useState<string>("all");
  const [liveEduNotices, setLiveEduNotices] = useState<any[]>([]);
  const [isFetchingEduNotices, setIsFetchingEduNotices] = useState(false);
  const [eduNoticesLastSync, setEduNoticesLastSync] = useState<string>("");

  const fetchEduNotices = useCallback(async () => {
    setIsFetchingEduNotices(true);
    try {
      const res = await fetch("/api/education-notices");
      if (res.ok) {
        const data = await res.json();
        if (data.notices) {
          setLiveEduNotices(data.notices);
          setEduNoticesLastSync(new Date().toLocaleTimeString("bn-BD", { hour: "2-digit", minute: "2-digit" }));
        }
      }
    } catch (err) {
      console.warn("Failed to load edu notices:", err);
    } finally {
      setIsFetchingEduNotices(false);
    }
  }, []);

  useEffect(() => {
    fetchEduNotices();
  }, [fetchEduNotices]);

  const filteredEduNotices = useMemo(() => {
    return liveEduNotices.filter((n) => {
      const matchCat = eduNoticeCategory === "all" || n.category === eduNoticeCategory;
      const q = eduNoticeSearchQuery.toLowerCase().trim();
      const matchQ = !q || n.titleBn.toLowerCase().includes(q) || n.sourceNameBn.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [liveEduNotices, eduNoticeCategory, eduNoticeSearchQuery]);

  const filteredUniversities = useMemo(() => {
    const q = univSearchQuery.toLowerCase().trim();
    if (!q) return UNIVERSITY_ADMISSIONS;
    return UNIVERSITY_ADMISSIONS.filter(
      (u) =>
        u.universityNameBn.toLowerCase().includes(q) ||
        u.unitNameBn.toLowerCase().includes(q) ||
        u.clusterTypeBn.toLowerCase().includes(q)
    );
  }, [univSearchQuery]);

  const [copiedId, setCopiedId] = useState<string | null>(null);
  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  // 3. PRIZE BOND CHECKER STATE
  const [bondInput, setBondInput] = useState("");
  const [selectedDrawNumber, setSelectedDrawNumber] = useState<number>(117);
  const [bondCheckResult, setBondCheckResult] = useState<{
    hasChecked: boolean;
    inputNumber: string;
    isMatch: boolean;
    matchedDraws: {
      drawNumber: number;
      drawDateBn: string;
      tierNameBn: string;
      amountTk: number;
      afterTaxTk: number;
    }[];
  } | null>(null);

  const handleCheckPrizeBond = (overrideNumber?: string) => {
    const target = overrideNumber !== undefined ? overrideNumber : bondInput;
    if (!target.trim()) return;
    const res = checkPrizeBondMatch(target.trim());
    setBondCheckResult({
      hasChecked: true,
      inputNumber: target.trim(),
      isMatch: res.isMatch,
      matchedDraws: res.matchedDraws,
    });
  };

  // 4. SMART CIVIC TOOLS (ELECTRICITY, LAND AREA, ZAKAT)
  const requestedTool = (searchParams?.get("tool") as "electricity" | "land" | "zakat") || "land";
  const [smartToolTab, setSmartToolTab] = useState<"electricity" | "land" | "zakat">(requestedTool);

  useEffect(() => {
    const t = searchParams?.get("tool");
    if (t === "electricity" || t === "land" || t === "zakat") {
      setSmartToolTab(t);
    }
  }, [searchParams]);

  // Electricity state
  const [electricUnits, setElectricUnits] = useState<number>(160);
  const electricityCalculation = useMemo(
    () => calculateElectricityBill(electricUnits),
    [electricUnits]
  );

  // Land converter state
  const [landValue, setLandValue] = useState<number>(1);
  const [landFromUnit, setLandFromUnit] = useState<
    "decimal" | "katha" | "bigha" | "acre" | "chhatak" | "sqft" | "sqm"
  >("katha");
  const landCalculation = useMemo(
    () => convertLandArea(landValue, landFromUnit),
    [landValue, landFromUnit]
  );

  // Zakat state
  const [zCash, setZCash] = useState<number>(120000);
  const [zBank, setZBank] = useState<number>(80000);
  const [zGoldGrams, setZGoldGrams] = useState<number>(0);
  const [zSilverGrams, setZSilverGrams] = useState<number>(0);
  const [zStock, setZStock] = useState<number>(0);
  const [zDebts, setZDebts] = useState<number>(25000);
  const zakatCalculation = useMemo(
    () => calculateZakat(zCash, zBank, zGoldGrams, zSilverGrams, zStock, zDebts),
    [zCash, zBank, zGoldGrams, zSilverGrams, zStock, zDebts]
  );

  // 5. VACCINE FILTER
  const [vaccineAgeFilter, setVaccineAgeFilter] = useState<string>("all");
  const filteredVaccines = useMemo(() => {
    if (vaccineAgeFilter === "all") return VACCINATION_SCHEDULE;
    return VACCINATION_SCHEDULE.filter((v) =>
      vaccineAgeFilter === "child" ? !v.id.includes("hpv") : v.id.includes("hpv")
    );
  }, [vaccineAgeFilter]);

  // 6. TAX CALCULATOR
  const [annualIncome, setAnnualIncome] = useState<number>(600000);
  const [isFemaleOrSenior, setIsFemaleOrSenior] = useState(false);

  const calculatedTax = useMemo(() => {
    const taxFreeLimit = isFemaleOrSenior ? 400000 : 350000;
    let taxable = Math.max(0, annualIncome - taxFreeLimit);
    if (taxable === 0) return 0;

    let totalTax = 0;
    const slab1 = Math.min(taxable, 100000);
    totalTax += slab1 * 0.05;
    taxable -= slab1;

    if (taxable > 0) {
      const slab2 = Math.min(taxable, 400000);
      totalTax += slab2 * 0.1;
      taxable -= slab2;
    }

    if (taxable > 0) {
      const slab3 = Math.min(taxable, 500000);
      totalTax += slab3 * 0.15;
      taxable -= slab3;
    }

    if (taxable > 0) {
      const slab4 = Math.min(taxable, 500000);
      totalTax += slab4 * 0.2;
      taxable -= slab4;
    }

    if (taxable > 0) {
      totalTax += taxable * 0.25;
    }

    return Math.round(totalTax);
  }, [annualIncome, isFemaleOrSenior]);

  // 7. SHARE MARKET STATUS & REAL-TIME DATA
  const [shareMarketData, setShareMarketData] = useState<any>(SHARE_MARKET_DATA);
  const [liveMarketStatus, setLiveMarketStatus] = useState<any>(getDseMarketStatus());
  const [shareTab, setShareTab] = useState<"gainers" | "losers" | "most_active">("gainers");

  const fetchLiveShareMarket = useCallback(async () => {
    try {
      const res = await fetch("/api/share-market");
      if (res.ok) {
        const data = await res.json();
        if (data.overview) {
          setShareMarketData(data.overview);
          setLiveMarketStatus(data.marketStatus);
        }
      }
    } catch (err) {
      console.warn("Share market fetch failed:", err);
    }
  }, []);

  useEffect(() => {
    fetchLiveShareMarket();
    const interval = setInterval(fetchLiveShareMarket, 60000); // 1-minute live update
    return () => clearInterval(interval);
  }, [fetchLiveShareMarket]);

  // 8. CITIZEN FEES & RIGHTS SUB-TAB
  const [feeSubTab, setFeeSubTab] = useState<"passport" | "nid" | "brta" | "dncrp" | "legalaid" | "bdris">("passport");

  const SERVICE_MODULES: {
    id: TabKey;
    titleBn: string;
    subtitleBn: string;
    badgeBn: string;
    icon: any;
    activeGrad: string;
    iconColor: string;
    heroTitleBn: string;
    heroDescBn: string;
  }[] = [
    {
      id: "jobs",
      titleBn: "সরকারি চাকরি ও সার্কুলার",
      subtitleBn: "বিপিএসসি, ব্যাংক, পেট্রোবাংলা ও টেলিটক",
      badgeBn: `${activeJobsCount.toLocaleString("bn-BD")}টি চলমান`,
      icon: Briefcase,
      activeGrad: "from-emerald-600 via-teal-600 to-emerald-700 text-white shadow-lg shadow-emerald-600/25 ring-2 ring-emerald-500/40",
      iconColor: "text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60",
      heroTitleBn: "সরকারি চাকরির লাইভ সার্কুলার, ডেডলাইন কাউন্টডাউন ও টেলিটক নোটিশ বোর্ড",
      heroDescBn:
        "বিসিএস ক্যাডার, সরকারি ব্যাংক, পেট্রোবাংলা, বন্দর ও মন্ত্রণালয়ের চলমান নিয়োগ বিজ্ঞপ্তি, শূন্যপদ, আবেদনের শেষ সময় এবং সরাসরি টেলিটক অনলাইন আবেদন লিংক।",
    },
    {
      id: "education",
      titleBn: "শিক্ষা বোর্ড ও ভর্তি",
      subtitleBn: "এসএসসি, এইচএসসি ও বিশ্ববিদ্যালয় ভর্তি",
      badgeBn: "লাইভ নোটিশ",
      icon: GraduationCap,
      activeGrad: "from-blue-600 via-indigo-600 to-blue-700 text-white shadow-lg shadow-blue-600/25 ring-2 ring-blue-500/40",
      iconColor: "text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60",
      heroTitleBn: "এসএসসি-এইচএসসি বোর্ড ফলাফল, শিক্ষা মন্ত্রণালয় নোটিশ ও বিশ্ববিদ্যালয় ভর্তি গাইড",
      heroDescBn:
        "১১টি শিক্ষা বোর্ডের পরীক্ষা ও ফলাফলের লাইভ টাইমলাইন, খাতা পুনর্নিরীক্ষণ নিয়ম, মাউশি নোটিশ স্ট্রিম এবং পাবলিক ও গুচ্ছ বিশ্ববিদ্যালয় ভর্তি তথ্য।",
    },
    {
      id: "prizebond",
      titleBn: "প্রাইজবন্ড ড্র ও চেকার",
      subtitleBn: "১০০ টাকা বন্ডের ফলাফল ও নম্বর যাচাই",
      badgeBn: "১১৭তম ড্র",
      icon: Award,
      activeGrad: "from-amber-600 via-orange-600 to-amber-700 text-white shadow-lg shadow-amber-600/25 ring-2 ring-amber-500/40",
      iconColor: "text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/60",
      heroTitleBn: "বাংলাদেশ ব্যাংক ১০০ টাকা প্রাইজবন্ড ড্র ফলাফল ও তাৎক্ষণিক নম্বর যাচাই",
      heroDescBn:
        "আপনার ৭ ডিজিটের প্রাইজবন্ড নম্বর লিখে ১ ক্লিকেই যাচাই করুন সর্বশেষ ড্র-সমূহে ৬ লাখ বা ১ লাখ টাকার পুরস্কার জিতেছেন কি না।",
    },
    {
      id: "smart_tools",
      titleBn: "স্মার্ট নাগরিক ক্যালকুলেটর",
      subtitleBn: "বিদ্যুৎ বিল, জমির মাপ ও যাকাত হিসাব",
      badgeBn: "৩টি টুল",
      icon: Calculator,
      activeGrad: "from-purple-600 via-violet-600 to-indigo-700 text-white shadow-lg shadow-purple-600/25 ring-2 ring-purple-500/40",
      iconColor: "text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-950/60",
      heroTitleBn: "বিইআরসি বিদ্যুৎ বিল স্ল্যাব, জমির শতক-কাঠা কনভার্টার ও যাকাত ক্যালকুলেটর",
      heroDescBn:
        "মাসিক ব্যবহৃত ইউনিট থেকে ভ্যাটসহ বিদ্যুৎ বিল হিসাব, শতক-কাঠা-বিঘা-বর্গফুট রূপান্তর এবং স্বর্ণ-রৌপ্য নিসাব অনুযায়ী যাকাত হিসাব করুন।",
    },
    {
      id: "share_market",
      titleBn: "ডিএসই শেয়ার বাজার লাইভ",
      subtitleBn: "DSEX সূচক, টার্নওভার ও শীর্ষ শেয়ার",
      badgeBn: "DSE লাইভ",
      icon: TrendingUp,
      activeGrad: "from-sky-600 via-cyan-600 to-blue-700 text-white shadow-lg shadow-sky-600/25 ring-2 ring-sky-500/40",
      iconColor: "text-sky-600 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/60",
      heroTitleBn: "ঢাকা স্টক এক্সচেঞ্জ (DSE) ও সিএসই পুঁজিবাজার লাইভ সূচক ও লেনদেন চিত্র",
      heroDescBn:
        "DSEX, DSE30 ও DSES শরিয়াহ সূচকের রিয়েল-টাইম আপডেট, দৈনিক টার্নওভার এবং শীর্ষ দর বৃদ্ধি ও দর পতনের তালিকা।",
    },
    {
      id: "tax_bills",
      titleBn: "আয়কর ও ইউটিলিটি বিল",
      subtitleBn: "NBR ই-রিটার্ন কর স্ল্যাব ও বিল গাইড",
      badgeBn: "e-Return",
      icon: Receipt,
      activeGrad: "from-teal-600 via-emerald-600 to-cyan-700 text-white shadow-lg shadow-teal-600/25 ring-2 ring-teal-500/40",
      iconColor: "text-teal-600 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/60",
      heroTitleBn: "জাতীয় রাজস্ব বোর্ড (NBR) অনলাইন আয়কর হিসাব ও সরকারি ইউটিলিটি বিল গাইড",
      heroDescBn:
        "আপনার বার্ষিক আয় অনুযায়ী করমুক্ত সীমা ও প্রদেয় আয়কর হিসাব করুন এবং বিদ্যুৎ, গ্যাস ও ওয়াসা প্রিপেইড মিটার রিচার্জের নিয়ম জানুন।",
    },
    {
      id: "health_vaccine",
      titleBn: "স্বাস্থ্য ও ইপিআই টিকাদান",
      subtitleBn: "শিশু ও কিশোরীদের সরকারি টিকা শিডিউল",
      badgeBn: `${VACCINATION_SCHEDULE.length}টি টিকা`,
      icon: HeartPulse,
      activeGrad: "from-rose-600 via-pink-600 to-rose-700 text-white shadow-lg shadow-rose-600/25 ring-2 ring-rose-500/40",
      iconColor: "text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/60",
      heroTitleBn: "জাতীয় সম্প্রসারিত টিকাদান কর্মসূচি (EPI) ও জরুরি স্বাস্থ্য সহায়তা গাইড",
      heroDescBn:
        "নবজাতক থেকে ১৫ মাস বয়সী শিশুদের সরকারি টিকা ও কিশোরীদের জরায়ুমুখ ক্যান্সার (HPV) টিকার বয়স, ডোজ ও স্বাস্থ্য বাতায়ন হেল্পলাইন।",
    },
    {
      id: "citizen_fees",
      titleBn: "পাসপোর্ট, এনআইডি ও অধিকার",
      subtitleBn: "ই-পাসপোর্ট, বিআরটিএ ফি ও ভোক্তা অধিকার",
      badgeBn: "৬টি গাইড",
      icon: ShieldCheck,
      activeGrad: "from-indigo-600 via-blue-600 to-violet-700 text-white shadow-lg shadow-indigo-600/25 ring-2 ring-indigo-500/40",
      iconColor: "text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60",
      heroTitleBn: "ই-পাসপোর্ট, এনআইডি, বিআরটিএ সরকারি ফি চার্ট ও নাগরিক অধিকার পোর্টাল",
      heroDescBn:
        "দালালমুক্ত ই-পাসপোর্ট, এনআইডি সংশোধন ও ড্রাইভিং লাইসেন্সের প্রকৃত সরকারি ফি, ভোক্তা অধিকার (২৫% ক্ষতিপূরণ), লিগ্যাল এইড ও জন্ম নিবন্ধন গাইড।",
    },
  ];

  const activeModule = SERVICE_MODULES.find((m) => m.id === activeTab) || SERVICE_MODULES[0];

  const handleSelectTab = (tabId: TabKey) => {
    setActiveTab(tabId);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("tab", tabId);
      window.history.replaceState(null, "", url.toString());
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50/60 dark:bg-zinc-950 py-5 sm:py-8 px-4 sm:px-6 lg:px-8 space-y-6">
      {/* Top Breadcrumb & Multi-Service Badge */}
      <div className="mx-auto max-w-7xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline"
        >
          <ArrowRight className="h-4 w-4 rotate-180" />
          <span>{lang === "bn" ? "মূল পাতায় ফিরুন" : "Back to Home"}</span>
        </Link>
        <div className="flex items-center gap-2 flex-wrap">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 dark:bg-emerald-950/80 px-3 py-1 text-xs font-bold text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>{lang === "bn" ? "৮-ইন-১ জাতীয় সরকারি ও নাগরিক সেবা সুপার-হাব" : "8-in-1 National Citizen & Govt Service Hub"}</span>
          </span>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* UNIFIED MULTI-SERVICE COMMAND HUB (HERO + ALL 8 MENUS CLEARLY VISIBLE)     */}
      {/* ========================================================================= */}
      <div className="mx-auto max-w-7xl rounded-3xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-lg overflow-hidden">
        {/* Top Compact Dynamic Hero Banner */}
        <div className="bg-gradient-to-r from-emerald-950 via-teal-900 to-zinc-950 text-white p-5 sm:p-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 -mt-10 -mr-10 h-64 w-64 rounded-full bg-emerald-500/15 blur-3xl pointer-events-none" />
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="max-w-3xl space-y-2">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold text-emerald-200 backdrop-blur-md border border-white/15">
                <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                <span>সক্রিয় সেবা: {activeModule.titleBn}</span>
                <span className="rounded-full bg-emerald-500/30 px-2 py-0.2 text-[10px] font-black text-white">
                  {activeModule.badgeBn}
                </span>
              </div>
              <h1 className="text-xl sm:text-3xl font-black tracking-tight leading-snug">
                {activeModule.heroTitleBn}
              </h1>
              <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed">
                {activeModule.heroDescBn}
              </p>
            </div>

            {/* Quick Summary Counter Box */}
            <div className="grid grid-cols-3 gap-2 sm:gap-3 shrink-0 bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-3 text-center">
              <div className="px-2">
                <p className="text-[10px] font-bold text-emerald-200">মোট নাগরিক সেবা</p>
                <p className="text-base sm:text-lg font-black text-white">৮টি মডিউল</p>
              </div>
              <div className="px-2 border-x border-white/15">
                <p className="text-[10px] font-bold text-emerald-200">চলমান চাকরি</p>
                <p className="text-base sm:text-lg font-black text-amber-300">
                  {activeJobsCount.toLocaleString("bn-BD")}টি
                </p>
              </div>
              <div className="px-2">
                <p className="text-[10px] font-bold text-emerald-200">ডেটা স্ট্যাটাস</p>
                <p className="text-xs sm:text-sm font-black text-emerald-300 mt-0.5">১০০% লাইভ</p>
              </div>
            </div>
          </div>
        </div>

        {/* ALL 8 SERVICE MENUS — 4x2 BENTO GRID (100% VISIBLE WITHOUT CUTOFF OR SCROLLING) */}
        <div className="p-4 sm:p-6 bg-zinc-50/70 dark:bg-zinc-900/90 border-t border-zinc-200/80 dark:border-zinc-800">
          <div className="flex items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-black uppercase tracking-wider text-zinc-700 dark:text-zinc-200">
                সকল সরকারি ও নাগরিক সেবা মেনু (যেকোনো সেবা নির্বাচন করুন)
              </span>
            </div>
            <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800">
              ৮টি সেবা এক পাতায়
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
            {SERVICE_MODULES.map((mod) => {
              const Icon = mod.icon;
              const isActive = activeTab === mod.id;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => handleSelectTab(mod.id)}
                  className={`group relative flex flex-col justify-between text-left rounded-2xl p-3 sm:p-3.5 transition-all cursor-pointer active:scale-98 ${
                    isActive
                      ? `bg-gradient-to-br ${mod.activeGrad} scale-[1.01]`
                      : "bg-white dark:bg-zinc-850 hover:bg-emerald-50/40 dark:hover:bg-zinc-800 border border-zinc-200/90 dark:border-zinc-800 hover:border-emerald-400/70 shadow-2xs"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 w-full mb-2">
                    <div
                      className={`flex h-9 w-9 items-center justify-center rounded-xl shrink-0 transition-transform group-hover:scale-105 ${
                        isActive ? "bg-white/20 text-white" : mod.iconColor
                      }`}
                    >
                      <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                    </div>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-black shrink-0 ${
                        isActive
                          ? "bg-white/25 text-white"
                          : "bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300"
                      }`}
                    >
                      {mod.badgeBn}
                    </span>
                  </div>

                  <div>
                    <h2
                      className={`font-black text-xs sm:text-sm leading-snug ${
                        isActive ? "text-white" : "text-zinc-900 dark:text-zinc-100 group-hover:text-emerald-700 dark:group-hover:text-emerald-400"
                      }`}
                    >
                      {mod.titleBn}
                    </h2>
                    <p
                      className={`text-[10px] sm:text-[11px] mt-0.5 line-clamp-1 ${
                        isActive ? "text-white/85 font-medium" : "text-zinc-500 dark:text-zinc-400"
                      }`}
                    >
                      {mod.subtitleBn}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* TAB CONTENT 1: GOVT JOBS & DEADLINE COUNTDOWN */}
      {activeTab === "jobs" && (
        <div className="mx-auto max-w-7xl space-y-6 animate-in fade-in duration-200">
          {/* Real-time Verification & Trust Header */}
          <div className="p-3.5 sm:p-4 rounded-3xl bg-gradient-to-r from-emerald-500/10 via-emerald-500/5 to-teal-500/10 border border-emerald-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs shadow-xs">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-black text-emerald-900 dark:text-emerald-200 text-xs sm:text-sm">
                    শতভাগ লাইভ ও যাচাইকৃত সরকারি নিয়োগ সার্কুলার
                  </span>
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
                </div>
                <p className="text-[11px] text-zinc-600 dark:text-zinc-400 mt-0.5">
                  বিপিএসসি (BPSC), মন্ত্রণালয় ও টেলিটকের অফিসিয়াল গেজেট থেকে সরাসরি সিঙ্ক করা। কোনো মেয়াদোত্তীর্ণ বা ভুয়া সার্কুলার এখানে থাকবে না।
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span className="px-3 py-1 rounded-xl bg-emerald-600/15 text-emerald-800 dark:text-emerald-300 font-bold text-[11px] border border-emerald-500/30">
                ✓ Teletalk লাইভ সিঙ্ক
              </span>
            </div>
          </div>

          {/* Quick Real-Time Telemetry Stats Bar */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <div className="rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-4 flex items-center gap-3 shadow-xs">
              <div className="h-10 w-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                <Briefcase className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400 font-medium">সক্রিয় সরকারি সার্কুলার</p>
                <p className="text-base sm:text-lg font-black text-zinc-900 dark:text-white">
                  {activeJobsCount.toLocaleString("bn-BD")} টি প্রতিষ্ঠান
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-4 flex items-center gap-3 shadow-xs">
              <div className="h-10 w-10 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                <Building className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400 font-medium">মোট সক্রিয় শূন্যপদ</p>
                <p className="text-base sm:text-lg font-black text-blue-600 dark:text-blue-400">
                  {activeVacanciesCount.toLocaleString("bn-BD")} টি পদ
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-4 flex items-center gap-3 shadow-xs">
              <div className="h-10 w-10 rounded-xl bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 flex items-center justify-center shrink-0">
                <Flame className="h-5 w-5 animate-pulse" />
              </div>
              <div>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400 font-medium">ডেডলাইন সন্নিকটে (জরুরি)</p>
                <p className="text-base sm:text-lg font-black text-rose-600 dark:text-rose-400">
                  {urgentJobsCount.toLocaleString("bn-BD")} টি বিজ্ঞপ্তি
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-4 flex items-center gap-3 shadow-xs">
              <div className="h-10 w-10 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400 font-medium">উৎস সত্যতা</p>
                <p className="text-xs sm:text-sm font-black text-emerald-700 dark:text-emerald-400">
                  ১০০% সরকারি গেজেট ও Teletalk
                </p>
              </div>
            </div>
          </div>

          {/* Collapsible Teletalk SMS Application & Payment Format Guide */}
          <div className="rounded-3xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/50 dark:bg-emerald-950/20 p-4 sm:p-5 transition-all">
            <button
              onClick={() => setShowSmsGuide(!showSmsGuide)}
              className="w-full flex items-center justify-between gap-3 text-left font-bold text-xs sm:text-sm text-emerald-950 dark:text-emerald-200 cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>টেলিটক এসএমএস আবেদন ফরম্যাট ও ফি জমা দেওয়ার পূর্ণাঙ্গ নির্দেশিকা</span>
                <span className="rounded-full bg-emerald-200 dark:bg-emerald-900 text-emerald-800 dark:text-emerald-300 text-[10px] px-2 py-0.5 font-bold">
                  ১৬২২২ হেল্প
                </span>
              </div>
              <div className="flex items-center gap-1 text-xs text-emerald-700 dark:text-emerald-400">
                <span>{showSmsGuide ? "লুকান" : "নির্দেশিকা দেখুন"}</span>
                {showSmsGuide ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </div>
            </button>

            {showSmsGuide && (
              <div className="mt-4 pt-4 border-t border-emerald-200/60 dark:border-emerald-800/60 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 text-xs text-zinc-700 dark:text-zinc-300 animate-in fade-in duration-200">
                <div className="p-3 rounded-2xl bg-white dark:bg-zinc-900 border border-emerald-100 dark:border-emerald-900/40 space-y-1.5">
                  <span className="font-black text-emerald-700 dark:text-emerald-400 text-xs">ধাপ ১: অনলাইন ফরম</span>
                  <p className="text-[11px] leading-relaxed text-zinc-600 dark:text-zinc-400">
                    নির্দিষ্ট পোর্টালে (যেমন: bpsc.teletalk.com.bd) গিয়ে ফরম পূরণ করুন এবং Applicant's Copy তে <strong>User ID</strong> সংগ্রহ করুন।
                  </p>
                </div>

                <div className="p-3 rounded-2xl bg-white dark:bg-zinc-900 border border-emerald-100 dark:border-emerald-900/40 space-y-1.5">
                  <span className="font-black text-emerald-700 dark:text-emerald-400 text-xs">ধাপ ২: ১ম SMS পাঠান</span>
                  <p className="text-[11px] font-mono bg-zinc-100 dark:bg-zinc-800 p-1.5 rounded-lg text-emerald-800 dark:text-emerald-300">
                    KEYWORD &lt;space&gt; User_ID
                  </p>
                  <p className="text-[10px] text-zinc-500">১৬২২২ নম্বরে পাঠান। ফিরতি মেসেজে PIN নম্বর আসবে।</p>
                </div>

                <div className="p-3 rounded-2xl bg-white dark:bg-zinc-900 border border-emerald-100 dark:border-emerald-900/40 space-y-1.5">
                  <span className="font-black text-emerald-700 dark:text-emerald-400 text-xs">ধাপ ৩: ২য় SMS পাঠান</span>
                  <p className="text-[11px] font-mono bg-zinc-100 dark:bg-zinc-800 p-1.5 rounded-lg text-emerald-800 dark:text-emerald-300">
                    KEYWORD &lt;space&gt; YES &lt;space&gt; PIN
                  </p>
                  <p className="text-[10px] text-zinc-500">টাকা কেটে নিয়ে কনফার্মেশন ও Password পাঠানো হবে।</p>
                </div>

                <div className="p-3 rounded-2xl bg-white dark:bg-zinc-900 border border-emerald-100 dark:border-emerald-900/40 space-y-1.5">
                  <span className="font-black text-emerald-700 dark:text-emerald-400 text-xs">ছবি ও স্বাক্ষর স্পেসিফিকেশন</span>
                  <p className="text-[11px] leading-relaxed text-zinc-600 dark:text-zinc-400">
                    ছবি: ৩০০ x ৩০০ পিক্সেল (সর্বোচ্চ ১০০ KB)।<br />
                    স্বাক্ষর: ৩০০ x ৮০ পিক্সেল (সর্বোচ্চ ৬০ KB)।
                  </p>
                  <p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold">টেলিটক হেল্পলাইন: ১২১</p>
                </div>
              </div>
            )}
          </div>

          {/* ============================================================== */}
          {/* TOP HIGHLIGHT: সবচেয়ে বড় চলতি নিয়োগগুলো (Mega Vacancies) */}
          {/* ============================================================== */}
          <div className="rounded-3xl bg-linear-to-br from-amber-500/10 via-emerald-500/10 to-teal-500/10 border-2 border-amber-300 dark:border-amber-700/60 p-4 sm:p-6 space-y-4 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-amber-200/80 dark:border-amber-900/50 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 text-white shadow-md shadow-amber-500/30">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-black text-base sm:text-lg text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                    <span>সবচেয়ে বড় চলতি সরকারি নিয়োগগুলো</span>
                    <span className="text-[10px] bg-rose-600 text-white px-2 py-0.5 rounded-full font-black animate-pulse">
                      LIVE
                    </span>
                  </h3>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400">
                    চলতি নভেম্বর ও ডিসেম্বর ২০২৬ ডেডলাইনের সর্বোচ্চ পদসংখ্যার ৬টি বিশাল সরকারি নিয়োগ
                  </p>
                </div>
              </div>

              {/* Notice Board Source links */}
              <div className="flex items-center gap-2 self-start sm:self-auto">
                <a
                  href="https://board.akibh.dev/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-bold bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 hover:border-emerald-500 transition-all shadow-2xs"
                >
                  <ExternalLink className="h-3 w-3 text-emerald-600" />
                  <span>Notice Board</span>
                </a>
                <a
                  href="https://bdgovt.info/category/govt-job/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-bold bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 hover:border-emerald-500 transition-all shadow-2xs"
                >
                  <ExternalLink className="h-3 w-3 text-sky-600" />
                  <span>BD Govt Info</span>
                </a>
              </div>
            </div>

            {/* 6 Top Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {/* 1. Petrobangla */}
              <div className="rounded-2xl bg-white dark:bg-zinc-800/90 border border-amber-200 dark:border-amber-800/50 p-4 space-y-2.5 shadow-2xs hover:shadow-md transition-all hover:border-amber-400">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-black uppercase text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/60 px-2 py-0.5 rounded-full border border-amber-200 dark:border-amber-800">
                      বিদ্যুৎ ও জ্বালানি
                    </span>
                    <h4 className="font-black text-sm text-zinc-900 dark:text-zinc-100 mt-1">
                      ১. পেট্রোবাংলা (Petrobangla)
                    </h4>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-600 text-white text-xs font-black shrink-0">
                    ৭৫৩টি পদ
                  </span>
                </div>
                <p className="text-xs text-zinc-600 dark:text-zinc-300 line-clamp-2">
                  ৩৬টি বিভিন্ন ক্যাটাগরি • এসএসসি, এইচএসসি, ডিপ্লোমা ও স্নাতক
                </p>
                <div className="flex items-center justify-between pt-1 border-t border-zinc-100 dark:border-zinc-700/60 text-xs">
                  <span className="text-[11px] font-bold text-rose-600 dark:text-rose-400">
                    ⏰ ডেডলাইন: ১৭ নভেম্বর ২০২৬
                  </span>
                  <a
                    href="http://petrobangla.teletalk.com.bd"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 hover:text-emerald-700"
                  >
                    <span>আবেদন</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>

              {/* 2. CPA */}
              <div className="rounded-2xl bg-white dark:bg-zinc-800/90 border border-sky-200 dark:border-sky-800/50 p-4 space-y-2.5 shadow-2xs hover:shadow-md transition-all hover:border-sky-400">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-black uppercase text-sky-700 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/60 px-2 py-0.5 rounded-full border border-sky-200 dark:border-sky-800">
                      নৌ-পরিবহন
                    </span>
                    <h4 className="font-black text-sm text-zinc-900 dark:text-zinc-100 mt-1">
                      ২. চট্টগ্রাম বন্দর কর্তৃপক্ষ (CPA)
                    </h4>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-sky-600 text-white text-xs font-black shrink-0">
                    ৩৯৩টি পদ
                  </span>
                </div>
                <p className="text-xs text-zinc-600 dark:text-zinc-300 line-clamp-2">
                  ২২টি ক্যাটাগরি • ৮ম শ্রেণি পাস থেকে স্নাতকোত্তর পর্যন্ত
                </p>
                <div className="flex items-center justify-between pt-1 border-t border-zinc-100 dark:border-zinc-700/60 text-xs">
                  <span className="text-[11px] font-bold text-rose-600 dark:text-rose-400">
                    ⏰ ডেডলাইন: ৮ ডিসেম্বর ২০২৬
                  </span>
                  <a
                    href="http://jobscpa.org"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-sky-600 hover:text-sky-700"
                  >
                    <span>আবেদন</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>

              {/* 3. BCIC */}
              <div className="rounded-2xl bg-white dark:bg-zinc-800/90 border border-teal-200 dark:border-teal-800/50 p-4 space-y-2.5 shadow-2xs hover:shadow-md transition-all hover:border-teal-400">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-black uppercase text-teal-700 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/60 px-2 py-0.5 rounded-full border border-teal-200 dark:border-teal-800">
                      শিল্প মন্ত্রণালয়
                    </span>
                    <h4 className="font-black text-sm text-zinc-900 dark:text-zinc-100 mt-1">
                      ৩. বিসিআইসি (BCIC)
                    </h4>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-teal-600 text-white text-xs font-black shrink-0">
                    ৩৯০টি পদ
                  </span>
                </div>
                <p className="text-xs text-zinc-600 dark:text-zinc-300 line-clamp-2">
                  ১৯টি ক্যাটাগরি • এসএসসি, এইচএসসি, ডিপ্লোমা ও ডিগ্রি
                </p>
                <div className="flex items-center justify-between pt-1 border-t border-zinc-100 dark:border-zinc-700/60 text-xs">
                  <span className="text-[11px] font-bold text-rose-600 dark:text-rose-400">
                    ⏰ ডেডলাইন: ১২ নভেম্বর ২০২৬
                  </span>
                  <a
                    href="http://bcic.teletalk.com.bd"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-teal-600 hover:text-teal-700"
                  >
                    <span>আবেদন</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>

              {/* 4. DC Offices */}
              <div className="rounded-2xl bg-white dark:bg-zinc-800/90 border border-purple-200 dark:border-purple-800/50 p-4 space-y-2.5 shadow-2xs hover:shadow-md transition-all hover:border-purple-400">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-black uppercase text-purple-700 dark:text-purple-400 bg-purple-50 dark:bg-purple-950/60 px-2 py-0.5 rounded-full border border-purple-200 dark:border-purple-800">
                      জনপ্রশাসন
                    </span>
                    <h4 className="font-black text-sm text-zinc-900 dark:text-zinc-100 mt-1">
                      ৪. ডিসি অফিসসমূহ (DC Offices)
                    </h4>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-purple-600 text-white text-xs font-black shrink-0">
                    ১৩৬টি পদ
                  </span>
                </div>
                <p className="text-xs text-zinc-600 dark:text-zinc-300 line-clamp-2">
                  জেএসসি, এইচএসসি ও গ্র্যাজুয়েট লেভেলের বিভিন্ন পদ
                </p>
                <div className="flex items-center justify-between pt-1 border-t border-zinc-100 dark:border-zinc-700/60 text-xs">
                  <span className="text-[11px] font-bold text-rose-600 dark:text-rose-400">
                    ⏰ ডেডলাইন: ১৫ নভেম্বর ২০২৬
                  </span>
                  <a
                    href="https://bdgovt.info/category/govt-job/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-purple-600 hover:text-purple-700"
                  >
                    <span>আবেদন</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>

              {/* 5. NSD */}
              <div className="rounded-2xl bg-white dark:bg-zinc-800/90 border border-indigo-200 dark:border-indigo-800/50 p-4 space-y-2.5 shadow-2xs hover:shadow-md transition-all hover:border-indigo-400">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-black uppercase text-indigo-700 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 px-2 py-0.5 rounded-full border border-indigo-200 dark:border-indigo-800">
                      প্রতিরক্ষা মন্ত্রণালয়
                    </span>
                    <h4 className="font-black text-sm text-zinc-900 dark:text-zinc-100 mt-1">
                      ৫. নৌবাহিনী ডকইয়ার্ড (NSD)
                    </h4>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-indigo-600 text-white text-xs font-black shrink-0">
                    ৯৫টি পদ
                  </span>
                </div>
                <p className="text-xs text-zinc-600 dark:text-zinc-300 line-clamp-2">
                  ৮টি ক্যাটাগরি • বেতন ৳২০,০০০ - ৫৮,০০০ • JSC থেকে গ্র্যাজুয়েট
                </p>
                <div className="flex items-center justify-between pt-1 border-t border-zinc-100 dark:border-zinc-700/60 text-xs">
                  <span className="text-[11px] font-bold text-rose-600 dark:text-rose-400">
                    ⏰ ডেডলাইন: ২৬ নভেম্বর ২০২৬
                  </span>
                  <a
                    href="http://nsd.teletalk.com.bd"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 hover:text-indigo-700"
                  >
                    <span>আবেদন</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>

              {/* 6. Palli Bidyut */}
              <div className="rounded-2xl bg-white dark:bg-zinc-800/90 border border-emerald-200 dark:border-emerald-800/50 p-4 space-y-2.5 shadow-2xs hover:shadow-md transition-all hover:border-emerald-400">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-black uppercase text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800">
                      পল্লী বিদ্যুতায়ন বোর্ড
                    </span>
                    <h4 className="font-black text-sm text-zinc-900 dark:text-zinc-100 mt-1">
                      ৬. পল্লী বিদ্যুৎ (BREB / PBS)
                    </h4>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-700 text-white text-xs font-black shrink-0">
                    ৮১টি পদ
                  </span>
                </div>
                <p className="text-xs text-zinc-600 dark:text-zinc-300 line-clamp-2">
                  ৫টি সার্কুলারে ৭টি ক্যাটাগরি • এসএসসি, এইচএসসি ও স্নাতক
                </p>
                <div className="flex items-center justify-between pt-1 border-t border-zinc-100 dark:border-zinc-700/60 text-xs">
                  <span className="text-[11px] font-bold text-rose-600 dark:text-rose-400">
                    ⏰ ডেডলাইন: ২০ নভেম্বর ২০২৬
                  </span>
                  <a
                    href="http://breb.teletalk.com.bd"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 hover:text-emerald-700"
                  >
                    <span>আবেদন</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* ============================================================== */}
          {/* VIEW SWITCHER: বিস্তারিত সার্কুলার vs সরাসরি লাইভ নোটিশ ফিড */}
          {/* ============================================================== */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-zinc-100 dark:bg-zinc-800/60 p-1.5 rounded-2xl border border-zinc-200 dark:border-zinc-700">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setJobViewTab("detailed")}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
                  jobViewTab === "detailed"
                    ? "bg-white dark:bg-zinc-900 text-emerald-700 dark:text-emerald-400 shadow-xs"
                    : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
                }`}
              >
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                <span>বিস্তারিত ক্যাডার ও মেগা সার্কুলার ({GOVT_JOB_CIRCULARS.length})</span>
              </button>

              <button
                type="button"
                onClick={() => setJobViewTab("live_feed")}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
                  jobViewTab === "live_feed"
                    ? "bg-white dark:bg-zinc-900 text-sky-700 dark:text-sky-400 shadow-xs"
                    : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
                }`}
              >
                <Radio className="h-3.5 w-3.5 text-sky-600 animate-pulse" />
                <span>সরাসরি টেলিটক ও নোটিশ বোর্ড লাইভ ফিড ({liveNoticeFeed.length > 0 ? liveNoticeFeed.length : "৪৮+"})</span>
              </button>
            </div>

            <div className="flex items-center gap-2 px-2 py-1 text-[11px] text-zinc-500 self-end sm:self-auto">
              <span>{liveFeedLastSync}</span>
              <button
                type="button"
                onClick={fetchGovJobsApi}
                title="লাইভ ফিড রিফ্রেশ করুন"
                className={`p-1 rounded-lg bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 hover:border-emerald-500 transition-all ${
                  isFetchingLiveJobs ? "animate-spin" : ""
                }`}
              >
                <RefreshCw className="h-3 w-3 text-zinc-600 dark:text-zinc-300" />
              </button>
            </div>
          </div>

          {/* Render Live Feed View if selected */}
          {jobViewTab === "live_feed" && (
            <div className="rounded-3xl border border-sky-200 dark:border-sky-900/60 bg-white dark:bg-zinc-900 p-5 sm:p-6 space-y-4 shadow-xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-100 dark:border-zinc-800 pb-3">
                <div>
                  <h3 className="font-black text-base text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                    <Radio className="h-4 w-4 text-sky-600" />
                    <span>টেলিটক অলজবস ও বাংলাদেশ ব্যাংক রিক্রুটমেন্ট লাইভ নোটিশ স্ট্রিম</span>
                  </h3>
                  <p className="text-xs text-zinc-500">
                    যখনই কোনো নতুন বিজ্ঞপ্তি, পরীক্ষার তারিখ বা এডমিট কার্ড প্রকাশিত হয়, এখানে সরাসরি লাইভ প্রদর্শিত হয়।
                  </p>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <span className="px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-bold border border-emerald-200 dark:border-emerald-800">
                    🟢 মোট লাইভ নোটিশ: {liveNoticeFeed.length}টি
                  </span>
                </div>
              </div>

              {/* Live Notices List */}
              <div className="divide-y divide-zinc-100 dark:divide-zinc-800/80">
                {liveNoticeFeed.map((item, idx) => (
                  <div
                    key={item.id || `live-notice-${idx}`}
                    className="py-3.5 flex flex-col md:flex-row md:items-center justify-between gap-3 hover:bg-zinc-50/60 dark:hover:bg-zinc-800/30 px-2 rounded-xl transition-colors"
                  >
                    <div className="space-y-1 max-w-2xl">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={`px-2 py-0.5 rounded-md text-[10px] font-black uppercase ${
                          item.category === "admit-card"
                            ? "bg-purple-100 text-purple-800 dark:bg-purple-950/60 dark:text-purple-300"
                            : item.category === "exam"
                            ? "bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300"
                            : "bg-sky-100 text-sky-800 dark:bg-sky-950/60 dark:text-sky-300"
                        }`}>
                          {item.category === "admit-card" ? "এডমিট কার্ড" : item.category === "exam" ? "পরীক্ষার সূচি" : "নিয়োগ বিজ্ঞপ্তি"}
                        </span>
                        {item.vacancies > 1 && (
                          <span className="px-2 py-0.5 rounded-md text-[10px] font-black bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                            {item.vacancies}টি পদ
                          </span>
                        )}
                        <span className="text-[10px] text-zinc-400">
                          উৎস: {item.source}
                        </span>
                      </div>
                      <h4 className="font-bold text-xs sm:text-sm text-zinc-900 dark:text-zinc-100 leading-snug">
                        {item.titleBn || item.title}
                      </h4>
                      {item.orgText && (
                        <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                          {item.orgText}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center gap-3 shrink-0 self-start md:self-auto">
                      <div className="text-right">
                        <span className="text-[11px] font-bold text-zinc-700 dark:text-zinc-300 block">
                          {item.deadlineBn || item.deadline}
                        </span>
                        <span className={`text-[10px] font-black ${
                          item.isExpired ? "text-zinc-400" : item.isUrgent ? "text-rose-600" : "text-emerald-600"
                        }`}>
                          {item.daysRemainingBn}
                        </span>
                      </div>
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-zinc-900 hover:bg-emerald-600 text-white dark:bg-zinc-800 dark:hover:bg-emerald-600 text-xs font-bold transition-colors shadow-2xs"
                      >
                        <span>Open</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Status Sub-Filters & Category Filters & Search */}
          <div className="space-y-3 bg-white dark:bg-zinc-900 p-4 sm:p-5 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-xs">
            {/* Top row: Status pills + Search box */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              {/* Status Pills: Live Active is Default — All visible with flex-wrap */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => setJobStatusFilter("active")}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
                    jobStatusFilter === "active"
                      ? "bg-emerald-600 text-white shadow-sm ring-2 ring-emerald-500/30"
                      : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700"
                  }`}
                >
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>🟢 চলমান সার্কুলার ({activeJobsCount})</span>
                </button>
                <button
                  onClick={() => setJobStatusFilter("urgent")}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
                    jobStatusFilter === "urgent"
                      ? "bg-rose-600 text-white shadow-sm ring-2 ring-rose-500/30"
                      : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700"
                  }`}
                >
                  <Flame className="h-3.5 w-3.5 text-rose-500" />
                  <span>🔥 ডেডলাইন সন্নিকটে ({urgentJobsCount})</span>
                </button>
                <button
                  onClick={() => setJobStatusFilter("mega")}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
                    jobStatusFilter === "mega"
                      ? "bg-amber-600 text-white shadow-sm ring-2 ring-amber-500/30"
                      : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700"
                  }`}
                >
                  <Sparkles className="h-3.5 w-3.5 text-amber-500" />
                  <span>🏆 মেগা নিয়োগ (৫০+ পদ) ({megaJobsCount})</span>
                </button>
                <button
                  onClick={() => setJobStatusFilter("all")}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                    jobStatusFilter === "all"
                      ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                      : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700"
                  }`}
                >
                  সকল বিজ্ঞপ্তি ({GOVT_JOB_CIRCULARS.length})
                </button>
              </div>

              {/* Search Bar */}
              <div className="relative w-full md:w-80">
                <Search className="absolute left-3.5 top-2.5 h-4 w-4 text-zinc-400" />
                <input
                  type="text"
                  value={jobSearchQuery}
                  onChange={(e) => setJobSearchQuery(e.target.value)}
                  placeholder="পদবী, বিভাগ, শিক্ষাগত যোগ্যতা বা স্মারক নং..."
                  className="w-full pl-9 pr-8 py-2 rounded-2xl bg-zinc-50 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700 text-xs text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:outline-hidden focus:border-emerald-500"
                />
                {jobSearchQuery && (
                  <button
                    onClick={() => setJobSearchQuery("")}
                    className="absolute right-3 top-2 text-zinc-400 hover:text-zinc-600 text-xs"
                  >
                    ✕
                  </button>
                )}
              </div>
            </div>

            {/* Bottom row: Category Filters — All 9 Categories Visible Simultaneously */}
            <div className="flex flex-wrap items-center gap-1.5 pt-2.5 border-t border-zinc-100 dark:border-zinc-800/60">
              {[
                { id: "all", label: "সকল ক্যাটাগরি" },
                { id: "bcs", label: "বিসিএস ক্যাডার" },
                { id: "bank", label: "সরকারি ব্যাংক" },
                { id: "primary", label: "প্রাথমিক শিক্ষক" },
                { id: "railway", label: "বাংলাদেশ রেলওয়ে" },
                { id: "defense", label: "পুলিশ ও প্রতিরক্ষা" },
                { id: "health", label: "স্বাস্থ্য ও পরিবার কল্যাণ" },
                { id: "power", label: "বিদ্যুৎ ও জ্বালানি" },
                { id: "ministry", label: "মন্ত্রণালয় ও রাজস্ব" },
              ].map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setJobCategoryFilter(cat.id)}
                  className={`px-3 py-1 rounded-xl text-[11px] font-bold transition-all whitespace-nowrap cursor-pointer ${
                    jobCategoryFilter === cat.id
                      ? "bg-emerald-600 text-white shadow-xs"
                      : "bg-zinc-100 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Empty State */}
          {filteredJobs.length === 0 && (
            <div className="text-center py-12 bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 p-8 space-y-3">
              <AlertTriangle className="h-10 w-10 text-amber-500 mx-auto" />
              <h3 className="font-black text-sm text-zinc-800 dark:text-zinc-200">
                কোনো সার্কুলার পাওয়া যায়নি
              </h3>
              <p className="text-xs text-zinc-500 max-w-md mx-auto">
                আপনার দেওয়া ফিল্টার বা কি-ওয়ার্ডের সাথে কোনো সক্রিয় নিয়োগ বিজ্ঞপ্তি মেলেনি। ফিল্টার রিসেট করে আবার চেষ্টা করুন।
              </p>
              <button
                onClick={() => {
                  setJobCategoryFilter("all");
                  setJobStatusFilter("all");
                  setJobSearchQuery("");
                }}
                className="mt-2 px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 cursor-pointer"
              >
                ফিল্টার রিসেট করুন
              </button>
            </div>
          )}

          {/* Jobs Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredJobs.map((job) => {
              const countdown = getJobDeadlineCountdown(job.deadlineDate);
              const isUrgent = (countdown.days <= 3 || !!job.isUrgent) && !countdown.isExpired;

              return (
                <div
                  key={job.id}
                  className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 sm:p-6 flex flex-col justify-between space-y-4 hover:shadow-xl transition-all relative overflow-hidden group"
                >
                  <div className="space-y-3">
                    {/* Header Badges */}
                    <div className="flex items-center justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="rounded-full bg-emerald-50 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 px-2.5 py-0.5 text-[10px] font-black border border-emerald-200 dark:border-emerald-800">
                          {job.categoryBn}
                        </span>
                        {isUrgent && (
                          <span className="rounded-full bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 px-2.5 py-0.5 text-[10px] font-black border border-rose-300 dark:border-rose-800 flex items-center gap-1 animate-pulse">
                            <Flame className="h-3 w-3" />
                            <span>ডেডলাইন সন্নিকটে</span>
                          </span>
                        )}
                      </div>

                      {/* Share / Copy feedback */}
                      <button
                        onClick={() => handleShareJob(job)}
                        title="চাকরির তথ্য শেয়ার ও কপি করুন"
                        className="p-1.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-600 dark:text-zinc-300 transition-colors cursor-pointer"
                      >
                        {jobCopiedId === job.id ? (
                          <Check className="h-3.5 w-3.5 text-emerald-600" />
                        ) : (
                          <Share2 className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>

                    {/* Job Title & Organization */}
                    <div>
                      <h3 className="font-black text-sm text-zinc-900 dark:text-white leading-snug">
                        {job.postTitleBn}
                      </h3>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 font-medium mt-1">
                        {job.organizationBn}
                      </p>

                      {/* Memo No & Posting Area */}
                      <div className="mt-2 space-y-1 text-[11px] text-zinc-500 dark:text-zinc-400">
                        {job.circularNoticeNo && (
                          <p className="font-mono text-[10px] text-zinc-600 dark:text-zinc-300 bg-zinc-100 dark:bg-zinc-800/60 px-2 py-0.5 rounded-lg inline-block">
                            {job.circularNoticeNo}
                          </p>
                        )}
                        {job.postingAreaBn && (
                          <div className="flex items-center gap-1 text-zinc-600 dark:text-zinc-400">
                            <MapPin className="h-3 w-3 text-emerald-600 dark:text-emerald-400 shrink-0" />
                            <span>কর্মস্থল: {job.postingAreaBn}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Live Deadline Countdown Box */}
                    <div
                      className={`p-3 rounded-2xl border text-center transition-all ${
                        countdown.isExpired
                          ? "bg-zinc-100 dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700 text-zinc-500"
                          : isUrgent
                          ? "bg-rose-50 dark:bg-rose-950/60 border-rose-300 dark:border-rose-800 text-rose-800 dark:text-rose-300 shadow-xs"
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
                        ডেডলাইন: {new Date(job.deadlineDate).toLocaleDateString("bn-BD", { day: "numeric", month: "long", year: "numeric" })}
                      </span>
                    </div>

                    {/* Key Details Grid */}
                    <div className="space-y-2 text-xs text-zinc-600 dark:text-zinc-300 bg-zinc-50 dark:bg-zinc-800/50 p-3.5 rounded-2xl">
                      <div className="flex items-center justify-between">
                        <span className="text-zinc-400">মোট পদসংখ্যা:</span>
                        <span className="font-black text-emerald-700 dark:text-emerald-400 font-mono text-sm">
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

                      <div className="pt-1.5 border-t border-zinc-200/60 dark:border-zinc-700/60">
                        <span className="text-[10px] text-zinc-400 block">শিক্ষাগত যোগ্যতা:</span>
                        <p className="text-xs font-semibold text-zinc-800 dark:text-zinc-200 mt-0.5 line-clamp-2">
                          {job.educationQualificationBn}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-1 text-[11px]">
                        <span className="text-zinc-400">পরীক্ষার ফি:</span>
                        <span className="font-bold text-amber-700 dark:text-amber-400">৳ {job.applicationFeeTk} টাকা</span>
                      </div>

                      {/* SMS Instruction */}
                      {job.smsInstructionBn && (
                        <div className="pt-1.5 border-t border-zinc-200/60 dark:border-zinc-700/60">
                          <span className="text-[10px] text-zinc-400 block">এসএমএস ফরম্যাট (টেলিটক ১৬২২২):</span>
                          <div className="mt-1 flex items-center justify-between bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 px-2 py-1 rounded-xl">
                            <span className="text-[11px] font-mono text-emerald-800 dark:text-emerald-300 font-bold truncate">
                              {job.smsInstructionBn}
                            </span>
                            <button
                              onClick={() => handleCopy(job.id + "-sms", job.smsInstructionBn || "")}
                              title="এসএমএস কপি করুন"
                              className="text-zinc-400 hover:text-emerald-600 ml-1.5 shrink-0"
                            >
                              {copiedId === job.id + "-sms" ? (
                                <Check className="h-3 w-3 text-emerald-600" />
                              ) : (
                                <Copy className="h-3 w-3" />
                              )}
                            </button>
                          </div>
                        </div>
                      )}

                      {/* Source Verification Badge */}
                      {job.sourceVerificationBn && (
                        <div className="flex items-center gap-1 text-[10px] text-zinc-400 pt-1">
                          <CheckCircle2 className="h-3 w-3 text-emerald-500 shrink-0" />
                          <span className="truncate">{job.sourceVerificationBn}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="pt-2 space-y-2">
                    <a
                      href={job.applyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-center gap-2 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 px-4 text-xs transition-colors shadow-xs"
                    >
                      <span>টেলিটকে অনলাইনে আবেদন করুন</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleShareJob(job)}
                        className="flex-1 flex items-center justify-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 py-1.5 px-3 text-[11px] font-bold transition-colors cursor-pointer"
                      >
                        {jobCopiedId === job.id ? (
                          <>
                            <Check className="h-3 w-3 text-emerald-600" />
                            <span className="text-emerald-600 font-bold">কপি সম্পন্ন!</span>
                          </>
                        ) : (
                          <>
                            <Share2 className="h-3 w-3" />
                            <span>শেয়ার ও কপি</span>
                          </>
                        )}
                      </button>

                      {job.circularPdfUrl && (
                        <a
                          href={job.circularPdfUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 py-1.5 px-3 text-[11px] font-bold transition-colors"
                          title="অফিসিয়াল সার্কুলার দেখুন"
                        >
                          <FileText className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                          <span>সার্কুলার</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB CONTENT 2: EDUCATION BOARD SSC & HSC + UNIVERSITY ADMISSIONS */}
      {activeTab === "education" && (
        <div className="mx-auto max-w-7xl space-y-6 animate-in fade-in duration-200">
          {/* Sub-tab Navigation */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-zinc-900 p-4 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-xs">
            <div className="flex items-center gap-2 flex-wrap">
              <button
                onClick={() => setEduSubTab("board")}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  eduSubTab === "board"
                    ? "bg-blue-600 text-white shadow-sm"
                    : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200"
                }`}
              >
                এসএসসি ও এইচএসসি বোর্ড আপডেট ({EDUCATION_BOARD_UPDATES.length})
              </button>
              <button
                onClick={() => setEduSubTab("live_notices")}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  eduSubTab === "live_notices"
                    ? "bg-emerald-600 text-white shadow-sm ring-2 ring-emerald-500/30"
                    : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200"
                }`}
              >
                <Radio className="h-3.5 w-3.5 animate-pulse text-amber-300" />
                <span>বোর্ড ও মন্ত্রণালয় লাইভ নোটিশ ফিড</span>
                {liveEduNotices.length > 0 && (
                  <span className="ml-1 px-1.5 py-0.2 rounded-full bg-white/20 text-[10px] font-bold">
                    {liveEduNotices.length}
                  </span>
                )}
              </button>
              <button
                onClick={() => setEduSubTab("university")}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  eduSubTab === "university"
                    ? "bg-blue-600 text-white shadow-sm ring-2 ring-blue-500/30"
                    : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200"
                }`}
              >
                পাবলিক ও জাতীয় বিশ্ববিদ্যালয় ভর্তি ২০২৬-২৭ ({UNIVERSITY_ADMISSIONS.length})
              </button>
            </div>

            {eduSubTab === "live_notices" && (
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <div className="relative w-full sm:w-64">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-400" />
                  <input
                    type="text"
                    value={eduNoticeSearchQuery}
                    onChange={(e) => setEduNoticeSearchQuery(e.target.value)}
                    placeholder="নোটিশ খুঁজুন..."
                    className="w-full pl-9 pr-3 py-1.5 rounded-xl text-xs border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <button
                  type="button"
                  onClick={fetchEduNotices}
                  disabled={isFetchingEduNotices}
                  title="রিফ্রেশ করুন"
                  className="p-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 transition-colors cursor-pointer"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${isFetchingEduNotices ? "animate-spin text-emerald-600" : ""}`} />
                </button>
              </div>
            )}

            {eduSubTab === "university" && (
              <div className="relative w-full sm:w-72">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-400" />
                <input
                  type="text"
                  value={univSearchQuery}
                  onChange={(e) => setUnivSearchQuery(e.target.value)}
                  placeholder="বিশ্ববিদ্যালয় বা গুচ্ছ খুঁজুন..."
                  className="w-full pl-9 pr-3 py-1.5 rounded-xl text-xs border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            )}
          </div>

          {/* Sub-view A: Board Exams */}
          {eduSubTab === "board" && (
            <div className="space-y-6">
              {/* Trust & Verified Board Results Header */}
              <div className="p-4 rounded-3xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200/80 dark:border-blue-900/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs shadow-xs">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0">
                    <ShieldCheck className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="font-black text-blue-950 dark:text-blue-200">
                      ৯টি সাধারণ, মাদ্রাসা ও কারিগরি শিক্ষা বোর্ড ভেরিফাইড পোর্টাল:
                    </span>
                    <p className="text-[11px] text-zinc-600 dark:text-zinc-400">
                      ফলাফল ও অনলাইন মার্কশিট educationboardresults.gov.bd-তে, এসএমএসে ফল 16140 নম্বরে, খাতা পুনর্নিরীক্ষণ rescrutiny.eduboardresults.gov.bd-তে।
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="px-2.5 py-1 rounded-xl bg-blue-600/10 text-blue-700 dark:text-blue-300 font-bold text-[10px] border border-blue-300 dark:border-blue-800">
                    ✓ শিক্ষা বোর্ডের অফিশিয়াল পোর্টাল
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {liveEduUpdates.map((edu) => (
                <div
                  key={edu.id}
                  className={`rounded-3xl border bg-white dark:bg-zinc-900 p-6 sm:p-7 shadow-xs space-y-6 ${
                    edu.isResultToday
                      ? "border-emerald-400 ring-2 ring-emerald-400/30 dark:border-emerald-600"
                      : "border-zinc-200 dark:border-zinc-800"
                  }`}
                >
                  <div className="border-b border-zinc-100 dark:border-zinc-800 pb-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-black ${
                          edu.liveStatusType === "result_out"
                            ? "bg-emerald-600 text-white"
                            : edu.liveStatusType === "re_scrutiny"
                            ? "bg-amber-500 text-zinc-950"
                            : "bg-blue-100 text-blue-900 dark:bg-blue-950 dark:text-blue-300"
                        }`}
                      >
                        {edu.liveStatusBadgeBn}
                      </span>
                      {eduNow && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 px-2 py-0.5 text-[10px] font-black text-rose-700 dark:text-rose-300">
                          <span className="relative flex h-1.5 w-1.5">
                            <span className="absolute inline-flex h-full w-full rounded-full bg-rose-500 opacity-60 animate-ping" />
                            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-rose-600" />
                          </span>
                          লাইভ
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg font-black text-zinc-900 dark:text-zinc-100 mt-2">
                      {edu.titleBn}
                    </h3>
                    <span className="text-xs text-zinc-400 block mt-1">
                      {edu.resultPublishedISO ? "ফল প্রকাশ" : "হালনাগাদ"}: {edu.announcementDateBn} • ঢাকা শিক্ষা বোর্ড কন্ট্রোল রুম
                    </span>
                  </div>

                  {/* Official result statistics (shown once published) */}
                  {edu.resultStats && (edu.liveStatusType === "result_out" || edu.liveStatusType === "re_scrutiny") && (
                    <div className="grid grid-cols-3 gap-2.5">
                      {[
                        { label: "পাসের হার", value: edu.resultStats.passRateBn, sub: "১১টি বোর্ড" },
                        { label: "জিপিএ-৫", value: edu.resultStats.gpa5Bn, sub: "সারা দেশে" },
                        { label: "মোট পাস", value: edu.resultStats.totalPassedBn, sub: "শিক্ষার্থী" },
                      ].map((s) => (
                        <div
                          key={s.label}
                          className="rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 p-3 text-center"
                        >
                          <p className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400">{s.label}</p>
                          <p className="text-base sm:text-lg font-black text-emerald-950 dark:text-emerald-100 leading-tight mt-0.5">
                            {s.value}
                          </p>
                          <p className="text-[10px] text-zinc-500">{s.sub}</p>
                        </div>
                      ))}
                      {edu.resultStats.generalBoardPassRateBn && (
                        <p className="col-span-3 text-[11px] text-zinc-500 dark:text-zinc-400">
                          ৯টি সাধারণ শিক্ষা বোর্ডে পাসের হার {edu.resultStats.generalBoardPassRateBn}
                          {edu.sourceBn ? ` • সূত্র: ${edu.sourceBn}` : ""}
                        </p>
                      )}
                    </div>
                  )}

                  {/* Timeline progression */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-black text-zinc-500 uppercase tracking-wider">পরীক্ষা ও ফলাফলের ধাপসমূহ:</h4>
                    <div className="space-y-2.5">
                      {edu.liveTimeline.map((item, idx) => (
                        <div
                          key={idx}
                          className={`flex items-start gap-3 p-3 rounded-2xl text-xs ${
                            item.isActive
                              ? "bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800"
                              : item.isCompleted
                              ? "bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-200/80 dark:border-emerald-800/80"
                              : "bg-zinc-50 dark:bg-zinc-800/40 border border-zinc-200 dark:border-zinc-800"
                          }`}
                        >
                          <div className="mt-0.5">
                            {item.isActive ? (
                              <span className="relative flex h-4 w-4 items-center justify-center">
                                <span className="absolute inline-flex h-3 w-3 rounded-full bg-amber-400 opacity-60 animate-ping" />
                                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-amber-500" />
                              </span>
                            ) : item.isCompleted ? (
                              <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                            ) : (
                              <Clock className="h-4 w-4 text-zinc-400" />
                            )}
                          </div>
                          <div className="flex-1 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                            <span className={`font-bold ${item.isActive ? "text-amber-950 dark:text-amber-200" : item.isCompleted ? "text-emerald-950 dark:text-emerald-200" : "text-zinc-700 dark:text-zinc-300"}`}>
                              {item.eventBn}
                              {item.isActive && <span className="ml-1.5 text-[10px] font-black text-amber-700 dark:text-amber-300">(এখন চলছে)</span>}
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
                  <div className="flex flex-col sm:flex-row items-stretch gap-3 pt-2">
                    <a
                      href={edu.resultPortalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 rounded-2xl bg-zinc-900 hover:bg-zinc-800 text-white dark:bg-zinc-100 dark:text-zinc-900 font-bold py-3 px-4 text-xs transition-colors shadow-xs"
                    >
                      <span>অফিশিয়াল রেজাল্ট পোর্টালে যান</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                    {edu.reScrutinyPortalUrl && (edu.liveStatusType === "result_out" || edu.liveStatusType === "re_scrutiny") && (
                      <a
                        href={edu.reScrutinyPortalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 rounded-2xl bg-amber-500 hover:bg-amber-600 text-zinc-950 font-bold py-3 px-4 text-xs transition-colors shadow-xs"
                      >
                        <span>পুনর্নিরীক্ষণ আবেদন (প্রতি পত্র ৳{edu.reScrutinyFeePerSubject})</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
              </div>
            </div>
          )}

          {/* Sub-view B: Live Education Notices Feed */}
          {eduSubTab === "live_notices" && (
            <div className="space-y-5 animate-in fade-in duration-200">
              {/* Telemetry Header */}
              <div className="p-4 rounded-3xl bg-emerald-50/80 dark:bg-emerald-950/30 border border-emerald-200/90 dark:border-emerald-900/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs shadow-xs">
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                    <Radio className="h-5 w-5 animate-pulse" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-black text-emerald-950 dark:text-emerald-100 text-sm">
                        শিক্ষা বোর্ড ও শিক্ষা মন্ত্রণালয় সরাসরি লাইভ নোটিশ ফিড
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-rose-600 text-white font-black text-[10px] animate-pulse">
                        LIVE SYNC
                      </span>
                    </div>
                    <p className="text-[11px] text-zinc-600 dark:text-zinc-400 mt-0.5">
                      মাধ্যমিক ও উচ্চ শিক্ষা বিভাগ (SHED), মাউশি (DSHE) ও শিক্ষা বোর্ড সার্ভার থেকে স্বয়ংক্রিয়ভাবে সংগৃহীত।
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0 text-[11px] text-emerald-800 dark:text-emerald-300 font-bold">
                  {eduNoticesLastSync && <span>সর্বশেষ সিঙ্ক: {eduNoticesLastSync}</span>}
                  <button
                    onClick={fetchEduNotices}
                    disabled={isFetchingEduNotices}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold transition-all shadow-xs cursor-pointer active:scale-95 disabled:opacity-50"
                  >
                    <RefreshCw className={`h-3 w-3 ${isFetchingEduNotices ? "animate-spin" : ""}`} />
                    <span>{isFetchingEduNotices ? "সিঙ্ক হচ্ছে..." : "এখনই রিফ্রেশ"}</span>
                  </button>
                </div>
              </div>

              {/* Category Pills Filter */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none text-xs">
                {[
                  { id: "all", label: "সকল নোটিশ" },
                  { id: "hsc", label: "🎓 এইচএসসি ও সমমান" },
                  { id: "ssc", label: "📚 এসএসসি" },
                  { id: "admission", label: "🏛️ ভর্তি ও নীতিমালা" },
                  { id: "admin", label: "📋 নিয়োগ ও পদায়ন" },
                  { id: "general", label: "📌 সাধারণ নির্দেশিকা" },
                ].map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setEduNoticeCategory(c.id)}
                    className={`px-3 py-1.5 rounded-xl font-bold whitespace-nowrap transition-all cursor-pointer ${
                      eduNoticeCategory === c.id
                        ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 shadow-xs"
                        : "bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50"
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>

              {/* Notices List */}
              {isFetchingEduNotices && liveEduNotices.length === 0 ? (
                <div className="p-12 text-center rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-3">
                  <RefreshCw className="h-8 w-8 text-emerald-600 animate-spin mx-auto" />
                  <p className="text-sm font-bold text-zinc-700 dark:text-zinc-300">
                    শিক্ষা বোর্ডের অফিসিয়াল নোটিশ বোর্ড থেকে লাইভ তথ্য লোড হচ্ছে...
                  </p>
                </div>
              ) : filteredEduNotices.length === 0 ? (
                <div className="p-10 text-center rounded-3xl bg-white dark:bg-zinc-900 border border-dashed border-zinc-300 dark:border-zinc-700">
                  <p className="text-sm font-bold text-zinc-500">কোনো নোটিশ পাওয়া যায়নি।</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredEduNotices.map((notice) => (
                    <div
                      key={notice.id}
                      className={`relative flex flex-col justify-between p-5 rounded-3xl border bg-white dark:bg-zinc-900 transition-all hover:shadow-md ${
                        notice.isUrgent
                          ? "border-emerald-400 dark:border-emerald-600/80 ring-1 ring-emerald-400/30"
                          : "border-zinc-200 dark:border-zinc-800 hover:border-zinc-300"
                      }`}
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-800 px-2.5 py-0.5 rounded-lg truncate max-w-[200px]">
                            🏛️ {notice.sourceNameBn}
                          </span>
                          <span className="text-[11px] font-mono text-zinc-500 font-semibold shrink-0">
                            📅 {notice.publishDateBn}
                          </span>
                        </div>

                        <h4 className="font-black text-sm sm:text-base text-zinc-900 dark:text-zinc-100 leading-snug">
                          {notice.titleBn}
                        </h4>
                      </div>

                      <div className="pt-4 mt-3 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between gap-2">
                        <span
                          className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-md ${
                            notice.category === "hsc"
                              ? "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300"
                              : notice.category === "ssc"
                              ? "bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300"
                              : notice.category === "admission"
                              ? "bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300"
                              : "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                          }`}
                        >
                          {notice.category.toUpperCase()}
                        </span>

                        <a
                          href={notice.fileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white dark:bg-zinc-100 dark:text-zinc-900 font-bold text-xs transition-colors shadow-xs"
                        >
                          <span>{notice.fileUrl.endsWith(".pdf") ? "অফিসিয়াল PDF" : "বিস্তারিত নোটিশ"}</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Sub-view C: University Admissions (Upcoming 2026-27 Session) */}
          {eduSubTab === "university" && (
            <div className="space-y-5">
              {/* Trust & Verified Schedule Notice */}
              <div className="p-4 rounded-3xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200/80 dark:border-blue-900/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs shadow-xs">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0">
                    <GraduationCap className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="font-black text-blue-950 dark:text-blue-200">
                      আসন্ন ২০২৬-২০২৭ শিক্ষাবর্ষ স্নাতক ভর্তি পরীক্ষা নির্দেশিকা:
                    </span>
                    <p className="text-[11px] text-zinc-600 dark:text-zinc-400">
                      সকল বিশ্ববিদ্যালয়ের অফিসিয়াল ওয়েবসাইট, কেন্দ্রীয় ভর্তি সেল ও অ্যাকাডেমিক কাউন্সিলের অনুমোদিত সময়সূচি অনুসারে যাচাইকৃত।
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="px-2.5 py-1 rounded-xl bg-blue-600/10 text-blue-700 dark:text-blue-300 font-bold text-[10px] border border-blue-300 dark:border-blue-800">
                    সেশন: ২০২৬-২৭ (আপকামিং)
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredUniversities.map((uni) => (
                  <div
                    key={uni.id}
                    className="group rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 shadow-xs flex flex-col justify-between space-y-4 hover:border-blue-400 dark:hover:border-blue-600 hover:shadow-lg transition-all"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="text-[10px] font-black uppercase tracking-wider text-blue-700 bg-blue-50 dark:bg-blue-950/80 px-2.5 py-1 rounded-full border border-blue-200 dark:border-blue-800">
                            {uni.clusterTypeBn}
                          </span>
                          <span className="text-[10px] font-bold text-violet-700 dark:text-violet-300 bg-violet-50 dark:bg-violet-950/60 px-2 py-0.5 rounded-full border border-violet-200 dark:border-violet-800">
                            {uni.sessionBn || "২০২৬-২৭ সেশন"}
                          </span>
                        </div>
                        <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-md shrink-0">
                          {uni.statusBadgeBn}
                        </span>
                      </div>

                      <div>
                        <h4 className="text-base font-black text-zinc-900 dark:text-white leading-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                          {uni.universityNameBn}
                        </h4>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 font-medium">
                          {uni.unitNameBn}
                        </p>
                      </div>

                      <div className="space-y-2 text-xs bg-zinc-50 dark:bg-zinc-800/50 p-3.5 rounded-2xl border border-zinc-100 dark:border-zinc-800">
                        <div className="flex items-center justify-between">
                          <span className="text-zinc-500">আবেদনের শেষ তারিখ:</span>
                          <span className="font-bold text-rose-600 dark:text-rose-400">{uni.applicationDeadlineBn}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-zinc-500">পরীক্ষার সময়সূচি:</span>
                          <span className="font-bold text-zinc-800 dark:text-zinc-200">{uni.examDateBn}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-zinc-500">ন্যূনতম জিপিএ:</span>
                          <span className="font-bold text-zinc-800 dark:text-zinc-200">{uni.minGpaBn}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-zinc-500">মোট আসন সংখ্যা:</span>
                          <span className="font-mono font-bold text-emerald-600">{uni.seatCountBn}</span>
                        </div>
                      </div>

                      <p className="text-[11px] text-zinc-600 dark:text-zinc-400 leading-relaxed bg-zinc-50 dark:bg-zinc-800/30 p-2.5 rounded-xl border border-zinc-100 dark:border-zinc-800/60">
                        💡 {uni.notesBn}
                      </p>

                      {uni.sourceVerificationBn && (
                        <div className="flex items-center gap-1.5 text-[10px] text-zinc-400 pt-1">
                          <CheckCircle2 className="h-3 w-3 text-blue-500 shrink-0" />
                          <span className="truncate">{uni.sourceVerificationBn}</span>
                        </div>
                      )}
                    </div>

                    <a
                      href={uni.applyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-center gap-2 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 px-4 text-xs transition-colors shadow-xs"
                    >
                      <span>অনলাইন ভর্তি পোর্টালে যান</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB CONTENT 3: BANGLADESH BANK 100 TAKA PRIZE BOND CHECKER */}
      {activeTab === "prizebond" && (
        <div className="mx-auto max-w-7xl space-y-6 animate-in fade-in duration-200">
          {/* Header & Instant Checker Form */}
          <div className="bg-gradient-to-r from-amber-500/10 via-yellow-500/5 to-emerald-500/10 dark:from-amber-950/30 dark:to-zinc-900 p-6 sm:p-8 rounded-3xl border border-amber-200 dark:border-amber-800/60 shadow-xs space-y-5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div>
                <span className="text-xs font-black uppercase tracking-wider text-amber-800 bg-amber-100 dark:bg-amber-950 dark:text-amber-300 px-3 py-1 rounded-full border border-amber-300 dark:border-amber-800">
                  বাংলাদেশ ব্যাংক জাতীয় প্রাইজবন্ড
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-white mt-1.5">
                  ১০০ টাকা প্রাইজবন্ড ড্র ফলাফল ও ইনস্ট্যান্ট চেকার
                </h3>
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-1">
                  আপনার প্রাইজবন্ডের ৭ ডিজিটের নম্বরটি লিখে সাথে সাথে মিলিয়ে নিন কোনো ড্র-তে পুরস্কার জিতেছেন কি না।
                </p>
              </div>

              <div className="text-right">
                <span className="text-[11px] font-bold text-zinc-500 block">সর্বোচ্চ পুরস্কার</span>
                <span className="text-xl font-black font-mono text-emerald-600">৳ ৬,০০,০০০</span>
              </div>
            </div>

            {/* Checker Input Box */}
            <div className="bg-white dark:bg-zinc-900 p-4 sm:p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-3">
              <label className="text-xs font-black text-zinc-800 dark:text-zinc-200 block">
                আপনার প্রাইজবন্ড নম্বর লিখুন (৭ ডিজিট):
              </label>
              <div className="flex flex-col sm:flex-row items-center gap-3">
                <div className="relative flex-1 w-full">
                  <Award className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-amber-600" />
                  <input
                    type="text"
                    maxLength={7}
                    value={bondInput}
                    onChange={(e) => setBondInput(e.target.value.replace(/\D/g, ""))}
                    placeholder="যেমন: 0825316 বা 0279841"
                    className="w-full pl-10 pr-4 py-3 rounded-xl font-mono text-base font-bold border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500 tracking-wider"
                  />
                </div>
                <button
                  onClick={() => handleCheckPrizeBond()}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs sm:text-sm transition-colors shadow-xs flex items-center justify-center gap-2 cursor-pointer shrink-0"
                >
                  <Search className="h-4 w-4" />
                  <span>যাচাই করুন</span>
                </button>
              </div>

              {/* Demo Test Pills */}
              <div className="flex items-center gap-2 flex-wrap pt-1 text-[11px]">
                <span className="text-zinc-400 font-bold">ডেমো টেস্ট নম্বর:</span>
                {[
                  { num: "0825316", label: "১ম পুরস্কার (৬ লাখ)" },
                  { num: "0279841", label: "২য় পুরস্কার (৩.২৫ লাখ)" },
                  { num: "0135892", label: "৩য় পুরস্কার (১ লাখ)" },
                  { num: "0384712", label: "৪র্থ পুরস্কার (৫০ হাজার)" },
                ].map((demo, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setBondInput(demo.num);
                      handleCheckPrizeBond(demo.num);
                    }}
                    className="px-2.5 py-1 rounded-lg bg-zinc-100 dark:bg-zinc-800 hover:bg-amber-100 hover:text-amber-800 dark:hover:bg-amber-950/60 dark:hover:text-amber-300 font-mono font-bold text-zinc-600 dark:text-zinc-300 transition-colors border border-zinc-200 dark:border-zinc-700"
                  >
                    {demo.num} ({demo.label})
                  </button>
                ))}
              </div>
            </div>

            {/* Checker Output Alert */}
            {bondCheckResult && bondCheckResult.hasChecked && (
              <div className="animate-in fade-in duration-200">
                {bondCheckResult.isMatch ? (
                  <div className="p-5 rounded-2xl bg-emerald-100 dark:bg-emerald-950/80 border-2 border-emerald-500 text-emerald-950 dark:text-emerald-200 space-y-3 shadow-md">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                        <Award className="h-6 w-6" />
                      </div>
                      <div>
                        <h4 className="text-base font-black">
                          🎉 অভিনন্দন! আপনার প্রাইজবন্ড নম্বর {bondCheckResult.inputNumber} পুরস্কার বিজয়ী হয়েছে!
                        </h4>
                        <p className="text-xs text-emerald-800 dark:text-emerald-300 mt-0.5">
                          নিচের তালিকায় আপনার বিজয়ী ড্র এবং পুরস্কারের বিবরণ দেওয়া হলো:
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                      {bondCheckResult.matchedDraws.map((m, idx) => (
                        <div key={idx} className="p-3.5 rounded-xl bg-white/90 dark:bg-zinc-900/90 border border-emerald-300 dark:border-emerald-800 text-xs space-y-1.5">
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-zinc-500">{m.drawNumber}তম ড্র ({m.drawDateBn})</span>
                            <span className="font-black text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded">
                              {m.tierNameBn}
                            </span>
                          </div>
                          <div className="flex items-center justify-between font-mono pt-1">
                            <span className="text-zinc-500">মোট পুরস্কার:</span>
                            <span className="font-black text-sm text-zinc-900 dark:text-white">৳ {m.amountTk.toLocaleString("bn-BD")}</span>
                          </div>
                          <div className="flex items-center justify-between font-mono text-[11px] text-zinc-500 border-t border-zinc-100 dark:border-zinc-800 pt-1">
                            <span>২০% উৎসে কর কর্তন পর প্রদেয়:</span>
                            <span className="font-bold text-emerald-600">৳ {m.afterTaxTk.toLocaleString("bn-BD")}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="p-4 rounded-2xl bg-zinc-100 dark:bg-zinc-800/80 border border-zinc-300 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 flex items-start gap-3">
                    <Info className="h-5 w-5 text-zinc-500 shrink-0 mt-0.5" />
                    <div className="text-xs space-y-1">
                      <p className="font-bold">
                        দুঃখিত, আপনার প্রাইজবন্ড নম্বর {bondCheckResult.inputNumber} সর্বশেষ ড্র-সমূহে বিজয়ী হয়নি।
                      </p>
                      <p className="text-zinc-500 text-[11px]">
                        প্রাইজবন্ডের ড্র প্রতি বছর ৪ বার (৩১ জানুয়ারি, ৩০ এপ্রিল, ৩১ জুলাই ও ৩১ অক্টোবর) অনুষ্ঠিত হয়। আপনার বন্ডটি ড্র হওয়ার দিন থেকে ২ বছর পর্যন্ত পরবর্তী যেকোনো ড্রতে অংশ নিতে পারবে, তাই বন্ডটি যত্ন করে সংরক্ষণ করুন।
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Historical Draw Tables */}
          <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-100 dark:border-zinc-800 pb-4">
              <div>
                <h4 className="font-black text-base text-zinc-900 dark:text-white">
                  বাংলাদেশ ব্যাংক অফিশিয়াল প্রাইজবন্ড ড্র ফলাফল
                </h4>
                <span className="text-xs text-zinc-500">
                  নিচের ড্র সিলেক্ট করে সম্পূর্ণ বিজয়ী নম্বর তালিকা দেখুন
                </span>
              </div>

              <div className="flex items-center gap-2">
                {PRIZE_BOND_DRAWS.map((draw) => (
                  <button
                    key={draw.drawNumber}
                    onClick={() => setSelectedDrawNumber(draw.drawNumber)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      selectedDrawNumber === draw.drawNumber
                        ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 shadow-sm"
                        : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200"
                    }`}
                  >
                    {draw.drawNumber}তম ড্র ({draw.drawDateBn.split(" ")[1]})
                  </button>
                ))}
              </div>
            </div>

            {(() => {
              const currentDraw = PRIZE_BOND_DRAWS.find((d) => d.drawNumber === selectedDrawNumber) || PRIZE_BOND_DRAWS[0];
              return (
                <div className="space-y-5">
                  <div className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                    <div>
                      <span className="font-bold text-zinc-800 dark:text-zinc-200">{currentDraw.drawNumber}তম ১০০ টাকা প্রাইজবন্ড ড্র</span>
                      <span className="text-zinc-500 block text-[11px]">অনুষ্ঠানের স্থান: {currentDraw.heldAtBn}</span>
                    </div>
                    <span className="font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-3 py-1 rounded-xl">
                      {currentDraw.seriesIncludedBn}
                    </span>
                  </div>

                  <div className="space-y-4">
                    {currentDraw.prizes.map((p, idx) => (
                      <div key={idx} className="p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 space-y-2">
                        <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-2">
                          <span className="font-black text-xs sm:text-sm text-zinc-900 dark:text-white flex items-center gap-1.5">
                            <Award className="h-4 w-4 text-amber-600" />
                            {p.tierNameBn}
                          </span>
                          <span className="text-xs font-mono font-bold text-emerald-600">
                            প্রতি সিরিজে ৳ {p.amountTk.toLocaleString("bn-BD")}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-2 pt-1 font-mono text-xs">
                          {p.numbers.map((num, nIdx) => (
                            <span
                              key={nIdx}
                              className="px-2.5 py-1 rounded-lg bg-zinc-100 dark:bg-zinc-800 font-bold text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-700"
                            >
                              {num}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-xs text-amber-900 dark:text-amber-300 leading-relaxed">
                    💡 <strong>পুরস্কার দাবি করার নিয়ম:</strong> ড্র অনুষ্ঠানের তারিখ থেকে ২ (দুই) বছরের মধ্যে বাংলাদেশ ব্যাংকের যেকোনো অফিস বা যেকোনো বাণিজ্যিক ব্যাংকের শাখায় মূল প্রাইজবন্ড, জাতীয় পরিচয়পত্র (NID) এবং নির্দিষ্ট আবেদন ফরম পূরণ করে জমা দিতে হবে। আয়কর আইনানুযায়ী প্রাইজবন্ড পুরস্কারের ওপর ২০% উৎসে কর কর্তন করা হয়।
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      )}

      {/* TAB CONTENT 4: SMART CIVIC UTILITY CALCULATORS */}
      {activeTab === "smart_tools" && (
        <div className="mx-auto max-w-7xl space-y-6 animate-in fade-in duration-200">
          {/* Sub-tools Navigation — 4-Column Visible Switcher */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 bg-white dark:bg-zinc-900 p-2 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-2xs">
            {[
              { id: "land", label: "📐 জমির হিসাব ও শতক-কাঠা কনভার্টার" },
              { id: "electricity", label: "⚡ বিদ্যুৎ বিল স্ল্যাব ক্যালকুলেটর" },
              { id: "zakat", label: "🪙 যাকাত হিসাব ক্যালকুলেটর" },
            ].map((st) => (
              <button
                key={st.id}
                onClick={() => setSmartToolTab(st.id as any)}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer text-center ${
                  smartToolTab === st.id
                    ? "bg-emerald-600 text-white shadow-sm"
                    : "bg-zinc-50 dark:bg-zinc-800/70 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                }`}
              >
                {st.label}
              </button>
            ))}
            <Link
              href="/forex"
              className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all text-center bg-amber-50 dark:bg-amber-950/60 border border-amber-300 dark:border-amber-800 text-amber-900 dark:text-amber-200 hover:bg-amber-100 flex items-center justify-center gap-1.5"
            >
              <span>🥇 স্বর্ণের দাম ও রেমিট্যান্স হাব</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0" />
            </Link>
          </div>

          {/* Sub-tool 1: Electricity Bill Calculator */}
          {smartToolTab === "electricity" && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-1 bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-xs space-y-5">
                <div>
                  <span className="text-xs font-black uppercase tracking-wider text-amber-600 bg-amber-50 dark:bg-amber-950 px-2.5 py-0.5 rounded-full border border-amber-200 dark:border-amber-800">
                    বিইআরসি (BERC) অফিশিয়াল ট্যারিফ
                  </span>
                  <h3 className="text-base font-black text-zinc-900 dark:text-white mt-2">
                    মাসিক বিদ্যুৎ খরচ (ইউনিট)
                  </h3>
                  <p className="text-xs text-zinc-500 mt-1">
                    ডেসকো, ডিপিডিসি, নেসকো, ওজোপাডিকো ও পল্লী বিদ্যুৎ আবাসিক গ্রাহকদের জন্য।
                  </p>
                </div>

                <div className="space-y-3">
                  <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
                    ব্যবহৃত ইউনিট সংখ্যা (kWh):
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={2000}
                    value={electricUnits}
                    onChange={(e) => setElectricUnits(Math.max(0, parseInt(e.target.value, 10) || 0))}
                    className="w-full font-mono text-xl font-black p-3 rounded-2xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                  <input
                    type="range"
                    min={0}
                    max={600}
                    value={electricUnits}
                    onChange={(e) => setElectricUnits(parseInt(e.target.value, 10) || 0)}
                    className="w-full accent-amber-600"
                  />
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {[50, 100, 150, 250, 350, 500].map((u) => (
                      <button
                        key={u}
                        onClick={() => setElectricUnits(u)}
                        className="px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-zinc-100 dark:bg-zinc-800 hover:bg-amber-100 text-zinc-700 dark:text-zinc-300 transition-colors"
                      >
                        {u} ইউনিট
                      </button>
                    ))}
                  </div>
                </div>

                {/* Total Bill Card */}
                <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-200 dark:border-amber-800 text-center space-y-1">
                  <span className="text-xs font-bold text-amber-900 dark:text-amber-300">ভ্যাটসহ আনুমানিক প্রদেয় বিল</span>
                  <p className="text-2xl font-black font-mono text-amber-700 dark:text-amber-400">
                    ৳ {electricityCalculation.totalBillTk.toLocaleString("bn-BD")}
                  </p>
                  <span className="text-[10px] text-zinc-500 block">৫% সরকারি ভ্যাট ও ডিমান্ড চার্জ অন্তর্ভুক্ত</span>
                </div>
              </div>

              {/* Breakdown Details */}
              <div className="lg:col-span-2 bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-xs space-y-4">
                <h4 className="font-black text-sm text-zinc-900 dark:text-white">
                  ট্যারিফ স্ল্যাব অনুযায়ী খরচের হিসাব বিবরণী:
                </h4>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-zinc-50 dark:bg-zinc-800/60 border-b border-zinc-200 dark:border-zinc-800 text-zinc-500 font-bold">
                      <tr>
                        <th className="py-2 px-3">ট্যারিফ স্ল্যাব</th>
                        <th className="py-2 px-3 text-center">ইউনিট</th>
                        <th className="py-2 px-3 text-right">প্রতি ইউনিট দর</th>
                        <th className="py-2 px-3 text-right">মোট টাকা</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                      {electricityCalculation.slabCharges.map((sc, idx) => (
                        <tr key={idx} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/40">
                          <td className="py-2 px-3 font-semibold text-zinc-800 dark:text-zinc-200">{sc.slabNameBn}</td>
                          <td className="py-2 px-3 font-mono font-bold text-center text-zinc-600">{sc.slabUnits}</td>
                          <td className="py-2 px-3 font-mono text-right text-zinc-500">৳ {sc.ratePerUnit.toFixed(2)}</td>
                          <td className="py-2 px-3 font-mono font-black text-right text-zinc-900 dark:text-white">৳ {sc.totalSlabTk.toFixed(2)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="space-y-2 pt-3 border-t border-zinc-100 dark:border-zinc-800 text-xs">
                  <div className="flex items-center justify-between text-zinc-600 dark:text-zinc-400">
                    <span>মোট এনার্জি চার্জ:</span>
                    <span className="font-mono font-bold">৳ {electricityCalculation.energyCostTk.toFixed(2)}</span>
                  </div>
                  <div className="flex items-center justify-between text-zinc-600 dark:text-zinc-400">
                    <span>ডিমান্ড চার্জ (সিঙ্গেল ফেজ):</span>
                    <span className="font-mono font-bold">৳ {electricityCalculation.demandChargeTk.toFixed(2)}</span>
                  </div>
                  <div className="flex items-center justify-between text-zinc-600 dark:text-zinc-400">
                    <span>মিটার ভাড়া / সার্ভিস চার্জ:</span>
                    <span className="font-mono font-bold">৳ {electricityCalculation.meterRentTk.toFixed(2)}</span>
                  </div>
                  <div className="flex items-center justify-between text-zinc-600 dark:text-zinc-400">
                    <span>সরকারি ভ্যাট (৫%):</span>
                    <span className="font-mono font-bold">৳ {electricityCalculation.vatTk.toFixed(2)}</span>
                  </div>
                  <div className="flex items-center justify-between font-black text-sm text-zinc-900 dark:text-white pt-2 border-t border-zinc-200 dark:border-zinc-700">
                    <span>সর্বমোট বিদ্যুৎ বিল:</span>
                    <span className="font-mono text-emerald-600">৳ {electricityCalculation.totalBillTk.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Sub-tool 2: Land Area Converter */}
          {smartToolTab === "land" && (
            <div className="bg-white dark:bg-zinc-900 p-6 sm:p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-xs space-y-6">
              <div className="max-w-xl space-y-4">
                <div>
                  <h3 className="text-lg font-black text-zinc-900 dark:text-white">
                    বাংলাদেশি ভূমির পরিমাপ ও শতক-কাঠা-বিঘা রূপান্তরক
                  </h3>
                  <p className="text-xs text-zinc-500 mt-0.5">
                    যেকোনো একটি এককে জমির পরিমাণ লিখুন, বাকি সবগুলো এককে স্বয়ংক্রিয়ভাবে হিসাব হয়ে যাবে।
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 block mb-1">
                      জমির পরিমাণ লিখুন:
                    </label>
                    <input
                      type="number"
                      min={0}
                      step="any"
                      value={landValue}
                      onChange={(e) => setLandValue(parseFloat(e.target.value) || 0)}
                      className="w-full font-mono text-lg font-black p-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 block mb-1">
                      একক নির্বাচন করুন:
                    </label>
                    <select
                      value={landFromUnit}
                      onChange={(e) => setLandFromUnit(e.target.value as any)}
                      className="w-full text-xs font-bold p-3 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    >
                      <option value="katha">কাঠা (Katha)</option>
                      <option value="decimal">শতক / শতাংশ (Decimal)</option>
                      <option value="bigha">বিঘা (Bigha)</option>
                      <option value="acre">একর (Acre)</option>
                      <option value="chhatak">ছটাক (Chhatak)</option>
                      <option value="sqft">বর্গফুট (Sq. Feet)</option>
                      <option value="sqm">বর্গমিটার (Sq. Meter)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Converted Output Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 pt-2">
                {[
                  { nameBn: "কাঠা (Katha)", val: landCalculation.katha, note: "১ কাঠা = ৭২০ বর্গফুট" },
                  { nameBn: "শতক / শতাংশ (Decimal)", val: landCalculation.decimal, note: "১ শতক = ৪৩৫.৬ বর্গফুট" },
                  { nameBn: "বিঘা (Bigha)", val: landCalculation.bigha, note: "১ বিঘা = ২০ কাঠা = ৩৩ শতক" },
                  { nameBn: "একর (Acre)", val: landCalculation.acre, note: "১ একর = ১০০ শতক = ৩.০৩ বিঘা" },
                  { nameBn: "ছটাক (Chhatak)", val: landCalculation.chhatak, note: "১ কাঠা = ১৬ ছটাক = ৪৫ বর্গফুট" },
                  { nameBn: "বর্গফুট (Sq. Feet)", val: landCalculation.sqFeet, note: "মোট বর্গফুট" },
                  { nameBn: "বর্গমিটার (Sq. Meters)", val: landCalculation.sqMeters, note: "১ বর্গমিটার = ১০.৭৬ বর্গফুট" },
                ].map((item, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 space-y-1">
                    <span className="text-xs font-bold text-zinc-500 block truncate">{item.nameBn}</span>
                    <p className="text-lg font-black font-mono text-emerald-600 dark:text-emerald-400">
                      {item.val.toLocaleString("bn-BD")}
                    </p>
                    <span className="text-[10px] text-zinc-400 block">{item.note}</span>
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-950 dark:text-emerald-200">
                💡 <strong>বাংলাদেশে প্রচলিত ভূমির হিসাব সূত্র:</strong> ১ কাঠা = ১.৬৫ শতক = ৭২০ বর্গফুট • ১ বিঘা = ২০ কাঠা = ৩৩ শতক = ১৪,৪০০ বর্গফুট • ১ একর = ১০০ শতক = ৩ বিঘা ৮ ছটাক = ৪৩,৫৬০ বর্গফুট।
              </div>
            </div>
          )}

          {/* Sub-tool 3: Zakat Calculator */}
          {smartToolTab === "zakat" && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-xs space-y-4">
                <h3 className="text-base font-black text-zinc-900 dark:text-white">
                  যাকাতযোগ্য সম্পদ ও দেনার বিবরণী লিখুন
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="font-bold text-zinc-700 dark:text-zinc-300 block mb-1">
                      হাতে থাকা নগদ ক্যাশ (৳):
                    </label>
                    <input
                      type="number"
                      value={zCash}
                      onChange={(e) => setZCash(parseFloat(e.target.value) || 0)}
                      className="w-full font-mono font-bold p-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-zinc-700 dark:text-zinc-300 block mb-1">
                      ব্যাংক ব্যালেন্স ও সেভিংস (৳):
                    </label>
                    <input
                      type="number"
                      value={zBank}
                      onChange={(e) => setZBank(parseFloat(e.target.value) || 0)}
                      className="w-full font-mono font-bold p-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-zinc-700 dark:text-zinc-300 block mb-1">
                      স্বর্ণের পরিমাণ (গ্রাম):
                    </label>
                    <input
                      type="number"
                      value={zGoldGrams}
                      onChange={(e) => setZGoldGrams(parseFloat(e.target.value) || 0)}
                      placeholder="১ ভরি = ১১.৬৬৪ গ্রাম"
                      className="w-full font-mono font-bold p-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-zinc-700 dark:text-zinc-300 block mb-1">
                      রৌপ্যের পরিমাণ (গ্রাম):
                    </label>
                    <input
                      type="number"
                      value={zSilverGrams}
                      onChange={(e) => setZSilverGrams(parseFloat(e.target.value) || 0)}
                      className="w-full font-mono font-bold p-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-zinc-700 dark:text-zinc-300 block mb-1">
                      বিক্রয়যোগ্য ব্যবসায়িক পণ্যের মূল্য (৳):
                    </label>
                    <input
                      type="number"
                      value={zStock}
                      onChange={(e) => setZStock(parseFloat(e.target.value) || 0)}
                      className="w-full font-mono font-bold p-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-rose-600 block mb-1">
                      তাৎক্ষণিক প্রদেয় দেনা / ঋণ (বাদ যাবে) (৳):
                    </label>
                    <input
                      type="number"
                      value={zDebts}
                      onChange={(e) => setZDebts(parseFloat(e.target.value) || 0)}
                      className="w-full font-mono font-bold p-2.5 rounded-xl border border-rose-300 dark:border-rose-700 bg-rose-50/50 dark:bg-rose-950/20 text-rose-900 dark:text-rose-200"
                    />
                  </div>
                </div>
              </div>

              {/* Zakat Result Summary */}
              <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-xs flex flex-col justify-between space-y-4">
                <div className="space-y-3 text-xs">
                  <span className={`px-3 py-1 rounded-full font-black text-xs inline-block ${
                    zakatCalculation.isZakatEligible
                      ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                      : "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400"
                  }`}>
                    {zakatCalculation.isZakatEligible ? "✅ আপনার ওপর যাকাত ফরজ" : "ℹ️ নিসাব পূর্ণ হয়নি"}
                  </span>

                  <div className="space-y-1.5 pt-2">
                    <div className="flex justify-between">
                      <span className="text-zinc-500">মোট নীট সম্পদ:</span>
                      <span className="font-mono font-bold">৳ {zakatCalculation.netWealthTk.toLocaleString("bn-BD")}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-500">বর্তমান রূপার নিসাব:</span>
                      <span className="font-mono text-zinc-600">৳ {zakatCalculation.nisabSilverThresholdTk.toLocaleString("bn-BD")}</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-300 dark:border-emerald-800 text-center space-y-1">
                  <span className="text-xs font-bold text-emerald-900 dark:text-emerald-300">প্রদেয় যাকাত (২.৫%)</span>
                  <p className="text-2xl font-black font-mono text-emerald-600 dark:text-emerald-400">
                    ৳ {zakatCalculation.zakatPayableTk.toLocaleString("bn-BD")}
                  </p>
                  <span className="text-[10px] text-zinc-500 block">সম্পদ নিসাব অতিক্রম করলে বছরে ১ বার প্রদেয়</span>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB CONTENT 5: HEALTH, HOSPITALS & VACCINES */}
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
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-black border ${liveMarketStatus?.colorClass || "bg-zinc-100 text-zinc-800"}`}>
                  {liveMarketStatus?.statusTextBn || "মার্কেট বন্ধ"}
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-600 text-white font-black text-[9px] animate-pulse">
                  LIVE SYNC
                </span>
              </div>
              <h3 className="text-xl font-black text-zinc-900 dark:text-white">
                বাংলাদেশের পুঁজিবাজার লাইভ ইনডেক্স ও লেনদেন চিত্র
              </h3>
              <p className="text-xs text-zinc-500">
                লেনদেনের সময়: {shareMarketData.tradingHoursBn}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-zinc-50 dark:bg-zinc-800 text-center border border-zinc-200 dark:border-zinc-700">
                <span className="text-[10px] text-zinc-400 font-bold block">দৈনিক টার্নওভার (লেনদেন)</span>
                <p className="text-base font-black font-mono text-emerald-600 dark:text-emerald-400 mt-0.5">
                  ৳ {shareMarketData.dailyTurnoverCrore.toLocaleString("bn-BD")} কোটি
                </p>
              </div>
              <button
                type="button"
                onClick={fetchLiveShareMarket}
                className="p-3 rounded-2xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-700 text-zinc-600 dark:text-zinc-300 transition-colors cursor-pointer"
                title="রিফ্রেশ করুন"
              >
                <RefreshCw className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Indices Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { name: "DSEX প্রধান সূচক", val: shareMarketData.dsex.index, change: shareMarketData.dsex.change, pct: shareMarketData.dsex.changePercent },
              { name: "DSE30 ব্লু চিপ", val: shareMarketData.dse30.index, change: shareMarketData.dse30.change, pct: shareMarketData.dse30.changePercent },
              { name: "DSES শরিয়াহ সূচক", val: shareMarketData.dses.index, change: shareMarketData.dses.change, pct: shareMarketData.dses.changePercent },
              { name: "CASPI (সিএসই সামগ্রিক)", val: shareMarketData.caspi.index, change: shareMarketData.caspi.change, pct: shareMarketData.caspi.changePercent },
            ].map((idx, i) => (
              <div key={i} className="p-4 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xs">
                <span className="text-xs font-bold text-zinc-500 block truncate">{idx.name}</span>
                <p className="text-xl font-black font-mono text-zinc-900 dark:text-white mt-1">
                  {idx.val.toFixed(2)}
                </p>
                <div className={`flex items-center gap-1 text-xs font-bold font-mono mt-1 ${idx.change >= 0 ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"}`}>
                  <span>{idx.change >= 0 ? `+${idx.change.toFixed(2)}` : idx.change.toFixed(2)}</span>
                  <span>({idx.change >= 0 ? `+${idx.pct}%` : `${idx.pct}%`})</span>
                </div>
              </div>
            ))}
          </div>

          {/* Market Breadth Summary */}
          <div className="p-4 rounded-2xl bg-zinc-100 dark:bg-zinc-800/60 flex items-center justify-around text-center text-xs">
            <div>
              <span className="text-zinc-500 block">দর বৃদ্ধি</span>
              <span className="font-black font-mono text-emerald-600 text-sm">{shareMarketData.advancedCount}টি</span>
            </div>
            <div className="border-x border-zinc-300 dark:border-zinc-700 px-6">
              <span className="text-zinc-500 block">দর পতন</span>
              <span className="font-black font-mono text-rose-600 text-sm">{shareMarketData.declinedCount}টি</span>
            </div>
            <div>
              <span className="text-zinc-500 block">অপরিবর্তিত</span>
              <span className="font-black font-mono text-zinc-700 dark:text-zinc-300 text-sm">{shareMarketData.unchangedCount}টি</span>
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

      {/* TAB CONTENT 8: PASSPORT, NID, BRTA & CITIZEN RIGHTS */}
      {activeTab === "citizen_fees" && (
        <div className="mx-auto max-w-7xl space-y-6 animate-in fade-in duration-200">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 bg-white dark:bg-zinc-900 p-2 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-2xs">
            {[
              { id: "passport", label: "🛂 ই-পাসপোর্ট সরকারি ফি" },
              { id: "nid", label: "🪪 জাতীয় পরিচয়পত্র (NID)" },
              { id: "brta", label: "🚗 বিআরটিএ লাইসেন্স ও ফি" },
              { id: "dncrp", label: "⚖️ ভোক্তা অধিকার (২৫%)" },
              { id: "legalaid", label: "🏛️ লিগ্যাল এইড (১৬৪৩০)" },
              { id: "bdris", label: "📜 জন্ম ও মৃত্যু নিবন্ধন" },
            ].map((sub) => (
              <button
                key={sub.id}
                onClick={() => setFeeSubTab(sub.id as any)}
                className={`px-3 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer text-center ${
                  feeSubTab === sub.id
                    ? "bg-emerald-600 text-white shadow-sm"
                    : "bg-zinc-50 dark:bg-zinc-800/70 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800"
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
            <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 shadow-xs space-y-5">
              <div>
                <span className="text-xs font-black uppercase text-emerald-700 bg-emerald-100 dark:bg-emerald-950 px-2.5 py-0.5 rounded-full border border-emerald-300 dark:border-emerald-800">
                  ভোক্তা অধিকার সংরক্ষণ আইন ২০০৯
                </span>
                <h4 className="font-black text-base text-zinc-900 dark:text-white mt-1.5">
                  ভোক্তা অধিকার সংরক্ষণ অধিদপ্তর (DNCRP) অভিযোগ ও জরিমানার ২৫% প্রাপ্তি
                </h4>
                <p className="text-xs text-zinc-600 dark:text-zinc-300 mt-1 leading-relaxed">
                  কোনো ব্যবসায়ী পণ্যের গায়ের অতিরিক্ত মূল্য নিলে, মেয়াদোত্তীর্ণ বা ভেজাল পণ্য দিলে, ওজনে কম দিলে অভিযোগ করুন—অভিযোগ প্রমাণিত হলে জরিমানার ২৫% অভিযোগকারীকে সরাসরি প্রদান করা হয়।
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                {CITIZEN_RIGHTS_SERVICES.filter((c) => c.id === "dncrp").map((item) => (
                  <div key={item.id} className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 space-y-3 col-span-2">
                    <h5 className="font-black text-zinc-900 dark:text-white">অভিযোগ করার প্রয়োজনীয় ধাপসমূহ:</h5>
                    <ol className="space-y-2 list-decimal list-inside text-zinc-700 dark:text-zinc-300 leading-relaxed">
                      {item.stepsBn.map((st, i) => (
                        <li key={i}>{st}</li>
                      ))}
                    </ol>
                    <div className="flex items-center justify-between pt-3 border-t border-zinc-200 dark:border-zinc-700">
                      <span>টোল-ফ্রি জাতীয় হটলাইন: <strong>{item.helpline}</strong></span>
                      <a
                        href={item.officialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1"
                      >
                        <span>ডিএনসিআরপি অফিশিয়াল পোর্টাল</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Sub-tab 5: Legal Aid */}
          {feeSubTab === "legalaid" && (
            <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 shadow-xs space-y-5">
              <div>
                <span className="text-xs font-black uppercase text-blue-700 bg-blue-100 dark:bg-blue-950 px-2.5 py-0.5 rounded-full border border-blue-300 dark:border-blue-800">
                  আইন ও বিচার বিভাগ • গণপ্রজাতন্ত্রী বাংলাদেশ সরকার
                </span>
                <h4 className="font-black text-base text-zinc-900 dark:text-white mt-1.5">
                  জাতীয় আইনগত সহায়তা সংস্থা (সরকারি খরচে বিনামূল্যে আইনি সেবা)
                </h4>
                <p className="text-xs text-zinc-600 dark:text-zinc-300 mt-1 leading-relaxed">
                  দরিদ্র, অস্বচ্ছল, সহায়-সম্বলহীন নাগরিক এবং নির্যাতিত নারী ও শিশুদের জন্য সরকারি খরচে আদালতে আইনজীবী নিয়োগ ও মামলা পরিচালনার সম্পূর্ণ সেবা।
                </p>
              </div>

              <div className="space-y-3 text-xs bg-zinc-50 dark:bg-zinc-800/50 p-5 rounded-2xl border border-zinc-200 dark:border-zinc-700">
                <h5 className="font-black text-zinc-900 dark:text-white">সরকারি লিগ্যাল এইড পাওয়ার নিয়মাবলী:</h5>
                <ol className="space-y-2 list-decimal list-inside text-zinc-700 dark:text-zinc-300 leading-relaxed">
                  <li>টোল-ফ্রি জাতীয় হেল্পলাইন <strong>১৬৪৩০</strong> এ ২৪ ঘণ্টা সরাসরি কল করে প্রাথমিক আইনি পরামর্শ গ্রহণ করুন।</li>
                  <li>প্রতিটি জেলা জজ আদালত ভবনে অবস্থিত 'জেলা লিগ্যাল এইড অফিসে' জাতীয় পরিচয়পত্র ও নাগরিক সনদের কপি সহ আবেদন ফরম জমা দিন।</li>
                  <li>পারিবারিক বিরোধ, দেনমোহর, ভরণপোষণ, জমিজমা বিরোধ বা ফৌজদারি মামলায় সম্পূর্ণ সরকারি খরচে আইনজীবী নিয়োগ দেওয়া হয়।</li>
                  <li>আদালতে যাওয়ার আগেই বিরোধ নিষ্পত্তির জন্য বিনা খরচে বিকল্প বিরোধ নিষ্পত্তি (ADR) সুবিধা।</li>
                </ol>
                <div className="flex items-center justify-between pt-3 border-t border-zinc-200 dark:border-zinc-700">
                  <span>জাতীয় টোল-ফ্রি হেল্পলাইন: <strong>১৬৪৩০</strong></span>
                  <a
                    href="https://legalaid.gov.bd"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
                  >
                    <span>লিগ্যাল এইড ওয়েবসাইট</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </div>
          )}

          {/* Sub-tab 6: BDRIS Birth Registration */}
          {feeSubTab === "bdris" && (
            <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 shadow-xs space-y-5">
              <div>
                <span className="text-xs font-black uppercase text-teal-700 bg-teal-100 dark:bg-teal-950 px-2.5 py-0.5 rounded-full border border-teal-300 dark:border-teal-800">
                  স্থানীয় সরকার বিভাগ (LGD)
                </span>
                <h4 className="font-black text-base text-zinc-900 dark:text-white mt-1.5">
                  জন্ম ও মৃত্যু নিবন্ধন ১৭ ডিজিট যাচাই ও অনলাইন সংশোধন গাইড (BDRIS)
                </h4>
                <p className="text-xs text-zinc-600 dark:text-zinc-300 mt-1 leading-relaxed">
                  অনলাইন ডাটাবেজে আপনার জন্ম সনদ ডিজিটাল আছে কি না ১৭ ডিজিটের নম্বর দিয়ে সরাসরি যাচাই করুন এবং ভুল সংশোধনের নিয়ম জেনে নিন।
                </p>
              </div>

              <div className="space-y-3 text-xs bg-zinc-50 dark:bg-zinc-800/50 p-5 rounded-2xl border border-zinc-200 dark:border-zinc-700">
                <h5 className="font-black text-zinc-900 dark:text-white">অনলাইনে যাচাই ও সংশোধনের ধাপসমূহ:</h5>
                <ol className="space-y-2 list-decimal list-inside text-zinc-700 dark:text-zinc-300 leading-relaxed">
                  <li><strong>bdris.gov.bd</strong> পোর্টালে গিয়ে 'জন্ম তথ্য যাচাই' অপশনে ১৭ ডিজিটের নম্বর ও জন্মতারিখ (YYYY-MM-DD) লিখুন।</li>
                  <li>অনলাইন ডাটাবেজে তথ্য প্রদর্শিত হলে সনদটি কার্যকর ও ডিজিটাল হিসেবে গণ্য হবে।</li>
                  <li>কোনো ভুল থাকলে 'জন্ম তথ্য সংশোধন আবেদন' মেন্যুতে গিয়ে সঠিক তথ্য পূরণ করে প্রয়োজনীয় প্রমাণপত্র আপলোড করুন।</li>
                  <li>আবেদন ফরম প্রিন্ট করে সংশ্লিষ্ট ইউনিয়ন পরিষদ বা ওয়ার্ড কাউন্সিলর কার্যালয়ে জমা দিন।</li>
                </ol>
                <div className="flex items-center justify-between pt-3 border-t border-zinc-200 dark:border-zinc-700">
                  <span>সরকারি হেল্পলাইন: <strong>১৬১২২</strong></span>
                  <a
                    href="https://bdris.gov.bd"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-teal-600 dark:text-teal-400 hover:underline flex items-center gap-1"
                  >
                    <span>BDRIS অফিশিয়াল পোর্টাল</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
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
