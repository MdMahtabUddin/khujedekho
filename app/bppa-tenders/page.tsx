"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Building2,
  CheckCircle2,
  ExternalLink,
  FileSpreadsheet,
  FileText,
  Globe,
  RefreshCw,
  Search,
  ShieldCheck,
} from "lucide-react";

interface BppaNotice {
  title: string;
  url: string;
}

export default function BppaTendersPage() {
  const [tender, setTender] = useState<{
    bppaOnline?: boolean;
    eprocureOnline?: boolean;
    liveNotices?: BppaNotice[];
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/bd-open-data?division=dhaka", { cache: "no-store" });
      if (res.ok) {
        const json = await res.json();
        if (json?.tender) setTender(json.tender);
      }
    } catch {
      // Keep previous data on transient error
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const notices = useMemo(() => {
    const list = tender?.liveNotices || [];
    const q = search.trim().toLowerCase();
    if (!q) return list;
    return list.filter((n) => n.title.toLowerCase().includes(q));
  }, [tender, search]);

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 py-8 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Top Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>মূল পাতায় ফিরুন</span>
          </Link>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 px-3 py-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>{tender?.bppaOnline ? "BPPA লাইভ সংযুক্ত" : "অফিসিয়াল পোর্টাল"}</span>
            </span>
            <button
              type="button"
              onClick={loadData}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3.5 py-1 text-xs font-bold text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 cursor-pointer"
            >
              <RefreshCw className={`h-3.5 w-3.5 text-violet-600 ${loading ? "animate-spin" : ""}`} />
              <span>রিফ্রেশ</span>
            </button>
          </div>
        </div>

        {/* Executive Header Card */}
        <section className="rounded-3xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 border-b border-zinc-100 dark:border-zinc-800 pb-6">
            <div className="space-y-2 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-violet-600 dark:text-violet-400">
                <FileSpreadsheet className="h-4 w-4" />
                <span>BPPA • Bangladesh Public Procurement Authority</span>
              </span>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-zinc-900 dark:text-white">
                সরকারি টেন্ডার, ই-জিপি (e-GP) ও BPPA লাইভ বিজ্ঞপ্তি
              </h1>
              <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
                বাংলাদেশ পাবলিক প্রকিউরমেন্ট অথরিটি (BPPA) এবং ই-জিপি (eprocure.gov.bd) পোর্টালের সর্বশেষ দরপত্র বিজ্ঞপ্তি, প্রজ্ঞাপন, গেজেট ও ক্রয় নীতিমালা এক জায়গায়।
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <a
                href="https://www.eprocure.gov.bd"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 px-4 py-2.5 text-xs font-black hover:opacity-90 transition-opacity"
              >
                <span>e-GP লাইভ টেন্ডার</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href="https://bppa.gov.bd"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-700 px-4 py-2.5 text-xs font-bold text-zinc-800 dark:text-zinc-200"
              >
                <span>bppa.gov.bd</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* 3 Clean Status & Quick-Access Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-2xl bg-zinc-50/80 dark:bg-zinc-950/50 border border-zinc-200/70 dark:border-zinc-800 p-4 space-y-1">
              <span className="text-[11px] font-semibold text-zinc-500 flex items-center gap-1.5">
                <Globe className="h-3.5 w-3.5 text-emerald-600" />
                <span>BPPA অফিসিয়াল পোর্টাল</span>
              </span>
              <div className="text-base font-black text-emerald-600">
                {tender?.bppaOnline ? "অনলাইন (সক্রিয়)" : "যাচাইকৃত"}
              </div>
              <p className="text-[11px] text-zinc-500">পাবলিক প্রকিউরমেন্ট আইন, বিধি ও প্রজ্ঞাপন</p>
            </div>

            <div className="rounded-2xl bg-zinc-50/80 dark:bg-zinc-950/50 border border-zinc-200/70 dark:border-zinc-800 p-4 space-y-1">
              <span className="text-[11px] font-semibold text-zinc-500 flex items-center gap-1.5">
                <Building2 className="h-3.5 w-3.5 text-violet-600" />
                <span>ই-জিপি (e-GP) সিস্টেম</span>
              </span>
              <div className="text-base font-black text-zinc-900 dark:text-white">
                {tender?.eprocureOnline ? "অনলাইন (eprocure.gov.bd)" : "২৪/৭ ইলেকট্রনিক দরপত্র"}
              </div>
              <p className="text-[11px] text-zinc-500">সকল মন্ত্রণালয়, এলজিইডি ও সরকারি সংস্থার টেন্ডার</p>
            </div>

            <div className="rounded-2xl bg-zinc-50/80 dark:bg-zinc-950/50 border border-zinc-200/70 dark:border-zinc-800 p-4 space-y-1">
              <span className="text-[11px] font-semibold text-zinc-500 flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-blue-600" />
                <span>লাইভ বিজ্ঞপ্তি ফিড</span>
              </span>
              <div className="text-base font-black tabular-nums text-zinc-900 dark:text-white">
                {notices.length} টি আপডেট
              </div>
              <p className="text-[11px] text-zinc-500">সরাসরি bppa.gov.bd থেকে সংগৃহীত</p>
            </div>
          </div>
        </section>

        {/* Live BPPA Notices & Circulars Table */}
        <section className="rounded-3xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-black text-zinc-900 dark:text-white flex items-center gap-2">
                <FileText className="h-5 w-5 text-violet-600" />
                <span>সর্বশেষ লাইভ BPPA বিজ্ঞপ্তি, গেজেট ও দরপত্র আপডেট</span>
              </h2>
              <p className="text-xs text-zinc-500 mt-0.5">
                যেকোনো বিজ্ঞপ্তিতে ক্লিক করলে সরাসরি BPPA অফিসিয়াল পেজে বিস্তারিত খুলবে।
              </p>
            </div>

            <div className="relative w-full sm:w-72">
              <Search className="h-4 w-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="বিজ্ঞপ্তি বা টেন্ডার খুঁজুন..."
                className="w-full pl-10 pr-4 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-xs focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
            </div>
          </div>

          <div className="divide-y divide-zinc-100 dark:divide-zinc-800 rounded-2xl border border-zinc-200/80 dark:border-zinc-800 overflow-hidden">
            {loading && notices.length === 0 ? (
              <div className="p-8 text-center text-xs text-zinc-500">লাইভ BPPA ডেটা লোড হচ্ছে...</div>
            ) : notices.length === 0 ? (
              <div className="p-8 text-center text-xs text-zinc-500">
                কোনো বিজ্ঞপ্তি পাওয়া যায়নি। সরাসরি{" "}
                <a href="https://bppa.gov.bd" target="_blank" rel="noopener noreferrer" className="text-violet-600 font-bold underline">
                  bppa.gov.bd
                </a>{" "}
                দেখুন।
              </div>
            ) : (
              notices.map((item, idx) => (
                <a
                  key={item.url}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-4 px-5 py-4 hover:bg-zinc-50 dark:hover:bg-zinc-800/40 transition-colors group"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-violet-50 dark:bg-violet-950/60 text-[11px] font-black text-violet-700 dark:text-violet-300">
                      {idx + 1}
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-bold text-zinc-900 dark:text-white group-hover:text-violet-600 transition-colors">
                        {item.title}
                      </p>
                      <span className="inline-flex items-center gap-1 text-[11px] text-zinc-400 mt-0.5">
                        <CheckCircle2 className="h-3 w-3 text-emerald-500" />
                        <span>অফিসিয়াল সূত্র: bppa.gov.bd</span>
                      </span>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 text-zinc-400 group-hover:text-violet-600 shrink-0" />
                </a>
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
