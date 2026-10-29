// components/DhakaLocalBusFinder.tsx - Modern Compact Dhaka Bus Finder with Interactive Stoppage-to-Stoppage Fare Calculator
"use client";

import React, { useState, useMemo, useEffect } from "react";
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
  Filter,
  Copy,
  Check,
  ExternalLink,
  ShieldCheck,
  Timer,
  Ticket,
  Coins,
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
  { id: "all", label: "💊 সকল বাস" },
  { id: "ac", label: "❄️ এসি বাস (AC)" },
  { id: "half_pass", label: "🎓 হাফ পাস বহাল" },
  { id: "seating", label: "⚡ সিটিং সার্ভিস" },
  { id: "metro", label: "🚇 মেট্রোরেল কানেক্টিং" },
  { id: "mirpur", label: "📍 মিরপুর রুট" },
  { id: "uttara", label: "📍 উত্তরা ও গাজীপুর" },
  { id: "mohammadpur", label: "📍 মোহাম্মদপুর ও ধানমন্ডি" },
  { id: "motijheel", label: "📍 মতিঝিল ও পুরান ঢাকা" },
  { id: "kuril", label: "📍 কুড়িল ও বাড্ডা" },
  { id: "savar", label: "📍 সাভার ও গাবতলী" },
];

// Helper to calculate realistic stoppage-to-stoppage fare based on BRTA rules
function calculateStopToStopFare(bus: LocalBus, fromStop: string, toStop: string): {
  fare: number;
  halfFare: number;
  stopsCount: number;
} {
  const stops = bus.stopsBn;
  const i = stops.findIndex(
    (s) => s.toLowerCase().includes(fromStop.toLowerCase()) || fromStop.toLowerCase().includes(s.toLowerCase())
  );
  const j = stops.findIndex(
    (s) => s.toLowerCase().includes(toStop.toLowerCase()) || toStop.toLowerCase().includes(s.toLowerCase())
  );

  const nums = bus.fareMinMaxBn.match(/\d+/g);
  let minFare = 10;
  let maxFare = 45;
  if (nums && nums.length >= 2) {
    minFare = parseInt(nums[0], 10);
    maxFare = parseInt(nums[1], 10);
  } else if (nums && nums.length === 1) {
    minFare = parseInt(nums[0], 10);
    maxFare = minFare;
  }

  if (i === -1 || j === -1 || i === j) {
    return { fare: minFare, halfFare: Math.max(10, Math.floor(minFare / 2)), stopsCount: 1 };
  }

  const diff = Math.abs(j - i);
  const totalStops = Math.max(1, stops.length - 1);
  const ratio = Math.min(1, diff / totalStops);

  let rawFare = minFare + ratio * (maxFare - minFare);
  let fare = Math.round(rawFare / 5) * 5;
  if (fare < minFare) fare = minFare;
  if (fare > maxFare) fare = maxFare;

  let halfFare = Math.max(10, Math.ceil(fare / 2 / 5) * 5);
  if (halfFare > fare) halfFare = fare;

  return { fare, halfFare, stopsCount: diff };
}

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

  // Selected Bus for Details (Opens ONLY when user clicks on a bus name; before that, info does not show)
  const [activeBus, setActiveBus] = useState<LocalBus | null>(null);
  const [selectedBusForModal, setSelectedBusForModal] = useState<LocalBus | null>(null);
  const [copiedBusId, setCopiedBusId] = useState<string | null>(null);

  // Stoppage-to-Stoppage Interactive Fare State
  const [calcBoardingStop, setCalcBoardingStop] = useState<string>("");
  const [calcDroppingStop, setCalcDroppingStop] = useState<string>("");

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

  // Whenever activeBus changes, initialize the calculation stops
  useEffect(() => {
    if (activeBus && activeBus.stopsBn.length > 0) {
      setCalcBoardingStop(activeBus.stopsBn[0]);
      setCalcDroppingStop(activeBus.stopsBn[activeBus.stopsBn.length - 1]);
    }
  }, [activeBus]);

  // Swap Origin and Destination
  const handleSwapStops = () => {
    const temp = busOrigin;
    setBusOrigin(busDestination);
    setBusDestination(temp);
  };

  // Reset Filters
  const handleResetFilters = () => {
    setBusOrigin("");
    setBusDestination("");
    setBusSearchQuery("");
    setCategoryFilter("all");
    setActiveBus(null);
  };

  // Copy Bus Details to Clipboard
  const handleCopyBusRoute = async (bus: LocalBus) => {
    const textToCopy = `🚌 ${bus.nameBn} (${bus.nameEn})\n📍 রুট: ${bus.originBn} ➔ ${bus.destinationBn}\n💰 ভাড়া: ${bus.fareMinMaxBn}\n🕒 সময়: ${bus.operatingHoursBn || "সকাল ০৫:৩০ – রাত ১১:০০"}\n🎓 হাফ পাস: ${bus.studentHalfPassBn || "হ্যাঁ (৫০% বহাল)"}\n🛑 সকল স্টপেজ:\n${bus.stopsBn.map((s, idx) => `${toBnDigit(idx + 1)}. ${s}`).join(" ➔ ")}\n\nতথ্যসূত্র: খুঁজে দেখো (https://khujedekho.vercel.app)`;

    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(textToCopy);
      }
      setCopiedBusId(bus.id);
      setTimeout(() => setCopiedBusId(null), 2500);
    } catch (e) {
      console.error("Failed to copy:", e);
    }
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

  // Active Live Fare between currently selected Boarding and Dropping stops
  const currentFareInfo = useMemo(() => {
    if (!activeBus) return null;
    const b = calcBoardingStop || activeBus.stopsBn[0] || activeBus.originBn;
    const d = calcDroppingStop || activeBus.stopsBn[activeBus.stopsBn.length - 1] || activeBus.destinationBn;
    return calculateStopToStopFare(activeBus, b, d);
  }, [activeBus, calcBoardingStop, calcDroppingStop]);

  return (
    <div className={`rounded-3xl border border-zinc-200 dark:border-zinc-800 p-4 sm:p-5 bg-zinc-50/80 dark:bg-zinc-900/90 space-y-4 shadow-xs ${className}`}>
      {/* 1. Compact Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-sky-600 to-indigo-600 text-white flex items-center justify-center shadow-xs shrink-0">
            <Bus className="h-4.5 w-4.5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-black text-sm sm:text-base text-zinc-900 dark:text-white">
                ঢাকা লোকাল বাস রুট, স্টপেজ ও লাইভ ভাড়া ফাইন্ডার
              </h3>
              <span className="text-[10px] font-black bg-sky-500/15 text-sky-700 dark:text-sky-300 px-2 py-0.2 rounded-full border border-sky-500/30">
                ১০১+ চলমান বাস
              </span>
            </div>
            <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
              ঢাকার সকল রুটের বাস, প্রতিটি স্টপের দূরত্ব ও স্টপেজ টু স্টপেজ সঠিক ভাড়া
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-800 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-950/80 px-2.5 py-0.5 rounded-full border border-emerald-300/60 dark:border-emerald-800">
            <GraduationCap className="h-3 w-3" />
            <span>শিক্ষার্থী হাফ পাস বহাল</span>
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

      {/* 2. Compact Origin & Destination Selectors */}
      <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-2">
        {/* Origin */}
        <div className="rounded-xl border border-zinc-250 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-3 py-2 space-y-0.5 shadow-2xs focus-within:border-emerald-500 transition-colors">
          <label className="text-[9px] font-black uppercase text-emerald-700 dark:text-emerald-400 flex items-center gap-1">
            <MapPin className="h-3 w-3 text-emerald-600" />
            <span>কোথা থেকে (উঠা):</span>
          </label>
          <select
            value={busOrigin}
            onChange={(e) => {
              setBusOrigin(e.target.value);
              setActiveBus(null);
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
          title="দিক পরিবর্তন করুন"
          className="mx-auto p-2 rounded-xl border border-zinc-250 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-sky-50 dark:hover:bg-zinc-700 hover:text-sky-600 transition-all shadow-2xs cursor-pointer hover:scale-105 active:scale-95"
        >
          <ArrowLeftRight className="h-3.5 w-3.5" />
        </button>

        {/* Destination */}
        <div className="rounded-xl border border-zinc-250 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-3 py-2 space-y-0.5 shadow-2xs focus-within:border-rose-500 transition-colors">
          <label className="text-[9px] font-black uppercase text-rose-700 dark:text-rose-400 flex items-center gap-1">
            <MapPin className="h-3 w-3 text-rose-600" />
            <span>কোথায় যাবেন (নামা):</span>
          </label>
          <select
            value={busDestination}
            onChange={(e) => {
              setBusDestination(e.target.value);
              setActiveBus(null);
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

      {/* 3. Popular Areas Pills (Compact Single Row) */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-[11px]">
        <span className="text-[10px] font-bold text-zinc-400 shrink-0">জনপ্রিয়:</span>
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
                setActiveBus(null);
              }}
              className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold whitespace-nowrap transition-all cursor-pointer ${
                isSelected
                  ? "bg-sky-600 text-white shadow-2xs"
                  : "bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700 hover:bg-sky-50 dark:hover:bg-zinc-750 hover:text-sky-600"
              }`}
            >
              {area}
            </button>
          );
        })}
      </div>

      {/* 4. Bus Name Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-zinc-400" />
        <input
          type="text"
          placeholder="বাসের নাম বা এলাকা লিখে খুঁজুন (যেমন: শিকড়, প্রজাপতি, রাইদা, বিকাশ, অনাবিল, বিহঙ্গ, দেওয়ান, বাড্ডা)..."
          value={busSearchQuery}
          onChange={(e) => {
            setBusSearchQuery(e.target.value);
            setActiveBus(null);
          }}
          className="w-full pl-9 pr-8 py-2 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-xs font-semibold text-zinc-900 dark:text-white placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-sky-500 shadow-2xs"
        />
        {busSearchQuery && (
          <button
            onClick={() => setBusSearchQuery("")}
            className="absolute right-2.5 top-2 p-0.5 rounded-full text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {/* 5. Category Filter Capsules */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
        {CATEGORY_CAPSULES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => {
              setCategoryFilter(cat.id);
              setActiveBus(null);
            }}
            className={`px-3 py-1 rounded-full text-[11px] font-black whitespace-nowrap transition-all cursor-pointer shadow-2xs ${
              categoryFilter === cat.id
                ? "bg-sky-600 text-white ring-1 ring-sky-500/40"
                : "bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-250 dark:border-zinc-700 hover:bg-sky-50 dark:hover:bg-zinc-750 hover:text-sky-600"
            }`}
          >
            <span>{cat.label}</span>
          </button>
        ))}
      </div>

      {/* 6. Active Filter Summary */}
      <div className="flex items-center justify-between text-xs pt-1 border-t border-zinc-200 dark:border-zinc-800">
        <span className="font-bold text-zinc-700 dark:text-zinc-300 flex items-center gap-1.5 flex-wrap text-[11px]">
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>
            {matchedBuses.length > 0
              ? `${toBnDigit(matchedBuses.length)}টি বাস পাওয়া গেছে`
              : "কোনো বাস পাওয়া যায়নি"}
          </span>
          {(busOrigin || busDestination || busSearchQuery || categoryFilter !== "all") && (
            <span className="text-zinc-400 font-normal">
              ({busOrigin || "সকল এলাকা"} {busDestination ? `➔ ${busDestination}` : ""} {busSearchQuery ? `• "${busSearchQuery}"` : ""})
            </span>
          )}
        </span>

        {(busOrigin || busDestination || busSearchQuery || categoryFilter !== "all") && (
          <button
            type="button"
            onClick={handleResetFilters}
            className="text-[10px] font-bold text-rose-600 dark:text-rose-400 hover:underline cursor-pointer"
          >
            ফিল্টার মুছুন
          </button>
        )}
      </div>

      {/* 7. 💊 ALL BUS CAPSULES CLOUD (CLICK ANY BUS NAME TO OPEN DETAILS) */}
      {matchedBuses.length > 0 && (
        <div className="rounded-2xl bg-white dark:bg-zinc-850 p-3.5 border border-sky-200/80 dark:border-sky-900/60 shadow-2xs space-y-2">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs">
            <span className="font-black text-sky-950 dark:text-sky-200 flex items-center gap-1.5 flex-wrap">
              <span>💊</span>
              <span>
                {busOrigin || busDestination || busSearchQuery
                  ? `${busOrigin || busDestination || busSearchQuery} রুটের বাসসমূহ:`
                  : "ঢাকার সকল বাসের তালিকা (রুট ও ভাড়া জানতে বাসের ওপর ক্লিক করুন):"}
              </span>
              <span className="text-[10px] font-mono bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300 px-2 py-0.2 rounded-full font-bold">
                {toBnDigit(matchedBuses.length)}টি
              </span>
            </span>
            <span className="text-[10px] text-sky-600 dark:text-sky-400 font-bold">
              👉 বাসের নামের ওপর ক্লিক করুন
            </span>
          </div>

          {/* Interactive Clickable Bus Capsules */}
          <div className="flex flex-wrap gap-1.5 pt-0.5 max-h-56 overflow-y-auto pr-1">
            {matchedBuses.map((bus) => {
              const isSelected = activeBus?.id === bus.id;
              return (
                <button
                  key={`capsule-${bus.id}`}
                  type="button"
                  onClick={() => {
                    if (activeBus?.id === bus.id) {
                      setActiveBus(null);
                    } else {
                      setActiveBus(bus);
                    }
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-black transition-all cursor-pointer shadow-2xs hover:shadow-xs hover:scale-103 active:scale-95 ${
                    isSelected
                      ? "bg-sky-600 text-white ring-2 ring-sky-500 ring-offset-1 dark:ring-offset-zinc-900 shadow-xs scale-103"
                      : "bg-gradient-to-r from-sky-50/70 to-indigo-50/70 hover:from-sky-100 hover:to-indigo-100 dark:from-zinc-800 dark:to-zinc-750 text-zinc-900 dark:text-zinc-100 border border-sky-200/80 dark:border-sky-700/80 hover:border-sky-500"
                  }`}
                  title={`${bus.nameBn} - স্টপেজ টু স্টপেজ ভাড়া দেখতে ক্লিক করুন`}
                >
                  <span className={`h-2 w-2 rounded-full ${bus.colorClass ? bus.colorClass.split(" ")[0] : "bg-sky-500"} shrink-0`} />
                  <span>{bus.nameBn}</span>
                  <span className={`text-[10px] font-mono font-bold px-1.5 py-0.2 rounded-md ${
                    isSelected ? "bg-white/20 text-white" : "bg-white/80 dark:bg-zinc-700 text-sky-800 dark:text-sky-300"
                  }`}>
                    {bus.fareMinMaxBn}
                  </span>
                  {bus.serviceTypeBn.includes("AC") || bus.serviceTypeBn.includes("শীতাতপ") ? (
                    <span className="text-[9px] px-1 rounded-sm bg-cyan-400 text-cyan-950 font-black">
                      AC
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* 8. 🚀 COMPACT & ELEGANT "বাস নির্দেশিকা ও বিস্তারিত ক্যাপসুল কার্ড" WITH STOPPAGE-TO-STOPPAGE FARE CALCULATOR */}
      <div className="space-y-2 pt-1">
        <div className="flex items-center justify-between">
          <h4 className="text-xs font-black text-zinc-700 dark:text-zinc-300 uppercase tracking-wider flex items-center gap-1.5">
            <Compass className="h-3.5 w-3.5 text-sky-500" />
            <span>বাস নির্দেশিকা ও স্টপেজ টু স্টপেজ ভাড়া কার্ড</span>
          </h4>
          {activeBus && (
            <button
              onClick={() => setActiveBus(null)}
              className="text-xs font-bold text-rose-600 dark:text-rose-400 hover:underline flex items-center gap-1 cursor-pointer"
            >
              <span>কার্ড বন্ধ করুন</span>
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* If NO bus is clicked yet: er age info show korbe na (clean inviting placeholder) */}
        {!activeBus ? (
          <div className="p-5 sm:p-6 rounded-2xl border border-dashed border-sky-200/90 dark:border-zinc-800 bg-white/50 dark:bg-zinc-850/40 text-center space-y-1.5">
            <div className="h-10 w-10 mx-auto rounded-xl bg-gradient-to-tr from-sky-100 to-indigo-100 dark:from-sky-950/60 dark:to-indigo-950/60 text-sky-600 dark:text-sky-400 flex items-center justify-center shadow-2xs">
              <Bus className="h-5 w-5" />
            </div>
            <h5 className="text-xs sm:text-sm font-black text-zinc-900 dark:text-white">
              উপরে যেকোনো বাসের নামের ক্যাপসুলে ক্লিক করুন
            </h5>
            <p className="text-[11px] text-zinc-500 dark:text-zinc-400 max-w-md mx-auto leading-relaxed">
              বাসের নামের ওপর ক্লিক করলেই রুট, সময়সূচি এবং প্রতিটি স্টপেজের ওপর ক্লিক করে স্টপেজ টু স্টপেজ সঠিক ভাড়া হিসাব দেখতে পাবেন।
            </p>
          </div>
        ) : (
          /* When a bus IS clicked: Show compact, sleek, modern card with interactive stoppage-to-stoppage fare calculator */
          <div className="animate-in fade-in zoom-in-95 duration-200 rounded-2xl border-2 border-sky-500/80 bg-white dark:bg-zinc-900 p-4 sm:p-5 shadow-lg space-y-4 relative overflow-hidden">
            {/* Top accent glow line */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-sky-500 via-indigo-500 to-emerald-500" />

            {/* Header: Compact Line with Bus Name + Corridor + Fares */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-b border-zinc-150 dark:border-zinc-800 pb-3">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className={`h-2.5 w-2.5 rounded-full ${activeBus.colorClass ? activeBus.colorClass.split(" ")[0] : "bg-sky-500"} shrink-0 animate-ping`} />
                  <h3 className="text-base sm:text-lg font-black text-zinc-900 dark:text-white">
                    {activeBus.nameBn}
                  </h3>
                  <span className="text-[11px] font-bold text-zinc-400">
                    ({activeBus.nameEn})
                  </span>
                  <span className="text-[9px] font-bold px-2 py-0.2 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                    {activeBus.serviceTypeBn}
                  </span>
                </div>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5 flex-wrap font-medium">
                  <span className="text-emerald-600 dark:text-emerald-400 font-bold">📍 {activeBus.originBn}</span>
                  <span>➔</span>
                  <span className="text-rose-600 dark:text-rose-400 font-bold">🏁 {activeBus.destinationBn}</span>
                </p>
              </div>

              {/* Action Pills */}
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-xs font-black font-mono bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-300 px-3 py-1 rounded-full border border-emerald-300 dark:border-emerald-800 shadow-2xs">
                  ভাড়া: {activeBus.fareMinMaxBn}
                </span>
                <button
                  onClick={() => setSelectedBusForModal(activeBus)}
                  className="px-2.5 py-1 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-[11px] font-bold flex items-center gap-1 shadow-2xs transition-colors cursor-pointer"
                  title="সম্পূর্ণ পপআপ মোডাল খুলুন"
                >
                  <span>পপআপ</span>
                  <ExternalLink className="h-3 w-3" />
                </button>
                <button
                  onClick={() => handleCopyBusRoute(activeBus)}
                  className="p-1.5 rounded-lg bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-600 dark:text-zinc-300 transition-colors cursor-pointer"
                  title="রুট কপি করুন"
                >
                  {copiedBusId === activeBus.id ? (
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
                <button
                  onClick={() => setActiveBus(null)}
                  className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
                  title="বন্ধ করুন"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Compact Telemetry Chip Row (Horizontal Single-Line Strip) */}
            <div className="flex items-center gap-1.5 flex-wrap text-[10px] text-zinc-600 dark:text-zinc-300">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-zinc-100 dark:bg-zinc-800 border border-zinc-200/80 dark:border-zinc-700 font-bold">
                <Clock className="h-3 w-3 text-sky-500" />
                <span>{activeBus.operatingHoursBn || "সকাল ০৫:৩০ – রাত ১১:০০"}</span>
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-zinc-100 dark:bg-zinc-800 border border-zinc-200/80 dark:border-zinc-700 font-bold">
                <Timer className="h-3 w-3 text-amber-500" />
                <span>{activeBus.frequencyBn || "প্রতি ৫-৭ মিনিট"}</span>
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 font-bold">
                <GraduationCap className="h-3 w-3" />
                <span>হাফ পাস: {activeBus.studentHalfPassBn || "হ্যাঁ (৫০%)"}</span>
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-zinc-100 dark:bg-zinc-800 border border-zinc-200/80 dark:border-zinc-700 font-bold">
                <Ticket className="h-3 w-3 text-purple-500" />
                <span>{activeBus.ticketingSystemBn || "কাউন্টার ও ই-টিকিট"}</span>
              </span>
            </div>

            {/* 🎯 INTERACTIVE LIVE STOPPAGE-TO-STOPPAGE FARE CALCULATOR BAR */}
            {currentFareInfo && (
              <div className="p-3 rounded-xl bg-gradient-to-r from-emerald-500/10 via-sky-500/10 to-indigo-500/10 border border-emerald-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 shadow-2xs">
                <div className="flex items-center gap-2">
                  <div className="h-7 w-7 rounded-lg bg-emerald-600 text-white flex items-center justify-center font-black text-xs shrink-0 shadow-2xs">
                    ৳
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5 flex-wrap text-xs">
                      <span className="font-bold text-zinc-900 dark:text-zinc-100">
                        লাইভ ভাড়া: <strong className="text-emerald-700 dark:text-emerald-400 font-black">{calcBoardingStop || activeBus.stopsBn[0]}</strong>
                      </span>
                      <span className="text-zinc-400">➔</span>
                      <span className="font-bold text-rose-700 dark:text-rose-400 font-black">
                        {calcDroppingStop || activeBus.stopsBn[activeBus.stopsBn.length - 1]}
                      </span>
                      <span className="text-[10px] text-zinc-400 font-mono">
                        ({toBnDigit(currentFareInfo.stopsCount)}টি স্টপ দূরত্ব)
                      </span>
                    </div>
                    <p className="text-[10px] text-zinc-500 dark:text-zinc-400">
                      নিচের যেকোনো স্টপেজের ওপর ক্লিক করে সরাসরি ভাড়া পরিবর্তন করুন
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                  <span className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-black shadow-2xs font-mono">
                    সাধারণ: {toBnDigit(currentFareInfo.fare)} ৳
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-amber-100 dark:bg-amber-950 text-amber-900 dark:text-amber-200 text-xs font-bold border border-amber-300 dark:border-amber-800">
                    🎓 হাফ: {toBnDigit(currentFareInfo.halfFare)} ৳
                  </span>
                </div>
              </div>
            )}

            {/* 🛑 INTERACTIVE CLICKABLE STOPPAGE CAPSULES (START TO END STOPS WITH LIVE FARE ON EACH PILL) */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-black text-zinc-800 dark:text-zinc-200 flex items-center gap-1">
                  <Navigation className="h-3.5 w-3.5 text-emerald-600" />
                  <span>সকল স্টপেজের ওপর ক্লিক করে ভাড়া নির্ধারণ করুন ({toBnDigit(activeBus.stopsBn.length)}টি স্টপ):</span>
                </span>
                <span className="text-[10px] text-zinc-400 font-mono">১ থেকে শেষ পর্যন্ত</span>
              </div>

              <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/40 border border-zinc-200 dark:border-zinc-800 flex flex-wrap gap-1.5 max-h-56 overflow-y-auto">
                {activeBus.stopsBn.map((stop, sIdx) => {
                  const bStop = calcBoardingStop || activeBus.stopsBn[0];
                  const dStop = calcDroppingStop || activeBus.stopsBn[activeBus.stopsBn.length - 1];
                  const isBoarding = stop === bStop;
                  const isDropping = stop === dStop;

                  // Live fare from boarding stop to this stop
                  const fareToThisStop = calculateStopToStopFare(activeBus, bStop, stop);

                  return (
                    <button
                      key={`stop-${activeBus.id}-${sIdx}`}
                      type="button"
                      onClick={() => {
                        const bIdx = activeBus.stopsBn.indexOf(bStop);
                        if (stop === bStop) {
                          // clicked on current boarding
                        } else if (sIdx > bIdx) {
                          setCalcDroppingStop(stop);
                        } else {
                          // Clicked on a stop before boarding: set this as new boarding!
                          setCalcBoardingStop(stop);
                        }
                      }}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold shadow-2xs transition-all cursor-pointer hover:scale-105 active:scale-95 ${
                        isBoarding
                          ? "bg-emerald-600 text-white ring-2 ring-emerald-400 shadow-xs scale-102"
                          : isDropping
                          ? "bg-rose-600 text-white ring-2 ring-rose-400 shadow-xs scale-102"
                          : "bg-white dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 border border-zinc-250 dark:border-zinc-700 hover:border-sky-400 hover:bg-sky-50 dark:hover:bg-zinc-750"
                      }`}
                      title={`${bStop} থেকে ${stop} পর্যন্ত ভাড়া: ${toBnDigit(fareToThisStop.fare)} টাকা`}
                    >
                      <span className={`text-[9px] font-black rounded-full px-1.5 py-0.2 ${
                        isBoarding || isDropping ? "bg-white/20 text-white" : "bg-zinc-100 dark:bg-zinc-700 text-zinc-500"
                      }`}>
                        {toBnDigit(sIdx + 1)}
                      </span>
                      <span>{stop}</span>
                      {isBoarding && <span className="text-[8px] bg-white text-emerald-800 px-1 rounded-xs font-black">উঠা</span>}
                      {isDropping && <span className="text-[8px] bg-white text-rose-800 px-1 rounded-xs font-black">নামা</span>}
                      {!isBoarding && !isDropping && (
                        <span className="text-[9px] font-mono text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/80 px-1.5 py-0.2 rounded-md">
                          {toBnDigit(fareToThisStop.fare)}৳
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Compact Specialty Note if present */}
            {activeBus.specialtyBn && (
              <div className="p-2.5 rounded-xl bg-sky-50/80 dark:bg-sky-950/30 border border-sky-200/60 dark:border-sky-900/40 flex items-start gap-1.5 text-xs text-sky-900 dark:text-sky-300">
                <Info className="h-3.5 w-3.5 shrink-0 text-sky-600 mt-0.5" />
                <span className="text-[11px] leading-relaxed">
                  <strong>রুট বৈশিষ্ট্য ও ল্যান্ডমার্ক:</strong> {activeBus.specialtyBn}
                </span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* 9. Floating Bus Details Modal */}
      <BusDetailsModal
        bus={selectedBusForModal}
        onClose={() => setSelectedBusForModal(null)}
        userOrigin={busOrigin}
        userDestination={busDestination}
      />
    </div>
  );
}
