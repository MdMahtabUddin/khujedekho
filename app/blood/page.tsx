// app/blood/page.tsx - Emergency Blood Bank & Donor Directory for Bangladesh
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import { EMERGENCY_BLOOD_BANKS, BloodBank } from "@/lib/extraCivicData";
import {
  ArrowLeft,
  HeartHandshake,
  PhoneCall,
  MapPin,
  Clock,
  ShieldCheck,
  Search,
  CheckCircle2,
  Droplet,
} from "lucide-react";

export default function BloodBankPage() {
  const { lang } = useLanguage();
  const [search, setSearch] = useState("");

  const filteredBanks = EMERGENCY_BLOOD_BANKS.filter((b) => {
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        b.nameBn.toLowerCase().includes(q) ||
        b.areaBn.toLowerCase().includes(q) ||
        b.addressBn.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-zinc-50 pb-20 dark:bg-zinc-950 font-sans">
      {/* Header */}
      <div className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-500 hover:text-emerald-700 dark:text-zinc-400 mb-2 transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{lang === "bn" ? "মূল পাতায় ফিরুন" : "Back to Home"}</span>
          </Link>
          <div className="flex items-center gap-2.5">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-rose-600 text-white shadow-xs">
              <Droplet className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-zinc-100">
                {lang === "bn" ? "জরুরি ব্লাড ব্যাংক ও রক্তদাতা ডিরেক্টরি" : "Emergency Blood Bank & Donor Directory"}
              </h1>
              <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
                রক্তের প্রয়োজনে তাৎক্ষণিক যোগাযোগ করুন — কোয়ান্টাম, রেড ক্রিসেন্ট, সন্ধানী, বাঁধন ও পুলিশ ব্লাড ব্যাংক।
              </p>
            </div>
          </div>

          <div className="mt-5 max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-zinc-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="ব্লাড ব্যাংক বা এলাকা লিখে খুঁজুন (উদা: শান্তিনগর, ঢাকা মেডিকেল)..."
                className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 py-2 pl-9 pr-4 text-xs font-bold text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white focus:outline-hidden"
              />
            </div>
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Blood Groups Fast Grid */}
        <div className="rounded-3xl border border-rose-200 bg-rose-50/50 p-6 dark:border-rose-950 dark:bg-rose-950/20">
          <span className="text-[10px] font-black uppercase tracking-wider text-rose-800 dark:text-rose-300">
            রক্তের গ্রুপ তালিকা
          </span>
          <div className="mt-2 grid grid-cols-4 sm:grid-cols-8 gap-2">
            {["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"].map((grp) => (
              <div
                key={grp}
                className="rounded-2xl border border-rose-300 bg-white p-3 text-center dark:border-rose-900 dark:bg-zinc-900 shadow-xs"
              >
                <span className="text-lg font-black text-rose-600 font-mono block">{grp}</span>
                <span className="text-[10px] text-zinc-500 font-bold">
                  {grp.includes("-") ? "বিরল গ্রুপ" : "উপলব্ধ"}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Directory Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredBanks.map((bank) => (
            <div
              key={bank.id}
              className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 flex flex-col justify-between space-y-4 hover:border-rose-300 transition-all"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-rose-700 dark:text-rose-400 bg-rose-50 dark:bg-rose-950 px-2.5 py-0.5 rounded-full border border-rose-200 dark:border-rose-900">
                    {bank.areaBn}
                  </span>
                  <span className="text-[11px] text-zinc-500 font-bold">{bank.hours}</span>
                </div>

                <h3 className="text-lg font-black text-zinc-900 dark:text-zinc-100">
                  {bank.nameBn}
                </h3>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 flex items-start gap-1.5">
                  <MapPin className="h-4 w-4 text-zinc-400 shrink-0 mt-0.5" />
                  <span>{bank.addressBn}</span>
                </p>

                <p className="text-xs text-zinc-600 dark:text-zinc-400 pt-1">
                  💡 {bank.notesBn}
                </p>
              </div>

              <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <span className="text-[10px] text-zinc-400 block font-bold">জরুরি মোবাইল/হটলাইন:</span>
                  <span className="text-sm font-black text-zinc-900 dark:text-white font-mono">
                    {bank.mobile}
                  </span>
                </div>

                <a
                  href={`tel:${bank.mobile}`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-rose-600 px-4 py-2 text-xs font-bold text-white shadow-md hover:bg-rose-700 transition-colors active:scale-95"
                >
                  <PhoneCall className="h-3.5 w-3.5" />
                  <span>সরাসরি কল দিন</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
