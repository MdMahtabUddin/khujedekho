// app/tcb-trucks/page.tsx - Ultra-Premium Animated TCB Subsidized Truck Sale & Live OMS Fleet Tracker
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import {
  TCB_SUBSIDIZED_COMMODITIES,
  getLiveTcbTrucks,
  TcbTruckSpot,
  TcbCommodityPrice,
} from "@/lib/tcbTruckData";
import {
  Truck,
  ArrowLeft,
  Search,
  PhoneCall,
  MapPin,
  Clock,
  ShieldCheck,
  CheckCircle2,
  Coins,
  Store,
  Users,
  AlertCircle,
  Sparkles,
  RefreshCw,
  Navigation,
  Gauge,
  Package,
  Layers,
  SlidersHorizontal,
  Activity,
  Phone,
} from "lucide-react";

export default function TcbTrucksPage() {
  const { lang } = useLanguage();
  const [selectedCorp, setSelectedCorp] = useState<string>("ALL");
  const [statusFilter, setStatusFilter] = useState<"ALL" | "SELLING" | "TRANSIT" | "LIMITED" | "OUT">("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [targetAreaFilter, setTargetAreaFilter] = useState<string>("");
  const [refreshKey, setRefreshKey] = useState<number>(0);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [syncToastNotice, setSyncToastNotice] = useState<string>("");

  // Live BST Clock and Trucks
  const [currentTimeStr, setCurrentTimeStr] = useState<string>("");
  const [trucksList, setTrucksList] = useState<TcbTruckSpot[]>(() => getLiveTcbTrucks());

  useEffect(() => {
    const updateTick = () => {
      const now = new Date();
      const bst = new Date(now.getTime() + 6 * 60 * 60 * 1000);
      const hours = bst.getUTCHours();
      const mins = bst.getUTCMinutes();
      const secs = bst.getUTCSeconds();
      const ampm = hours >= 12 ? "PM" : "AM";
      const h12 = hours % 12 || 12;
      const pad = (n: number) => (n < 10 ? "0" + n : String(n));
      setCurrentTimeStr(`${h12}:${pad(mins)}:${pad(secs)} ${ampm} BST`);
      setTrucksList(getLiveTcbTrucks(undefined, refreshKey));
    };

    updateTick();
    const timer = setInterval(updateTick, 3000);
    return () => clearInterval(timer);
  }, [refreshKey]);

  const handleManualRefresh = () => {
    setIsRefreshing(true);
    const nextKey = refreshKey + 1;
    setRefreshKey(nextKey);
    const fresh = getLiveTcbTrucks(undefined, nextKey);
    setTrucksList(fresh);
    setSyncToastNotice(
      lang === "bn"
        ? "টিসিবি কেন্দ্রীয় গোডাউন ও ডিলার জিপিএস থেকে সর্বশেষ ট্রাক অবস্থান সিঙ্ক সম্পন্ন!"
        : "Latest TCB truck fleet GPS positions & stock levels successfully synced!"
    );
    setTimeout(() => {
      setIsRefreshing(false);
      setTimeout(() => setSyncToastNotice(""), 3500);
    }, 450);
  };

  // Filter Trucks
  const filteredSpots = trucksList.filter((spot) => {
    const matchesCorp =
      selectedCorp === "ALL" || spot.cityCorporationBn === selectedCorp;

    let matchesStatus = true;
    if (statusFilter === "SELLING") matchesStatus = spot.saleStatusBn === "বিক্রয় চলছে";
    if (statusFilter === "TRANSIT") matchesStatus = spot.saleStatusBn === "ট্রানজিটে রয়েছে";
    if (statusFilter === "LIMITED") matchesStatus = spot.saleStatusBn === "স্টক সীমিত";
    if (statusFilter === "OUT") matchesStatus = spot.saleStatusBn === "আজকের স্টক শেষ";

    const q = searchQuery.toLowerCase().trim();
    const matchesQuery =
      !q ||
      spot.locationNameBn.toLowerCase().includes(q) ||
      spot.locationNameEn.toLowerCase().includes(q) ||
      spot.areaBn.toLowerCase().includes(q) ||
      spot.areaEn.toLowerCase().includes(q) ||
      spot.landmarkBn.toLowerCase().includes(q) ||
      spot.truckPlateNumber.toLowerCase().includes(q) ||
      spot.dealerNameBn.toLowerCase().includes(q);

    return matchesCorp && matchesStatus && matchesQuery;
  });

  const totalTrucks = trucksList.length;
  const sellingNowCount = trucksList.filter((s) => s.saleStatusBn === "বিক্রয় চলছে").length;
  const inTransitCount = trucksList.filter((s) => s.saleStatusBn === "ট্রানজিটে রয়েছে").length;
  const limitedStockCount = trucksList.filter((s) => s.saleStatusBn === "স্টক সীমিত").length;
  const stockOutCount = trucksList.filter((s) => s.saleStatusBn === "আজকের স্টক শেষ").length;

  // Nearest Truck Spotlight
  const nearestTruckSpotlight = targetAreaFilter
    ? trucksList.find((s) => s.areaBn.includes(targetAreaFilter) || s.locationNameBn.includes(targetAreaFilter)) || trucksList[0]
    : null;

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 pb-24 font-sans">
      {/* 1. TOP HEADER & BREADCRUMB */}
      <div className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900 shadow-2xs">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-500 hover:text-emerald-700 dark:text-zinc-400 transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{lang === "bn" ? "মূল পাতায় ফিরুন" : "Back to Home"}</span>
            </Link>

            {/* Live BST Clock & Fleet Pulse */}
            <div className="flex items-center gap-2 self-start sm:self-auto">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-[11px] font-mono font-bold text-emerald-700 dark:text-emerald-400">
                {currentTimeStr || "লোড হচ্ছে..."}
              </span>
              <span className="text-zinc-300 dark:text-zinc-700">•</span>
              <span className="rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300 px-2.5 py-0.5 text-[10px] font-black uppercase">
                {lang === "bn" ? "টিসিবি ট্রাকসেল লাইভ জিপিএস সক্রিয়" : "TCB Truck Fleet Radar Active"}
              </span>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-700 text-white shadow-md shadow-emerald-600/20">
                <Truck className="h-7 w-7" />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                  <span>{lang === "bn" ? "টিসিবি ট্রাকসেল স্পট ও ভর্তুকি পণ্য লাইভ ট্র্যাকার" : "TCB Subsidized Trucks Live GPS & Stock Radar"}</span>
                  <span className="text-xs bg-emerald-600 text-white px-2 py-0.5 rounded-full font-bold">
                    LIVE
                  </span>
                </h1>
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-0.5">
                  {lang === "bn"
                    ? "বাণিজ্য মন্ত্রণালয়ের অধীনে খোলা ট্রাকে সাশ্রয়ী মূল্যে সয়াবিন তেল, চিনি, ডাল ও চাল বিক্রয়ের রিয়েল-টাইম অবস্থান ও স্টক।"
                    : "Real-time tracking of open market subsidized trucks, exact street corners, and live remaining inventory."}
                </p>
              </div>
            </div>

            {/* Refresh Button & Time Notice */}
            <div className="flex items-center gap-2 self-start sm:self-auto">
              <button
                onClick={handleManualRefresh}
                disabled={isRefreshing}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800 px-3.5 py-2 text-xs font-bold hover:bg-emerald-100 dark:hover:bg-emerald-900/60 transition-all shadow-2xs active:scale-95 disabled:opacity-50"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${isRefreshing ? "animate-spin text-emerald-600" : ""}`} />
                <span>{lang === "bn" ? "ট্রাক অবস্থান রিফ্রেশ" : "Refresh Fleet"}</span>
              </button>

              <div className="text-xs bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 text-amber-900 dark:text-amber-300 px-3 py-2 rounded-xl font-bold flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-amber-600" />
                <span>{lang === "bn" ? "বিক্রয় সময়: সকাল ৯:৩০ – বিকাল ৫:০০" : "Sale: 9:30 AM – 5:00 PM"}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Sync Toast Notification */}
        {syncToastNotice && (
          <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-3 text-xs text-emerald-800 dark:bg-emerald-950/40 dark:border-emerald-800 dark:text-emerald-300 flex items-center gap-2 animate-in fade-in slide-in-from-top-1">
            <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
            <span>{syncToastNotice}</span>
          </div>
        )}

        {/* ========================================================= */}
        {/* 1. FLEET SUMMARY KPI BANNER */}
        {/* ========================================================= */}
        <div className="rounded-3xl border border-zinc-200 bg-white p-5 sm:p-6 dark:border-zinc-800 dark:bg-zinc-900 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
            <div className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-emerald-600 animate-pulse" />
              <h2 className="text-base sm:text-lg font-black text-zinc-900 dark:text-zinc-100">
                {lang === "bn" ? "আজকের টিসিবি ট্রাকসেল লাইভ বহর সামারি" : "Today's TCB Truck Fleet Live Summary"}
              </h2>
            </div>
            <span className="text-xs text-zinc-500 font-bold">
              {lang === "bn" ? "প্রতি মিনিটে জিপিএস ট্র্যাকিং ও স্টক মনিটরিং" : "Updated every minute with live GPS & inventory"}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-center">
            <div className="rounded-2xl border border-blue-200/80 bg-blue-50/60 p-3.5 dark:border-blue-900/40 dark:bg-blue-950/20">
              <span className="text-[11px] font-bold text-blue-700 dark:text-blue-400 block mb-1">
                🚚 {lang === "bn" ? "মোট ট্রাক পয়েন্ট" : "Total Truck Spots"}
              </span>
              <strong className="text-xl sm:text-2xl font-black font-mono text-zinc-900 dark:text-white">
                {totalTrucks} {lang === "bn" ? "টি" : "spots"}
              </strong>
            </div>

            <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/60 p-3.5 dark:border-emerald-900/40 dark:bg-emerald-950/20">
              <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400 block mb-1">
                🟢 {lang === "bn" ? "বিক্রয় চলছে" : "Selling Now"}
              </span>
              <strong className="text-xl sm:text-2xl font-black font-mono text-zinc-900 dark:text-white">
                {sellingNowCount} {lang === "bn" ? "টি" : "active"}
              </strong>
            </div>

            <div className="rounded-2xl border border-cyan-200/80 bg-cyan-50/60 p-3.5 dark:border-cyan-900/40 dark:bg-cyan-950/20">
              <span className="text-[11px] font-bold text-cyan-700 dark:text-cyan-400 block mb-1">
                🚚 {lang === "bn" ? "ট্রানজিটে আসছে" : "En Route"}
              </span>
              <strong className="text-xl sm:text-2xl font-black font-mono text-zinc-900 dark:text-white">
                {inTransitCount} {lang === "bn" ? "টি" : "trucks"}
              </strong>
            </div>

            <div className="rounded-2xl border border-amber-200/80 bg-amber-50/60 p-3.5 dark:border-amber-900/40 dark:bg-amber-950/20">
              <span className="text-[11px] font-bold text-amber-700 dark:text-amber-400 block mb-1">
                🟡 {lang === "bn" ? "স্টক সীমিত" : "Limited Stock"}
              </span>
              <strong className="text-xl sm:text-2xl font-black font-mono text-zinc-900 dark:text-white">
                {limitedStockCount} {lang === "bn" ? "টি" : "low stock"}
              </strong>
            </div>

            <div className="rounded-2xl border border-rose-200/80 bg-rose-50/60 p-3.5 dark:border-rose-900/40 dark:bg-rose-950/20 col-span-2 sm:col-span-1">
              <span className="text-[11px] font-bold text-rose-700 dark:text-rose-400 block mb-1">
                🔴 {lang === "bn" ? "স্টক শেষ / বন্ধ" : "Stock Depleted"}
              </span>
              <strong className="text-xl sm:text-2xl font-black font-mono text-zinc-900 dark:text-white">
                {stockOutCount} {lang === "bn" ? "টি" : "sold out"}
              </strong>
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* 2. TODAY'S TCB SUBSIDIZED COMMODITY PRICE MATRIX */}
        {/* ========================================================= */}
        <div className="rounded-3xl border border-emerald-300/80 bg-white p-5 sm:p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-emerald-800 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-950 px-2.5 py-0.5 rounded-full">
                {lang === "bn" ? "সরকারি ভর্তুকি সাশ্রয় চার্ট" : "Government Subsidy Savings"}
              </span>
              <h2 className="text-base sm:text-lg font-black text-zinc-900 dark:text-zinc-100 mt-1">
                {lang === "bn" ? "টিসিবি পণ্য দরদাম বনাম বর্তমান বাজার দর" : "TCB Subsidized Rates vs Current Market Price"}
              </h2>
            </div>
            <span className="text-xs text-zinc-500 font-bold">
              {lang === "bn" ? "প্যাকেজে মোট সাশ্রয়: পরিবার প্রতি প্রায় ৩০০–৪০০ টাকা" : "Savings per family: approx ৳300–৳400 per package"}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {TCB_SUBSIDIZED_COMMODITIES.map((c, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-zinc-200 bg-zinc-50/70 p-3.5 dark:border-zinc-800 dark:bg-zinc-850 space-y-2 text-center"
              >
                <span className="text-2xl block">{c.badgeEmoji}</span>
                <h3 className="font-black text-xs text-zinc-800 dark:text-zinc-200 line-clamp-1">
                  {lang === "bn" ? c.nameBn : c.nameEn}
                </h3>
                <div className="flex items-baseline justify-center gap-1.5 font-mono">
                  <span className="text-xl sm:text-2xl font-black text-emerald-700 dark:text-emerald-400">
                    {c.tcbPriceTk} ৳
                  </span>
                  <span className="text-xs text-zinc-400 line-through">
                    {c.marketPriceTk} ৳
                  </span>
                </div>
                <div className="text-[10px] text-emerald-700 dark:text-emerald-400 font-bold bg-emerald-50 dark:bg-emerald-950/60 py-0.5 px-2 rounded-full">
                  {lang === "bn" ? `সাশ্রয় ${c.savingsTk} ৳/${c.unitBn}` : `Save ৳${c.savingsTk}/${c.unitEn}`} • {lang === "bn" ? c.quotaPerPersonBn : c.quotaPerPersonEn}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ========================================================= */}
        {/* 3. NEAREST TCB TRUCK SPOTLIGHT FINDER */}
        {/* ========================================================= */}
        <div className="rounded-3xl border border-zinc-200 bg-zinc-50 p-5 dark:border-zinc-800 dark:bg-zinc-900/60 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Navigation className="h-5 w-5 text-emerald-600" />
              <div>
                <h3 className="text-sm font-black text-zinc-900 dark:text-zinc-100">
                  {lang === "bn" ? "আমার এলাকার নিকটস্থ টিসিবি ট্রাক খুঁজুন" : "Find Nearest TCB Truck in My Area"}
                </h3>
                <p className="text-[11px] text-zinc-500">
                  {lang === "bn" ? "আপনার এলাকা নির্বাচন করুন এবং লাইভ ট্রাক অবস্থান, স্টক ও ডিলার নম্বর দেখুন।" : "Select your area to see nearest truck live GPS spot, remaining inventory and dealer contact."}
                </p>
              </div>
            </div>

            <select
              value={targetAreaFilter}
              onChange={(e) => setTargetAreaFilter(e.target.value)}
              className="rounded-xl border border-zinc-300 bg-white px-3.5 py-2 text-xs font-bold text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
            >
              <option value="">{lang === "bn" ? "-- এলাকা নির্বাচন করুন --" : "-- Select Area --"}</option>
              {[
                { bn: "মিরপুর", en: "Mirpur" },
                { bn: "ফার্মগেট", en: "Farmgate" },
                { bn: "পল্টন", en: "Paltan / Press Club" },
                { bn: "মতিঝিল", en: "Motijheel" },
                { bn: "মোহাম্মদপুর", en: "Mohammadpur" },
                { bn: "উত্তরা", en: "Uttara" },
                { bn: "কারওয়ান বাজার", en: "Karwan Bazar" },
                { bn: "যাত্রাবাড়ী", en: "Jatrabari" },
                { bn: "আজিমপুর", en: "Azimpur" },
                { bn: "রামপুরা", en: "Rampura" },
                { bn: "চট্টগ্রাম", en: "Chattogram" },
                { bn: "রাজশাহী", en: "Rajshahi" },
                { bn: "খুলনা", en: "Khulna" },
              ].map((a, i) => (
                <option key={i} value={a.bn}>
                  📍 {lang === "bn" ? a.bn : a.en}
                </option>
              ))}
            </select>
          </div>

          {nearestTruckSpotlight && (
            <div className="rounded-2xl border-2 border-emerald-400 bg-white p-5 dark:border-emerald-600 dark:bg-zinc-900 shadow-sm animate-in fade-in zoom-in-95 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-3 w-3 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                  </span>
                  <div>
                    <span className="text-[10px] font-mono text-zinc-400 uppercase block font-bold">
                      {lang === "bn" ? "নিকটস্থ সক্রিয় ট্রাক" : "Nearest Active Subsidized Truck"}
                    </span>
                    <h4 className="text-base font-black text-zinc-900 dark:text-white font-mono flex items-center gap-2">
                      <span>🚚 {nearestTruckSpotlight.truckPlateNumber}</span>
                      <span className="text-xs font-normal text-zinc-400">({nearestTruckSpotlight.truckModel})</span>
                    </h4>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className={`rounded-full px-3 py-1 text-xs font-black border ${nearestTruckSpotlight.statusBadgeColor}`}>
                    {nearestTruckSpotlight.saleStatus}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                <div className="rounded-xl bg-zinc-50 dark:bg-zinc-800/60 p-3 space-y-0.5">
                  <span className="text-zinc-400 text-[10px] block font-bold">{lang === "bn" ? "স্থান ও ল্যান্ডমার্ক" : "Spot & Landmark"}</span>
                  <strong className="text-zinc-900 dark:text-white block">
                    📍 {nearestTruckSpotlight.locationNameBn}
                  </strong>
                  <span className="text-[11px] text-zinc-500 block">
                    {nearestTruckSpotlight.landmarkBn}
                  </span>
                </div>

                <div className="rounded-xl bg-zinc-50 dark:bg-zinc-800/60 p-3 space-y-0.5">
                  <span className="text-zinc-400 text-[10px] block font-bold">{lang === "bn" ? "লাইভ অবস্থান ও লাইন" : "Live Spot Status"}</span>
                  <strong className="text-zinc-900 dark:text-white block">
                    {nearestTruckSpotlight.saleStatusBn === "ট্রানজিটে রয়েছে"
                      ? `🚚 গতি: ${nearestTruckSpotlight.currentTransitSpeedKmH} km/h • ${nearestTruckSpotlight.etaToSpotBn}`
                      : `👥 লাইনে প্রায় ${nearestTruckSpotlight.queueLengthPeople} জন (অপেক্ষা: ${nearestTruckSpotlight.estimatedWaitMinutes} মি.)`}
                  </strong>
                  <span className="text-[11px] text-zinc-500 block">
                    {nearestTruckSpotlight.depotOriginBn} থেকে পরিচালিত
                  </span>
                </div>

                <div className="rounded-xl bg-zinc-50 dark:bg-zinc-800/60 p-3 flex flex-col justify-between">
                  <div>
                    <span className="text-zinc-400 text-[10px] block font-bold">{lang === "bn" ? "দায়িত্বরত ডিলার" : "Dealer in Charge"}</span>
                    <strong className="text-zinc-900 dark:text-white text-xs block truncate">
                      {nearestTruckSpotlight.dealerNameBn}
                    </strong>
                  </div>
                  <a
                    href={`tel:${nearestTruckSpotlight.dealerPhone}`}
                    className="mt-1 inline-flex items-center justify-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700 transition-colors shadow-2xs"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>{nearestTruckSpotlight.dealerPhone}</span>
                  </a>
                </div>
              </div>

              {/* Remaining stock bar */}
              <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800 text-xs">
                <span className="text-[11px] font-bold text-zinc-500 mb-1.5 block">
                  📦 {lang === "bn" ? "ট্রাকে অবশিষ্ট লাইভ স্টক:" : "Remaining Inventory in Truck:"}
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-[11px]">
                  <div className="rounded-lg bg-emerald-50 dark:bg-emerald-950/40 p-2 border border-emerald-200 dark:border-emerald-900">
                    <span className="text-zinc-500 text-[10px] block font-bold">🛢️ তেল</span>
                    <strong className="text-emerald-800 dark:text-emerald-300 font-mono">
                      {nearestTruckSpotlight.stock.oilLiters} / {nearestTruckSpotlight.stock.oilTotal} লিটার
                    </strong>
                  </div>
                  <div className="rounded-lg bg-emerald-50 dark:bg-emerald-950/40 p-2 border border-emerald-200 dark:border-emerald-900">
                    <span className="text-zinc-500 text-[10px] block font-bold">🧂 চিনি</span>
                    <strong className="text-emerald-800 dark:text-emerald-300 font-mono">
                      {nearestTruckSpotlight.stock.sugarKg} / {nearestTruckSpotlight.stock.sugarTotal} কেজি
                    </strong>
                  </div>
                  <div className="rounded-lg bg-emerald-50 dark:bg-emerald-950/40 p-2 border border-emerald-200 dark:border-emerald-900">
                    <span className="text-zinc-500 text-[10px] block font-bold">🥣 ডাল</span>
                    <strong className="text-emerald-800 dark:text-emerald-300 font-mono">
                      {nearestTruckSpotlight.stock.lentilKg} / {nearestTruckSpotlight.stock.lentilTotal} কেজি
                    </strong>
                  </div>
                  <div className="rounded-lg bg-emerald-50 dark:bg-emerald-950/40 p-2 border border-emerald-200 dark:border-emerald-900">
                    <span className="text-zinc-500 text-[10px] block font-bold">🌾 চাল</span>
                    <strong className="text-emerald-800 dark:text-emerald-300 font-mono">
                      {nearestTruckSpotlight.stock.riceKg} / {nearestTruckSpotlight.stock.riceTotal} কেজি
                    </strong>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* ========================================================= */}
        {/* 4. SEARCH & STATUS FILTER CONTROLS */}
        {/* ========================================================= */}
        <div className="rounded-3xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900 shadow-xs space-y-4">
          <div className="flex flex-col md:flex-row items-center gap-3">
            <div className="relative w-full md:w-96">
              <Search className="absolute left-3.5 top-2.5 h-4 w-4 text-zinc-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  lang === "bn"
                    ? "স্থান, এলাকা, ল্যান্ডমার্ক বা ডিলারের নাম দিয়ে খুঁজুন..."
                    : "Search location, area, landmark or dealer name..."
                }
                className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 py-2.5 pl-9 pr-4 text-xs font-bold text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-emerald-500 shadow-xs"
              />
            </div>

            {/* Status Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto w-full pb-1 scrollbar-none">
              <button
                onClick={() => setStatusFilter("ALL")}
                className={`whitespace-nowrap px-3 py-1.5 rounded-xl text-xs font-black transition-all ${
                  statusFilter === "ALL"
                    ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 shadow-xs"
                    : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300"
                }`}
              >
                {lang === "bn" ? `সকল পয়েন্ট (${trucksList.length})` : `All Points (${trucksList.length})`}
              </button>
              <button
                onClick={() => setStatusFilter("SELLING")}
                className={`whitespace-nowrap px-3 py-1.5 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 ${
                  statusFilter === "SELLING"
                    ? "bg-emerald-600 text-white shadow-xs"
                    : "bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800"
                }`}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-current animate-ping" />
                <span>{lang === "bn" ? `🟢 বিক্রয় চলছে (${sellingNowCount})` : `🟢 Selling (${sellingNowCount})`}</span>
              </button>
              <button
                onClick={() => setStatusFilter("TRANSIT")}
                className={`whitespace-nowrap px-3 py-1.5 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 ${
                  statusFilter === "TRANSIT"
                    ? "bg-cyan-600 text-white shadow-xs"
                    : "bg-cyan-50 text-cyan-800 dark:bg-cyan-950/40 dark:text-cyan-300 border border-cyan-300 dark:border-cyan-800"
                }`}
              >
                <span>{lang === "bn" ? `🚚 ট্রানজিটে (${inTransitCount})` : `🚚 En Route (${inTransitCount})`}</span>
              </button>
              <button
                onClick={() => setStatusFilter("LIMITED")}
                className={`whitespace-nowrap px-3 py-1.5 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 ${
                  statusFilter === "LIMITED"
                    ? "bg-amber-600 text-white shadow-xs"
                    : "bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300 border border-amber-300 dark:border-amber-800"
                }`}
              >
                <span>{lang === "bn" ? `🟡 স্টক সীমিত (${limitedStockCount})` : `🟡 Low Stock (${limitedStockCount})`}</span>
              </button>
              <button
                onClick={() => setStatusFilter("OUT")}
                className={`whitespace-nowrap px-3 py-1.5 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 ${
                  statusFilter === "OUT"
                    ? "bg-rose-600 text-white shadow-xs"
                    : "bg-rose-50 text-rose-800 dark:bg-rose-950/40 dark:text-rose-300 border border-rose-300 dark:border-rose-800"
                }`}
              >
                <span>{lang === "bn" ? `🔴 স্টক শেষ (${stockOutCount})` : `🔴 Sold Out (${stockOutCount})`}</span>
              </button>
            </div>
          </div>

          {/* City Corporation Filters */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full pb-1 scrollbar-none pt-2 border-t border-zinc-100 dark:border-zinc-800">
            <span className="text-[11px] font-bold text-zinc-400 shrink-0 mr-1">
              {lang === "bn" ? "শহর:" : "City:"}
            </span>
            {["ALL", "ঢাকা উত্তর", "ঢাকা দক্ষিণ", "চট্টগ্রাম", "রাজশাহী", "খুলনা"].map((corp) => (
              <button
                key={corp}
                onClick={() => setSelectedCorp(corp)}
                className={`whitespace-nowrap px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                  selectedCorp === corp
                    ? "bg-emerald-600 text-white shadow-xs"
                    : "bg-zinc-100 hover:bg-zinc-200 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                }`}
              >
                {corp === "ALL" ? (lang === "bn" ? "সকল ট্রাক পয়েন্ট" : "All Points") : corp}
              </button>
            ))}
          </div>
        </div>

        {/* ========================================================= */}
        {/* 5. ALL ACTIVE TCB TRUCK POINTS GRID */}
        {/* ========================================================= */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-black text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
              <Truck className="h-5 w-5 text-emerald-600" />
              <span>{lang === "bn" ? "আজকের সক্রিয় ট্রাকের বিক্রয় স্থান ও লাইভ স্টক" : "Active Truck Points & Live Stock Meters"}</span>
            </h2>
            <span className="text-xs text-zinc-500 font-bold">
              {lang === "bn" ? `মোট ${filteredSpots.length}টি বিক্রয় স্পট প্রদর্শিত` : `Showing ${filteredSpots.length} spots`}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredSpots.map((spot) => (
              <div
                key={spot.spotId}
                className="rounded-3xl border border-zinc-200 bg-white p-5 sm:p-6 shadow-xs hover:border-emerald-400 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900 transition-all flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  {/* Top Bar: Plate, Location, Status */}
                  <div className="flex items-start justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-mono text-xs font-black text-zinc-900 dark:text-white bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 rounded-lg border border-zinc-200 dark:border-zinc-700">
                          🚚 {spot.truckPlateNumber}
                        </span>
                        <span className="text-[10px] font-bold text-zinc-400">
                          {spot.cityCorporationBn}
                        </span>
                      </div>
                      <h3 className="font-black text-base text-zinc-900 dark:text-zinc-100">
                        {lang === "bn" ? spot.locationNameBn : spot.locationNameEn}
                      </h3>
                    </div>

                    <span
                      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[10px] font-black shrink-0 ${spot.statusBadgeColor}`}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-current animate-pulse" />
                      <span>{lang === "bn" ? spot.saleStatusBn : spot.saleStatusEn}</span>
                    </span>
                  </div>

                  {/* Landmark & Queue / Speed */}
                  <div className="space-y-2 text-xs text-zinc-600 dark:text-zinc-300">
                    <div className="flex items-start gap-1.5 text-zinc-500">
                      <MapPin className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{spot.landmarkBn}</span>
                    </div>

                    {/* Transit or Queue Banner */}
                    <div className="rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 p-3 border border-zinc-150 dark:border-zinc-800 space-y-1.5">
                      <div className="flex items-center justify-between text-[11px]">
                        <span>
                          {spot.saleStatusBn === "ট্রানজিটে রয়েছে"
                            ? (lang === "bn" ? "🚚 রুট ট্রানজিট:" : "🚚 Route Transit:")
                            : (lang === "bn" ? "👥 সারিবদ্ধ লাইন:" : "👥 Queue Length:")}
                        </span>
                        <strong className="font-mono text-zinc-900 dark:text-white">
                          {spot.saleStatusBn === "ট্রানজিটে রয়েছে"
                            ? `${spot.currentTransitSpeedKmH} km/h (${spot.etaToSpotBn})`
                            : `${spot.queueLengthPeople} জন (অপেক্ষা: ${spot.estimatedWaitMinutes} মি.)`}
                        </strong>
                      </div>

                      <div className="flex items-center justify-between text-[10px] text-zinc-400">
                        <span>{lang === "bn" ? "উৎস ডিপো:" : "Depot:"} {spot.depotOriginBn}</span>
                        <span>{lang === "bn" ? "সময়সূচি:" : "Time:"} {spot.arrivedTimeBn}</span>
                      </div>
                    </div>

                    {/* Remaining Stock Meters */}
                    <div className="space-y-1.5 pt-1">
                      <span className="text-[10px] font-black uppercase text-zinc-400 tracking-wider block">
                        📦 {lang === "bn" ? "অবশিষ্ট লাইভ স্টক:" : "Remaining Stock:"}
                      </span>
                      <div className="grid grid-cols-2 gap-2 text-[11px]">
                        <div className="rounded-xl border border-zinc-150 bg-zinc-50/50 p-2 dark:border-zinc-800 dark:bg-zinc-850">
                          <div className="flex items-center justify-between text-[10px] text-zinc-400 font-bold mb-1">
                            <span>🛢️ তেল</span>
                            <span>{spot.stock.oilLiters}L</span>
                          </div>
                          <div className="h-1.5 w-full rounded-full bg-zinc-200 dark:bg-zinc-700 overflow-hidden">
                            <div
                              className="h-full rounded-full bg-emerald-500"
                              style={{ width: `${Math.min(100, (spot.stock.oilLiters / spot.stock.oilTotal) * 100)}%` }}
                            />
                          </div>
                        </div>

                        <div className="rounded-xl border border-zinc-150 bg-zinc-50/50 p-2 dark:border-zinc-800 dark:bg-zinc-850">
                          <div className="flex items-center justify-between text-[10px] text-zinc-400 font-bold mb-1">
                            <span>🧂 চিনি</span>
                            <span>{spot.stock.sugarKg}kg</span>
                          </div>
                          <div className="h-1.5 w-full rounded-full bg-zinc-200 dark:bg-zinc-700 overflow-hidden">
                            <div
                              className="h-full rounded-full bg-amber-500"
                              style={{ width: `${Math.min(100, (spot.stock.sugarKg / spot.stock.sugarTotal) * 100)}%` }}
                            />
                          </div>
                        </div>

                        <div className="rounded-xl border border-zinc-150 bg-zinc-50/50 p-2 dark:border-zinc-800 dark:bg-zinc-850">
                          <div className="flex items-center justify-between text-[10px] text-zinc-400 font-bold mb-1">
                            <span>🥣 ডাল</span>
                            <span>{spot.stock.lentilKg}kg</span>
                          </div>
                          <div className="h-1.5 w-full rounded-full bg-zinc-200 dark:bg-zinc-700 overflow-hidden">
                            <div
                              className="h-full rounded-full bg-emerald-500"
                              style={{ width: `${Math.min(100, (spot.stock.lentilKg / spot.stock.lentilTotal) * 100)}%` }}
                            />
                          </div>
                        </div>

                        <div className="rounded-xl border border-zinc-150 bg-zinc-50/50 p-2 dark:border-zinc-800 dark:bg-zinc-850">
                          <div className="flex items-center justify-between text-[10px] text-zinc-400 font-bold mb-1">
                            <span>🌾 চাল</span>
                            <span>{spot.stock.riceKg}kg</span>
                          </div>
                          <div className="h-1.5 w-full rounded-full bg-zinc-200 dark:bg-zinc-700 overflow-hidden">
                            <div
                              className="h-full rounded-full bg-emerald-500"
                              style={{ width: `${Math.min(100, (spot.stock.riceKg / spot.stock.riceTotal) * 100)}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card Bottom: Dealer Name & Direct Call */}
                <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                  <div>
                    <span className="text-[10px] text-zinc-400 block font-bold">
                      {lang === "bn" ? "দায়িত্বরত ডিলার:" : "Dealer:"}
                    </span>
                    <span className="font-bold text-zinc-800 dark:text-zinc-200 text-xs truncate block max-w-[180px]">
                      {spot.dealerNameBn}
                    </span>
                  </div>

                  <a
                    href={`tel:${spot.dealerPhone}`}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 text-white px-3.5 py-1.5 text-xs font-bold hover:bg-emerald-700 transition-colors shadow-2xs self-start sm:self-auto"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>{spot.dealerPhone}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
