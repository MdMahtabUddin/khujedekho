// app/search/page.tsx - Complete Search & Explorer for All 1,425+ Places Across Bangladesh
"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/components/LanguageContext";
import { useUserLocation } from "@/components/LocationContext";
import { BusinessCard } from "@/components/BusinessCard";
import {
  Search,
  Filter,
  SlidersHorizontal,
  MapPin,
  Clock,
  CheckCircle,
  X,
  Sparkles,
  ArrowUpDown,
  Navigation,
  Building,
  ArrowRight
} from "lucide-react";

const DIVISIONS = [
  { id: "", nameBn: "সকল বিভাগ", nameEn: "All Divisions" },
  { id: "div-dhaka", nameBn: "ঢাকা", nameEn: "Dhaka" },
  { id: "div-chattogram", nameBn: "চট্টগ্রাম", nameEn: "Chattogram" },
  { id: "div-rajshahi", nameBn: "রাজশাহী", nameEn: "Rajshahi" },
  { id: "div-khulna", nameBn: "খুলনা", nameEn: "Khulna" },
  { id: "div-barishal", nameBn: "বরিশাল", nameEn: "Barishal" },
  { id: "div-sylhet", nameBn: "সিলেট", nameEn: "Sylhet" },
  { id: "div-rangpur", nameBn: "রংপুর", nameEn: "Rangpur" },
  { id: "div-mymensingh", nameBn: "ময়মনসিংহ", nameEn: "Mymensingh" },
];

function SearchPageContent() {
  const router = useRouter();
  const { lang, t } = useLanguage();
  const { userLocation, locationName, detectLocation, detecting } = useUserLocation();

  const [q, setQ] = useState("");
  const [debouncedQ, setDebouncedQ] = useState("");
  const [division, setDivision] = useState("");
  const [category, setCategory] = useState("");
  const [openStatus, setOpenStatus] = useState("");
  const [district, setDistrict] = useState("");
  const [area, setArea] = useState("");
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [sort, setSort] = useState("relevance");
  const [urlHydrated, setUrlHydrated] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const sp = new URLSearchParams(window.location.search);
    const rawQ = sp.get("q") || "";
    if (rawQ && rawQ !== "{search_term_string}") setQ(rawQ);
    if (sp.get("division")) setDivision(sp.get("division") || "");
    if (sp.get("category")) setCategory(sp.get("category") || "");
    if (sp.get("openStatus")) setOpenStatus(sp.get("openStatus") || "");
    if (sp.get("district")) setDistrict(sp.get("district") || "");
    if (sp.get("area")) setArea(sp.get("area") || "");
    if (sp.get("verified") === "true") setVerifiedOnly(true);
    if (sp.get("sort")) setSort(sp.get("sort") || "relevance");
    setUrlHydrated(true);
  }, []);

  const [businesses, setBusinesses] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [districts, setDistricts] = useState<any[]>([]);
  const [areas, setAreas] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [visibleCount, setVisibleCount] = useState<number>(24);
  const [showFiltersMobile, setShowFiltersMobile] = useState(false);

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
        console.error(err);
      }
    }
    loadMetadata();
  }, []);

  // Debounce typing so each keystroke does not invoke the businesses API.
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQ(q.trim()), 350);
    return () => clearTimeout(timer);
  }, [q]);

  // Fetch businesses whenever search criteria changes (after initial URL hydration)
  useEffect(() => {
    if (!urlHydrated) return;
    const controller = new AbortController();
    async function fetchResults() {
      setLoading(true);
      const params = new URLSearchParams();
      if (debouncedQ) params.set("q", debouncedQ);
      if (division) params.set("division", division);
      if (category) params.set("category", category);
      if (openStatus) params.set("openStatus", openStatus);
      if (district) params.set("district", district);
      if (area) params.set("area", area);
      if (verifiedOnly) params.set("verified", "true");
      if (sort) params.set("sort", sort);
      params.set("limit", "2000"); // Load all 1425+ places
      if (userLocation) {
        params.set("lat", userLocation.latitude.toFixed(3));
        params.set("lng", userLocation.longitude.toFixed(3));
      }

      try {
        const res = await fetch(`/api/businesses?${params.toString()}`, { signal: controller.signal });
        if (res.ok) {
          const data = await res.json();
          setBusinesses(data.businesses || []);
          setVisibleCount(24); // Reset view count on filter/search change
        }
      } catch (err) {
        if ((err as Error)?.name !== "AbortError") console.error(err);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    fetchResults();
    return () => controller.abort();
  }, [urlHydrated, debouncedQ, division, category, openStatus, district, area, verifiedOnly, sort, userLocation]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (division) params.set("division", division);
    if (category) params.set("category", category);
    if (openStatus) params.set("openStatus", openStatus);
    if (district) params.set("district", district);
    if (area) params.set("area", area);
    if (verifiedOnly) params.set("verified", "true");
    if (sort) params.set("sort", sort);
    router.replace(`/search?${params.toString()}`);
  };

  const clearFilters = () => {
    setDivision("");
    setCategory("");
    setOpenStatus("");
    setDistrict("");
    setArea("");
    setVerifiedOnly(false);
    setSort("relevance");
    setVisibleCount(24);
  };

  const activeFilterCount = [
    division,
    category,
    openStatus,
    district,
    area,
    verifiedOnly,
  ].filter(Boolean).length;

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 pb-16">
      {/* Clean Directory Header */}
      <div className="border-b border-zinc-200/80 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h1 className="text-xl sm:text-2xl font-black tracking-tight text-zinc-900 dark:text-zinc-100">
                {lang === "bn" ? "বাংলাদেশ নাগরিক ডিরেক্টরি ও প্রতিষ্ঠান অনুসন্ধান" : "Bangladesh Civic Directory"}
              </h1>
              <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-0.5">
                {lang === "bn"
                  ? "সারাদেশের হাসপাতাল, ফার্মেসি, মার্কেট, ব্যাংক ও জরুরি সেবা প্রতিষ্ঠান খুঁজুন"
                  : "Search hospitals, pharmacies, markets, banks, and civic services across Bangladesh"}
              </p>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-emerald-50/70 px-3.5 py-1.5 text-xs font-bold text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300 self-start sm:self-auto">
              <Building className="h-3.5 w-3.5 text-emerald-600" />
              <span>
                {loading
                  ? lang === "bn" ? "লোড হচ্ছে..." : "Loading..."
                  : lang === "bn" ? `${businesses.length} টি প্রতিষ্ঠান` : `${businesses.length} Places`}
              </span>
            </div>
          </div>

          {/* Search & Quick Filter Bar */}
          <div className="mt-5 rounded-2xl border border-zinc-200/90 bg-zinc-50/70 p-3.5 sm:p-4 dark:border-zinc-800 dark:bg-zinc-950/50">
            <form onSubmit={handleSearchSubmit} className="flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
                <input
                  type="text"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder={
                    lang === "bn"
                      ? "দোকান, হাসপাতাল, মার্কেট, ফার্মেসি বা এলাকার নাম লিখুন..."
                      : "Search business, hospital, mall, pharmacy or location..."
                  }
                  className="w-full rounded-xl border border-zinc-200 bg-white py-2.5 pl-10 pr-4 text-sm text-zinc-900 placeholder-zinc-400 focus:border-emerald-500 focus:outline-hidden dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
                />
              </div>
              <button
                type="submit"
                className="rounded-xl bg-emerald-600 px-5 py-2.5 text-xs sm:text-sm font-bold text-white shadow-xs hover:bg-emerald-700 active:scale-95 transition-all cursor-pointer"
              >
                {t.search}
              </button>
              <button
                type="button"
                onClick={() => setShowFiltersMobile(!showFiltersMobile)}
                className="md:hidden flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3 py-2.5 text-xs font-bold text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200"
              >
                <SlidersHorizontal className="h-4 w-4" />
                {activeFilterCount > 0 && (
                  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-600 text-[10px] text-white">
                    {activeFilterCount}
                  </span>
                )}
              </button>
            </form>

            {/* Division Quick Filter Bar */}
            <div className="mt-3 flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs">
              <span className="font-bold text-zinc-500 dark:text-zinc-400 shrink-0 mr-1">
                {lang === "bn" ? "বিভাগ:" : "Division:"}
              </span>
              {DIVISIONS.map((div) => (
                <button
                  key={div.id}
                  onClick={() => {
                    setDivision(div.id);
                    setDistrict("");
                    setArea("");
                  }}
                  className={`rounded-lg px-3 py-1.5 font-bold whitespace-nowrap transition-all shrink-0 cursor-pointer ${
                    division === div.id
                      ? "bg-emerald-600 text-white shadow-xs"
                      : "bg-white border border-zinc-200/80 text-zinc-700 hover:bg-emerald-50 hover:text-emerald-800 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-300"
                  }`}
                >
                  {lang === "bn" ? div.nameBn : div.nameEn}
                </button>
              ))}
            </div>

            {/* Status Badges Row */}
            <div className="mt-2.5 flex flex-wrap items-center gap-2 border-t border-zinc-200/70 pt-2.5 text-xs dark:border-zinc-800">
              <button
                type="button"
                onClick={() => {
                  if (!userLocation) detectLocation();
                  setSort(sort === "distance" ? "relevance" : "distance");
                }}
                className={`rounded-lg px-3 py-1 font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                  sort === "distance"
                    ? "bg-emerald-600 text-white shadow-xs"
                    : "bg-white text-emerald-800 border border-emerald-200 hover:bg-emerald-50 dark:bg-zinc-900 dark:border-emerald-800 dark:text-emerald-300"
                }`}
              >
                <Navigation className="h-3 w-3" />
                <span>{lang === "bn" ? "কাছাকাছি (GPS)" : "Nearby (GPS)"}</span>
              </button>
              <button
                onClick={() => setOpenStatus(openStatus === "open" ? "" : "open")}
                className={`rounded-lg px-3 py-1 font-semibold transition-colors cursor-pointer ${
                  openStatus === "open"
                    ? "bg-emerald-600 text-white"
                    : "bg-white text-emerald-800 border border-zinc-200 hover:bg-emerald-50 dark:bg-zinc-900 dark:border-zinc-800 dark:text-emerald-300"
                }`}
              >
                {lang === "bn" ? "এখন খোলা" : "Open Now"}
              </button>
              <button
                onClick={() => setOpenStatus(openStatus === "closed" ? "" : "closed")}
                className={`rounded-lg px-3 py-1 font-semibold transition-colors cursor-pointer ${
                  openStatus === "closed"
                    ? "bg-rose-600 text-white"
                    : "bg-white text-rose-700 border border-zinc-200 hover:bg-rose-50 dark:bg-zinc-900 dark:border-zinc-800 dark:text-rose-300"
                }`}
              >
                {lang === "bn" ? "এখন বন্ধ" : "Closed"}
              </button>
              <button
                onClick={() => setVerifiedOnly(!verifiedOnly)}
                className={`rounded-lg px-3 py-1 font-semibold transition-colors cursor-pointer ${
                  verifiedOnly
                    ? "bg-blue-600 text-white"
                    : "bg-white text-blue-700 border border-zinc-200 hover:bg-blue-50 dark:bg-zinc-900 dark:border-zinc-800 dark:text-blue-300"
                }`}
              >
                {lang === "bn" ? "ভেরিফায়েড" : "Verified Only"}
              </button>

              {activeFilterCount > 0 && (
                <button
                  onClick={clearFilters}
                  className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-zinc-500 hover:text-rose-600 cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                  <span>{lang === "bn" ? "ফিল্টার মুছুন" : "Clear filters"}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Desktop Left Sidebar Filters */}
        <aside
          className={`${
            showFiltersMobile ? "block" : "hidden"
          } md:block md:col-span-1 space-y-5 rounded-2xl border border-zinc-200/90 bg-white p-5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 h-fit`}
        >
          <div className="flex items-center justify-between border-b border-zinc-100 pb-3 dark:border-zinc-800">
            <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
              <Filter className="h-4 w-4 text-emerald-600" />
              <span>{lang === "bn" ? "ফিল্টার ও সাজান" : "Filters & Sort"}</span>
            </h3>
            {activeFilterCount > 0 && (
              <button
                onClick={clearFilters}
                className="text-xs text-rose-600 hover:underline font-bold cursor-pointer"
              >
                {lang === "bn" ? "রিসেট" : "Reset"}
              </button>
            )}
          </div>

          {/* Sort By */}
          <div>
            <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5 flex items-center gap-1">
              <ArrowUpDown className="h-3.5 w-3.5 text-zinc-500" />
              <span>{lang === "bn" ? "সাজানোর নিয়ম (Sort by)" : "Sort by"}</span>
            </label>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="w-full rounded-xl border border-zinc-200 p-2 text-xs text-zinc-900 focus:border-emerald-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
            >
              <option value="relevance">{lang === "bn" ? "প্রাসঙ্গিকতা (Relevance)" : "Relevance"}</option>
              <option value="distance">{lang === "bn" ? "কাছাকাছি দূরত্ব (Nearest Distance)" : "Nearest Distance"}</option>
              <option value="open">{lang === "bn" ? "এখন খোলা আগে" : "Open now first"}</option>
              <option value="verified">{lang === "bn" ? "যাচাইকৃত আগে" : "Verified first"}</option>
              <option value="name">{lang === "bn" ? "নাম অনুসারে (A-Z)" : "Alphabetical (A-Z)"}</option>
            </select>

            {!userLocation ? (
              <button
                type="button"
                onClick={() => {
                  detectLocation();
                  setSort("distance");
                }}
                disabled={detecting}
                className="w-full mt-2 inline-flex items-center justify-center gap-1.5 rounded-xl border border-dashed border-emerald-300 bg-emerald-50/60 p-2 text-xs font-bold text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300 transition-all"
              >
                <Navigation className="h-3.5 w-3.5 text-emerald-600 animate-pulse" />
                <span>{detecting ? (lang === "bn" ? "খোঁজা হচ্ছে..." : "Locating...") : (lang === "bn" ? "📍 আমার লোকেশন সক্রিয় করুন" : "📍 Enable My Location")}</span>
              </button>
            ) : (
              <div className="mt-2 flex items-center justify-between rounded-xl bg-emerald-50 px-2.5 py-1.5 text-[11px] font-bold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                <span className="flex items-center gap-1">
                  <Navigation className="h-3 w-3 text-emerald-600" />
                  <span>{lang === "bn" ? "লোকেশন চালু আছে" : "GPS Active"}</span>
                </span>
                <span className="text-[10px] text-emerald-600 font-semibold">{locationName || "Dhaka"}</span>
              </div>
            )}
          </div>

          {/* Category Filter */}
          <div>
            <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
              {lang === "bn" ? "ক্যাটাগরি" : "Category"}
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-xl border border-zinc-200 p-2 text-xs text-zinc-900 focus:border-emerald-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
            >
              <option value="">{lang === "bn" ? "সকল ক্যাটাগরি" : "All Categories"}</option>
              {categories.map((c) => (
                <option key={c.id} value={c.slug}>
                  {lang === "bn" ? c.banglaName : c.name}
                </option>
              ))}
            </select>
          </div>

          {/* District Filter */}
          <div>
            <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
              {lang === "bn" ? "জেলা" : "District"}
            </label>
            <select
              value={district}
              onChange={(e) => {
                setDistrict(e.target.value);
                setArea("");
              }}
              className="w-full rounded-xl border border-zinc-200 p-2 text-xs text-zinc-900 focus:border-emerald-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
            >
              <option value="">{lang === "bn" ? "সকল জেলা" : "All Districts"}</option>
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
            <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
              {lang === "bn" ? "এলাকা" : "Area"}
            </label>
            <select
              value={area}
              onChange={(e) => setArea(e.target.value)}
              className="w-full rounded-xl border border-zinc-200 p-2 text-xs text-zinc-900 focus:border-emerald-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
            >
              <option value="">{lang === "bn" ? "সকল এলাকা" : "All Areas"}</option>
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

        {/* Results Column */}
        <main className="md:col-span-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 pb-2 border-b border-zinc-100 dark:border-zinc-800">
            <h2 className="text-sm font-bold text-zinc-800 dark:text-zinc-200">
              {loading ? (
                <span>{lang === "bn" ? "অনুসন্ধান চলছে..." : "Searching..."}</span>
              ) : (
                <span>
                  {lang === "bn"
                    ? `মোট ${businesses.length} টি প্রতিষ্ঠানের মধ্যে ${Math.min(visibleCount, businesses.length)} টি প্রদর্শিত হচ্ছে`
                    : `Showing ${Math.min(visibleCount, businesses.length)} of ${businesses.length} places`}
                </span>
              )}
            </h2>

            {!loading && businesses.length > visibleCount && (
              <button
                onClick={() => setVisibleCount(businesses.length)}
                className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline self-start sm:self-auto"
              >
                {lang === "bn" ? `সবগুলো (${businesses.length}টি) একসাথে দেখুন` : `Show All (${businesses.length})`}
              </button>
            )}
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div
                  key={i}
                  className="h-60 rounded-2xl border border-zinc-200 bg-white p-5 animate-pulse dark:border-zinc-800 dark:bg-zinc-900"
                />
              ))}
            </div>
          ) : businesses.length > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {businesses.slice(0, visibleCount).map((biz) => (
                  <BusinessCard key={biz.id} business={biz} />
                ))}
              </div>

              {/* Load More & Show All Controls */}
              {visibleCount < businesses.length && (
                <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <button
                    onClick={() => setVisibleCount((prev) => Math.min(prev + 24, businesses.length))}
                    className="w-full sm:w-auto rounded-2xl bg-emerald-600 px-6 py-3 text-xs sm:text-sm font-bold text-white shadow-md hover:bg-emerald-700 active:scale-95 transition-all flex items-center justify-center gap-2"
                  >
                    <span>{lang === "bn" ? "আরও ২৪টি প্রতিষ্ঠান লোড করুন (+২৪)" : "Load More 24 Places"}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setVisibleCount(businesses.length)}
                    className="w-full sm:w-auto rounded-2xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-5 py-3 text-xs sm:text-sm font-bold text-zinc-700 dark:text-zinc-200 hover:border-emerald-500 hover:text-emerald-600 active:scale-95 transition-all"
                  >
                    <span>{lang === "bn" ? `একসাথে সব (${businesses.length}টি) দেখুন` : `Show All (${businesses.length}) Places`}</span>
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="rounded-3xl border border-dashed border-zinc-300 bg-white p-12 text-center dark:border-zinc-800 dark:bg-zinc-900">
              <Search className="h-10 w-10 text-zinc-400 mx-auto mb-3" />
              <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100">
                {lang === "bn" ? "কোনো প্রতিষ্ঠান পাওয়া যায়নি" : "No places found"}
              </h3>
              <p className="mt-1 text-xs text-zinc-500">
                {lang === "bn"
                  ? "বানান পরীক্ষা করুন অথবা ফিল্টার পরিবর্তন করে আবার চেষ্টা করুন।"
                  : "Try searching with a different term or relaxing your filters."}
              </p>
              <button
                onClick={clearFilters}
                className="mt-4 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700"
              >
                {lang === "bn" ? "ফিল্টার মুছে ফেলুন" : "Clear All Filters"}
              </button>
            </div>
          )}
        </main>
      </div>
      </div>
    </div>
  );
}

export default function SearchPage() {
  return <SearchPageContent />;
}
