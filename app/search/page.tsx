// app/search/page.tsx
"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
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
} from "lucide-react";

function SearchPageContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { lang, t } = useLanguage();
  const { userLocation, locationName, detectLocation, detecting } = useUserLocation();

  const [q, setQ] = useState(searchParams.get("q") || "");
  const [category, setCategory] = useState(searchParams.get("category") || "");
  const [openStatus, setOpenStatus] = useState(searchParams.get("openStatus") || "");
  const [district, setDistrict] = useState(searchParams.get("district") || "");
  const [area, setArea] = useState(searchParams.get("area") || "");
  const [verifiedOnly, setVerifiedOnly] = useState(searchParams.get("verified") === "true");
  const [sort, setSort] = useState(searchParams.get("sort") || "relevance");

  const [businesses, setBusinesses] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [districts, setDistricts] = useState<any[]>([]);
  const [areas, setAreas] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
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

  // Fetch businesses whenever search criteria changes
  useEffect(() => {
    async function fetchResults() {
      setLoading(true);
      const params = new URLSearchParams();
      if (q) params.set("q", q);
      if (category) params.set("category", category);
      if (openStatus) params.set("openStatus", openStatus);
      if (district) params.set("district", district);
      if (area) params.set("area", area);
      if (verifiedOnly) params.set("verified", "true");
      if (sort) params.set("sort", sort);
      if (userLocation) {
        params.set("lat", userLocation.latitude.toString());
        params.set("lng", userLocation.longitude.toString());
      }

      try {
        const res = await fetch(`/api/businesses?${params.toString()}`);
        if (res.ok) {
          const data = await res.json();
          setBusinesses(data.businesses || []);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchResults();
  }, [q, category, openStatus, district, area, verifiedOnly, sort, userLocation]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (category) params.set("category", category);
    if (openStatus) params.set("openStatus", openStatus);
    if (district) params.set("district", district);
    if (area) params.set("area", area);
    if (verifiedOnly) params.set("verified", "true");
    if (sort) params.set("sort", sort);
    router.replace(`/search?${params.toString()}`);
  };

  const clearFilters = () => {
    setCategory("");
    setOpenStatus("");
    setDistrict("");
    setArea("");
    setVerifiedOnly(false);
    setSort("relevance");
  };

  const activeFilterCount = [
    category,
    openStatus,
    district,
    area,
    verifiedOnly,
  ].filter(Boolean).length;

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      {/* Top Search & Filter Bar */}
      <div className="mb-6 rounded-2xl border border-zinc-200 bg-white p-4 shadow-xs dark:border-zinc-800 dark:bg-zinc-900">
        <form onSubmit={handleSearchSubmit} className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-3 h-4 w-4 text-zinc-400" />
            <input
              type="text"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={
                lang === "bn"
                  ? "দোকান, মার্কেট, ফার্মেসি বা এলাকার নাম লিখুন..."
                  : "Search business, category, district or area..."
              }
              className="w-full rounded-xl border border-zinc-200 bg-zinc-50 py-2.5 pl-10 pr-4 text-sm text-zinc-900 placeholder-zinc-400 focus:border-emerald-500 focus:bg-white focus:outline-hidden dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
            />
          </div>
          <button
            type="submit"
            className="rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-emerald-700 active:scale-95 transition-all"
          >
            {t.search}
          </button>
          <button
            type="button"
            onClick={() => setShowFiltersMobile(!showFiltersMobile)}
            className="md:hidden flex items-center gap-1.5 rounded-xl border border-zinc-200 px-3.5 py-2.5 text-xs font-bold text-zinc-700 dark:border-zinc-700 dark:text-zinc-200"
          >
            <SlidersHorizontal className="h-4 w-4" />
            {activeFilterCount > 0 && (
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-600 text-[10px] text-white">
                {activeFilterCount}
              </span>
            )}
          </button>
        </form>

        {/* Quick Filter Badges Row */}
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-zinc-100 pt-3 text-xs dark:border-zinc-800">
          <span className="font-semibold text-zinc-500 mr-1">
            {lang === "bn" ? "স্ট্যাটাস:" : "Status:"}
          </span>
          <button
            onClick={() => setOpenStatus(openStatus === "open" ? "" : "open")}
            className={`rounded-full px-3 py-1 font-semibold transition-colors ${
              openStatus === "open"
                ? "bg-emerald-600 text-white"
                : "bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100 dark:bg-emerald-950/40 dark:text-emerald-300"
            }`}
          >
            ● {lang === "bn" ? "এখন খোলা (Open Now)" : "Open Now"}
          </button>
          <button
            onClick={() => setOpenStatus(openStatus === "closed" ? "" : "closed")}
            className={`rounded-full px-3 py-1 font-semibold transition-colors ${
              openStatus === "closed"
                ? "bg-rose-600 text-white"
                : "bg-rose-50 text-rose-800 border border-rose-200 hover:bg-rose-100 dark:bg-rose-950/40 dark:text-rose-300"
            }`}
          >
            ● {lang === "bn" ? "এখন বন্ধ (Closed)" : "Closed"}
          </button>
          <button
            onClick={() => setVerifiedOnly(!verifiedOnly)}
            className={`rounded-full px-3 py-1 font-semibold transition-colors ${
              verifiedOnly
                ? "bg-blue-600 text-white"
                : "bg-blue-50 text-blue-800 border border-blue-200 hover:bg-blue-100 dark:bg-blue-950/40 dark:text-blue-300"
            }`}
          >
            ✓ {lang === "bn" ? "ভেরিফায়েড দোকান" : "Verified Only"}
          </button>

          {activeFilterCount > 0 && (
            <button
              onClick={clearFilters}
              className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-zinc-500 hover:text-rose-600"
            >
              <X className="h-3.5 w-3.5" />
              <span>{lang === "bn" ? "ফিল্টার মুছুন" : "Clear filters"}</span>
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Desktop Left Sidebar Filters */}
        <aside
          className={`${
            showFiltersMobile ? "block" : "hidden"
          } md:block md:col-span-1 space-y-5 rounded-2xl border border-zinc-200 bg-white p-5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 h-fit`}
        >
          <div className="flex items-center justify-between border-b border-zinc-100 pb-3 dark:border-zinc-800">
            <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
              <Filter className="h-4 w-4 text-emerald-600" />
              <span>{lang === "bn" ? "ফিল্টার ও সাজান" : "Filters & Sort"}</span>
            </h3>
            {activeFilterCount > 0 && (
              <button
                onClick={clearFilters}
                className="text-xs text-rose-600 hover:underline"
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
              {districts.map((d) => (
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
                .filter((a) => !district || a.districtId === district)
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
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-bold text-zinc-700 dark:text-zinc-300">
              {loading ? (
                <span>{lang === "bn" ? "অনুসন্ধান চলছে..." : "Searching..."}</span>
              ) : (
                <span>
                  {lang === "bn"
                    ? `${businesses.length} টি দোকান পাওয়া গেছে`
                    : `Found ${businesses.length} places`}
                </span>
              )}
            </h2>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div
                  key={i}
                  className="h-60 rounded-2xl border border-zinc-200 bg-white p-5 animate-pulse dark:border-zinc-800 dark:bg-zinc-900"
                />
              ))}
            </div>
          ) : businesses.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {businesses.map((biz) => (
                <BusinessCard key={biz.id} business={biz} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-zinc-300 bg-white p-12 text-center dark:border-zinc-800 dark:bg-zinc-900">
              <Search className="h-10 w-10 text-zinc-400 mx-auto mb-3" />
              <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100">
                {lang === "bn" ? "কোনো ফলাফল পাওয়া যায়নি" : "No businesses found"}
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
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center">Loading search...</div>}>
      <SearchPageContent />
    </Suspense>
  );
}
