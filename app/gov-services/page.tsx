// app/gov-services/page.tsx - Official Citizen Services Guide (e-Passport, NID, BRTA, Consumer Rights)
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import {
  ePassportFeeList,
  nidServiceFeeList,
  brtaFeeList,
  consumerRightsGuide
} from "@/lib/govCitizenServicesData";
import {
  ShieldCheck,
  FileText,
  CreditCard,
  ArrowLeft,
  Search,
  CheckCircle2,
  AlertTriangle,
  Phone,
  Scale,
  Sparkles,
  Award,
  ExternalLink
} from "lucide-react";

export default function GovServicesPage() {
  const { lang } = useLanguage();
  const [activeTab, setActiveTab] = useState<"passport" | "nid" | "brta" | "dncrp">("passport");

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
        <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 dark:bg-emerald-950/80 px-3.5 py-1 text-xs font-bold text-emerald-800 dark:text-emerald-300">
          <ShieldCheck className="h-3.5 w-3.5" />
          <span>বাংলাদেশ সরকারের অফিশিয়াল নাগরিক সেবা ও ফি গাইড</span>
        </div>
      </div>

      {/* Hero Header */}
      <div className="mx-auto max-w-7xl rounded-3xl bg-gradient-to-r from-emerald-950 via-teal-900 to-zinc-900 text-white p-6 sm:p-10 shadow-xl relative overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-emerald-200 backdrop-blur-md">
            <FileText className="h-4 w-4" />
            <span>দালালমুক্ত সরকারি সেবা নির্দেশিকা</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black tracking-tight">
            ই-পাসপোর্ট, এনআইডি ও বিআরটিএ সরকারি ফি গাইড
          </h1>

          <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed">
            কোনো বাড়তি টাকা বা দালালের সহায়তা ছাড়াই নিজে ঘরে বসে সরকারি ফি জানুন ও আবেদন করুন।
            ভ্যাটসহ পাসপোর্ট, এনআইডি সংশোধন, ড্রাইভিং লাইসেন্স এবং ভোক্তা অধিকার সংরক্ষণ অধিদপ্তরের নির্দেশিকা।
          </p>

          <div className="pt-2 flex flex-wrap gap-2 text-xs font-bold text-emerald-200">
            <span className="bg-white/10 px-3 py-1 rounded-full">✓ ১৫% ভ্যাটসহ সঠিক ফি</span>
            <span className="bg-white/10 px-3 py-1 rounded-full">✓ এ-চালান ও অনলাইন পেমেন্ট</span>
            <span className="bg-white/10 px-3 py-1 rounded-full">✓ ভোক্তা অধিকার ১৬১২১ হেল্পলাইন</span>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 bg-zinc-200/60 dark:bg-zinc-900 p-1.5 rounded-2xl">
          <button
            onClick={() => setActiveTab("passport")}
            className={`flex items-center justify-center gap-2 rounded-xl py-2.5 px-4 text-xs font-black transition-all ${
              activeTab === "passport"
                ? "bg-white text-emerald-950 shadow-sm dark:bg-zinc-800 dark:text-emerald-400"
                : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400"
            }`}
          >
            <span>🛂 ই-পাসপোর্ট ফি</span>
          </button>

          <button
            onClick={() => setActiveTab("nid")}
            className={`flex items-center justify-center gap-2 rounded-xl py-2.5 px-4 text-xs font-black transition-all ${
              activeTab === "nid"
                ? "bg-white text-emerald-950 shadow-sm dark:bg-zinc-800 dark:text-emerald-400"
                : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400"
            }`}
          >
            <span>🪪 এনআইডি সেবা ও ফি</span>
          </button>

          <button
            onClick={() => setActiveTab("brta")}
            className={`flex items-center justify-center gap-2 rounded-xl py-2.5 px-4 text-xs font-black transition-all ${
              activeTab === "brta"
                ? "bg-white text-emerald-950 shadow-sm dark:bg-zinc-800 dark:text-emerald-400"
                : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400"
            }`}
          >
            <span>🚗 বিআরটিএ লাইসেন্স ফি</span>
          </button>

          <button
            onClick={() => setActiveTab("dncrp")}
            className={`flex items-center justify-center gap-2 rounded-xl py-2.5 px-4 text-xs font-black transition-all ${
              activeTab === "dncrp"
                ? "bg-white text-emerald-950 shadow-sm dark:bg-zinc-800 dark:text-emerald-400"
                : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400"
            }`}
          >
            <span>⚖️ ভোক্তা অধিকার ও অভিযোগ</span>
          </button>
        </div>
      </div>

      {/* Tab Contents */}
      <div className="mx-auto max-w-7xl">
        {/* 1. e-Passport Tab */}
        {activeTab === "passport" && (
          <div className="space-y-6">
            <div className="rounded-3xl border border-zinc-200/90 bg-white p-6 sm:p-8 dark:border-zinc-800 dark:bg-zinc-900 shadow-xs space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-100 dark:border-zinc-800 pb-4">
                <div>
                  <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100">
                    ই-পাসপোর্ট (e-Passport) সরকারি ফি তালিকা
                  </h2>
                  <p className="text-xs text-zinc-500 mt-1">
                    ইমিগ্রেশন ও পাসপোর্ট অধিদপ্তর কর্তৃক নির্ধারিত ভ্যাটসহ চূড়ান্ত সরকারি ফি
                  </p>
                </div>
                <a
                  href="https://www.epassport.gov.bd"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 text-white px-4 py-2 text-xs font-bold hover:bg-emerald-700 transition-colors shadow-xs"
                >
                  <span>অফিশিয়াল পোর্টালে আবেদন</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {ePassportFeeList.map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-zinc-200 bg-zinc-50/70 p-5 dark:border-zinc-800 dark:bg-zinc-850/60 space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="rounded-lg bg-emerald-100 dark:bg-emerald-950/80 px-2.5 py-1 text-xs font-black text-emerald-900 dark:text-emerald-300">
                        {item.pages} পৃষ্ঠা • {item.validityYears} বছর মেয়াদী
                      </span>
                    </div>

                    <div className="space-y-2 pt-1 text-xs">
                      <div className="flex justify-between items-center py-1.5 border-b border-zinc-200/60 dark:border-zinc-800">
                        <span className="text-zinc-600 dark:text-zinc-400">
                          সাধারণ ডেলিভারি ({item.regularDays})
                        </span>
                        <span className="font-black text-zinc-900 dark:text-zinc-100 text-sm">
                          ৳ {item.regularFee.toLocaleString()}
                        </span>
                      </div>

                      <div className="flex justify-between items-center py-1.5 border-b border-zinc-200/60 dark:border-zinc-800">
                        <span className="text-zinc-600 dark:text-zinc-400">
                          জরুরি এক্সপ্রেস ({item.expressDays})
                        </span>
                        <span className="font-black text-amber-600 dark:text-amber-400 text-sm">
                          ৳ {item.expressFee.toLocaleString()}
                        </span>
                      </div>

                      <div className="flex justify-between items-center py-1.5">
                        <span className="text-zinc-600 dark:text-zinc-400">
                          সুপার এক্সপ্রেস ({item.superExpressDays})
                        </span>
                        <span className="font-black text-rose-600 dark:text-rose-400 text-sm">
                          ৳ {item.superExpressFee.toLocaleString()}
                        </span>
                      </div>
                    </div>

                    <div className="text-[11px] text-zinc-500 bg-white dark:bg-zinc-900 p-2.5 rounded-xl border border-zinc-100 dark:border-zinc-800">
                      💡 {item.noteBn}
                    </div>
                  </div>
                ))}
              </div>

              {/* Tips for Passport Office */}
              <div className="rounded-2xl bg-zinc-50 p-5 dark:bg-zinc-850 border border-zinc-200/60 dark:border-zinc-800 space-y-2 text-xs">
                <h4 className="font-black text-zinc-800 dark:text-zinc-200">
                  📌 পাসপোর্ট অফিসে যাওয়ার গুরুত্বপূর্ণ টিপস:
                </h4>
                <ul className="list-disc list-inside space-y-1 text-zinc-600 dark:text-zinc-400">
                  <li>আবেদন ফর্মের প্রিন্ট কপি ও অনলাইন পেমেন্ট স্লট চালানের প্রিন্ট সাথে রাখুন।</li>
                  <li>জাতীয় পরিচয়পত্র (এনআইডি) বা মূল জন্ম নিবন্ধনের ফটোকপি ও মূল কপি সাথে নেবেন।</li>
                  <li>ছবি বা ফর্ম সত্যায়ন করার কোনো প্রয়োজন নেই (সরাসরি বায়োমেট্রিক গ্রহণ করা হয়)।</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* 2. NID Services Tab */}
        {activeTab === "nid" && (
          <div className="space-y-6">
            <div className="rounded-3xl border border-zinc-200/90 bg-white p-6 sm:p-8 dark:border-zinc-800 dark:bg-zinc-900 shadow-xs space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-100 dark:border-zinc-800 pb-4">
                <div>
                  <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100">
                    জাতীয় পরিচয়পত্র (NID) ফি ও আবেদন বিধিমালা
                  </h2>
                  <p className="text-xs text-zinc-500 mt-1">
                    বাংলাদেশ নির্বাচন কমিশন কর্তৃক নির্ধারিত হালনাগাদ সরকারি ফি চার্ট
                  </p>
                </div>
                <a
                  href="https://services.nidw.gov.bd"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 text-white px-4 py-2 text-xs font-bold hover:bg-teal-700 transition-colors shadow-xs"
                >
                  <span>এনআইডি পোর্টাল লগইন</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-850/50">
                      <th className="py-3 px-4 font-black text-zinc-800 dark:text-zinc-200">সেবার বিবরণ</th>
                      <th className="py-3 px-4 font-black text-zinc-800 dark:text-zinc-200">মূল ফি</th>
                      <th className="py-3 px-4 font-black text-zinc-800 dark:text-zinc-200">১৫% ভ্যাট</th>
                      <th className="py-3 px-4 font-black text-emerald-700 dark:text-emerald-400">সর্বমোট প্রদেয়</th>
                      <th className="py-3 px-4 font-black text-zinc-800 dark:text-zinc-200">ডেলিভারি সময়</th>
                      <th className="py-3 px-4 font-black text-zinc-800 dark:text-zinc-200">প্রয়োজনীয় কাগজপত্র</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                    {nidServiceFeeList.map((service, idx) => (
                      <tr key={idx} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-850/40">
                        <td className="py-3 px-4 font-bold text-zinc-900 dark:text-zinc-100">
                          {service.serviceNameBn}
                        </td>
                        <td className="py-3 px-4 text-zinc-600 dark:text-zinc-400">
                          {service.baseFee === 0 ? "ফ্রি" : `৳ ${service.baseFee}`}
                        </td>
                        <td className="py-3 px-4 text-zinc-500">
                          {service.vat15Percent === 0 ? "—" : `৳ ${service.vat15Percent}`}
                        </td>
                        <td className="py-3 px-4 font-black text-emerald-700 dark:text-emerald-400 text-sm">
                          {service.totalFee === 0 ? "সম্পূর্ণ ফ্রি" : `৳ ${service.totalFee}`}
                        </td>
                        <td className="py-3 px-4 text-zinc-600 dark:text-zinc-300">
                          {service.deliveryTimeBn}
                        </td>
                        <td className="py-3 px-4 text-zinc-500 max-w-xs">
                          {service.requiredDocsBn}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="rounded-2xl bg-zinc-50 p-4 dark:bg-zinc-850 text-xs text-zinc-600 dark:text-zinc-400 space-y-1">
                <span className="font-bold text-zinc-800 dark:text-zinc-200">পেমেন্ট মাধ্যম:</span> বিকাশ (bKash), রকেট (Rocket), অথবা সোনালী ব্যাংক চালান ব্যবহার করে সরাসরি ফি পরিশোধ করা যায়।
              </div>
            </div>
          </div>
        )}

        {/* 3. BRTA License Fees */}
        {activeTab === "brta" && (
          <div className="space-y-6">
            <div className="rounded-3xl border border-zinc-200/90 bg-white p-6 sm:p-8 dark:border-zinc-800 dark:bg-zinc-900 shadow-xs space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-100 dark:border-zinc-800 pb-4">
                <div>
                  <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100">
                    বিআরটিএ (BRTA) ড্রাইভিং লাইসেন্স সরকারি ফি
                  </h2>
                  <p className="text-xs text-zinc-500 mt-1">
                    বাংলাদেশ সড়ক পরিবহন কর্তৃপক্ষ অনুমোদিত নির্ধারিত পরীক্ষার ও স্মার্টকার্ড ফি
                  </p>
                </div>
                <a
                  href="https://bsp.brta.gov.bd"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 text-white px-4 py-2 text-xs font-bold hover:bg-blue-700 transition-colors shadow-xs"
                >
                  <span>বিআরটিএ সেবা পোর্টাল (BSP)</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {brtaFeeList.map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-zinc-200 bg-zinc-50/70 p-5 dark:border-zinc-800 dark:bg-zinc-850/60 space-y-3"
                  >
                    <div className="text-xs font-black text-blue-900 dark:text-blue-300">
                      {item.categoryBn}
                    </div>
                    <div className="text-xl font-black text-zinc-900 dark:text-zinc-100">
                      ৳ {item.feeAmount.toLocaleString()}
                    </div>
                    <div className="text-xs text-zinc-500 font-medium">
                      মেয়াদ: {item.validityBn}
                    </div>
                    <div className="text-[11px] text-zinc-600 dark:text-zinc-400 bg-white dark:bg-zinc-900 p-2 rounded-xl border border-zinc-100 dark:border-zinc-800">
                      {item.noteBn}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 4. Consumer Rights Tab */}
        {activeTab === "dncrp" && (
          <div className="space-y-6">
            <div className="rounded-3xl border border-zinc-200/90 bg-white p-6 sm:p-8 dark:border-zinc-800 dark:bg-zinc-900 shadow-xs space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-100 dark:border-zinc-800 pb-5">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full bg-rose-100 dark:bg-rose-950/60 px-3 py-1 text-xs font-bold text-rose-800 dark:text-rose-300">
                    <Scale className="h-3.5 w-3.5" />
                    <span>ভোক্তা অধিকার সংরক্ষণ আইন, ২০০৯</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-zinc-100 mt-2">
                    {consumerRightsGuide.agencyNameBn}
                  </h2>
                  <p className="text-xs text-zinc-500 mt-1">
                    অতিরিক্ত দাম, ওজনে কারচুপি বা ভেজাল পেলে অভিযোগ করুন ও আইনত জরিমানার ২৫% অর্থ বুঝে নিন
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <a
                    href="tel:16121"
                    className="inline-flex items-center gap-2 rounded-2xl bg-rose-600 text-white px-5 py-2.5 text-xs font-black hover:bg-rose-700 transition-colors shadow-sm"
                  >
                    <Phone className="h-4 w-4" />
                    <span>হটলাইন: ১৬১২১</span>
                  </a>
                </div>
              </div>

              {/* 25% reward highlight card */}
              <div className="rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 text-white p-6 shadow-md space-y-2">
                <div className="flex items-center gap-2 font-black text-sm uppercase tracking-wide">
                  <Award className="h-5 w-5" />
                  <span>আইন অনুযায়ী অভিযোগকারীর ২৫% আর্থিক পুরস্কার প্রাপ্তি</span>
                </div>
                <p className="text-xs leading-relaxed text-amber-50">
                  জাতীয় ভোক্তা অধিকার আইনে অভিযোগ প্রমাণিত হলে অভিযুক্ত দোকান বা প্রতিষ্ঠানকে যে অর্থদণ্ড (জরিমানা)
                  করা হয়, তার ২৫% টাকা সরাসরি অভিযোগকারী গ্রাহককে নগদ প্রদান করা হয়।
                </p>
              </div>

              {/* Key Rules Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {consumerRightsGuide.keyRights.map((rule, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-zinc-200 bg-zinc-50/70 p-5 dark:border-zinc-800 dark:bg-zinc-850/60 space-y-2"
                  >
                    <div className="text-xs font-black text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                      <span>{rule.titleBn}</span>
                    </div>
                    <div className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                      {rule.ruleBn}
                    </div>
                  </div>
                ))}
              </div>

              {/* How to submit complaint */}
              <div className="rounded-2xl bg-zinc-50 p-5 dark:bg-zinc-850 border border-zinc-200 dark:border-zinc-800 space-y-2 text-xs">
                <h4 className="font-black text-zinc-800 dark:text-zinc-200">
                  📩 কীভাবে সহজে লিখিত অভিযোগ পাঠাবেন?
                </h4>
                <p className="text-zinc-600 dark:text-zinc-400">
                  দোকানের নাম, ঠিকানা, ক্রয়ের পাকা রসিদ/ক্যাশ মেমোর ছবি এবং সমস্যার বিবরণ লিখে ইমেইল করুন:
                  <span className="font-bold text-zinc-900 dark:text-zinc-100 ml-1">
                    {consumerRightsGuide.email}
                  </span>
                  । অথবা গুগল প্লে স্টোর থেকে &ldquo;ভোক্তা অধিকার&rdquo; অ্যাপ ডাউনলোড করে সরাসরি সাবমিট করতে পারেন।
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
