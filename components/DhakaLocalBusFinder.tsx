// components/DhakaLocalBusFinder.tsx - Modern Dhaka City Local Bus Route & Fare Finder with Capsule Design
"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  Bus,
  MapPin,
  ArrowRight,
  ArrowLeftRight,
  Search,
  GraduationCap,
  X,
  ChevronDown,
  Info,
  Clock,
  Sparkles,
  CheckCircle2,
  Navigation,
  Compass,
  Zap,
  Filter,
} from "lucide-react";
import { DHAKA_BUS_ROUTES, DHAKA_BUS_AREAS, LocalBus } from "@/lib/dhakaCityBusesData";
import { toBnDigit } from "@/lib/bangladeshDateHelper";
import { BusDetailsModal } from "@/components/BusDetailsModal";

interface DhakaLocalBusFinderProps {
  className?: string;
  defaultOrigin?: string;
  defaultDestination?: string;
}

const CATEGORY_CAPSULES = [
  { id: "all", label: "💊 সকল বাস", icon: "🚌" },
  { id: "ac", label: "❄️ এসি বাস (AC)", icon: "❄️" },
  { id: "half_pass", label: "🎓 হাফ পাস বহাল", icon: "🎓" },
  { id: "seating", label: "⚡ সিটিং সার্ভিস", icon: "⚡" },
  { id: "metro", label: "🚇 মেট্রোরেল কানেক্টিং", icon: "🚇" },
  { id: "mirpur", label: "📍 মিরপুর রুট", icon: "📍" },
  { id: "uttara", label: "📍 উত্তরা ও গাজীপুর", icon: "📍" },
  { id: "mohammadpur", label: "📍 মোহাম্মদপুর ও ধানমন্ডি", icon: "📍" },
  { id: "motijheel", label: "📍 মতিঝিল ও পুরান ঢাকা", icon: "📍" },
  { id: "kuril", label: "📍 কুড়িল ও বাড্ডা", icon: "📍" },
  { id: "savar", label: "📍 সাভার ও গাবতলী", icon: "📍" },
];

export function DhakaLocalBusFinder({
  className = "",
  defaultOrigin = "মিরপুর ১০",
  defaultDestination = "মতিঝিল",
}: DhakaLocalBusFinderProps) {
  // Origin & Destination state
  const [busOrigin, setBusOrigin] = useState(defaultOrigin);
  const [busDestination, setBusDestination] = useState(defaultDestination);
  const [busSearchQuery, setBusSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [selectedBusForModal, setSelectedBusForModal] = useState<LocalBus | null>(null);
  const [visibleLimit, setVisibleLimit] = useState(12);

  const POPULAR_AREAS = [
    "জাপান গার্ডেন সিটি",
    "মোহাম্মদপুর",
    "মিরপুর ১০",
    "মিরপুর ১২",
    "ফার্মগেট",
    "মতিঝিল",
    "উত্তরা আজমপুর",
    "শাহবাগ",
    "ধানমন্ডি ২৭",
    "কুড়িল বিশ্বরোড",
    "সদরঘাট",
    "যাত্রাবাড়ী",
    "মহাখালী",
    "গাজীপুর চৌরাস্তা",
    "সাভার",
    "বনানী",
    "বাড্ডা",
  ];

  // Swap Origin and Destination
  const handleSwapStops = () => {
    const temp = busOrigin;
    setBusOrigin(busDestination);
    setBusDestination(temp);
    setVisibleLimit(12);
  };

  // Reset Filters
  const handleResetFilters = () => {
    setBusOrigin("");
    setBusDestination("");
    setBusSearchQuery("");
    setCategoryFilter("all");
    setVisibleLimit(12);
  };

  // Filter Matching Buses
  const matchedBuses = useMemo(() => {
    let list = DHAKA_BUS_ROUTES;

    // 1. Category Capsule Filter
    if (categoryFilter === "ac") {
      list = list.filter((b) => b.serviceTypeBn.includes("AC") || b.serviceTypeBn.includes("শীতাতপ"));
    } else if (categoryFilter === "half_pass") {
      list = list.filter((b) => !b.studentHalfPassBn || b.studentHalfPassBn.includes("হ্যাঁ"));
    } else if (categoryFilter === "seating") {
      list = list.filter((b) => b.serviceTypeBn.includes("সিটিং"));
    } else if (categoryFilter === "metro") {
      list = list.filter((b) =>
        b.stopsBn.some((s) =>
          ["মিরপুর ১২", "মিরপুর ১১", "মিরপুর ১০", "কাজীপাড়া", "শেওড়াপাড়া", "আগারগাঁও", "বিজয় সরণি", "ফার্মগেট", "শাহবাগ", "মতিঝিল", "পল্লবী", "দিয়াবাড়ী"].includes(s)
        )
      );
    } else if (categoryFilter === "mirpur") {
      list = list.filter((b) => b.stopsBn.some((s) => s.includes("মিরপুর") || s.includes("কালশী")));
    } else if (categoryFilter === "uttara") {
      list = list.filter((b) =>
        b.stopsBn.some((s) => s.includes("উত্তরা") || s.includes("বিমানবন্দর") || s.includes("আব্দুল্লাহপুর") || s.includes("টঙ্গী") || s.includes("গাজীপুর"))
      );
    } else if (categoryFilter === "mohammadpur") {
      list = list.filter((b) =>
        b.stopsBn.some((s) => s.includes("মোহাম্মদপুর") || s.includes("ধানমন্ডি") || s.includes("আসাদগেট") || s.includes("সায়েন্সল্যাব") || s.includes("বসিলা"))
      );
    } else if (categoryFilter === "motijheel") {
      list = list.filter((b) =>
        b.stopsBn.some((s) => s.includes("মতিঝিল") || s.includes("সদরঘাট") || s.includes("গুলিস্তান") || s.includes("পল্টন") || s.includes("নয়াবাজার"))
      );
    } else if (categoryFilter === "kuril") {
      list = list.filter((b) =>
        b.stopsBn.some((s) => s.includes("কুড়িল") || s.includes("বাড্ডা") || s.includes("রামপুরা") || s.includes("নতুন বাজার") || s.includes("নর্দা"))
      );
    } else if (categoryFilter === "savar") {
      list = list.filter((b) =>
        b.stopsBn.some((s) => s.includes("সাভার") || s.includes("গাবতলী") || s.includes("হেমায়েতপুর") || s.includes("আমিনবাজার") || s.includes("নবীনগর"))
      );
    }

    // 2. Filter by Origin & Destination if chosen
    if (busOrigin && busDestination && busOrigin !== busDestination) {
      list = list.filter((b) => {
        const routeText = (b.routeViaBn + " " + b.stopsBn.join(" ")).toLowerCase();
        const hasFrom =
          b.stopsBn.some((s) => s.toLowerCase().includes(busOrigin.toLowerCase()) || busOrigin.toLowerCase().includes(s.toLowerCase())) ||
          routeText.includes(busOrigin.toLowerCase());
        const hasTo =
          b.stopsBn.some((s) => s.toLowerCase().includes(busDestination.toLowerCase()) || busDestination.toLowerCase().includes(s.toLowerCase())) ||
          routeText.includes(busDestination.toLowerCase());
        return hasFrom && hasTo;
      });
    } else if (busOrigin) {
      list = list.filter((b) => {
        const routeText = (b.routeViaBn + " " + b.stopsBn.join(" ")).toLowerCase();
        return (
          b.stopsBn.some((s) => s.toLowerCase().includes(busOrigin.toLowerCase()) || busOrigin.toLowerCase().includes(s.toLowerCase())) ||
          routeText.includes(busOrigin.toLowerCase())
        );
      });
    } else if (busDestination) {
      list = list.filter((b) => {
        const routeText = (b.routeViaBn + " " + b.stopsBn.join(" ")).toLowerCase();
        return (
          b.stopsBn.some((s) => s.toLowerCase().includes(busDestination.toLowerCase()) || busDestination.toLowerCase().includes(s.toLowerCase())) ||
          routeText.includes(busDestination.toLowerCase())
        );
      });
    }

    // 3. Filter by text search if user typed anything
    if (busSearchQuery.trim()) {
      const q = busSearchQuery.trim().toLowerCase();
      list = list.filter((b) => {
        const searchPool = (
          b.nameBn +
          " " +
          b.nameEn +
          " " +
          b.originBn +
          " " +
          b.destinationBn +
          " " +
          b.routeViaBn +
          " " +
          b.stopsBn.join(" ")
        ).toLowerCase();
        return searchPool.includes(q);
      });
    }

    return list;
  }, [categoryFilter, busOrigin, busDestination, busSearchQuery]);

  return (
    <div className={`rounded-3xl border border-zinc-200 dark:border-zinc-800 p-4 sm:p-6 bg-zinc-50/80 dark:bg-zinc-900/90 space-y-5 shadow-sm ${className}`}>
      {/* 1. Title & Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-2xl bg-gradient-to-tr from-sky-600 to-indigo-600 text-white flex items-center justify-center shadow-md shrink-0">
            <Bus className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-black text-base sm:text-lg text-zinc-900 dark:text-white">
                ঢাকা লোকাল বাস রুট, স্টপেজ ও লাইভ ভাড়া গাইড
              </h3>
              <span className="text-[10px] font-black bg-sky-500/15 text-sky-700 dark:text-sky-300 px-2 py-0.5 rounded-full border border-sky-500/30">
                ১০১+ বাস
              </span>
            </div>
            <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
              ঢাকা শহরের ১৫০+ এলাকা, প্রতিটি বাসের আসল ভাড়া, স্টপেজ ও সম্পূর্ণ রুট নির্দেশিকা
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-800 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-950/80 px-3 py-1 rounded-full shadow-2xs border border-emerald-300/60 dark:border-emerald-800">
            <GraduationCap className="h-3.5 w-3.5" />
            <span>শিক্ষার্থীদের ৫০% হাফ পাস বহাল</span>
          </span>
          <Link
            href="/buses"
            className="text-xs font-bold text-sky-600 dark:text-sky-400 hover:underline flex items-center gap-1"
          >
            <span>আন্তঃজেলা বাস</span>
            <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      </div>

      {/* 2. Origin & Destination Dropdowns with Swap Button */}
      <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-2.5">
        {/* Origin */}
        <div className="rounded-2xl border border-zinc-250 dark:border-zinc-700 bg-white dark:bg-zinc-800 p-3 space-y-1 shadow-2xs focus-within:border-emerald-500 transition-colors">
          <label className="text-[10px] font-black uppercase text-emerald-700 dark:text-emerald-400 flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5 text-emerald-600" />
            <span>কোথা থেকে (Origin):</span>
          </label>
          <select
            value={busOrigin}
            onChange={(e) => {
              setBusOrigin(e.target.value);
              setVisibleLimit(12);
            }}
            className="w-full bg-transparent text-xs font-bold text-zinc-900 dark:text-zinc-100 focus:outline-none cursor-pointer"
          >
            <option value="">-- যে কোনো এলাকা থেকে --</option>
            {DHAKA_BUS_AREAS.map((stop) => (
              <option key={`from-${stop}`} value={stop} className="text-zinc-900 dark:text-zinc-900">
                {stop}
              </option>
            ))}
          </select>
        </div>

        {/* Swap Button */}
        <button
          type="button"
          onClick={handleSwapStops}
          title="দিক পরিবর্তন করুন (Swap)"
          className="mx-auto p-2.5 rounded-2xl border border-zinc-250 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-sky-50 dark:hover:bg-zinc-700 hover:text-sky-600 transition-all shadow-2xs cursor-pointer hover:scale-105 active:scale-95"
        >
          <ArrowLeftRight className="h-4 w-4" />
        </button>

        {/* Destination */}
        <div className="rounded-2xl border border-zinc-250 dark:border-zinc-700 bg-white dark:bg-zinc-800 p-3 space-y-1 shadow-2xs focus-within:border-rose-500 transition-colors">
          <label className="text-[10px] font-black uppercase text-rose-700 dark:text-rose-400 flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5 text-rose-600" />
            <span>কোথায় যাবেন (Destination):</span>
          </label>
          <select
            value={busDestination}
            onChange={(e) => {
              setBusDestination(e.target.value);
              setVisibleLimit(12);
            }}
            className="w-full bg-transparent text-xs font-bold text-zinc-900 dark:text-zinc-100 focus:outline-none cursor-pointer"
          >
            <option value="">-- যে কোনো গন্তব্যে --</option>
            {DHAKA_BUS_AREAS.map((stop) => (
              <option key={`to-${stop}`} value={stop} className="text-zinc-900 dark:text-zinc-900">
                {stop}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* 3. Popular Areas Quick Pills */}
      <div className="space-y-1.5">
        <span className="text-[10px] font-bold text-zinc-500 dark:text-zinc-400 block">
          জনপ্রিয় এলাকা (১-ক্লিক ফিল্টার):
        </span>
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {POPULAR_AREAS.map((area) => {
            const isSelected = busOrigin === area || busDestination === area;
            return (
              <button
                key={area}
                type="button"
                onClick={() => {
                  if (!busOrigin || busOrigin === area) {
                    setBusOrigin(area);
                  } else {
                    setBusDestination(area);
                  }
                  setVisibleLimit(12);
                }}
                className={`px-2.5 py-1 rounded-full text-[11px] font-bold whitespace-nowrap transition-all cursor-pointer ${
                  isSelected
                    ? "bg-sky-600 text-white shadow-xs"
                    : "bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700 hover:bg-sky-50 dark:hover:bg-zinc-750 hover:text-sky-600"
                }`}
              >
                {area}
              </button>
            );
          })}
        </div>
      </div>

      {/* 4. Bus Name / Route Search Bar */}
      <div className="relative">
        <Search className="absolute left-3.5 top-3 h-4 w-4 text-zinc-400" />
        <input
          type="text"
          placeholder="বাসের নাম বা এলাকা লিখে খুঁজুন (যেমন: রাইদা, বিকাশ, অনাবিল, বিহঙ্গ, শিকড়, প্রজাপতি, দেওয়ান, ভিআইপি ২৭, বাড্ডা, উত্তরা)..."
          value={busSearchQuery}
          onChange={(e) => {
            setBusSearchQuery(e.target.value);
            setVisibleLimit(12);
          }}
          className="w-full pl-10 pr-9 py-2.5 rounded-2xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-xs font-semibold text-zinc-900 dark:text-white placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-sky-500 shadow-2xs"
        />
        {busSearchQuery && (
          <button
            onClick={() => setBusSearchQuery("")}
            className="absolute right-3 top-2.5 p-0.5 rounded-full text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* 5. Modern Category Filter Capsules */}
      <div className="space-y-1.5 pt-1">
        <div className="flex items-center justify-between text-xs">
          <span className="font-black text-zinc-700 dark:text-zinc-300 flex items-center gap-1.5">
            <Filter className="h-3.5 w-3.5 text-sky-500" />
            <span>ক্যাটেগরি ও জোন ক্যাপসুল:</span>
          </span>
          <span className="text-[11px] font-mono text-zinc-400">
            {toBnDigit(matchedBuses.length)}টি বাস সক্রিয়
          </span>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {CATEGORY_CAPSULES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                setCategoryFilter(cat.id);
                setVisibleLimit(12);
              }}
              className={`px-3 py-1.5 rounded-full text-xs font-black whitespace-nowrap transition-all cursor-pointer flex items-center gap-1 shadow-2xs ${
                categoryFilter === cat.id
                  ? "bg-sky-600 text-white ring-2 ring-sky-500/30 scale-102"
                  : "bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-250 dark:border-zinc-700 hover:bg-sky-50 dark:hover:bg-zinc-750 hover:text-sky-600"
              }`}
            >
              <span>{cat.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* 6. Active Filter Indicators & Reset */}
      <div className="flex items-center justify-between text-xs pt-1 border-t border-zinc-200 dark:border-zinc-800">
        <span className="font-bold text-zinc-700 dark:text-zinc-300 flex items-center gap-1.5 flex-wrap">
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>
            {matchedBuses.length > 0
              ? `${toBnDigit(matchedBuses.length)}টি বাস পাওয়া গেছে`
              : "কোনো সরাসরি বাস পাওয়া যায়নি"}
          </span>
          {(busOrigin || busDestination || busSearchQuery || categoryFilter !== "all") && (
            <span className="text-zinc-500 font-normal">
              ({busOrigin || "সকল এলাকা"} {busDestination ? `➔ ${busDestination}` : ""} {busSearchQuery ? `• "${busSearchQuery}"` : ""})
            </span>
          )}
        </span>

        {(busOrigin || busDestination || busSearchQuery || categoryFilter !== "all") && (
          <button
            type="button"
            onClick={handleResetFilters}
            className="text-[11px] font-bold text-rose-600 dark:text-rose-400 hover:underline cursor-pointer"
          >
            ফিল্টার রিসেট করুন
          </button>
        )}
      </div>

      {/* 7. 💊 QUICK CLICKABLE BUS CAPSULES CLOUD */}
      {matchedBuses.length > 0 && (
        <div className="rounded-3xl bg-white dark:bg-zinc-850 p-4 border border-sky-200/90 dark:border-sky-900/60 shadow-xs space-y-2.5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs">
            <span className="font-black text-sky-900 dark:text-sky-200 flex items-center gap-1.5 flex-wrap">
              <span className="text-base">💊</span>
              <span>
                {busOrigin || busDestination || busSearchQuery
                  ? `${busOrigin || busDestination || busSearchQuery} রুটের সকল বাসের ক্যাপসুল:`
                  : "ঢাকার সকল বাসের কুইক ক্যাপসুল (ক্লিক করে স্টপেজ ও সম্পূর্ণ বিবরণ দেখুন):"}
              </span>
              <span className="text-[11px] font-mono bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300 px-2 py-0.5 rounded-full font-bold">
                {toBnDigit(matchedBuses.length)}টি
              </span>
            </span>
            <span className="text-[10px] text-zinc-400 font-medium">
              👉 যেকোনো বাসে ট্যাপ করুন
            </span>
          </div>

          {/* Interactive Clickable Bus Capsules */}
          <div className="flex flex-wrap gap-2 pt-1 max-h-56 overflow-y-auto pr-1">
            {matchedBuses.map((bus) => (
              <button
                key={`capsule-${bus.id}`}
                type="button"
                onClick={() => setSelectedBusForModal(bus)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-black bg-gradient-to-r from-sky-50 to-indigo-50 hover:from-sky-100 hover:to-indigo-100 dark:from-zinc-800 dark:to-zinc-750 text-sky-950 dark:text-sky-200 border border-sky-300/80 dark:border-sky-700/80 hover:border-sky-500 shadow-2xs hover:shadow-xs hover:scale-105 active:scale-95 transition-all cursor-pointer group"
                title={`${bus.nameBn} - সম্পূর্ণ রুট ও স্টপেজ দেখতে ক্লিক করুন`}
              >
                <span className={`h-2 w-2 rounded-full ${bus.colorClass ? bus.colorClass.split(" ")[0] : "bg-sky-500"} shrink-0`} />
                <span>{bus.nameBn}</span>
                <span className="text-[10px] text-sky-700 dark:text-sky-400 font-mono font-normal">
                  ({bus.fareMinMaxBn})
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 8. 🚀 MODERN CAPSULE DIRECTORY (Replaces the old clunky 2-column cards) */}
      <div className="space-y-3 pt-2">
        <div className="flex items-center justify-between">
          <h4 className="text-xs font-black text-zinc-600 dark:text-zinc-300 uppercase tracking-wider flex items-center gap-1.5">
            <Compass className="h-3.5 w-3.5 text-sky-500" />
            <span>বাস নির্দেশিকা ও বিস্তারিত ক্যাপসুল কার্ড</span>
          </h4>
          <span className="text-[11px] text-zinc-400">
            দেখাচ্ছে ১ – {toBnDigit(Math.min(visibleLimit, matchedBuses.length))} (মোট {toBnDigit(matchedBuses.length)}টি)
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {matchedBuses.slice(0, visibleLimit).map((bus) => (
            <div
              key={bus.id}
              onClick={() => setSelectedBusForModal(bus)}
              className="group rounded-3xl border border-zinc-200/90 dark:border-zinc-800 bg-white/95 dark:bg-zinc-900/95 p-4 sm:p-5 shadow-xs hover:shadow-xl hover:border-sky-500/80 transition-all duration-300 cursor-pointer flex flex-col justify-between space-y-3.5 relative overflow-hidden"
            >
              {/* Subtle accent hover line */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-sky-500 via-indigo-500 to-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity" />

              <div>
                {/* 1. Brand Pill + Fare Pill */}
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800 border border-zinc-200/80 dark:border-zinc-700/80 group-hover:border-sky-400/60 transition-colors">
                    <span className={`h-2.5 w-2.5 rounded-full ${bus.colorClass ? bus.colorClass.split(" ")[0] : "bg-sky-500"} shrink-0 shadow-xs animate-pulse`} />
                    <span className="font-black text-xs sm:text-sm text-zinc-900 dark:text-white">
                      {bus.nameBn}
                    </span>
                    <span className="text-[10px] text-zinc-400 font-medium hidden sm:inline">
                      ({bus.nameEn})
                    </span>
                  </div>

                  <div className="inline-flex items-center gap-1.5">
                    {bus.serviceTypeBn.includes("AC") || bus.serviceTypeBn.includes("শীতাতপ") ? (
                      <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-cyan-100 text-cyan-900 dark:bg-cyan-950 dark:text-cyan-300 border border-cyan-300/50">
                        ❄️ এসি
                      </span>
                    ) : null}
                    <span className="text-xs font-black font-mono bg-emerald-100 text-emerald-900 dark:bg-emerald-950/80 dark:text-emerald-300 px-3 py-1 rounded-full border border-emerald-300/60 dark:border-emerald-800 shadow-2xs">
                      ভাড়া: {bus.fareMinMaxBn}
                    </span>
                  </div>
                </div>

                {/* 2. Modern Journey Corridor Capsules (Origin ➔ Destination) */}
                <div className="mt-3 flex items-center gap-2 flex-wrap p-2.5 rounded-2xl bg-zinc-50 dark:bg-zinc-850/60 border border-zinc-150 dark:border-zinc-800">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-white dark:bg-zinc-800 text-emerald-700 dark:text-emerald-300 text-xs font-bold border border-emerald-200/60 dark:border-emerald-800 shadow-2xs">
                    <MapPin className="h-3 w-3 text-emerald-600 shrink-0" />
                    <span className="truncate max-w-[130px] sm:max-w-none">{bus.originBn}</span>
                  </div>

                  <span className="text-zinc-400 text-xs font-black">➔</span>

                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-white dark:bg-zinc-800 text-rose-700 dark:text-rose-300 text-xs font-bold border border-rose-200/60 dark:border-rose-800 shadow-2xs">
                    <span className="h-2 w-2 rounded-full bg-rose-500 shrink-0" />
                    <span className="truncate max-w-[130px] sm:max-w-none">{bus.destinationBn}</span>
                  </div>
                </div>

                {/* 3. Sequential Route Stop Capsules */}
                <div className="mt-2.5 space-y-1">
                  <div className="flex items-center justify-between text-[10px] text-zinc-400 font-bold">
                    <span>প্রধান স্টপেজ সমূহ:</span>
                    <span className="font-mono text-zinc-500">{toBnDigit(bus.stopsBn.length)}টি স্টপ</span>
                  </div>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {bus.stopsBn.slice(0, 5).map((stop, sIdx) => (
                      <React.Fragment key={`${bus.id}-stop-${sIdx}`}>
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200/60 dark:border-zinc-700">
                          {stop}
                        </span>
                        {sIdx < Math.min(4, bus.stopsBn.length - 1) && (
                          <span className="text-[9px] text-zinc-300 dark:text-zinc-600">›</span>
                        )}
                      </React.Fragment>
                    ))}
                    {bus.stopsBn.length > 5 && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-lg bg-sky-50 dark:bg-sky-950 text-sky-700 dark:text-sky-300 border border-sky-200 dark:border-sky-800">
                        +{toBnDigit(bus.stopsBn.length - 5)}টি স্টপ
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* 4. Footer Feature Badges & Action Pill */}
              <div className="pt-2.5 border-t border-zinc-150 dark:border-zinc-800 flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-full border border-emerald-200/60 dark:border-emerald-800">
                    <GraduationCap className="h-3 w-3" />
                    <span>হাফ পাস বহাল</span>
                  </span>

                  {bus.frequencyBn && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-zinc-500 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 rounded-full hidden sm:inline-flex">
                      <Clock className="h-3 w-3 text-amber-500" />
                      <span>{bus.frequencyBn.replace(" অন্তর", "")}</span>
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  className="inline-flex items-center gap-1 text-xs font-black text-sky-600 dark:text-sky-400 group-hover:text-sky-700 dark:group-hover:text-sky-300 group-hover:translate-x-1 transition-all"
                >
                  <span>স্টপেজ ও শিডিউল</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 9. Show More Buses Button if matching count exceeds limit */}
      {matchedBuses.length > visibleLimit && (
        <div className="pt-2 text-center">
          <button
            type="button"
            onClick={() => setVisibleLimit((prev) => prev + 12)}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-black bg-white dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 hover:bg-sky-50 dark:hover:bg-zinc-750 hover:text-sky-600 dark:hover:text-sky-400 border border-zinc-250 dark:border-zinc-700 transition-all cursor-pointer shadow-sm hover:scale-105 active:scale-95"
          >
            <span>আরো {toBnDigit(matchedBuses.length - visibleLimit)}টি বাসের ক্যাপসুল দেখুন</span>
            <ChevronDown className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* 10. Floating Bus Details Modal */}
      <BusDetailsModal
        bus={selectedBusForModal}
        onClose={() => setSelectedBusForModal(null)}
        userOrigin={busOrigin}
        userDestination={busDestination}
      />
    </div>
  );
}
