// app/gov-services-police-services/page.tsx - Complete Citizen Guide for Online GD, FIR Cases, Police Clearance & Helplines
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import {
  ShieldCheck,
  ShieldAlert,
  FileText,
  PhoneCall,
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Copy,
  Check,
  Info,
  Search,
  BookOpen,
  Scale,
  BadgeCheck,
  UserCheck,
  Building,
  Phone,
} from "lucide-react";
import {
  ONLINE_GD_ELIGIBLE_ITEMS,
  POLICE_CLEARANCE_STEPS,
  FIR_VS_GD_DIFFERENCES,
  EMERGENCY_POLICE_HOTLINES,
} from "@/lib/policeServicesData";

export default function PoliceServicesPage() {
  const { lang } = useLanguage();
  const [activeTab, setActiveTab] = useState<"online_gd" | "fir_case" | "clearance" | "hotlines">("online_gd");

  // GD Draft Generator Form State
  const [thanaName, setThanaName] = useState("রমনা");
  const [districtName, setDistrictName] = useState("ঢাকা");
  const [applicantName, setApplicantName] = useState("");
  const [lostItem, setLostItem] = useState("জাতীয় পরিচয়পত্র (NID)");
  const [lostDetails, setLostDetails] = useState("");
  const [isCopied, setIsCopied] = useState(false);

  // Clearance Checklist State
  const [checklist, setChecklist] = useState({
    passport: false,
    attested: false,
    chalan: false,
    chairmanCert: false,
    addressMatch: false,
  });

  const toggleCheck = (key: keyof typeof checklist) => {
    setChecklist((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const checklistScore = Object.values(checklist).filter(Boolean).length;

  const generatedGdText = `বরাবর,
ভারপ্রাপ্ত কর্মকর্তা (ওসি)
${thanaName || "সংশ্লিষ্ট"} থানা, ${districtName || "ঢাকা"}।

বিষয়: ${lostItem} হারিয়ে যাওয়ার প্রেক্ষিতে সাধারণ ডায়েরি (জিডি) করার আবেদন।

জনাব,
যথাবিহিত সম্মান প্রদর্শনপূর্বক বিনীত নিবেদন এই যে, আমি ${applicantName || "[আপনার নাম]"}, পিতা/স্বামী: [পিতার নাম], মাতা: [মাতার নাম], বর্তমান ঠিকানা: [বর্তমান ঠিকানা], স্থায়ী ঠিকানা: [স্থায়ী ঠিকানা]।

আপনার অবগতির জন্য জানাচ্ছি যে, গত [তারিখ ও আনুমানিক সময়] ঘটিকায় ${thanaName} থানাধীন [ঘটনাস্থল/এলাকার নাম] এলাকা দিয়ে যাওয়ার সময় আমার ${lostItem} হারিয়ে যায়। বিস্তারিত বিবরণ: ${lostDetails || "[হারানো জিনিসের নম্বর, মডেল বা বিবরণ]"}। অনেক খোঁজাখুঁজি করেও উক্ত নথি/জিনিসটি পাওয়া সম্ভব হয়নি। ভবিষ্যতে কোনো প্রকার আইনি জটিলতা এড়াতে বিষয়টি আপনার থানায় সাধারণ ডায়েরিভুক্ত করার অনুরোধ জানাচ্ছি।

অতএব, মহোদয়ের নিকট আকুল প্রার্থনা, বিষয়টি সাধারণ ডায়েরি (GD) হিসেবে নথিভুক্ত করে আমাকে একটি অনলাইন ডায়েরি নম্বর প্রদান করতে মর্জি হয়।

বিনীত,
${applicantName || "[আপনার নাম]"}
মোবাইল: [আপনার মোবাইল নম্বর]
তারিখ: ${new Date().toLocaleDateString("bn-BD")}`;

  const copyDraft = () => {
    navigator.clipboard.writeText(generatedGdText);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2500);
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

        {/* Live Emergency Pill */}
        <div className="flex items-center gap-2">
          <a
            href="tel:999"
            className="inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-black bg-rose-600 text-white shadow-sm hover:bg-rose-700 active:scale-95 transition-all"
          >
            <PhoneCall className="h-3.5 w-3.5 animate-pulse" />
            <span>জরুরি পুলিশ ৯৯৯ (টোল-ফ্রি)</span>
          </a>
        </div>
      </div>

      {/* Main Hero Header */}
      <div className="mx-auto max-w-7xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 text-blue-800 dark:text-blue-300 text-xs font-black shadow-2xs">
              <ShieldCheck className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
              <span>বাংলাদেশ নাগরিক আইনি ও পুলিশ সেবা নির্দেশিকা</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-black text-zinc-900 dark:text-white tracking-tight">
              অনলাইন জিডি, মামলা ও পুলিশ ভেরিফিকেশন গাইড
            </h1>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              ঘরে বসে কীভাবে অনলাইন জিডি করবেন, থানায় মামলা বা এফআইআর দায়ের করার সঠিক আইনি নিয়ম, এবং চাকরি বা পাসপোর্টের জন্য পুলিশ ক্লিয়ারেন্স ও ভেরিফিকেশনের পূর্ণাঙ্গ নির্দেশিকা।
            </p>
          </div>

          {/* Quick Stat Pill */}
          <div className="grid grid-cols-2 gap-3 shrink-0">
            <div className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-700/80 text-center">
              <span className="text-xl sm:text-2xl font-black text-emerald-600 dark:text-emerald-400 block font-mono">
                ১০০% ফ্রি
              </span>
              <span className="text-[11px] text-zinc-500 font-bold">জিডি বা এফআইআরে কোনো ফি নেই</span>
            </div>
            <div className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-700/80 text-center">
              <span className="text-xl sm:text-2xl font-black text-blue-600 dark:text-blue-400 block font-mono">
                ৭-১০ দিন
              </span>
              <span className="text-[11px] text-zinc-500 font-bold">পুলিশ ক্লিয়ারেন্স পাওয়ার সময়</span>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="mt-8 flex items-center gap-2 border-b border-zinc-100 dark:border-zinc-800 overflow-x-auto pb-1 text-xs sm:text-sm font-bold">
          <button
            onClick={() => setActiveTab("online_gd")}
            className={`px-4 py-2.5 rounded-2xl transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 ${
              activeTab === "online_gd"
                ? "bg-blue-600 text-white shadow-sm shadow-blue-600/30"
                : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
            }`}
          >
            <FileText className="h-4 w-4" />
            <span>১. অনলাইন জিডি (Online GD)</span>
          </button>

          <button
            onClick={() => setActiveTab("fir_case")}
            className={`px-4 py-2.5 rounded-2xl transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 ${
              activeTab === "fir_case"
                ? "bg-blue-600 text-white shadow-sm shadow-blue-600/30"
                : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
            }`}
          >
            <Scale className="h-4 w-4" />
            <span>২. মামলা ও এফআইআর (FIR & Rights)</span>
          </button>

          <button
            onClick={() => setActiveTab("clearance")}
            className={`px-4 py-2.5 rounded-2xl transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 ${
              activeTab === "clearance"
                ? "bg-blue-600 text-white shadow-sm shadow-blue-600/30"
                : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
            }`}
          >
            <BadgeCheck className="h-4 w-4" />
            <span>৩. পুলিশ ক্লিয়ারেন্স ও ভেরিফিকেশন</span>
          </button>

          <button
            onClick={() => setActiveTab("hotlines")}
            className={`px-4 py-2.5 rounded-2xl transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 ${
              activeTab === "hotlines"
                ? "bg-blue-600 text-white shadow-sm shadow-blue-600/30"
                : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
            }`}
          >
            <PhoneCall className="h-4 w-4" />
            <span>৪. জরুরি পুলিশ হটলাইন ও শাখা</span>
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="mx-auto max-w-7xl">
        {/* TAB 1: অনলাইন জিডি (Online GD) */}
        {activeTab === "online_gd" && (
          <div className="space-y-6">
            {/* Top Official Portal CTA */}
            <div id="online-gd" className="scroll-mt-24 rounded-3xl border border-blue-200 dark:border-blue-900/60 bg-gradient-to-r from-blue-50/70 via-indigo-50/50 to-emerald-50/60 dark:from-blue-950/40 dark:via-zinc-900 dark:to-zinc-900 p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-[11px] font-black uppercase text-blue-700 dark:text-blue-400 tracking-wider">
                  অফিসিয়াল সরকারি সেবা
                </span>
                <h3 className="text-lg sm:text-xl font-black text-zinc-900 dark:text-white">
                  বাংলাদেশ পুলিশ অনলাইন জিডি পোর্টাল (gd.police.gov.bd)
                </h3>
                <p className="text-xs text-zinc-600 dark:text-zinc-400">
                  থানায় না গিয়ে ঘরে বসেই ৩ মিনিটে হারানো বা নিরাপত্তার বিষয়ে সাধারণ ডায়েরি করুন।
                </p>
              </div>
              <a
                href="https://gd.police.gov.bd"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl bg-blue-600 px-5 py-3 text-xs sm:text-sm font-black text-white hover:bg-blue-700 active:scale-95 shadow-md shadow-blue-600/20 shrink-0"
              >
                <span>অনলাইন জিডি পোর্টাল খুলুন</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>

            {/* What can be GD'd Online */}
            <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 space-y-4">
              <h3 className="text-base sm:text-lg font-black text-zinc-900 dark:text-white flex items-center gap-2">
                <span>কী কী বিষয়ে অনলাইনে ঘরে বসে জিডি করতে পারবেন?</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {ONLINE_GD_ELIGIBLE_ITEMS.map((item) => (
                  <div
                    key={item.id}
                    className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-700/80 flex items-center gap-3 text-xs font-bold text-zinc-800 dark:text-zinc-200"
                  >
                    <span className="text-xl shrink-0">{item.icon}</span>
                    <span>{item.labelBn}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 5 Step by step Process */}
            <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 space-y-6">
              <h3 className="text-base sm:text-lg font-black text-zinc-900 dark:text-white">
                অনলাইন জিডি করার ৫টি সহজ ধাপ:
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                {[
                  {
                    step: 1,
                    title: "অ্যাপ বা পোর্টালে যান",
                    desc: "gd.police.gov.bd পোর্টাল অথবা গুগল প্লে স্টোর থেকে 'Online GD' অ্যাপটি ফোনে নামান।",
                  },
                  {
                    step: 2,
                    title: "এনআইডি ভেরিফিকেশন",
                    desc: "আপনার ১০ বা ১৭ ডিজিটের NID নম্বর ও জন্মতারিখ দিন। সাথে সাথে নির্বাচন কমিশনের ডাটাবেজ থেকে তথ্য যাচাই হবে।",
                  },
                  {
                    step: 3,
                    title: "ছবি ও বায়োমেট্রিক",
                    desc: "মোবাইলের ক্যামেরার সামনে চেহারা ধরে লাইভ সেলফি তুলুন এবং ওটিপি (OTP) দিয়ে অ্যাকাউন্ট ভেরিফাই করুন।",
                  },
                  {
                    step: 4,
                    title: "হারানোর বিবরণ ও থানা",
                    desc: "যা হারিয়েছে তা নির্বাচন করুন (যেমন NID/মোবাইল), হারানোর স্থান, সংশ্লিষ্ট থানা এবং আনুমানিক সময় দিন।",
                  },
                  {
                    step: 5,
                    title: "তাৎক্ষণিক জিডি কপি",
                    desc: "আবেদন সাবমিট করলেই কিউআর কোডসহ একটি অফিসিয়াল জিডি কপি পাবেন, যা পিডিএফ ফরম্যাটে ডাউনলোড বা প্রিন্ট করা যাবে।",
                  },
                ].map((s) => (
                  <div
                    key={s.step}
                    className="p-4 rounded-2xl bg-blue-50/50 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/40 space-y-2"
                  >
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-xl bg-blue-600 text-white font-mono font-black text-xs">
                      {s.step}
                    </span>
                    <h4 className="font-black text-xs sm:text-sm text-zinc-900 dark:text-zinc-100">{s.title}</h4>
                    <p className="text-[11px] text-zinc-600 dark:text-zinc-400 leading-relaxed">{s.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* GD tracking number & copy preservation (merged from the former
                /gov-services-gd_police module — its step-5 tracking detail) */}
            <div className="rounded-3xl border border-blue-200 dark:border-blue-900/60 bg-blue-50/50 dark:bg-blue-950/20 p-6 flex items-start gap-3">
              <Info className="h-5 w-5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h3 className="text-sm sm:text-base font-black text-zinc-900 dark:text-white">
                  জিডি ট্র্যাকিং নম্বর ও কপি সংরক্ষণ করুন
                </h3>
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  আবেদন সাবমিট করার সাথে সাথেই আপনি একটি অনলাইন জিডি ট্র্যাকিং নম্বর ও কিউআর কোডসহ অফিসিয়াল PDF কপি পাবেন।
                  কপিটি ডাউনলোড করে সংরক্ষণ করুন — পরবর্তীতে থানায় বা যেকোনো আইনি প্রয়োজনে এই ট্র্যাকিং নম্বর ও জিডি কপিটিই
                  আপনার আবেদনের প্রমাণ হিসেবে লাগবে।
                </p>
              </div>
            </div>

            {/* Interactive GD Draft Generator */}
            <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
                <div>
                  <h3 className="text-base sm:text-lg font-black text-zinc-900 dark:text-white flex items-center gap-2">
                    <span>📝 থানায় হাতে লেখা বা অনলাইন জিডির দরখাস্ত প্রস্তুতকারক</span>
                  </h3>
                  <p className="text-xs text-zinc-500">
                    তথ্য পূরণ করুন, স্বয়ংক্রিয়ভাবে নির্ভুল আইনি ভাষায় জিডির দরখাস্ত তৈরি হবে। এক ক্লিকে কপি করুন।
                  </p>
                </div>
                <button
                  type="button"
                  onClick={copyDraft}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-sm cursor-pointer transition-all shrink-0"
                >
                  {isCopied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  <span>{isCopied ? "দরখাস্ত কপি হয়েছে!" : "দরখাস্ত কপি করুন"}</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                <div>
                  <label className="font-bold text-zinc-700 dark:text-zinc-300 block mb-1">আপনার নাম:</label>
                  <input
                    type="text"
                    value={applicantName}
                    onChange={(e) => setApplicantName(e.target.value)}
                    placeholder="উদা: মোহাম্মদ রহিম"
                    className="w-full rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 p-2.5 text-zinc-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="font-bold text-zinc-700 dark:text-zinc-300 block mb-1">থানার নাম:</label>
                  <input
                    type="text"
                    value={thanaName}
                    onChange={(e) => setThanaName(e.target.value)}
                    placeholder="উদা: ধানমন্ডি"
                    className="w-full rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 p-2.5 text-zinc-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="font-bold text-zinc-700 dark:text-zinc-300 block mb-1">জেলার নাম:</label>
                  <input
                    type="text"
                    value={districtName}
                    onChange={(e) => setDistrictName(e.target.value)}
                    placeholder="উদা: ঢাকা"
                    className="w-full rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 p-2.5 text-zinc-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="font-bold text-zinc-700 dark:text-zinc-300 block mb-1">যা হারিয়েছে:</label>
                  <select
                    value={lostItem}
                    onChange={(e) => setLostItem(e.target.value)}
                    className="w-full rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 p-2.5 text-zinc-900 dark:text-white"
                  >
                    <option value="জাতীয় পরিচয়পত্র (NID)">জাতীয় পরিচয়পত্র (NID)</option>
                    <option value="পাসপোর্ট">পাসপোর্ট</option>
                    <option value="মোবাইল ফোন ও সিম">মোবাইল ফোন ও সিম</option>
                    <option value="এসএসসি ও এইচএসসি সার্টিফিকেট">এসএসসি ও এইচএসসি সার্টিফিকেট</option>
                    <option value="ড্রাইভিং লাইসেন্স ও ব্লু-বুক">ড্রাইভিং লাইসেন্স ও ব্লু-বুক</option>
                    <option value="ব্যাংক চেক বই ও এটিএম কার্ড">ব্যাংক চেক বই ও এটিএম কার্ড</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="font-bold text-zinc-700 dark:text-zinc-300 block mb-1 text-xs">
                  হারানো জিনিসের বিশেষ বিবরণ বা নম্বর (যেমন NID নম্বর বা মোবাইলের IMEI):
                </label>
                <input
                  type="text"
                  value={lostDetails}
                  onChange={(e) => setLostDetails(e.target.value)}
                  placeholder="উদা: NID নং- ১৯XXXXXXXXX, জন্মতারিখ ১৫/০৮/১৯৯০"
                  className="w-full rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 p-2.5 text-zinc-900 dark:text-white text-xs"
                />
              </div>

              {/* Live Preview Box */}
              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50/80 dark:bg-zinc-800/50 p-4 font-mono text-xs text-zinc-800 dark:text-zinc-200 whitespace-pre-wrap leading-relaxed overflow-x-auto">
                {generatedGdText}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: মামলা ও এফআইআর (FIR & Rights) */}
        {activeTab === "fir_case" && (
          <div className="space-y-6">
            <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 space-y-4">
              <h3 className="text-base sm:text-lg font-black text-zinc-900 dark:text-white">
                মামলা বা এফআইআর (FIR - First Information Report) কী?
              </h3>
              <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                ফৌজদারি কার্যবিধির ১৫৪ ধারা অনুযায়ী, কোনো আমলযোগ্য অপরাধ (Cognizable Offense) সংঘটিত হলে সংশ্লিষ্ট থানার ভারপ্রাপ্ত কর্মকর্তা (ওসি) আইনত লিখিত বা মৌখিক অভিযোগ এজাহার বা এফআইআর হিসেবে নথিভুক্ত করতে বাধ্য।
              </p>

              {/* Differences table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border border-zinc-200 dark:border-zinc-700 rounded-2xl overflow-hidden">
                  <thead className="bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-white font-black">
                    <tr>
                      <th className="p-3">বৈশিষ্ট্য</th>
                      <th className="p-3">সাধারণ ডায়েরি (জিডি - GD)</th>
                      <th className="p-3 text-rose-600 dark:text-rose-400">মামলা বা এফআইআর (FIR)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                    {FIR_VS_GD_DIFFERENCES.map((diff, i) => (
                      <tr key={i} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/40">
                        <td className="p-3 font-bold text-zinc-900 dark:text-zinc-100 whitespace-nowrap">
                          {diff.featureBn}
                        </td>
                        <td className="p-3 text-zinc-600 dark:text-zinc-300">{diff.gdTextBn}</td>
                        <td className="p-3 text-zinc-700 dark:text-zinc-200 font-medium">{diff.firTextBn}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* If Police Refuses FIR - Citizen Legal Remedies */}
            <div className="rounded-3xl border border-rose-200 dark:border-rose-900/60 bg-rose-50/50 dark:bg-rose-950/20 p-6 space-y-4">
              <div className="flex items-center gap-2">
                <ShieldAlert className="h-5 w-5 text-rose-600 shrink-0" />
                <h3 className="text-base sm:text-lg font-black text-rose-950 dark:text-rose-200">
                  থানা যদি মামলা বা এফআইআর নিতে অস্বীকৃতি জানায় তবে কী করবেন?
                </h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                <div className="p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-rose-100 dark:border-rose-900/40 space-y-2">
                  <span className="font-mono font-black text-rose-600 text-sm block">ধাপ ১</span>
                  <h4 className="font-black text-zinc-900 dark:text-white">উর্ধ্বতন পুলিশ কর্মকর্তার কাছে প্রতিকার</h4>
                  <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    থানার ওসি মামলা না নিলে পুলিশ সুপার (SP) অথবা মেট্রোপলিটনে উপ-পুলিশ কমিশনার (DC) বরাবরে সরাসরি লিখিত অভিযোগ দাখিল করুন।
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-rose-100 dark:border-rose-900/40 space-y-2">
                  <span className="font-mono font-black text-rose-600 text-sm block">ধাপ ২</span>
                  <h4 className="font-black text-zinc-900 dark:text-white">আদালতে সিআর (CR) মামলা দায়ের</h4>
                  <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    থানায় কাজ না হলে সরাসরি চিফ জুডিশিয়াল ম্যাজিস্ট্রেট অথবা মেট্রোপলিটন ম্যাজিস্ট্রেট আদালতে আইনজীবীর মাধ্যমে 'সিআর মামলা' (ধারা ২০০) দায়ের করুন। আদালত পুলিশকে তদন্ত বা মামলা এফআইআর হিসেবে গ্রহণের নির্দেশ দেন।
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-rose-100 dark:border-rose-900/40 space-y-2">
                  <span className="font-mono font-black text-rose-600 text-sm block">ধাপ ৩</span>
                  <h4 className="font-black text-zinc-900 dark:text-white">ফ্রি সরকারি আইনি সহায়তা (১৬৪৩০)</h4>
                  <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    আর্থিক অস্বচ্ছল নাগরিকদের আদালতে বিনামূল্যে সরকারি আইনজীবী দেওয়ার জন্য জাতীয় হেল্পলাইন <strong>১৬৪৩০</strong>-এ কল করুন (সম্পূর্ণ টোল-ফ্রি)।
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: পুলিশ ক্লিয়ারেন্স ও ভেরিফিকেশন */}
        {activeTab === "clearance" && (
          <div className="space-y-6">
            {/* Official PCC Portal */}
            <div className="rounded-3xl border border-teal-200 dark:border-teal-900/60 bg-gradient-to-r from-teal-50/70 via-emerald-50/50 to-sky-50/60 dark:from-teal-950/40 dark:via-zinc-900 dark:to-zinc-900 p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-[11px] font-black uppercase text-teal-700 dark:text-teal-400 tracking-wider">
                  অফিসিয়াল সার্টিফিকেট পোর্টাল
                </span>
                <h3 className="text-lg sm:text-xl font-black text-zinc-900 dark:text-white">
                  পুলিশ ক্লিয়ারেন্স সার্টিফিকেট পোর্টাল (pcc.police.gov.bd)
                </h3>
                <p className="text-xs text-zinc-600 dark:text-zinc-400">
                  বিদেশ গমন, ভিসা প্রসেসিং ও পাসপোর্টের জন্য সরকারি ৫০০ টাকা চালানে ঘরে বসেই আবেদন করুন।
                </p>
              </div>
              <a
                href="https://pcc.police.gov.bd"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl bg-teal-600 px-5 py-3 text-xs sm:text-sm font-black text-white hover:bg-teal-700 active:scale-95 shadow-md shadow-teal-600/20 shrink-0"
              >
                <span>ক্লিয়ারেন্স পোর্টালে যান</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>

            {/* Steps to get Police Clearance */}
            <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 space-y-4">
              <h3 className="text-base sm:text-lg font-black text-zinc-900 dark:text-white">
                পুলিশ ক্লিয়ারেন্স পাওয়ার সরকারি ৫টি ধাপ:
              </h3>
              <div className="space-y-3">
                {POLICE_CLEARANCE_STEPS.map((step) => (
                  <div
                    key={step.stepNo}
                    className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-700/80 flex items-start gap-3.5"
                  >
                    <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-teal-600 text-white font-mono font-bold text-xs shrink-0">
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

            {/* Interactive Document Checklist */}
            <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
                <div>
                  <h3 className="text-base sm:text-lg font-black text-zinc-900 dark:text-white">
                    📋 পুলিশ ক্লিয়ারেন্স ও ভেরিফিকেশন প্রস্তুতি চেকলিস্ট
                  </h3>
                  <p className="text-xs text-zinc-500">
                    আবেদনের পূর্বে আপনার প্রয়োজনীয় ডকুমেন্টস প্রস্তুত আছে কিনা টিক দিয়ে দেখে নিন:
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-xs font-black text-teal-600 dark:text-teal-400 block font-mono">
                    প্রস্তুতি: {checklistScore}/৫ টি সম্পন্ন
                  </span>
                </div>
              </div>

              <div className="space-y-2.5 text-xs">
                {[
                  {
                    key: "passport" as const,
                    title: "মূল পাসপোর্টের তথ্য পাতার স্ক্যান কপি (কমপক্ষে ৩ মাস মেয়াদ)",
                  },
                  {
                    key: "attested" as const,
                    title: "১ম শ্রেণির গেজেটেড কর্মকর্তা কর্তৃক পাসপোর্টের সত্যায়িত কপি",
                  },
                  {
                    key: "chalan" as const,
                    title: "সোনালী ব্যাংক বা ই-চালান কোডে ৫০০ টাকা ফি জমার মূল রসিদ (কোড: ১-২২০১-০০০১-২৬৮১)",
                  },
                  {
                    key: "chairmanCert" as const,
                    title: "স্থায়ী ঠিকানার ইউনিয়ন পরিষদ চেয়ারম্যান বা ওয়ার্ড কাউন্সিলর চারিত্রিক সনদ",
                  },
                  {
                    key: "addressMatch" as const,
                    title: "পাসপোর্টের স্থায়ী ঠিকানা ও আবেদনকৃত এলাকার থানার নামের হুবহু মিল",
                  },
                ].map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => toggleCheck(item.key)}
                    className={`w-full p-3.5 rounded-2xl border text-left flex items-center justify-between gap-3 cursor-pointer transition-all ${
                      checklist[item.key]
                        ? "bg-teal-50 dark:bg-teal-950/30 border-teal-300 dark:border-teal-800 text-teal-900 dark:text-teal-200 font-bold"
                        : "bg-zinc-50 dark:bg-zinc-800/40 border-zinc-200 dark:border-zinc-700/60 text-zinc-700 dark:text-zinc-300"
                    }`}
                  >
                    <span>{item.title}</span>
                    <span
                      className={`h-5 w-5 rounded-md flex items-center justify-center shrink-0 border ${
                        checklist[item.key]
                          ? "bg-teal-600 border-teal-600 text-white"
                          : "border-zinc-300 dark:border-zinc-600"
                      }`}
                    >
                      {checklist[item.key] && <Check className="h-3.5 w-3.5" />}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: জরুরি পুলিশ হটলাইন ও শাখা */}
        {activeTab === "hotlines" && (
          <div className="space-y-4">
            <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 space-y-4">
              <h3 className="text-base sm:text-lg font-black text-zinc-900 dark:text-white flex items-center gap-2">
                <span>সারাদেশে পুলিশ কন্ট্রোল রুম ও জরুরি হেল্পলাইন ডিরেক্টরি</span>
              </h3>
              <p className="text-xs text-zinc-500">
                যেকোনো অপরাধ, সাইবার হেনস্থা বা মহাসড়কে বিপদে সরাসরি ১ ক্লিকে সংশ্লিষ্ট ডিউটি অফিসারের সাথে কথা বলুন:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {EMERGENCY_POLICE_HOTLINES.map((h) => (
                  <div
                    key={h.id}
                    className="p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200/80 dark:border-zinc-700/80 space-y-3 flex flex-col justify-between"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300">
                          {h.badge}
                        </span>
                        <span className="text-[10px] font-mono text-zinc-400">{h.availableBn}</span>
                      </div>
                      <h4 className="font-black text-sm text-zinc-900 dark:text-zinc-100">{h.nameBn}</h4>
                      <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">{h.dutyBn}</p>
                    </div>

                    <div className="pt-2 border-t border-zinc-100 dark:border-zinc-700/60 flex items-center gap-2 flex-wrap">
                      <a
                        href={`tel:${h.number.replace(/-/g, "")}`}
                        className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-black shadow-xs active:scale-95 transition-transform ${h.color}`}
                      >
                        <Phone className="h-3 w-3 fill-current" />
                        <span className="font-mono">{h.number}</span>
                      </a>
                      {h.altNumber && (
                        <a
                          href={`tel:${h.altNumber.replace(/-/g, "")}`}
                          className="inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-bold border border-zinc-300 dark:border-zinc-600 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                        >
                          <Phone className="h-3 w-3" />
                          <span className="font-mono text-[11px]">{h.altNumber}</span>
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
