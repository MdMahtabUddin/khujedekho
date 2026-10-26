// components/NationalEmergencyHelplinesSection.tsx - Bangladesh National Emergency & Toll-Free Citizen Helplines Directory
"use client";

import React, { useState } from "react";
import {
  PhoneCall,
  Phone,
  ShieldAlert,
  HeartPulse,
  Activity,
  LifeBuoy,
  Scale,
  Sprout,
  Building,
  Check,
  Copy,
  Sparkles,
  Users,
  Baby,
  Smile,
  Globe,
  Radio,
  FileText,
  BadgeAlert,
} from "lucide-react";

export interface HelplineItem {
  id: string;
  shortCode: string;
  nameBn: string;
  organizationBn: string;
  category: "emergency" | "health" | "rights" | "citizen";
  categoryBn: string;
  descriptionBn: string;
  isTollFree: boolean;
  operatingHoursBn: string;
  iconBg: string;
  borderHover: string;
}

export const NATIONAL_HELPLINES: HelplineItem[] = [
  {
    id: "hl-999",
    shortCode: "999",
    nameBn: "জাতীয় জরুরি সেবা (৯৯৯)",
    organizationBn: "বাংলাদেশ পুলিশ, ফায়ার সার্ভিস ও অ্যাম্বুলেন্স",
    category: "emergency",
    categoryBn: "জীবনরক্ষা ও জরুরি",
    descriptionBn: "পুলিশের তাৎক্ষণিক নিরাপত্তা, অগ্নিকাণ্ডে উদ্ধার ও ২৪ ঘণ্টা রোগীর জন্য অ্যাম্বুলেন্স প্রেরণ।",
    isTollFree: true,
    operatingHoursBn: "২৪ ঘণ্টা সার্বক্ষণিক সচল",
    iconBg: "bg-rose-600 text-white",
    borderHover: "hover:border-rose-400 dark:hover:border-rose-700",
  },
  {
    id: "hl-16263",
    shortCode: "16263",
    nameBn: "স্বাস্থ্য বাতায়ন (১৬২৬৩)",
    organizationBn: "স্বাস্থ্য ও পরিবার কল্যাণ মন্ত্রণালয়",
    category: "health",
    categoryBn: "স্বাস্থ্য ও চিকিৎসা",
    descriptionBn: "২৪ ঘণ্টা অভিজ্ঞ এমবিবিএস ডাক্তারের সরাসরি ফ্রি পরামর্শ, প্রাথমিক চিকিৎসা ও নিকটবর্তী স্বাস্থ্যসেবা কেন্দ্রের তথ্য।",
    isTollFree: true,
    operatingHoursBn: "২৪ ঘণ্টা সার্বক্ষণিক সচল",
    iconBg: "bg-emerald-600 text-white",
    borderHover: "hover:border-emerald-400 dark:hover:border-emerald-700",
  },
  {
    id: "hl-333",
    shortCode: "333",
    nameBn: "জাতীয় তথ্য বাতায়ন ও নাগরিক সেবা (৩৩৩)",
    organizationBn: "এটুআই (a2i) ও মন্ত্রিপরিষদ বিভাগ",
    category: "citizen",
    categoryBn: "নাগরিক সেবা ও ভাতা",
    descriptionBn: "সরকারি সামাজিক ভাতা, সেবা পাওয়ার পদ্ধতি, জেলা প্রশাসন ও নাগরিক সমস্যা সম্পর্কিত তথ্য ও অভিযোগ।",
    isTollFree: true,
    operatingHoursBn: "২৪ ঘণ্টা সার্বক্ষণিক সচল",
    iconBg: "bg-teal-600 text-white",
    borderHover: "hover:border-teal-400 dark:hover:border-teal-700",
  },
  {
    id: "hl-109",
    shortCode: "109",
    nameBn: "নারী ও শিশু নির্যাতন প্রতিরোধ সেল (১০৯)",
    organizationBn: "মহিলা ও শিশু বিষয়ক মন্ত্রণালয়",
    category: "rights",
    categoryBn: "আইন ও নারী অধিকার",
    descriptionBn: "পারিবারিক সহিংসতা, বাল্যবিয়ে প্রতিরোধ ও নির্যাতিত নারী ও শিশুর তাৎক্ষণিক পুলিশি ও আইনি সহায়তা।",
    isTollFree: true,
    operatingHoursBn: "২৪ ঘণ্টা সার্বক্ষণিক সচল",
    iconBg: "bg-purple-600 text-white",
    borderHover: "hover:border-purple-400 dark:hover:border-purple-700",
  },
  {
    id: "hl-1098",
    shortCode: "1098",
    nameBn: "চাইল্ড হেল্পলাইন (১০৯৮)",
    organizationBn: "সমাজসেবা অধিদপ্তর ও ইউনিসেফ",
    category: "rights",
    categoryBn: "আইন ও নারী অধিকার",
    descriptionBn: "ঝুঁকিতে থাকা শিশু উদ্ধার, শিশুশ্রম ও বাল্যবিয়ে বন্ধ এবং অবহেলিত শিশুর জরুরি আশ্রয় সহায়তা।",
    isTollFree: true,
    operatingHoursBn: "২৪ ঘণ্টা সার্বক্ষণিক সচল",
    iconBg: "bg-pink-600 text-white",
    borderHover: "hover:border-pink-400 dark:hover:border-pink-700",
  },
  {
    id: "hl-1090",
    shortCode: "1090",
    nameBn: "দুর্যোগের আগাম বার্তা ও আবহাওয়া সতর্কতা (১০৯০)",
    organizationBn: "দুর্যোগ ব্যবস্থাপনা ও ত্রাণ মন্ত্রণালয়",
    category: "emergency",
    categoryBn: "জীবনরক্ষা ও জরুরি",
    descriptionBn: "বন্যা, ঘূর্ণিঝড় ও সাইক্লোনের আইভিআর পূর্বাভাস, সমুদ্রের সতর্কবার্তা ও নদী অববাহিকার পানিস্তর।",
    isTollFree: true,
    operatingHoursBn: "২৪ ঘণ্টা সার্বক্ষণিক সচল",
    iconBg: "bg-amber-600 text-white",
    borderHover: "hover:border-amber-400 dark:hover:border-amber-700",
  },
  {
    id: "hl-16430",
    shortCode: "16430",
    nameBn: "বিনামূল্যে সরকারি আইনি সহায়তা (১৬৪৩০)",
    organizationBn: "জাতীয় আইনগত সহায়তা প্রদান সংস্থা (আইন মন্ত্রণালয়)",
    category: "rights",
    categoryBn: "আইন ও নারী অধিকার",
    descriptionBn: "অসচ্ছল ও সুবিধাবঞ্চিত নাগরিকদের আদালতে বিনামূল্যে সরকারি খরচে আইনজীবী নিয়োগ ও আইনি পরামর্শ।",
    isTollFree: true,
    operatingHoursBn: "সকাল ৯:০০ - বিকাল ৫:০০ (ছুটির দিন ব্যতিত)",
    iconBg: "bg-indigo-600 text-white",
    borderHover: "hover:border-indigo-400 dark:hover:border-indigo-700",
  },
  {
    id: "hl-16122",
    shortCode: "16122",
    nameBn: "ভূমি সেবা ও খতিয়ান হেল্পলাইন (১৬১২২)",
    organizationBn: "ভূমি মন্ত্রণালয়",
    category: "citizen",
    categoryBn: "নাগরিক সেবা ও ভাতা",
    descriptionBn: "ই-নামজারি, অনলাইনে জমির খতিয়ান (পর্চা) তোলা, জমির খাজনা প্রদান ও দাগের তথ্য যাচাই।",
    isTollFree: true,
    operatingHoursBn: "২৪ ঘণ্টা সার্বক্ষণিক সচল",
    iconBg: "bg-emerald-700 text-white",
    borderHover: "hover:border-emerald-500 dark:hover:border-emerald-800",
  },
  {
    id: "hl-105",
    shortCode: "105",
    nameBn: "জাতীয় পরিচয়পত্র এনআইডি হেল্পলাইন (১০৫)",
    organizationBn: "নির্বাচন কমিশন সচিবালয়",
    category: "citizen",
    categoryBn: "নাগরিক সেবা ও ভাতা",
    descriptionBn: "নতুন ভোটার আবেদন, এনআইডি কার্ড রিইস্যু, নাম/বয়স সংশোধন ও স্মার্ট কার্ড বিতরণের তথ্য।",
    isTollFree: true,
    operatingHoursBn: "সকাল ৯:০০ - বিকাল ৫:০০ (কর্মদিবস)",
    iconBg: "bg-blue-600 text-white",
    borderHover: "hover:border-blue-400 dark:hover:border-blue-700",
  },
  {
    id: "hl-106",
    shortCode: "106",
    nameBn: "দুর্নীতি দমন কমিশন দুদক হটলাইন (১০৬)",
    organizationBn: "দুর্নীতি দমন কমিশন (ACC)",
    category: "rights",
    categoryBn: "আইন ও নারী অধিকার",
    descriptionBn: "ঘুষ দাবি, সরকারি অর্থ আত্মসাৎ ও অনিয়মের ঘটনায় তাৎক্ষণিক তথ্য ও অভিযোগ দায়ের।",
    isTollFree: true,
    operatingHoursBn: "সকাল ৯:০০ - বিকাল ৫:০০ (কর্মদিবস)",
    iconBg: "bg-red-700 text-white",
    borderHover: "hover:border-red-400 dark:hover:border-red-700",
  },
  {
    id: "hl-15337",
    shortCode: "15337",
    nameBn: "ভোক্তা অধিকার সংরক্ষণ হটলাইন (১৫৩৩৭)",
    organizationBn: "জাতীয় ভোক্তা অধিকার সংরক্ষণ অধিদপ্তর",
    category: "citizen",
    categoryBn: "নাগরিক সেবা ও ভাতা",
    descriptionBn: "দোকানে অতিরিক্ত দাম নেওয়া, মেয়াদোত্তীর্ণ বা ভেজাল পণ্য বিক্রির অভিযোগ (জরিমানার ২৫% পাবেন গ্রাহক)।",
    isTollFree: true,
    operatingHoursBn: "সকাল ৯:০০ - বিকাল ৫:০০",
    iconBg: "bg-cyan-600 text-white",
    borderHover: "hover:border-cyan-400 dark:hover:border-cyan-700",
  },
  {
    id: "hl-16445",
    shortCode: "16445",
    nameBn: "কৃষি কল সেন্টার (১৬৪৪৫)",
    organizationBn: "কৃষি তথ্য সার্ভিস (কৃষি মন্ত্রণালয়)",
    category: "citizen",
    categoryBn: "নাগরিক সেবা ও ভাতা",
    descriptionBn: "ফসলের রোগবালাই দমন, আধুনিক বীজ, সার প্রয়োগ, মৎস্য চাষ ও গবাদিপশুর যেকোনো সমস্যার সমাধান।",
    isTollFree: true,
    operatingHoursBn: "সকাল ৭:০০ - রাত ৯:০০",
    iconBg: "bg-lime-700 text-white",
    borderHover: "hover:border-lime-500 dark:hover:border-lime-800",
  },
  {
    id: "hl-16575",
    shortCode: "16575",
    nameBn: "প্রবাসী কল্যাণ ও অভিবাসী হেল্পলাইন (১৬৫৭৫)",
    organizationBn: "প্রবাসী কল্যাণ ও বৈদেশিক কর্মসংস্থান মন্ত্রণালয়",
    category: "citizen",
    categoryBn: "নাগরিক সেবা ও ভাতা",
    descriptionBn: "বিদেশে কর্মী সহায়তা, ভিসা যাচাই, মরদেহ দেশে আনা ও প্রবাসী কল্যাণ তহবিলের আর্থিক অনুদান।",
    isTollFree: true,
    operatingHoursBn: "২৪ ঘণ্টা সার্বক্ষণিক সচল",
    iconBg: "bg-sky-700 text-white",
    borderHover: "hover:border-sky-500 dark:hover:border-sky-800",
  },
  {
    id: "hl-kan-pete-roi",
    shortCode: "01779-554391",
    nameBn: "মানসিক স্বাস্থ্য ও ক্রাইসিস সাপোর্ট ('কান পেতে রই')",
    organizationBn: "প্রথম জাতীয় মানসিক স্বাস্থ্য ও আত্মহত্যা প্রতিরোধ হেল্পলাইন",
    category: "health",
    categoryBn: "স্বাস্থ্য ও চিকিৎসা",
    descriptionBn: "তীব্র মানসিক বিষণ্নতা, প্যানিক অ্যাটাক বা একাকীত্বে অভিজ্ঞ মনোবিজ্ঞানীদের গোপনীয় মানসিক সমর্থন।",
    isTollFree: false,
    operatingHoursBn: "বিকাল ৩:০০ - রাত ৩:০০ (প্রতিদিন)",
    iconBg: "bg-indigo-700 text-white",
    borderHover: "hover:border-indigo-400 dark:hover:border-indigo-700",
  },
];

export function NationalEmergencyHelplinesSection() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredHelplines = NATIONAL_HELPLINES.filter((h) => {
    if (activeCategory === "all") return true;
    return h.category === activeCategory;
  });

  const handleCopy = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-rose-200 dark:border-rose-900/60 bg-gradient-to-br from-rose-50/70 via-white to-amber-50/40 dark:from-rose-950/20 dark:via-zinc-900 dark:to-zinc-900 p-5 sm:p-7 shadow-xs space-y-5">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-rose-100 dark:border-rose-900/40 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-rose-600 text-white shadow-md shadow-rose-600/20 shrink-0">
              <PhoneCall className="h-6 w-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg sm:text-xl font-black text-zinc-900 dark:text-zinc-100">
                  জাতীয় জরুরি সেবা ও টোল-ফ্রি হেল্পলাইন ডিরেক্টরি
                </h2>
                <span className="text-[10px] bg-rose-600 text-white font-bold px-2 py-0.5 rounded-full shrink-0">
                  ২৪/৭ সক্রিয়
                </span>
              </div>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">
                পুলিশ, অ্যাম্বুলেন্স, ফ্রি ডাক্তার, নারী ও শিশু সুরক্ষা, দুর্যোগ সতর্কতা ও সরকারি লিগ্যাল এইড হটলাইন।
              </p>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none self-start sm:self-auto text-xs font-bold">
            <button
              onClick={() => setActiveCategory("all")}
              className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer whitespace-nowrap ${
                activeCategory === "all"
                  ? "bg-rose-600 text-white shadow-xs"
                  : "bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100"
              }`}
            >
              সব হটলাইন ({NATIONAL_HELPLINES.length})
            </button>
            <button
              onClick={() => setActiveCategory("emergency")}
              className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer whitespace-nowrap flex items-center gap-1 ${
                activeCategory === "emergency"
                  ? "bg-rose-600 text-white shadow-xs"
                  : "bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100"
              }`}
            >
              <span>🚨</span>
              <span>জরুরি ও জীবনরক্ষা</span>
            </button>
            <button
              onClick={() => setActiveCategory("health")}
              className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer whitespace-nowrap flex items-center gap-1 ${
                activeCategory === "health"
                  ? "bg-rose-600 text-white shadow-xs"
                  : "bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100"
              }`}
            >
              <span>🩺</span>
              <span>স্বাস্থ্য ও ডাক্তার</span>
            </button>
            <button
              onClick={() => setActiveCategory("rights")}
              className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer whitespace-nowrap flex items-center gap-1 ${
                activeCategory === "rights"
                  ? "bg-rose-600 text-white shadow-xs"
                  : "bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100"
              }`}
            >
              <span>⚖️</span>
              <span>আইন ও সুরক্ষা</span>
            </button>
            <button
              onClick={() => setActiveCategory("citizen")}
              className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer whitespace-nowrap flex items-center gap-1 ${
                activeCategory === "citizen"
                  ? "bg-rose-600 text-white shadow-xs"
                  : "bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100"
              }`}
            >
              <span>🏛️</span>
              <span>নাগরিক সেবা</span>
            </button>
          </div>
        </div>

        {/* Helplines Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5 text-xs">
          {filteredHelplines.map((item) => (
            <div
              key={item.id}
              className={`rounded-2xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-850 p-4 flex flex-col justify-between space-y-3.5 hover:shadow-md transition-all ${item.borderHover}`}
            >
              <div className="space-y-2">
                {/* Card Top: Shortcode & Toll-Free Tag */}
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-xl font-mono font-black text-sm shadow-xs ${item.iconBg}`}
                    >
                      {item.shortCode.split("-")[0].slice(0, 3)}
                    </span>
                    <div>
                      <span className="font-mono font-black text-base text-zinc-900 dark:text-zinc-100 block tracking-tight">
                        {item.shortCode}
                      </span>
                      <span className="text-[10px] text-zinc-500 font-medium block">
                        {item.organizationBn.split("(")[0].trim()}
                      </span>
                    </div>
                  </div>

                  <span
                    className={`text-[9px] font-bold px-2 py-0.5 rounded-full border ${
                      item.isTollFree
                        ? "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800"
                        : "bg-zinc-100 text-zinc-600 border-zinc-200 dark:bg-zinc-800 dark:text-zinc-400"
                    }`}
                  >
                    {item.isTollFree ? "টোল-ফ্রি" : "স্ট্যান্ডার্ড চার্জ"}
                  </span>
                </div>

                {/* Title & Description */}
                <div>
                  <h3 className="font-black text-xs text-zinc-900 dark:text-white leading-snug">
                    {item.nameBn}
                  </h3>
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-1 leading-relaxed line-clamp-3">
                    {item.descriptionBn}
                  </p>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between gap-2">
                <span className="text-[10px] font-semibold text-zinc-500 flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span>{item.operatingHoursBn}</span>
                </span>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => handleCopy(item.shortCode, item.id)}
                    className="p-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-500 transition-colors cursor-pointer"
                    title="নম্বর কপি করুন"
                  >
                    {copiedId === item.id ? (
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>

                  <a
                    href={`tel:${item.shortCode.replace(/[^0-9]/g, "")}`}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 active:scale-95 text-white font-bold text-xs shadow-xs transition-all cursor-pointer"
                  >
                    <Phone className="h-3 w-3" />
                    <span>কল করুন</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
