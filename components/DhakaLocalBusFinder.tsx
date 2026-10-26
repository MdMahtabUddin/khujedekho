// components/DhakaLocalBusFinder.tsx - Complete Dhaka City Local Bus Route & Fare Finder Widget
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
} from "lucide-react";
import { DHAKA_BUS_ROUTES, DHAKA_BUS_AREAS, LocalBus } from "@/lib/dhakaCityBusesData";
import { toBnDigit } from "@/lib/bangladeshDateHelper";
import { BusDetailsModal } from "@/components/BusDetailsModal";

interface DhakaLocalBusFinderProps {
  className?: string;
  defaultOrigin?: string;
  defaultDestination?: string;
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
  const [selectedBusForModal, setSelectedBusForModal] = useState<LocalBus | null>(null);
  const [visibleLimit, setVisibleLimit] = useState(8);

  const POPULAR_AREAS = [
    "জাপান গার্ডেন সিটি",
    "মোহাম্মদপুর",
    "মিরপুর ১০",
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
  ];

  // Swap Origin and Destination
  const handleSwapStops = () => {
    const temp = busOrigin;
    setBusOrigin(busDestination);
    setBusDestination(temp);
    setVisibleLimit(8);
  };

  // Reset Filters
  const handleResetFilters = () => {
    setBusOrigin("");
    setBusDestination("");
    setBusSearchQuery("");
    setVisibleLimit(8);
  };

  // Filter Matching Buses
  const matchedBuses = useMemo(() => {
    let list = DHAKA_BUS_ROUTES;

    // Filter by Origin & Destination if chosen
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

    // Filter by text search if user typed anything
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

    return list.length > 0 ? list : DHAKA_BUS_ROUTES.slice(0, 4);
  }, [busOrigin, busDestination, busSearchQuery]);

  return (
    <div className={`rounded-3xl border border-zinc-200 dark:border-zinc-800 p-4 sm:p-6 bg-zinc-50/70 dark:bg-zinc-850/80 space-y-4 shadow-xs ${className}`}>
      {/* Title & Badges Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-sky-100 dark:bg-sky-950 text-sky-600 dark:text-sky-400 shadow-2xs">
            <Bus className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-black text-base text-zinc-900 dark:text-white">
              কোথা থেকে কোথায় যাবেন? (ঢাকা বাসের রুট ও ভাড়া)
            </h3>
            <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
              ঢাকা শহরের ১০০+ এলাকা, ৬৪+ বাসের নাম, ভাড়া, স্টপেজ ও বিস্তারিত বিবরণ
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-950/60 px-3 py-1 rounded-full shadow-2xs">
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

      {/* Origin & Destination Dropdowns with Swap Button */}
      <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-2.5">
        {/* 1. Origin (কোথা থেকে) */}
        <div className="rounded-2xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 p-3 space-y-1 shadow-2xs focus-within:border-emerald-500 transition-colors">
          <label className="text-[10px] font-black uppercase text-emerald-700 dark:text-emerald-400 flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5 text-emerald-600" />
            <span>কোথা থেকে (Origin):</span>
          </label>
          <select
            value={busOrigin}
            onChange={(e) => {
              setBusOrigin(e.target.value);
              setVisibleLimit(8);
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

        {/* 2. Destination (কোথায় যাবেন) */}
        <div className="rounded-2xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 p-3 space-y-1 shadow-2xs focus-within:border-rose-500 transition-colors">
          <label className="text-[10px] font-black uppercase text-rose-700 dark:text-rose-400 flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5 text-rose-600" />
            <span>কোথায় যাবেন (Destination):</span>
          </label>
          <select
            value={busDestination}
            onChange={(e) => {
              setBusDestination(e.target.value);
              setVisibleLimit(8);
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

      {/* Quick Popular Area Chips */}
      <div className="space-y-1.5 pt-1">
        <span className="text-[10px] font-black text-zinc-500 dark:text-zinc-400 uppercase tracking-wider block">
          জনপ্রিয় এলাকা বাছাই করুন:
        </span>
        <div className="flex flex-wrap gap-1.5">
          {POPULAR_AREAS.map((area) => {
            const isSelected = busOrigin === area || busDestination === area;
            return (
              <button
                key={area}
                type="button"
                onClick={() => {
                  if (!busOrigin || (busOrigin && busDestination)) {
                    setBusOrigin(area);
                    setBusDestination("");
                  } else {
                    setBusDestination(area);
                  }
                  setVisibleLimit(8);
                }}
                className={`text-[11px] font-bold px-2.5 py-1 rounded-xl transition-all cursor-pointer ${
                  isSelected
                    ? "bg-sky-600 text-white shadow-2xs scale-105"
                    : "bg-white dark:bg-zinc-800 text-zinc-750 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700 hover:border-sky-400"
                }`}
              >
                {area}
              </button>
            );
          })}
        </div>
      </div>

      {/* Bus Name Search Input */}
      <div className="relative">
        <Search className="absolute left-3.5 top-3 h-4 w-4 text-zinc-400" />
        <input
          type="text"
          placeholder="বাসের নাম বা রুট লিখে খুঁজুন (যেমন: রাইদা, বিকাশ, অনাবিল, বিহঙ্গ, শিকড়, প্রজাপতি, দেওয়ান, ভিআইপি ২৭, নগর পরিবহন)..."
          value={busSearchQuery}
          onChange={(e) => {
            setBusSearchQuery(e.target.value);
            setVisibleLimit(8);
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

      {/* Counter and Filter Reset */}
      <div className="flex items-center justify-between text-xs pt-1 border-t border-zinc-150 dark:border-zinc-800">
        <span className="font-bold text-zinc-750 dark:text-zinc-250 flex items-center gap-1.5 flex-wrap">
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>
            {matchedBuses.length > 0
              ? `${toBnDigit(matchedBuses.length)}টি বাস পাওয়া গেছে`
              : "কোনো সরাসরি বাস পাওয়া যায়নি"}
          </span>
          {(busOrigin || busDestination || busSearchQuery) && (
            <span className="text-zinc-500 font-normal">
              ({busOrigin || "যে কোনো এলাকা"} {busDestination ? `➔ ${busDestination}` : ""} {busSearchQuery ? `• "${busSearchQuery}"` : ""})
            </span>
          )}
        </span>

        {(busOrigin || busDestination || busSearchQuery) && (
          <button
            type="button"
            onClick={handleResetFilters}
            className="text-[11px] font-bold text-rose-600 dark:text-rose-400 hover:underline cursor-pointer"
          >
            ফিল্টার মুছুন
          </button>
        )}
      </div>

      {/* 💊 CAPSULE PATTERN: Clickable Bus Name Pills for Selected Area / Query */}
      {matchedBuses.length > 0 && (
        <div className="rounded-2xl bg-white dark:bg-zinc-800/90 p-3.5 border border-sky-200 dark:border-sky-900/60 shadow-xs space-y-2">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs">
            <span className="font-black text-sky-900 dark:text-sky-200 flex items-center gap-1.5 flex-wrap">
              <span className="text-sm">💊</span>
              <span>
                {busOrigin || busDestination || busSearchQuery
                  ? `${busOrigin || busDestination || busSearchQuery} এলাকার সকল বাস:`
                  : "ঢাকার জনপ্রিয় সকল বাস (ক্লিক করে বিস্তারিত দেখুন):"}
              </span>
              <span className="text-[11px] font-mono bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300 px-2 py-0.2 rounded-full font-bold">
                {toBnDigit(matchedBuses.length)}টি বাস
              </span>
            </span>
            <span className="text-[10px] text-zinc-400 font-medium">
              👉 যেকোনো বাসের ক্যাপসুলে ক্লিক করুন
            </span>
          </div>

          {/* Interactive Clickable Bus Capsules */}
          <div className="flex flex-wrap gap-2 pt-1">
            {matchedBuses.map((bus) => (
              <button
                key={`capsule-${bus.id}`}
                type="button"
                onClick={() => setSelectedBusForModal(bus)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-black bg-gradient-to-r from-sky-50 to-indigo-50 hover:from-sky-100 hover:to-indigo-100 dark:from-zinc-800 dark:to-zinc-750 text-sky-950 dark:text-sky-200 border border-sky-300 dark:border-sky-700/80 hover:border-sky-500 shadow-2xs hover:shadow-xs hover:scale-105 active:scale-95 transition-all cursor-pointer group"
                title={`${bus.nameBn} - সম্পূর্ণ রুট ও ভাড়া দেখতে ক্লিক করুন`}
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

      {/* Matched Bus List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-1">
        {matchedBuses.slice(0, visibleLimit).map((bus) => (
          <div
            key={bus.id}
            onClick={() => setSelectedBusForModal(bus)}
            className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 flex flex-col justify-between space-y-3 hover:border-sky-500 dark:hover:border-sky-500 hover:shadow-md transition-all cursor-pointer group"
          >
            <div>
              {/* Bus Name Button & Fare */}
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedBusForModal(bus);
                  }}
                  className="font-black text-sm text-zinc-900 dark:text-white group-hover:text-sky-600 dark:group-hover:text-sky-400 text-left transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <span className={`h-2.5 w-2.5 rounded-full ${bus.colorClass ? bus.colorClass.split(" ")[0] : "bg-sky-600"}`} />
                  <span>{bus.nameBn}</span>
                  <span className="text-[10px] text-zinc-400 font-normal hidden sm:inline">
                    ({bus.nameEn})
                  </span>
                </button>

                <span className="text-xs font-black bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 px-2.5 py-0.5 rounded-full shadow-2xs whitespace-nowrap">
                  ভাড়া: {bus.fareMinMaxBn}
                </span>
              </div>

              {/* Origin to Destination */}
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-zinc-600 dark:text-zinc-300 mt-1.5">
                <span className="text-emerald-600 dark:text-emerald-400">📍 {bus.originBn}</span>
                <span>➔</span>
                <span className="text-rose-600 dark:text-rose-400">🏁 {bus.destinationBn}</span>
              </div>

              {/* Route Path */}
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400 line-clamp-2 mt-1 leading-relaxed">
                <strong>রুট:</strong> {bus.routeViaBn}
              </p>
            </div>

            {/* Footer with Half Pass & View Details Button */}
            <div className="flex items-center justify-between text-[11px] pt-2 border-t border-zinc-100 dark:border-zinc-800">
              <span className="text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
                <GraduationCap className="h-3.5 w-3.5" />
                <span>হাফ পাস বহাল</span>
              </span>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedBusForModal(bus);
                }}
                className="text-sky-600 dark:text-sky-400 font-black flex items-center gap-1 hover:underline cursor-pointer group-hover:translate-x-0.5 transition-transform"
              >
                <span>বিস্তারিত ও স্টপেজ দেখুন</span>
                <ArrowRight className="h-3 w-3" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Show More Buses Button if matching count exceeds limit */}
      {matchedBuses.length > visibleLimit && (
        <div className="pt-2 text-center">
          <button
            type="button"
            onClick={() => setVisibleLimit((prev) => prev + 12)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs font-black bg-white dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 hover:bg-sky-50 dark:hover:bg-zinc-750 hover:text-sky-600 dark:hover:text-sky-400 border border-zinc-250 dark:border-zinc-700 transition-all cursor-pointer shadow-2xs"
          >
            <span>আরো {toBnDigit(matchedBuses.length - visibleLimit)}টি বাস দেখুন</span>
            <ChevronDown className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Floating Bus Details Modal */}
      <BusDetailsModal
        bus={selectedBusForModal}
        onClose={() => setSelectedBusForModal(null)}
        userOrigin={busOrigin}
        userDestination={busDestination}
      />
    </div>
  );
}
