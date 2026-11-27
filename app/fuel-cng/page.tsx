// app/fuel-cng/page.tsx - Official Fuel Prices, CNG Rationing Schedule & Petrol Pumps Directory
"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import {
  OFFICIAL_FUEL_PRICES,
  CNG_RATIONING_HOURS,
  getCngCurrentStatus,
  POPULAR_CNG_PETROL_PUMPS,
  FuelPriceItem,
  CngStationItem,
} from "@/lib/fuelCngData";
import { BERC_LPG_RATES } from "@/lib/gasWaterData";
import { toBnDigit } from "@/lib/bangladeshDateHelper";
import {
  Flame,
  Fuel,
  Clock,
  MapPin,
  Phone,
  Search,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  TrendingDown,
  TrendingUp,
  RefreshCw,
  Zap,
  Info,
  Car,
} from "lucide-react";

export default function FuelCngPage() {
  const { lang } = useLanguage();
  const [cngStatus, setCngStatus] = useState(getCngCurrentStatus());
  const [activeTab, setActiveTab] = useState<"prices" | "lpg" | "cng_schedule" | "pumps">("prices");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFuelType, setSelectedFuelType] = useState<string>("all");
  const [calculatorFuelId, setCalculatorFuelId] = useState<string>("fuel-octane");
  const [calculatorLiters, setCalculatorLiters] = useState<number>(10);

  // Update CNG rationing timer live
  useEffect(() => {
    const timer = setInterval(() => {
      setCngStatus(getCngCurrentStatus());
    }, 30000); // 30-sec live re-check
    return () => clearInterval(timer);
  }, []);

  const selectedFuelObj = useMemo(
    () => OFFICIAL_FUEL_PRICES.find((f) => f.id === calculatorFuelId) || OFFICIAL_FUEL_PRICES[0],
    [calculatorFuelId]
  );

  const calculatedCost = useMemo(() => {
    return Math.round(calculatorLiters * selectedFuelObj.priceTk);
  }, [calculatorLiters, selectedFuelObj]);

  const filteredPumps = useMemo(() => {
    return POPULAR_CNG_PETROL_PUMPS.filter((p) => {
      const q = searchQuery.toLowerCase().trim();
      const matchSearch =
        !q ||
        p.nameBn.toLowerCase().includes(q) ||
        p.areaBn.toLowerCase().includes(q) ||
        p.districtBn.toLowerCase().includes(q) ||
        p.nameEn.toLowerCase().includes(q);

      const matchFuel =
        selectedFuelType === "all" ||
        (selectedFuelType === "cng" && p.hasCng) ||
        (selectedFuelType === "octane" && p.hasOctane) ||
        (selectedFuelType === "diesel" && p.hasDiesel) ||
        (selectedFuelType === "ev" && p.hasEvCharging);

      return matchSearch && matchFuel;
    });
  }, [searchQuery, selectedFuelType]);

  return (
    <div className="min-h-screen bg-zinc-50/60 dark:bg-zinc-950 py-6 sm:py-10 px-4 sm:px-6 lg:px-8 space-y-8">
      {/* Top Breadcrumb & Live Banner */}
      <div className="mx-auto max-w-7xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline"
        >
          <ArrowRight className="h-4 w-4 rotate-180" />
          <span>{lang === "bn" ? "মূল পাতায় ফিরুন" : "Back to Home"}</span>
        </Link>

        {/* Live CNG Status Indicator */}
        <div className="flex items-center gap-2 flex-wrap">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-black border shadow-2xs ${cngStatus.statusColorClass}`}
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-current opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-current" />
            </span>
            <span>সিএনজি: {cngStatus.statusBadgeBn}</span>
          </span>
          <span className="text-[11px] font-bold text-zinc-500">
            বিপিসি ও বিইআরসি সরকারি রেট
          </span>
        </div>
      </div>

      {/* Main Title Hero Banner */}
      <div className="mx-auto max-w-7xl">
        <div className="rounded-3xl bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
          <div className="absolute right-0 top-0 bottom-0 w-80 bg-radial from-white/15 to-transparent pointer-events-none" />

          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-md text-white shadow-md shrink-0">
              <Fuel className="h-8 w-8" />
            </div>

            <div>
              <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                <span className="rounded-full bg-white/25 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-white">
                  জ্বালানি তেল ও সিএনজি ডিরেক্টরি
                </span>
                <span className="rounded-full bg-emerald-950/60 px-2.5 py-0.5 text-[10px] font-black text-emerald-200">
                  অফিসিয়াল সরকারি মূল্যতালিকা
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight">
                জ্বালানি তেলের লাইভ দর, সিএনজি রেশনিং ও ফিলিং স্টেশন
              </h1>
              <p className="mt-1 text-xs sm:text-sm text-amber-100/90 leading-relaxed max-w-2xl">
                পেট্রোল, অকটেন, ডিজেল ও এলপিজি সিলিন্ডারের সরকারি নির্ধারিত রেট, সিএনজি পাম্পের রেশনিং সময়সূচি এবং ফিলিং স্টেশনের তথ্য।
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center gap-2 bg-white dark:bg-zinc-900 p-2 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-xs overflow-x-auto scrollbar-none">
          {[
            { id: "prices", label: "⛽ সরকারি জ্বালানি দরদাম", icon: Fuel },
            { id: "lpg", label: "🔥 এলপিজি ও সিলিন্ডার", icon: Flame },
            { id: "cng_schedule", label: "⏰ সিএনজি রেশনিং শিডিউল", icon: Clock },
            { id: "pumps", label: "📍 সিএনজি ও পেট্রোল পাম্প ডিরেক্টরি", icon: MapPin },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                  isActive
                    ? "bg-amber-600 text-white shadow-md shadow-amber-600/20"
                    : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: OFFICIAL FUEL PRICES & REFUELING CALCULATOR */}
      {activeTab === "prices" && (
        <div className="mx-auto max-w-7xl space-y-6 animate-in fade-in duration-200">
          {/* Price Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {OFFICIAL_FUEL_PRICES.map((fuel) => (
              <div
                key={fuel.id}
                className="p-5 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xs flex flex-col justify-between hover:border-amber-400 transition-all"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-zinc-500">{fuel.nameEn}</span>
                    <span
                      className={`text-[10px] font-black px-2 py-0.5 rounded-full ${
                        fuel.changeStatus === "decreased"
                          ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                          : fuel.changeStatus === "increased"
                          ? "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300"
                          : "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                      }`}
                    >
                      {fuel.changeStatus === "decreased"
                        ? "দর কমেছে"
                        : fuel.changeStatus === "increased"
                        ? "দর বেড়েছে"
                        : "অপরিবর্তিত"}
                    </span>
                  </div>

                  <h3 className="text-base font-black text-zinc-900 dark:text-white">
                    {fuel.nameBn}
                  </h3>
                  <p className="text-[11px] text-zinc-400 mt-0.5">{fuel.unitBn}</p>
                </div>

                <div className="pt-4 mt-3 border-t border-zinc-100 dark:border-zinc-800">
                  <div className="flex items-baseline justify-between">
                    <span className="text-2xl font-black font-mono text-amber-600 dark:text-amber-400">
                      {fuel.priceBn}
                    </span>
                    <span className="text-[10px] text-zinc-400 truncate max-w-[120px]">
                      {fuel.officialSourceBn}
                    </span>
                  </div>
                  <p className="text-[10px] text-zinc-500 mt-1">
                    কার্যকর: {fuel.effectiveDateBn}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Smart Refueling Budget Calculator */}
          <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-amber-500/10 via-orange-500/5 to-transparent border border-amber-300/60 dark:border-amber-800/60 bg-white dark:bg-zinc-900 shadow-sm space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-amber-200/80 dark:border-amber-900/40 pb-4">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-2xl bg-amber-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                  <Car className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-black text-zinc-900 dark:text-white">
                    স্মার্ট রিফুয়েলিং খরচ ক্যালকুলেটর
                  </h3>
                  <p className="text-xs text-zinc-500">
                    গাড়ি বা মোটরসাইকেলের ট্যাংকের জন্য সম্ভাব্য খরচ নির্ণয় করুন
                  </p>
                </div>
              </div>
              <span className="text-xs font-bold text-amber-800 dark:text-amber-300 bg-amber-100 dark:bg-amber-950/80 px-3 py-1 rounded-xl self-start sm:self-auto">
                সরকারি রেট অনুযায়ী হিসাব
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
              <div>
                <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 block mb-1.5">
                  জ্বালানির ধরন নির্বাচন করুন:
                </label>
                <select
                  value={calculatorFuelId}
                  onChange={(e) => setCalculatorFuelId(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-xs font-bold text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                >
                  {OFFICIAL_FUEL_PRICES.map((f) => (
                    <option key={f.id} value={f.id}>
                      {f.nameBn} ({f.priceBn}/{f.unitBn})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 block mb-1.5">
                  পরিমাণ ({selectedFuelObj.unitBn}):
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min="1"
                    max="500"
                    value={calculatorLiters}
                    onChange={(e) => setCalculatorLiters(Math.max(1, Number(e.target.value)))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-xs font-black font-mono text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                  <div className="flex gap-1 shrink-0">
                    {[5, 10, 20, 40].map((lit) => (
                      <button
                        key={lit}
                        type="button"
                        onClick={() => setCalculatorLiters(lit)}
                        className={`px-2 py-1 rounded-lg text-xs font-bold transition-all ${
                          calculatorLiters === lit
                            ? "bg-amber-600 text-white"
                            : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400"
                        }`}
                      >
                        {lit}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800/80 text-center">
                <span className="text-[11px] font-bold text-amber-800 dark:text-amber-300 block">
                  মোট আনুমানিক রিফুয়েলিং খরচ
                </span>
                <p className="text-2xl sm:text-3xl font-black font-mono text-amber-600 dark:text-amber-400 mt-0.5">
                  ৳ {calculatedCost.toLocaleString("bn-BD")}
                </p>
                <span className="text-[10px] text-zinc-400">
                  {calculatorLiters} {selectedFuelObj.unitBn} × ৳{selectedFuelObj.priceTk}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: CNG RATIONING SCHEDULE & NATIONAL GUIDELINES */}
      {activeTab === "cng_schedule" && (
        <div className="mx-auto max-w-7xl space-y-6 animate-in fade-in duration-200">
          <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xs space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-100 dark:border-zinc-800 pb-4">
              <div>
                <span className="text-xs font-black uppercase tracking-wider text-amber-600 dark:text-amber-400">
                  জাতীয় গ্যাস সরবরাহ ও বিদ্যুৎ উৎপাদন নীতিমালা
                </span>
                <h3 className="text-xl font-black text-zinc-900 dark:text-white mt-1">
                  সিএনজি রিফুয়েলিং স্টেশন দৈনিক রেশনিং সূচি
                </h3>
              </div>

              <div className={`px-4 py-2 rounded-2xl border text-xs font-black ${cngStatus.statusColorClass}`}>
                {cngStatus.statusBadgeBn}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Peak Hours (Closed) */}
              <div className="p-5 rounded-3xl bg-rose-50/70 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/60 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-rose-600 animate-pulse" />
                  <h4 className="font-black text-rose-900 dark:text-rose-200 text-sm sm:text-base">
                    🚫 গ্যাস সরবরাহ বন্ধের সময় (পিক আওয়ার)
                  </h4>
                </div>
                <div className="p-3.5 rounded-2xl bg-white dark:bg-zinc-900 border border-rose-100 dark:border-rose-950 font-black text-base sm:text-lg text-rose-600 font-mono">
                  প্রতিদিন {CNG_RATIONING_HOURS.peakStartBn} থেকে {CNG_RATIONING_HOURS.peakEndBn}
                </div>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  পিক আওয়ারে জাতীয় গ্রিডে বিদ্যুৎকেন্দ্রসমূহে গ্যাস সরবরাহ নির্বিঘ্ন রাখতে দেশের সকল সিএনজি স্টেশনে রিফুয়েলিং বন্ধ রাখা হয়।
                </p>
              </div>

              {/* Off-Peak Hours (Open) */}
              <div className="p-5 rounded-3xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/60 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-emerald-600" />
                  <h4 className="font-black text-emerald-900 dark:text-emerald-200 text-sm sm:text-base">
                    ✅ গ্যাস সরবরাহ সচলের সময় (অফ-পিক)
                  </h4>
                </div>
                <div className="p-3.5 rounded-2xl bg-white dark:bg-zinc-900 border border-emerald-100 dark:border-emerald-950 font-black text-base sm:text-lg text-emerald-600 font-mono">
                  প্রতিদিন রাত ১১:০০ টা থেকে পরদিন বিকেল ৫:০০ টা
                </div>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  টানা ১৮ ঘণ্টা দেশের সকল সিএনজি স্টেশনে প্রাইভেট কার, সিএনজি অটোরিকশা ও বাসে স্বাভাবিক চাপে গ্যাস প্রদান করা হয়।
                </p>
              </div>
            </div>

            {/* Helpline Information */}
            <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-zinc-600 dark:text-zinc-400">
              <span className="flex items-center gap-1.5 font-bold">
                <Info className="h-4 w-4 text-amber-500" />
                গ্যাস লাইনে প্রেশার বা লিকেজ সংক্রান্ত জরুরি অভিযোগ:
              </span>
              <span className="font-black text-amber-600 dark:text-amber-400">
                তিতাস গ্যাস ইমার্জেন্সি: ১৬৪৯৬ • বাখরাবাদ: ১৬৫১৫ • কর্ণফুলী: ১৬৫১৬
              </span>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: POPULAR CNG & PETROL PUMPS DIRECTORY */}
      {activeTab === "pumps" && (
        <div className="mx-auto max-w-7xl space-y-5 animate-in fade-in duration-200">
          {/* Filter Bar */}
          <div className="p-4 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="স্টেশনের নাম, এলাকা বা জেলা খুঁজুন..."
                className="w-full pl-10 pr-3 py-2 rounded-xl text-xs border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs">
              {[
                { id: "all", label: "সকল পাম্প" },
                { id: "cng", label: "গ্যাস (CNG)" },
                { id: "octane", label: "অকটেন" },
                { id: "diesel", label: "ডিজেল" },
                { id: "ev", label: "⚡ EV চার্জিং" },
              ].map((f) => (
                <button
                  key={f.id}
                  onClick={() => setSelectedFuelType(f.id)}
                  className={`px-3 py-1.5 rounded-xl font-bold whitespace-nowrap cursor-pointer transition-all ${
                    selectedFuelType === f.id
                      ? "bg-amber-600 text-white shadow-xs"
                      : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {/* Pumps Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredPumps.map((pump) => (
              <div
                key={pump.id}
                className="p-5 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xs flex flex-col justify-between space-y-4 hover:border-amber-400 transition-all"
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="font-black text-sm sm:text-base text-zinc-900 dark:text-white">
                        {pump.nameBn}
                      </h4>
                      <p className="text-[11px] text-zinc-400">{pump.nameEn}</p>
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 shrink-0">
                      ২৪ ঘণ্টা খোলা
                    </span>
                  </div>

                  <p className="text-xs text-zinc-600 dark:text-zinc-400 flex items-start gap-1">
                    <MapPin className="h-3.5 w-3.5 text-zinc-400 shrink-0 mt-0.5" />
                    <span>{pump.addressBn}</span>
                  </p>

                  <div className="flex flex-wrap items-center gap-1.5 pt-1">
                    {pump.hasCng && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-teal-50 text-teal-700 dark:bg-teal-950 dark:text-teal-300 border border-teal-200 dark:border-teal-800">
                        CNG
                      </span>
                    )}
                    {pump.hasOctane && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                        অকটেন
                      </span>
                    )}
                    {pump.hasDiesel && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                        ডিজেল
                      </span>
                    )}
                    {pump.hasEvCharging && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300">
                        ⚡ EV চার্জিং
                      </span>
                    )}
                  </div>

                  <p className="text-[11px] text-zinc-500 italic">
                    {pump.statusTextBn}
                  </p>
                </div>

                <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between gap-2">
                  {pump.phone ? (
                    <a
                      href={`tel:${pump.phone}`}
                      className="text-xs font-bold text-zinc-700 dark:text-zinc-300 flex items-center gap-1 hover:text-amber-600"
                    >
                      <Phone className="h-3 w-3 text-emerald-600" />
                      <span>{pump.phone}</span>
                    </a>
                  ) : (
                    <span className="text-[11px] text-zinc-400">লোকাল পাম্প</span>
                  )}

                  {pump.googleMapsUrl && (
                    <a
                      href={pump.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-bold text-amber-600 hover:underline"
                    >
                      <span>গুগল ম্যাপস</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: LPG & CYLINDER OFFICIAL BERC RATES */}
      {activeTab === "lpg" && (
        <div className="mx-auto max-w-7xl space-y-6 animate-in fade-in duration-200">
          <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xs space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-100 dark:border-zinc-800 pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <Flame className="h-5 w-5 text-orange-600" />
                  <h2 className="text-lg sm:text-xl font-black text-zinc-900 dark:text-white">
                    এলপিজি সিলিন্ডার (LPG) সরকারি নির্ধারিত মূল্যতালিকা
                  </h2>
                </div>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                  বাংলাদেশ এনার্জি রেগুলেটরি কমিশন (BERC) ঘোষিত সব সাইজের সিলিন্ডারের অফিসিয়াল দর ও খুচরা বাজার তুলনা
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 dark:bg-orange-950/60 border border-orange-200 dark:border-orange-800 px-3 py-1 text-xs font-bold text-orange-700 dark:text-orange-300 self-start">
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>বিইআরসি (BERC) গ্যাজেট রেট</span>
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {BERC_LPG_RATES.map((lpg) => (
                <div
                  key={lpg.sizeKg}
                  className="p-5 rounded-2xl border border-zinc-200/90 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-950/40 hover:border-orange-400 transition-all flex flex-col justify-between gap-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="inline-block text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full bg-orange-100 dark:bg-orange-950 text-orange-700 dark:text-orange-300 border border-orange-200 dark:border-orange-800">
                        {toBnDigit(lpg.sizeKg)} কেজি সিলিন্ডার
                      </span>
                      <h3 className="text-sm font-black text-zinc-900 dark:text-white mt-2">
                        {lpg.typeBn}
                      </h3>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-zinc-200/70 dark:border-zinc-800">
                    <div className="p-2.5 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200/70 dark:border-zinc-800">
                      <span className="text-[10px] font-bold text-zinc-500 block">সরকারি (BERC) দর</span>
                      <span className="text-lg font-black text-emerald-700 dark:text-emerald-400">
                        ৳ {toBnDigit(lpg.officialPriceBdt)}
                      </span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200/70 dark:border-zinc-800">
                      <span className="text-[10px] font-bold text-zinc-500 block">খুচরা বাজার গড়</span>
                      <span className="text-lg font-black text-amber-600 dark:text-amber-400">
                        ৳ {toBnDigit(lpg.marketPriceAvgBdt)}
                      </span>
                    </div>
                  </div>

                  <div className="text-[11px] text-zinc-500 dark:text-zinc-400 flex items-center justify-between gap-2">
                    <span>{lpg.effectiveMonthBn}</span>
                    <span className="font-bold text-zinc-700 dark:text-zinc-300">{lpg.authorityBn}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-amber-900 dark:text-amber-200">
              <div className="flex items-start gap-2.5">
                <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                <p>
                  <strong>অতিরিক্ত দাম নিলে অভিযোগ করুন:</strong> নির্ধারিত দামের চেয়ে বেশি মূল্য আদায় করলে জাতীয় ভোক্তা অধিকার সংরক্ষণ অধিদপ্তরের হটলাইন <strong>১৬১২১</strong> নম্বরে কল করুন।
                </p>
              </div>
              <a
                href="tel:16121"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-black shrink-0 self-start sm:self-auto"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>কল ১৬১২১</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
