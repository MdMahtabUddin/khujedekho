// app/post-codes/page.tsx - Bangladesh Postal Codes Directory & Postage Calculator
"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import {
  POST_CODES_DATA,
  BANGLADESH_DIVISIONS,
  POSTAGE_RATES_GUIDE,
  PostCodeItem,
} from "@/lib/postCodesData";
import {
  Mail,
  Search,
  Copy,
  Check,
  ArrowRight,
  MapPin,
  ExternalLink,
  Package,
  Calculator,
  Building,
  Info,
  Phone,
  Clock,
  Sparkles,
} from "lucide-react";

export default function PostCodesPage() {
  const { lang } = useLanguage();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDivision, setSelectedDivision] = useState<string>("all");
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  // Fast filter memoization
  const filteredCodes = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return POST_CODES_DATA.filter((item) => {
      const matchDiv = selectedDivision === "all" || item.divisionBn === selectedDivision;
      const matchSearch =
        !q ||
        item.postCode.includes(q) ||
        item.postOfficeBn.toLowerCase().includes(q) ||
        item.upazilaOrThanaBn.toLowerCase().includes(q) ||
        item.districtBn.toLowerCase().includes(q) ||
        item.divisionBn.toLowerCase().includes(q);

      return matchDiv && matchSearch;
    });
  }, [searchQuery, selectedDivision]);

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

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

        <div className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800 dark:border-amber-900 dark:bg-amber-950/60 dark:text-amber-300">
          <Mail className="h-3.5 w-3.5 text-amber-600" />
          <span>বাংলাদেশ ডাক বিভাগ (বিপিও) সকল জেলা পোস্ট কোড ডিরেক্টরি</span>
        </div>
      </div>

      {/* Main Hero Header */}
      <div className="mx-auto max-w-7xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs font-black shadow-2xs">
              <Mail className="h-3.5 w-3.5 text-amber-600" />
              <span>৬৪ জেলা ও সকল প্রধান পোস্ট অফিস কোড</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-black text-zinc-900 dark:text-white tracking-tight">
              বাংলাদেশ পোস্ট কোড ও ডাক মাশুল নির্দেশিকা
            </h1>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              পাসপোর্ট, এনআইডি, ব্যাংক অ্যাকাউন্ট, কুরিয়ার পার্সেল বা অনলাইন অর্ডারের সঠিক ৪ ডিজিটের পোস্ট কোড খুঁজুন এবং ১ ক্লিকে কপি করুন।
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 shrink-0">
            <div className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-700/80 text-center">
              <span className="text-xl sm:text-2xl font-black text-amber-600 dark:text-amber-400 block font-mono">
                ১০০০
              </span>
              <span className="text-[11px] text-zinc-500 font-bold">ঢাকা জিপিও কোড</span>
            </div>
            <div className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-700/80 text-center">
              <span className="text-xl sm:text-2xl font-black text-emerald-600 dark:text-emerald-400 block font-mono">
                ৳২.০০
              </span>
              <span className="text-[11px] text-zinc-500 font-bold">সাধারণ চিঠি সরকারি ডাক মাশুল</span>
            </div>
          </div>
        </div>

        {/* Live Search & Filter Bar */}
        <div className="mt-8 space-y-4">
          <div className="relative max-w-xl">
            <Search className="absolute left-4 top-3 h-5 w-5 text-zinc-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="এলাকা, থানা, জেলা বা পোস্ট কোড লিখে খুঁজুন (উদা: ধানমন্ডি, ১২০৫, চট্টগ্রাম)..."
              className="w-full rounded-2xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 py-3 pl-11 pr-4 text-sm font-bold text-zinc-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-amber-500 shadow-xs"
            />
          </div>

          {/* Division Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs font-bold">
            <button
              onClick={() => setSelectedDivision("all")}
              className={`px-3.5 py-1.5 rounded-xl transition-all cursor-pointer whitespace-nowrap ${
                selectedDivision === "all"
                  ? "bg-amber-600 text-white shadow-xs"
                  : "bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200"
              }`}
            >
              সব বিভাগ
            </button>
            {BANGLADESH_DIVISIONS.map((div) => (
              <button
                key={div}
                onClick={() => setSelectedDivision(div)}
                className={`px-3.5 py-1.5 rounded-xl transition-all cursor-pointer whitespace-nowrap ${
                  selectedDivision === div
                    ? "bg-amber-600 text-white shadow-xs"
                    : "bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200"
                }`}
              >
                {div} বিভাগ
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Grid: Search Results */}
      <div className="mx-auto max-w-7xl space-y-4">
        <div className="flex items-center justify-between text-xs font-bold text-zinc-500">
          <span>মোট {filteredCodes.length}টি পোস্ট কোড পাওয়া গেছে</span>
          <span>পোস্ট কোডে ক্লিক করে কপি করুন</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5">
          {filteredCodes.map((item) => {
            const isJustCopied = copiedCode === item.postCode;
            return (
              <div
                key={item.id}
                onClick={() => handleCopy(item.postCode)}
                className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between space-y-2 group select-none ${
                  isJustCopied
                    ? "border-emerald-500 bg-emerald-50/50 dark:bg-emerald-950/30"
                    : "border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:border-amber-400 hover:shadow-xs"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-1 mb-1">
                    <span className="text-[10px] font-black uppercase text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/60 px-2 py-0.5 rounded-md">
                      {item.districtBn} • {item.upazilaOrThanaBn}
                    </span>
                    {item.isHeadOffice && (
                      <span className="text-[9px] font-bold bg-zinc-100 dark:bg-zinc-800 px-1.5 py-0.5 rounded text-zinc-600 dark:text-zinc-400">
                        প্রধান ডাকঘর
                      </span>
                    )}
                  </div>
                  <h3 className="font-black text-sm text-zinc-900 dark:text-white group-hover:text-amber-600 transition-colors">
                    {item.postOfficeBn}
                  </h3>
                </div>

                <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xl font-black font-mono tracking-wider text-zinc-900 dark:text-white">
                      {item.postCode}
                    </span>
                  </div>

                  <span
                    className={`inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-xl transition-all ${
                      isJustCopied
                        ? "bg-emerald-600 text-white"
                        : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 group-hover:bg-amber-600 group-hover:text-white"
                    }`}
                  >
                    {isJustCopied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                    <span>{isJustCopied ? "কপি হয়েছে!" : "কপি"}</span>
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Postage Rates Guide */}
      <div className="mx-auto max-w-7xl rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 space-y-4">
        <div className="flex items-center gap-2">
          <Calculator className="h-5 w-5 text-amber-600" />
          <h3 className="text-base sm:text-lg font-black text-zinc-900 dark:text-white">
            বাংলাদেশ ডাক বিভাগ অফিসিয়াল ডাক মাশুল ও পার্সেল চার্জ চার্ট
          </h3>
        </div>
        <p className="text-xs text-zinc-500">
          সাধারণ চিঠি, রেজিস্ট্রি ডাক ও জিইপি এক্সপ্রেস পার্সেল পাঠানোর সরকারি নির্ধারিত খরচ:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
          {POSTAGE_RATES_GUIDE.map((rate, i) => (
            <div
              key={i}
              className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-700/80 space-y-2 flex flex-col justify-between"
            >
              <div className="space-y-1">
                <span className="text-[10px] font-black uppercase text-amber-600 tracking-wider">
                  {rate.weightBn}
                </span>
                <h4 className="font-black text-sm text-zinc-900 dark:text-white">{rate.typeBn}</h4>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">{rate.descBn}</p>
              </div>

              <div className="pt-2 border-t border-zinc-200 dark:border-zinc-700 flex items-center justify-between text-xs">
                <span className="font-mono font-black text-emerald-600 dark:text-emerald-400 text-sm">
                  {rate.govtFeeBn}
                </span>
                <span className="text-zinc-500 text-[11px]">{rate.deliveryTimeBn}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
