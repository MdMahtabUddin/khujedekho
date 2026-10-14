// app/tolls/page.tsx - Toll Rates Directory for Padma Bridge, Expressway & Tunnels
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import { bangladeshTollFacilities } from "@/lib/bridgeTollsData";
import {
  Car,
  Compass,
  ArrowLeft,
  Search,
  CheckCircle,
  AlertTriangle,
  CreditCard,
  ShieldAlert,
  Coins
} from "lucide-react";

export default function TollRatesPage() {
  const { lang } = useLanguage();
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
          <span>বাংলাদেশ সেতু কর্তৃপক্ষ ও মহাসড়ক টোল নির্দেশিকা</span>
        </div>
      </div>

      {/* Hero Header */}
      <div className="mx-auto max-w-7xl rounded-3xl bg-gradient-to-r from-amber-950 via-zinc-900 to-indigo-950 text-white p-6 sm:p-10 shadow-xl relative overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-amber-200 backdrop-blur-md">
            <Car className="h-4 w-4" />
            <span>টোল প্লাজা ও এক্সপ্রেসওয়ে রেট চার্ট</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black tracking-tight">
            পদ্মা সেতু, এলিভেটেড এক্সপ্রেসওয়ে ও টানেল টোল চার্ট
          </h1>

          <p className="text-xs sm:text-sm text-amber-100/90 leading-relaxed">
            পদ্মা সেতু, ঢাকা এলিভেটেড এক্সপ্রেসওয়ে, বঙ্গবন্ধু কর্ণফুলী টানেল এবং যমুনা সেতুর যানবাহনভিত্তিক
            সর্বশেষ অফিশিয়াল টোল হার, নিষিদ্ধ যানবাহনের তালিকা এবং ইটিসি (ETC) ফাস্টপাস নির্দেশনা।
          </p>

          <div className="pt-2 flex flex-wrap gap-2 text-xs font-bold text-amber-200">
            <span className="bg-white/10 px-3 py-1 rounded-full">✓ বাইক, কার, মাইক্রো ও বাস টোল</span>
            <span className="bg-white/10 px-3 py-1 rounded-full">✓ স্বয়ংক্রিয় আরএফআইডি টোল লেন</span>
            <span className="bg-white/10 px-3 py-1 rounded-full">✓ নিষিদ্ধ যানের সতর্কতা</span>
          </div>
        </div>
      </div>

      {/* Facility Selectors */}
      <div className="mx-auto max-w-7xl space-y-6">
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
              <div className="text-xs text-zinc-500 font-medium mt-1">
                📍 অবস্থান: {activeFacility.locationBn} | রুট: {activeFacility.connectingRouteBn}
              </div>
            </div>

            <div className="rounded-2xl bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800 px-4 py-2 text-right">
              <div className="text-[10px] text-zinc-500 font-bold">টোল পরিচালনা</div>
              <div className="text-xs font-black text-amber-900 dark:text-amber-200">
                {activeFacility.tollOperatorBn}
              </div>
            </div>
          </div>

          {/* Rates Grid */}
          <div>
            <h3 className="text-sm font-bold text-zinc-800 dark:text-zinc-200 mb-3 flex items-center gap-2">
              <Coins className="h-4 w-4 text-amber-600" />
              <span>যানবাহন অনুযায়ী টোল ফি তালিকা</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {activeFacility.rates.map((rate, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-zinc-200 bg-zinc-50/70 p-4 dark:border-zinc-800 dark:bg-zinc-850/60 flex items-center justify-between gap-2"
                >
                  <div className="space-y-0.5">
                    <span className="text-xs font-black text-zinc-900 dark:text-zinc-100 block">
                      {rate.vehicleTypeBn}
                    </span>
                    {rate.noteBn && (
                      <span className="text-[10px] text-zinc-500 block">{rate.noteBn}</span>
                    )}
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-base font-black text-amber-700 dark:text-amber-400">
                      {typeof rate.rateTk === "number" ? `৳ ${rate.rateTk}` : rate.rateTk}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Rules & Warnings */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div className="rounded-2xl bg-rose-50/70 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900 p-4 space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-black text-rose-800 dark:text-rose-300">
                <ShieldAlert className="h-4 w-4 text-rose-600 shrink-0" />
                <span>নিষিদ্ধ যানবাহন ও ট্রাফিক নিয়ম</span>
              </div>
              <p className="text-xs text-rose-700 dark:text-rose-400 leading-relaxed">
                {activeFacility.prohibitedVehiclesBn}
              </p>
            </div>

            <div className="rounded-2xl bg-zinc-50 dark:bg-zinc-850 border border-zinc-200 dark:border-zinc-800 p-4 space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-black text-zinc-800 dark:text-zinc-200">
                <CreditCard className="h-4 w-4 text-emerald-600 shrink-0" />
                <span>টোল পরিশোধের মাধ্যমসমূহ</span>
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                {activeFacility.paymentMethodsBn.map((pm, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center rounded-lg bg-white dark:bg-zinc-800 px-2.5 py-1 text-xs font-bold text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700"
                  >
                    ✓ {pm}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
