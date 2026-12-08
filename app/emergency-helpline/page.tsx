// app/emergency-helpline/page.tsx - Clean International-Standard Emergency Helpline Directory
"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  Phone,
  Copy,
  Check,
  Search,
  ShieldAlert,
  ArrowLeft,
  Clock,
  CheckCircle2,
  Building2,
  Ambulance,
  HeartPulse,
  Hospital,
} from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";
import {
  NATIONAL_EMERGENCY_HELPLINES,
  HelplineCategory,
} from "@/lib/emergencyHelplinesData";
import { toBnDigit } from "@/lib/bangladeshDateHelper";

export default function EmergencyHelplinePage() {
  const { lang } = useLanguage();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<"all" | HelplineCategory>("all");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const CATEGORIES: { id: "all" | HelplineCategory; labelBn: string; labelEn: string }[] = [
    { id: "all", labelBn: "সবগুলো", labelEn: "All Helplines" },
    { id: "emergency", labelBn: "জরুরি ও নিরাপত্তা", labelEn: "Police & Fire" },
    { id: "health", labelBn: "স্বাস্থ্য ও মানসিক সহায়তা", labelEn: "Health & Crisis" },
    { id: "civic", labelBn: "নাগরিক ও সরকারি সেবা", labelEn: "Civic Services" },
    { id: "women_child_legal", labelBn: "নারী, শিশু ও আইনি", labelEn: "Women, Child & Legal" },
    { id: "utility_disaster", labelBn: "দুর্যোগ, গ্যাস ও পানি", labelEn: "Disaster & Utility" },
  ];

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return NATIONAL_EMERGENCY_HELPLINES.filter((item) => {
      if (category !== "all" && item.category !== category) return false;
      if (!q) return true;
      return (
        item.shortCode.toLowerCase().includes(q) ||
        item.nameBn.toLowerCase().includes(q) ||
        item.nameEn.toLowerCase().includes(q) ||
        item.whyCallBn.toLowerCase().includes(q) ||
        item.whyCallEn.toLowerCase().includes(q) ||
        item.authorityBn.toLowerCase().includes(q)
      );
    });
  }, [search, category]);

  const handleCopy = (id: string, code: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(code.replace(/-/g, ""));
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  return (
    <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-6">
      {/* Top Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-600 dark:text-zinc-400 hover:text-emerald-600 transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{lang === "en" ? "Back to Home" : "হোমপেজে ফিরে যান"}</span>
        </Link>

        <div className="flex items-center gap-2 text-xs">
          <Link
            href="/health_info"
            className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 text-zinc-700 dark:text-zinc-300 font-semibold transition-colors"
          >
            <Hospital className="h-3.5 w-3.5 text-rose-500" />
            <span>{lang === "en" ? "Hospitals" : "হাসপাতাল"}</span>
          </Link>
          <Link
            href="/health_info"
            className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 text-zinc-700 dark:text-zinc-300 font-semibold transition-colors"
          >
            <Ambulance className="h-3.5 w-3.5 text-amber-500" />
            <span>{lang === "en" ? "Ambulance" : "অ্যাম্বুলেন্স"}</span>
          </Link>
          <Link
            href="/blood"
            className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 text-zinc-700 dark:text-zinc-300 font-semibold transition-colors"
          >
            <HeartPulse className="h-3.5 w-3.5 text-rose-600" />
            <span>{lang === "en" ? "Blood Bank" : "রক্তদান"}</span>
          </Link>
        </div>
      </div>

      {/* Executive Hero Header */}
      <section className="rounded-3xl border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8 shadow-sm space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-rose-50 dark:bg-rose-950/50 border border-rose-200/80 dark:border-rose-800/70 px-3 py-1 text-xs font-bold text-rose-700 dark:text-rose-300">
              <ShieldAlert className="h-3.5 w-3.5" />
              <span>
                {lang === "en"
                  ? "Bangladesh National Toll-Free Directory"
                  : "বাংলাদেশ জাতীয় জরুরি হেল্পলাইন ডিরেক্টরি"}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
              {lang === "en"
                ? "24/7 Emergency Helplines & Official Shortcodes"
                : "২৪/৭ জরুরি হেল্পলাইন ও সরকারি টোল-ফ্রি নম্বর"}
            </h1>
            <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
              {lang === "en"
                ? "Tap any number to dial immediately or copy it. Verified government emergency, healthcare, women & child safety, utility, and civic helplines."
                : "পুলিশ, ফায়ার সার্ভিস, অ্যাম্বুলেন্স, স্বাস্থ্য বাতায়ন, নারী ও শিশু সহায়তা, ভূমি ও নাগরিক সেবার সকল সরকারি নম্বর — এক ক্লিকে সরাসরি কল বা কপি করুন।"}
            </p>
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-80 shrink-0">
            <Search className="h-4 w-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={
                lang === "en"
                  ? "Search 999, 16263, police, health..."
                  : "নম্বর বা সেবা খুঁজুন (যেমন: 999, স্বাস্থ্য)..."
              }
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-xs sm:text-sm text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-rose-500"
            />
          </div>
        </div>

        {/* Category Filter Bar */}
        <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-zinc-100 dark:border-zinc-800">
          {CATEGORIES.map((cat) => {
            const isActive = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  isActive
                    ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 shadow-xs"
                    : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700"
                }`}
              >
                {lang === "en" ? cat.labelEn : cat.labelBn}
              </button>
            );
          })}
        </div>
      </section>

      {/* Helpline Cards Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((item) => {
          const isCopied = copiedId === item.id;
          return (
            <article
              key={item.id}
              className="rounded-3xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 shadow-xs hover:border-rose-400/70 dark:hover:border-rose-700/70 transition-all flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={`px-3.5 py-2 rounded-2xl font-mono font-black text-xl sm:text-2xl tracking-tight shadow-sm ${item.colorScheme.codeBg}`}
                    >
                      {item.shortCode}
                    </div>
                    <div>
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300">
                        {item.badgeBn}
                      </span>
                      <div className="flex items-center gap-1.5 mt-1 text-[10px] font-bold">
                        {item.isTollFree && (
                          <span className="text-emerald-700 dark:text-emerald-400 inline-flex items-center gap-0.5">
                            <CheckCircle2 className="h-3 w-3" />
                            {lang === "en" ? "Toll-Free" : "টোল-ফ্রি"}
                          </span>
                        )}
                        {item.is24x7 && (
                          <span className="text-sky-700 dark:text-sky-400 inline-flex items-center gap-0.5">
                            <Clock className="h-3 w-3" />
                            {lang === "en" ? "24/7" : "২৪/৭ সচল"}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h2 className="text-base font-extrabold text-zinc-900 dark:text-white leading-snug">
                    {lang === "en" ? item.nameEn : item.nameBn}
                  </h2>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1.5 leading-relaxed">
                    {lang === "en" ? item.whyCallEn : item.whyCallBn}
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 space-y-3">
                <div className="flex items-center gap-1.5 text-[11px] text-zinc-500 dark:text-zinc-400">
                  <Building2 className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{item.authorityBn}</span>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={`tel:${item.shortCode.replace(/-/g, "")}`}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 text-xs font-extrabold transition-colors shadow-xs"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>{lang === "en" ? `Call ${item.shortCode}` : `কল করুন (${item.shortCode})`}</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => handleCopy(item.id, item.shortCode)}
                    className="inline-flex items-center justify-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-700 px-3 py-2 text-xs font-bold text-zinc-700 dark:text-zinc-200 transition-colors cursor-pointer"
                  >
                    {isCopied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{isCopied ? (lang === "en" ? "Copied" : "কপি হয়েছে") : (lang === "en" ? "Copy" : "কপি")}</span>
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      {filtered.length === 0 && (
        <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-10 text-center text-sm text-zinc-500">
          {lang === "en"
            ? "No helpline found matching your search."
            : "আপনার সার্চের সাথে মিলে এমন কোনো হেল্পলাইন নম্বর পাওয়া যায়নি।"}
        </div>
      )}

      {/* SEO FAQ Summary */}
      <section className="rounded-3xl border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-7 space-y-3">
        <h2 className="text-base sm:text-lg font-extrabold text-zinc-900 dark:text-white">
          {lang === "en"
            ? "Frequently Asked Questions (Bangladesh Emergency Numbers)"
            : "জরুরি হেল্পলাইন সম্পর্কিত সাধারণ প্রশ্নোত্তর"}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/70 dark:border-zinc-700/60 space-y-1">
            <h3 className="font-bold text-zinc-900 dark:text-white">
              পুলিশ, ফায়ার ও অ্যাম্বুলেন্সের নম্বর কত?
            </h3>
            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
              জাতীয় জরুরি সেবা {toBnDigit(999)} নম্বরে কল করলে পুলিশ, ফায়ার সার্ভিস ও অ্যাম্বুলেন্স সেবা ২৪ ঘণ্টা সম্পূর্ণ বিনামূল্যে পাওয়া যায়।
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/70 dark:border-zinc-700/60 space-y-1">
            <h3 className="font-bold text-zinc-900 dark:text-white">
              ফ্রি ডাক্তারের পরামর্শ কীভাবে নেব?
            </h3>
            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
              স্বাস্থ্য বাতায়ন {toBnDigit(16263)} নম্বরে ২৪ ঘণ্টা কল করে অভিজ্ঞ এমবিবিএস চিকিৎসকের পরামর্শ নিতে পারবেন।
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/70 dark:border-zinc-700/60 space-y-1">
            <h3 className="font-bold text-zinc-900 dark:text-white">
              টোল-ফ্রি নম্বরে কি ব্যালেন্স লাগে?
            </h3>
            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
              ৯৯৯, ৩৩৩, ১০৯, ১০৯৮, ১০৯০ ও ১০৬ সহ অধিকাংশ জাতীয় হেল্পলাইন সম্পূর্ণ টোল-ফ্রি; ফোনে ব্যালেন্স না থাকলেও জরুরি কল করা যায়।
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
