// components/DhakaLocalBusFinder.tsx - Modern Dhaka City Local Bus Route & Fare Finder with Capsule-First Click-to-Open Details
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
  Filter,
  Copy,
  Check,
  ExternalLink,
  ShieldCheck,
  Timer,
  Ticket,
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

  // Selected Bus for Details (Opens ONLY when user clicks on a bus name; before that, info does not show)
  const [activeBus, setActiveBus] = useState<LocalBus | null>(null);
  const [selectedBusForModal, setSelectedBusForModal] = useState<LocalBus | null>(null);
  const [copiedBusId, setCopiedBusId] = useState<string | null>(null);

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
                  setActiveBus(null);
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
            setActiveBus(null);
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
                setActiveBus(null);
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

      {/* 7. 💊 INTERACTIVE BUS CAPSULES (CLICK BUS NAME TO OPEN DETAILS) */}
      {matchedBuses.length > 0 && (
        <div className="rounded-3xl bg-white dark:bg-zinc-850 p-4 sm:p-5 border border-sky-200/90 dark:border-sky-900/60 shadow-xs space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs">
            <span className="font-black text-sky-900 dark:text-sky-200 flex items-center gap-1.5 flex-wrap">
              <span className="text-base">💊</span>
              <span>
                {busOrigin || busDestination || busSearchQuery
                  ? `${busOrigin || busDestination || busSearchQuery} রুটের সকল বাসের ক্যাপসুল:`
                  : "ঢাকার সকল বাসের ক্যাপসুল (বিস্তারিত দেখতে বাসের নামের ওপর ক্লিক করুন):"}
              </span>
              <span className="text-[11px] font-mono bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300 px-2 py-0.5 rounded-full font-bold">
                {toBnDigit(matchedBuses.length)}টি বাস
              </span>
            </span>
            <span className="text-[10px] text-sky-600 dark:text-sky-400 font-bold bg-sky-50 dark:bg-sky-950/60 px-2.5 py-1 rounded-full border border-sky-200 dark:border-sky-800">
              👉 বাসের নামের ওপর ক্লিক করুন
            </span>
          </div>

          {/* Interactive Clickable Bus Capsules */}
          <div className="flex flex-wrap gap-2 pt-1 max-h-72 overflow-y-auto pr-1">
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
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-black transition-all cursor-pointer shadow-2xs hover:shadow-md hover:scale-105 active:scale-95 ${
                    isSelected
                      ? "bg-sky-600 text-white ring-2 ring-sky-500 ring-offset-2 dark:ring-offset-zinc-900 shadow-md scale-105"
                      : "bg-gradient-to-r from-sky-50/80 to-indigo-50/80 hover:from-sky-100 hover:to-indigo-100 dark:from-zinc-800 dark:to-zinc-750 text-zinc-900 dark:text-zinc-100 border border-sky-200/90 dark:border-sky-700/80 hover:border-sky-500"
                  }`}
                  title={`${bus.nameBn} - সম্পূর্ণ রুট ও স্টপেজ দেখতে ক্লিক করুন`}
                >
                  <span className={`h-2.5 w-2.5 rounded-full ${bus.colorClass ? bus.colorClass.split(" ")[0] : "bg-sky-500"} shrink-0`} />
                  <span>{bus.nameBn}</span>
                  <span className={`text-[10px] font-mono font-bold px-1.5 py-0.2 rounded-md ${
                    isSelected
                      ? "bg-white/20 text-white"
                      : "bg-white/80 dark:bg-zinc-700 text-sky-800 dark:text-sky-300"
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

      {/* 8. 🚀 বাস নির্দেশিকা ও বিস্তারিত ক্যাপসুল কার্ড (OPENS ONLY ON BUS NAME CLICK; BEFORE CLICK NO INFO IS SHOWN) */}
      <div className="space-y-3 pt-1">
        <div className="flex items-center justify-between">
          <h4 className="text-xs font-black text-zinc-700 dark:text-zinc-300 uppercase tracking-wider flex items-center gap-1.5">
            <Compass className="h-4 w-4 text-sky-500" />
            <span>বাস নির্দেশিকা ও বিস্তারিত ক্যাপসুল কার্ড</span>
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
          <div className="p-6 sm:p-8 rounded-3xl border border-dashed border-sky-200/90 dark:border-zinc-800 bg-white/60 dark:bg-zinc-850/40 text-center space-y-2.5">
            <div className="h-12 w-12 mx-auto rounded-2xl bg-gradient-to-tr from-sky-100 to-indigo-100 dark:from-sky-950/60 dark:to-indigo-950/60 text-sky-600 dark:text-sky-400 flex items-center justify-center shadow-xs">
              <Bus className="h-6 w-6" />
            </div>
            <h5 className="text-sm font-black text-zinc-900 dark:text-white">
              উপরে যেকোনো বাসের নামের ক্যাপসুলে ক্লিক করুন
            </h5>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 max-w-md mx-auto leading-relaxed">
              বাসের নামের ওপর ক্লিক করলেই তার পূর্ণাঙ্গ রুট, শুরু ও গন্তব্য, স্টপেজ তালিকা, ভাড়া এবং সময়সূচির বিস্তারিত ক্যাপসুল কার্ড এখানে ওপেন হবে।
            </p>
            <div className="pt-2 flex items-center justify-center gap-2 text-[11px] text-zinc-400 font-bold">
              <span>💡 মোট {toBnDigit(matchedBuses.length)}টি সক্রিয় বাস প্রস্তুত রয়েছে</span>
            </div>
          </div>
        ) : (
          /* When a bus IS clicked: Show full rich modern capsule details card */
          <div className="animate-in fade-in zoom-in-95 duration-200 rounded-3xl border-2 border-sky-500/80 bg-white dark:bg-zinc-900 p-5 sm:p-6 shadow-xl space-y-5 relative overflow-hidden">
            {/* Top accent glow line */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-sky-500 via-indigo-500 to-emerald-500" />

            {/* Header: Brand Pill + Fare + Action */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-150 dark:border-zinc-800 pb-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className={`h-3 w-3 rounded-full ${activeBus.colorClass ? activeBus.colorClass.split(" ")[0] : "bg-sky-500"} shrink-0 animate-ping`} />
                  <h3 className="text-lg sm:text-xl font-black text-zinc-900 dark:text-white">
                    {activeBus.nameBn}
                  </h3>
                  <span className="text-xs font-bold text-zinc-400">
                    ({activeBus.nameEn})
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                    {activeBus.serviceTypeBn}
                  </span>
                </div>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  {activeBus.originBn} থেকে {activeBus.destinationBn} রুটের সম্পূর্ণ ক্যাপসুল গাইড
                </p>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-sm font-black font-mono bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-300 px-3.5 py-1.5 rounded-full border border-emerald-300 dark:border-emerald-800 shadow-xs">
                  ভাড়া: {activeBus.fareMinMaxBn}
                </span>
                <button
                  onClick={() => setSelectedBusForModal(activeBus)}
                  className="px-3 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold flex items-center gap-1 shadow-xs transition-colors cursor-pointer"
                  title="পূর্ণাঙ্গ মোডালে দেখুন"
                >
                  <span>সম্পূর্ণ পপআপ</span>
                  <ExternalLink className="h-3 w-3" />
                </button>
                <button
                  onClick={() => handleCopyBusRoute(activeBus)}
                  className="p-2 rounded-xl bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-600 dark:text-zinc-300 transition-colors cursor-pointer"
                  title="রুট কপি করুন"
                >
                  {copiedBusId === activeBus.id ? (
                    <Check className="h-4 w-4 text-emerald-600" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
                <button
                  onClick={() => setActiveBus(null)}
                  className="p-2 rounded-xl text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
                  title="বন্ধ করুন"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Journey Corridor Capsule */}
            <div className="rounded-2xl p-4 bg-gradient-to-r from-emerald-50/70 via-sky-50/50 to-rose-50/70 dark:from-emerald-950/30 dark:via-zinc-850 dark:to-rose-950/30 border border-sky-200/80 dark:border-sky-900/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center text-xs font-black shadow-xs">
                  ১
                </div>
                <div>
                  <span className="text-[10px] font-bold text-zinc-500 uppercase block">যাত্রার শুরু (Origin)</span>
                  <strong className="text-sm font-black text-emerald-900 dark:text-emerald-200">
                    {activeBus.originBn}
                  </strong>
                </div>
              </div>

              <div className="flex items-center gap-2 self-center sm:self-auto text-sky-600 dark:text-sky-400 font-bold text-xs bg-white dark:bg-zinc-800 px-3 py-1 rounded-full border border-sky-200 dark:border-sky-800 shadow-2xs">
                <span>সরাসরি সংযোগ</span>
                <ArrowRight className="h-4 w-4" />
              </div>

              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-xl bg-rose-600 text-white flex items-center justify-center text-xs font-black shadow-xs">
                  ২
                </div>
                <div>
                  <span className="text-[10px] font-bold text-zinc-500 uppercase block">গন্তব্য (Destination)</span>
                  <strong className="text-sm font-black text-rose-900 dark:text-rose-200">
                    {activeBus.destinationBn}
                  </strong>
                </div>
              </div>
            </div>

            {/* Telemetry Grid (4 Badges) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-3 bg-zinc-50 dark:bg-zinc-800/60 space-y-1">
                <span className="text-zinc-500 flex items-center gap-1 text-[11px] font-bold">
                  <Clock className="h-3.5 w-3.5 text-sky-500" />
                  <span>চলার সময়সূচি</span>
                </span>
                <p className="font-black text-zinc-900 dark:text-zinc-100">
                  {activeBus.operatingHoursBn || "সকাল ০৫:৩০ – রাত ১১:০০"}
                </p>
              </div>

              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-3 bg-zinc-50 dark:bg-zinc-800/60 space-y-1">
                <span className="text-zinc-500 flex items-center gap-1 text-[11px] font-bold">
                  <Timer className="h-3.5 w-3.5 text-amber-500" />
                  <span>বাসের বিরতি</span>
                </span>
                <p className="font-black text-zinc-900 dark:text-zinc-100">
                  {activeBus.frequencyBn || "প্রতি ৫-৭ মিনিট অন্তর"}
                </p>
              </div>

              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-3 bg-zinc-50 dark:bg-zinc-800/60 space-y-1">
                <span className="text-zinc-500 flex items-center gap-1 text-[11px] font-bold">
                  <GraduationCap className="h-3.5 w-3.5 text-emerald-500" />
                  <span>হাফ পাস (Student)</span>
                </span>
                <p className="font-black text-emerald-700 dark:text-emerald-400">
                  {activeBus.studentHalfPassBn || "হ্যাঁ (৫০% ছাড় বহাল)"}
                </p>
              </div>

              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-3 bg-zinc-50 dark:bg-zinc-800/60 space-y-1">
                <span className="text-zinc-500 flex items-center gap-1 text-[11px] font-bold">
                  <Ticket className="h-3.5 w-3.5 text-purple-500" />
                  <span>টিকিট ব্যবস্থা</span>
                </span>
                <p className="font-black text-zinc-900 dark:text-zinc-100">
                  {activeBus.ticketingSystemBn || "কাউন্টার ও ই-টিকিট"}
                </p>
              </div>
            </div>

            {/* Sequential Stoppages Capsule Timeline */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-black text-zinc-800 dark:text-zinc-200 flex items-center gap-1.5">
                  <Navigation className="h-4 w-4 text-emerald-600" />
                  <span>ধারাবাহিক সকল স্টপেজের ক্যাপসুল তালিকা ({toBnDigit(activeBus.stopsBn.length)}টি স্টপ):</span>
                </span>
                <span className="text-[11px] text-zinc-400 font-mono">ক্রমানুসারে সাজানো</span>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-800 flex flex-wrap gap-2">
                {activeBus.stopsBn.map((stop, sIdx) => {
                  const isOrigin = sIdx === 0;
                  const isDest = sIdx === activeBus.stopsBn.length - 1;

                  return (
                    <div
                      key={`stop-${activeBus.id}-${sIdx}`}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold shadow-2xs transition-all ${
                        isOrigin
                          ? "bg-emerald-600 text-white ring-2 ring-emerald-400 shadow-xs"
                          : isDest
                          ? "bg-rose-600 text-white ring-2 ring-rose-400 shadow-xs"
                          : "bg-white dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 border border-zinc-250 dark:border-zinc-700"
                      }`}
                    >
                      <span className={`text-[10px] font-black rounded-full px-1.5 py-0.2 ${
                        isOrigin || isDest ? "bg-white/20 text-white" : "bg-zinc-100 dark:bg-zinc-700 text-zinc-500"
                      }`}>
                        {toBnDigit(sIdx + 1)}
                      </span>
                      <span>{stop}</span>
                      {isOrigin && <span className="text-[9px] bg-white text-emerald-800 px-1 rounded-sm font-black">শুরু</span>}
                      {isDest && <span className="text-[9px] bg-white text-rose-800 px-1 rounded-sm font-black">গন্তব্য</span>}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Specialty Note if present */}
            {activeBus.specialtyBn && (
              <div className="p-3 rounded-2xl bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-900/60 flex items-start gap-2 text-xs text-sky-900 dark:text-sky-300">
                <Info className="h-4 w-4 shrink-0 text-sky-600 mt-0.5" />
                <span>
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
