// app/page.tsx
"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import { useUserLocation } from "@/components/LocationContext";
import { BusinessCard } from "@/components/BusinessCard";
import { PublicReactionSection } from "@/components/PublicReactionSection";
import { CityLiveHub } from "@/components/CityLiveHub";
import { CivicDirectoryCards } from "@/components/CivicDirectoryCards";
import { AnimatedHero } from "@/components/AnimatedHero";
import {
  Search,
  MapPin,
  Clock,
  Sparkles,
  CloudSun,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Users,
  Store,
  ChevronRight,
  Navigation,
  Hospital,
  ShieldAlert,
  ShoppingBag,
  Landmark,
  Wrench,
  Building2,
  Pill,
} from "lucide-react";

export default function HomePage() {
  const { lang, t } = useLanguage();
  const { userLocation, locationName } = useUserLocation();
  const router = useRouter();

  const [selectedDivision, setSelectedDivision] = useState("");
  const [selectedDistrict, setSelectedDistrict] = useState("");
  const [allDistricts, setAllDistricts] = useState<any[]>([]);
  const [nearbyTab, setNearbyTab] = useState<string>("all");
  const [visibleCount, setVisibleCount] = useState<number>(12);
  const [businesses, setBusinesses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    total: 1425,
    openNow: 0,
    verifications: 120,
  });

  const DIVISIONS = [
    { id: "", nameBn: "পুরো বাংলাদেশ", nameEn: "All Bangladesh" },
    { id: "div-dhaka", nameBn: "ঢাকা", nameEn: "Dhaka" },
    { id: "div-chattogram", nameBn: "চট্টগ্রাম", nameEn: "Chattogram" },
    { id: "div-rajshahi", nameBn: "রাজশাহী", nameEn: "Rajshahi" },
    { id: "div-khulna", nameBn: "খুলনা", nameEn: "Khulna" },
    { id: "div-barishal", nameBn: "বরিশাল", nameEn: "Barishal" },
    { id: "div-sylhet", nameBn: "সিলেট", nameEn: "Sylhet" },
    { id: "div-rangpur", nameBn: "রংপুর", nameEn: "Rangpur" },
    { id: "div-mymensingh", nameBn: "ময়মনসিংহ", nameEn: "Mymensingh" },
  ];

  const NEARBY_TABS = [
    { id: "all", nameBn: "সব প্রতিষ্ঠান (৮০০+)", nameEn: "All Places (800+)", icon: <Store className="h-3.5 w-3.5" /> },
    { id: "hospital", nameBn: "হাসপাতাল", nameEn: "Hospitals", icon: <Hospital className="h-3.5 w-3.5" /> },
    { id: "pharmacy", nameBn: "ফার্মেসি ও ঔষধ", nameEn: "Pharmacies", icon: <Pill className="h-3.5 w-3.5" /> },
    { id: "shopping", nameBn: "শপিং মল ও মার্কেট", nameEn: "Malls & Shopping", icon: <ShoppingBag className="h-3.5 w-3.5" /> },
    { id: "emergency", nameBn: "জরুরি সেবা (থানা ও ফায়ার)", nameEn: "Emergency (Police & Fire)", icon: <ShieldAlert className="h-3.5 w-3.5" /> },
    { id: "govt", nameBn: "সরকারি দপ্তর ও জনসেবা", nameEn: "Govt & Services", icon: <Building2 className="h-3.5 w-3.5" /> },
    { id: "service", nameBn: "সার্ভিস সেন্টার ও কেয়ার", nameEn: "Service Centers", icon: <Wrench className="h-3.5 w-3.5" /> },
    { id: "heritage", nameBn: "ঘোরার স্থান ও পর্যটন", nameEn: "Tourist & Spots", icon: <Landmark className="h-3.5 w-3.5" /> },
  ];

  // Load districts metadata for instant quick chips
  useEffect(() => {
    async function loadLocations() {
      try {
        const res = await fetch("/api/locations");
        if (res.ok) {
          const d = await res.json();
          setAllDistricts(d.districts || []);
        }
      } catch (err) {
        console.error("Failed to load locations", err);
      }
    }
    loadLocations();
  }, []);

  useEffect(() => {
    async function loadBusinesses() {
      setLoading(true);
      try {
        const queryParams = new URLSearchParams();
        if (selectedDivision) queryParams.set("division", selectedDivision);
        if (selectedDistrict) queryParams.set("district", selectedDistrict);
        if (userLocation) {
          queryParams.set("lat", userLocation.latitude.toString());
          queryParams.set("lng", userLocation.longitude.toString());
          queryParams.set("sort", "distance");
        }
        queryParams.set("limit", "2000");

        const res = await fetch(`/api/businesses?${queryParams.toString()}`);
        if (res.ok) {
          const data = await res.json();
          setBusinesses(data.businesses || []);

          const openCount = (data.businesses || []).filter(
            (b: any) => b.liveStatus?.isOpen
          ).length;
          setStats((prev) => ({
            ...prev,
            total: data.total || 750,
            openNow: openCount,
          }));
        }
      } catch (err) {
        console.error("Failed to fetch businesses", err);
      } finally {
        setLoading(false);
      }
    }

    loadBusinesses();
  }, [selectedDivision, selectedDistrict, userLocation]);

  const getFilteredNearby = () => {
    if (nearbyTab === "all") return businesses;
    if (nearbyTab === "hospital") {
      return businesses.filter((b) => b.categoryId === "cat-hospital");
    }
    if (nearbyTab === "pharmacy") {
      return businesses.filter((b) => b.categoryId === "cat-pharmacy");
    }
    if (nearbyTab === "shopping") {
      return businesses.filter(
        (b) => b.categoryId === "cat-mall" || b.categoryId === "cat-market"
      );
    }
    if (nearbyTab === "emergency") {
      return businesses.filter(
        (b) =>
          b.categoryId === "cat-police" ||
          b.categoryId === "cat-fire" ||
          b.categoryId === "cat-hospital"
      );
    }
    if (nearbyTab === "govt") {
      return businesses.filter((b) => b.categoryId === "cat-govt");
    }
    if (nearbyTab === "service") {
      return businesses.filter(
        (b) =>
          b.categoryId === "cat-service" ||
          b.categoryId === "cat-electronics"
      );
    }
    if (nearbyTab === "heritage") {
      return businesses.filter(
        (b) => b.categoryId === "cat-heritage" || b.categoryId === "cat-place"
      );
    }
    return businesses;
  };

  const filteredNearby = getFilteredNearby();
  const openNowCount = businesses.filter((b) => b.liveStatus?.isOpen).length;

  return (
    <div className="flex flex-col gap-8 sm:gap-12">
      {/* 1. ANIMATED HERO SECTION */}
      <AnimatedHero stats={{ ...stats, openNow: openNowCount }} />

      {/* 2. NATIONAL CIVIC & TRANSIT DIRECTORY QUICK HUB */}
      <CivicDirectoryCards />

      {/* 3. UNIFIED CIVIC LIVE HUB & CITY PULSE (24/7 PLACES + FOREX + GOLD + KITCHEN + FUEL + TRAFFIC + GAS-WATER + 999 + NOTICES) */}
      <CityLiveHub />

      {/* 4. MAIN EXPLORER: NEARBY BUSINESSES WITH CLEAN CATEGORY TABS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <h2 className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-zinc-100 font-sans">
                {lang === "bn"
                  ? (userLocation ? `আপনার কাছাকাছি নাগরিক প্রতিষ্ঠানসমূহ (${locationName || "শহর"})` : "শহরের প্রধান নাগরিক প্রতিষ্ঠান ও খোলার সময়সূচি")
                  : (userLocation ? `Civic Places Near You (${locationName || "City"})` : "Key Civic Places & Operating Hours")}
              </h2>
            </div>
            <p className="text-xs text-zinc-500 mt-0.5">
              {lang === "bn"
                ? "জরুরি হাসপাতাল, বিদ্যুৎ, ২৪/৭ ফার্মেসি, শপিং মল এখন খোলা আছে রাত বা দিনে কখন বন্ধ হবে জানুন"
                : "Emergency hospitals, power utilities, 24/7 pharmacies, shopping malls & civic offices"}
            </p>
            <h3 className="sr-only">
              দোকানপাট, বাজার ও শপিং মল এখন খোলা আছে রাত বা দিনে কখন বন্ধ হবে এবং লাইভ নাগরিক জনমত ভোট
            </h3>
          </div>

          {/* Division Filter */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none self-start sm:self-auto max-w-full">
            {DIVISIONS.map((div) => (
              <button
                key={div.id}
                onClick={() => {
                  setSelectedDivision(div.id);
                  setSelectedDistrict("");
                  setVisibleCount(12);
                }}
                className={`rounded-full px-3 py-1 text-xs font-bold transition-all shrink-0 ${
                  selectedDivision === div.id
                    ? "bg-emerald-600 text-white shadow-xs"
                    : "bg-white border border-zinc-200 text-zinc-700 hover:border-emerald-300 dark:bg-zinc-800 dark:border-zinc-750 dark:text-zinc-300"
                }`}
              >
                {lang === "bn" ? div.nameBn : div.nameEn}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic District Sub-Filters (When Division is selected) */}
        {selectedDivision && (
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2.5 mb-3 scrollbar-none text-xs">
            <span className="font-bold text-zinc-500 dark:text-zinc-400 shrink-0 text-[11px] mr-1">
              {lang === "bn" ? "জেলা নির্বাচন:" : "Select District:"}
            </span>
            <button
              onClick={() => {
                setSelectedDistrict("");
                setVisibleCount(12);
              }}
              className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition-all shrink-0 ${
                selectedDistrict === ""
                  ? "bg-emerald-600 text-white shadow-2xs"
                  : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300"
              }`}
            >
              {lang === "bn" ? "সকল জেলা" : "All Districts"}
            </button>
            {allDistricts
              .filter((d) => d.divisionId === selectedDivision)
              .map((dist) => (
                <button
                  key={dist.id}
                  onClick={() => {
                    setSelectedDistrict(dist.id);
                    setVisibleCount(12);
                  }}
                  className={`rounded-full px-3 py-1 text-[11px] font-bold transition-all shrink-0 ${
                    selectedDistrict === dist.id
                      ? "bg-emerald-600 text-white shadow-xs"
                      : "bg-emerald-50/70 text-emerald-800 border border-emerald-200/80 hover:bg-emerald-100 dark:bg-emerald-950/40 dark:border-emerald-800 dark:text-emerald-300"
                  }`}
                >
                  {lang === "bn" ? dist.banglaName : dist.name}
                </button>
              ))}
          </div>
        )}

        {/* Clean Segmented Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 scrollbar-none mb-6">
          {NEARBY_TABS.map((tab) => {
            const isActive = nearbyTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setNearbyTab(tab.id);
                  setVisibleCount(12);
                }}
                className={`flex items-center gap-1.5 rounded-2xl px-3.5 py-2 text-xs font-bold whitespace-nowrap transition-all ${
                  isActive
                    ? "bg-emerald-600 text-white shadow-xs scale-102"
                    : "bg-white text-zinc-700 border border-zinc-200/90 hover:border-emerald-300 dark:bg-zinc-850 dark:border-zinc-750 dark:text-zinc-300"
                }`}
              >
                <span>{tab.icon}</span>
                <span>{lang === "bn" ? tab.nameBn : tab.nameEn}</span>
              </button>
            );
          })}
        </div>

        {/* Businesses Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="h-64 rounded-2xl border border-zinc-200 bg-white p-5 animate-pulse dark:border-zinc-800 dark:bg-zinc-900"
              />
            ))}
          </div>
        ) : filteredNearby.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredNearby.slice(0, visibleCount).map((biz) => (
                <BusinessCard key={biz.id} business={biz} />
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              {visibleCount < filteredNearby.length && (
                <button
                  onClick={() => setVisibleCount((prev) => Math.min(prev + 12, filteredNearby.length))}
                  className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-6 py-2.5 text-xs sm:text-sm font-bold text-white shadow-md hover:bg-emerald-700 active:scale-95 transition-all"
                >
                  <span>{lang === "bn" ? `আরও ১২টি প্রতিষ্ঠান দেখুন (+১২)` : "Load More Places (+12)"}</span>
                </button>
              )}

              <Link
                href={`/search${
                  selectedDivision
                    ? `?division=${selectedDivision}${selectedDistrict ? `&district=${selectedDistrict}` : ""}`
                    : selectedDistrict
                    ? `?district=${selectedDistrict}`
                    : ""
                }`}
                className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300 bg-emerald-50 px-5 py-2.5 text-xs sm:text-sm font-bold text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300 transition-colors"
              >
                <span>{lang === "bn" ? `সবগুলো প্রতিষ্ঠান ও তালিকা দেখুন (${stats.total}+ টি)` : `View All Places (${stats.total}+)`}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </>
        ) : (
          <div className="rounded-2xl border border-dashed border-zinc-300 bg-white p-12 text-center dark:border-zinc-800 dark:bg-zinc-900">
            <Clock className="h-10 w-10 text-zinc-400 mx-auto mb-3" />
            <p className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">
              {lang === "bn" ? "এই ক্যাটাগরিতে কোনো প্রতিষ্ঠান পাওয়া যায়নি।" : "No places found in this category."}
            </p>
          </div>
        )}
      </section>

      {/* 5. PUBLIC REACTION & BEST OF THE CITY SECTION (NO LOGIN REQUIRED) */}
      <PublicReactionSection />

      {/* 6. COMMUNITY CALLOUT BANNER */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-4">
        <div className="rounded-3xl bg-gradient-to-r from-emerald-800 to-teal-900 p-8 sm:p-10 text-white shadow-xl relative overflow-hidden">
          <div className="relative z-10 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-bold text-emerald-100 backdrop-blur-md mb-3">
              <Users className="h-3.5 w-3.5" />
              <span>{lang === "bn" ? "কমিউনিটি চালিত প্ল্যাটফর্ম" : "Community Driven"}</span>
            </span>
            <h3 className="text-2xl sm:text-3xl font-black tracking-tight leading-snug">
              {lang === "bn"
                ? "দোকান বা প্রতিষ্ঠান খোলা কিনা জানিয়ে সবাইকে সাহায্য করুন!"
                : "Confirm whether a place is open & help your community!"}
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-emerald-100/90 leading-relaxed">
              {lang === "bn"
                ? "শুক্রবার, ঈদের বন্ধ বা সরকারি ছুটির দিনে খোলার সঠিক তথ্য জানিয়ে সবার সময় বাঁচান।"
                : "Help people avoid unnecessary trips during Fridays, Eid holidays, and special events with one-click community confirmation."}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/search"
                className="rounded-xl bg-white px-5 py-2.5 text-xs font-bold text-emerald-950 shadow-md hover:bg-emerald-50 active:scale-95 transition-all"
              >
                {lang === "bn" ? "যাচাই শুরু করুন" : "Start Verifying"}
              </Link>
              <Link
                href="/add-business"
                className="rounded-xl border border-white/30 bg-white/10 px-5 py-2.5 text-xs font-bold text-white hover:bg-white/20 active:scale-95 transition-all"
              >
                {t.suggestBusiness}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7. HIGH-RANKING SEO FAQ & CIVIC ASSISTANCE SECTION (GOOGLE RICH SNIPPETS) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-10">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              "mainEntity": [
                {
                  "@type": "Question",
                  "name": "ঢাকা বাসের রুট ও স্টপেজ তালিকা কীভাবে দেখব?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "KhujeDekho-র বাস ও টোল হাবে ঢাকার প্রতিটি লোকাল ও সিটিং বাসের পূর্ণাঙ্গ স্টপেজ, লাইভ বাস ট্র্যাকিং, বিআরটিএ সরকারি ভাড়া তালিকা এবং শিক্ষার্থীদের ৫০% হাফ পাসের নিয়মাবলী রয়েছে।"
                  }
                },
                {
                  "@type": "Question",
                  "name": "বাংলাদেশ ট্রেনের সময়সূচি ও টিকিট কীভাবে জানব?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "ট্রেন সার্ভিস পেইজে বাংলাদেশ রেলওয়ের ঢাকা-কক্সবাজার, চট্টগ্রাম, সিলেট, রাজশাহী রুটের সকল আন্তঃনগর ট্রেনের সময়সূচি, টিকিট প্রাপ্যতা ও লাইভ রানিং স্ট্যাটাস দেখুন।"
                  }
                },
                {
                  "@type": "Question",
                  "name": "আজকের লোডশেডিং শিডিউল ও বিদ্যুৎ অভিযোগ নম্বর কী?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "লাইভ বিদ্যুৎ পেইজে ডেসকো (১৬১২০), ডিপিডিসি (১৬১১৬), নেসকো ও পল্লী বিদ্যুৎ আরইবি (১৬৬১৬)-এর লাইভ লোডশেডিং শিডিউল ও সরাসরি অভিযোগ কেন্দ্র পাওয়া যায়।"
                  }
                },
                {
                  "@type": "Question",
                  "name": "টিসিবি ন্যায্যমূল্যের ট্রাক আজ কোথায় বসবে?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "টিসিবি ট্রাক সেল পেইজে ঢাকা ও বিভাগীয় শহরের আজকের ট্রাকের সঠিক লোকেশন এবং সয়াবিন তেল, চিনি, মসুর ডাল ও চালের সরকারি ন্যায্যমূল্য তালিকা আপডেট থাকে।"
                  }
                },
                {
                  "@type": "Question",
                  "name": "ঢাকা, চট্টগ্রাম ও সিলেটের জরুরি হাসপাতাল কোথায় পাব?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "জরুরি হাসপাতাল ডিরেক্টরিতে ঢাকা মেডিকেল, স্কয়ার, এভারকেয়ার সহ ৫০০+ সরকারি-বেসরকারি হাসপাতাল, আইসিইউ ও ২৪/৭ ফার্মেসির সরাসরি ফোন নম্বর রয়েছে।"
                  }
                },
                {
                  "@type": "Question",
                  "name": "ঢাকার কোন মার্কেট কোন দিন বন্ধ থাকে?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "মার্কেট ছুটির তালিকা পেইজে নিউ মার্কেট, গাউছিয়া, বসুন্ধরা সিটি ও যমুনা ফিউচার পার্কের সাপ্তাহিক পূর্ণ ও অর্ধদিবস ছুটির তালিকা দেওয়া রয়েছে।"
                  }
                }
              ]
            })
          }}
        />
        <div className="rounded-3xl border border-zinc-200 bg-white p-6 sm:p-8 dark:border-zinc-800 dark:bg-zinc-900 shadow-xs space-y-6">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-emerald-600" />
            <h2 className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-white">
              {lang === "bn"
                ? "সাধারণ প্রশ্নোত্তর — বাংলাদেশ লাইভ ট্রানজিট ও নাগরিক সেবা"
                : "Frequently Asked Questions — Bangladesh Civic & Transit"}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
            <div className="rounded-2xl border border-zinc-150 bg-zinc-50/60 p-4 dark:border-zinc-800 dark:bg-zinc-850 space-y-1.5">
              <h3 className="font-black text-zinc-900 dark:text-zinc-100 text-sm">
                🚌 ঢাকা বাসের রুট ও স্টপেজ তালিকা কীভাবে দেখব?
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-xs">
                KhujeDekho-র <Link href="/buses" className="text-emerald-600 font-bold underline">বাস ও টোল হাবে</Link> ঢাকার প্রতিটি লোকাল ও সিটিং বাসের পূর্ণাঙ্গ স্টপেজ, লাইভ বাস ট্র্যাকিং, বিআরটিএ সরকারি ভাড়া তালিকা এবং শিক্ষার্থীদের ৫০% হাফ পাসের নিয়মাবলী রয়েছে।
              </p>
            </div>

            <div className="rounded-2xl border border-zinc-150 bg-zinc-50/60 p-4 dark:border-zinc-800 dark:bg-zinc-850 space-y-1.5">
              <h3 className="font-black text-zinc-900 dark:text-zinc-100 text-sm">
                🚆 বাংলাদেশ ট্রেনের সময়সূচি ও টিকিট কীভাবে জানব?
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-xs">
                <Link href="/trains" className="text-emerald-600 font-bold underline">ট্রেন সার্ভিস পেইজে</Link> বাংলাদেশ রেলওয়ের ঢাকা-কক্সবাজার, চট্টগ্রাম, সিলেট, রাজশাহী রুটের সকল আন্তঃনগর ট্রেনের সময়সূচি, টিকিট প্রাপ্যতা ও লাইভ রানিং স্ট্যাটাস দেখুন।
              </p>
            </div>

            <div className="rounded-2xl border border-zinc-150 bg-zinc-50/60 p-4 dark:border-zinc-800 dark:bg-zinc-850 space-y-1.5">
              <h3 className="font-black text-zinc-900 dark:text-zinc-100 text-sm">
                ⚡ আজকের লোডশেডিং শিডিউল ও বিদ্যুৎ অভিযোগ নম্বর কী?
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-xs">
                <Link href="/electricity" className="text-emerald-600 font-bold underline">লাইভ বিদ্যুৎ পেইজে</Link> ডেসকো (১৬১২০), ডিপিডিসি (১৬১১৬), নেসকো ও পল্লী বিদ্যুৎ আরইবি (১৬৬১৬)-এর লাইভ লোডশেডিং শিডিউল ও সরাসরি অভিযোগ কেন্দ্র পাওয়া যায়।
              </p>
            </div>

            <div className="rounded-2xl border border-zinc-150 bg-zinc-50/60 p-4 dark:border-zinc-800 dark:bg-zinc-850 space-y-1.5">
              <h3 className="font-black text-zinc-900 dark:text-zinc-100 text-sm">
                🛒 টিসিবি ন্যায্যমূল্যের ট্রাক আজ কোথায় বসবে?
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-xs">
                <Link href="/tcb-trucks" className="text-emerald-600 font-bold underline">টিসিবি ট্রাক সেল পেইজে</Link> ঢাকা ও বিভাগীয় শহরের আজকের ট্রাকের সঠিক লোকেশন এবং সয়াবিন তেল, চিনি, মসুর ডাল ও চালের সরকারি ন্যায্যমূল্য তালিকা আপডেট থাকে।
              </p>
            </div>

            <div className="rounded-2xl border border-zinc-150 bg-zinc-50/60 p-4 dark:border-zinc-800 dark:bg-zinc-850 space-y-1.5">
              <h3 className="font-black text-zinc-900 dark:text-zinc-100 text-sm">
                🏥 ঢাকা, চট্টগ্রাম ও সিলেটের জরুরি হাসপাতাল কোথায় পাব?
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-xs">
                <Link href="/hospitals" className="text-emerald-600 font-bold underline">জরুরি হাসপাতাল ডিরেক্টরিতে</Link> ঢাকা মেডিকেল, স্কয়ার, এভারকেয়ার সহ ৫০০+ সরকারি-বেসরকারি হাসপাতাল, আইসিইউ ও ২৪/৭ ফার্মেসির সরাসরি ফোন নম্বর রয়েছে।
              </p>
            </div>

            <div className="rounded-2xl border border-zinc-150 bg-zinc-50/60 p-4 dark:border-zinc-800 dark:bg-zinc-850 space-y-1.5">
              <h3 className="font-black text-zinc-900 dark:text-zinc-100 text-sm">
                🛍️ ঢাকার কোন মার্কেট কোন দিন বন্ধ থাকে?
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-xs">
                <Link href="/market-holidays" className="text-emerald-600 font-bold underline">মার্কেট ছুটির তালিকা</Link> পেইজে নিউ মার্কেট, গাউছিয়া, বসুন্ধরা সিটি ও যমুনা ফিউচার পার্কের সাপ্তাহিক পূর্ণ ও অর্ধদিবস ছুটির তালিকা দেওয়া রয়েছে।
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
