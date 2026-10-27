// app/search/page.tsx - Modern Typo-Tolerant Multi-Script Search with Status Pins Map, 24/7 Filter, & Missing Query Logger
"use client";

import React, { useState, useEffect, useMemo, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import { useUserLocation } from "@/components/LocationContext";
import { BusinessCard } from "@/components/BusinessCard";
import { BusinessCardSkeleton } from "@/components/BusinessCardSkeleton";
import { SearchMultiPinMap } from "@/components/SearchMultiPinMap";
import {
  Search,
  SlidersHorizontal,
  Navigation,
  Clock,
  ShieldCheck,
  X,
  Map,
  List,
  History,
  Trash2,
  PlusCircle,
  Hospital,
  Pill,
  ShoppingBag,
  Store,
  ShieldAlert,
  ArrowRight,
} from "lucide-react";
import { parseMultiScriptQuery, matchesMultiScript } from "@/lib/searchHelper";
import { calculateDistanceKm } from "@/lib/geo";

const DIVISIONS = [
  { id: "", nameBn: "সকল বিভাগ", nameEn: "All Divisions" },
  { id: "div-dhaka", nameBn: "ঢাকা", nameEn: "Dhaka" },
  { id: "div-chattogram", nameBn: "চট্টগ্রাম", nameEn: "Chattogram" },
  { id: "div-sylhet", nameBn: "সিলেট", nameEn: "Sylhet" },
  { id: "div-rajshahi", nameBn: "রাজশাহী", nameEn: "Rajshahi" },
  { id: "div-khulna", nameBn: "খুলনা", nameEn: "Khulna" },
  { id: "div-barishal", nameBn: "বরিশাল", nameEn: "Barishal" },
  { id: "div-rangpur", nameBn: "রংপুর", nameEn: "Rangpur" },
  { id: "div-mymensingh", nameBn: "ময়মনসিংহ", nameEn: "Mymensingh" },
];

const QUICK_CATEGORIES = [
  { id: "cat-hospital", slug: "hospital", labelBn: "হাসপাতাল", icon: Hospital },
  { id: "cat-pharmacy", slug: "pharmacy", labelBn: "ফার্মেসি", icon: Pill },
  { id: "cat-mall", slug: "mall", labelBn: "মার্কেট ও মল", icon: ShoppingBag },
  { id: "cat-food", slug: "food", labelBn: "খাবার ও রেস্তোরাঁ", icon: Store },
];

interface BusinessListingItem {
  id: string;
  name: string;
  banglaName?: string;
  slug: string;
  categoryId?: string;
  divisionId?: string;
  districtId?: string;
  areaId?: string;
  address?: string;
  banglaAddress?: string;
  latitude?: number;
  longitude?: number;
  phone?: string;
  verified?: boolean;
  ownerVerified?: boolean;
  confidenceScore?: string;
  category?: { id: string; name: string; banglaName: string; slug: string };
  distanceKm?: number | null;
  liveStatus?: {
    isOpen?: boolean;
    status?: string;
    banglaTodayHoursDisplay?: string;
    banglaReason?: string;
    nextChange?: string;
  };
}

function SearchPageContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { lang, t } = useLanguage();
  const { userLocation, detectLocation, detecting } = useUserLocation();

  const [q, setQ] = useState(searchParams.get("q") || "");
  const [division, setDivision] = useState(searchParams.get("division") || "");
  const [category, setCategory] = useState(searchParams.get("category") || "");
  const [openStatus, setOpenStatus] = useState(searchParams.get("openStatus") || "");
  const [is24x7Only, setIs24x7Only] = useState(searchParams.get("twentyFourSeven") === "true");
  const [district, setDistrict] = useState(searchParams.get("district") || "");
  const [area, setArea] = useState(searchParams.get("area") || "");
  const [verifiedOnly, setVerifiedOnly] = useState(searchParams.get("verified") === "true");
  const [sort, setSort] = useState(searchParams.get("sort") || "relevance");

  const [viewMode, setViewMode] = useState<"list" | "map">("list");
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [businesses, setBusinesses] = useState<BusinessListingItem[]>([]);
  const [categories, setCategories] = useState<{ id: string; name: string; banglaName: string; slug: string }[]>([]);
  const [districts, setDistricts] = useState<{ id: string; name: string; banglaName: string; divisionId: string }[]>([]);
  const [areas, setAreas] = useState<{ id: string; name: string; banglaName: string; districtId: string }[]>([]);
  const [loading, setLoading] = useState(true);
  const [visibleCount, setVisibleCount] = useState<number>(24);
  const [showFiltersMobile, setShowFiltersMobile] = useState(false);

  // Load recent searches from localStorage
  useEffect(() => {
    queueMicrotask(() => {
      try {
        const raw = localStorage.getItem("khujedekho_recent_searches");
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) {
            setRecentSearches(parsed.slice(0, 6));
          }
        }
      } catch {
        // ignore
      }
    });
  }, []);

  const saveRecentSearch = (query: string) => {
    const clean = query.trim();
    if (!clean || clean.length < 2) return;
    try {
      const updated = [clean, ...recentSearches.filter((s) => s.toLowerCase() !== clean.toLowerCase())].slice(0, 6);
      setRecentSearches(updated);
      localStorage.setItem("khujedekho_recent_searches", JSON.stringify(updated));
    } catch {
      // ignore
    }
  };

  const clearRecentSearches = () => {
    setRecentSearches([]);
    try {
      localStorage.removeItem("khujedekho_recent_searches");
    } catch {
      // ignore
    }
  };

  // Load categories and locations on mount
  useEffect(() => {
    async function loadMetadata() {
      try {
        const [catRes, locRes] = await Promise.all([
          fetch("/api/categories"),
          fetch("/api/locations"),
        ]);
        if (catRes.ok) {
          const d = await catRes.json();
          setCategories(d.categories || []);
        }
        if (locRes.ok) {
          const d = await locRes.json();
          setDistricts(d.districts || []);
          setAreas(d.areas || []);
        }
      } catch (err) {
        console.error("Metadata load error", err);
      }
    }
    loadMetadata();
  }, []);

  // Fetch businesses whenever search criteria changes
  useEffect(() => {
    async function fetchResults() {
      setLoading(true);
      const params = new URLSearchParams();
      if (q) params.set("q", q);
      if (division) params.set("division", division);
      if (category) params.set("category", category);
      if (openStatus) params.set("openStatus", openStatus);
      if (district) params.set("district", district);
      if (area) params.set("area", area);
      if (verifiedOnly) params.set("verified", "true");
      if (sort) params.set("sort", sort);
      params.set("limit", "2000"); // Load places
      if (userLocation) {
        params.set("lat", userLocation.latitude.toString());
        params.set("lng", userLocation.longitude.toString());
      }

      try {
        const res = await fetch(`/api/businesses?${params.toString()}`);
        if (res.ok) {
          const data = await res.json();
          const rawBizList: BusinessListingItem[] = data.businesses || [];
          setBusinesses(rawBizList);
          setVisibleCount(24);

          // Anonymously log 0-result searches to help find missing places
          if (q.trim().length >= 2 && rawBizList.length === 0) {
            fetch("/api/search-log", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                query: q.trim(),
                category,
                resultsCount: 0,
              }),
            }).catch(() => {});
          }
        }
      } catch (err) {
        console.error("Search fetch error", err);
      } finally {
        setLoading(false);
      }
    }

    fetchResults();
  }, [q, division, category, openStatus, district, area, verifiedOnly, sort, userLocation]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (q.trim()) {
      saveRecentSearch(q.trim());
    }
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (division) params.set("division", division);
    if (category) params.set("category", category);
    if (openStatus) params.set("openStatus", openStatus);
    if (is24x7Only) params.set("twentyFourSeven", "true");
    if (district) params.set("district", district);
    if (area) params.set("area", area);
    if (verifiedOnly) params.set("verified", "true");
    if (sort) params.set("sort", sort);
    router.replace(`/search?${params.toString()}`);
  };

  const handleSelectRecent = (term: string) => {
    setQ(term);
    saveRecentSearch(term);
    const params = new URLSearchParams();
    params.set("q", term);
    router.replace(`/search?${params.toString()}`);
  };

  const clearFilters = () => {
    setQ("");
    setDivision("");
    setCategory("");
    setOpenStatus("");
    setIs24x7Only(false);
    setDistrict("");
    setArea("");
    setVerifiedOnly(false);
    setSort("relevance");
    setVisibleCount(24);
    router.replace("/search");
  };

  // Client-side multi-script matching and sorting filter
  const processedBusinesses = useMemo(() => {
    let list = businesses;

    // Filter by 24/7 chip
    if (is24x7Only) {
      list = list.filter(
        (b) =>
          b.liveStatus?.status === "OPEN_24_7" ||
          b.categoryId === "cat-hospital" ||
          b.categoryId === "cat-pharmacy" ||
          b.id.includes("night")
      );
    }

    // Secondary client-side typo-tolerant check if user typed a query
    if (q.trim()) {
      const searchIntent = parseMultiScriptQuery(q.trim());
      list = list.filter((b) => {
        const text = [
          b.name,
          b.banglaName || "",
          b.address || "",
          b.banglaAddress || "",
          b.category?.name || "",
          b.category?.banglaName || "",
        ].join(" ");
        return matchesMultiScript(text, searchIntent);
      });
    }

    // Client-side Sort
    if (sort === "closing_soon") {
      list = [...list].sort((a, b) => {
        const aClosing = a.liveStatus?.status === "CLOSING_SOON" ? 1 : 0;
        const bClosing = b.liveStatus?.status === "CLOSING_SOON" ? 1 : 0;
        return bClosing - aClosing;
      });
    } else if (sort === "verified") {
      list = [...list].sort((a, b) => {
        const aScore = a.ownerVerified ? 2 : a.verified ? 1 : 0;
        const bScore = b.ownerVerified ? 2 : b.verified ? 1 : 0;
        return bScore - aScore;
      });
    } else if (sort === "distance" && userLocation) {
      list = [...list].sort((a, b) => {
        const distA =
          typeof a.distanceKm === "number"
            ? a.distanceKm
            : a.latitude && a.longitude
            ? calculateDistanceKm(userLocation.latitude, userLocation.longitude, a.latitude, a.longitude)
            : 99999;
        const distB =
          typeof b.distanceKm === "number"
            ? b.distanceKm
            : b.latitude && b.longitude
            ? calculateDistanceKm(userLocation.latitude, userLocation.longitude, b.latitude, b.longitude)
            : 99999;
        return distA - distB;
      });
    }

    return list;
  }, [businesses, is24x7Only, q, sort, userLocation]);

  const activeFilterCount = [
    division,
    category,
    openStatus,
    is24x7Only,
    district,
    area,
    verifiedOnly,
  ].filter(Boolean).length;

  return (
    <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
      {/* 1. TOP SMART SEARCH BAR WITH AUTOCOMPLETE & VOICE/SUBMIT */}
      <div className="mb-5 rounded-3xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 sm:p-5 shadow-xs">
        <form onSubmit={handleSearchSubmit} className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-zinc-400" />
            <input
              type="text"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={
                lang === "bn"
                  ? "দোকান, হাসপাতাল, ফার্মেসি, মার্কেট বা এলাকার নাম লিখুন..."
                  : "Search shop, hospital, pharmacy, mall or location..."
              }
              className="w-full min-h-[44px] rounded-2xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-850 py-2.5 pl-10 pr-9 text-xs sm:text-sm font-semibold text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:border-emerald-500 focus:bg-white dark:focus:bg-zinc-900 focus:outline-hidden focus:ring-2 focus:ring-emerald-500/20 transition-all"
            />
            {q && (
              <button
                type="button"
                onClick={() => setQ("")}
                className="absolute right-3 top-3 p-1 rounded-full text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 cursor-pointer"
                title="মুছে ফেলুন"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <button
            type="submit"
            className="min-h-[44px] px-5 sm:px-6 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs sm:text-sm font-black shadow-xs active:scale-95 transition-all cursor-pointer"
          >
            {t.search}
          </button>

          {/* Mobile Filter Toggle */}
          <button
            type="button"
            onClick={() => setShowFiltersMobile(!showFiltersMobile)}
            className="md:hidden min-h-[44px] flex items-center gap-1.5 rounded-2xl border border-zinc-300 dark:border-zinc-700 px-3.5 text-xs font-bold text-zinc-700 dark:text-zinc-200"
          >
            <SlidersHorizontal className="h-4 w-4" />
            {activeFilterCount > 0 && (
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-600 text-[10px] text-white">
                {activeFilterCount}
              </span>
            )}
          </button>
        </form>

        {/* 2. RECENT SEARCHES CHIPS */}
        {recentSearches.length > 0 && (
          <div className="mt-3 flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-[11px]">
            <span className="flex items-center gap-1 text-zinc-400 shrink-0 font-medium mr-1">
              <History className="h-3 w-3" />
              <span>সাম্প্রতিক:</span>
            </span>
            {recentSearches.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => handleSelectRecent(term)}
                className="px-2.5 py-1 rounded-full bg-zinc-100 hover:bg-emerald-50 hover:text-emerald-800 dark:bg-zinc-800 dark:hover:bg-zinc-750 text-zinc-750 dark:text-zinc-300 font-semibold whitespace-nowrap transition-colors cursor-pointer"
              >
                {term}
              </button>
            ))}
            <button
              type="button"
              onClick={clearRecentSearches}
              className="p-1 rounded-full text-zinc-400 hover:text-rose-500 transition-colors cursor-pointer shrink-0 ml-1"
              title="সাম্প্রতিক ইতিহাস মুছে ফেলুন"
            >
              <Trash2 className="h-3 w-3" />
            </button>
          </div>
        )}

        {/* 3. MULTI-FILTER CHIPS ROW (Open Now, 24/7, Verified, Near Me) */}
        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-zinc-100 dark:border-zinc-800 pt-3">
          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            {/* Open Now Chip */}
            <button
              type="button"
              onClick={() => setOpenStatus(openStatus === "open" ? "" : "open")}
              className={`min-h-[36px] px-3.5 py-1.5 rounded-full font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                openStatus === "open"
                  ? "bg-emerald-700 text-white shadow-xs"
                  : "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-800 hover:bg-emerald-100"
              }`}
            >
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>{lang === "bn" ? "এখন খোলা (Open Now)" : "Open Now"}</span>
            </button>

            {/* 24/7 Chip */}
            <button
              type="button"
              onClick={() => setIs24x7Only(!is24x7Only)}
              className={`min-h-[36px] px-3 py-1.5 rounded-full font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                is24x7Only
                  ? "bg-purple-700 text-white shadow-xs"
                  : "bg-purple-50 dark:bg-purple-950/40 text-purple-900 dark:text-purple-200 border border-purple-200 dark:border-purple-800 hover:bg-purple-100"
              }`}
            >
              <Clock className="h-3.5 w-3.5" />
              <span>{lang === "bn" ? "২৪/৭ সার্বক্ষণিক" : "24/7 Open"}</span>
            </button>

            {/* Verified Only Chip */}
            <button
              type="button"
              onClick={() => setVerifiedOnly(!verifiedOnly)}
              className={`min-h-[36px] px-3 py-1.5 rounded-full font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                verifiedOnly
                  ? "bg-blue-700 text-white shadow-xs"
                  : "bg-blue-50 dark:bg-blue-950/40 text-blue-900 dark:text-blue-200 border border-blue-200 dark:border-blue-800 hover:bg-blue-100"
              }`}
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>{lang === "bn" ? "যাচাইকৃত প্রতিষ্ঠান" : "Verified Only"}</span>
            </button>

            {/* Distance GPS Chip */}
            <button
              type="button"
              onClick={() => {
                if (!userLocation) detectLocation();
                setSort(sort === "distance" ? "relevance" : "distance");
              }}
              className={`min-h-[36px] px-3 py-1.5 rounded-full font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                sort === "distance"
                  ? "bg-sky-700 text-white shadow-xs"
                  : "bg-sky-50 dark:bg-sky-950/40 text-sky-900 dark:text-sky-200 border border-sky-200 dark:border-sky-800 hover:bg-sky-100"
              }`}
            >
              <Navigation className="h-3.5 w-3.5" />
              <span>{detecting ? "খোঁজা হচ্ছে..." : lang === "bn" ? "আমার কাছে (GPS)" : "Near Me"}</span>
            </button>
          </div>

          {/* List vs Map View Mode Switcher */}
          <div className="flex items-center gap-1 bg-zinc-100 dark:bg-zinc-800 p-1 rounded-2xl border border-zinc-200 dark:border-zinc-700">
            <button
              type="button"
              onClick={() => setViewMode("list")}
              className={`min-h-[34px] px-3 py-1 rounded-xl text-xs font-bold transition-all flex items-center gap-1 cursor-pointer ${
                viewMode === "list"
                  ? "bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white shadow-xs"
                  : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900"
              }`}
            >
              <List className="h-3.5 w-3.5" />
              <span>তালিকা</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("map")}
              className={`min-h-[34px] px-3 py-1 rounded-xl text-xs font-bold transition-all flex items-center gap-1 cursor-pointer ${
                viewMode === "map"
                  ? "bg-emerald-700 text-white shadow-xs"
                  : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900"
              }`}
            >
              <Map className="h-3.5 w-3.5" />
              <span>ম্যাপ ভিউ</span>
            </button>
          </div>
        </div>

        {/* 4. QUICK CATEGORY CHIPS */}
        <div className="mt-3 flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs">
          <span className="font-bold text-zinc-400 shrink-0 mr-1">ক্যাটাগরি:</span>
          {QUICK_CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const isSelected = category === cat.slug;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(isSelected ? "" : cat.slug)}
                className={`min-h-[34px] px-3 py-1 rounded-full font-bold whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer shrink-0 ${
                  isSelected
                    ? "bg-emerald-700 text-white shadow-xs"
                    : "bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-750"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{cat.labelBn}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 5. MAIN CONTENT LAYOUT: Sidebar Filters + Results / Map */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Desktop Sidebar Filters */}
        <aside
          className={`space-y-5 rounded-3xl border border-zinc-200/90 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900 h-fit shadow-xs ${
            showFiltersMobile ? "block" : "hidden md:block"
          }`}
        >
          <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-3">
            <h3 className="font-black text-sm text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5">
              <SlidersHorizontal className="h-4 w-4 text-emerald-600" />
              <span>ফিল্টার ও সর্টিং</span>
            </h3>
            {activeFilterCount > 0 && (
              <button
                type="button"
                onClick={clearFilters}
                className="text-[11px] font-bold text-rose-600 hover:underline cursor-pointer"
              >
                রিসেট ({activeFilterCount})
              </button>
            )}
          </div>

          {/* Sort By Select */}
          <div>
            <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">
              সর্ট করুন (ক্রম নির্বাচন)
            </label>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="w-full min-h-[40px] rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 p-2 text-xs font-semibold text-zinc-900 dark:text-zinc-100 focus:border-emerald-500 focus:outline-hidden"
            >
              <option value="relevance">প্রাসঙ্গিকতা (ডিফল্ট)</option>
              <option value="distance">নিকটবর্তী দূরত্ব (কাছে যা আছে)</option>
              <option value="closing_soon">বন্ধ হতে যাওয়া প্রতিষ্ঠান (Closing Time)</option>
              <option value="verified">মালিক ও নাগরিক যাচাইকৃত আগে</option>
            </select>
          </div>

          {/* Category Filter */}
          <div>
            <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">
              {lang === "bn" ? "সকল ক্যাটাগরি" : "All Categories"}
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full min-h-[40px] rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 p-2 text-xs font-semibold text-zinc-900 dark:text-zinc-100 focus:border-emerald-500 focus:outline-hidden"
            >
              <option value="">{lang === "bn" ? "সকল ক্যাটাগরি" : "All Categories"}</option>
              {categories.map((c) => (
                <option key={c.id} value={c.slug}>
                  {lang === "bn" ? c.banglaName : c.name}
                </option>
              ))}
            </select>
          </div>

          {/* Division Filter */}
          <div>
            <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">
              বিভাগ
            </label>
            <select
              value={division}
              onChange={(e) => {
                setDivision(e.target.value);
                setDistrict("");
                setArea("");
              }}
              className="w-full min-h-[40px] rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 p-2 text-xs font-semibold text-zinc-900 dark:text-zinc-100 focus:border-emerald-500 focus:outline-hidden"
            >
              {DIVISIONS.map((d) => (
                <option key={d.id} value={d.id}>
                  {lang === "bn" ? d.nameBn : d.nameEn}
                </option>
              ))}
            </select>
          </div>

          {/* District Filter */}
          <div>
            <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">
              জেলা
            </label>
            <select
              value={district}
              onChange={(e) => {
                setDistrict(e.target.value);
                setArea("");
              }}
              className="w-full min-h-[40px] rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 p-2 text-xs font-semibold text-zinc-900 dark:text-zinc-100 focus:border-emerald-500 focus:outline-hidden"
            >
              <option value="">সকল জেলা</option>
              {districts
                .filter((d) => !division || d.divisionId === division)
                .map((d) => (
                  <option key={d.id} value={d.id}>
                    {lang === "bn" ? d.banglaName : d.name}
                  </option>
                ))}
            </select>
          </div>

          {/* Area Filter */}
          <div>
            <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">
              এলাকা
            </label>
            <select
              value={area}
              onChange={(e) => setArea(e.target.value)}
              className="w-full min-h-[40px] rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 p-2 text-xs font-semibold text-zinc-900 dark:text-zinc-100 focus:border-emerald-500 focus:outline-hidden"
            >
              <option value="">সকল এলাকা</option>
              {areas
                .filter((a) => {
                  if (district) return a.districtId === district;
                  if (division) {
                    const matchDist = districts.find((d) => d.id === a.districtId);
                    return matchDist?.divisionId === division;
                  }
                  return true;
                })
                .map((a) => (
                  <option key={a.id} value={a.id}>
                    {lang === "bn" ? a.banglaName : a.name}
                  </option>
                ))}
            </select>
          </div>
        </aside>

        {/* Main Results Column */}
        <main className="md:col-span-3 space-y-4">
          {/* Header count strip */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-zinc-200 dark:border-zinc-800">
            <h2 className="text-sm font-black text-zinc-800 dark:text-zinc-200">
              {loading ? (
                <span>অনুসন্ধান চলছে...</span>
              ) : (
                <span>
                  মোট {processedBusinesses.length} টি প্রতিষ্ঠানের মধ্যে{" "}
                  {Math.min(visibleCount, processedBusinesses.length)} টি প্রদর্শিত হচ্ছে
                </span>
              )}
            </h2>

            {viewMode === "list" && !loading && processedBusinesses.length > visibleCount && (
              <button
                type="button"
                onClick={() => setVisibleCount(processedBusinesses.length)}
                className="text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline cursor-pointer self-start sm:self-auto"
              >
                সবগুলো ({processedBusinesses.length}টি) একসাথে দেখুন
              </button>
            )}
          </div>

          {/* VIEW MODE 1: MAP VIEW */}
          {viewMode === "map" && !loading && (
            <div className="animate-in fade-in duration-200">
              <SearchMultiPinMap
                businesses={processedBusinesses}
                userLat={userLocation?.latitude}
                userLng={userLocation?.longitude}
                onClose={() => setViewMode("list")}
              />
            </div>
          )}

          {/* VIEW MODE 2: LIST VIEW */}
          {viewMode === "list" && (
            <>
              {loading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <BusinessCardSkeleton key={i} />
                  ))}
                </div>
              ) : processedBusinesses.length > 0 ? (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {processedBusinesses.slice(0, visibleCount).map((biz) => (
                      <BusinessCard key={biz.id} business={biz} />
                    ))}
                  </div>

                  {visibleCount < processedBusinesses.length && (
                    <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={() => setVisibleCount((prev) => Math.min(prev + 24, processedBusinesses.length))}
                        className="w-full sm:w-auto min-h-[44px] rounded-2xl bg-emerald-700 px-6 py-2.5 text-xs sm:text-sm font-black text-white shadow-md hover:bg-emerald-800 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <span>আরও ২৪টি প্রতিষ্ঠান লোড করুন (+২৪)</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setVisibleCount(processedBusinesses.length)}
                        className="w-full sm:w-auto min-h-[44px] rounded-2xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-5 py-2.5 text-xs sm:text-sm font-bold text-zinc-700 dark:text-zinc-200 hover:border-emerald-500 hover:text-emerald-700 active:scale-95 transition-all cursor-pointer"
                      >
                        <span>একসাথে সব ({processedBusinesses.length}টি) দেখুন</span>
                      </button>
                    </div>
                  )}
                </>
              ) : (
                /* 6. ZERO RESULTS SCREEN WITH ANONYMOUS MISSING PLACE LOGGER */
                <div className="rounded-3xl border border-dashed border-zinc-300 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-8 sm:p-12 text-center space-y-4">
                  <div className="p-3 rounded-full bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 w-fit mx-auto">
                    <Search className="h-8 w-8" />
                  </div>

                  <div>
                    <h3 className="text-base sm:text-lg font-black text-zinc-900 dark:text-zinc-100">
                      {q.trim() ? (
                        <>
                          <span className="text-rose-600 font-mono">“{q}”</span> এর সাথে মিলে এমন কোনো প্রতিষ্ঠান পাওয়া যায়নি
                        </>
                      ) : (
                        "এই ফিল্টারে কোনো প্রতিষ্ঠান পাওয়া যায়নি"
                      )}
                    </h3>
                    <p className="mt-1 text-xs text-zinc-500 max-w-md mx-auto leading-relaxed">
                      আমরা আপনার এই অনুসন্ধানটি নোট করে রেখেছি। স্থানটি আমাদের ডিরেক্টরিতে দ্রুত যুক্ত করতে সহায়তা করুন।
                    </p>
                  </div>

                  {/* Add Place CTA */}
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                    <Link
                      href={`/add-business${q ? `?name=${encodeURIComponent(q.trim())}` : ""}`}
                      className="min-h-[44px] inline-flex items-center gap-2 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white px-5 py-2.5 text-xs font-black shadow-md active:scale-95 transition-all"
                    >
                      <PlusCircle className="h-4 w-4" />
                      <span>{q ? `“${q}” প্রতিষ্ঠানটি যুক্ত করুন` : "নতুন প্রতিষ্ঠান যোগ করুন"}</span>
                    </Link>

                    <button
                      type="button"
                      onClick={clearFilters}
                      className="min-h-[44px] inline-flex items-center gap-1.5 rounded-2xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 px-4 py-2.5 text-xs font-bold text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 cursor-pointer"
                    >
                      <span>ফিল্টার মুছে ফেলুন</span>
                    </button>
                  </div>

                  {/* Emergency Fallback Banner for safety */}
                  <div className="mt-6 pt-5 border-t border-zinc-100 dark:border-zinc-800 text-left bg-zinc-50/60 dark:bg-zinc-850/60 p-4 rounded-2xl">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <div className="flex items-center gap-2">
                        <ShieldAlert className="h-4 w-4 text-rose-600 shrink-0" />
                        <span className="text-xs font-black text-zinc-800 dark:text-zinc-200">
                          জরুরি প্রয়োজনে সহায়তা দরকার?
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <a
                          href="tel:999"
                          className="px-3 py-1.5 rounded-xl bg-rose-600 text-white font-bold text-[11px] hover:bg-rose-700 transition-colors"
                        >
                          কল দিন ৯৯৯
                        </a>
                        <Link
                          href="/emergency"
                          className="px-3 py-1.5 rounded-xl bg-emerald-700 text-white font-bold text-[11px] hover:bg-emerald-800 transition-colors"
                        >
                          জরুরি মোড
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center font-bold text-zinc-500">Loading search...</div>}>
      <SearchPageContent />
    </Suspense>
  );
}
