// components/AmbulanceDispatchSection.tsx - Emergency Ambulance Live Dispatch Hub
// Used in compact form on the homepage, and in `full` form inside the
// /health_info hub's ambulance tab — the full form carries everything the
// former standalone /ambulance page had (text search, category filter, the
// complete fleet, the verified-dispatchers banner and the full fare matrix),
// so that page could be merged into the health hub without losing content.
"use client";

import React, { useState, useEffect, useMemo } from "react";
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
  Search,
} from "lucide-react";

const DIVISIONS = [
  { id: "ALL", label: "সব অঞ্চল" },
  { id: "ঢাকা", label: "🏛️ ঢাকা বিভাগ" },
  { id: "চট্টগ্রাম", label: "🌊 চট্টগ্রাম বিভাগ" },
  { id: "সিলেট", label: "🍃 সিলেট বিভাগ" },
  { id: "সারাদেশ", label: "🚁 সারাদেশ (এয়ার/ফ্রিজিং)" },
];

const CATEGORIES = [
  { id: "ALL", label: "সব ধরন" },
  { id: "ICU_VENTILATOR", label: "আইসিইউ ভেন্টিলেটর" },
  { id: "CARDIAC_AC", label: "কার্ডিয়াক এসি" },
  { id: "FREEZING", label: "মৃতদেহ ফ্রিজিং" },
  { id: "AIR_HELICOPTER", label: "এয়ার অ্যাম্বুলেন্স" },
];

type AmbulanceTelemetry = {
  currentTimeBstBn?: string;
  ambulance?: { emergencyReadiness?: string };
};

export function AmbulanceDispatchSection({ full = false }: { full?: boolean }) {
  const { lang } = useLanguage();
  const [selectedDivision, setSelectedDivision] = useState<string>("ALL");
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [search, setSearch] = useState("");
  const [telemetry, setTelemetry] = useState<AmbulanceTelemetry | null>(null);

  // Live ambulance dispatcher telemetry sync (full directory only — this
  // powered the status line on the former standalone /ambulance page)
  useEffect(() => {
    if (!full) return;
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
  }, [full]);

  const filtered = useMemo(() => {
    const matched = LIVE_AMBULANCE_FLEET.filter((a) => {
      const matchDiv =
        selectedDivision === "ALL" ||
        a.cityDivisionBn.includes(selectedDivision) ||
        (selectedDivision === "সারাদেশ" && a.cityDivisionBn === "সারাদেশ");

      const matchCat =
        selectedCategory === "ALL" || a.category === selectedCategory;

      if (!full) return matchDiv && matchCat;

      const q = search.toLowerCase().trim();
      const matchQuery =
        !q ||
        a.nameBn.toLowerCase().includes(q) ||
        a.categoryBn.toLowerCase().includes(q) ||
        a.baseHospitalOrAreaBn.toLowerCase().includes(q) ||
        a.driverOrDoctorNameBn.toLowerCase().includes(q) ||
        a.districtBn.toLowerCase().includes(q) ||
        a.cityDivisionBn.toLowerCase().includes(q);

      return matchDiv && matchCat && matchQuery;
    });
    // Compact (homepage) form shows the top 6 ready units; the full
    // directory in the health hub lists the whole fleet.
    return full ? matched : matched.slice(0, 6);
  }, [selectedDivision, selectedCategory, search, full]);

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
                  জরুরি অ্যাম্বুলেন্স সেবা ও ডিসপ্যাচ তথ্য
                </h2>
                <span className="text-[10px] bg-rose-600 text-white font-black px-2.5 py-0.5 rounded-full flex items-center gap-1">
                  <span>জরুরি সেবা</span>
                </span>
              </div>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">
                জাতীয় জরুরি সেবা ৯৯৯, ফায়ার সার্ভিস ও যাচাইকৃত ডিসপ্যাচারদের মাধ্যমে অ্যাম্বুলেন্স পাওয়ার তথ্য এবং স্বচ্ছ ভাড়ার ধারণা।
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
            {!full && (
              <Link
                href="/health_info"
                className="inline-flex items-center gap-1 rounded-2xl border border-zinc-200 dark:border-zinc-700 px-3.5 py-2.5 text-xs font-bold text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              >
                <span>অ্যাম্বুলেন্স সেবা ও ভাড়ার তালিকা</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>
        </div>

        {full && (
          <>
            {/* Official 24/7 Verified Dispatchers Banner (from the former /ambulance page) */}
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-500 opacity-75" />
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-rose-600" />
                  </span>
                  <h3 className="text-sm sm:text-base font-black text-zinc-900 dark:text-zinc-100">
                    কেন্দ্রীয় ভেরিফায়েড অ্যাম্বুলেন্স কন্ট্রোল রুম ও সরকারি সাশ্রয়ী সেবা
                  </h3>
                </div>
                <span className="text-[11px] font-mono text-zinc-400">
                  {telemetry?.currentTimeBstBn || "লাইভ রেসপন্স"} • {telemetry?.ambulance?.emergencyReadiness || "সারাদেশে ২৪/৭ সক্রিয়"}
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
                  <p className="text-[10px] text-zinc-500">পুলিশ ও ফায়ার সার্ভিস সেন্ট্রাল ডিসপ্যাচ</p>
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
                    <span className="bg-emerald-600 text-white text-[9px] font-bold px-1.5 py-0.2 rounded-full">ফ্রি ও সাশ্রয়ী</span>
                  </div>
                  <span className="font-mono text-base font-black text-emerald-700 dark:text-emerald-400 block">০২-৯৩৩৬৬৫১ / ০২-৯৩৩৭২৫২</span>
                  <p className="text-[10px] text-zinc-500">দরিদ্র ও সাধারণ মানুষের জরুরি অ্যাম্বুলেন্স</p>
                </a>
              </div>

              {/* Transparent Ambulance Fares Matrix (full 5-category version) */}
              <div className="p-3 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-700/80">
                <span className="text-[11px] font-bold text-zinc-700 dark:text-zinc-300 block mb-2">
                  💡 স্বচ্ছ ভাড়ার তালিকা (জরুরি মুহূর্তে অতিরিক্ত ভাড়া থেকে বাঁচতে জেনে নিন):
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
                    <span className="text-zinc-500 text-[10px] block">এয়ার অ্যাম্বুলেন্স</span>
                    <span className="font-mono font-bold text-blue-600 dark:text-blue-400">৳১.২ – ১.৮ লাখ</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Search & Category Filter (from the former /ambulance page) —
                only shown when verified units exist */}
            {LIVE_AMBULANCE_FLEET.length > 0 && (
            <div className="flex flex-col sm:flex-row items-center gap-3">
              <div className="relative w-full sm:w-80 shrink-0">
                <Search className="absolute left-3.5 top-2.5 h-4 w-4 text-zinc-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="জেলা, এলাকা বা হাসপাতাল দিয়ে খুঁজুন..."
                  className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 py-2 pl-9 pr-4 text-xs font-bold text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white focus:outline-hidden shadow-xs"
                />
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto w-full pb-1 scrollbar-none text-xs font-bold">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`whitespace-nowrap px-3.5 py-1.5 rounded-xl cursor-pointer transition-all shrink-0 ${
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
            )}
          </>
        )}

        {LIVE_AMBULANCE_FLEET.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/50 p-5 text-center space-y-2">
            <p className="text-sm font-black text-zinc-800 dark:text-zinc-100">
              এই মুহূর্তে কোনো যাচাইকৃত অ্যাম্বুলেন্স ইউনিটের তালিকা আমাদের কাছে নেই
            </p>
            <p className="text-xs text-zinc-500 leading-relaxed">
              জরুরি প্রয়োজনে জাতীয় জরুরি সেবা <strong className="text-rose-600">৯৯৯</strong>-এ কল করুন
              অথবা উপরের সরকারি ডিসপ্যাচারদের নম্বরে যোগাযোগ করুন। যাচাই করা অপারেটর পাওয়া গেলে
              তাদের তথ্য এখানে যোগ করা হবে।
            </p>
          </div>
        ) : (
          <>
        {/* Division Filter */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs font-bold">
          <span className="text-[11px] font-black text-zinc-400 uppercase tracking-wider shrink-0 mr-1">
            অঞ্চল:
          </span>
          {DIVISIONS.map((div) => (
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

        {full && (
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-zinc-500">
              মোট {filtered.length}টি যাচাইকৃত অ্যাম্বুলেন্স ইউনিট তালিকাভুক্ত
            </span>
          </div>
        )}

        {/* Ready Units Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((amb) =>
            full ? (
              <FullUnitCard key={amb.id} amb={amb} />
            ) : (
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
            )
          )}
        </div>

          </>
        )}

        {/* Transparent Fare Reference Strip (compact form only — the full
            form shows the complete 5-category matrix above) */}
        {!full && (
          <div className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-700/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2">
              <span className="font-bold text-zinc-700 dark:text-zinc-300">
                💡 স্বচ্ছ ভাড়ার তালিকা:
              </span>
              <span className="text-zinc-500">
                নন-এসি ৳১,৫০০ – ৳২,০০০ | এসি ৳২,০০০ – ৳৩,৫০০ | আইসিইউ ৳৮,০০০ – ৳১২,০০০
              </span>
            </div>
            <Link
              href="/health_info"
              className="font-bold text-rose-600 dark:text-rose-400 hover:underline shrink-0"
            >
              পূর্ণাঙ্গ রেট ও অপারেটর তালিকা ➔
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

// Rich unit card used by the full directory — carries every field the former
// standalone /ambulance page showed (live status badge, duty officer, feature
// badges, fare estimate, direct call + hotline buttons).
function FullUnitCard({ amb }: { amb: LiveAmbulanceUnit }) {
  return (
    <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 space-y-4 hover:shadow-md transition-shadow relative overflow-hidden flex flex-col justify-between">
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
              বেস পয়েন্ট: <strong>{amb.baseHospitalOrAreaBn}</strong> ({amb.cityDivisionBn})
            </span>
          </div>

          <div className="flex items-center gap-1.5 text-emerald-600 font-bold">
            <Clock className="h-3.5 w-3.5 shrink-0" />
            <span>আনুমানিক পৌঁছানোর সময়: ~{amb.estArrivalMins} মিনিট</span>
          </div>

          <div className="text-[11px] text-zinc-500">
            দায়িত্বরত: {amb.driverOrDoctorNameBn}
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
  );
}
