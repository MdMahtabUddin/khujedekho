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
import { BdFreeLiveWidget } from "@/components/BdFreeLiveWidget";
import { PrayerBreakAlert } from "@/components/PrayerBreakAlert";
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
  GraduationCap,
  Briefcase,
  Compass,
  UtensilsCrossed,
  ShoppingBag,
  Landmark,
  Wrench,
  Building2,
} from "lucide-react";

export default function HomePage() {
  const { lang, t } = useLanguage();
  const { userLocation, locationName, detecting, detectLocation } = useUserLocation();
  const router = useRouter();

  const [selectedDivision, setSelectedDivision] = useState("");
  const [nearbyTab, setNearbyTab] = useState<string>("all");
  const [businesses, setBusinesses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    total: 215,
    openNow: 0,
    verifications: 42,
  });

  const DIVISIONS = [
    { id: "", nameBn: "পুরো বাংলাদেশ", nameEn: "All Bangladesh" },
    { id: "div-dhaka", nameBn: "ঢাকা", nameEn: "Dhaka" },
    { id: "div-chattogram", nameBn: "চট্টগ্রাম", nameEn: "Chattogram" },
    { id: "div-sylhet", nameBn: "সিলেট", nameEn: "Sylhet" },
    { id: "div-rajshahi", nameBn: "রাজশাহী", nameEn: "Rajshahi" },
    { id: "div-khulna", nameBn: "খুলনা", nameEn: "Khulna" },
  ];

  const NEARBY_TABS = [
    { id: "all", nameBn: "সব প্রতিষ্ঠান (২১০+)", nameEn: "All (210+)", icon: <Store className="h-3.5 w-3.5" /> },
    { id: "heritage", nameBn: "ঘোরার স্থান ও পর্যটন", nameEn: "Tourist & Heritage", icon: <Landmark className="h-3.5 w-3.5" /> },
    { id: "hospital", nameBn: "হাসপাতাল ও ফার্মেসি", nameEn: "Hospitals & Pharma", icon: <Hospital className="h-3.5 w-3.5" /> },
    { id: "govt", nameBn: "সরকারি দপ্তর ও পাসপোর্ট", nameEn: "Govt & Passports", icon: <Building2 className="h-3.5 w-3.5" /> },
    { id: "service", nameBn: "সার্ভিস সেন্টার ও কেয়ার", nameEn: "Service Centers", icon: <Wrench className="h-3.5 w-3.5" /> },
    { id: "education", nameBn: "ভার্সিটি ও কলেজ", nameEn: "Varsity & College", icon: <GraduationCap className="h-3.5 w-3.5" /> },
    { id: "corporate", nameBn: "কর্পোরেট ও ব্যাংক", nameEn: "Corporate & Banks", icon: <Briefcase className="h-3.5 w-3.5" /> },
    { id: "emergency", nameBn: "থানা ও ফায়ার সার্ভিস", nameEn: "Police & Fire", icon: <ShieldAlert className="h-3.5 w-3.5" /> },
    { id: "food", nameBn: "রেস্টুরেন্ট ও খাবার", nameEn: "Food & Dine", icon: <UtensilsCrossed className="h-3.5 w-3.5" /> },
    { id: "shopping", nameBn: "মার্কেট ও শপিং মল", nameEn: "Malls & Markets", icon: <ShoppingBag className="h-3.5 w-3.5" /> },
  ];

  useEffect(() => {
    async function loadBusinesses() {
      setLoading(true);
      try {
        const queryParams = new URLSearchParams();
        if (selectedDivision) queryParams.set("division", selectedDivision);
        if (userLocation) {
          queryParams.set("lat", userLocation.latitude.toString());
          queryParams.set("lng", userLocation.longitude.toString());
          queryParams.set("sort", "distance");
        }
        queryParams.set("limit", "50");

        const res = await fetch(`/api/businesses?${queryParams.toString()}`);
        if (res.ok) {
          const data = await res.json();
          setBusinesses(data.businesses || []);

          const openCount = (data.businesses || []).filter(
            (b: any) => b.liveStatus?.isOpen
          ).length;
          setStats((prev) => ({
            ...prev,
            total: data.total || 75,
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
  }, [selectedDivision, userLocation]);

  const getFilteredNearby = () => {
    if (nearbyTab === "all") return businesses;
    if (nearbyTab === "heritage") {
      return businesses.filter(
        (b) => b.categoryId === "cat-heritage" || b.categoryId === "cat-place"
      );
    }
    if (nearbyTab === "govt") {
      return businesses.filter(
        (b) =>
          b.categoryId === "cat-govt" ||
          b.categoryId === "cat-police" ||
          b.categoryId === "cat-fire"
      );
    }
    if (nearbyTab === "service") {
      return businesses.filter(
        (b) =>
          b.categoryId === "cat-service" ||
          b.categoryId === "cat-electronics"
      );
    }
    if (nearbyTab === "hospital") {
      return businesses.filter(
        (b) =>
          b.categoryId === "cat-hospital" ||
          b.categoryId === "cat-pharmacy" ||
          b.categoryId === "cat-clinic"
      );
    }
    if (nearbyTab === "education") {
      return businesses.filter(
        (b) => b.categoryId === "cat-university" || b.categoryId === "cat-school"
      );
    }
    if (nearbyTab === "corporate") {
      return businesses.filter(
        (b) => b.categoryId === "cat-corporate" || b.categoryId === "cat-bank"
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
    if (nearbyTab === "food") {
      return businesses.filter((b) => b.categoryId === "cat-restaurant");
    }
    if (nearbyTab === "place") {
      return businesses.filter(
        (b) => b.categoryId === "cat-place" || b.categoryId === "cat-heritage"
      );
    }
    if (nearbyTab === "shopping") {
      return businesses.filter(
        (b) => b.categoryId === "cat-mall" || b.categoryId === "cat-market"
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

      {/* 2. COMPACT LOCATION & PRAYER SCHEDULE BAR */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-3">
        {/* Location Status Banner */}
        {!userLocation ? (
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-900/40 dark:bg-emerald-950/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-xl bg-emerald-600/10 flex items-center justify-center shrink-0 text-emerald-600">
                <Navigation className="h-4 w-4" />
              </div>
              <div>
                <h3 className="font-bold text-xs sm:text-sm text-zinc-900 dark:text-zinc-100">
                  {lang === "bn" ? "আপনার অবস্থান থেকে দূরত্ব দেখতে চান?" : "Want to see distances from your location?"}
                </h3>
                <p className="text-[11px] text-zinc-600 dark:text-zinc-400">
                  {lang === "bn" ? "লোকেশন চালু করলেই সবচেয়ে কাছের প্রতিষ্ঠানগুলো সবার আগে দেখাবে।" : "Enable GPS to sort places by closest distance."}
                </p>
              </div>
            </div>
            <button
              onClick={detectLocation}
              disabled={detecting}
              className="shrink-0 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-emerald-700 active:scale-95 transition-all flex items-center justify-center gap-1.5"
            >
              <Navigation className={`h-3 w-3 ${detecting ? "animate-spin" : ""}`} />
              <span>{detecting ? "খোঁজা হচ্ছে..." : "📍 লোকেশন চালু করুন"}</span>
            </button>
          </div>
        ) : (
          <div className="rounded-xl border border-emerald-300 bg-emerald-50/70 px-4 py-2.5 text-xs font-semibold text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
              <span>📍 বর্তমান অবস্থান: <strong>{locationName}</strong> — আপনার নিকটবর্তী দূরত্বের ক্রমানুসারে সাজানো।</span>
            </div>
            <button onClick={detectLocation} className="text-[11px] underline font-bold shrink-0">
              রিফ্রেশ
            </button>
          </div>
        )}

        {/* Compact Prayer Alert */}
        <PrayerBreakAlert />
      </section>

      {/* 3. MAIN EXPLORER: NEARBY BUSINESSES WITH CLEAN CATEGORY TABS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <h2 className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-zinc-100 font-sans">
                {userLocation ? `আপনার কাছাকাছি প্রতিষ্ঠানসমূহ (${locationName || "শহর"})` : "শহরের প্রধান প্রতিষ্ঠান ও খোলার সময়সূচি"}
              </h2>
            </div>
            <p className="text-xs text-zinc-500 mt-0.5">
              হাসপাতাল, ফার্মেসি, বিশ্ববিদ্যালয়, কর্পোরেট অফিস, থানা ও জনপ্রিয় রেস্টুরেন্ট
            </p>
          </div>

          {/* Division Filter */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none self-start sm:self-auto">
            {DIVISIONS.slice(0, 4).map((div) => (
              <button
                key={div.id}
                onClick={() => setSelectedDivision(div.id)}
                className={`rounded-full px-3 py-1 text-xs font-bold transition-all ${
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

        {/* Clean Segmented Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 scrollbar-none mb-6">
          {NEARBY_TABS.map((tab) => {
            const isActive = nearbyTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setNearbyTab(tab.id)}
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredNearby.slice(0, 9).map((biz) => (
              <BusinessCard key={biz.id} business={biz} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-zinc-300 bg-white p-12 text-center dark:border-zinc-800 dark:bg-zinc-900">
            <Clock className="h-10 w-10 text-zinc-400 mx-auto mb-3" />
            <p className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">
              {lang === "bn" ? "এই ক্যাটাগরিতে কোনো প্রতিষ্ঠান পাওয়া যায়নি।" : "No places found in this category."}
            </p>
          </div>
        )}

        <div className="mt-6 text-center">
          <Link
            href="/search"
            className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300 bg-emerald-50 px-5 py-2 text-xs font-bold text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300 transition-colors"
          >
            <span>সবগুলো প্রতিষ্ঠান ও তালিকা দেখুন ({stats.total}+ টি)</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>

      {/* 4. BANGLADESH FREE CIVIC APIS LIVE WIDGET */}
      <BdFreeLiveWidget />

      {/* 5. UNIFIED CITY LIVE HUB (NIGHT OWL 24/7 + LIVE TRAFFIC + EMERGENCY 999 + CITIZEN NOTICES + AIRPORT FLIGHTS) */}
      <CityLiveHub />

      {/* 6. PUBLIC REACTION & BEST OF THE CITY SECTION (NO LOGIN REQUIRED) */}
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
    </div>
  );
}
