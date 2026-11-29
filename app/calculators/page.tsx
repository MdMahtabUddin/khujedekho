"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  Calculator,
  Calendar,
  Map,
  Zap,
  Landmark,
  ArrowLeft,
  Sparkles,
} from "lucide-react";
import { toBnDigit } from "@/lib/bangladeshDateHelper";

type CalcTab = "age" | "land" | "electricity" | "emi";

export default function CalculatorsPage() {
  const [activeTab, setActiveTab] = useState<CalcTab>("age");

  // 1. Age Calculator State
  const [birthDate, setBirthDate] = useState("2000-01-15");
  const [targetDate, setTargetDate] = useState(() => new Date().toISOString().split("T")[0]);

  const ageResult = useMemo(() => {
    const b = new Date(birthDate);
    const t = new Date(targetDate);
    if (Number.isNaN(b.getTime()) || Number.isNaN(t.getTime()) || t < b) {
      return null;
    }
    let years = t.getFullYear() - b.getFullYear();
    let months = t.getMonth() - b.getMonth();
    let days = t.getDate() - b.getDate();

    if (days < 0) {
      const prevMonth = new Date(t.getFullYear(), t.getMonth(), 0);
      days += prevMonth.getDate();
      months -= 1;
    }
    if (months < 0) {
      months += 12;
      years -= 1;
    }
    return { years, months, days };
  }, [birthDate, targetDate]);

  // 2. Land Converter State (Base: sqFt)
  const [landValue, setLandValue] = useState("5");
  const [landUnit, setLandUnit] = useState<"decimal" | "katha" | "bigha" | "sqft" | "acre">("decimal");

  const landConversions = useMemo(() => {
    const val = parseFloat(landValue) || 0;
    const sqFtPerUnit: Record<typeof landUnit, number> = {
      sqft: 1,
      decimal: 435.6,
      katha: 720,
      bigha: 14400, // 20 katha
      acre: 43560, // 100 decimal
    };
    const totalSqFt = val * sqFtPerUnit[landUnit];
    return {
      sqft: totalSqFt.toFixed(2),
      decimal: (totalSqFt / 435.6).toFixed(4),
      katha: (totalSqFt / 720).toFixed(4),
      bigha: (totalSqFt / 14400).toFixed(4),
      acre: (totalSqFt / 43560).toFixed(4),
    };
  }, [landValue, landUnit]);

  // 3. Electricity Bill State (BD Residential Slab Estimate)
  const [units, setUnits] = useState("180");
  const electricityEstimate = useMemo(() => {
    const u = Math.max(0, parseFloat(units) || 0);
    let energyCost = 0;
    let rem = u;
    const slabs: Array<[number, number]> = [
      [75, 5.26],
      [125, 7.20], // 76-200
      [100, 7.59], // 201-300
      [100, 8.02], // 301-400
      [200, 12.67], // 401-600
      [Infinity, 14.61], // 600+
    ];
    for (const [limit, rate] of slabs) {
      if (rem <= 0) break;
      const take = Math.min(rem, limit);
      energyCost += take * rate;
      rem -= take;
    }
    const demandCharge = 42;
    const meterRent = 10;
    const subtotal = energyCost + demandCharge + meterRent;
    const vat = subtotal * 0.05;
    const total = subtotal + vat;
    return {
      energyCost: Math.round(energyCost),
      demandCharge,
      vat: Math.round(vat),
      total: Math.round(total),
    };
  }, [units]);

  // 4. Loan / EMI Calculator State
  const [loanAmount, setLoanAmount] = useState("500000");
  const [interestRate, setInterestRate] = useState("9");
  const [tenureMonths, setTenureMonths] = useState("36");

  const emiResult = useMemo(() => {
    const P = Math.max(0, parseFloat(loanAmount) || 0);
    const annual = Math.max(0, parseFloat(interestRate) || 0);
    const n = Math.max(1, parseInt(tenureMonths, 10) || 1);
    const r = annual / 12 / 100;
    if (r === 0) {
      const emi = P / n;
      return { emi: Math.round(emi), totalInterest: 0, totalPayable: Math.round(P) };
    }
    const factor = Math.pow(1 + r, n);
    const emi = (P * r * factor) / (factor - 1);
    const totalPayable = emi * n;
    const totalInterest = totalPayable - P;
    return {
      emi: Math.round(emi),
      totalInterest: Math.round(totalInterest),
      totalPayable: Math.round(totalPayable),
    };
  }, [loanAmount, interestRate, tenureMonths]);

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-400 hover:text-emerald-400 transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          হোমপেজে ফিরে যান
        </Link>

        <section className="rounded-3xl border border-emerald-500/20 bg-gradient-to-br from-emerald-950/50 via-zinc-900 to-zinc-950 p-6 sm:p-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-bold mb-3">
            <Sparkles className="h-3.5 w-3.5" />
            ১০০% ফ্রি ও নির্ভুল বাংলাদেশ স্ট্যান্ডার্ড
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white flex items-center gap-2.5">
            <Calculator className="h-7 w-7 text-emerald-400 shrink-0" />
            বাংলাদেশ স্মার্ট নাগরিক ক্যালকুলেটর
          </h1>
          <p className="text-xs sm:text-sm text-zinc-300 mt-1.5">
            সরকারি চাকরির বয়স, জমি পরিমাপ (শতাংশ/কাঠা/বিঘা), বিদ্যুৎ বিল ও ব্যাংক লোন (EMI) নিমেষেই হিসাব করুন।
          </p>

          {/* 4 Tabs */}
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-2">
            {[
              { id: "age" as const, label: "বয়স হিসাব", icon: Calendar },
              { id: "land" as const, label: "জমি পরিমাপ", icon: Map },
              { id: "electricity" as const, label: "বিদ্যুৎ বিল", icon: Zap },
              { id: "emi" as const, label: "লোন / কিস্তি (EMI)", icon: Landmark },
            ].map((t) => {
              const Icon = t.icon;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTab(t.id)}
                  className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-black border transition-all cursor-pointer ${
                    activeTab === t.id
                      ? "bg-emerald-500 text-zinc-950 border-emerald-500 shadow-md"
                      : "bg-zinc-900 text-zinc-300 border-zinc-800 hover:border-emerald-500/40"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{t.label}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Tab 1: Age Calculator */}
        {activeTab === "age" && (
          <section className="rounded-2xl border border-zinc-800 bg-zinc-900/90 p-6 space-y-5">
            <h2 className="text-lg font-black text-white">সরকারি চাকরির বয়স ক্যালকুলেটর</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-zinc-400 mb-1.5">জন্ম তারিখ (Date of Birth)</label>
                <input
                  type="date"
                  value={birthDate}
                  onChange={(e) => setBirthDate(e.target.value)}
                  className="w-full rounded-xl bg-zinc-950 border border-zinc-700 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-zinc-400 mb-1.5">হিসাবের তারিখ (যেমন বিজ্ঞপ্তির তারিখ)</label>
                <input
                  type="date"
                  value={targetDate}
                  onChange={(e) => setTargetDate(e.target.value)}
                  className="w-full rounded-xl bg-zinc-950 border border-zinc-700 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            {ageResult ? (
              <div className="grid grid-cols-3 gap-3 pt-2">
                <div className="rounded-2xl bg-zinc-950 border border-emerald-500/30 p-4 text-center">
                  <p className="text-2xl sm:text-3xl font-black text-emerald-400">{toBnDigit(ageResult.years)}</p>
                  <p className="text-xs font-bold text-zinc-400 mt-1">বছর</p>
                </div>
                <div className="rounded-2xl bg-zinc-950 border border-zinc-800 p-4 text-center">
                  <p className="text-2xl sm:text-3xl font-black text-white">{toBnDigit(ageResult.months)}</p>
                  <p className="text-xs font-bold text-zinc-400 mt-1">মাস</p>
                </div>
                <div className="rounded-2xl bg-zinc-950 border border-zinc-800 p-4 text-center">
                  <p className="text-2xl sm:text-3xl font-black text-white">{toBnDigit(ageResult.days)}</p>
                  <p className="text-xs font-bold text-zinc-400 mt-1">দিন</p>
                </div>
              </div>
            ) : (
              <p className="text-xs text-rose-400">জন্ম তারিখ হিসাবের তারিখের চেয়ে ছোট হতে হবে।</p>
            )}
          </section>
        )}

        {/* Tab 2: Land Converter */}
        {activeTab === "land" && (
          <section className="rounded-2xl border border-zinc-800 bg-zinc-900/90 p-6 space-y-5">
            <h2 className="text-lg font-black text-white">জমি মাপার ক্যালকুলেটর (বাংলাদেশ স্ট্যান্ডার্ড)</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-zinc-400 mb-1.5">জমির পরিমাণ লিখুন</label>
                <input
                  type="number"
                  min="0"
                  step="any"
                  value={landValue}
                  onChange={(e) => setLandValue(e.target.value)}
                  className="w-full rounded-xl bg-zinc-950 border border-zinc-700 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-zinc-400 mb-1.5">একক (Unit)</label>
                <select
                  value={landUnit}
                  onChange={(e) => setLandUnit(e.target.value as typeof landUnit)}
                  className="w-full rounded-xl bg-zinc-950 border border-zinc-700 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
                >
                  <option value="decimal">শতাংশ / ডিসিমেল (Decimal)</option>
                  <option value="katha">কাঠা (Katha)</option>
                  <option value="bigha">বিঘা (Bigha)</option>
                  <option value="sqft">বর্গফুট (Sq. Ft)</option>
                  <option value="acre">একর (Acre)</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {[
                { label: "শতাংশ", value: landConversions.decimal },
                { label: "কাঠা", value: landConversions.katha },
                { label: "বিঘা", value: landConversions.bigha },
                { label: "একর", value: landConversions.acre },
                { label: "বর্গফুট", value: landConversions.sqft },
              ].map((item) => (
                <div key={item.label} className="rounded-xl bg-zinc-950 border border-zinc-800 p-3.5 text-center">
                  <p className="text-[11px] text-zinc-400 font-bold">{item.label}</p>
                  <p className="text-base font-black text-emerald-400 mt-1 font-mono">{item.value}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Tab 3: Electricity Bill */}
        {activeTab === "electricity" && (
          <section className="rounded-2xl border border-zinc-800 bg-zinc-900/90 p-6 space-y-5">
            <h2 className="text-lg font-black text-white">আবাসিক বিদ্যুৎ বিল ক্যালকুলেটর (আনুমানিক)</h2>
            <div>
              <label className="block text-xs font-bold text-zinc-400 mb-1.5">মাসিক ব্যবহৃত ইউনিট (kWh)</label>
              <input
                type="number"
                min="0"
                value={units}
                onChange={(e) => setUnits(e.target.value)}
                className="w-full rounded-xl bg-zinc-950 border border-zinc-700 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="rounded-xl bg-zinc-950 border border-zinc-800 p-4">
                <p className="text-[11px] text-zinc-400 font-bold">ইউনিট চার্জ</p>
                <p className="text-lg font-black text-white mt-1">৳ {toBnDigit(electricityEstimate.energyCost)}</p>
              </div>
              <div className="rounded-xl bg-zinc-950 border border-zinc-800 p-4">
                <p className="text-[11px] text-zinc-400 font-bold">ডিমান্ড ও মিটার</p>
                <p className="text-lg font-black text-white mt-1">৳ {toBnDigit(electricityEstimate.demandCharge + 10)}</p>
              </div>
              <div className="rounded-xl bg-zinc-950 border border-zinc-800 p-4">
                <p className="text-[11px] text-zinc-400 font-bold">ভ্যাট (৫%)</p>
                <p className="text-lg font-black text-white mt-1">৳ {toBnDigit(electricityEstimate.vat)}</p>
              </div>
              <div className="rounded-xl bg-emerald-950/40 border border-emerald-500/40 p-4">
                <p className="text-[11px] text-emerald-300 font-bold">সর্বমোট বিল</p>
                <p className="text-xl font-black text-emerald-400 mt-1">৳ {toBnDigit(electricityEstimate.total)}</p>
              </div>
            </div>
          </section>
        )}

        {/* Tab 4: EMI Calculator */}
        {activeTab === "emi" && (
          <section className="rounded-2xl border border-zinc-800 bg-zinc-900/90 p-6 space-y-5">
            <h2 className="text-lg font-black text-white">ব্যাংক লোন ও মাসিক কিস্তি (EMI) ক্যালকুলেটর</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-zinc-400 mb-1.5">ঋণের পরিমাণ (টাকা)</label>
                <input
                  type="number"
                  min="0"
                  value={loanAmount}
                  onChange={(e) => setLoanAmount(e.target.value)}
                  className="w-full rounded-xl bg-zinc-950 border border-zinc-700 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-zinc-400 mb-1.5">বার্ষিক মুনাফা/সুদ (%)</label>
                <input
                  type="number"
                  min="0"
                  step="0.1"
                  value={interestRate}
                  onChange={(e) => setInterestRate(e.target.value)}
                  className="w-full rounded-xl bg-zinc-950 border border-zinc-700 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-zinc-400 mb-1.5">মেয়াদ (মাস)</label>
                <input
                  type="number"
                  min="1"
                  value={tenureMonths}
                  onChange={(e) => setTenureMonths(e.target.value)}
                  className="w-full rounded-xl bg-zinc-950 border border-zinc-700 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="rounded-xl bg-emerald-950/40 border border-emerald-500/40 p-4">
                <p className="text-[11px] text-emerald-300 font-bold">মাসিক কিস্তি (EMI)</p>
                <p className="text-xl font-black text-emerald-400 mt-1">৳ {toBnDigit(emiResult.emi.toLocaleString("en-US"))}</p>
              </div>
              <div className="rounded-xl bg-zinc-950 border border-zinc-800 p-4">
                <p className="text-[11px] text-zinc-400 font-bold">মোট সুদ/মুনাফা</p>
                <p className="text-lg font-black text-white mt-1">৳ {toBnDigit(emiResult.totalInterest.toLocaleString("en-US"))}</p>
              </div>
              <div className="rounded-xl bg-zinc-950 border border-zinc-800 p-4">
                <p className="text-[11px] text-zinc-400 font-bold">সর্বমোট পরিশোধ</p>
                <p className="text-lg font-black text-white mt-1">৳ {toBnDigit(emiResult.totalPayable.toLocaleString("en-US"))}</p>
              </div>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
