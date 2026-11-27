// app/post-codes/page.tsx - Comprehensive Bangladesh 64-District Postal Codes & Upazila Directory
"use client";

import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useLanguage } from "@/components/LanguageContext";
import { getDistrictThanaHighlights } from "@/lib/districtThanaHighlights";
import { estimateRoadRoute } from "@/lib/districtCoords";

const GeoPostCodeMap = dynamic(() => import("@/components/GeoPostCodeMap"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[460px] lg:min-h-[580px] rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 flex items-center justify-center text-xs font-bold text-zinc-500">
      ম্যাপ লোড হচ্ছে...
    </div>
  ),
});
import {
  POST_CODES_DATA,
  BANGLADESH_DIVISIONS,
  ALL_64_DISTRICTS,
  POSTAGE_RATES_GUIDE,
  PostCodeItem,
  DistrictSummary,
} from "@/lib/postCodesData";
import {
  Mail,
  Search,
  Copy,
  Check,
  ArrowRight,
  MapPin,
  ExternalLink,
  Package,
  Calculator,
  Building,
  Info,
  Phone,
  Clock,
  Sparkles,
  Zap,
  Droplet,
  Compass,
  CheckCircle2,
  ChevronRight,
  Filter,
} from "lucide-react";

export default function PostCodesPage() {
  const { lang } = useLanguage();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDivision, setSelectedDivision] = useState<string>("all");
  const [selectedDistrict, setSelectedDistrict] = useState<string>("চট্টগ্রাম");
  const [fromDistrict, setFromDistrict] = useState<string>("ঢাকা");
  const [fromPlace, setFromPlace] = useState<string>("");
  const [toPlace, setToPlace] = useState<string>("");
  const [selectedUpazilaFilter, setSelectedUpazilaFilter] = useState<string>("all");
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [districtFilterText, setDistrictFilterText] = useState<string>("");
  const [areaViewMode, setAreaViewMode] = useState<"cards" | "table">("cards");
  const [showAllDistricts, setShowAllDistricts] = useState<boolean>(false);
  const [liveGeoDistricts, setLiveGeoDistricts] = useState<
    { district: string; districtbn: string; upazillas: string[] }[]
  >([]);

  const DIVISION_SLUG_MAP: Record<string, string> = {
    "ঢাকা": "dhaka",
    "চট্টগ্রাম": "chattogram",
    "রাজশাহী": "rajshahi",
    "খুলনা": "khulna",
    "বরিশাল": "barishal",
    "সিলেট": "sylhet",
    "রংপুর": "rangpur",
    "ময়মনসিংহ": "mymensingh",
    "ময়মনসিংহ": "mymensingh",
  };

  // Copy handler with visual feedback
  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  // Filter districts list based on division
  const filteredDistricts = useMemo(() => {
    if (selectedDivision === "all") return ALL_64_DISTRICTS;
    return ALL_64_DISTRICTS.filter((d) => d.divisionBn === selectedDivision);
  }, [selectedDivision]);

  // Selected district metadata
  const currentDistrictInfo = useMemo(() => {
    return ALL_64_DISTRICTS.find((d) => d.districtBn === selectedDistrict) || ALL_64_DISTRICTS[0];
  }, [selectedDistrict]);

  // Fetch live Geo Open Data (bdapis.com) for the active district's division
  useEffect(() => {
    const divSlug = DIVISION_SLUG_MAP[currentDistrictInfo.divisionBn] || "dhaka";
    let active = true;
    fetch(`/api/bd-open-data?division=${encodeURIComponent(divSlug)}`, { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => {
        if (active && Array.isArray(json?.geo?.districts)) {
          setLiveGeoDistricts(json.geo.districts);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [currentDistrictInfo.divisionBn]);

  const activeLiveGeo = useMemo(() => {
    const norm = (s: string) => s.replace(/য়/g, "য়").trim();
    const target = norm(selectedDistrict);
    return liveGeoDistricts.find((d) => norm(d.districtbn) === target) || null;
  }, [liveGeoDistricts, selectedDistrict]);

  const thanaHighlights = useMemo(() => {
    return getDistrictThanaHighlights(
      selectedDistrict,
      currentDistrictInfo.divisionBn,
      activeLiveGeo?.upazillas || []
    );
  }, [selectedDistrict, currentDistrictInfo.divisionBn, activeLiveGeo]);

  const fromDistrictInfo = useMemo(() => {
    return ALL_64_DISTRICTS.find((d) => d.districtBn === fromDistrict) || ALL_64_DISTRICTS[0];
  }, [fromDistrict]);

  const getUpazilaPostCode = (districtBn: string, placeName: string) => {
    const norm = (s: string) => s.replace(/য়/g, "য়").trim().toLowerCase();
    const target = norm(placeName);
    const match = POST_CODES_DATA.find(
      (i) =>
        norm(i.districtBn) === norm(districtBn) &&
        (norm(i.upazilaOrThanaBn).includes(target) || target.includes(norm(i.upazilaOrThanaBn)))
    );
    return match?.postCode || null;
  };

  const fromUpazilaOptions = useMemo(() => {
    const set = new Set<string>();
    POST_CODES_DATA.filter((i) => i.districtBn === fromDistrict).forEach((i) => set.add(i.upazilaOrThanaBn));
    return Array.from(set);
  }, [fromDistrict]);

  const routeInfo = useMemo(() => {
    return estimateRoadRoute(fromDistrict, selectedDistrict, fromPlace || undefined, toPlace || undefined);
  }, [fromDistrict, selectedDistrict, fromPlace, toPlace]);

  // All post codes under the selected district
  const districtPostCodes = useMemo(() => {
    return POST_CODES_DATA.filter((item) => item.districtBn === selectedDistrict);
  }, [selectedDistrict]);

  // Unique upazilas/thanas under the selected district
  const districtUpazilas = useMemo(() => {
    const set = new Set<string>();
    districtPostCodes.forEach((item) => set.add(item.upazilaOrThanaBn));
    return Array.from(set);
  }, [districtPostCodes]);

  const toPlaceOptions = useMemo(() => {
    const set = new Set<string>();
    thanaHighlights.forEach((t) => set.add(t.thanaBn));
    districtUpazilas.forEach((u) => set.add(u));
    (activeLiveGeo?.upazillas || []).forEach((u) => set.add(u));
    return Array.from(set);
  }, [thanaHighlights, districtUpazilas, activeLiveGeo]);

  // Post codes filtered by upazila within the selected district
  const displayDistrictCodes = useMemo(() => {
    if (selectedUpazilaFilter === "all") return districtPostCodes;
    return districtPostCodes.filter((item) => item.upazilaOrThanaBn === selectedUpazilaFilter);
  }, [districtPostCodes, selectedUpazilaFilter]);

  // Global search across all post codes in Bangladesh
  const isSearching = searchQuery.trim().length > 0;
  const searchResults = useMemo(() => {
    if (!isSearching) return [];
    const q = searchQuery.toLowerCase().trim();
    return POST_CODES_DATA.filter((item) => {
      const matchDiv = selectedDivision === "all" || item.divisionBn === selectedDivision;
      const matchSearch =
        item.postCode.includes(q) ||
        item.postOfficeBn.toLowerCase().includes(q) ||
        item.upazilaOrThanaBn.toLowerCase().includes(q) ||
        item.districtBn.toLowerCase().includes(q) ||
        item.divisionBn.toLowerCase().includes(q);

      return matchDiv && matchSearch;
    });
  }, [searchQuery, isSearching, selectedDivision]);

  return (
    <div className="min-h-screen bg-zinc-50/70 dark:bg-zinc-950 py-6 sm:py-10 px-4 sm:px-6 lg:px-8 space-y-8 font-sans">
      {/* Top Breadcrumb & Live Notice */}
      <div className="mx-auto max-w-7xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline"
        >
          <ArrowRight className="h-4 w-4 rotate-180" />
          <span>{lang === "bn" ? "মূল পাতায় ফিরুন" : "Back to Home"}</span>
        </Link>

        <div className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3.5 py-1 text-xs font-bold text-amber-900 dark:border-amber-900 dark:bg-amber-950/60 dark:text-amber-300 shadow-2xs">
          <Mail className="h-3.5 w-3.5 text-amber-600" />
          <span>বাংলাদেশ ডাক বিভাগ (BPO) ভেরিফাইড ৬৪ জেলা পোস্ট কোড হাব</span>
        </div>
      </div>

      {/* Main Hero Header Banner */}
      <div className="mx-auto max-w-7xl bg-gradient-to-br from-amber-950 via-zinc-900 to-zinc-950 text-white rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden border border-zinc-800">
        <div className="absolute top-0 right-0 -mt-16 -mr-16 h-64 w-64 rounded-full bg-amber-500/15 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 -mb-16 h-56 w-56 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-black">
              <Sparkles className="h-3.5 w-3.5" />
              <span>৬৪ জেলা • ৮ বিভাগ • সকল উপজেলা ও থানা</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight leading-snug">
              বাংলাদেশ পোস্ট কোড ও উপজেলা ডাকঘর নির্দেশিকা
            </h1>
            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-normal">
              যেকোনো জেলায় ক্লিক করে তার অধীনস্থ সকল উপজেলা, থানা ও পোস্ট অফিসের ৪-সংখ্যার পোস্ট কোড দেখুন। পাসপোর্ট, এনআইডি, কুরিয়ার পার্সেল বা ব্যাংক ফর্মের জন্য ১-ক্লিকে কপি করুন।
            </p>

            <div className="pt-1 flex items-center gap-3 flex-wrap text-xs">
              <a
                href="tel:16124"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-black transition-colors"
              >
                <Phone className="h-3.5 w-3.5 text-amber-400" />
                <span>ডাক হেল্পলাইন ১৬১২৪</span>
              </a>
              <a
                href="http://www.bdpost.gov.bd"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-black transition-colors shadow-xs"
              >
                <span>বিপিও ট্র্যাকিং পোর্টাল</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 gap-3 shrink-0">
            <div className="p-4 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 text-center min-w-[125px]">
              <span className="text-2xl sm:text-3xl font-black text-amber-400 block font-mono">
                ৬৪
              </span>
              <span className="text-[11px] text-zinc-300 font-bold">জেলায় পূর্ণ তালিকা</span>
            </div>
            <div className="p-4 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 text-center min-w-[125px]">
              <span className="text-2xl sm:text-3xl font-black text-emerald-400 block font-mono">
                ৳ ২.০০
              </span>
              <span className="text-[11px] text-zinc-300 font-bold">চিঠির সরকারি মাশুল</span>
            </div>
          </div>
        </div>

        {/* Search Input Bar */}
        <div className="relative z-10 mt-6 pt-5 border-t border-white/10">
          <div className="relative max-w-2xl">
            <Search className="absolute left-4 top-3.5 h-4 w-4 text-zinc-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="এলাকা, থানা, উপজেলা, জেলা বা ৪ সংখ্যার পোস্ট কোড লিখুন (যেমন: ধানমন্ডি, ১২০৫, সাভার, চট্টগ্রাম)..."
              className="w-full rounded-2xl border border-zinc-700 bg-zinc-900/90 py-3 pl-11 pr-4 text-xs sm:text-sm font-bold text-white placeholder:text-zinc-400 focus:outline-hidden focus:ring-2 focus:ring-amber-500 shadow-inner"
            />
            {isSearching && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3.5 top-3 text-xs text-zinc-400 hover:text-white font-bold px-2 py-0.5 rounded-md bg-zinc-800"
              >
                মুছুন
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* ⚡ দ্রুত সহায়ক ও ইউটিলিটি টুলস (QUICK CIVIC TOOLS) STRIP                 */}
      {/* ========================================================================= */}
      <div className="mx-auto max-w-7xl bg-white dark:bg-zinc-900 p-4 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-xs space-y-2.5">
        <div className="flex items-center justify-between text-xs font-black text-zinc-700 dark:text-zinc-300">
          <span className="flex items-center gap-1.5">
            <Zap className="h-4 w-4 text-amber-500" />
            <span>⚡ দ্রুত সহায়ক নাগরিক টুলস ও লাইভ রেট:</span>
          </span>
          <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
            এক ক্লিকে প্রবেশ করুন
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          {/* 1. Electricity & Load shedding */}
          <Link
            href="/electricity"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 dark:bg-amber-950/50 dark:hover:bg-amber-950/80 border border-amber-300/80 dark:border-amber-800 text-amber-950 dark:text-amber-200 font-black transition-all shadow-2xs hover:scale-102"
          >
            <Zap className="h-3.5 w-3.5 text-amber-600" />
            <span>বিদ্যুৎ ও লোডশেডিং ৩-ইন-১</span>
          </Link>

          {/* 2. Gas & WASA Water */}
          <Link
            href="/gas-water"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cyan-50 hover:bg-cyan-100 dark:bg-cyan-950/50 dark:hover:bg-cyan-950/80 border border-cyan-300/80 dark:border-cyan-800 text-cyan-950 dark:text-cyan-200 font-black transition-all shadow-2xs hover:scale-102"
          >
            <Droplet className="h-3.5 w-3.5 text-cyan-600" />
            <span>গ্যাস ও ওয়াসা পানি সাপ্লাই</span>
          </Link>

          {/* 3. Gold Rates */}
          <Link
            href="/gold"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-yellow-50 hover:bg-yellow-100 dark:bg-yellow-950/40 dark:hover:bg-yellow-950/70 border border-yellow-300/80 dark:border-yellow-800 text-yellow-950 dark:text-yellow-200 font-black transition-all shadow-2xs"
          >
            <span>🥇 আজকের স্বর্ণের দাম (BAJUS)</span>
          </Link>

          {/* 4. Forex & Remittance */}
          <Link
            href="/forex"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/40 dark:hover:bg-emerald-950/70 border border-emerald-300/80 dark:border-emerald-800 text-emerald-950 dark:text-emerald-200 font-black transition-all shadow-2xs"
          >
            <span>💱 প্রবাসী রেমিট্যান্স ও মুদ্রা দর</span>
          </Link>

          {/* 5. Land Area Calculator */}
          <Link
            href="/gov-services-smart_tools?tool=land"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-50 hover:bg-sky-100 dark:bg-sky-950/40 dark:hover:bg-sky-950/70 border border-sky-300/80 dark:border-sky-800 text-sky-950 dark:text-sky-200 font-black transition-all shadow-2xs"
          >
            <span>📐 জমির হিসাব ও পরিমাপ</span>
          </Link>

          {/* 6. Medical Costs & Healthcare */}
          <Link
            href="/gov-services-health_vaccine"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/40 dark:hover:bg-rose-950/70 border border-rose-300/80 dark:border-rose-800 text-rose-950 dark:text-rose-200 font-black transition-all shadow-2xs"
          >
            <span>🏥 স্বাস্থ্যসেবা ও মেডিকেল ফি</span>
          </Link>

          {/* 7. All Civic Services 16-in-1 */}
          <Link
            href="/gov-services"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 border border-zinc-200 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 font-bold transition-all"
          >
            <span>🏛️ ১৬টি সরকারি সেবা হাব</span>
            <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* IF SEARCHING: SHOW LIVE SEARCH RESULTS ACROSS BANGLADESH                  */}
      {/* ========================================================================= */}
      {isSearching ? (
        <div className="mx-auto max-w-7xl space-y-4 animate-in fade-in duration-200">
          <div className="flex items-center justify-between text-xs font-bold text-zinc-600 dark:text-zinc-400 bg-amber-50 dark:bg-amber-950/30 p-3.5 rounded-2xl border border-amber-200 dark:border-amber-900">
            <span className="flex items-center gap-1.5">
              <Search className="h-4 w-4 text-amber-600" />
              <span>&ldquo;{searchQuery}&rdquo; অনুসন্ধানের ফলাফল: মোট {searchResults.length}টি পোস্ট কোড পাওয়া গেছে</span>
            </span>
            <button
              onClick={() => setSearchQuery("")}
              className="text-amber-700 dark:text-amber-400 hover:underline font-black cursor-pointer"
            >
              জেলা ভিত্তিক তালিকায় ফিরুন ✕
            </button>
          </div>

          {searchResults.length === 0 ? (
            <div className="p-12 text-center rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-3">
              <span className="text-4xl block">🔍</span>
              <h3 className="text-lg font-black text-zinc-900 dark:text-white">কোনো পোস্ট কোড পাওয়া যায়নি</h3>
              <p className="text-xs text-zinc-500 max-w-md mx-auto">
                বানানটি সঠিকভাবে লিখুন অথবা নিচে জেলা তালিকায় ক্লিক করে সংশ্লিষ্ট উপজেলার পোস্ট কোড খুঁজুন।
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5">
              {searchResults.map((item) => {
                const isJustCopied = copiedCode === item.postCode;
                return (
                  <div
                    key={item.id}
                    onClick={() => handleCopy(item.postCode)}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between space-y-3 group select-none ${
                      isJustCopied
                        ? "border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/40 ring-2 ring-emerald-500/20"
                        : "border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:border-amber-400 hover:shadow-md"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-1 mb-1.5">
                        <span className="text-[10px] font-black uppercase text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/70 px-2 py-0.5 rounded-md border border-amber-200/60 dark:border-amber-900">
                          {item.divisionBn} • {item.districtBn}
                        </span>
                        {item.isHeadOffice && (
                          <span className="text-[9px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 px-1.5 py-0.5 rounded">
                            প্রধান ডাকঘর
                          </span>
                        )}
                      </div>
                      <span className="text-[11px] font-bold text-zinc-500 block">
                        উপজেলা/থানা: {item.upazilaOrThanaBn}
                      </span>
                      <h3 className="font-black text-sm text-zinc-900 dark:text-white group-hover:text-amber-600 transition-colors mt-0.5">
                        {item.postOfficeBn}
                      </h3>
                    </div>

                    <div className="pt-2.5 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
                      <span className="text-xl font-black font-mono tracking-wider text-zinc-900 dark:text-white">
                        {item.postCode}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-xl transition-all ${
                          isJustCopied
                            ? "bg-emerald-600 text-white shadow-xs"
                            : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 group-hover:bg-amber-600 group-hover:text-white"
                        }`}
                      >
                        {isJustCopied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                        <span>{isJustCopied ? "কপি হয়েছে!" : "কপি"}</span>
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      ) : (
        /* ========================================================================= */
        /* DEFAULT VIEW: INTERACTIVE 64-DISTRICT SELECTOR & UPAZILA DRILLDOWN       */
        /* ========================================================================= */
        <div className="mx-auto max-w-7xl space-y-6">
          {/* Division Selector Pills */}
          <div className="bg-white dark:bg-zinc-900 p-4 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-zinc-800 dark:text-zinc-200 flex items-center gap-1.5">
                <Compass className="h-4 w-4 text-amber-600" />
                <span>বিভাগ নির্বাচন করুন:</span>
              </span>
              <span className="text-[11px] font-bold text-zinc-500">
                মোট ৬৪টি জেলা ভেরিফাইড
              </span>
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar text-xs font-bold">
              <button
                onClick={() => {
                  setSelectedDivision("all");
                  setSelectedUpazilaFilter("all");
                }}
                className={`px-3.5 py-1.5 rounded-xl transition-all cursor-pointer whitespace-nowrap ${
                  selectedDivision === "all"
                    ? "bg-amber-600 text-white shadow-xs"
                    : "bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700"
                }`}
              >
                সকল বিভাগ (৬৪ জেলা)
              </button>
              {BANGLADESH_DIVISIONS.map((div) => {
                const count = ALL_64_DISTRICTS.filter((d) => d.divisionBn === div).length;
                return (
                  <button
                    key={div}
                    onClick={() => {
                      setSelectedDivision(div);
                      setSelectedUpazilaFilter("all");
                      // Automatically select first district of this division
                      const firstInDiv = ALL_64_DISTRICTS.find((d) => d.divisionBn === div);
                      if (firstInDiv) setSelectedDistrict(firstInDiv.districtBn);
                    }}
                    className={`px-3.5 py-1.5 rounded-xl transition-all cursor-pointer whitespace-nowrap ${
                      selectedDivision === div
                        ? "bg-amber-600 text-white shadow-xs"
                        : "bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700"
                    }`}
                  >
                    {div} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          {/* 64 Districts International Area Code Directory (Cards / Table) */}
          <div className="bg-white dark:bg-zinc-900 p-5 sm:p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-xs space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-zinc-100 dark:border-zinc-800 pb-4">
              <div>
                <span className="text-sm font-black text-zinc-900 dark:text-white flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-emerald-600" />
                  <span>জেলা ও প্রধান পোস্ট কোড ডিরেক্টরি</span>
                </span>
                <p className="text-xs text-zinc-500 mt-0.5">
                  বর্তমান নির্বাচিত: <strong className="text-amber-600 font-black">{selectedDistrict}</strong> • যেকোনো জেলায় ক্লিক করলে ম্যাপ, রুট ও সব উপজেলা আপডেট হবে।
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="relative">
                  <Search className="h-3.5 w-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={districtFilterText}
                    onChange={(e) => setDistrictFilterText(e.target.value)}
                    placeholder="জেলা বা কোড খুঁজুন..."
                    className="pl-8 pr-3 py-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-xs font-medium text-zinc-800 dark:text-zinc-200 focus:outline-none focus:ring-2 focus:ring-amber-500 w-44"
                  />
                </div>

                <div className="inline-flex rounded-xl bg-zinc-100 dark:bg-zinc-800 p-0.5 border border-zinc-200 dark:border-zinc-700 text-[11px] font-bold">
                  <button
                    type="button"
                    onClick={() => setAreaViewMode("cards")}
                    className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                      areaViewMode === "cards"
                        ? "bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white shadow-2xs"
                        : "text-zinc-500 hover:text-zinc-800"
                    }`}
                  >
                    কার্ড ভিউ
                  </button>
                  <button
                    type="button"
                    onClick={() => setAreaViewMode("table")}
                    className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                      areaViewMode === "table"
                        ? "bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white shadow-2xs"
                        : "text-zinc-500 hover:text-zinc-800"
                    }`}
                  >
                    টেবিল ভিউ
                  </button>
                </div>
              </div>
            </div>

            {(() => {
              const q = districtFilterText.trim().toLowerCase();
              const matched = filteredDistricts.filter(
                (d) =>
                  !q ||
                  d.districtBn.toLowerCase().includes(q) ||
                  d.divisionBn.toLowerCase().includes(q) ||
                  d.headPostCode.includes(q) ||
                  d.headPostOfficeBn.toLowerCase().includes(q)
              );
              const visibleList =
                selectedDivision === "all" && !q && !showAllDistricts
                  ? matched.slice(0, 12)
                  : matched;

              return (
                <>
                  {areaViewMode === "cards" ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                      {visibleList.map((dist) => {
                        const isSelected = selectedDistrict === dist.districtBn;
                        const isCopied = copiedCode === dist.headPostCode;
                        return (
                          <div
                            key={dist.districtBn}
                            onClick={() => {
                              setSelectedDistrict(dist.districtBn);
                              setToPlace("");
                              setSelectedUpazilaFilter("all");
                            }}
                            className={`rounded-2xl border p-3.5 transition-all cursor-pointer flex flex-col justify-between gap-2.5 ${
                              isSelected
                                ? "border-zinc-900 bg-zinc-900 text-white dark:border-white dark:bg-white dark:text-zinc-900 shadow-md"
                                : "border-zinc-200 dark:border-zinc-800 bg-zinc-50/60 dark:bg-zinc-950/40 hover:border-amber-400 hover:bg-white dark:hover:bg-zinc-900"
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span
                                className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                                  isSelected
                                    ? "bg-white/15 text-zinc-200 dark:bg-zinc-900/10 dark:text-zinc-700"
                                    : "bg-zinc-200/70 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300"
                                }`}
                              >
                                {dist.divisionBn}
                              </span>

                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleCopy(dist.headPostCode);
                                }}
                                className={`inline-flex items-center gap-1 font-mono text-xs font-black px-2.5 py-0.5 rounded-lg transition-colors cursor-pointer ${
                                  isCopied
                                    ? "bg-emerald-600 text-white"
                                    : isSelected
                                    ? "bg-amber-500 text-white"
                                    : "bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-white hover:border-amber-500"
                                }`}
                              >
                                <span>{dist.headPostCode}</span>
                                {isCopied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3 opacity-70" />}
                              </button>
                            </div>

                            <div>
                              <div className="text-sm font-black leading-snug">
                                {dist.districtBn}
                              </div>
                              <div
                                className={`text-[11px] truncate mt-0.5 ${
                                  isSelected
                                    ? "text-zinc-300 dark:text-zinc-600"
                                    : "text-zinc-500 dark:text-zinc-400"
                                }`}
                              >
                                {dist.headPostOfficeBn}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="overflow-x-auto rounded-2xl border border-zinc-200 dark:border-zinc-800">
                      <table className="w-full text-left text-xs">
                        <thead className="bg-zinc-50 dark:bg-zinc-800/70 text-[11px] font-black text-zinc-600 dark:text-zinc-300 border-b border-zinc-200 dark:border-zinc-800">
                          <tr>
                            <th className="px-4 py-3">জেলা</th>
                            <th className="px-4 py-3">বিভাগ</th>
                            <th className="px-4 py-3">প্রধান ডাকঘর</th>
                            <th className="px-4 py-3">পোস্ট কোড</th>
                            <th className="px-4 py-3 text-right">কপি</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                          {visibleList.map((dist) => {
                            const isSelected = selectedDistrict === dist.districtBn;
                            const isCopied = copiedCode === dist.headPostCode;
                            return (
                              <tr
                                key={dist.districtBn}
                                onClick={() => {
                                  setSelectedDistrict(dist.districtBn);
                                  setToPlace("");
                                  setSelectedUpazilaFilter("all");
                                }}
                                className={`cursor-pointer transition-colors ${
                                  isSelected
                                    ? "bg-amber-50/80 dark:bg-amber-950/30"
                                    : "hover:bg-zinc-50 dark:hover:bg-zinc-800/40"
                                }`}
                              >
                                <td className="px-4 py-2.5 font-black text-zinc-900 dark:text-white">
                                  {dist.districtBn}
                                </td>
                                <td className="px-4 py-2.5 text-zinc-500">{dist.divisionBn}</td>
                                <td className="px-4 py-2.5 text-zinc-600 dark:text-zinc-300">
                                  {dist.headPostOfficeBn}
                                </td>
                                <td className="px-4 py-2.5 font-mono font-black text-amber-700 dark:text-amber-400">
                                  {dist.headPostCode}
                                </td>
                                <td className="px-4 py-2.5 text-right">
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleCopy(dist.headPostCode);
                                    }}
                                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-zinc-100 dark:bg-zinc-800 hover:bg-amber-600 hover:text-white text-[11px] font-bold transition-colors cursor-pointer"
                                  >
                                    {isCopied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                                    <span>{isCopied ? "কপি হয়েছে" : "কপি"}</span>
                                  </button>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {selectedDivision === "all" && !q && matched.length > 12 && (
                    <div className="pt-2 flex justify-center">
                      <button
                        type="button"
                        onClick={() => setShowAllDistricts((v) => !v)}
                        className="px-4 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-700 text-xs font-black text-zinc-700 dark:text-zinc-200 cursor-pointer"
                      >
                        {showAllDistricts
                          ? "সংক্ষিপ্ত তালিকা দেখুন (১২টি)"
                          : `সব ৬৪টি জেলা দেখুন (${matched.length})`}
                      </button>
                    </div>
                  )}
                </>
              );
            })()}
          </div>

          {/* ========================================================================= */}
          {/* GOOGLE MAPS SPLIT-SCREEN: ROUTE PLANNER + INTERACTIVE 64-DISTRICT MAP     */}
          {/* ========================================================================= */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* Left Google Maps Directions & Transit Panel */}
            <div className="lg:col-span-5 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 sm:p-6 shadow-xs flex flex-col justify-between gap-5">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 px-3 py-1 text-[11px] font-black text-blue-700 dark:text-blue-300">
                    <Compass className="h-3.5 w-3.5" />
                    <span>গুগল ম্যাপস স্টাইল রুট ও ডিরেকশন</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      const prevFrom = fromDistrict;
                      setFromDistrict(selectedDistrict);
                      setSelectedDistrict(prevFrom);
                      setSelectedUpazilaFilter("all");
                    }}
                    className="text-[11px] font-bold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
                  >
                    ⇄ অদলবদল করুন
                  </button>
                </div>

                <h2 className="text-lg font-black text-zinc-900 dark:text-white">
                  কোন জায়গা থেকে কোথায় কীভাবে যাবেন?
                </h2>

                {/* From -> To Selectors (District + Upazila/Popular Place) */}
                <div className="space-y-2.5">
                  <div className="rounded-2xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/60 px-3.5 py-2.5 space-y-1.5">
                    <label className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400 block">
                      🟢 যাত্রা শুরু (জেলা ও উপজেলা)
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <select
                        value={fromDistrict}
                        onChange={(e) => {
                          setFromDistrict(e.target.value);
                          setFromPlace("");
                        }}
                        className="w-full bg-white dark:bg-zinc-900 rounded-xl px-2.5 py-1.5 text-xs font-black text-zinc-900 dark:text-white border border-zinc-200 dark:border-zinc-700"
                      >
                        {ALL_64_DISTRICTS.map((d) => (
                          <option key={d.districtBn} value={d.districtBn}>
                            {d.districtBn} — {d.headPostCode} ({d.divisionBn})
                          </option>
                        ))}
                      </select>
                      <select
                        value={fromPlace}
                        onChange={(e) => setFromPlace(e.target.value)}
                        className="w-full bg-white dark:bg-zinc-900 rounded-xl px-2.5 py-1.5 text-xs font-bold text-zinc-700 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-700"
                      >
                        <option value="">সদর / যেকোনো থানা — {fromDistrictInfo.headPostCode}</option>
                        {fromUpazilaOptions.map((u) => {
                          const code = getUpazilaPostCode(fromDistrict, u);
                          return (
                            <option key={u} value={u}>
                              {u}{code ? ` — ${code}` : ""}
                            </option>
                          );
                        })}
                      </select>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/60 px-3.5 py-2.5 space-y-1.5">
                    <label className="text-[10px] font-bold text-rose-700 dark:text-rose-400 block">
                      📍 গন্তব্য (জেলা, উপজেলা বা প্রসিদ্ধ স্থান)
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <select
                        value={selectedDistrict}
                        onChange={(e) => {
                          setSelectedDistrict(e.target.value);
                          setToPlace("");
                          setSelectedUpazilaFilter("all");
                        }}
                        className="w-full bg-white dark:bg-zinc-900 rounded-xl px-2.5 py-1.5 text-xs font-black text-zinc-900 dark:text-white border border-zinc-200 dark:border-zinc-700"
                      >
                        {ALL_64_DISTRICTS.map((d) => (
                          <option key={d.districtBn} value={d.districtBn}>
                            {d.districtBn} — {d.headPostCode} ({d.divisionBn})
                          </option>
                        ))}
                      </select>
                      <select
                        value={toPlace}
                        onChange={(e) => setToPlace(e.target.value)}
                        className="w-full bg-white dark:bg-zinc-900 rounded-xl px-2.5 py-1.5 text-xs font-bold text-zinc-700 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-700"
                      >
                        <option value="">সদর / মূল শহর — {currentDistrictInfo.headPostCode}</option>
                        {toPlaceOptions.map((p) => {
                          const code = getUpazilaPostCode(selectedDistrict, p);
                          return (
                            <option key={p} value={p}>
                              {p}{code ? ` — ${code}` : ""}
                            </option>
                          );
                        })}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Live Route Summary + Step-by-Step + Bus/Launch/Plane Names */}
                <div className="rounded-2xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200/80 dark:border-blue-900/60 p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-bold text-blue-700 dark:text-blue-300 block">
                        আনুমানিক সড়ক দূরত্ব
                      </span>
                      <span className="text-xl font-black font-mono text-zinc-900 dark:text-white">
                        {routeInfo.roadKm > 0 ? `${routeInfo.roadKm} কি.মি.` : "একই জেলা"}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] font-bold text-blue-700 dark:text-blue-300 block">
                        আনুমানিক সময়
                      </span>
                      <span className="text-sm font-black text-zinc-900 dark:text-white">
                        {routeInfo.durationBn}
                      </span>
                    </div>
                  </div>

                  {/* Step-by-step route */}
                  <div className="pt-2 border-t border-blue-200/60 dark:border-blue-800/60 text-[11px] text-zinc-700 dark:text-zinc-300 space-y-1 leading-relaxed">
                    <div>
                      <strong className="text-blue-900 dark:text-blue-200">ধাপ ১: </strong>
                      {fromPlace ? `${fromPlace} (${fromDistrict})` : fromDistrict} থেকে প্রধান বাস টার্মিনাল / রেলস্টেশন / লঞ্চ ঘাটে যান।
                    </div>
                    <div>
                      <strong className="text-blue-900 dark:text-blue-200">ধাপ ২: </strong>
                      {routeInfo.to.transitNoteBn}
                    </div>
                    {toPlace && (
                      <div>
                        <strong className="text-blue-900 dark:text-blue-200">ধাপ ৩: </strong>
                        {selectedDistrict} সদর থেকে লোকাল বাস, সিএনজি বা অটোরিকশায় সরাসরি <strong>{toPlace}</strong>-এ পৌঁছান।
                      </div>
                    )}
                  </div>

                  {/* Bus, Launch, Plane Suggestions */}
                  <div className="pt-2 border-t border-blue-200/60 dark:border-blue-800/60 space-y-2 text-[11px]">
                    <div>
                      <span className="font-black text-zinc-800 dark:text-zinc-200 block mb-1">🚌 এই রুটের জনপ্রিয় বাস:</span>
                      <div className="flex flex-wrap gap-1">
                        {routeInfo.transport.buses.map((b) => (
                          <span key={b} className="px-2 py-0.5 rounded-md bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 font-bold text-zinc-700 dark:text-zinc-200">
                            {b}
                          </span>
                        ))}
                      </div>
                    </div>

                    {routeInfo.transport.launches.length > 0 && (
                      <div>
                        <span className="font-black text-cyan-800 dark:text-cyan-300 block mb-1">🚢 নৌপথ / লঞ্চ:</span>
                        <div className="flex flex-wrap gap-1">
                          {routeInfo.transport.launches.map((l) => (
                            <span key={l} className="px-2 py-0.5 rounded-md bg-cyan-50 dark:bg-cyan-950/60 border border-cyan-200 dark:border-cyan-800 font-bold text-cyan-900 dark:text-cyan-200">
                              {l}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {routeInfo.transport.planes.length > 0 && (
                      <div>
                        <span className="font-black text-indigo-800 dark:text-indigo-300 block mb-1">✈️ বিমান / এয়ারলাইন্স:</span>
                        <div className="flex flex-wrap gap-1">
                          {routeInfo.transport.planes.map((p) => (
                            <span key={p} className="px-2 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 font-bold text-indigo-900 dark:text-indigo-200">
                              {p}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-2.5 pt-1">
                <a
                  href={routeInfo.googleMapsDirUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="col-span-2 inline-flex items-center justify-center gap-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 text-xs font-black transition-colors shadow-xs"
                >
                  <span>গুগল ম্যাপে লাইভ ডিরেকশন দেখুন</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <Link
                  href="/buses"
                  className="inline-flex items-center justify-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-700 px-3 py-2 text-xs font-bold text-zinc-800 dark:text-zinc-200"
                >
                  <span>🚌 বাসের সময় ও ভাড়া</span>
                </Link>
                <Link
                  href="/trains"
                  className="inline-flex items-center justify-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-700 px-3 py-2 text-xs font-bold text-zinc-800 dark:text-zinc-200"
                >
                  <span>🚆 ট্রেনের সময়সূচি</span>
                </Link>
              </div>
            </div>

            {/* Right Interactive Google-Maps-style Canvas */}
            <div className="lg:col-span-7">
              <GeoPostCodeMap
                districts={ALL_64_DISTRICTS}
                fromDistrict={fromDistrict}
                toDistrict={selectedDistrict}
                onSelectDistrict={(d) => {
                  setSelectedDistrict(d);
                  setSelectedUpazilaFilter("all");
                }}
              />
            </div>
          </div>

          {/* ========================================================================= */}
          {/* ACTIVE DISTRICT DETAIL SPOTLIGHT & ALL UPAZILAS VIEW                      */}
          {/* ========================================================================= */}
          <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-7 shadow-xs space-y-6">
            {/* Spotlight District Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-100 dark:border-zinc-800 pb-5">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-3 py-1 rounded-full bg-amber-50 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-900 text-xs font-black">
                    {currentDistrictInfo.divisionBn} বিভাগ
                  </span>
                  <span className="px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-900 text-xs font-black">
                    ✓ ৬৪ জেলা ডিরেক্টরি
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-white flex items-center gap-2">
                  <MapPin className="h-6 w-6 text-amber-600 shrink-0" />
                  <span>{selectedDistrict} জেলা — সকল উপজেলা, থানা ও পোস্ট কোড</span>
                </h2>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  প্রধান ডাকঘর: <strong>{currentDistrictInfo.headPostOfficeBn}</strong> • পোস্ট কোড: <strong className="font-mono text-amber-600 font-black">{currentDistrictInfo.headPostCode}</strong>
                </p>
              </div>

              {/* Head Office 1-Click Copy Box */}
              <div
                onClick={() => handleCopy(currentDistrictInfo.headPostCode)}
                className="p-3.5 rounded-2xl bg-amber-50/80 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/80 flex items-center justify-between gap-4 cursor-pointer hover:shadow-xs transition-all shrink-0"
              >
                <div>
                  <span className="text-[10px] font-bold text-amber-800 dark:text-amber-300 block">
                    {selectedDistrict} জেলা প্রধান কোড
                  </span>
                  <span className="text-2xl font-black font-mono text-amber-950 dark:text-amber-200">
                    {currentDistrictInfo.headPostCode}
                  </span>
                </div>
                <span className="px-3 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs flex items-center gap-1 shadow-2xs">
                  {copiedCode === currentDistrictInfo.headPostCode ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copiedCode === currentDistrictInfo.headPostCode ? "কপি হয়েছে!" : "কপি"}</span>
                </span>
              </div>
            </div>

            {/* MERGED SECTION: WHY POPULAR THANAS & LIVE OPEN DATA UPAZILAS */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
              {/* Popular Thanas / Upazilas & Why Famous */}
              <div className="lg:col-span-3 rounded-2xl border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-950/50 p-4 sm:p-5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xs sm:text-sm font-black text-zinc-900 dark:text-white flex items-center gap-1.5">
                    <Sparkles className="h-4 w-4 text-amber-500 shrink-0" />
                    <span>{selectedDistrict} জেলার প্রসিদ্ধ থানা ও পরিচিতির কারণ</span>
                  </h3>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                    বিশেষ পরিচিতি
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {thanaHighlights.map((item) => (
                    <div
                      key={item.thanaBn}
                      className="rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 p-3 space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-black text-zinc-900 dark:text-white">
                          {item.thanaBn}
                        </span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 shrink-0">
                          {item.tagBn}
                        </span>
                      </div>
                      <p className="text-[11px] text-zinc-600 dark:text-zinc-400 leading-relaxed">
                        {item.reasonBn}
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setToPlace(item.thanaBn);
                          window.scrollTo({ top: 380, behavior: "smooth" });
                        }}
                        className="text-[11px] font-black text-blue-600 dark:text-blue-400 hover:underline cursor-pointer pt-0.5"
                      >
                        📍 {item.thanaBn}-এ যাওয়ার রুট দেখুন →
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Live Open Data Upazilas (bdapis.com) */}
              <div className="lg:col-span-2 rounded-2xl border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-950/50 p-4 sm:p-5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xs sm:text-sm font-black text-zinc-900 dark:text-white flex items-center gap-1.5">
                    <Compass className="h-4 w-4 text-emerald-600 shrink-0" />
                    <span>লাইভ ওপেন ডেটা উপজেলা তালিকা</span>
                  </h3>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                    bdapis.com
                  </span>
                </div>
                {activeLiveGeo ? (
                  <div className="flex flex-wrap gap-1.5">
                    {activeLiveGeo.upazillas.map((u) => (
                      <span
                        key={u}
                        className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300"
                      >
                        {u}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-zinc-500">
                    {currentDistrictInfo.divisionBn} বিভাগের লাইভ উপজেলা ডেটা লোড হচ্ছে...
                  </p>
                )}
              </div>
            </div>

            {/* Upazila Filter Chips inside selected District */}
            {districtUpazilas.length > 1 && (
              <div className="space-y-2">
                <span className="text-xs font-black text-zinc-700 dark:text-zinc-300 flex items-center gap-1.5">
                  <Filter className="h-3.5 w-3.5 text-zinc-400" />
                  <span>উপজেলা / থানা অনুসারে দেখুন:</span>
                </span>
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar text-xs font-bold">
                  <button
                    onClick={() => setSelectedUpazilaFilter("all")}
                    className={`px-3 py-1 rounded-xl transition-all cursor-pointer whitespace-nowrap ${
                      selectedUpazilaFilter === "all"
                        ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900"
                        : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200"
                    }`}
                  >
                    সকল উপজেলা ও থানা ({displayDistrictCodes.length})
                  </button>
                  {districtUpazilas.map((upa) => {
                    const count = districtPostCodes.filter((item) => item.upazilaOrThanaBn === upa).length;
                    return (
                      <button
                        key={upa}
                        onClick={() => setSelectedUpazilaFilter(upa)}
                        className={`px-3 py-1 rounded-xl transition-all cursor-pointer whitespace-nowrap ${
                          selectedUpazilaFilter === upa
                            ? "bg-amber-600 text-white shadow-xs"
                            : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200"
                        }`}
                      >
                        {upa} ({count})
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Grid of All Upazilas, Thanas & Sub-offices in Selected District */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {displayDistrictCodes.map((item) => {
                const isJustCopied = copiedCode === item.postCode;
                return (
                  <div
                    key={item.id}
                    onClick={() => handleCopy(item.postCode)}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between space-y-3 group select-none ${
                      isJustCopied
                        ? "border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/40 ring-2 ring-emerald-500/20"
                        : "border-zinc-200/90 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-850/60 hover:bg-white dark:hover:bg-zinc-800 hover:border-amber-400 hover:shadow-md hover:-translate-y-0.5"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-1 mb-1.5">
                        <span className="text-[10px] font-black uppercase text-amber-800 dark:text-amber-300 bg-amber-100/70 dark:bg-amber-950/80 px-2 py-0.5 rounded-md">
                          উপজেলা: {item.upazilaOrThanaBn}
                        </span>
                        {item.isHeadOffice ? (
                          <span className="text-[9px] font-black bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 px-1.5 py-0.5 rounded">
                            প্রধান ডাকঘর
                          </span>
                        ) : (
                          <span className="text-[9px] font-medium text-zinc-400">
                            উপ-ডাকঘর
                          </span>
                        )}
                      </div>
                      <h4 className="font-black text-sm text-zinc-900 dark:text-white group-hover:text-amber-600 transition-colors leading-snug">
                        {item.postOfficeBn}
                      </h4>
                    </div>

                    <div className="pt-2.5 border-t border-zinc-200/60 dark:border-zinc-700/60 flex items-center justify-between">
                      <div className="flex items-baseline gap-1">
                        <span className="text-xl font-black font-mono tracking-wider text-zinc-900 dark:text-white">
                          {item.postCode}
                        </span>
                      </div>

                      <span
                        className={`inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-xl transition-all ${
                          isJustCopied
                            ? "bg-emerald-600 text-white shadow-xs"
                            : "bg-white dark:bg-zinc-700 text-zinc-600 dark:text-zinc-300 group-hover:bg-amber-600 group-hover:text-white shadow-2xs"
                        }`}
                      >
                        {isJustCopied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                        <span>{isJustCopied ? "কপি হয়েছে!" : "কপি"}</span>
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* POSTAGE RATES & OFFICIAL PARCEL CHARGES GUIDE                             */}
      {/* ========================================================================= */}
      <div className="mx-auto max-w-7xl rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-7 shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-zinc-100 dark:border-zinc-800 pb-4">
          <div className="space-y-1">
            <h3 className="text-base sm:text-lg font-black text-zinc-900 dark:text-white flex items-center gap-2">
              <Calculator className="h-5 w-5 text-amber-600" />
              <span>বাংলাদেশ ডাক বিভাগ অফিসিয়াল ডাক মাশুল ও পার্সেল চার্জ চার্ট</span>
            </h3>
            <p className="text-xs text-zinc-500">
              সাধারণ চিঠি, রেজিস্ট্রি ডাক ও জিইপি এক্সপ্রেস পার্সেল পাঠানোর সরকারি নির্ধারিত অফিসিয়াল খরচ:
            </p>
          </div>

          <a
            href="http://www.bdpost.gov.bd"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-bold text-amber-700 dark:text-amber-400 hover:underline shrink-0"
          >
            <span>অফিসিয়াল গ্যাজেট রেট</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-1">
          {POSTAGE_RATES_GUIDE.map((rate, i) => (
            <div
              key={i}
              className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-850 border border-zinc-200/80 dark:border-zinc-700/80 space-y-2.5 flex flex-col justify-between"
            >
              <div className="space-y-1">
                <span className="text-[10px] font-black uppercase text-amber-600 tracking-wider">
                  {rate.weightBn}
                </span>
                <h4 className="font-black text-sm text-zinc-900 dark:text-white">{rate.typeBn}</h4>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed font-normal">{rate.descBn}</p>
              </div>

              <div className="pt-2 border-t border-zinc-200 dark:border-zinc-700 flex items-center justify-between text-xs">
                <span className="font-mono font-black text-emerald-600 dark:text-emerald-400 text-sm">
                  {rate.govtFeeBn}
                </span>
                <span className="text-zinc-500 text-[11px] font-medium">{rate.deliveryTimeBn}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Postal Guidelines & Instructions Strip */}
      <div className="mx-auto max-w-7xl rounded-3xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-900/60 p-5 sm:p-6 text-xs text-zinc-700 dark:text-zinc-300 space-y-3">
        <h4 className="font-black text-sm text-amber-950 dark:text-amber-200 flex items-center gap-2">
          <Info className="h-4 w-4 text-amber-600" />
          <span>চিঠি বা পার্সেল পাঠানোর সময় সঠিক ঠিকানা লেখার নিয়ম:</span>
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs leading-relaxed">
          <div className="space-y-1">
            <strong className="text-zinc-900 dark:text-white block">১. পোস্ট কোডের গুরুত্ব</strong>
            <p className="text-zinc-600 dark:text-zinc-400">
              খামের ঠিকানার সর্বশেষে ৪ সংখ্যার পোস্ট কোড স্পষ্ট করে লিখুন (যেমন: ঢাকা-১২০৫)। ভুল পোস্ট কোড লিখলে চিঠি পৌঁছাতে বিলম্ব হতে পারে।
            </p>
          </div>
          <div className="space-y-1">
            <strong className="text-zinc-900 dark:text-white block">২. প্রাপক ও প্রেরকের অবস্থান</strong>
            <p className="text-zinc-600 dark:text-zinc-400">
              খামের ডান পাশে প্রাপকের নাম ও বিস্তারিত ঠিকানা এবং বাম পাশে প্রেরকের নাম ও ঠিকানা লিখতে হয়। রেজিস্ট্রি ডাকে মোবাইল নম্বর দিন।
            </p>
          </div>
          <div className="space-y-1">
            <strong className="text-zinc-900 dark:text-white block">৩. পোস্টাল স্ট্যাম্প যুক্ত করা</strong>
            <p className="text-zinc-600 dark:text-zinc-400">
              খামের ওপরের ডান কোনায় নির্ধারিত মূল্যের ডাকটিকিট লাগান। ওজন ২০ গ্রামের বেশি হলে অতিরিক্ত প্রতি ২০ গ্রামের জন্য ৳২ টিকিট দিতে হয়।
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
