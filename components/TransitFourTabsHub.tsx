// components/TransitFourTabsHub.tsx - 4 Interactive Transit Tabs: Metro/Bus, Trains/Launches, Flights, Civic Documents
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Train,
  Bus,
  Ship,
  Plane,
  FileText,
  Clock,
  ArrowRight,
  ExternalLink,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  Radio,
} from "lucide-react";
import { getMetroSystemStatus, getBstDate, MetroSystemLiveStatus } from "@/lib/metroLiveTracking";
import { CITIZEN_CHECKLIST_DATA } from "@/lib/healthcarePricingData";
import { toBnDigit } from "@/lib/bangladeshDateHelper";
import { DhakaLocalBusFinder } from "@/components/DhakaLocalBusFinder";

export function TransitFourTabsHub() {
  type TransitTab = "metro_bus" | "train_launch" | "flight" | "civic_fees";
  const [activeTab, setActiveTab] = useState<TransitTab>("metro_bus");

  // Metro & BST live telemetry (auto-refreshes every 15 seconds)
  const [metroStatus, setMetroStatus] = useState<MetroSystemLiveStatus | null>(null);
  const [bstTotalMins, setBstTotalMins] = useState<number>(720);
  const [bstDay, setBstDay] = useState<number>(0);

  useEffect(() => {
    const syncLiveTransit = () => {
      const bst = getBstDate();
      setMetroStatus(getMetroSystemStatus(bst));
      setBstTotalMins(bst.getHours() * 60 + bst.getMinutes());
      setBstDay(bst.getDay());
    };
    syncLiveTransit();
    const timer = setInterval(syncLiveTransit, 15000);
    return () => clearInterval(timer);
  }, []);

  // Helper to compute live train/launch status badge based on current BST time
  const getLiveDepartureStatus = (depHour: number, depMin: number, offDayIndex?: number) => {
    if (offDayIndex !== undefined && bstDay === offDayIndex) {
      return {
        label: "🔴 আজ সাপ্তাহিক বন্ধ",
        cls: "bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300",
      };
    }
    const depMins = depHour * 60 + depMin;
    const diff = depMins - bstTotalMins;
    if (diff > 60) {
      const hrs = Math.floor(diff / 60);
      const mins = diff % 60;
      return {
        label: `🕒 আর ${toBnDigit(hrs)} ঘণ্টা ${toBnDigit(mins)} মি. পর ছাড়বে`,
        cls: "bg-sky-100 text-sky-800 dark:bg-sky-950/60 dark:text-sky-300",
      };
    }
    if (diff > 0 && diff <= 60) {
      return {
        label: `🟡 বোর্ডিং চলছে (${toBnDigit(diff)} মি. বাকি)`,
        cls: "bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 animate-pulse",
      };
    }
    if (diff <= 0 && diff >= -300) {
      return {
        label: "🟢 যাত্রাপথে সচল (On Route)",
        cls: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300",
      };
    }
    return {
      label: "✔️ আজকের ট্রিপ সম্পন্ন",
      cls: "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300",
    };
  };

  // Collapsible document checklist state
  const [expandedChecklistId, setExpandedChecklistId] = useState<string | null>("chk-passport");

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-sky-200 dark:border-sky-900/50 bg-white dark:bg-zinc-900 p-5 sm:p-8 shadow-sm space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-100 dark:border-zinc-800 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-sky-500 animate-pulse" />
              <span className="text-xs font-black uppercase tracking-wider text-sky-700 dark:text-sky-300">
                স্মার্ট ট্রানজিট ও নাগরিক যাতায়াত হাব
              </span>
              {metroStatus?.currentBstTimeStr && (
                <span className="inline-flex items-center gap-1 rounded-full bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800 px-2 py-0.5 text-[10px] font-bold text-sky-700 dark:text-sky-300">
                  <Radio className="h-2.5 w-2.5 text-emerald-500 animate-pulse" />
                  BST {toBnDigit(metroStatus.currentBstTimeStr)} লাইভ
                </span>
              )}
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-white mt-1">
              🚌 যাতায়াত, মেট্রো, বাস রুট ও সরকারি ফি গাইড
            </h2>
          </div>

          {/* 4 Interactive Segmented Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none bg-zinc-100 dark:bg-zinc-800 p-1 rounded-2xl">
            {[
              { id: "metro_bus", labelBn: "🚇 মেট্রোরেল ও বাস", icon: Bus },
              { id: "train_launch", labelBn: "🚆 ট্রেন ও লঞ্চ", icon: Train },
              { id: "flight", labelBn: "✈️ ফ্লাইট ও বিমানবন্দর", icon: Plane },
              { id: "civic_fees", labelBn: "🛂 পাসপোর্ট ও সরকারি ফি", icon: FileText },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as TransitTab)}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                    isActive
                      ? "bg-sky-600 text-white shadow-xs"
                      : "text-zinc-600 dark:text-zinc-300 hover:text-zinc-900"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{tab.labelBn}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* TAB 1: METRO RAIL & BUS ROUTE FINDER */}
        {activeTab === "metro_bus" && (
          <div className="space-y-6 animate-in fade-in duration-200">
            {/* Metro Quick Status Bar */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="p-4 rounded-2xl bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase font-black text-sky-700 dark:text-sky-300">
                    MRT Line-6 লাইভ স্ট্যাটাস
                  </span>
                  {metroStatus?.isOpen && (
                    <span className="text-[10px] font-black bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 px-2 py-0.5 rounded-full">
                      {toBnDigit(metroStatus.activeTrainsCount)}টি ট্রেন লাইনে সচল
                    </span>
                  )}
                </div>
                <p className="font-black text-sm text-sky-950 dark:text-white">
                  {metroStatus?.isOpen
                    ? "🟢 ট্রেন চলাচল স্বাভাবিক (উত্তরা ⇋ মতিঝিল)"
                    : "🔴 মেট্রোরেল এই মুহূর্তে বন্ধ"}
                </p>
                <p className="text-[11px] text-zinc-600 dark:text-zinc-400">
                  {metroStatus?.isOpen
                    ? `হেডওয়ে: প্রতি ${toBnDigit(metroStatus.headwayMinutes)} মিনিট পরপর (${
                        metroStatus.currentMode === "PEAK" ? "পিক আওয়ার" : "অফ-পিক আওয়ার"
                      })`
                    : metroStatus?.operatingHoursNoticeBn || "সকাল ৭:১০ টা থেকে রাত ৯:৪০ টা"}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 space-y-1">
                <span className="text-[10px] uppercase font-black text-indigo-700 dark:text-indigo-300">
                  সর্বশেষ ট্রেন শিডিউল
                </span>
                <p className="font-black text-sm text-indigo-950 dark:text-white">
                  মতিঝিল থেকে রাত ৯:৪০ টা • উত্তরা থেকে ৯:০০ টা
                </p>
                <p className="text-[11px] text-zinc-600 dark:text-zinc-400">
                  এমআরটি পাসে ১০% সরকারি ছাড় প্রযোজ্য
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 space-y-1">
                <span className="text-[10px] uppercase font-black text-emerald-700 dark:text-emerald-400">
                  মেট্রো এক্সিট গেট ও লাইভ রাডার
                </span>
                <p className="font-black text-sm text-emerald-950 dark:text-white">
                  ১৬টি স্টেশনের দিকনির্দেশক ও পরবর্তী ট্রেন
                </p>
                <Link
                  href="/metro"
                  className="text-[11px] font-bold text-emerald-700 dark:text-emerald-300 underline inline-flex items-center gap-1"
                >
                  <span>পূর্ণাঙ্গ এক্সিট গেট ম্যাপ ও লাইভ ট্র্যাকার দেখুন</span>
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </div>

            {/* A-to-B Bus Route & Fare Finder */}
            <DhakaLocalBusFinder />
          </div>
        )}

        {/* TAB 2: INTERCITY TRAINS & LAUNCH SCHEDULE */}
        {activeTab === "train_launch" && (
          <div className="space-y-4 animate-in fade-in duration-200">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Trains Card */}
              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-3 bg-zinc-50/40 dark:bg-zinc-850">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Train className="h-4 w-4 text-emerald-600" />
                    <h3 className="font-black text-sm text-zinc-900 dark:text-white">
                      ঢাকা থেকে প্রধান আন্তঃনগর ট্রেন (লাইভ স্ট্যাটাস)
                    </h3>
                  </div>
                  <Link href="/trains" className="text-xs font-bold text-emerald-600 hover:underline">
                    সব ট্রেন ➔
                  </Link>
                </div>

                <div className="space-y-2 text-xs">
                  {[
                    {
                      name: "পারাবত এক্সপ্রেস (৭০৯)",
                      route: "ঢাকা ➔ সিলেট • ছাড়ে সকাল ৬:২০",
                      fare: "শোভন: ৳ ৩৭৫",
                      depH: 6,
                      depM: 20,
                      offDay: 2, // Tuesday
                    },
                    {
                      name: "সুবর্ণ এক্সপ্রেস (৭০১)",
                      route: "ঢাকা ➔ চট্টগ্রাম • ছাড়ে বিকাল ৪:৩০",
                      fare: "স্নিগ্ধা: ৳ ৭২৫",
                      depH: 16,
                      depM: 30,
                      offDay: 1, // Monday
                    },
                    {
                      name: "কক্সবাজার এক্সপ্রেস (৮১৩)",
                      route: "ঢাকা ➔ কক্সবাজার • ছাড়ে রাত ১০:৩০",
                      fare: "শোভন: ৳ ৬৯৫",
                      depH: 22,
                      depM: 30,
                      offDay: 1, // Monday
                    },
                  ].map((tr, i) => {
                    const st = getLiveDepartureStatus(tr.depH, tr.depM, tr.offDay);
                    return (
                      <div
                        key={i}
                        className="p-2.5 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 flex items-center justify-between gap-2"
                      >
                        <div>
                          <p className="font-black text-zinc-900 dark:text-white">{tr.name}</p>
                          <p className="text-[10px] text-zinc-500">{tr.route}</p>
                        </div>
                        <div className="flex flex-col items-end gap-1 shrink-0">
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${st.cls}`}>
                            {st.label}
                          </span>
                          <span className="text-[10px] font-semibold text-zinc-500">{tr.fare}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Launches Card */}
              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-3 bg-zinc-50/40 dark:bg-zinc-850">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Ship className="h-4 w-4 text-sky-600" />
                    <h3 className="font-black text-sm text-zinc-900 dark:text-white">
                      সদরঘাট লঞ্চ টার্মিনাল (লাইভ স্ট্যাটাস)
                    </h3>
                  </div>
                  <Link href="/launches" className="text-xs font-bold text-sky-600 hover:underline">
                    সব লঞ্চ ➔
                  </Link>
                </div>

                <div className="space-y-2 text-xs">
                  {[
                    {
                      name: "ময়ূর-৭ / রফ রফ-২",
                      route: "ঢাকা ➔ চাঁদপুর • সকাল ৭:০০ থেকে প্রতি ঘণ্টায়",
                      fare: "চেয়ার: ৳ ১৫০",
                      depH: Math.min(22, Math.max(7, Math.floor(bstTotalMins / 60) + 1)),
                      depM: 0,
                    },
                    {
                      name: "কর্ণফুলী-১১ / প্রিন্স অব আওলাদ",
                      route: "ঢাকা ➔ ভোলা (ইলিশা) • ছাড়ে রাত ৮:০০",
                      fare: "ডেক: ৳ ৩৫০",
                      depH: 20,
                      depM: 0,
                    },
                    {
                      name: "এমভি মানামী / সুন্দরবন-১৬",
                      route: "ঢাকা ➔ বরিশাল • ছাড়ে রাত ৮:৪৫ - ৯:০০",
                      fare: "ডেক: ৳ ৩৫০ | কেবিন: ৳ ১৫০০+",
                      depH: 20,
                      depM: 45,
                    },
                  ].map((ln, i) => {
                    const st = getLiveDepartureStatus(ln.depH, ln.depM);
                    return (
                      <div
                        key={i}
                        className="p-2.5 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 flex items-center justify-between gap-2"
                      >
                        <div>
                          <p className="font-black text-zinc-900 dark:text-white">{ln.name}</p>
                          <p className="text-[10px] text-zinc-500">{ln.route}</p>
                        </div>
                        <div className="flex flex-col items-end gap-1 shrink-0">
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${st.cls}`}>
                            {st.label}
                          </span>
                          <span className="text-[10px] font-semibold text-zinc-500">{ln.fare}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: FLIGHTS & AIRPORTS */}
        {activeTab === "flight" && (
          <div className="space-y-4 animate-in fade-in duration-200">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 space-y-1">
                <span className="text-[10px] uppercase font-black text-amber-700 dark:text-amber-400">
                  হযরত শাহজালাল বিমানবন্দর (DAC)
                </span>
                <p className="font-black text-sm text-zinc-900 dark:text-white">
                  🟢 রানওয়ে ও টার্মিনাল ১, ২ ও ৩ সচল
                </p>
                <p className="text-[11px] text-zinc-600 dark:text-zinc-400">
                  আন্তর্জাতিক ফ্লাইটে ৩ ঘণ্টা এবং অভ্যন্তরীণ ফ্লাইটে ১.৫ ঘণ্টা পূর্বে পৌঁছান।
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800 space-y-1">
                <span className="text-[10px] uppercase font-black text-sky-700 dark:text-sky-300">
                  অভ্যন্তরীণ রুট সময়সূচি
                </span>
                <p className="font-black text-sm text-zinc-900 dark:text-white">
                  কক্সবাজার, সিলেট, চট্টগ্রাম, সৈয়দপুর
                </p>
                <p className="text-[11px] text-zinc-600 dark:text-zinc-400">
                  বিমান বাংলাদেশ, ইউএস-বাংলা ও নভোএয়ার নিয়মিত শিডিউল।
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 space-y-1">
                <span className="text-[10px] uppercase font-black text-emerald-700 dark:text-emerald-400">
                  এয়ারপোর্ট যাতায়াত
                </span>
                <p className="font-black text-sm text-zinc-900 dark:text-white">
                  এলিভেটেড এক্সপ্রেসওয়ে ও বিআরটিসি শাটল
                </p>
                <p className="text-[11px] text-zinc-600 dark:text-zinc-400">
                  ফার্মগেট থেকে এয়ারপোর্টে মাত্র ১৫-২০ মিনিটে এক্সপ্রেসওয়ে দিয়ে পৌঁছানো যায়।
                </p>
              </div>
            </div>

            <div className="text-center pt-2">
              <Link
                href="/flights"
                className="inline-flex items-center gap-1.5 rounded-full bg-sky-600 text-white px-5 py-2 text-xs font-bold hover:bg-sky-700 transition-colors shadow-xs"
              >
                <span>ফ্লাইট শিডিউল ও লাইভ FIDS বোর্ড দেখুন</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        )}

        {/* TAB 4: PASSPORT, BRTA & NID CIVIC CHECKLIST */}
        {activeTab === "civic_fees" && (
          <div className="space-y-4 animate-in fade-in duration-200">
            <div className="rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 p-3.5 flex items-center gap-2.5 text-xs text-emerald-900 dark:text-emerald-200">
              <ShieldCheck className="h-5 w-5 text-emerald-600 shrink-0" />
              <p>
                <strong>📋 দালালমুক্ত সরকারি সেবার গাইড:</strong> পাসপোর্ট, এনআইডি বা ড্রাইভিং লাইসেন্স করতে কোনো দালালকে টাকা দেবেন না। নিচে প্রয়োজনীয় কাগজপত্রের তালিকা দেওয়া হলো।
              </p>
            </div>

            <div className="space-y-3">
              {CITIZEN_CHECKLIST_DATA.map((item) => {
                const isExpanded = expandedChecklistId === item.id;
                return (
                  <div
                    key={item.id}
                    className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-850 p-4 transition-all"
                  >
                    <button
                      onClick={() => setExpandedChecklistId(isExpanded ? null : item.id)}
                      className="w-full flex items-center justify-between gap-3 text-left font-bold text-xs sm:text-sm text-zinc-900 dark:text-white cursor-pointer"
                    >
                      <div className="flex items-center gap-2">
                        <FileText className="h-4 w-4 text-emerald-600 shrink-0" />
                        <span>{item.serviceTitleBn}</span>
                        <span className="text-[11px] font-bold text-emerald-700 bg-emerald-100 dark:bg-emerald-950 px-2 py-0.5 rounded-md">
                          ফি: {item.officialFeeBn}
                        </span>
                      </div>
                      {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                    </button>

                    {isExpanded && (
                      <div className="mt-3 pt-3 border-t border-zinc-100 dark:border-zinc-800 space-y-2.5 text-xs text-zinc-600 dark:text-zinc-300 animate-in fade-in duration-150">
                        <p className="font-black text-zinc-800 dark:text-zinc-200">প্রয়োজনীয় কাগজপত্র:</p>
                        <ul className="space-y-1 list-disc pl-4 text-[11px]">
                          {item.requiredDocumentsBn.map((doc, i) => (
                            <li key={i}>{doc}</li>
                          ))}
                        </ul>

                        <div className="p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-[11px] text-amber-900 dark:text-amber-200">
                          <strong>💡 পরামর্শ:</strong> {item.tipsBn}
                        </div>

                        <div className="pt-1 flex items-center justify-end">
                          <a
                            href={item.officialPortalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 hover:underline"
                          >
                            <span>সরকারি অফিশিয়াল পোর্টালে যান</span>
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
