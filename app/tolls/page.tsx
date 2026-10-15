// app/tolls/page.tsx - Toll Rates Directory & Live Expressway Ramps / Toll Plaza Queues
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import { bangladeshTollFacilities } from "@/lib/bridgeTollsData";
import {
  ELEVATED_EXPRESSWAY_RAMPS,
  TOLL_PLAZAS_LIVE,
  ExpresswayRampLive,
  TollPlazaLiveQueue,
} from "@/lib/expresswayTollLive";
import {
  Car,
  Compass,
  ArrowLeft,
  Search,
  CheckCircle,
  AlertTriangle,
  CreditCard,
  ShieldAlert,
  Coins,
  Radio,
  Gauge,
  Timer,
  Navigation,
  Phone,
} from "lucide-react";

export default function TollRatesPage() {
  const { lang } = useLanguage();
  const [activeTab, setActiveTab] = useState<"toll-live" | "rate-chart">("toll-live");
  const [selectedFacilityId, setSelectedFacilityId] = useState<string>("padma-bridge");

  const activeFacility =
    bangladeshTollFacilities.find((f) => f.id === selectedFacilityId) ||
    bangladeshTollFacilities[0];

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 py-8 px-4 sm:px-6 lg:px-8 space-y-8">
      {/* Top Breadcrumb */}
      <div className="mx-auto max-w-7xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{lang === "bn" ? "মূল পাতায় ফিরুন" : "Back to Home"}</span>
        </Link>
        <div className="inline-flex items-center gap-2 rounded-full bg-amber-100 dark:bg-amber-950/80 px-3.5 py-1 text-xs font-bold text-amber-800 dark:text-amber-300">
          <Coins className="h-3.5 w-3.5" />
          <span>বাংলাদেশ সেতু কর্তৃপক্ষ ও মহাসড়ক লাইভ টোল সার্ভিস</span>
        </div>
      </div>

      {/* Hero Header */}
      <div className="mx-auto max-w-7xl rounded-3xl bg-linear-to-r from-amber-950 via-zinc-900 to-indigo-950 text-white p-6 sm:p-10 shadow-xl relative overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-amber-200 backdrop-blur-md">
            <Radio className="h-4 w-4 text-amber-300 animate-pulse" />
            <span>টোল প্লাজা ও এক্সপ্রেসওয়ে রিয়েল-টাইম সার্ভিস</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black tracking-tight">
            এক্সপ্রেসওয়ে র‍্যাম্প ট্রাফিক ও টোল প্লাজা লাইভ কিউ
          </h1>

          <p className="text-xs sm:text-sm text-amber-100/90 leading-relaxed">
            ঢাকা এলিভেটেড এক্সপ্রেসওয়ের কাওলা, কুড়িল, বনানী ও ফার্মগেট র‍্যাম্পের লাইভ ট্রাফিক অবস্থা,
            পদ্মা সেতু ও যমুনা সেতু টোল প্লাজায় ইটিসি (ETC FastPass) ও নগদ লেনের লাইভ অপেক্ষার সময়।
          </p>

          <div className="pt-2 flex flex-wrap gap-2 text-xs font-bold text-amber-200">
            <span className="bg-white/10 px-3 py-1 rounded-full">✓ কাওলা-ফার্মগেট র‍্যাম্প ট্রাফিক</span>
            <span className="bg-white/10 px-3 py-1 rounded-full">✓ পদ্মা ও যমুনা টোল প্লাজা কিউ</span>
            <span className="bg-white/10 px-3 py-1 rounded-full">✓ ইটিসি ফাস্টপাস আরএফআইডি লেন</span>
            <span className="bg-white/10 px-3 py-1 rounded-full">✓ অফিশিয়াল যানবাহনভিত্তিক টোল চার্ট</span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center gap-2 border-b border-zinc-200 dark:border-zinc-800 pb-3">
          <button
            onClick={() => setActiveTab("toll-live")}
            className={`px-4 py-2.5 rounded-2xl text-xs font-black transition-all flex items-center gap-2 ${
              activeTab === "toll-live"
                ? "bg-amber-600 text-white shadow-md shadow-amber-600/20"
                : "bg-white border border-zinc-200 text-zinc-700 hover:bg-zinc-100 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-300"
            }`}
          >
            <Radio className="h-4 w-4" />
            <span>🔴 লাইভ এক্সপ্রেসওয়ে র‍্যাম্প ও টোল প্লাজা কিউ</span>
          </button>

          <button
            onClick={() => setActiveTab("rate-chart")}
            className={`px-4 py-2.5 rounded-2xl text-xs font-black transition-all flex items-center gap-2 ${
              activeTab === "rate-chart"
                ? "bg-amber-600 text-white shadow-md shadow-amber-600/20"
                : "bg-white border border-zinc-200 text-zinc-700 hover:bg-zinc-100 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-300"
            }`}
          >
            <Coins className="h-4 w-4" />
            <span>🌉 অফিশিয়াল টোল চার্ট (পদ্মা, টানেল ও সেতু)</span>
          </button>
        </div>
      </div>

      {/* ============================================================== */}
      {/* TAB 1: LIVE EXPRESSWAY RAMPS & TOLL PLAZAS */}
      {/* ============================================================== */}
      {activeTab === "toll-live" && (
        <div className="mx-auto max-w-7xl space-y-8">
          {/* Section A: Dhaka Elevated Expressway Ramps */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-black text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                  <Navigation className="h-5 w-5 text-amber-600" />
                  <span>ঢাকা এলিভেটেড এক্সপ্রেসওয়ে — র‍্যাম্পভিত্তিক লাইভ ট্রাফিক</span>
                </h2>
                <p className="text-xs text-zinc-500">
                  বিমানবন্দর (কাওলা) থেকে ফার্মগেট ইন্দিরা রোড পর্যন্ত প্রতিটি প্রবেশ ও প্রস্থান র‍্যাম্পের লাইভ অবস্থা।
                </p>
              </div>
              <span className="text-xs bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 px-3 py-1 rounded-full font-bold">
                সর্বোচ্চ গতি ৬০ কিমি/ঘণ্টা
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {ELEVATED_EXPRESSWAY_RAMPS.map((ramp) => (
                <div
                  key={ramp.rampId}
                  className="rounded-3xl border border-zinc-200 bg-white p-5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 space-y-3"
                >
                  <div className="flex items-start justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-2.5">
                    <div>
                      <span className="text-[10px] font-black uppercase text-amber-600 tracking-wider">
                        {ramp.type === "ENTRY" ? "প্রবেশ র‍্যাম্প (Entry)" : "প্রস্থান র‍্যাম্প (Exit)"}
                      </span>
                      <h3 className="font-black text-sm text-zinc-900 dark:text-zinc-100">
                        {ramp.nameBn}
                      </h3>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-black ${ramp.trafficColorClass}`}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-current animate-pulse" />
                      <span>{ramp.trafficState}</span>
                    </span>
                  </div>

                  <p className="text-xs text-zinc-500">
                    📍 {ramp.locationBn}
                  </p>

                  <div className="grid grid-cols-2 gap-2 text-center text-xs">
                    <div className="rounded-xl bg-zinc-50 p-2 dark:bg-zinc-800/60 border border-zinc-100 dark:border-zinc-800">
                      <span className="text-[10px] text-zinc-400 block">গড় গতি</span>
                      <strong className="text-zinc-900 dark:text-zinc-100 font-mono text-sm">
                        {ramp.avgSpeedKmph} কিমি/ঘণ্টা
                      </strong>
                    </div>

                    <div className="rounded-xl bg-zinc-50 p-2 dark:bg-zinc-800/60 border border-zinc-100 dark:border-zinc-800">
                      <span className="text-[10px] text-zinc-400 block">বিলম্ব / অপেক্ষা</span>
                      <strong className="text-emerald-600 dark:text-emerald-400 font-mono text-sm">
                        {ramp.estDelayMins === 0 ? "০ মিনিট (ক্লিয়ার)" : `~${ramp.estDelayMins} মিনিট`}
                      </strong>
                    </div>
                  </div>

                  <div className="text-[11px] text-zinc-600 dark:text-zinc-300 bg-amber-50/60 dark:bg-amber-950/20 p-2.5 rounded-xl border border-amber-200/50 dark:border-amber-900/40">
                    💡 <strong>কমিউটার টিপস:</strong> {ramp.commuterTipBn}
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-zinc-400 pt-1 border-t border-zinc-100 dark:border-zinc-800">
                    <span>বুথ লেন: {ramp.tollBoothLanesOpen}টি সচল</span>
                    <span className="text-emerald-600 font-semibold">{ramp.fastTagLaneStatus}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section B: Bridge Toll Plazas Live Queues */}
          <div className="space-y-4 pt-4 border-t border-zinc-200 dark:border-zinc-800">
            <div>
              <h2 className="text-lg font-black text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                <Timer className="h-5 w-5 text-amber-600" />
                <span>পদ্মা ও যমুনা সেতু টোল প্লাজা লাইভ কিউ ও অপেক্ষার সময়</span>
              </h2>
              <p className="text-xs text-zinc-500">
                ইটিসি ফাস্টপাস (নন-স্টপ আরএফআইডি) এবং সাধারণ নগদ টাকার লেনের লাইভ চিত্র।
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {TOLL_PLAZAS_LIVE.map((plaza) => (
                <div
                  key={plaza.facilityId}
                  className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
                    <div>
                      <h3 className="font-black text-base text-zinc-900 dark:text-zinc-100">
                        {plaza.facilityNameBn}
                      </h3>
                      <p className="text-xs text-amber-600 font-semibold mt-0.5">
                        {plaza.tollPlazaSideBn}
                      </p>
                    </div>

                    <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 px-3 py-1 text-xs font-bold border border-emerald-200 dark:border-emerald-800">
                      <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
                      <span>{plaza.openLanesCount}/{plaza.totalLanesCount} লেন সচল</span>
                    </div>
                  </div>

                  {/* Dual Wait Time Comparison */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-3.5 dark:border-emerald-900 dark:bg-emerald-950/30 text-center">
                      <span className="text-[10px] font-bold text-emerald-800 dark:text-emerald-300 block">
                        ইটিসি (ETC / D-Toll) লেন
                      </span>
                      <strong className="text-2xl font-black text-emerald-700 dark:text-emerald-400 font-mono block mt-0.5">
                        {plaza.etcRfidWaitMinutes} মিনিট
                      </strong>
                      <span className="text-[10px] text-emerald-600">নন-স্টপ অটো কাট</span>
                    </div>

                    <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-3.5 dark:border-zinc-800 dark:bg-zinc-850 text-center">
                      <span className="text-[10px] font-bold text-zinc-500 block">
                        সাধারণ ক্যাশ লেন
                      </span>
                      <strong className="text-2xl font-black text-zinc-800 dark:text-zinc-200 font-mono block mt-0.5">
                        ~{plaza.cashWaitMinutes} মিনিট
                      </strong>
                      <span className="text-[10px] text-zinc-400">ম্যানুয়াল রসিদ</span>
                    </div>
                  </div>

                  <div className="text-xs text-zinc-600 dark:text-zinc-300 bg-zinc-50 dark:bg-zinc-800/40 p-3 rounded-2xl">
                    📢 {plaza.trafficConditionBn}
                  </div>

                  <div className="flex items-center justify-between text-xs pt-1 border-t border-zinc-100 dark:border-zinc-800">
                    <span className="text-zinc-400">
                      লাইনে আনুমানিক {plaza.queueLengthVehicles}টি গাড়ি অপেক্ষমাণ
                    </span>
                    <a
                      href={`tel:${plaza.controlRoomHelpline}`}
                      className="inline-flex items-center gap-1 text-amber-700 dark:text-amber-400 font-bold hover:underline"
                    >
                      <Phone className="h-3 w-3" />
                      <span>কন্ট্রোল রুম: {plaza.controlRoomHelpline}</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* TAB 2: OFFICIAL TOLL RATE CHART */}
      {/* ============================================================== */}
      {activeTab === "rate-chart" && (
        <div className="mx-auto max-w-7xl space-y-6">
          {/* Facility Selectors */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {bangladeshTollFacilities.map((facility) => {
              const isSelected = facility.id === activeFacility.id;
              return (
                <button
                  key={facility.id}
                  onClick={() => setSelectedFacilityId(facility.id)}
                  className={`whitespace-nowrap px-4 py-2.5 rounded-2xl text-xs font-bold transition-all shrink-0 ${
                    isSelected
                      ? "bg-amber-600 text-white shadow-md shadow-amber-600/20"
                      : "bg-white border border-zinc-200 text-zinc-700 hover:bg-zinc-50 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-300"
                  }`}
                >
                  🌉 {facility.nameBn}
                </button>
              );
            })}
          </div>

          {/* Active Facility Card */}
          <div className="rounded-3xl border border-zinc-200/90 bg-white p-6 sm:p-8 dark:border-zinc-800 dark:bg-zinc-900 shadow-xs space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-100 dark:border-zinc-800 pb-5">
              <div>
                <span className="text-[11px] font-bold text-amber-600 dark:text-amber-400 tracking-wider uppercase">
                  {activeFacility.typeBn} • দৈর্ঘ্য {activeFacility.lengthKm}
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-zinc-100">
                  {activeFacility.nameBn}
                </h2>
                <p className="text-xs text-zinc-500 mt-1">
                  সংযোগ: {activeFacility.connectingRouteBn}
                </p>
              </div>

              <div className="rounded-2xl bg-amber-50 px-4 py-2 dark:bg-amber-950/50 border border-amber-100 dark:border-amber-900 text-xs self-start">
                <span className="text-zinc-500 block">পরিচালনায়</span>
                <span className="font-bold text-zinc-800 dark:text-zinc-200">
                  {activeFacility.tollOperatorBn}
                </span>
              </div>
            </div>

            {/* Rates Table */}
            <div className="overflow-x-auto rounded-2xl border border-zinc-200 dark:border-zinc-800">
              <table className="w-full text-left text-xs">
                <thead className="bg-zinc-50 dark:bg-zinc-800/60 font-black text-zinc-700 dark:text-zinc-300 border-b border-zinc-200 dark:border-zinc-800">
                  <tr>
                    <th className="py-3 px-4">যানবাহনের শ্রেণি</th>
                    <th className="py-3 px-4">অফিশিয়াল টোল হার (টাকা)</th>
                    <th className="py-3 px-4">বিশেষ নির্দেশনা ও নোট</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                  {activeFacility.rates.map((rate, idx) => (
                    <tr key={idx} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-800/30">
                      <td className="py-3 px-4 font-bold text-zinc-900 dark:text-zinc-100">
                        {rate.vehicleTypeBn}
                      </td>
                      <td className="py-3 px-4 font-black text-amber-600 dark:text-amber-400 font-mono text-sm">
                        {typeof rate.rateTk === "number" ? `${rate.rateTk} ৳` : rate.rateTk}
                      </td>
                      <td className="py-3 px-4 text-zinc-500">
                        {rate.noteBn || "—"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Warning & Restrictions */}
            <div className="rounded-2xl border border-rose-200 bg-rose-50/50 p-4 dark:border-rose-900 dark:bg-rose-950/20 flex items-start gap-3 text-xs">
              <ShieldAlert className="h-5 w-5 text-rose-600 shrink-0 mt-0.5" />
              <div>
                <strong className="text-rose-900 dark:text-rose-300 block font-bold mb-0.5">
                  নিষিদ্ধ যানবাহন ও নিরাপত্তা সতর্কতা:
                </strong>
                <p className="text-rose-800/90 dark:text-rose-400">
                  {activeFacility.prohibitedVehiclesBn}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
