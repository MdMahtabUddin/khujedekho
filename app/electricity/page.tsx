// app/electricity/page.tsx - Bangladesh Electricity & Loadshedding Live Schedule / Outage Guide
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import {
  AREA_OUTAGE_SCHEDULES,
  POWER_DISTRIBUTORS,
  AreaOutageSchedule,
} from "@/lib/electricityLoadsheddingData";
import {
  Zap,
  ArrowLeft,
  Search,
  PhoneCall,
  ShieldCheck,
  AlertTriangle,
  Clock,
  MapPin,
  CheckCircle2,
  HelpCircle,
  ExternalLink,
  Radio,
  Flame,
  MessageCircle,
} from "lucide-react";

export default function ElectricityPage() {
  const { lang } = useLanguage();
  const [selectedDistributor, setSelectedDistributor] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredAreas = AREA_OUTAGE_SCHEDULES.filter((area) => {
    const matchesDistributor =
      selectedDistributor === "ALL" || area.distributorId === selectedDistributor;
    const q = searchQuery.toLowerCase().trim();
    const matchesQuery =
      !q ||
      area.areaNameBn.toLowerCase().includes(q) ||
      area.areaNameEn.toLowerCase().includes(q) ||
      area.distributorNameBn.toLowerCase().includes(q) ||
      area.divisionBn.toLowerCase().includes(q);

    return matchesDistributor && matchesQuery;
  });

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 pb-20 font-sans">
      {/* Top Header */}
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

            <div className="inline-flex items-center gap-2 rounded-full border border-amber-300 bg-amber-50 px-3.5 py-1 text-xs font-black text-amber-900 dark:border-amber-900 dark:bg-amber-950/60 dark:text-amber-300">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
              </span>
              <span>জাতীয় বিদ্যুৎ অভিযোগ হটলাইন: ডেসকো ১৬১২০ • ডিপিডিসি ১৬১১৬</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500 text-white shadow-md shadow-amber-500/20">
                <Zap className="h-7 w-7" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                  <span>বাংলাদেশ বিদ্যুৎ ও লোডশেডিং লাইভ নোটিস</span>
                  <span className="text-xs bg-amber-500 text-white px-2.5 py-0.5 rounded-full font-bold">
                    LIVE
                  </span>
                </h1>
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
                  ডেসকো, ডিপিডিসি, নেসকো, ওজোপাডিকো ও পল্লী বিদ্যুতের এলাকাভিত্তিক বিদ্যুৎ সরবরাহ ও শাটডাউন নোটিস।
                </p>
              </div>
            </div>

            {/* Quick Complain Button */}
            <a
              href="tel:16120"
              className="inline-flex items-center gap-2 rounded-2xl bg-amber-600 px-4 py-2.5 text-xs font-black text-white hover:bg-amber-700 shadow-md shadow-amber-600/20 active:scale-95 transition-all self-start sm:self-auto"
            >
              <PhoneCall className="h-4 w-4" />
              <span>জরুরি ডেসকো ১৬১২০ কল</span>
            </a>
          </div>

          {/* Search Bar */}
          <div className="mt-6 flex flex-col sm:flex-row items-center gap-3">
            <div className="relative w-full sm:w-96">
              <Search className="absolute left-3.5 top-2.5 h-4 w-4 text-zinc-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="এলাকা লিখে খুঁজুন (যেমন: মিরপুর ১০, ধানমন্ডি, উত্তরা, আগ্রাবাদ)..."
                className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 py-2.5 pl-9 pr-4 text-xs font-bold text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white focus:outline-hidden shadow-xs"
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto w-full pb-1 scrollbar-none">
              <button
                onClick={() => setSelectedDistributor("ALL")}
                className={`whitespace-nowrap px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                  selectedDistributor === "ALL"
                    ? "bg-amber-600 text-white shadow-xs"
                    : "bg-zinc-100 hover:bg-zinc-200 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                }`}
              >
                সব সংস্থা ({AREA_OUTAGE_SCHEDULES.length})
              </button>
              {POWER_DISTRIBUTORS.map((dist) => (
                <button
                  key={dist.id}
                  onClick={() => setSelectedDistributor(dist.id)}
                  className={`whitespace-nowrap px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                    selectedDistributor === dist.id
                      ? "bg-amber-600 text-white shadow-xs"
                    : "bg-zinc-100 hover:bg-zinc-200 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                  }`}
                >
                  {dist.logoEmoji} {dist.nameEn}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* National Distributors Direct Contact Tiles */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {POWER_DISTRIBUTORS.map((dist) => (
            <div
              key={dist.id}
              className="rounded-2xl border border-zinc-200 bg-white p-4 text-center dark:border-zinc-800 dark:bg-zinc-900 space-y-2 shadow-xs"
            >
              <span className="text-2xl block">{dist.logoEmoji}</span>
              <h3 className="font-black text-xs text-zinc-900 dark:text-zinc-100">
                {dist.nameEn}
              </h3>
              <p className="text-[10px] text-zinc-400 line-clamp-1">{dist.coverageAreaBn}</p>
              <a
                href={`tel:${dist.hotlineShort}`}
                className="inline-flex items-center justify-center gap-1 w-full rounded-xl bg-amber-500/10 text-amber-700 dark:text-amber-400 font-black text-xs py-1.5 hover:bg-amber-500/20 transition-colors"
              >
                <PhoneCall className="h-3 w-3" />
                <span>হটলাইন: {dist.hotlineShort}</span>
              </a>
            </div>
          ))}
        </div>

        {/* Live Area Schedule Cards */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-black text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
              <Clock className="h-4 w-4 text-amber-600" />
              <span>এলাকাভিত্তিক লাইভ বিদ্যুৎ সরবরাহ ও লোডশেডিং স্ট্যাটাস</span>
            </h2>
            <span className="text-xs text-zinc-500">
              মোট {filteredAreas.length}টি এলাকা প্রদর্শিত
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredAreas.map((area) => (
              <div
                key={area.id}
                className="rounded-3xl border border-zinc-200 bg-white p-5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 space-y-3.5 flex flex-col justify-between"
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-2.5">
                    <div>
                      <span className="text-[10px] font-black uppercase text-amber-600 tracking-wider">
                        {area.distributorNameBn}
                      </span>
                      <h3 className="font-black text-base text-zinc-900 dark:text-zinc-100 mt-0.5">
                        {area.areaNameBn}
                      </h3>
                    </div>

                    <span
                      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-black shrink-0 ${area.statusBadgeColor}`}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-current animate-pulse" />
                      <span>{area.currentLiveStatus}</span>
                    </span>
                  </div>

                  <div className="space-y-1 text-xs text-zinc-600 dark:text-zinc-300">
                    <div className="flex items-center gap-1.5 text-zinc-500">
                      <MapPin className="h-3.5 w-3.5 text-amber-600 shrink-0" />
                      <span>{area.substationOrFeederBn}</span>
                    </div>

                    <div className="rounded-xl bg-zinc-50 dark:bg-zinc-800/50 p-2.5 border border-zinc-100 dark:border-zinc-800 space-y-1">
                      <div className="text-[11px] font-bold text-zinc-800 dark:text-zinc-200">
                        ⚡ লোডশেডিং সময়সূচি: <span className="text-emerald-600">{area.scheduledOutageHoursBn}</span>
                      </div>
                      <p className="text-[11px] text-zinc-500">
                        📢 {area.activeNoticeBn}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-xs">
                  <span className="text-[10px] text-zinc-400">
                    আপডেট: {area.lastUpdated}
                  </span>
                  <div className="flex items-center gap-2">
                    {area.whatsappHelpline && (
                      <a
                        href={`https://wa.me/88${area.whatsappHelpline.replace(/[^0-9]/g, "")}`}
                        target="_blank"
                        rel="noreferrer"
                        title="হোয়াটসঅ্যাপ হেল্পলাইন"
                        className="p-1.5 rounded-lg bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300 hover:bg-emerald-100 transition-colors"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                      </a>
                    )}
                    <a
                      href={`tel:${area.complaintHotline}`}
                      className="inline-flex items-center gap-1 rounded-xl bg-amber-500 text-white px-2.5 py-1 font-bold text-xs hover:bg-amber-600 transition-colors"
                    >
                      <PhoneCall className="h-3 w-3" />
                      <span>অভিযোগ: {area.complaintHotline}</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Peak Hours Commuter Awareness */}
        <div className="rounded-3xl border border-amber-200 bg-linear-to-r from-amber-50 via-white to-amber-50 p-6 dark:border-amber-900/60 dark:from-amber-950/20 dark:via-zinc-900 dark:to-amber-950/20 space-y-3">
          <div className="flex items-center gap-2 text-amber-800 dark:text-amber-300 font-black text-sm">
            <Flame className="h-4 w-4 text-amber-600" />
            <span>সান্ধ্যকালীন পিক আওয়ার (সন্ধ্যা ৫:০০ টা – রাত ১১:০০ টা) বিদ্যুৎ সাশ্রয় পরামর্শ</span>
          </div>
          <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
            জাতীয় গ্রিডের লোড নিয়ন্ত্রণে রাখতে প্রতিদিন সন্ধ্যা ৫টা থেকে রাত ১১টা পর্যন্ত উচ্চ ক্ষমতাসম্পন্ন বৈদ্যুতিক সরঞ্জাম যেমন ওয়াশিং মেশিন, আয়রন, পাম্প এবং অতিরিক্ত এসি চালানো থেকে বিরত থাকার অনুরোধ জানিয়েছে বিদ্যুৎ বিভাগ।
          </p>
        </div>
      </main>
    </div>
  );
}
