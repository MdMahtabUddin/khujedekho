// components/HealthcarePricingSection.tsx - Symptom-to-Hospital Matcher & Medical Test Pricing Calculator
"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  Hospital,
  Calculator,
  Phone,
  MapPin,
  Sparkles,
  ShieldAlert,
} from "lucide-react";
import {
  MEDICAL_TESTS_DATA,
  SYMPTOM_HOSPITAL_DATA,
} from "@/lib/healthcarePricingData";

export function HealthcarePricingSection() {
  const [selectedSubTab, setSelectedSubTab] = useState<"symptoms" | "test_calculator">("symptoms");

  // Sub-feature A: Symptom search/filter
  const [symptomFilter, setSymptomFilter] = useState<string>("all");
  const filteredSymptoms = useMemo(() => {
    if (symptomFilter === "all") return SYMPTOM_HOSPITAL_DATA;
    return SYMPTOM_HOSPITAL_DATA.filter((s) => s.id === symptomFilter);
  }, [symptomFilter]);

  // Sub-feature B: Test Pricing Calculator Multi-Select
  const [selectedTestIds, setSelectedTestIds] = useState<string[]>([
    "cbc",
    "dengue",
    "lipid",
    "creatinine",
    "xray",
  ]);
  const [testCategoryFilter, setTestCategoryFilter] = useState<string>("all");

  const toggleTest = (id: string) => {
    setSelectedTestIds((prev) =>
      prev.includes(id) ? prev.filter((t) => t !== id) : [...prev, id]
    );
  };

  const selectAllTests = () => {
    setSelectedTestIds(MEDICAL_TESTS_DATA.map((t) => t.id));
  };

  const clearAllTests = () => {
    setSelectedTestIds([]);
  };

  // Cost calculations across 4 tiers
  const pricingSummary = useMemo(() => {
    let govtTotal = 0;
    let autonomousTotal = 0;
    let privateDiagTotal = 0;
    let corporateTotal = 0;

    MEDICAL_TESTS_DATA.forEach((test) => {
      if (selectedTestIds.includes(test.id)) {
        govtTotal += test.govt;
        autonomousTotal += test.autonomous;
        privateDiagTotal += test.privateDiag;
        corporateTotal += test.corporate;
      }
    });

    const maxSavings = corporateTotal - govtTotal;
    const diagSavings = corporateTotal - privateDiagTotal;

    return {
      govtTotal,
      autonomousTotal,
      privateDiagTotal,
      corporateTotal,
      maxSavings,
      diagSavings,
      count: selectedTestIds.length,
    };
  }, [selectedTestIds]);

  const displayedTests = useMemo(() => {
    if (testCategoryFilter === "all") return MEDICAL_TESTS_DATA;
    return MEDICAL_TESTS_DATA.filter((t) => t.category === testCategoryFilter);
  }, [testCategoryFilter]);

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-rose-200 dark:border-rose-900/50 bg-white dark:bg-zinc-900 p-5 sm:p-8 shadow-sm space-y-6">
        {/* Header & Sub-tab Switcher */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-100 dark:border-zinc-800 pb-5">
          <div>
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500 animate-pulse" />
              <span className="text-xs font-black uppercase tracking-wider text-rose-700 dark:text-rose-400">
                স্বাস্থ্যসেবা ও মেডিকেল খরচ নির্দেশিকা
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-white mt-1">
              🏥 জরুরি স্বাস্থ্যসেবা, লক্ষণ গাইড ও মেডিকেল টেস্ট ক্যালকুলেটর
            </h2>
            <p className="text-xs text-zinc-500 mt-0.5">
              সঠিক হাসপাতালে দ্রুত পৌঁছান এবং প্রেসক্রিপশনের টেস্টের খরচ তুলনা করে হাজার টাকা সাশ্রয় করুন।
            </p>
          </div>

          {/* Sub-tabs switcher */}
          <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-zinc-100 dark:bg-zinc-800 shrink-0">
            <button
              onClick={() => setSelectedSubTab("symptoms")}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                selectedSubTab === "symptoms"
                  ? "bg-rose-600 text-white shadow-xs"
                  : "text-zinc-600 dark:text-zinc-300 hover:text-zinc-900"
              }`}
            >
              <Hospital className="h-3.5 w-3.5" />
              <span>কোন লক্ষণে কোন হাসপাতাল?</span>
            </button>

            <button
              onClick={() => setSelectedSubTab("test_calculator")}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                selectedSubTab === "test_calculator"
                  ? "bg-rose-600 text-white shadow-xs"
                  : "text-zinc-600 dark:text-zinc-300 hover:text-zinc-900"
              }`}
            >
              <Calculator className="h-3.5 w-3.5" />
              <span>মেডিকেল টেস্ট খরচ ক্যালকুলেটর</span>
            </button>
          </div>
        </div>

        {/* SUB-FEATURE A: SYMPTOM-TO-HOSPITAL MATCHER */}
        {selectedSubTab === "symptoms" && (
          <div className="space-y-4 animate-in fade-in duration-200">
            {/* Quick symptom pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
              <button
                onClick={() => setSymptomFilter("all")}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                  symptomFilter === "all"
                    ? "bg-rose-600 text-white"
                    : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200"
                }`}
              >
                সকল লক্ষণ ({SYMPTOM_HOSPITAL_DATA.length})
              </button>
              {SYMPTOM_HOSPITAL_DATA.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setSymptomFilter(s.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer flex items-center gap-1 ${
                    symptomFilter === s.id
                      ? "bg-rose-600 text-white"
                      : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200"
                  }`}
                >
                  <span>{s.icon}</span>
                  <span>{s.symptomTagBn}</span>
                </button>
              ))}
            </div>

            {/* Medical Safety & Helpline Notice */}
            <div className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60 text-xs text-rose-950 dark:text-rose-200">
              <ShieldAlert className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" />
              <div className="space-y-0.5">
                <p className="font-bold">
                  🚨 জরুরি চিকিৎসায় সতর্কতা ও জাতীয় ৯৯৯ সহায়তা:
                </p>
                <p className="text-[11px] text-zinc-600 dark:text-zinc-300 leading-relaxed">
                  যেকোনো সংকটজনক পরিস্থিতিতে বিলম্ব না করে সরাসরি জাতীয় জরুরি হেল্পলাইন <strong>৯৯৯</strong> অথবা নিকটস্থ বিশেষায়িত হাসপাতালে যোগাযোগ করুন। কোনো ওষুধ সেবনের পূর্বে রোগীর অ্যালার্জি বা সংশ্লিষ্ট ঝুঁকি বিবেচনা করুন। হেল্পলাইন নম্বর ডায়াল করার পূর্বে যাচাই করে নিন।
                </p>
              </div>
            </div>

            {/* Symptom Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredSymptoms.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-850 p-4.5 flex flex-col justify-between space-y-3 hover:shadow-md transition-all"
                >
                  <div className="space-y-2.5">
                    {/* Header */}
                    <div className="flex items-start justify-between gap-2">
                      <span className="rounded-full bg-rose-50 dark:bg-rose-950/60 text-rose-800 dark:text-rose-300 px-2.5 py-0.5 text-[11px] font-black border border-rose-200 dark:border-rose-900/60 flex items-center gap-1">
                        <span>{item.icon}</span>
                        <span>{item.symptomTagBn}</span>
                      </span>
                      <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded-md">
                        ২৪/৭ জরুরি কেয়ার
                      </span>
                    </div>

                    {/* Symptom Description */}
                    <p className="text-xs font-bold text-zinc-800 dark:text-zinc-200 leading-snug">
                      লক্ষণ: {item.symptomBn}
                    </p>

                    {/* Recommended Hospital */}
                    <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-100 dark:border-zinc-800 space-y-1">
                      <p className="text-[10px] text-zinc-400 font-bold uppercase">সেরা বিশেষায়িত সরকারি হাসপাতাল:</p>
                      <h4 className="font-black text-xs text-rose-950 dark:text-rose-200">
                        {item.recommendedHospitalBn}
                      </h4>
                      <p className="text-[11px] text-zinc-500 flex items-center gap-1">
                        <MapPin className="h-3 w-3 text-rose-600 shrink-0" />
                        <span>{item.hospitalLocationBn}</span>
                      </p>
                      <p className="text-[10px] text-zinc-600 dark:text-zinc-300 font-medium pt-1">
                        সেবা: {item.emergencyDepartmentBn}
                      </p>
                    </div>

                    {/* Golden Hour Tip */}
                    <div className="p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 text-[11px] text-amber-900 dark:text-amber-200 leading-relaxed">
                      <strong>⚡ গোল্ডেন আওয়ার ও তাৎক্ষণিক করণীয়:</strong> {item.goldenHourTipBn}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="pt-2 flex items-center gap-2 border-t border-zinc-100 dark:border-zinc-800">
                    <a
                      href={`tel:${item.helplinePhone}`}
                      className="flex-1 flex items-center justify-center gap-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold py-2 px-3 text-xs transition-colors shadow-2xs"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      <span>কল করুন ({item.helplinePhone})</span>
                    </a>

                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                        item.googleMapsQuery
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-xl bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 transition-colors"
                      title="গুগল ম্যাপে লোকেশন দেখুন"
                    >
                      <MapPin className="h-4 w-4 text-rose-600" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SUB-FEATURE B: MEDICAL TEST PRICING CALCULATOR */}
        {selectedSubTab === "test_calculator" && (
          <div className="space-y-6 animate-in fade-in duration-200">
            {/* Live Pricing Summary Banner */}
            <div className="rounded-2xl bg-gradient-to-r from-rose-900 via-purple-900 to-zinc-950 text-white p-5 sm:p-6 shadow-md space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] font-black uppercase text-amber-300 bg-amber-400/20 px-2 py-0.5 rounded-full border border-amber-300/40">
                    প্রেসক্রিপশন খরচ ক্যালকুলেটর
                  </span>
                  <h3 className="text-lg sm:text-xl font-black mt-1">
                    নির্বাচিত {pricingSummary.count}টি টেস্টের হাসপাতালভিত্তিক খরচের তুলনা
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={selectAllTests}
                    className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold text-white border border-white/20 transition-all cursor-pointer"
                  >
                    সবগুলো বাছুন (১৫টি)
                  </button>
                  <button
                    onClick={clearAllTests}
                    className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold text-white border border-white/20 transition-all cursor-pointer"
                  >
                    রিসেট
                  </button>
                </div>
              </div>

              {/* 4 Hospital Tiers Cost Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                <div className="p-3 rounded-xl bg-white/10 border border-white/15">
                  <p className="text-[11px] text-emerald-300 font-bold">🏛️ সরকারি হাসপাতাল</p>
                  <p className="text-xl sm:text-2xl font-black text-white mt-1">
                    ৳ {pricingSummary.govtTotal.toLocaleString("bn-BD")}
                  </p>
                  <p className="text-[10px] text-emerald-200">সর্বনিম্ন খরচে পরীক্ষা</p>
                </div>

                <div className="p-3 rounded-xl bg-white/10 border border-white/15">
                  <p className="text-[11px] text-sky-300 font-bold">🏥 স্বায়ত্তশাসিত (PG/BIRDEM)</p>
                  <p className="text-xl sm:text-2xl font-black text-white mt-1">
                    ৳ {pricingSummary.autonomousTotal.toLocaleString("bn-BD")}
                  </p>
                  <p className="text-[10px] text-sky-200">নির্ভুল মান ও সাশ্রয়ী</p>
                </div>

                <div className="p-3 rounded-xl bg-white/10 border border-white/15">
                  <p className="text-[11px] text-amber-300 font-bold">🧪 মাঝারি ডায়াগনস্টিক</p>
                  <p className="text-xl sm:text-2xl font-black text-white mt-1">
                    ৳ {pricingSummary.privateDiagTotal.toLocaleString("bn-BD")}
                  </p>
                  <p className="text-[10px] text-amber-200">পপুলার / ইবনে সিনা ইত্যাদি</p>
                </div>

                <div className="p-3 rounded-xl bg-white/10 border border-white/15">
                  <p className="text-[11px] text-rose-300 font-bold">🏢 কর্পোরেট হাসপাতাল</p>
                  <p className="text-xl sm:text-2xl font-black text-white mt-1">
                    ৳ {pricingSummary.corporateTotal.toLocaleString("bn-BD")}
                  </p>
                  <p className="text-[10px] text-rose-200">স্কয়ার / এভারকেয়ার ইত্যাদি</p>
                </div>
              </div>

              {/* Dynamic Savings Highlight */}
              {pricingSummary.count > 0 && (
                <div className="rounded-xl bg-emerald-500/20 border border-emerald-400/40 p-3 text-xs text-emerald-200 flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-amber-300 shrink-0" />
                    <span>
                      কর্পোরেট হাসপাতালের তুলনায় সরকারি হাসপাতালে করালে আপনার <strong>৳ {pricingSummary.maxSavings.toLocaleString("bn-BD")} টাকা সাশ্রয়</strong> হবে!
                    </span>
                  </div>
                  <span className="font-bold text-amber-300">
                    সাশ্রয়ের হার: {Math.round((pricingSummary.maxSavings / (pricingSummary.corporateTotal || 1)) * 100)}%
                  </span>
                </div>
              )}
            </div>

            {/* Category Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
              {[
                { id: "all", label: "সকল টেস্ট (১৫)" },
                { id: "রক্ত পরীক্ষা", label: "🩸 রক্ত পরীক্ষা" },
                { id: "হরমোন ও কিডনি", label: "🧪 হরমোন ও কিডনি" },
                { id: "ইমেজিং ও এক্স-রে", label: "📷 ইমেজিং ও এক্স-রে" },
                { id: "হার্ট ও কার্ডিয়াক", label: "❤️ হার্ট ও কার্ডিয়াক" },
              ].map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setTestCategoryFilter(cat.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                    testCategoryFilter === cat.id
                      ? "bg-rose-600 text-white"
                      : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Tests Comparison Table / Cards */}
            <div className="overflow-x-auto rounded-2xl border border-zinc-200 dark:border-zinc-800">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-zinc-50 dark:bg-zinc-800/80 border-b border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300">
                    <th className="p-3 w-10 text-center">নির্বাচন</th>
                    <th className="p-3 font-black">মেডিকেল পরীক্ষার নাম</th>
                    <th className="p-3 font-bold text-emerald-700 dark:text-emerald-400">🏛️ সরকারি</th>
                    <th className="p-3 font-bold text-sky-700 dark:text-sky-400">🏥 PG/BIRDEM</th>
                    <th className="p-3 font-bold text-amber-700 dark:text-amber-400">🧪 মাঝারি ডায়াগনস্টিক</th>
                    <th className="p-3 font-bold text-rose-700 dark:text-rose-400">🏢 কর্পোরেট</th>
                    <th className="p-3 font-medium text-zinc-500">প্রস্তুতি ও নোট</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                  {displayedTests.map((test) => {
                    const isChecked = selectedTestIds.includes(test.id);
                    return (
                      <tr
                        key={test.id}
                        onClick={() => toggleTest(test.id)}
                        className={`hover:bg-rose-50/40 dark:hover:bg-rose-950/20 transition-colors cursor-pointer ${
                          isChecked ? "bg-rose-50/25 dark:bg-rose-950/10" : ""
                        }`}
                      >
                        <td className="p-3 text-center" onClick={(e) => e.stopPropagation()}>
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => toggleTest(test.id)}
                            className="h-4 w-4 rounded-md text-rose-600 focus:ring-rose-500 cursor-pointer"
                          />
                        </td>
                        <td className="p-3">
                          <p className="font-black text-zinc-900 dark:text-white">{test.nameBn}</p>
                          <span className="text-[10px] text-zinc-400">{test.category}</span>
                        </td>
                        <td className="p-3 font-black text-emerald-700 dark:text-emerald-400 font-mono">
                          ৳ {test.govt}
                        </td>
                        <td className="p-3 font-bold text-sky-700 dark:text-sky-400 font-mono">
                          ৳ {test.autonomous}
                        </td>
                        <td className="p-3 font-semibold text-amber-700 dark:text-amber-400 font-mono">
                          ৳ {test.privateDiag}
                        </td>
                        <td className="p-3 font-semibold text-rose-700 dark:text-rose-400 font-mono">
                          ৳ {test.corporate}
                        </td>
                        <td className="p-3 text-[11px] text-zinc-500 max-w-xs">
                          {test.note}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="p-3 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 text-xs text-zinc-600 dark:text-zinc-400 flex items-center justify-between">
              <span>* টেস্টের মূল্য তালিকা সরকারি স্বাস্থ্য অধিদপ্তর (DGHS) ও হাসপাতালসমূহের অফিশিয়াল রেটচার্ট অনুযায়ী সংকলিত।</span>
              <Link href="/hospitals" className="font-bold text-rose-600 hover:underline shrink-0">
                হাসপাতাল ডিরেক্টরি ➔
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
