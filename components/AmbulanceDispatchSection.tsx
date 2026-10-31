// components/AmbulanceDispatchSection.tsx - Emergency Ambulance Live Dispatch Hub for Homepage
"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import { LIVE_AMBULANCE_FLEET, LiveAmbulanceUnit } from "@/lib/ambulanceLiveTracking";
import {
  Siren,
  PhoneCall,
  Phone,
  MapPin,
  Clock,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Activity,
  HeartPulse,
  Radio,
} from "lucide-react";

export function AmbulanceDispatchSection() {
  const { lang } = useLanguage();
  const [selectedDivision, setSelectedDivision] = useState<string>("ALL");
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");

  const filtered = useMemo(() => {
    return LIVE_AMBULANCE_FLEET.filter((a) => {
      const matchDiv =
        selectedDivision === "ALL" ||
        a.cityDivisionBn.includes(selectedDivision) ||
        (selectedDivision === "সারাদেশ" && a.cityDivisionBn === "সারাদেশ");

      const matchCat =
        selectedCategory === "ALL" || a.category === selectedCategory;

      return matchDiv && matchCat;
    }).slice(0, 6); // Top 6 units for home display
  }, [selectedDivision, selectedCategory]);

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-rose-200 dark:border-rose-900/60 bg-white dark:bg-zinc-900 p-5 sm:p-7 shadow-xs space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-rose-100 dark:border-zinc-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-600 text-white shadow-md shadow-rose-600/25 shrink-0">
              <Siren className="h-6 w-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-lg sm:text-xl font-black text-zinc-900 dark:text-zinc-100">
                  জরুরি অ্যাম্বুলেন্স লাইভ ডিসপ্যাচ হাব
                </h2>
                <span className="text-[10px] bg-rose-600 text-white font-black px-2.5 py-0.5 rounded-full flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-white animate-ping" />
                  <span>২৪ ঘণ্টা লাইভ</span>
                </span>
              </div>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">
                ঢাকা, চট্টগ্রাম ও সিলেট বিভাগ সহ সকল জেলার আইসিইউ ভেন্টিলেটর, কার্ডিয়াক এসি ও ফ্রিজিং অ্যাম্বুলেন্স।
              </p>
            </div>
          </div>

          {/* Emergency 999 1-Tap Call */}
          <div className="flex items-center gap-2 flex-wrap self-start sm:self-auto">
            <a
              href="tel:999"
              className="inline-flex items-center gap-1.5 rounded-2xl bg-rose-600 px-4 py-2.5 text-xs font-black text-white shadow-md shadow-rose-600/30 hover:bg-rose-700 active:scale-95 transition-all"
            >
              <PhoneCall className="h-3.5 w-3.5 animate-bounce" />
              <span>জরুরি ৯৯৯ কল করুন</span>
            </a>
            <Link
              href="/ambulance"
              className="inline-flex items-center gap-1 rounded-2xl border border-zinc-200 dark:border-zinc-700 px-3.5 py-2.5 text-xs font-bold text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            >
              <span>সকল অ্যাম্বুলেন্স ({LIVE_AMBULANCE_FLEET.length}+)</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Division Filter */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs font-bold">
          <span className="text-[11px] font-black text-zinc-400 uppercase tracking-wider shrink-0 mr-1">
            অঞ্চল:
          </span>
          {[
            { id: "ALL", label: "সব অঞ্চল" },
            { id: "ঢাকা", label: "🏛️ ঢাকা বিভাগ" },
            { id: "চট্টগ্রাম", label: "🌊 চট্টগ্রাম বিভাগ" },
            { id: "সিলেট", label: "🍃 সিলেট বিভাগ" },
            { id: "সারাদেশ", label: "🚁 সারাদেশ (এয়ার/ফ্রিজিং)" },
          ].map((div) => (
            <button
              key={div.id}
              onClick={() => setSelectedDivision(div.id)}
              className={`whitespace-nowrap px-3 py-1.5 rounded-xl cursor-pointer transition-all shrink-0 ${
                selectedDivision === div.id
                  ? "bg-rose-600 text-white shadow-xs"
                  : "bg-zinc-100 hover:bg-zinc-200 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
              }`}
            >
              {div.label}
            </button>
          ))}
        </div>

        {/* Ready Units Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((amb) => (
            <div
              key={amb.id}
              className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-800/40 p-4 space-y-3 flex flex-col justify-between hover:border-rose-300 transition-colors"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-black uppercase text-rose-600 bg-rose-50 dark:bg-rose-950/60 px-2 py-0.5 rounded-md">
                    {amb.categoryBn}
                  </span>
                  <span className="text-[10px] font-mono text-zinc-400">{amb.districtBn}</span>
                </div>
                <h3 className="font-black text-sm text-zinc-900 dark:text-zinc-100 leading-snug">
                  {amb.nameBn}
                </h3>
                <p className="text-[11px] text-zinc-500 flex items-center gap-1">
                  <MapPin className="h-3 w-3 shrink-0" />
                  <span className="truncate">{amb.baseHospitalOrAreaBn}</span>
                </p>
                <p className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                  {amb.fareEstimateBn}
                </p>
              </div>

              <div className="pt-2 border-t border-zinc-200 dark:border-zinc-700 flex items-center justify-between gap-2">
                <a
                  href={`tel:${amb.primaryPhone.replace(/-/g, "")}`}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white px-3 py-1.5 text-xs font-black shadow-xs active:scale-95 transition-all"
                >
                  <Phone className="h-3 w-3 fill-current" />
                  <span className="font-mono">{amb.primaryPhone}</span>
                </a>
                <span className="text-[10px] font-bold text-zinc-400">
                  ⏱️ {amb.estArrivalMins} মিনিটে ডিসপ্যাচ
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Transparent Fare Reference Strip */}
        <div className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-700/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2">
            <span className="font-bold text-zinc-700 dark:text-zinc-300">
              💡 স্বচ্ছ ভাড়ার তালিকা:
            </span>
            <span className="text-zinc-500">
              নন-এসি ৳১,৫০০ – ৳২,০০০ | এসি ৳২,০০০ – ৳৩,৫০০ | আইসিইউ ৳৮,০০০ – ৳১২,০০০
            </span>
          </div>
          <Link
            href="/ambulance"
            className="font-bold text-rose-600 dark:text-rose-400 hover:underline shrink-0"
          >
            পূর্ণাঙ্গ রেট ও অপারেটর তালিকা ➔
          </Link>
        </div>
      </div>
    </section>
  );
}
