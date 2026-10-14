// app/ambulance/page.tsx - Emergency Ambulance & ICU Services Directory
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import {
  EMERGENCY_AMBULANCES,
  AmbulanceService,
} from "@/lib/bangladeshTransitData";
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
} from "lucide-react";

export default function AmbulancePage() {
  const { lang } = useLanguage();
  const [search, setSearch] = useState("");

  const filtered = EMERGENCY_AMBULANCES.filter((a) => {
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        a.titleBn.toLowerCase().includes(q) ||
        a.typeBn.toLowerCase().includes(q) ||
        a.coverageAreaBn.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-zinc-50 pb-20 dark:bg-zinc-950 font-sans">
      {/* Header */}
      <div className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-500 hover:text-emerald-700 dark:text-zinc-400 mb-2 transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{lang === "bn" ? "মূল পাতায় ফিরুন" : "Back to Home"}</span>
          </Link>
          <div className="flex items-center gap-2.5">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-rose-600 text-white shadow-xs">
              <Siren className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-zinc-100">
                {lang === "bn" ? "জরুরি অ্যাম্বুলেন্স ও আইসিইউ সার্ভিস ডিরেক্টরি" : "Emergency Ambulance & ICU Services"}
              </h1>
              <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
                আইসিইউ ভেন্টিলেটর অ্যাম্বুলেন্স, এসি, ফ্রিজিং ও এয়ার অ্যাম্বুলেন্স — ২৪ ঘণ্টা এক ক্লিকে কল সুবিধা।
              </p>
            </div>
          </div>

          <div className="mt-5 max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-zinc-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="আইসিইউ, এসি বা এলাকা দিয়ে খুঁজুন..."
                className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 py-2 pl-9 pr-4 text-xs font-bold text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white focus:outline-hidden"
              />
            </div>
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* National 999 & Emergency Banner */}
        <div className="rounded-3xl bg-linear-to-r from-rose-700 to-red-800 p-6 text-white shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-white animate-ping" />
              <span className="text-xs font-black uppercase tracking-wider text-rose-200">
                জাতীয় জরুরি অ্যাম্বুলেন্স সেবা
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black">
              যেকোনো পুলিশ, ফায়ার সার্ভিস বা সরকারি অ্যাম্বুলেন্সের জন্য ৯৯৯ কল দিন
            </h3>
            <p className="text-xs text-rose-100">
              ২৪ ঘণ্টা সম্পূর্ণ টোল-ফ্রি। সরকারি হাসপাতালে রোগী স্থানান্তরে জরুরি সহায়তা পাওয়া যায়।
            </p>
          </div>

          <a
            href="tel:999"
            className="self-start sm:self-auto rounded-2xl bg-white px-5 py-3 text-sm font-black text-rose-800 shadow-md hover:bg-rose-50 transition-colors whitespace-nowrap"
          >
            📞 কল দিন ৯৯৯
          </a>
        </div>

        {/* Ambulance Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((amb) => (
            <div
              key={amb.id}
              className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 flex flex-col justify-between space-y-4 hover:border-rose-300 transition-all"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-rose-700 dark:text-rose-400 bg-rose-50 dark:bg-rose-950 px-2.5 py-0.5 rounded-full border border-rose-200 dark:border-rose-900">
                    🚑 {amb.typeBn}
                  </span>
                  <span className="text-[11px] text-zinc-500 font-bold">{amb.hours}</span>
                </div>

                <h3 className="text-lg font-black text-zinc-900 dark:text-zinc-100">
                  {amb.titleBn}
                </h3>

                <p className="text-xs text-zinc-600 dark:text-zinc-400 flex items-start gap-1.5">
                  <MapPin className="h-4 w-4 text-zinc-400 shrink-0 mt-0.5" />
                  <span><strong>কভারেজ:</strong> {amb.coverageAreaBn}</span>
                </p>

                <p className="text-xs text-zinc-600 dark:text-zinc-400 pt-1">
                  💡 {amb.notesBn}
                </p>
              </div>

              <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <span className="text-[10px] text-zinc-400 block font-bold">সার্বক্ষণিক হটলাইন:</span>
                  <span className="text-base font-black text-zinc-900 dark:text-white font-mono">
                    {amb.hotline}
                  </span>
                </div>

                <a
                  href={`tel:${amb.hotline}`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-rose-600 px-4 py-2 text-xs font-bold text-white shadow-md hover:bg-rose-700 transition-colors active:scale-95"
                >
                  <PhoneCall className="h-3.5 w-3.5" />
                  <span>কল করুন</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
