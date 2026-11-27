// app/ambulance/page.tsx - Emergency Ambulance Live Readiness, One-Tap Dispatch & Proximity Directory
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import { LIVE_AMBULANCE_FLEET, LiveAmbulanceUnit } from "@/lib/ambulanceLiveTracking";
import {
  ArrowLeft,
  Siren,
  PhoneCall,
  MapPin,
  Clock,
  ShieldCheck,
  Search,
  HeartPulse,
  Activity,
  AlertCircle,
  Radio,
  Zap,
  CheckCircle2,
  Phone,
} from "lucide-react";

export default function AmbulancePage() {
  const { lang } = useLanguage();
  const [search, setSearch] = useState("");
  const [selectedDivision, setSelectedDivision] = useState<string>("ALL");
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [telemetry, setTelemetry] = useState<any>(null);

  // Live ambulance dispatcher telemetry sync
  useEffect(() => {
    async function loadTelemetry() {
      try {
        const res = await fetch("/api/health-telemetry");
        if (res.ok) {
          const data = await res.json();
          setTelemetry(data);
        }
      } catch (e) {
        console.warn("Telemetry error:", e);
      }
    }
    loadTelemetry();
    const timer = setInterval(loadTelemetry, 60 * 60 * 1000);
    return () => clearInterval(timer);
  }, []);

  const filtered = LIVE_AMBULANCE_FLEET.filter((a) => {
    const matchesDiv =
      selectedDivision === "ALL" ||
      a.cityDivisionBn.includes(selectedDivision) ||
      (selectedDivision === "সারাদেশ" && a.cityDivisionBn === "সারাদেশ");

    const matchesCat =
      selectedCategory === "ALL" || a.category === selectedCategory;

    const q = search.toLowerCase().trim();
    const matchesQuery =
      !q ||
      a.nameBn.toLowerCase().includes(q) ||
      a.categoryBn.toLowerCase().includes(q) ||
      a.baseHospitalOrAreaBn.toLowerCase().includes(q) ||
      a.driverOrDoctorNameBn.toLowerCase().includes(q) ||
      a.districtBn.toLowerCase().includes(q) ||
      a.cityDivisionBn.toLowerCase().includes(q);

    return matchesDiv && matchesCat && matchesQuery;
  });

  return (
    <div className="min-h-screen bg-zinc-50 pb-20 dark:bg-zinc-950 font-sans">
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

            <div className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-rose-50 px-3 py-1 text-xs font-bold text-rose-800 dark:border-rose-900 dark:bg-rose-950/60 dark:text-rose-300">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
              </span>
              <span>জাতীয় জরুরি সেবা: ৯৯৯ (বিনামূল্যে ২৪/৭)</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-600 text-white shadow-md shadow-rose-600/20">
                <Siren className="h-7 w-7 animate-bounce" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                  <span>জরুরি অ্যাম্বুলেন্স লাইভ ডিসপ্যাচ হাব</span>
                  <span className="text-xs bg-rose-600 text-white px-2.5 py-0.5 rounded-full font-bold">
                    ২৪ ঘণ্টা লাইভ
                  </span>
                </h1>
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
                  ঢাকা, চট্টগ্রাম ও সিলেট বিভাগ সহ সকল জেলার আইসিইউ ভেন্টিলেটর, কার্ডিয়াক এসি, ফ্রিজিং ও এয়ার অ্যাম্বুলেন্স।
                </p>
              </div>
            </div>

            {/* Quick Emergency 999 Button */}
            <a
              href="tel:999"
              className="inline-flex items-center gap-2 rounded-2xl bg-rose-600 px-5 py-3 text-sm font-black text-white shadow-lg shadow-rose-600/30 hover:bg-rose-700 active:scale-95 transition-all self-start sm:self-auto"
            >
              <PhoneCall className="h-4 w-4 animate-ping" />
              <span>জরুরি ৯৯৯ কল করুন</span>
            </a>
          </div>

          {/* Division Selector */}
          <div className="mt-5 flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            <span className="text-[11px] font-black text-zinc-400 uppercase tracking-wider shrink-0 mr-1">
              বিভাগ:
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
                className={`whitespace-nowrap px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                  selectedDivision === div.id
                    ? "bg-rose-600 text-white shadow-xs"
                    : "bg-zinc-100 hover:bg-zinc-200 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                }`}
              >
                {div.label}
              </button>
            ))}
          </div>

          {/* Search & Category Filter */}
          <div className="mt-3 flex flex-col sm:flex-row items-center gap-3">
            <div className="relative w-full sm:w-80">
              <Search className="absolute left-3.5 top-2.5 h-4 w-4 text-zinc-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="জেলা, এলাকা বা হাসপাতাল দিয়ে খুঁজুন..."
                className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 py-2 pl-9 pr-4 text-xs font-bold text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white focus:outline-hidden shadow-xs"
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto w-full pb-1 scrollbar-none">
              {[
                { id: "ALL", label: "সব ধরন" },
                { id: "ICU_VENTILATOR", label: "আইসিইউ ভেন্টিলেটর" },
                { id: "CARDIAC_AC", label: "কার্ডিয়াক এসি" },
                { id: "FREEZING", label: "মৃতদেহ ফ্রিজিং" },
                { id: "AIR_HELICOPTER", label: "এয়ার অ্যাম্বুলেন্স" },
              ].map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`whitespace-nowrap px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                    selectedCategory === cat.id
                      ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 shadow-xs"
                      : "bg-zinc-100 hover:bg-zinc-200 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Official 24/7 Verified Dispatchers Banner */}
        <div className="rounded-3xl border border-rose-200 dark:border-rose-900/60 bg-white dark:bg-zinc-900 p-5 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
            <div className="flex items-center gap-2">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-500 opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-rose-600" />
              </span>
              <h2 className="text-sm sm:text-base font-black text-zinc-900 dark:text-zinc-100">
                কেন্দ্রীয় ভেরিফায়েড অ্যাম্বুলেন্স কন্ট্রোল রুম ও সরকারি সাশ্রয়ী সেবা
              </h2>
            </div>
            <span className="text-[11px] font-mono text-zinc-400">
              {telemetry?.currentTimeBstBn || "লাইভ রেসপন্স"} • {telemetry?.ambulance?.emergencyReadiness || "সারাদেশে ২৪/৭ সক্রিয়"}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
            <a
              href="tel:999"
              className="p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/40 text-rose-950 dark:text-rose-200 space-y-1 hover:border-rose-400 transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="font-black text-xs">জাতীয় জরুরি সেবা</span>
                <span className="bg-rose-600 text-white text-[9px] font-bold px-1.5 py-0.2 rounded-full">টোল-ফ্রি</span>
              </div>
              <span className="font-mono text-base font-black text-rose-700 dark:text-rose-400 block">৯৯৯</span>
              <p className="text-[10px] text-zinc-500">পুলিশ ও ফায়ার সার্ভিস সেন্ট্রাল ডিসপ্যাচ</p>
            </a>

            <a
              href="tel:102"
              className="p-3.5 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/40 text-amber-950 dark:text-amber-200 space-y-1 hover:border-amber-400 transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="font-black text-xs">ফায়ার সার্ভিস অ্যাম্বুলেন্স</span>
                <span className="bg-amber-600 text-white text-[9px] font-bold px-1.5 py-0.2 rounded-full">সরকারি রেট</span>
              </div>
              <span className="font-mono text-base font-black text-amber-700 dark:text-amber-400 block">১০২ / ০২-২২৩৩৫৫৫৫৫</span>
              <p className="text-[10px] text-zinc-500">ঢাকা শহরের ভেতর মাত্র ৳৩০০ - ৳৫০০</p>
            </a>

            <a
              href="tel:0258154144"
              className="p-3.5 rounded-2xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900/40 text-blue-950 dark:text-blue-200 space-y-1 hover:border-blue-400 transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="font-black text-xs">রেড ক্রিসেন্ট ব্লাড ও আইসিইউ</span>
                <span className="bg-blue-600 text-white text-[9px] font-bold px-1.5 py-0.2 rounded-full">২৪ ঘণ্টা</span>
              </div>
              <span className="font-mono text-base font-black text-blue-700 dark:text-blue-400 block">০২-৫৮১৫৪১৪৪ / ০১৮১৯-১১৪৮৮৮</span>
              <p className="text-[10px] text-zinc-500">অক্সিজেন ও লাইফ সাপোর্ট এসি অ্যাম্বুলেন্স</p>
            </a>

            <a
              href="tel:029336651"
              className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/40 text-emerald-950 dark:text-emerald-200 space-y-1 hover:border-emerald-400 transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="font-black text-xs">আঞ্জুমান মফিদুল ইসলাম</span>
                <span className="bg-emerald-600 text-white text-[9px] font-bold px-1.5 py-0.2 rounded-full">ফ্রি ও সাশ্রয়ী</span>
              </div>
              <span className="font-mono text-base font-black text-emerald-700 dark:text-emerald-400 block">০২-৯৩৩৬৬৫১ / ০২-৯৩৩৭২৫২</span>
              <p className="text-[10px] text-zinc-500">দরিদ্র ও সাধারণ মানুষের জরুরি অ্যাম্বুলেন্স</p>
            </a>
          </div>

          {/* Transparent Ambulance Fares Matrix */}
          <div className="p-3 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-700/80">
            <span className="text-[11px] font-bold text-zinc-700 dark:text-zinc-300 block mb-2">
              💡 স্বচ্ছ ভাড়ার তালিকা (জরুরি মুহূর্তে অতিরিক্ত ভাড়া থেকে বাঁচতে জেনে নিন):
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center text-xs">
              <div className="p-2 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                <span className="text-zinc-500 text-[10px] block">বেসিক নন-এসি</span>
                <span className="font-mono font-bold text-zinc-900 dark:text-white">৳১,৫০০ – ৳২,০০০</span>
              </div>
              <div className="p-2 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                <span className="text-zinc-500 text-[10px] block">স্ট্যান্ডার্ড এসি</span>
                <span className="font-mono font-bold text-zinc-900 dark:text-white">৳২,০০০ – ৳৩,৫০০</span>
              </div>
              <div className="p-2 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                <span className="text-zinc-500 text-[10px] block">আইসিইউ ভেন্টিলেটর</span>
                <span className="font-mono font-bold text-rose-600 dark:text-rose-400">৳৮,০০০ – ৳১২,০০০</span>
              </div>
              <div className="p-2 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                <span className="text-zinc-500 text-[10px] block">লাশবাহী ফ্রিজিং</span>
                <span className="font-mono font-bold text-zinc-900 dark:text-white">৳৩,০০০ – ৳৪,৫০০</span>
              </div>
              <div className="p-2 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 col-span-2 sm:col-span-1">
                <span className="text-zinc-500 text-[10px] block">এয়ার অ্যাম্বুলেন্স</span>
                <span className="font-mono font-bold text-blue-600 dark:text-blue-400">৳১.২ – ১.৮ লাখ</span>
              </div>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-zinc-500">
            বর্তমানে মোট {filtered.length}টি রেডি অ্যাম্বুলেন্স ইউনিট তালিকাভুক্ত
          </span>
          <span className="text-xs text-emerald-600 font-bold flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
            <span>গড় রেসপন্স টাইম: ৫ – ১০ মিনিট</span>
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((amb) => (
            <div
              key={amb.id}
              className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 space-y-4 hover:shadow-md transition-shadow relative overflow-hidden flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
                  <div>
                    <div className="flex items-center gap-1 mb-1">
                      <span className="text-[10px] font-black uppercase text-rose-600 tracking-wider">
                        {amb.categoryBn}
                      </span>
                      <span className="text-[10px] bg-zinc-100 dark:bg-zinc-800 px-1.5 py-0.5 rounded text-zinc-600 dark:text-zinc-400 font-bold">
                        {amb.districtBn}
                      </span>
                    </div>
                    <h3 className="font-black text-base text-zinc-900 dark:text-zinc-100 leading-snug">
                      {amb.nameBn}
                    </h3>
                  </div>

                  <span
                    className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-black shrink-0 ${amb.statusBadgeColor}`}
                  >
                    <span>{amb.currentLiveStatus}</span>
                  </span>
                </div>

                <div className="space-y-1.5 text-xs text-zinc-600 dark:text-zinc-300">
                  <div className="flex items-start gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-rose-600 shrink-0 mt-0.5" />
                    <span>
                      বেস পয়েন্ট: <strong>{amb.baseHospitalOrAreaBn}</strong> ({amb.cityDivisionBn})
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 text-emerald-600 font-bold">
                    <Clock className="h-3.5 w-3.5 shrink-0" />
                    <span>আনুমানিক পৌঁছানোর সময়: ~{amb.estArrivalMins} মিনিট</span>
                  </div>

                  <div className="text-[11px] text-zinc-500">
                    দায়িত্বরত: {amb.driverOrDoctorNameBn}
                  </div>
                </div>

                {/* Features Badges */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {amb.hasVentilator && (
                    <span className="bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300 text-[10px] font-bold px-2 py-0.5 rounded-lg border border-emerald-200 dark:border-emerald-800">
                      ✓ ভেন্টিলেটর
                    </span>
                  )}
                  {amb.hasOxygenCylinder && (
                    <span className="bg-sky-50 text-sky-700 dark:bg-sky-950/50 dark:text-sky-300 text-[10px] font-bold px-2 py-0.5 rounded-lg border border-sky-200 dark:border-sky-800">
                      ✓ সেন্ট্রাল অক্সিজেন
                    </span>
                  )}
                  {amb.hasDefibrillator && (
                    <span className="bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300 text-[10px] font-bold px-2 py-0.5 rounded-lg border border-amber-200 dark:border-amber-800">
                      ✓ ডিফিব্রিলেটর
                    </span>
                  )}
                </div>

                {/* Fare info */}
                <div className="text-[11px] text-zinc-500 bg-zinc-50 dark:bg-zinc-800/60 p-2.5 rounded-xl border border-zinc-100 dark:border-zinc-800">
                  ভাড়া প্রাক্কলন: <span className="font-semibold text-zinc-700 dark:text-zinc-300">{amb.fareEstimateBn}</span>
                </div>
              </div>

              {/* Action Call Buttons */}
              <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between gap-2">
                <a
                  href={`tel:${amb.primaryPhone}`}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-rose-600 px-4 py-2.5 text-xs font-black text-white hover:bg-rose-700 active:scale-95 transition-all shadow-xs"
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>সরাসরি কল: {amb.primaryPhone}</span>
                </a>

                {amb.hotlineEmergency && (
                  <a
                    href={`tel:${amb.hotlineEmergency}`}
                    className="inline-flex items-center justify-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-700 px-3 py-2.5 text-xs font-bold text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                  >
                    <span>হটলাইন</span>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
