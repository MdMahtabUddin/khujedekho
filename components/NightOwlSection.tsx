// components/NightOwlSection.tsx
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLanguage } from "./LanguageContext";
import { Moon, Sparkles, Navigation, Phone, Clock, ArrowRight, ShieldCheck, Heart } from "lucide-react";

export function NightOwlSection() {
  const { lang } = useLanguage();
  const [filter, setFilter] = useState<"all" | "pharmacy" | "hospital" | "food">("all");

  const NIGHT_SPOTS = [
    {
      id: "night-1",
      nameBn: "লাজ ফার্মা (কলাবাগান শাখা)",
      nameEn: "Lazz Pharma Kalabagan (24/7)",
      slug: "lazz-pharma-kalabagan",
      categoryBn: "২৪ ঘণ্টা খোলা ফার্মেসি",
      categoryEn: "24/7 Pharmacy",
      areaBn: "কলাবাগান, ঢাকা",
      areaEn: "Kalabagan, Dhaka",
      badgeBn: "🌙 ২৪/৭ সার্বক্ষণিক খোলা",
      badgeEn: "24/7 Always Open",
      tag: "pharmacy",
      phone: "+880 1711-234567",
      highlightBn: "জরুরি সব প্রেসক্রিপশন মেডিসিন, স্যালাইন ও বেবি ফুড রাতেও পাওয়া যায়।",
      highlightEn: "Complete genuine medicines & pediatric care available at 3 AM.",
    },
    {
      id: "night-2",
      nameBn: "তামান্না ফার্মেসি (মিরপুর ১০)",
      nameEn: "Tamanna Pharmacy Mirpur 10",
      slug: "tamanna-pharmacy-mirpur-10",
      categoryBn: "২৪ ঘণ্টা খোলা ফার্মেসি",
      categoryEn: "24/7 Pharmacy",
      areaBn: "মিরপুর ১০ মোড়, ঢাকা",
      areaEn: "Mirpur 10, Dhaka",
      badgeBn: "🌙 ২৪/৭ সার্বক্ষণিক খোলা",
      badgeEn: "24/7 Always Open",
      tag: "pharmacy",
      phone: "+880 1711-445566",
      highlightBn: "মিরপুর গোলচত্বরের ঠিক মোড়েই অবস্থিত মডেল ফার্মেসি।",
      highlightEn: "Right on the Mirpur 10 circle, open all night long.",
    },
    {
      id: "night-3",
      nameBn: "ঢাকা মেডিকেল কলেজ হাসপাতাল (DMCH)",
      nameEn: "Dhaka Medical College Hospital",
      slug: "dhaka-medical-college-hospital-dmch",
      categoryBn: "জরুরি ট্রমা ও চিকিৎসা",
      categoryEn: "Emergency Trauma & Care",
      areaBn: "বকশীবাজার, ঢাকা",
      areaEn: "Bakshibazar, Dhaka",
      badgeBn: "🚨 ২৪/৭ ইমার্জেন্সি",
      badgeEn: "24/7 Emergency Care",
      tag: "hospital",
      phone: "02-55165088",
      highlightBn: "২৪ ঘণ্টা ইমার্জেন্সি ওটি, ব্লাড ব্যাংক ও জরুরি চিকিৎসা ব্যবস্থা।",
      highlightEn: "Round the clock emergency triage, blood bank & trauma center.",
    },
    {
      id: "night-4",
      nameBn: "স্কয়ার হাসপাতাল (জরুরি বিভাগ)",
      nameEn: "Square Hospital Emergency",
      slug: "square-hospital-dhaka",
      categoryBn: "টারশিয়ারি আইসিইউ ও ট্রমা",
      categoryEn: "ICU & Tertiary Care",
      areaBn: "পান্থপথ, ঢাকা",
      areaEn: "Panthapath, Dhaka",
      badgeBn: "🚨 ২৪/৭ আধুনিক আইসিইউ",
      badgeEn: "24/7 Critical Care",
      tag: "hospital",
      phone: "10616",
      highlightBn: "লাইফ সাপোর্ট অ্যাম্বুলেন্স ও ২৪ ঘণ্টা বিশেষজ্ঞ চিকিৎসক অন-কল।",
      highlightEn: "Advanced ICU, life-support ambulance & trauma specialists ready.",
    },
    {
      id: "night-5",
      nameBn: "হাজী বিরিয়ানি (নাজিরা বাজার)",
      nameEn: "Haji Biryani Nazira Bazar",
      slug: "haji-biryani-nazira-bazar",
      categoryBn: "লেট নাইট স্ট্রিট ফুড",
      categoryEn: "Late Night Food",
      areaBn: "নাজিরা বাজার, পুরান ঢাকা",
      areaEn: "Old Dhaka",
      badgeBn: "🍲 রাত ১:০০ টা পর্যন্ত",
      badgeEn: "Open till 1:00 AM",
      tag: "food",
      phone: "01711-000000",
      highlightBn: "গভীর রাতে সরিষার তেলের তাজা খাসির বিরিয়ানি ও স্পেশাল বোরহানি।",
      highlightEn: "Authentic midnight mutton biryani and borhani in Old Dhaka.",
    },
  ];

  const filteredSpots =
    filter === "all" ? NIGHT_SPOTS : NIGHT_SPOTS.filter((s) => s.tag === filter);

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-zinc-950 p-6 sm:p-8 text-white shadow-xl relative overflow-hidden border border-indigo-900/40">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 h-64 w-64 rounded-full bg-indigo-500/10 blur-3xl pointer-events-none" />

        <div className="relative z-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-indigo-800/60 pb-5">
            <div>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/20 border border-indigo-400/30 px-3 py-1 text-xs font-black text-indigo-200">
                  <Moon className="h-3.5 w-3.5 text-indigo-300" />
                  <span>{lang === "bn" ? "রাত জাগা ঢাকা (২৪/৭)" : "Night Owl & 24/7 Essentials"}</span>
                </span>
                <span className="text-[11px] text-indigo-300 font-semibold">
                  {lang === "bn" ? "গভীর রাতে যা যা খোলা" : "Open Late Night"}
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black tracking-tight text-white mt-1.5 font-sans">
                {lang === "bn"
                  ? "🌙 রাত ২টায় ওষুধ, জরুরি চিকিৎসা বা খাবারের খোঁজ?"
                  : "🌙 Need Medicine, Emergency Care, or Food at 2 AM?"}
              </h2>
            </div>

            {/* Filter Pills */}
            <div className="flex items-center gap-1.5 bg-indigo-950/80 p-1 rounded-2xl border border-indigo-800/80 self-start sm:self-auto">
              <button
                onClick={() => setFilter("all")}
                className={`rounded-xl px-3 py-1 text-xs font-bold transition-all ${
                  filter === "all"
                    ? "bg-indigo-600 text-white shadow-xs"
                    : "text-indigo-300 hover:text-white"
                }`}
              >
                {lang === "bn" ? "সবগুলো" : "All"}
              </button>
              <button
                onClick={() => setFilter("pharmacy")}
                className={`rounded-xl px-3 py-1 text-xs font-bold transition-all ${
                  filter === "pharmacy"
                    ? "bg-indigo-600 text-white shadow-xs"
                    : "text-indigo-300 hover:text-white"
                }`}
              >
                {lang === "bn" ? "💊 ফার্মেসি" : "Pharmacy"}
              </button>
              <button
                onClick={() => setFilter("hospital")}
                className={`rounded-xl px-3 py-1 text-xs font-bold transition-all ${
                  filter === "hospital"
                    ? "bg-indigo-600 text-white shadow-xs"
                    : "text-indigo-300 hover:text-white"
                }`}
              >
                {lang === "bn" ? "🏥 হাসপাতাল" : "Hospitals"}
              </button>
              <button
                onClick={() => setFilter("food")}
                className={`rounded-xl px-3 py-1 text-xs font-bold transition-all ${
                  filter === "food"
                    ? "bg-indigo-600 text-white shadow-xs"
                    : "text-indigo-300 hover:text-white"
                }`}
              >
                {lang === "bn" ? "🍲 খাবার" : "Food"}
              </button>
            </div>
          </div>

          {/* Cards Grid */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredSpots.map((spot) => (
              <div
                key={spot.id}
                className="rounded-2xl border border-indigo-800/60 bg-indigo-900/30 backdrop-blur-md p-5 flex flex-col justify-between hover:border-indigo-500/80 transition-all hover:bg-indigo-900/40 group"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-lg bg-indigo-500/20 px-2.5 py-1 text-[11px] font-bold text-indigo-200">
                      {lang === "bn" ? spot.categoryBn : spot.categoryEn}
                    </span>
                    <span className="rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2.5 py-0.5 text-[10px] font-black">
                      {lang === "bn" ? spot.badgeBn : spot.badgeEn}
                    </span>
                  </div>

                  <h3 className="font-bold text-base text-white group-hover:text-indigo-200 transition-colors">
                    {lang === "bn" ? spot.nameBn : spot.nameEn}
                  </h3>

                  <p className="text-xs text-indigo-300">
                    📍 {lang === "bn" ? spot.areaBn : spot.areaEn}
                  </p>

                  <p className="text-xs text-slate-300 pt-1 leading-relaxed">
                    {lang === "bn" ? spot.highlightBn : spot.highlightEn}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-indigo-800/60 flex items-center justify-between">
                  {spot.phone && (
                    <a
                      href={`tel:${spot.phone}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-indigo-300 hover:text-white transition-colors"
                    >
                      <Phone className="h-3.5 w-3.5 text-emerald-400" />
                      <span>{lang === "bn" ? "কল করুন" : "Call"}</span>
                    </a>
                  )}

                  <Link
                    href={`/business/${spot.slug}`}
                    className="inline-flex items-center gap-1 rounded-xl bg-indigo-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-indigo-500 active:scale-95 transition-all ml-auto"
                  >
                    <span>{lang === "bn" ? "বিস্তারিত ও রুট" : "Details & Route"}</span>
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
