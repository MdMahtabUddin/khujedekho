// app/tourist-places/page.tsx - Comprehensive Tourist Places Directory & Sightseeing Guide
"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import {
  BANGLADESH_TOURIST_PLACES,
  TOURIST_DIVISIONS,
  TOURIST_CATEGORIES,
  TouristPlace,
} from "@/lib/touristPlacesData";
import {
  Compass,
  MapPin,
  Clock,
  PhoneCall,
  Search,
  ArrowLeft,
  Calendar,
  Sparkles,
  Ticket,
  Navigation,
  ShieldCheck,
  ChevronRight,
  ExternalLink,
  Car,
  Palmtree,
  Mountain,
  Waves,
  Building,
  HeartHandshake,
} from "lucide-react";

export default function TouristPlacesPage() {
  const { lang } = useLanguage();
  const [selectedDivision, setSelectedDivision] = useState<string>("all");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [search, setSearch] = useState<string>("");

  const filteredPlaces = useMemo(() => {
    return BANGLADESH_TOURIST_PLACES.filter((p) => {
      if (selectedDivision !== "all" && p.divisionId !== selectedDivision) {
        return false;
      }
      if (selectedCategory !== "all") {
        if (selectedCategory === "nature" && !p.categoryBn.includes("পাহাড়")) return false;
        if (selectedCategory === "beach" && !p.categoryBn.includes("সমুদ্র") && !p.categoryBn.includes("দ্বীপ")) return false;
        if (selectedCategory === "water" && !p.categoryBn.includes("হাওর") && !p.categoryBn.includes("জলপ্রপাত")) return false;
        if (selectedCategory === "heritage" && !p.categoryBn.includes("ঐতিহাসিক") && !p.categoryBn.includes("দুর্গ")) return false;
        if (selectedCategory === "tea" && !p.categoryBn.includes("চা বাগান") && !p.categoryBn.includes("প্রকৃতি")) return false;
        if (selectedCategory === "spiritual" && !p.categoryBn.includes("মাজার") && !p.categoryBn.includes("তীর্থ")) return false;
      }
      if (search.trim()) {
        const q = search.toLowerCase().trim();
        const matches =
          p.nameBn.toLowerCase().includes(q) ||
          p.nameEn.toLowerCase().includes(q) ||
          p.districtBn.toLowerCase().includes(q) ||
          p.districtEn.toLowerCase().includes(q) ||
          p.famousForBn.toLowerCase().includes(q) ||
          p.specialtyBn.toLowerCase().includes(q) ||
          p.divisionBn.toLowerCase().includes(q);
        if (!matches) return false;
      }
      return true;
    });
  }, [selectedDivision, selectedCategory, search]);

  // Structured Data (JSON-LD) for Search Engine Top Ranking
  const jsonLdData = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "বাংলাদেশের সেরা দর্শনীয় স্থান ও পর্যটন আকর্ষণ তালিকা",
    description: "ঢাকা, চট্টগ্রাম ও সিলেট বিভাগের জনপ্রিয় দর্শনীয় স্থান, সময়সূচি, টিকেট ফি ও জরুরি গাইড।",
    itemListElement: BANGLADESH_TOURIST_PLACES.slice(0, 15).map((place, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "TouristAttraction",
        name: place.nameBn,
        alternateName: place.nameEn,
        description: place.famousForBn,
        address: {
          "@type": "PostalAddress",
          addressLocality: place.districtBn,
          addressRegion: place.divisionBn,
          addressCountry: "BD",
        },
        telephone: place.emergencyPhone,
      },
    })),
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "রাতারগুল সোয়াম্প ফরেস্ট ভ্রমণের সেরা সময় কখন?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "রাতারগুল মিঠাপানির বনে ভ্রমণের সেরা সময় জুলাই থেকে অক্টোবর (বর্ষাকাল)। বর্ষাকালে হিজল-করচ গাছগুলো জলে নিমজ্জিত হয়ে আসল রূপ ধারণ করে।",
        },
      },
      {
        "@type": "Question",
        name: "সাজেক ভ্যালি যাওয়ার নিয়ম ও সময়সূচি কি?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "খাগড়াছড়ি দীঘিনালা থেকে বাংলাদেশ সেনাবাহিনীর বিশেষ এসকর্ট নিয়ে সাজেক ভ্যালিতে পৌঁছাতে হয়। এসকর্ট প্রতিদিন সকাল ১০:০০ এবং বিকাল ৩:০০ টায় ছাড়ে।",
        },
      },
      {
        "@type": "Question",
        name: "লালবাগ কেল্লা কবে কবে বন্ধ থাকে?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "লালবাগ কেল্লা প্রতি রবিবার পূর্ণদিবস এবং প্রতি সোমবার দুপুর ২:০০ টা পর্যন্ত সাপ্তাহিক বন্ধ থাকে। অন্যান্য দিন সকাল ৯:০০/১০:০০ টা থেকে বিকাল ৫:০০/৬:০০ টা পর্যন্ত খোলা থাকে।",
        },
      },
      {
        "@type": "Question",
        name: "টাঙ্গুয়ার হাওরে হাউসবোট ভাড়ার খরচ কত?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "সুনামগঞ্জের তাহিরপুর থেকে টাঙ্গুয়ার হাওরে ২ দিন ১ রাতের হাউসবোট প্যাকেজে জনপ্রতি ৬,০০০ থেকে ১০,০০০ টাকা খরচ হয়, যার মধ্যে খাবার ও দর্শন অন্তর্ভুক্ত।",
        },
      },
    ],
  };

  return (
    <div className="min-h-screen bg-zinc-50 pb-20 dark:bg-zinc-950 font-sans">
      {/* Schema.org Injections */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Header Banner */}
      <div className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-500 hover:text-emerald-700 dark:text-zinc-400 mb-2 transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{lang === "bn" ? "মূল পাতায় ফিরুন" : "Back to Home"}</span>
          </Link>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-600 text-white shadow-xs">
                <Palmtree className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-zinc-100">
                  {lang === "bn"
                    ? "বাংলাদেশের দর্শনীয় স্থান ও পর্যটন গাইড"
                    : "Bangladesh Tourist Places & Travel Directory"}
                </h1>
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-0.5">
                  ঢাকা, চট্টগ্রাম ও সিলেট বিভাগের পর্যটন আকর্ষণ, দর্শনের সময়, টিকেট মূল্য ও রুট ডিরেক্টরি।
                </p>
              </div>
            </div>

            {/* Cross Links to Emergency Hubs */}
            <div className="flex items-center gap-2">
              <Link
                href="/hospitals"
                className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-bold text-rose-800 hover:bg-rose-100 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-300"
              >
                <span>🏥 সরকারি হাসপাতাল</span>
              </Link>
              <Link
                href="/market-holidays"
                className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-3 py-2 text-xs font-bold text-indigo-800 hover:bg-indigo-100 dark:border-indigo-900/60 dark:bg-indigo-950/40 dark:text-indigo-300"
              >
                <span>🛍️ মার্কেট ছুটির দিন</span>
              </Link>
            </div>
          </div>

          {/* Quick Notice Banner */}
          <div className="mt-5 rounded-2xl bg-teal-50 border border-teal-200/80 p-3 text-xs text-teal-900 dark:bg-teal-950/40 dark:text-teal-200 dark:border-teal-900 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-teal-600 dark:text-teal-400 shrink-0" />
              <span>
                <strong>ভ্রমণ টিপস:</strong> যেকোনো পর্যটন স্পটে যাওয়ার আগে সময়সূচি, সাপ্তাহিক বন্ধের দিন এবং নিকটবর্তী থানা/হাসপাতালের ফোন নম্বর সংরক্ষণ করুন।
              </span>
            </div>
            <span className="hidden sm:inline-flex rounded-full bg-teal-200/70 dark:bg-teal-900 px-2.5 py-0.5 text-[11px] font-bold">
              সরাসরি কল ও ম্যাপস
            </span>
          </div>

          {/* Search & Filters Bar */}
          <div className="mt-6 space-y-3">
            {/* Search Input */}
            <div className="relative w-full max-w-lg">
              <Search className="absolute left-3.5 top-3 h-4 w-4 text-zinc-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="স্পটের নাম, জেলা, বিভাগ বা আকর্ষণ খুঁজুন (যেমন: সাজেক, রাতারগুল, লালবাগ)..."
                className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 py-2.5 pl-10 pr-4 text-xs font-bold text-zinc-900 placeholder:text-zinc-400 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white focus:outline-hidden"
              />
            </div>

            {/* Division Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-1">
              {TOURIST_DIVISIONS.map((div) => (
                <button
                  key={div.id}
                  onClick={() => setSelectedDivision(div.id)}
                  className={`rounded-xl px-3.5 py-1.5 text-xs font-bold whitespace-nowrap transition-colors ${
                    selectedDivision === div.id
                      ? "bg-teal-600 text-white shadow-xs"
                      : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300"
                  }`}
                >
                  {div.label}
                </button>
              ))}
            </div>

            {/* Category Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-1">
              {TOURIST_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-bold whitespace-nowrap transition-colors ${
                    selectedCategory === cat.id
                      ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 shadow-xs"
                      : "bg-white border border-zinc-200 text-zinc-700 hover:bg-zinc-50 dark:bg-zinc-800/80 dark:border-zinc-700 dark:text-zinc-300"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content List */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-black text-zinc-900 dark:text-zinc-100">
            {filteredPlaces.length} টি দর্শনীয় স্থান পাওয়া গেছে
          </h2>
          <span className="text-xs text-zinc-500 font-bold">
            হালনাগাদ ভ্রমণ নির্দেশিকা
          </span>
        </div>

        {/* Tourist Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredPlaces.map((place) => (
            <div
              key={place.id}
              className="rounded-3xl border border-zinc-200/90 bg-white p-5 shadow-xs flex flex-col justify-between space-y-4 dark:border-zinc-800 dark:bg-zinc-900 transition-all hover:shadow-md"
            >
              <div>
                {/* Card Top: Badges & District */}
                <div className="flex items-center justify-between border-b border-zinc-100 pb-3 dark:border-zinc-800">
                  <div className="flex items-center gap-1.5 text-xs font-black text-zinc-700 dark:text-zinc-300">
                    <MapPin className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />
                    <span>{place.districtBn}, {place.divisionBn}</span>
                  </div>

                  <span className="rounded-full bg-teal-50 border border-teal-200/80 px-2.5 py-0.5 text-[10px] font-black text-teal-700 dark:bg-teal-950/60 dark:text-teal-300 dark:border-teal-800">
                    {place.badgeBn || place.categoryBn}
                  </span>
                </div>

                {/* Name */}
                <div className="mt-3">
                  <h3 className="text-lg font-black text-zinc-900 dark:text-zinc-100">
                    {place.nameBn}
                  </h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 font-medium">
                    {place.nameEn}
                  </p>
                </div>

                {/* Famous For & Specialty */}
                <div className="mt-3 space-y-1.5 text-xs text-zinc-600 dark:text-zinc-400">
                  <p>
                    🌟 <strong>মূল আকর্ষণ:</strong> {place.famousForBn}
                  </p>
                  <p className="text-[11px] text-teal-800 dark:text-teal-300 font-semibold">
                    ✨ <strong>বিশেষত্ব:</strong> {place.specialtyBn}
                  </p>
                </div>

                {/* Best Time & Ticket Fee */}
                <div className="mt-3 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 p-3 space-y-1.5 border border-zinc-200/60 dark:border-zinc-800 text-xs">
                  <div className="flex items-center gap-1.5 text-zinc-700 dark:text-zinc-300">
                    <Calendar className="h-3.5 w-3.5 text-indigo-600 shrink-0" />
                    <span><strong>ভ্রমণের সেরা সময়:</strong> {place.bestTimeToVisitBn}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-zinc-700 dark:text-zinc-300">
                    <Ticket className="h-3.5 w-3.5 text-amber-600 shrink-0" />
                    <span><strong>প্রবেশ ফি:</strong> {place.entryFeeBn}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-zinc-700 dark:text-zinc-300">
                    <Clock className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                    <span><strong>সময়সূচি:</strong> {place.timingsBn}</span>
                  </div>
                </div>

                {/* How to Reach */}
                <div className="mt-3 text-xs text-zinc-600 dark:text-zinc-400">
                  <p className="flex items-start gap-1.5">
                    <Car className="h-3.5 w-3.5 text-zinc-400 shrink-0 mt-0.5" />
                    <span><strong>যাতায়াত:</strong> {place.howToReachBn}</span>
                  </p>
                </div>
              </div>

              {/* Bottom Actions: Call Police/Emergency & Google Maps */}
              <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 space-y-2">
                <div className="flex items-center justify-between text-[11px] text-zinc-500 dark:text-zinc-400 font-medium">
                  <span>নিরাপত্তা: {place.emergencyNearbyBn}</span>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={`tel:${place.policePhone || place.emergencyPhone || "999"}`}
                    className="inline-flex items-center justify-center gap-1.5 flex-1 rounded-xl bg-rose-600 hover:bg-rose-700 text-white py-2 px-3 text-xs font-bold transition-all shadow-xs active:scale-95"
                  >
                    <PhoneCall className="h-3.5 w-3.5" />
                    <span>জরুরি কল</span>
                  </a>

                  <a
                    href={place.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 flex-1 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-200 py-2 px-3 text-xs font-bold transition-all active:scale-95"
                  >
                    <Navigation className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />
                    <span>গুগল ম্যাপস</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
