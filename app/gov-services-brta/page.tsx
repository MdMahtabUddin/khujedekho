// app/gov-services-brta/page.tsx - Complete BRTA Driving License, Vehicle Fees & Traffic Signs Hub
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import {
  BRTA_LICENSE_STEPS,
  BRTA_FEES_DATA,
  TRAFFIC_SIGNS_GUIDE,
} from "@/lib/brtaGuideData";
import {
  Car,
  Bike,
  ShieldCheck,
  FileText,
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Calculator,
  Phone,
  HelpCircle,
  Clock,
  Compass,
  Check,
} from "lucide-react";

export default function BrtaGuidePage() {
  const { lang } = useLanguage();
  const [activeTab, setActiveTab] = useState<"license" | "fees" | "signs" | "offices">("license");
  const [selectedFeeCategory, setSelectedFeeCategory] = useState<string>("all");

  const filteredFees =
    selectedFeeCategory === "all"
      ? BRTA_FEES_DATA
      : BRTA_FEES_DATA.filter((f) => f.categoryBn === selectedFeeCategory);

  return (
    <div className="min-h-screen bg-zinc-50/70 dark:bg-zinc-950 py-6 sm:py-10 px-4 sm:px-6 lg:px-8 space-y-8 font-sans">
      {/* Top Breadcrumb & Live Banner */}
      <div className="mx-auto max-w-7xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline"
        >
          <ArrowRight className="h-4 w-4 rotate-180" />
          <span>{lang === "bn" ? "মূল পাতায় ফিরুন" : "Back to Home"}</span>
        </Link>

        <div className="flex items-center gap-2">
          <a
            href="tel:16107"
            className="inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-black bg-blue-600 text-white shadow-sm hover:bg-blue-700 active:scale-95 transition-all"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>বিআরটিএ হেল্পলাইন: ১৬১০৭</span>
          </a>
        </div>
      </div>

      {/* Hero Header */}
      <div className="mx-auto max-w-7xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 text-blue-800 dark:text-blue-300 text-xs font-black shadow-2xs">
              <Car className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
              <span>বাংলাদেশ সড়ক পরিবহন কর্তৃপক্ষ (BRTA) নাগরিক নির্দেশিকা</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-black text-zinc-900 dark:text-white tracking-tight">
              বিআরটিএ ড্রাইভিং লাইসেন্স, মোটরযান ফি ও ট্রাফিক সাইন
            </h1>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              অনলাইনে লার্নার ও স্মার্ট কার্ড ড্রাইভিং লাইসেন্স করার সঠিক নিয়ম, পরীক্ষা প্রস্তুতি, বাইক ও প্রাইভেট কারের সরকারি রেজিস্ট্রেশন ফি এবং সড়ক নিরাপত্তা ট্রাফিক সাইন।
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 shrink-0">
            <div className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-700/80 text-center">
              <span className="text-xl sm:text-2xl font-black text-blue-600 dark:text-blue-400 block font-mono">
                ৳৫,১৫১
              </span>
              <span className="text-[11px] text-zinc-500 font-bold">অপেশাদার ১০ বছর স্মার্ট কার্ড</span>
            </div>
            <div className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-700/80 text-center">
              <span className="text-xl sm:text-2xl font-black text-emerald-600 dark:text-emerald-400 block font-mono">
                ১০ বছর
              </span>
              <span className="text-[11px] text-zinc-500 font-bold">মোটরসাইকেল ট্যাক্স টোকেন মেয়াদ</span>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="mt-8 flex items-center gap-2 border-b border-zinc-100 dark:border-zinc-800 overflow-x-auto pb-1 text-xs sm:text-sm font-bold">
          <button
            onClick={() => setActiveTab("license")}
            className={`px-4 py-2.5 rounded-2xl transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 ${
              activeTab === "license"
                ? "bg-blue-600 text-white shadow-sm shadow-blue-600/30"
                : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
            }`}
          >
            <FileText className="h-4 w-4" />
            <span>১. ড্রাইভিং লাইসেন্স ধাপসমূহ</span>
          </button>

          <button
            onClick={() => setActiveTab("fees")}
            className={`px-4 py-2.5 rounded-2xl transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 ${
              activeTab === "fees"
                ? "bg-blue-600 text-white shadow-sm shadow-blue-600/30"
                : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
            }`}
          >
            <Calculator className="h-4 w-4" />
            <span>২. বিআরটিএ সরকারি ফি চার্ট</span>
          </button>

          <button
            onClick={() => setActiveTab("signs")}
            className={`px-4 py-2.5 rounded-2xl transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 ${
              activeTab === "signs"
                ? "bg-blue-600 text-white shadow-sm shadow-blue-600/30"
                : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
            }`}
          >
            <AlertTriangle className="h-4 w-4" />
            <span>৩. ট্রাফিক সাইন ও পরীক্ষা গাইড</span>
          </button>

          <button
            onClick={() => setActiveTab("offices")}
            className={`px-4 py-2.5 rounded-2xl transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 ${
              activeTab === "offices"
                ? "bg-blue-600 text-white shadow-sm shadow-blue-600/30"
                : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
            }`}
          >
            <Phone className="h-4 w-4" />
            <span>৪. সার্কেল অফিস ও হেল্পলাইন</span>
          </button>
        </div>
      </div>

      {/* Tab 1: License Steps */}
      {activeTab === "license" && (
        <div className="mx-auto max-w-7xl space-y-6">
          <div className="rounded-3xl border border-blue-200 dark:border-blue-900/60 bg-gradient-to-r from-blue-50/70 via-indigo-50/50 to-emerald-50/60 dark:from-blue-950/40 dark:via-zinc-900 dark:to-zinc-900 p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[11px] font-black uppercase text-blue-700 dark:text-blue-400 tracking-wider">
                বিআরটিএ সার্ভিস পোর্টাল (BSP)
              </span>
              <h3 className="text-lg sm:text-xl font-black text-zinc-900 dark:text-white">
                অনলাইনে লার্নার ও ড্রাইভিং লাইসেন্স আবেদন পোর্টাল (bsp.brta.gov.bd)
              </h3>
              <p className="text-xs text-zinc-600 dark:text-zinc-400">
                দালাল ছাড়া ঘরে বসেই বিকাশ বা কার্ড দিয়ে ফি পরিশোধ করে তাৎক্ষণিক লার্নার পারমিট ডাউনলোড করুন।
              </p>
            </div>
            <a
              href="https://bsp.brta.gov.bd"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-2xl bg-blue-600 px-5 py-3 text-xs sm:text-sm font-black text-white hover:bg-blue-700 active:scale-95 shadow-md shadow-blue-600/20 shrink-0"
            >
              <span>বিএসপি পোর্টালে যান</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>

          <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 space-y-4">
            <h3 className="text-base sm:text-lg font-black text-zinc-900 dark:text-white">
              ড্রাইভিং লাইসেন্স পাওয়ার ৫টি সহজ সরকারি ধাপ:
            </h3>
            <div className="space-y-3">
              {BRTA_LICENSE_STEPS.map((step) => (
                <div
                  key={step.stepNo}
                  className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-700/80 flex items-start gap-3.5"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-blue-600 text-white font-mono font-bold text-xs shrink-0">
                    {step.stepNo}
                  </span>
                  <div>
                    <h4 className="font-black text-xs sm:text-sm text-zinc-900 dark:text-zinc-100">{step.titleBn}</h4>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5 leading-relaxed">{step.descBn}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Fees Chart */}
      {activeTab === "fees" && (
        <div className="mx-auto max-w-7xl space-y-4">
          <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-100 dark:border-zinc-800 pb-3">
              <div>
                <h3 className="text-base sm:text-lg font-black text-zinc-900 dark:text-white">
                  বিআরটিএ অফিশিয়াল ফি চার্ট (ড্রাইভিং ও রেজিস্ট্রেশন)
                </h3>
                <p className="text-xs text-zinc-500">
                  সরকারি নির্ধারিত ফি তালিকা (অতিরিক্ত দালাল ফি না দিয়ে সরাসরি ব্যাংকে জমা দিন):
                </p>
              </div>

              {/* Category selector */}
              <div className="flex items-center gap-1.5 overflow-x-auto text-xs font-bold">
                {[
                  { id: "all", label: "সব ফি" },
                  { id: "ড্রাইভিং লাইসেন্স", label: "ড্রাইভিং লাইসেন্স" },
                  { id: "লার্নার পারমিট", label: "লার্নার পারমিট" },
                  { id: "মোটরযান রেজিস্ট্রেশন", label: "মোটরসাইকেল" },
                  { id: "ট্যাক্স টোকেন", label: "কার ট্যাক্স টোকেন" },
                ].map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedFeeCategory(cat.id)}
                    className={`px-3 py-1.5 rounded-xl cursor-pointer transition-all whitespace-nowrap ${
                      selectedFeeCategory === cat.id
                        ? "bg-blue-600 text-white"
                        : "bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300"
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredFees.map((fee) => (
                <div
                  key={fee.id}
                  className="p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200/80 dark:border-zinc-700/80 space-y-3 flex flex-col justify-between"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-black uppercase text-blue-600 bg-blue-50 dark:bg-blue-950/60 px-2 py-0.5 rounded-md">
                        {fee.categoryBn}
                      </span>
                      <span className="text-[11px] font-mono text-zinc-500">{fee.validityBn}</span>
                    </div>
                    <h4 className="font-black text-sm text-zinc-900 dark:text-white">{fee.serviceNameBn}</h4>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">{fee.descBn}</p>
                  </div>

                  <div className="pt-2 border-t border-zinc-200 dark:border-zinc-700">
                    <span className="text-base font-black font-mono text-emerald-600 dark:text-emerald-400 block">
                      {fee.govtFeeBn}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Traffic Signs */}
      {activeTab === "signs" && (
        <div className="mx-auto max-w-7xl space-y-4">
          <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 space-y-4">
            <h3 className="text-base sm:text-lg font-black text-zinc-900 dark:text-white">
              গুরুত্বপূর্ণ ট্রাফিক সাইন ও সড়ক নিরাপত্তা নির্দেশিকা
            </h3>
            <p className="text-xs text-zinc-500">
              বিআরটিএ ড্রাইভিং পরীক্ষার লিখিত ও মৌখিক পরীক্ষার জন্য সর্বাধিক জিজ্ঞাসিত ট্রাফিক সাইনসমূহ:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {TRAFFIC_SIGNS_GUIDE.map((sign) => (
                <div
                  key={sign.id}
                  className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-700/80 space-y-2 text-center flex flex-col justify-between"
                >
                  <div>
                    <span className="text-4xl block my-2">{sign.symbol}</span>
                    <h4 className="font-black text-sm text-zinc-900 dark:text-white">{sign.titleBn}</h4>
                  </div>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 text-left pt-2 border-t border-zinc-200 dark:border-zinc-700">
                    {sign.ruleBn}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Circle Offices & Hotlines */}
      {activeTab === "offices" && (
        <div className="mx-auto max-w-7xl space-y-4">
          <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 space-y-4">
            <h3 className="text-base sm:text-lg font-black text-zinc-900 dark:text-white">
              বিআরটিএ প্রধান প্রধান সার্কেল অফিস ও হেল্পলাইন
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
              <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200/80 dark:border-zinc-700/80 space-y-1.5">
                <span className="font-black text-blue-600 text-[10px] uppercase">ঢাকা মেট্রো সার্কেল-১</span>
                <h4 className="font-black text-sm text-zinc-900 dark:text-white">মিরপুর সার্কেল অফিস</h4>
                <p className="text-zinc-600 dark:text-zinc-400">মিরপুর-১৩ (পুলিশ লাইন্স সংলগ্ন), ঢাকা-১২১৬।</p>
                <span className="font-mono font-bold text-zinc-700 dark:text-zinc-300 block pt-1">হটলাইন: ১৬১০৭</span>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200/80 dark:border-zinc-700/80 space-y-1.5">
                <span className="font-black text-blue-600 text-[10px] uppercase">ঢাকা মেট্রো সার্কেল-২</span>
                <h4 className="font-black text-sm text-zinc-900 dark:text-white">ইকুরিয়া সার্কেল অফিস</h4>
                <p className="text-zinc-600 dark:text-zinc-400">ইকুরিয়া, দক্ষিণ কেরানীগঞ্জ, ঢাকা।</p>
                <span className="font-mono font-bold text-zinc-700 dark:text-zinc-300 block pt-1">হটলাইন: ১৬১০৭</span>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200/80 dark:border-zinc-700/80 space-y-1.5">
                <span className="font-black text-blue-600 text-[10px] uppercase">ঢাকা মেট্রো সার্কেল-৩</span>
                <h4 className="font-black text-sm text-zinc-900 dark:text-white">উত্তরা / দিয়াবাড়ী সার্কেল</h4>
                <p className="text-zinc-600 dark:text-zinc-400">দিয়াবাড়ী, সেক্টর-১৫, উত্তরা, ঢাকা।</p>
                <span className="font-mono font-bold text-zinc-700 dark:text-zinc-300 block pt-1">হটলাইন: ১৬১০৭</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
