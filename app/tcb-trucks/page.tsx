// app/tcb-trucks/page.tsx - Daily TCB Subsidized Truck Sale Spots & Open Market Sale (OMS) Tracker
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import {
  TCB_SUBSIDIZED_COMMODITIES,
  TCB_TRUCK_SPOTS,
  TcbTruckSpot,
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
} from "lucide-react";

export default function TcbTrucksPage() {
  const { lang } = useLanguage();
  const [selectedCorp, setSelectedCorp] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredSpots = TCB_TRUCK_SPOTS.filter((spot) => {
    const matchesCorp =
      selectedCorp === "ALL" || spot.cityCorporationBn === selectedCorp;
    const q = searchQuery.toLowerCase().trim();
    const matchesQuery =
      !q ||
      spot.locationNameBn.toLowerCase().includes(q) ||
      spot.areaBn.toLowerCase().includes(q) ||
      spot.landmarkBn.toLowerCase().includes(q) ||
      spot.dealerNameBn.toLowerCase().includes(q);

    return matchesCorp && matchesQuery;
  });

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 pb-20 font-sans">
      {/* Header */}
      <div className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-2">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-500 hover:text-emerald-700 dark:text-zinc-400 transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{lang === "bn" ? "মূল পাতায় ফিরুন" : "Back to Home"}</span>
            </Link>

            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-300 bg-emerald-50 px-3.5 py-1 text-xs font-black text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>বাণিজ্য মন্ত্রণালয় ও টিসিবি কর্তৃক ভর্তুকি মূল্যে বিক্রয় কার্যক্রম</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-700 text-white shadow-md shadow-emerald-600/20">
                <Truck className="h-7 w-7" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                  <span>টিসিবি ট্রাকসেল স্পট ও ভর্তুকি পণ্য ট্র্যাকার</span>
                  <span className="text-xs bg-emerald-600 text-white px-2.5 py-0.5 rounded-full font-bold">
                    LIVE
                  </span>
                </h1>
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
                  আজকের টিসিবি ট্রাকের বিক্রয় স্থান, লাইন স্ট্যাটাস এবং তেল, ডাল, চিনি ও চালের সাশ্রয়ী মূল্যতালিকা।
                </p>
              </div>
            </div>

            <div className="text-xs bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 text-amber-900 dark:text-amber-300 px-3.5 py-2 rounded-2xl self-start sm:self-auto font-semibold">
              ⏰ বিক্রয় শুরু: প্রতিদিন সকাল ৯:৩০ AM
            </div>
          </div>

          {/* Search & Filter */}
          <div className="mt-6 flex flex-col sm:flex-row items-center gap-3">
            <div className="relative w-full sm:w-80">
              <Search className="absolute left-3.5 top-2.5 h-4 w-4 text-zinc-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="এলাকা বা মোড়ের নাম দিয়ে খুঁজুন..."
                className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 py-2.5 pl-9 pr-4 text-xs font-bold text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white focus:outline-hidden shadow-xs"
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto w-full pb-1 scrollbar-none">
              {["ALL", "ঢাকা উত্তর", "ঢাকা দক্ষিণ"].map((corp) => (
                <button
                  key={corp}
                  onClick={() => setSelectedCorp(corp)}
                  className={`whitespace-nowrap px-4 py-2 rounded-xl text-xs font-bold transition-all shrink-0 ${
                    selectedCorp === corp
                      ? "bg-emerald-600 text-white shadow-xs"
                      : "bg-zinc-100 hover:bg-zinc-200 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                  }`}
                >
                  {corp === "ALL" ? "সকল ট্রাক পয়েন্ট" : corp}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* ============================================================== */}
        {/* 1. TODAY'S TCB PRICE TABLE VS MARKET PRICE */}
        {/* ============================================================== */}
        <div className="rounded-3xl border border-emerald-300/80 bg-white p-6 sm:p-8 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-emerald-800 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-950 px-2.5 py-0.5 rounded-full">
                ভর্তুকি সাশ্রয় চার্ট
              </span>
              <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 mt-1">
                টিসিবি পণ্যের নির্ধারিত দরদাম বনাম বাজার মূল্য
              </h2>
            </div>
            <span className="text-xs text-zinc-500 font-bold">
              প্যাকেজে মোট সাশ্রয়: প্রতি পরিবারে প্রায় ৩০০–৪০০ টাকা
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
            {TCB_SUBSIDIZED_COMMODITIES.map((c, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-zinc-200 bg-zinc-50/70 p-4 dark:border-zinc-800 dark:bg-zinc-850 space-y-2 text-center"
              >
                <h3 className="font-black text-xs text-zinc-800 dark:text-zinc-200">
                  {c.nameBn}
                </h3>
                <div className="flex items-baseline justify-center gap-1.5 font-mono">
                  <span className="text-2xl font-black text-emerald-700 dark:text-emerald-400">
                    {c.tcbPriceTk} ৳
                  </span>
                  <span className="text-xs text-zinc-400 line-through">
                    {c.marketPriceTk} ৳
                  </span>
                </div>
                <div className="text-[10px] text-emerald-700 dark:text-emerald-400 font-bold bg-emerald-50 dark:bg-emerald-950/60 py-0.5 px-2 rounded-full">
                  সাশ্রয় {c.savingsTk} ৳/{c.unitBn} • {c.quotaPerPersonBn}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ============================================================== */}
        {/* 2. TODAY'S ACTIVE TRUCK SALE SPOTS */}
        {/* ============================================================== */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-black text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
              <Truck className="h-5 w-5 text-emerald-600" />
              <span>আজকের সক্রিয় ট্রাকের বিক্রয় স্থান ও লাইভ স্টক</span>
            </h2>
            <span className="text-xs text-zinc-500">
              {filteredSpots.length}টি বিক্রয় স্পট
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredSpots.map((spot) => (
              <div
                key={spot.spotId}
                className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
                    <div>
                      <span className="text-[10px] font-black uppercase text-emerald-700 dark:text-emerald-400 tracking-wider">
                        {spot.cityCorporationBn} • {spot.areaBn}
                      </span>
                      <h3 className="font-black text-base text-zinc-900 dark:text-zinc-100 mt-0.5">
                        {spot.locationNameBn}
                      </h3>
                    </div>

                    <span
                      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-black shrink-0 ${spot.statusBadgeColor}`}
                    >
                      <span>{spot.saleStatus}</span>
                    </span>
                  </div>

                  <div className="space-y-1.5 text-xs text-zinc-600 dark:text-zinc-300">
                    <div className="flex items-start gap-1.5 text-zinc-500">
                      <MapPin className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{spot.landmarkBn}</span>
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <span>আগমন সময়: <strong>{spot.arrivedTimeBn}</strong></span>
                      <span className="text-amber-600 font-bold flex items-center gap-1">
                        <Users className="h-3.5 w-3.5" />
                        <span>লাইনে প্রায় {spot.queueLengthPeople} জন</span>
                      </span>
                    </div>

                    <div className="text-[11px] text-zinc-400">
                      দায়িত্বরত: {spot.dealerNameBn}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {spot.assignedItems.map((item, i) => (
                      <span
                        key={i}
                        className="rounded-lg bg-zinc-100 px-2 py-0.5 text-[10px] font-bold text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                      >
                        ✓ {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
                  <span className="text-xs text-zinc-500">
                    ডিলারের সরাসরি নম্বর:
                  </span>
                  <a
                    href={`tel:${spot.dealerPhone}`}
                    className="inline-flex items-center gap-1 rounded-xl bg-emerald-600 text-white px-3 py-1.5 text-xs font-bold hover:bg-emerald-700 transition-colors shadow-xs"
                  >
                    <PhoneCall className="h-3 w-3" />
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
