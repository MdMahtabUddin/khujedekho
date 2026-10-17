// app/electricity/page.tsx - Ultra-Premium Animated Bangladesh Electricity, Gas & Water 3-in-1 Live Tracking Portal
"use client";

import React, { useState, useEffect, Suspense, useMemo } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useLanguage } from "@/components/LanguageContext";
import {
  getNationalGridStatus,
  getLiveElectricityOutages,
  POWER_DISTRIBUTORS,
  AreaOutageSchedule,
  NationalGridStatus,
} from "@/lib/electricityLoadsheddingData";
import {
  DHAKA_WASA_MODS_ZONES,
  TITAS_GAS_SECTORS,
  BERC_LPG_RATES,
  WATER_BOWZER_TARIFF,
  WasaZoneData,
  TitasGasSector,
} from "@/lib/gasWaterData";
import {
  Zap,
  Flame,
  Droplets,
  ArrowLeft,
  Search,
  PhoneCall,
  Phone,
  ShieldCheck,
  AlertTriangle,
  Clock,
  MapPin,
  CheckCircle2,
  ExternalLink,
  Radio,
  MessageCircle,
  RefreshCw,
  Activity,
  Layers,
  SlidersHorizontal,
  TrendingDown,
  TrendingUp,
  Cpu,
  Calculator,
  Coins,
  Truck,
  Info,
  X,
  ChevronRight,
  Sparkles,
} from "lucide-react";

type UtilityTab = "all" | "electricity" | "gas" | "water";

// Major metropolitan hubs for 3-in-1 cross-utility matching
interface MetropolitanHub {
  id: string;
  nameBn: string;
  nameEn: string;
  queryKey: string;
  distributorId: "DESCO" | "DPDC";
  gasSectorId: string;
  wasaZoneId: string;
}

const METRO_HUBS: MetropolitanHub[] = [
  {
    id: "dhanmondi",
    nameBn: "ধানমন্ডি ও কলাবাগান",
    nameEn: "Dhanmondi & Kalabagan",
    queryKey: "ধানমন্ডি",
    distributorId: "DPDC",
    gasSectorId: "titas-dhanmondi",
    wasaZoneId: "mods-2",
  },
  {
    id: "mirpur",
    nameBn: "মিরপুর ও পল্লবী",
    nameEn: "Mirpur & Pallabi",
    queryKey: "মিরপুর",
    distributorId: "DESCO",
    gasSectorId: "titas-mirpur",
    wasaZoneId: "mods-4",
  },
  {
    id: "uttara",
    nameBn: "উত্তরা ও বিমানবন্দর",
    nameEn: "Uttara & Airport",
    queryKey: "উত্তরা",
    distributorId: "DESCO",
    gasSectorId: "titas-gulshan",
    wasaZoneId: "mods-6",
  },
  {
    id: "gulshan",
    nameBn: "গুলশান, বনানী ও বারিধারা",
    nameEn: "Gulshan, Banani & Baridhara",
    queryKey: "গুলশান",
    distributorId: "DESCO",
    gasSectorId: "titas-gulshan",
    wasaZoneId: "mods-10",
  },
  {
    id: "mohammadpur",
    nameBn: "মোহাম্মদপুর ও শ্যামলী",
    nameEn: "Mohammadpur & Shyamoli",
    queryKey: "মোহাম্মদপুর",
    distributorId: "DPDC",
    gasSectorId: "titas-mohammadpur",
    wasaZoneId: "mods-2",
  },
  {
    id: "motijheel",
    nameBn: "মতিঝিল ও পুরান ঢাকা",
    nameEn: "Motijheel & Old Dhaka",
    queryKey: "মতিঝিল",
    distributorId: "DPDC",
    gasSectorId: "titas-old-dhaka",
    wasaZoneId: "mods-1",
  },
  {
    id: "shantinagar",
    nameBn: "শান্তিনগর ও মালিবাগ",
    nameEn: "Shantinagar & Malibagh",
    queryKey: "শান্তিনগর",
    distributorId: "DPDC",
    gasSectorId: "titas-dhanmondi",
    wasaZoneId: "mods-3",
  },
  {
    id: "tejgaon",
    nameBn: "তেজগাঁও ও ফার্মগেট",
    nameEn: "Tejgaon & Farmgate",
    queryKey: "তেজগাঁও",
    distributorId: "DPDC",
    gasSectorId: "titas-dhanmondi",
    wasaZoneId: "mods-5",
  },
  {
    id: "badda",
    nameBn: "বাড্ডা, রামপুরা ও বনশ্রী",
    nameEn: "Badda, Rampura & Banasree",
    queryKey: "বাড্ডা",
    distributorId: "DESCO",
    gasSectorId: "titas-badda",
    wasaZoneId: "mods-10",
  },
  {
    id: "jatrabari",
    nameBn: "যাত্রাবাড়ী ও সায়েদাবাদ",
    nameEn: "Jatrabari & Sayedabad",
    queryKey: "যাত্রাবাড়ী",
    distributorId: "DPDC",
    gasSectorId: "titas-old-dhaka",
    wasaZoneId: "mods-7",
  },
  {
    id: "khilgaon",
    nameBn: "খিলগাঁও ও বাসাবো",
    nameEn: "Khilgaon & Basabo",
    queryKey: "খিলগাঁও",
    distributorId: "DPDC",
    gasSectorId: "titas-badda",
    wasaZoneId: "mods-9",
  },
];

function ElectricityPageContent() {
  const { lang } = useLanguage();
  const searchParams = useSearchParams();
  const urlTab = searchParams.get("tab") as UtilityTab | null;

  const [activeTab, setActiveTab] = useState<UtilityTab>(() => {
    if (urlTab && ["all", "electricity", "gas", "water"].includes(urlTab)) {
      return urlTab;
    }
    return "all";
  });

  // Electricity filters
  const [selectedDistributor, setSelectedDistributor] = useState<string>("ALL");
  const [statusFilter, setStatusFilter] = useState<"ALL" | "OUTAGE" | "SCHEDULED" | "NORMAL">("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Gas & Water state
  const [selectedWasaFilter, setSelectedWasaFilter] = useState<"all" | "normal" | "maintenance">("all");
  const [showBowzerModal, setShowBowzerModal] = useState<boolean>(false);
  const [lpgCylinderCount, setLpgCylinderCount] = useState<number>(1);
  const [selectedLpgSize, setSelectedLpgSize] = useState<number>(12);

  // Live BST Clock and Telemetry Refresh
  const [refreshKey, setRefreshKey] = useState<number>(0);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [syncToastNotice, setSyncToastNotice] = useState<string>("");
  const [currentTimeStr, setCurrentTimeStr] = useState<string>("");

  const [gridStatus, setGridStatus] = useState<NationalGridStatus>(() => getNationalGridStatus());
  const [outageList, setOutageList] = useState<AreaOutageSchedule[]>(() => getLiveElectricityOutages());

  // Sync tab with URL if changed
  useEffect(() => {
    if (urlTab && ["all", "electricity", "gas", "water"].includes(urlTab)) {
      setActiveTab(urlTab);
    }
  }, [urlTab]);

  // Live timer tick
  useEffect(() => {
    const updateTick = () => {
      const now = new Date();
      const bst = new Date(now.getTime() + 6 * 60 * 60 * 1000);
      const hours = bst.getUTCHours();
      const mins = bst.getUTCMinutes();
      const secs = bst.getUTCSeconds();
      const ampm = hours >= 12 ? "PM" : "AM";
      const h12 = hours % 12 || 12;
      const pad = (n: number) => (n < 10 ? "0" + n : n);
      setCurrentTimeStr(`${h12}:${pad(mins)}:${pad(secs)} ${ampm} BST`);
      setGridStatus(getNationalGridStatus());
      setOutageList(getLiveElectricityOutages(undefined, refreshKey));
    };

    updateTick();
    const timer = setInterval(updateTick, 3000);
    return () => clearInterval(timer);
  }, [refreshKey]);

  const handleManualRefresh = () => {
    setIsRefreshing(true);
    const nextKey = refreshKey + 1;
    setRefreshKey(nextKey);
    setGridStatus(getNationalGridStatus());
    setOutageList(getLiveElectricityOutages(undefined, nextKey));
    setSyncToastNotice(
      lang === "bn"
        ? "জাতীয় লোড ডেসপ্যাচ (NLDC), তিতাস গ্যাস গ্রিড ও ঢাকা ওয়াসা কন্ট্রোল রুম থেকে সর্বশেষ ডেটা সিঙ্ক সম্পন্ন!"
        : "Live telemetry synced across National Grid, Titas Gas & Dhaka WASA Control!"
    );
    setTimeout(() => {
      setIsRefreshing(false);
      setTimeout(() => setSyncToastNotice(""), 3500);
    }, 500);
  };

  // Filtered Electricity Areas
  const filteredElectricityAreas = useMemo(() => {
    return outageList.filter((area) => {
      const matchesDistributor =
        selectedDistributor === "ALL" || area.distributorId === selectedDistributor;

      let matchesStatus = true;
      if (statusFilter === "OUTAGE") matchesStatus = area.currentLiveStatus === "লোডশেডিং চলছে";
      if (statusFilter === "SCHEDULED") matchesStatus = area.currentLiveStatus === "শিডিউল রক্ষণাবেক্ষণ";
      if (statusFilter === "NORMAL") matchesStatus = area.currentLiveStatus === "স্বাভাবিক বিদ্যুৎ সরবরাহ";

      const q = searchQuery.toLowerCase().trim();
      const matchesQuery =
        !q ||
        area.areaNameBn.toLowerCase().includes(q) ||
        area.areaNameEn.toLowerCase().includes(q) ||
        area.distributorNameBn.toLowerCase().includes(q) ||
        area.districtBn.toLowerCase().includes(q) ||
        area.substationOrFeederBn.toLowerCase().includes(q) ||
        area.divisionBn.toLowerCase().includes(q);

      return matchesDistributor && matchesStatus && matchesQuery;
    });
  }, [outageList, selectedDistributor, statusFilter, searchQuery]);

  // Filtered Gas Sectors
  const filteredGasSectors = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return TITAS_GAS_SECTORS.filter((sector) => {
      if (!q) return true;
      return (
        sector.sectorNameBn.toLowerCase().includes(q) ||
        sector.sectorNameEn.toLowerCase().includes(q) ||
        sector.coverageAreasBn.toLowerCase().includes(q) ||
        sector.feederLineBn.toLowerCase().includes(q)
      );
    });
  }, [searchQuery]);

  // Filtered WASA Zones
  const filteredWasaZones = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return DHAKA_WASA_MODS_ZONES.filter((zone) => {
      const matchesQuery =
        !q ||
        zone.zoneNameBn.toLowerCase().includes(q) ||
        zone.zoneNameEn.toLowerCase().includes(q) ||
        zone.coveredAreasBn.toLowerCase().includes(q) ||
        zone.coveredAreasEn.toLowerCase().includes(q);

      const matchesStatus =
        selectedWasaFilter === "all" ||
        (selectedWasaFilter === "normal" && zone.pipelineStatus === "NORMAL") ||
        (selectedWasaFilter === "maintenance" && zone.pipelineStatus !== "NORMAL");

      return matchesQuery && matchesStatus;
    });
  }, [searchQuery, selectedWasaFilter]);

  // Unified 3-in-1 Metropolitan Hubs list
  const filteredHubs = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return METRO_HUBS;
    return METRO_HUBS.filter(
      (hub) =>
        hub.nameBn.toLowerCase().includes(q) ||
        hub.nameEn.toLowerCase().includes(q) ||
        hub.queryKey.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  // Electricity counts
  const activeOutagesCount = outageList.filter((a) => a.currentLiveStatus === "লোডশেডিং চলছে").length;
  const scheduledCount = outageList.filter((a) => a.currentLiveStatus === "শিডিউল রক্ষণাবেক্ষণ").length;
  const normalCount = outageList.filter((a) => a.currentLiveStatus === "স্বাভাবিক বিদ্যুৎ সরবরাহ").length;

  // Selected LPG rate for calculator
  const activeLpgRate =
    BERC_LPG_RATES.find((r) => r.sizeKg === selectedLpgSize) || BERC_LPG_RATES[0];

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 pb-28 font-sans">
      {/* 1. TOP HEADER & BREADCRUMB */}
      <div className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900 shadow-2xs">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-500 hover:text-amber-600 dark:text-zinc-400 transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{lang === "bn" ? "মূল পাতায় ফিরুন" : "Back to Home"}</span>
            </Link>

            {/* Live BST Clock & Multi-Utility Radar Pulse */}
            <div className="flex items-center gap-2 self-start sm:self-auto flex-wrap">
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span className="text-[11px] font-mono font-bold text-emerald-700 dark:text-emerald-400">
                {currentTimeStr || "লোড হচ্ছে..."}
              </span>
              <span className="text-zinc-300 dark:text-zinc-700">•</span>
              <span className="rounded-full bg-gradient-to-r from-amber-500/15 via-orange-500/15 to-cyan-500/15 text-zinc-800 dark:text-zinc-200 px-3 py-0.5 text-[10px] font-black uppercase tracking-wider border border-zinc-200 dark:border-zinc-700">
                ⚡ বিদ্যুৎ • 🔥 গ্যাস • 💧 পানি ৩-ইন-১ লাইভ রাডার
              </span>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500 via-orange-500 to-cyan-600 text-white shadow-md shadow-amber-500/20 shrink-0">
                <Activity className="h-7 w-7 animate-pulse" />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl lg:text-3xl font-black text-zinc-900 dark:text-zinc-100 flex items-center gap-2 flex-wrap">
                  <span>
                    {lang === "bn"
                      ? "বাংলাদেশ নাগরিক ইউটিলিটি লাইভ ট্র্যাকার"
                      : "Bangladesh Civic Utilities Live Radar"}
                  </span>
                  <span className="text-xs bg-rose-500 text-white px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider animate-pulse">
                    LIVE
                  </span>
                </h1>
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-1">
                  {lang === "bn"
                    ? "একই পাতায় বিদ্যুৎ গ্রিড ও লোডশেডিং, তিতাস গ্যাস পাইপলাইন প্রেশার ও বিইআরসি এলপিজি, এবং ঢাকা ওয়াসা পানি ও বাউজার লাইভ মনিটরিং।"
                    : "Unified real-time tracking for Electricity Loadshedding, Titas Gas Pressure & LPG, and Dhaka WASA Water Telemetry."}
                </p>
              </div>
            </div>

            {/* Refresh Button & Emergency Hotlines */}
            <div className="flex items-center gap-2 self-start sm:self-auto">
              <button
                onClick={handleManualRefresh}
                disabled={isRefreshing}
                className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-700 px-3.5 py-2 text-xs font-bold hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-all shadow-2xs active:scale-95 disabled:opacity-50"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${isRefreshing ? "animate-spin text-amber-500" : ""}`} />
                <span>{lang === "bn" ? "লাইভ টেলিমেট্রি রিফ্রেশ" : "Refresh Telemetry"}</span>
              </button>

              <button
                onClick={() => setShowBowzerModal(true)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-600 text-white px-3.5 py-2 text-xs font-black hover:bg-cyan-700 shadow-md shadow-cyan-600/20 transition-all active:scale-95"
              >
                <Truck className="h-3.5 w-3.5" />
                <span>{lang === "bn" ? "জরুরি বাউজার (ওয়াসা)" : "Emergency Bowzer"}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Sync Toast Notification */}
        {syncToastNotice && (
          <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-3.5 text-xs text-emerald-800 dark:bg-emerald-950/40 dark:border-emerald-800 dark:text-emerald-300 flex items-center gap-2 animate-in fade-in slide-in-from-top-1 shadow-xs">
            <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
            <span className="font-bold">{syncToastNotice}</span>
          </div>
        )}

        {/* ========================================================= */}
        {/* 1. TOP 3-IN-1 QUICK TELEMETRY RADAR (LIVE PULSE CARDS)   */}
        {/* ========================================================= */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Card 1: ⚡ বিদ্যুৎ (Electricity) */}
          <div
            onClick={() => setActiveTab("electricity")}
            className="cursor-pointer rounded-3xl border border-amber-200/90 bg-gradient-to-br from-amber-50/70 via-white to-amber-50/40 p-5 dark:border-amber-900/50 dark:from-amber-950/20 dark:via-zinc-900 dark:to-amber-950/10 shadow-xs hover:shadow-md hover:border-amber-400 transition-all relative overflow-hidden group"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="h-9 w-9 rounded-xl bg-amber-500 text-white flex items-center justify-center font-bold shadow-xs">
                  <Zap className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-black text-sm text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5">
                    <span>{lang === "bn" ? "বিদ্যুৎ গ্রিড" : "Power Grid"}</span>
                    <span className="text-[10px] bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-300 font-bold px-1.5 py-0.2 rounded-md">
                      NLDC
                    </span>
                  </h3>
                  <span className="text-[10px] text-zinc-500">
                    {lang === "bn" ? "জাতীয় গ্রিড ব্যালান্স" : "National Grid Balance"}
                  </span>
                </div>
              </div>
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
            </div>

            <div className="grid grid-cols-2 gap-2 text-center my-2">
              <div className="rounded-xl bg-white/80 dark:bg-zinc-800/60 p-2 border border-amber-100 dark:border-amber-900/30">
                <span className="text-[10px] text-zinc-400 font-bold block">{lang === "bn" ? "চাহিদা" : "Demand"}</span>
                <strong className="text-base font-black font-mono text-zinc-900 dark:text-zinc-100">
                  {gridStatus.totalPeakDemandMW} <span className="text-[10px] text-zinc-400">MW</span>
                </strong>
              </div>
              <div className="rounded-xl bg-white/80 dark:bg-zinc-800/60 p-2 border border-amber-100 dark:border-amber-900/30">
                <span className="text-[10px] text-zinc-400 font-bold block">{lang === "bn" ? "উৎপাদন" : "Gen."}</span>
                <strong className="text-base font-black font-mono text-emerald-600 dark:text-emerald-400">
                  {gridStatus.totalGenerationMW} <span className="text-[10px] text-zinc-400">MW</span>
                </strong>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs pt-2 border-t border-amber-100 dark:border-amber-900/30 text-amber-800 dark:text-amber-300 font-bold">
              <span>{lang === "bn" ? `ফ্রিকোয়েন্সি: ${gridStatus.gridFrequencyHz} Hz` : `Freq: ${gridStatus.gridFrequencyHz} Hz`}</span>
              <span className="text-[11px] group-hover:translate-x-0.5 transition-transform flex items-center">
                {lang === "bn" ? "বিস্তারিত দেখুন →" : "View Details →"}
              </span>
            </div>
          </div>

          {/* Card 2: 🔥 গ্যাস ও এলপিজি (Gas & LPG) */}
          <div
            onClick={() => setActiveTab("gas")}
            className="cursor-pointer rounded-3xl border border-orange-200/90 bg-gradient-to-br from-orange-50/70 via-white to-orange-50/40 p-5 dark:border-orange-900/50 dark:from-orange-950/20 dark:via-zinc-900 dark:to-orange-950/10 shadow-xs hover:shadow-md hover:border-orange-400 transition-all relative overflow-hidden group"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="h-9 w-9 rounded-xl bg-orange-500 text-white flex items-center justify-center font-bold shadow-xs">
                  <Flame className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-black text-sm text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5">
                    <span>{lang === "bn" ? "তিতাস গ্যাস ও এলপিজি" : "Gas & LPG"}</span>
                    <span className="text-[10px] bg-orange-100 text-orange-800 dark:bg-orange-900/60 dark:text-orange-300 font-bold px-1.5 py-0.2 rounded-md">
                      BERC
                    </span>
                  </h3>
                  <span className="text-[10px] text-zinc-500">
                    {lang === "bn" ? "পাইপলাইন চাপ ও সিলিন্ডার" : "Pipeline & Cylinders"}
                  </span>
                </div>
              </div>
              <span className="h-2 w-2 rounded-full bg-orange-500 animate-ping" />
            </div>

            <div className="grid grid-cols-2 gap-2 text-center my-2">
              <div className="rounded-xl bg-white/80 dark:bg-zinc-800/60 p-2 border border-orange-100 dark:border-orange-900/30">
                <span className="text-[10px] text-zinc-400 font-bold block">{lang === "bn" ? "পাইপলাইন প্রেশার" : "Line Pressure"}</span>
                <strong className="text-base font-black font-mono text-zinc-900 dark:text-zinc-100">
                  ৩.৬ <span className="text-[10px] text-zinc-400">PSI গড়</span>
                </strong>
              </div>
              <div className="rounded-xl bg-white/80 dark:bg-zinc-800/60 p-2 border border-orange-100 dark:border-orange-900/30">
                <span className="text-[10px] text-zinc-400 font-bold block">{lang === "bn" ? "১২ কেজি দর" : "12kg LPG"}</span>
                <strong className="text-base font-black font-mono text-orange-600 dark:text-orange-400">
                  ৳১,৪৫৫ <span className="text-[10px] text-zinc-400">বিইআরসি</span>
                </strong>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs pt-2 border-t border-orange-100 dark:border-orange-900/30 text-orange-800 dark:text-orange-300 font-bold">
              <span>{lang === "bn" ? "৮২% জোনে প্রেশার স্বাভাবিক" : "82% Zones Normal"}</span>
              <span className="text-[11px] group-hover:translate-x-0.5 transition-transform flex items-center">
                {lang === "bn" ? "ক্যালকুলেটর দেখুন →" : "View Calc →"}
              </span>
            </div>
          </div>

          {/* Card 3: 💧 ওয়াসা পানি ও বাউজার (Water & Bowzer) */}
          <div
            onClick={() => setActiveTab("water")}
            className="cursor-pointer rounded-3xl border border-cyan-200/90 bg-gradient-to-br from-cyan-50/70 via-white to-cyan-50/40 p-5 dark:border-cyan-900/50 dark:from-cyan-950/20 dark:via-zinc-900 dark:to-cyan-950/10 shadow-xs hover:shadow-md hover:border-cyan-400 transition-all relative overflow-hidden group"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="h-9 w-9 rounded-xl bg-cyan-600 text-white flex items-center justify-center font-bold shadow-xs">
                  <Droplets className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-black text-sm text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5">
                    <span>{lang === "bn" ? "ঢাকা ওয়াসা পানি" : "Dhaka WASA Water"}</span>
                    <span className="text-[10px] bg-cyan-100 text-cyan-800 dark:bg-cyan-900/60 dark:text-cyan-300 font-bold px-1.5 py-0.2 rounded-md">
                      10 MODS
                    </span>
                  </h3>
                  <span className="text-[10px] text-zinc-500">
                    {lang === "bn" ? "পাম্প সচলতা ও বাউজার" : "Pumps & Bowzer"}
                  </span>
                </div>
              </div>
              <span className="h-2 w-2 rounded-full bg-cyan-500 animate-ping" />
            </div>

            <div className="grid grid-cols-2 gap-2 text-center my-2">
              <div className="rounded-xl bg-white/80 dark:bg-zinc-800/60 p-2 border border-cyan-100 dark:border-cyan-900/30">
                <span className="text-[10px] text-zinc-400 font-bold block">{lang === "bn" ? "পাম্প সচলতা" : "Active Pumps"}</span>
                <strong className="text-base font-black font-mono text-zinc-900 dark:text-zinc-100">
                  ৫৫৪/৫৭৪ <span className="text-[10px] text-emerald-600">৯৬.৫%</span>
                </strong>
              </div>
              <div className="rounded-xl bg-white/80 dark:bg-zinc-800/60 p-2 border border-cyan-100 dark:border-cyan-900/30">
                <span className="text-[10px] text-zinc-400 font-bold block">{lang === "bn" ? "ওয়াটার এটিএম" : "Water ATMs"}</span>
                <strong className="text-base font-black font-mono text-cyan-600 dark:text-cyan-400">
                  ২৫০+ <span className="text-[10px] text-zinc-400">বুথ সক্রিয়</span>
                </strong>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs pt-2 border-t border-cyan-100 dark:border-cyan-900/30 text-cyan-800 dark:text-cyan-300 font-bold">
              <span>{lang === "bn" ? "বাউজার রেডি: ~৩০-৪৫ মিনিট" : "Bowzer: ~30-45m"}</span>
              <span className="text-[11px] group-hover:translate-x-0.5 transition-transform flex items-center">
                {lang === "bn" ? "বুকিং সহায়িকা →" : "Bowzer Guide →"}
              </span>
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* 2. INTERACTIVE UTILITY TABS CONTROLLER                   */}
        {/* ========================================================= */}
        <div className="flex items-center gap-2 overflow-x-auto p-1.5 bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-2xs scrollbar-none">
          <button
            onClick={() => setActiveTab("all")}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-black transition-all shrink-0 ${
              activeTab === "all"
                ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 shadow-xs scale-[1.02]"
                : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
            }`}
          >
            <Layers className="h-4 w-4" />
            <span>{lang === "bn" ? "🌐 একনজরে সব ৩টি সেবা" : "🌐 All 3 Utilities Radar"}</span>
            <span className="ml-1 text-[10px] bg-zinc-700 dark:bg-zinc-200 text-white dark:text-zinc-900 rounded-full px-2 py-0.2 font-mono">
              3-in-1
            </span>
          </button>

          <button
            onClick={() => setActiveTab("electricity")}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-black transition-all shrink-0 ${
              activeTab === "electricity"
                ? "bg-amber-500 text-white shadow-xs scale-[1.02]"
                : "text-zinc-600 dark:text-zinc-400 hover:bg-amber-50 dark:hover:bg-amber-950/40 hover:text-amber-700"
            }`}
          >
            <Zap className="h-4 w-4" />
            <span>{lang === "bn" ? "⚡ বিদ্যুৎ ও লোডশেডিং" : "⚡ Electricity & Outage"}</span>
            <span className="ml-1 text-[10px] bg-amber-600/30 text-current rounded-full px-2 py-0.2 font-mono">
              {outageList.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab("gas")}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-black transition-all shrink-0 ${
              activeTab === "gas"
                ? "bg-orange-500 text-white shadow-xs scale-[1.02]"
                : "text-zinc-600 dark:text-zinc-400 hover:bg-orange-50 dark:hover:bg-orange-950/40 hover:text-orange-700"
            }`}
          >
            <Flame className="h-4 w-4" />
            <span>{lang === "bn" ? "🔥 তিতাস গ্যাস ও এলপিজি" : "🔥 Gas Pipeline & LPG"}</span>
            <span className="ml-1 text-[10px] bg-orange-600/30 text-current rounded-full px-2 py-0.2 font-mono">
              {TITAS_GAS_SECTORS.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab("water")}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-black transition-all shrink-0 ${
              activeTab === "water"
                ? "bg-cyan-600 text-white shadow-xs scale-[1.02]"
                : "text-zinc-600 dark:text-zinc-400 hover:bg-cyan-50 dark:hover:bg-cyan-950/40 hover:text-cyan-700"
            }`}
          >
            <Droplets className="h-4 w-4" />
            <span>{lang === "bn" ? "💧 ঢাকা ওয়াসা পানি ও বাউজার" : "💧 WASA Water & Bowzer"}</span>
            <span className="ml-1 text-[10px] bg-cyan-700/30 text-current rounded-full px-2 py-0.2 font-mono">
              10 Zones
            </span>
          </button>
        </div>

        {/* ========================================================= */}
        {/* 3. UNIVERSAL SEARCH & QUICK AREA PILLS                    */}
        {/* ========================================================= */}
        <div className="rounded-3xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900 shadow-xs space-y-3">
          <div className="flex flex-col md:flex-row items-center gap-3">
            <div className="relative w-full">
              <Search className="absolute left-3.5 top-3 h-4 w-4 text-zinc-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  lang === "bn"
                    ? "আপনার এলাকা দিয়ে বিদ্যুৎ, গ্যাস ও পানি একসাথে দেখুন (যেমন: ধানমন্ডি, মিরপুর, উত্তরা, গুলশান, মালিবাগ, মতিঝিল)..."
                    : "Search any area for Electricity, Gas & Water updates (e.g. Dhanmondi, Mirpur, Uttara, Gulshan)..."
                }
                className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 py-2.5 pl-10 pr-10 text-xs sm:text-sm font-bold text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-amber-500 shadow-xs"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3.5 top-3 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          {/* Quick Major Area Shortcuts */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none pt-1">
            <span className="text-[11px] font-bold text-zinc-400 shrink-0 mr-1 flex items-center gap-1">
              <Sparkles className="h-3 w-3 text-amber-500" />
              {lang === "bn" ? "জনপ্রিয় এলাকা:" : "Popular Areas:"}
            </span>
            {["ধানমন্ডি", "মিরপুর", "উত্তরা", "গুলশান", "মোহাম্মদপুর", "মতিঝিল", "তেজগাঁও", "বাড্ডা", "মালিবাগ", "যাত্রাবাড়ী"].map((areaPill) => (
              <button
                key={areaPill}
                onClick={() => setSearchQuery(areaPill)}
                className={`whitespace-nowrap px-3 py-1 rounded-xl text-xs font-bold transition-all shrink-0 ${
                  searchQuery === areaPill
                    ? "bg-amber-500 text-white shadow-xs"
                    : "bg-zinc-100 hover:bg-zinc-200 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                }`}
              >
                {areaPill}
              </button>
            ))}
          </div>
        </div>

        {/* ========================================================= */}
        {/* TAB 1: 🌐 একনজরে সব ৩টি সেবা (UNIFIED 3-IN-1 RADAR)       */}
        {/* ========================================================= */}
        {activeTab === "all" && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-200 dark:border-zinc-800 pb-3">
              <div>
                <h2 className="text-base sm:text-lg font-black text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                  <Layers className="h-5 w-5 text-indigo-500" />
                  <span>
                    {lang === "bn"
                      ? "এলাকাভিত্তিক নাগরিক সেবা ৩-ইন-১ লাইভ স্ট্যাটাস"
                      : "Area-Wise 3-in-1 Civic Utilities Health"}
                  </span>
                </h2>
                <p className="text-xs text-zinc-500 mt-0.5">
                  {lang === "bn"
                    ? "প্রতিটি এলাকার বিদ্যুৎ ফিডার অবস্থা, তিতাস গ্যাস পাইপলাইন প্রেশার এবং ঢাকা ওয়াসা পাম্প সেবা একসাথে।"
                    : "Cross-referenced Electricity, Gas Pipeline & WASA Water telemetry for major metropolitan zones."}
                </p>
              </div>

              <span className="text-xs text-zinc-500 font-bold self-start sm:self-auto">
                {lang === "bn" ? `মোট ${filteredHubs.length}টি এলাকা প্রদর্শিত` : `Showing ${filteredHubs.length} areas`}
              </span>
            </div>

            {/* Hubs 3-in-1 Cards Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {filteredHubs.map((hub) => {
                // Find matching electricity, gas, and wasa data
                const matchedElectricity = outageList.find(
                  (a) =>
                    a.distributorId === hub.distributorId &&
                    (a.areaNameBn.includes(hub.queryKey) || a.substationOrFeederBn.includes(hub.queryKey))
                );

                const matchedGas = TITAS_GAS_SECTORS.find((s) => s.sectorId === hub.gasSectorId);
                const matchedWasa = DHAKA_WASA_MODS_ZONES.find((w) => w.zoneId === hub.wasaZoneId);

                return (
                  <div
                    key={hub.id}
                    className="rounded-3xl border border-zinc-200 bg-white p-5 sm:p-6 dark:border-zinc-800 dark:bg-zinc-900 shadow-xs hover:shadow-md transition-all space-y-4"
                  >
                    {/* Hub Title Header */}
                    <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-3">
                      <div className="flex items-center gap-2.5">
                        <div className="h-8 w-8 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold text-sm">
                          📍
                        </div>
                        <div>
                          <h3 className="font-black text-base text-zinc-900 dark:text-zinc-100">
                            {lang === "bn" ? hub.nameBn : hub.nameEn}
                          </h3>
                          <span className="text-[10px] text-zinc-400">
                            ঢাকা মেট্রোপলিটন জোন
                          </span>
                        </div>
                      </div>

                      <span className="text-[10px] font-mono text-zinc-400">
                        লাইভ ট্র্যাকিং সক্রিয়
                      </span>
                    </div>

                    {/* 3 Telemetry Columns in a single card */}
                    <div className="space-y-3">
                      {/* 1. ⚡ Electricity Row */}
                      <div className="rounded-2xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200/70 dark:border-amber-900/40 p-3 space-y-1.5">
                        <div className="flex items-center justify-between">
                          <span className="inline-flex items-center gap-1.5 text-xs font-black text-amber-900 dark:text-amber-300">
                            <Zap className="h-3.5 w-3.5 text-amber-600" />
                            <span>বিদ্যুৎ (ডেসকো/ডিপিডিসি)</span>
                          </span>

                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                              matchedElectricity?.currentLiveStatus === "লোডশেডিং চলছে"
                                ? "bg-rose-100 text-rose-800 border-rose-300 dark:bg-rose-950/60 dark:text-rose-300"
                                : matchedElectricity?.currentLiveStatus === "শিডিউল রক্ষণাবেক্ষণ"
                                ? "bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-950/60 dark:text-amber-300"
                                : "bg-emerald-100 text-emerald-800 border-emerald-300 dark:bg-emerald-950/60 dark:text-emerald-300"
                            }`}
                          >
                            {matchedElectricity?.currentLiveStatus || "🟢 স্বাভাবিক বিদ্যুৎ সরবরাহ"}
                          </span>
                        </div>

                        <div className="text-[11px] text-zinc-600 dark:text-zinc-300 flex items-center justify-between">
                          <span>ফিডার: {matchedElectricity?.substationOrFeederBn || `${hub.nameBn} ফিডার ও সাবস্টেশন`}</span>
                          {matchedElectricity?.complaintHotline && (
                            <a
                              href={`tel:${matchedElectricity.complaintHotline}`}
                              className="font-bold text-amber-700 dark:text-amber-400 hover:underline flex items-center gap-1"
                            >
                              <Phone className="h-3 w-3" />
                              <span>{matchedElectricity.complaintHotline}</span>
                            </a>
                          )}
                        </div>
                      </div>

                      {/* 2. 🔥 Gas Row */}
                      <div className="rounded-2xl bg-orange-50/60 dark:bg-orange-950/20 border border-orange-200/70 dark:border-orange-900/40 p-3 space-y-1.5">
                        <div className="flex items-center justify-between">
                          <span className="inline-flex items-center gap-1.5 text-xs font-black text-orange-900 dark:text-orange-300">
                            <Flame className="h-3.5 w-3.5 text-orange-600" />
                            <span>তিতাস গ্যাস পাইপলাইন</span>
                          </span>

                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                              matchedGas?.pressureStatus === "LOW_PRESSURE"
                                ? "bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-950/60 dark:text-amber-300"
                                : "bg-emerald-100 text-emerald-800 border-emerald-300 dark:bg-emerald-950/60 dark:text-emerald-300"
                            }`}
                          >
                            {matchedGas?.pressureStatusBn || "🟢 স্বাভাবিক লাইন প্রেশার"}
                          </span>
                        </div>

                        <div className="text-[11px] text-zinc-600 dark:text-zinc-300 flex items-center justify-between">
                          <span>চাপ: <strong>{matchedGas?.currentPsi || "৩.৫ PSI"}</strong> • ড্রপ স্লট: {matchedGas?.peakLowHoursBn || "কোনো ড্রপ নেই"}</span>
                          <a
                            href="tel:16496"
                            className="font-bold text-orange-700 dark:text-orange-400 hover:underline flex items-center gap-1"
                          >
                            <Phone className="h-3 w-3" />
                            <span>16496</span>
                          </a>
                        </div>
                      </div>

                      {/* 3. 💧 Water Row */}
                      <div className="rounded-2xl bg-cyan-50/60 dark:bg-cyan-950/20 border border-cyan-200/70 dark:border-cyan-900/40 p-3 space-y-1.5">
                        <div className="flex items-center justify-between">
                          <span className="inline-flex items-center gap-1.5 text-xs font-black text-cyan-900 dark:text-cyan-300">
                            <Droplets className="h-3.5 w-3.5 text-cyan-600" />
                            <span>ঢাকা ওয়াসা পানি ও বাউজার</span>
                          </span>

                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300 dark:bg-emerald-950/60 dark:text-emerald-300">
                            {matchedWasa?.pipelineStatusBn || "🟢 স্বাভাবিক সরবরাহ"}
                          </span>
                        </div>

                        <div className="text-[11px] text-zinc-600 dark:text-zinc-300 flex items-center justify-between">
                          <span>
                            সচল পাম্প: <strong>{matchedWasa?.activePumps || 50}/{matchedWasa?.totalPumps || 52}</strong> • বাউজার: {matchedWasa?.bowzerWaitTimeBn || "~৩০-৪৫ মিনিট"}
                          </span>
                          <a
                            href="tel:16162"
                            className="font-bold text-cyan-700 dark:text-cyan-400 hover:underline flex items-center gap-1"
                          >
                            <Phone className="h-3 w-3" />
                            <span>16162</span>
                          </a>
                        </div>
                      </div>
                    </div>

                    {/* Bottom Action Strip */}
                    <div className="flex items-center justify-between pt-2 border-t border-zinc-100 dark:border-zinc-800 text-xs">
                      <span className="text-[10px] text-zinc-400">
                        {matchedWasa?.zoneNameBn || "মডস জোন"}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => {
                            setActiveTab("electricity");
                            setSearchQuery(hub.queryKey);
                          }}
                          className="text-[11px] font-bold text-amber-600 hover:underline"
                        >
                          বিদ্যুৎ গ্রিড →
                        </button>
                        <button
                          onClick={() => {
                            setActiveTab("gas");
                            setSearchQuery(hub.queryKey);
                          }}
                          className="text-[11px] font-bold text-orange-600 hover:underline"
                        >
                          গ্যাস চার্ট →
                        </button>
                        <button
                          onClick={() => {
                            setActiveTab("water");
                            setSearchQuery(hub.queryKey);
                          }}
                          className="text-[11px] font-bold text-cyan-600 hover:underline"
                        >
                          ওয়াসা বুথ →
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 2: ⚡ বিদ্যুৎ ও লোডশেডিং (FULL ELECTRICITY RADAR)     */}
        {/* ========================================================= */}
        {activeTab === "electricity" && (
          <div className="space-y-6">
            {/* National Power Grid Live Telemetry Box */}
            <div className="rounded-3xl border border-zinc-200 bg-white p-5 sm:p-6 dark:border-zinc-800 dark:bg-zinc-900 shadow-xs space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
                <div className="flex items-center gap-2">
                  <Activity className="h-5 w-5 text-amber-500 animate-pulse" />
                  <h2 className="text-base sm:text-lg font-black text-zinc-900 dark:text-zinc-100">
                    {lang === "bn"
                      ? "জাতীয় বিদ্যুৎ গ্রিড লাইভ ড্যাশবোর্ড (NLDC ও PGCB রিয়েল-টাইম)"
                      : "National Power Grid Telemetry Dashboard"}
                  </h2>
                </div>
                <span className={`rounded-full px-3 py-1 text-xs font-black border ${gridStatus.gridHealthColor} flex items-center gap-1.5`}>
                  <span className="h-2 w-2 rounded-full bg-current animate-ping" />
                  <span>{lang === "bn" ? gridStatus.gridHealthBn : gridStatus.gridHealthEn}</span>
                </span>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 text-center">
                <div className="rounded-2xl border border-blue-200/80 bg-blue-50/60 p-4 dark:border-blue-900/40 dark:bg-blue-950/20">
                  <span className="text-[11px] font-bold text-blue-700 dark:text-blue-400 block mb-1">
                    ⚡ {lang === "bn" ? "জাতীয় পিক চাহিদা" : "Peak Demand"}
                  </span>
                  <strong className="text-xl sm:text-2xl font-black font-mono text-zinc-900 dark:text-white">
                    {gridStatus.totalPeakDemandMW} <span className="text-xs font-bold text-zinc-500">MW</span>
                  </strong>
                </div>

                <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/60 p-4 dark:border-emerald-900/40 dark:bg-emerald-950/20">
                  <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400 block mb-1">
                    🔌 {lang === "bn" ? "বর্তমান উৎপাদন" : "Current Generation"}
                  </span>
                  <strong className="text-xl sm:text-2xl font-black font-mono text-zinc-900 dark:text-white">
                    {gridStatus.totalGenerationMW} <span className="text-xs font-bold text-zinc-500">MW</span>
                  </strong>
                </div>

                <div
                  className={`rounded-2xl border p-4 ${
                    gridStatus.netDeficitSurplusMW < 0
                      ? "border-rose-200/80 bg-rose-50/60 dark:border-rose-900/40 dark:bg-rose-950/20"
                      : "border-emerald-200/80 bg-emerald-50/60 dark:border-emerald-900/40 dark:bg-emerald-950/20"
                  }`}
                >
                  <span
                    className={`text-[11px] font-bold block mb-1 ${
                      gridStatus.netDeficitSurplusMW < 0
                        ? "text-rose-700 dark:text-rose-400"
                        : "text-emerald-700 dark:text-emerald-400"
                    }`}
                  >
                    {gridStatus.netDeficitSurplusMW < 0
                      ? (lang === "bn" ? "📉 গ্রিড ঘাটতি (ঘাটতির কারণে লোডশেডিং)" : "📉 Net Deficit")
                      : (lang === "bn" ? "📈 গ্রিড উদ্বৃত্ত (স্থিতিশীল)" : "📈 Net Surplus")}
                  </span>
                  <strong className="text-xl sm:text-2xl font-black font-mono text-zinc-900 dark:text-white">
                    {gridStatus.netDeficitSurplusMW > 0 ? `+${gridStatus.netDeficitSurplusMW}` : gridStatus.netDeficitSurplusMW}{" "}
                    <span className="text-xs font-bold text-zinc-500">MW</span>
                  </strong>
                </div>

                <div className="rounded-2xl border border-amber-200/80 bg-amber-50/60 p-4 dark:border-amber-900/40 dark:bg-amber-950/20">
                  <span className="text-[11px] font-bold text-amber-700 dark:text-amber-400 block mb-1">
                    ⏱️ {lang === "bn" ? "গ্রিড ফ্রিকোয়েন্সি" : "Grid Frequency"}
                  </span>
                  <strong className="text-xl sm:text-2xl font-black font-mono text-zinc-900 dark:text-white">
                    {gridStatus.gridFrequencyHz} <span className="text-xs font-bold text-zinc-500">Hz</span>
                  </strong>
                </div>
              </div>

              <div className="rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 p-3 text-xs text-zinc-600 dark:text-zinc-300 flex items-start gap-2 border border-zinc-150 dark:border-zinc-800">
                <Cpu className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                <p>
                  <strong>{lang === "bn" ? "ফুয়েল ও সরবরাহ পরিস্থিতি: " : "Fuel & Generation Advisory: "}</strong>
                  {lang === "bn" ? gridStatus.fuelSituationBn : gridStatus.fuelSituationEn}
                </p>
              </div>
            </div>

            {/* Power Distributors Hotline Shortcuts */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {POWER_DISTRIBUTORS.map((dist) => (
                <div
                  key={dist.id}
                  className="rounded-2xl border border-zinc-200 bg-white p-3.5 text-center dark:border-zinc-800 dark:bg-zinc-900 space-y-1.5 shadow-xs hover:border-amber-400 transition-all"
                >
                  <span className="text-2xl block">{dist.logoEmoji}</span>
                  <h3 className="font-black text-xs text-zinc-900 dark:text-zinc-100">
                    {lang === "bn" ? dist.nameBn.split(" ")[0] : dist.nameEn}
                  </h3>
                  <p className="text-[10px] text-zinc-400 line-clamp-1">
                    {lang === "bn" ? dist.coverageAreaBn : dist.coverageAreaEn}
                  </p>
                  <a
                    href={`tel:${dist.hotlineShort}`}
                    className="inline-flex items-center justify-center gap-1 w-full rounded-xl bg-amber-500/10 text-amber-700 dark:text-amber-400 font-black text-xs py-1.5 hover:bg-amber-500/20 transition-colors"
                  >
                    <PhoneCall className="h-3 w-3" />
                    <span>{dist.hotlineShort}</span>
                  </a>
                </div>
              ))}
            </div>

            {/* Filter Controls for Electricity */}
            <div className="rounded-3xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900 shadow-xs space-y-3">
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
                <button
                  onClick={() => setStatusFilter("ALL")}
                  className={`whitespace-nowrap px-3 py-1.5 rounded-xl text-xs font-black transition-all ${
                    statusFilter === "ALL"
                      ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 shadow-xs"
                      : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300"
                  }`}
                >
                  {lang === "bn" ? `সকল এলাকা (${outageList.length})` : `All Areas (${outageList.length})`}
                </button>
                <button
                  onClick={() => setStatusFilter("OUTAGE")}
                  className={`whitespace-nowrap px-3 py-1.5 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 ${
                    statusFilter === "OUTAGE"
                      ? "bg-rose-600 text-white shadow-xs"
                      : "bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300 border border-rose-200 dark:border-rose-900"
                  }`}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-current animate-ping" />
                  <span>{lang === "bn" ? `🔴 লোডশেডিং চলছে (${activeOutagesCount})` : `🔴 Outages (${activeOutagesCount})`}</span>
                </button>
                <button
                  onClick={() => setStatusFilter("SCHEDULED")}
                  className={`whitespace-nowrap px-3 py-1.5 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 ${
                    statusFilter === "SCHEDULED"
                      ? "bg-amber-600 text-white shadow-xs"
                      : "bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300 border border-amber-200 dark:border-amber-900"
                  }`}
                >
                  <span>{lang === "bn" ? `🟡 শিডিউল নোটিস (${scheduledCount})` : `🟡 Scheduled (${scheduledCount})`}</span>
                </button>
                <button
                  onClick={() => setStatusFilter("NORMAL")}
                  className={`whitespace-nowrap px-3 py-1.5 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 ${
                    statusFilter === "NORMAL"
                      ? "bg-emerald-600 text-white shadow-xs"
                      : "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-900"
                  }`}
                >
                  <span>{lang === "bn" ? `🟢 স্বাভাবিক সরবরাহ (${normalCount})` : `🟢 Normal (${normalCount})`}</span>
                </button>
              </div>

              {/* Distributor Filter Pills */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none pt-2 border-t border-zinc-100 dark:border-zinc-800">
                <span className="text-[11px] font-bold text-zinc-400 shrink-0 mr-1">
                  {lang === "bn" ? "বিতরণ সংস্থা:" : "Distributor:"}
                </span>
                <button
                  onClick={() => setSelectedDistributor("ALL")}
                  className={`whitespace-nowrap px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                    selectedDistributor === "ALL"
                      ? "bg-amber-600 text-white shadow-xs"
                      : "bg-zinc-100 hover:bg-zinc-200 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                  }`}
                >
                  {lang === "bn" ? "সব সংস্থা" : "All Companies"}
                </button>
                {POWER_DISTRIBUTORS.map((dist) => (
                  <button
                    key={dist.id}
                    onClick={() => setSelectedDistributor(dist.id)}
                    className={`whitespace-nowrap px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                      selectedDistributor === dist.id
                        ? "bg-amber-600 text-white shadow-xs"
                        : "bg-zinc-100 hover:bg-zinc-200 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                    }`}
                  >
                    {dist.logoEmoji} {dist.nameEn}
                  </button>
                ))}
              </div>
            </div>

            {/* Outage Area Cards Grid */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-black text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                  <Clock className="h-4 w-4 text-amber-600" />
                  <span>
                    {lang === "bn"
                      ? "এলাকাভিত্তিক লাইভ বিদ্যুৎ সরবরাহ ও লোডশেডিং স্ট্যাটাস"
                      : "Area-Wise Live Power Outages & Restoration Status"}
                  </span>
                </h3>
                <span className="text-xs text-zinc-500 font-bold">
                  {lang === "bn" ? `মোট ${filteredElectricityAreas.length}টি এলাকা প্রদর্শিত` : `Showing ${filteredElectricityAreas.length} areas`}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredElectricityAreas.map((area) => (
                  <div
                    key={area.id}
                    className={`rounded-3xl border bg-white p-5 sm:p-6 shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-4 dark:bg-zinc-900 ${
                      area.currentLiveStatus === "লোডশেডিং চলছে"
                        ? "border-rose-300 dark:border-rose-900/60 ring-2 ring-rose-400/20"
                        : area.currentLiveStatus === "শিডিউল রক্ষণাবেক্ষণ"
                        ? "border-amber-300 dark:border-amber-900/60 ring-2 ring-amber-400/20"
                        : "border-zinc-200/90 dark:border-zinc-800"
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
                        <div>
                          <div className="flex items-center gap-1.5 mb-1">
                            <span className="text-[10px] font-black uppercase text-amber-600 dark:text-amber-400 tracking-wider">
                              {area.distributorNameBn}
                            </span>
                            <span className="text-zinc-300 dark:text-zinc-700">•</span>
                            <span className="text-[10px] font-bold text-zinc-400">
                              {area.districtBn}
                            </span>
                          </div>
                          <h4 className="font-black text-base text-zinc-900 dark:text-zinc-100">
                            {lang === "bn" ? area.areaNameBn : area.areaNameEn}
                          </h4>
                        </div>

                        <span
                          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[10px] font-black shrink-0 ${area.statusBadgeColor}`}
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-current animate-pulse" />
                          <span>{lang === "bn" ? area.currentLiveStatus : area.currentLiveStatusEn}</span>
                        </span>
                      </div>

                      <div className="space-y-2 text-xs">
                        <div className="flex items-center gap-1.5 text-zinc-500">
                          <MapPin className="h-3.5 w-3.5 text-amber-600 shrink-0" />
                          <span className="font-medium text-[11px]">{area.substationOrFeederBn}</span>
                        </div>

                        <div
                          className={`rounded-2xl p-3 border space-y-1.5 ${
                            area.currentLiveStatus === "লোডশেডিং চলছে"
                              ? "bg-rose-50/60 border-rose-200/70 text-rose-900 dark:bg-rose-950/20 dark:border-rose-900/40 dark:text-rose-300"
                              : area.currentLiveStatus === "শিডিউল রক্ষণাবেক্ষণ"
                              ? "bg-amber-50/60 border-amber-200/70 text-amber-900 dark:bg-amber-950/20 dark:border-amber-900/40 dark:text-amber-300"
                              : "bg-zinc-50 border-zinc-150 text-zinc-700 dark:bg-zinc-800/40 dark:border-zinc-800 dark:text-zinc-300"
                          }`}
                        >
                          <div className="flex items-center justify-between text-[11px] font-bold">
                            <span>
                              {lang === "bn" ? "বিদ্যুৎ প্রত্যাগমন / স্ট্যাটাস:" : "Restoration Time:"}
                            </span>
                            <strong className="font-mono">
                              {lang === "bn" ? area.estimatedRestorationTimeBn : area.estimatedRestorationTimeEn}
                            </strong>
                          </div>

                          <p className="text-[11px] leading-relaxed opacity-90">
                            <strong>{lang === "bn" ? "কারণ: " : "Reason: "}</strong>
                            {lang === "bn" ? area.outageReasonBn : area.outageReasonEn}
                          </p>

                          <div className="pt-1 border-t border-current/10 flex items-center justify-between text-[10px] opacity-80">
                            <span>{lang === "bn" ? "ভোল্টেজ: " : "Voltage: "}{area.voltageRatedBn}</span>
                            <span>{lang === "bn" ? "শিডিউল: " : "Slot: "}{area.scheduledOutageHoursBn}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-xs">
                      <span className="text-[10px] font-mono text-zinc-400">
                        ⏱️ {lang === "bn" ? `হালনাগাদ: ${area.lastUpdatedTimeStr}` : `Updated: ${area.lastUpdatedTimeStr}`}
                      </span>

                      <div className="flex items-center gap-2">
                        {area.whatsappHelpline && (
                          <a
                            href={`https://wa.me/88${area.whatsappHelpline.replace(/[^0-9]/g, "")}`}
                            target="_blank"
                            rel="noreferrer"
                            title={lang === "bn" ? "হোয়াটসঅ্যাপ হেল্পলাইন" : "WhatsApp Helpline"}
                            className="p-1.5 rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300 hover:bg-emerald-100 transition-colors"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                          </a>
                        )}
                        <a
                          href={`tel:${area.complaintHotline}`}
                          className="inline-flex items-center gap-1 rounded-xl bg-amber-500 text-white px-3 py-1 font-bold text-xs hover:bg-amber-600 transition-colors shadow-2xs"
                        >
                          <PhoneCall className="h-3 w-3" />
                          <span>{lang === "bn" ? `অভিযোগ: ${area.complaintHotline}` : `Call ${area.complaintHotline}`}</span>
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Peak Hours Advisory */}
            <div className="rounded-3xl border border-amber-200 bg-linear-to-r from-amber-50 via-white to-amber-50 p-6 dark:border-amber-900/60 dark:from-amber-950/20 dark:via-zinc-900 dark:to-amber-950/20 space-y-3">
              <div className="flex items-center gap-2 text-amber-800 dark:text-amber-300 font-black text-sm">
                <Flame className="h-4 w-4 text-amber-600" />
                <span>
                  {lang === "bn"
                    ? "সান্ধ্যকালীন পিক আওয়ার (সন্ধ্যা ৬:০০ – রাত ১১:০০) বিদ্যুৎ সাশ্রয় পরামর্শ"
                    : "Evening Peak Hour (6:00 PM – 11:00 PM) Power Conservation Advisory"}
                </span>
              </div>
              <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                {lang === "bn"
                  ? "জাতীয় গ্রিডের লোড নিয়ন্ত্রণে রাখতে প্রতিদিন সন্ধ্যা ৬টা থেকে রাত ১১টা পর্যন্ত উচ্চ ক্ষমতাসম্পন্ন বৈদ্যুতিক সরঞ্জাম যেমন ওয়াশিং মেশিন, আয়রন, পানির পাম্প এবং একাধিক এসি চালানো থেকে বিরত থাকার অনুরোধ জানিয়েছে বিদ্যুৎ বিভাগ। আপনার সচেতনতায় গ্রিড স্থিতিশীল থাকবে।"
                  : "To maintain 50 Hz national grid stability and avoid rotational load shedding, citizens are advised to reduce heavy appliance usage (irons, pumps, multiple ACs) during 6:00 PM – 11:00 PM evening peak."}
              </p>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 3: 🔥 তিতাস গ্যাস ও এলপিজি (GAS & BERC LPG)           */}
        {/* ========================================================= */}
        {activeTab === "gas" && (
          <div className="space-y-6">
            {/* Titas Gas Pipeline Telemetry Sectors */}
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-200 dark:border-zinc-800 pb-3">
                <div>
                  <h2 className="text-base sm:text-lg font-black text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                    <Flame className="h-5 w-5 text-orange-500" />
                    <span>{lang === "bn" ? "তিতাস গ্যাস রিজিওনাল পাইপলাইন প্রেশার ও নোটিস" : "Titas Gas Pipeline Pressure Radar"}</span>
                  </h2>
                  <p className="text-xs text-zinc-500 mt-0.5">
                    {lang === "bn"
                      ? "ঢাকা ও আশেপাশের এলাকার গ্যাস পাইপলাইনের লাইভ প্রেসার (PSI) ও লো-প্রেশার ঘণ্টার মনিটরিং।"
                      : "Live pipeline pressure (PSI) and peak pressure drop tracking across Dhaka regional sectors."}
                  </p>
                </div>

                <a
                  href="tel:16496"
                  className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-xl bg-orange-600 text-white px-3.5 py-1.5 text-xs font-black hover:bg-orange-700 transition-colors shadow-2xs"
                >
                  <PhoneCall className="h-3.5 w-3.5" />
                  <span>{lang === "bn" ? "তিতাস গ্যাস জরুরি: ১৬৪৯৬" : "Titas Hotline: 16496"}</span>
                </a>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredGasSectors.map((sector) => (
                  <div
                    key={sector.sectorId}
                    className={`rounded-3xl border bg-white p-5 sm:p-6 shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-4 dark:bg-zinc-900 ${
                      sector.pressureStatus === "LOW_PRESSURE"
                        ? "border-amber-300 dark:border-amber-900/60 ring-2 ring-amber-400/20"
                        : "border-zinc-200/90 dark:border-zinc-800"
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
                        <div>
                          <span className="text-[10px] font-black uppercase text-orange-600 dark:text-orange-400 tracking-wider">
                            তিতাস গ্যাস জোন
                          </span>
                          <h4 className="font-black text-base text-zinc-900 dark:text-zinc-100 mt-0.5">
                            {lang === "bn" ? sector.sectorNameBn : sector.sectorNameEn}
                          </h4>
                        </div>

                        <span
                          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[10px] font-black shrink-0 ${
                            sector.pressureStatus === "LOW_PRESSURE"
                              ? "bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-950/60 dark:text-amber-300"
                              : "bg-emerald-100 text-emerald-800 border-emerald-300 dark:bg-emerald-950/60 dark:text-emerald-300"
                          }`}
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-current animate-pulse" />
                          <span>{sector.pressureStatusBn}</span>
                        </span>
                      </div>

                      <div className="space-y-2 text-xs">
                        <div className="rounded-2xl bg-orange-50/60 dark:bg-orange-950/20 border border-orange-200/60 dark:border-orange-900/30 p-3 space-y-1.5">
                          <div className="flex items-center justify-between text-[11px] font-bold text-orange-950 dark:text-orange-300">
                            <span>লাইভ পাইপলাইন প্রেসার:</span>
                            <strong className="font-mono text-sm">{sector.currentPsi}</strong>
                          </div>
                          <div className="text-[11px] text-zinc-600 dark:text-zinc-400">
                            <strong>লো-প্রেশার সময়:</strong> {sector.peakLowHoursBn}
                          </div>
                        </div>

                        <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                          <strong>আওতাভুক্ত এলাকা:</strong> {sector.coverageAreasBn}
                        </p>

                        <p className="text-[11px] text-zinc-600 dark:text-zinc-300 bg-zinc-50 dark:bg-zinc-800/40 p-2.5 rounded-xl border border-zinc-150 dark:border-zinc-800 leading-relaxed">
                          {sector.noticeBn}
                        </p>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-xs">
                      <span className="text-[10px] text-zinc-400">
                        ফিডার: {sector.feederLineBn}
                      </span>
                      <a
                        href={`tel:${sector.emergencyPhone}`}
                        className="inline-flex items-center gap-1 rounded-xl bg-orange-500 text-white px-3 py-1 font-bold text-xs hover:bg-orange-600 transition-colors shadow-2xs"
                      >
                        <PhoneCall className="h-3 w-3" />
                        <span>{sector.emergencyPhone}</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* BERC Official LPG Cylinder Rate Grid */}
            <div className="rounded-3xl border border-zinc-200 bg-white p-5 sm:p-6 dark:border-zinc-800 dark:bg-zinc-900 shadow-xs space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
                <div>
                  <h3 className="font-black text-base text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                    <Coins className="h-5 w-5 text-amber-500" />
                    <span>{lang === "bn" ? "বিইআরসি নির্ধারিত সরকারি এলপিজি সিলিন্ডার দর" : "BERC Official LPG Cylinder Rates"}</span>
                  </h3>
                  <span className="text-xs text-zinc-500">
                    বাংলাদেশ এনার্জি রেগুলেটরি কমিশন কর্তৃক চলতি মাসের নির্ধারিত সর্বোচ্চ খুচরা মূল্য
                  </span>
                </div>

                <a
                  href="tel:16575"
                  className="text-xs font-bold text-rose-600 hover:underline flex items-center gap-1 self-start sm:self-auto"
                >
                  <AlertTriangle className="h-3.5 w-3.5" />
                  <span>বেশি দাম নিলে ভোক্তা অধিকার (১৬৫৭৫) কল করুন</span>
                </a>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {BERC_LPG_RATES.map((rate) => (
                  <div
                    key={rate.sizeKg}
                    className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-3.5 text-center space-y-1 bg-zinc-50/50 dark:bg-zinc-800/30"
                  >
                    <span className="text-xs font-black text-zinc-900 dark:text-zinc-100 block">
                      {rate.sizeKg} কেজি সিলিন্ডার
                    </span>
                    <strong className="text-lg font-black font-mono text-orange-600 dark:text-orange-400 block">
                      ৳{rate.officialPriceBdt}
                    </strong>
                    <span className="text-[10px] text-zinc-400 block">
                      বাজার গড়: ~৳{rate.marketPriceAvgBdt}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive LPG Cost Calculator */}
            <div className="rounded-3xl border border-orange-200 bg-linear-to-br from-orange-50/60 via-white to-amber-50/40 p-6 dark:border-orange-900/60 dark:from-orange-950/20 dark:via-zinc-900 dark:to-amber-950/10 space-y-4">
              <div className="flex items-center gap-2">
                <Calculator className="h-5 w-5 text-orange-600" />
                <h3 className="font-black text-base text-zinc-900 dark:text-zinc-100">
                  {lang === "bn" ? "এলপিজি সিলিন্ডার খরচ ও অতিরিক্ত মূল্য পরীক্ষক" : "Interactive LPG Cost Calculator"}
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
                <div>
                  <label className="text-xs font-bold text-zinc-600 dark:text-zinc-300 block mb-1.5">
                    সিলিন্ডারের সাইজ সিলেক্ট করুন:
                  </label>
                  <select
                    value={selectedLpgSize}
                    onChange={(e) => setSelectedLpgSize(Number(e.target.value))}
                    className="w-full rounded-2xl border border-zinc-200 bg-white py-2 px-3 text-xs font-bold text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
                  >
                    {BERC_LPG_RATES.map((r) => (
                      <option key={r.sizeKg} value={r.sizeKg}>
                        {r.sizeKg} কেজি ({r.typeBn}) - ৳{r.officialPriceBdt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-zinc-600 dark:text-zinc-300 block mb-1.5">
                    সিলিন্ডার সংখ্যা:
                  </label>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setLpgCylinderCount(Math.max(1, lpgCylinderCount - 1))}
                      className="h-9 w-9 rounded-xl bg-zinc-200 dark:bg-zinc-700 font-black text-sm flex items-center justify-center hover:bg-zinc-300 transition-colors"
                    >
                      -
                    </button>
                    <span className="font-mono font-black text-base px-4">
                      {lpgCylinderCount}
                    </span>
                    <button
                      onClick={() => setLpgCylinderCount(lpgCylinderCount + 1)}
                      className="h-9 w-9 rounded-xl bg-zinc-200 dark:bg-zinc-700 font-black text-sm flex items-center justify-center hover:bg-zinc-300 transition-colors"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="rounded-2xl bg-white dark:bg-zinc-800 p-4 border border-orange-200 dark:border-orange-900/40 text-center space-y-1">
                  <span className="text-[11px] font-bold text-zinc-500 block">
                    মোট সরকারি নির্ধারিত দাম (বিইআরসি):
                  </span>
                  <strong className="text-2xl font-black font-mono text-orange-600 dark:text-orange-400 block">
                    ৳{activeLpgRate.officialPriceBdt * lpgCylinderCount}
                  </strong>
                  <span className="text-[10px] text-zinc-400 block">
                    বাজার থেকে সর্বোচ্চ সেভ হবে: ~৳{(activeLpgRate.marketPriceAvgBdt - activeLpgRate.officialPriceBdt) * lpgCylinderCount}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 4: 💧 ওয়াসা পানি ও বাউজার (WASA WATER & BOWZER)      */}
        {/* ========================================================= */}
        {activeTab === "water" && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-200 dark:border-zinc-800 pb-3">
              <div>
                <h2 className="text-base sm:text-lg font-black text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                  <Droplets className="h-5 w-5 text-cyan-600" />
                  <span>{lang === "bn" ? "ঢাকা ওয়াসা ১০টি মডস জোন লাইভ সাপ্লাই মনিটরিং" : "Dhaka WASA 10 MODS Zones Radar"}</span>
                </h2>
                <p className="text-xs text-zinc-500 mt-0.5">
                  {lang === "bn"
                    ? "গভীর নলকূপ পাম্প সচলতা, ওয়াটার এটিএম বুথ, বাউজার পৌঁছানোর সময় এবং জোনাল নির্বাহী প্রকৌশলীর যোগাযোগ নম্বর।"
                    : "Live deep tube well pump telemetry, Water ATMs, emergency bowzer delivery and zonal engineers."}
                </p>
              </div>

              <div className="flex items-center gap-2 self-start sm:self-auto">
                <button
                  onClick={() => setShowBowzerModal(true)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-600 text-white px-3.5 py-1.5 text-xs font-black hover:bg-cyan-700 transition-colors shadow-2xs"
                >
                  <Truck className="h-3.5 w-3.5" />
                  <span>{lang === "bn" ? "বাউজার বুকিং সহায়িকা" : "Bowzer Booking"}</span>
                </button>
                <a
                  href="tel:16162"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 px-3.5 py-1.5 text-xs font-black transition-colors shadow-2xs"
                >
                  <PhoneCall className="h-3.5 w-3.5" />
                  <span>১৬১৬২</span>
                </a>
              </div>
            </div>

            {/* Filter Pills for WASA */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setSelectedWasaFilter("all")}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  selectedWasaFilter === "all"
                    ? "bg-cyan-600 text-white shadow-xs"
                    : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300"
                }`}
              >
                সব ১০টি মডস জোন ({DHAKA_WASA_MODS_ZONES.length})
              </button>
              <button
                onClick={() => setSelectedWasaFilter("normal")}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  selectedWasaFilter === "normal"
                    ? "bg-emerald-600 text-white shadow-xs"
                    : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300"
                }`}
              >
                স্বাভাবিক সঞ্চালন (৯)
              </button>
              <button
                onClick={() => setSelectedWasaFilter("maintenance")}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  selectedWasaFilter === "maintenance"
                    ? "bg-amber-600 text-white shadow-xs"
                    : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300"
                }`}
              >
                সংস্কারাধীন (১)
              </button>
            </div>

            {/* WASA Zones Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredWasaZones.map((zone) => (
                <div
                  key={zone.zoneId}
                  className={`rounded-3xl border bg-white p-5 sm:p-6 shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-4 dark:bg-zinc-900 ${
                    zone.pipelineStatus === "MAINTENANCE"
                      ? "border-amber-300 dark:border-amber-900/60 ring-2 ring-amber-400/20"
                      : "border-zinc-200/90 dark:border-zinc-800"
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
                      <div>
                        <span className="text-[10px] font-black uppercase text-cyan-600 dark:text-cyan-400 tracking-wider">
                          ঢাকা ওয়াসা মডস জোন
                        </span>
                        <h4 className="font-black text-base text-zinc-900 dark:text-zinc-100 mt-0.5">
                          {lang === "bn" ? zone.zoneNameBn : zone.zoneNameEn}
                        </h4>
                      </div>

                      <span
                        className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[10px] font-black shrink-0 ${
                          zone.pipelineStatus === "MAINTENANCE"
                            ? "bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-950/60 dark:text-amber-300"
                            : "bg-emerald-100 text-emerald-800 border-emerald-300 dark:bg-emerald-950/60 dark:text-emerald-300"
                        }`}
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-current animate-pulse" />
                        <span>{zone.pipelineStatusBn}</span>
                      </span>
                    </div>

                    <div className="space-y-2 text-xs">
                      <div className="grid grid-cols-2 gap-2 text-center">
                        <div className="rounded-xl bg-cyan-50/60 dark:bg-cyan-950/20 p-2 border border-cyan-100 dark:border-cyan-900/30">
                          <span className="text-[10px] text-zinc-400 font-bold block">সচল পাম্প</span>
                          <strong className="text-sm font-black font-mono text-zinc-900 dark:text-zinc-100">
                            {zone.activePumps}/{zone.totalPumps}
                          </strong>
                        </div>
                        <div className="rounded-xl bg-cyan-50/60 dark:bg-cyan-950/20 p-2 border border-cyan-100 dark:border-cyan-900/30">
                          <span className="text-[10px] text-zinc-400 font-bold block">ওয়াটার এটিএম</span>
                          <strong className="text-sm font-black font-mono text-cyan-600 dark:text-cyan-400">
                            {zone.waterAtmCount}টি বুথ
                          </strong>
                        </div>
                      </div>

                      <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                        <strong>আওতাভুক্ত এলাকা:</strong> {zone.coveredAreasBn}
                      </p>

                      <div className="rounded-xl bg-zinc-50 dark:bg-zinc-800/40 p-2.5 border border-zinc-150 dark:border-zinc-800 space-y-1 text-[11px]">
                        <div className="flex justify-between">
                          <span className="text-zinc-500">বাউজার ডেলিভারি সময়:</span>
                          <strong className="text-cyan-700 dark:text-cyan-400">{zone.bowzerWaitTimeBn}</strong>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-zinc-500">নিয়ন্ত্রণ কক্ষ:</span>
                          <a href={`tel:${zone.controlRoomPhone}`} className="font-bold text-zinc-700 dark:text-zinc-300 hover:underline">
                            {zone.controlRoomPhone}
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-xs">
                    <div>
                      <span className="text-[10px] text-zinc-400 block">{zone.engineerNameBn}</span>
                      <a href={`tel:${zone.engineerPhone}`} className="text-[11px] font-bold text-cyan-700 dark:text-cyan-400 hover:underline">
                        {zone.engineerPhone}
                      </a>
                    </div>

                    <a
                      href="tel:16162"
                      className="inline-flex items-center gap-1 rounded-xl bg-cyan-600 text-white px-3 py-1 font-bold text-xs hover:bg-cyan-700 transition-colors shadow-2xs"
                    >
                      <PhoneCall className="h-3 w-3" />
                      <span>১৬১৬২</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Water Bowzer Tariff Table */}
            <div className="rounded-3xl border border-zinc-200 bg-white p-5 sm:p-6 dark:border-zinc-800 dark:bg-zinc-900 shadow-xs space-y-4">
              <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-3">
                <div className="flex items-center gap-2">
                  <Truck className="h-5 w-5 text-cyan-600" />
                  <h3 className="font-black text-base text-zinc-900 dark:text-zinc-100">
                    {lang === "bn" ? "ঢাকা ওয়াসা জরুরি ওয়াটার বাউজার (পানির গাড়ি) সরকারি ভাড়া তালিকা" : "WASA Water Bowzer Official Tariff"}
                  </h3>
                </div>
                <span className="text-xs text-zinc-500 font-bold">কল করুন: ১৬১৬২</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {WATER_BOWZER_TARIFF.map((tariff, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-cyan-100 dark:border-cyan-900/40 bg-cyan-50/40 dark:bg-cyan-950/20 p-4 space-y-2 text-center"
                  >
                    <span className="text-xs font-black text-cyan-800 dark:text-cyan-300 block">
                      {tariff.capacityBn}
                    </span>
                    <span className="text-[11px] text-zinc-500 block">
                      {tariff.categoryBn}
                    </span>
                    <strong className="text-2xl font-black font-mono text-cyan-600 dark:text-cyan-400 block">
                      ৳{tariff.officialFeeBdt}
                    </strong>
                    <span className="text-[10px] text-zinc-400 block">
                      {tariff.deliveryAreaBn}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* 5. 24/7 UNIVERSAL UTILITY HELPLINE STRIP                  */}
        {/* ========================================================= */}
        <div className="rounded-3xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-3">
            <div className="flex items-center gap-2">
              <PhoneCall className="h-5 w-5 text-emerald-600" />
              <h3 className="font-black text-base text-zinc-900 dark:text-zinc-100">
                {lang === "bn" ? "২৪/৭ জরুরি নাগরিক ইউটিলিটি হটলাইন সংযোগ" : "24/7 Universal Civic Utility Helplines"}
              </h3>
            </div>
            <span className="text-xs bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 font-bold px-2.5 py-0.5 rounded-full">
              টোল-ফ্রি ও জরুরি
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            <a
              href="tel:16120"
              className="rounded-2xl border border-amber-200 dark:border-amber-900/50 bg-amber-50/50 dark:bg-amber-950/20 p-3 text-center hover:scale-[1.02] transition-transform space-y-1 block"
            >
              <span className="text-xs font-bold text-amber-800 dark:text-amber-300 block">⚡ ডেসকো বিদ্যুৎ</span>
              <strong className="text-base font-black font-mono text-zinc-900 dark:text-white block">16120</strong>
              <span className="text-[10px] text-zinc-400">ঢাকা উত্তর</span>
            </a>

            <a
              href="tel:16116"
              className="rounded-2xl border border-amber-200 dark:border-amber-900/50 bg-amber-50/50 dark:bg-amber-950/20 p-3 text-center hover:scale-[1.02] transition-transform space-y-1 block"
            >
              <span className="text-xs font-bold text-amber-800 dark:text-amber-300 block">💡 ডিপিডিসি বিদ্যুৎ</span>
              <strong className="text-base font-black font-mono text-zinc-900 dark:text-white block">16116</strong>
              <span className="text-[10px] text-zinc-400">ঢাকা দক্ষিণ</span>
            </a>

            <a
              href="tel:16496"
              className="rounded-2xl border border-orange-200 dark:border-orange-900/50 bg-orange-50/50 dark:bg-orange-950/20 p-3 text-center hover:scale-[1.02] transition-transform space-y-1 block"
            >
              <span className="text-xs font-bold text-orange-800 dark:text-orange-300 block">🔥 তিতাস গ্যাস</span>
              <strong className="text-base font-black font-mono text-zinc-900 dark:text-white block">16496</strong>
              <span className="text-[10px] text-zinc-400">লিকেজ ও প্রেশার</span>
            </a>

            <a
              href="tel:16162"
              className="rounded-2xl border border-cyan-200 dark:border-cyan-900/50 bg-cyan-50/50 dark:bg-cyan-950/20 p-3 text-center hover:scale-[1.02] transition-transform space-y-1 block"
            >
              <span className="text-xs font-bold text-cyan-800 dark:text-cyan-300 block">💧 ঢাকা ওয়াসা</span>
              <strong className="text-base font-black font-mono text-zinc-900 dark:text-white block">16162</strong>
              <span className="text-[10px] text-zinc-400">পানি ও বাউজার</span>
            </a>

            <a
              href="tel:16575"
              className="rounded-2xl border border-rose-200 dark:border-rose-900/50 bg-rose-50/50 dark:bg-rose-950/20 p-3 text-center hover:scale-[1.02] transition-transform space-y-1 block"
            >
              <span className="text-xs font-bold text-rose-800 dark:text-rose-300 block">⚖️ ভোক্তা অধিকার</span>
              <strong className="text-base font-black font-mono text-zinc-900 dark:text-white block">16575</strong>
              <span className="text-[10px] text-zinc-400">এলপিজি অতিরিক্ত দর</span>
            </a>

            <a
              href="tel:999"
              className="rounded-2xl border border-red-200 dark:border-red-900/50 bg-red-50/50 dark:bg-red-950/20 p-3 text-center hover:scale-[1.02] transition-transform space-y-1 block"
            >
              <span className="text-xs font-bold text-red-800 dark:text-red-300 block">🚨 জাতীয় জরুরি</span>
              <strong className="text-base font-black font-mono text-zinc-900 dark:text-white block">999</strong>
              <span className="text-[10px] text-zinc-400">ফায়ার ও পুলিশ</span>
            </a>
          </div>
        </div>
      </main>

      {/* ========================================================= */}
      {/* 6. WASA WATER BOWZER BOOKING MODAL                       */}
      {/* ========================================================= */}
      {showBowzerModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in">
          <div className="w-full max-w-lg rounded-3xl border border-cyan-200 bg-white p-6 shadow-2xl dark:border-zinc-700 dark:bg-zinc-900 space-y-5 animate-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-3">
              <div className="flex items-center gap-2">
                <Truck className="h-6 w-6 text-cyan-600" />
                <h3 className="font-black text-base text-zinc-900 dark:text-zinc-100">
                  {lang === "bn" ? "জরুরি ওয়াটার বাউজার (পানির গাড়ি) বুকিং সহায়িকা" : "WASA Emergency Bowzer Booking"}
                </h3>
              </div>
              <button
                onClick={() => setShowBowzerModal(false)}
                className="rounded-xl p-1.5 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-600 dark:hover:bg-zinc-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs text-zinc-600 dark:text-zinc-300">
              <p className="leading-relaxed">
                আপনার এলাকায় বা ভবনে পানি সরবরাহ বিঘ্নিত হলে ঢাকা ওয়াসার নিকটস্থ পাম্প স্টেশন থেকে সরাসরি ওয়াটার বাউজার কল করতে পারেন।
              </p>

              <div className="space-y-2 rounded-2xl bg-cyan-50/70 p-4 border border-cyan-100 dark:bg-cyan-950/30 dark:border-cyan-900/40">
                <div className="font-bold text-cyan-900 dark:text-cyan-300">বুকিংয়ের নিয়মাবলী:</div>
                <ol className="list-decimal list-inside space-y-1 text-[11px] leading-relaxed">
                  <li>সরাসরি ওয়াসার কেন্দ্রীয় হটলাইন <strong>১৬১৬২</strong> এ ডায়াল করুন।</li>
                  <li>আপনার বাসা/ভবনের সম্পূর্ণ ঠিকানা ও সংশ্লিষ্ট মডস জোন নম্বর উল্লেখ করুন।</li>
                  <li>৩,০০০ লিটার (৳৬০০) বা ৫,০০০ লিটার (৳৯০০) গাড়ি নির্বাচন করুন।</li>
                  <li>গাড়ি পৌঁছানোর সম্ভাব্য সময় সাধারণত ৩০ থেকে ৬০ মিনিট।</li>
                </ol>
              </div>

              <div className="flex items-center justify-between pt-2">
                <span className="text-zinc-400 text-[11px]">ঢাকা ওয়াসা নিয়ন্ত্রণ কেন্দ্র</span>
                <a
                  href="tel:16162"
                  className="inline-flex items-center gap-2 rounded-2xl bg-cyan-600 px-5 py-2.5 font-black text-xs text-white hover:bg-cyan-700 shadow-md shadow-cyan-600/30"
                >
                  <PhoneCall className="h-4 w-4" />
                  <span>এখনই কল করুন (১৬১৬২)</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ElectricityPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 flex flex-col items-center justify-center space-y-4">
          <div className="h-10 w-10 border-4 border-amber-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-xs font-bold text-zinc-500">
            নাগরিক ইউটিলিটি লাইভ রাডার লোড হচ্ছে...
          </p>
        </div>
      }
    >
      <ElectricityPageContent />
    </Suspense>
  );
}
