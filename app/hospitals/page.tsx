// app/hospitals/page.tsx - Comprehensive Public Hospitals & Emergency OPD Directory
// Covering all districts of Dhaka, Chattogram and Sylhet Divisions
"use client";

import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import DghsSystemsPanel from "@/components/DghsSystemsPanel";
import {
  nationalSpecializedHospitals,
  DHAKA_DISTRICTS,
  CHATTOGRAM_DISTRICTS,
  SYLHET_DISTRICTS,
  PublicHospital,
} from "@/lib/nationalHospitalsData";
import {
  Hospital,
  Heart,
  Clock,
  Phone,
  ArrowLeft,
  Search,
  MapPin,
  ShieldAlert,
  Activity,
  CheckCircle,
  ExternalLink,
  Droplet,
  Flame,
  Siren,
  Building,
  Navigation,
  Compass,
  PhoneCall,
  ChevronRight,
  ShieldCheck,
} from "lucide-react";

export default function SpecializedHospitalsPage() {
  const { lang } = useLanguage();
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedDivision, setSelectedDivision] = useState<"all" | "dhaka" | "chattogram" | "sylhet">("all");
  const [selectedDistrict, setSelectedDistrict] = useState<string>("all");
  const [selectedSpecialty, setSelectedSpecialty] = useState<string>("all");
  const [telemetry, setTelemetry] = useState<any>(null);

  // Live health telemetry & OPD counter sync
  useEffect(() => {
    async function loadTelemetry() {
      try {
        const res = await fetch("/api/health-telemetry");
        if (res.ok) {
          const data = await res.json();
          setTelemetry(data);
        }
      } catch (e) {
        console.warn("Telemetry fetch error:", e);
      }
    }
    loadTelemetry();
    const interval = setInterval(loadTelemetry, 60 * 60 * 1000); // 30 sec live update
    return () => clearInterval(interval);
  }, []);

  // Get dynamic district list based on selected division
  const availableDistricts = useMemo(() => {
    if (selectedDivision === "dhaka") return [...DHAKA_DISTRICTS];
    if (selectedDivision === "chattogram") return [...CHATTOGRAM_DISTRICTS];
    if (selectedDivision === "sylhet") return [...SYLHET_DISTRICTS];
    return [...DHAKA_DISTRICTS, ...CHATTOGRAM_DISTRICTS, ...SYLHET_DISTRICTS];
  }, [selectedDivision]);

  // Handle Division change
  const handleDivisionChange = (div: "all" | "dhaka" | "chattogram" | "sylhet") => {
    setSelectedDivision(div);
    setSelectedDistrict("all");
  };

  const filteredHospitals = useMemo(() => {
    return nationalSpecializedHospitals.filter((hospital) => {
      // 1. Division filter
      if (selectedDivision !== "all" && hospital.divisionId !== selectedDivision) {
        return false;
      }

      // 2. District filter
      if (selectedDistrict !== "all" && hospital.districtBn !== selectedDistrict) {
        return false;
      }

      // 3. Specialty filter
      if (selectedSpecialty === "cardiac" && !hospital.specialtyBn.includes("হৃদরোগ") && !hospital.specialtyBn.includes("কার্ডিয়াক") && hospital.id !== "nicvd" && hospital.id !== "heart-foundation") {
        return false;
      }
      if (selectedSpecialty === "burn" && !hospital.specialtyBn.includes("বার্ন") && hospital.id !== "shnibps") {
        return false;
      }
      if (selectedSpecialty === "ortho" && !hospital.specialtyBn.includes("অর্থোপেডিক") && !hospital.specialtyBn.includes("পঙ্গু") && hospital.id !== "nitor") {
        return false;
      }
      if (selectedSpecialty === "kidney" && !hospital.specialtyBn.includes("কিডনি") && hospital.id !== "nikdu") {
        return false;
      }
      if (selectedSpecialty === "eye" && !hospital.specialtyBn.includes("চক্ষু") && hospital.id !== "nio") {
        return false;
      }
      if (selectedSpecialty === "neuro" && !hospital.specialtyBn.includes("নিউরো") && !hospital.specialtyBn.includes("স্ট্রোক") && hospital.id !== "nins") {
        return false;
      }
      if (selectedSpecialty === "child" && !hospital.specialtyBn.includes("শিশু") && hospital.id !== "shishu-hospital") {
        return false;
      }
      if (selectedSpecialty === "cancer" && !hospital.specialtyBn.includes("ক্যান্সার") && hospital.id !== "nicrh") {
        return false;
      }
      if (selectedSpecialty === "chest" && !hospital.specialtyBn.includes("ফুসফুস") && !hospital.specialtyBn.includes("বক্ষব্যাধি") && hospital.id !== "nidch") {
        return false;
      }

      // 4. Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matches =
          hospital.nameBn.toLowerCase().includes(q) ||
          hospital.name.toLowerCase().includes(q) ||
          hospital.shortCode.toLowerCase().includes(q) ||
          hospital.specialtyBn.toLowerCase().includes(q) ||
          hospital.districtBn.toLowerCase().includes(q) ||
          hospital.districtEn.toLowerCase().includes(q) ||
          hospital.locationBn.toLowerCase().includes(q) ||
          hospital.divisionBn.toLowerCase().includes(q);
        if (!matches) return false;
      }

      return true;
    });
  }, [selectedDivision, selectedDistrict, selectedSpecialty, searchQuery]);

  // Active district emergency data (if single district is filtered)
  const activeDistrictHospital = useMemo(() => {
    if (selectedDistrict !== "all") {
      return nationalSpecializedHospitals.find((h) => h.districtBn === selectedDistrict);
    }
    return null;
  }, [selectedDistrict]);

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 py-8 px-4 sm:px-6 lg:px-8 space-y-8 font-sans">
      {/* Top Breadcrumb */}
      <div className="mx-auto max-w-7xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{lang === "bn" ? "মূল পাতায় ফিরুন" : "Back to Home"}</span>
        </Link>
        <div className="inline-flex items-center gap-2 rounded-full bg-rose-100 dark:bg-rose-950/80 px-3.5 py-1 text-xs font-bold text-rose-800 dark:text-rose-300">
          <Activity className="h-3.5 w-3.5 text-rose-600 animate-pulse" />
          <span>ঢাকা, চট্টগ্রাম ও সিলেট বিভাগের সকল জেলা সরকারি স্বাস্থ্যসেবা ও ওপিডি হাব</span>
        </div>
      </div>

      {/* Hero Header */}
      <div className="mx-auto max-w-7xl rounded-3xl bg-gradient-to-r from-rose-950 via-zinc-900 to-teal-950 text-white p-6 sm:p-10 shadow-xl relative overflow-hidden border border-rose-500/20 hover:border-rose-500/40 transition-all duration-500">
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-rose-400 via-teal-300 to-transparent animate-beam-shimmer pointer-events-none" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-rose-500/15 rounded-full blur-3xl pointer-events-none animate-aurora-glow" />
        <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl pointer-events-none animate-pulse-subtle" />
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-rose-200 backdrop-blur-md">
            <Hospital className="h-4 w-4 text-rose-300" />
            <span>৬৪ জেলা কভারেজ • বাংলাদেশের সব ৮ বিভাগ</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
            জেলা সদর হাসপাতাল, মেডিকেল কলেজ ও ওপিডি গাইড
          </h1>

          <p className="text-xs sm:text-sm text-rose-100/90 leading-relaxed">
            ঢাকা (১৩ জেলা), চট্টগ্রাম (১১ জেলা) ও সিলেট (৪ জেলা) বিভাগের প্রতিটি সরকারি মেডিকেল কলেজ ও জেলা সদর হাসপাতালের 
            বহির্বিভাগ (OPD) টিকিট কাউন্টার সময়সূচি, জরুরি বিভাগ ও ট্রমা হটলাইন, সিভিল সার্জন, ফায়ার সার্ভিস ও পুলিশ কন্ট্রোল রুম।
          </p>

          <div className="pt-2 flex flex-wrap gap-2 text-xs font-bold text-rose-200">
            <span className="bg-white/10 px-3 py-1 rounded-full">✓ মাত্র ১০-৩০ টাকায় বিশেষজ্ঞ ডাক্তার ও ওপিডি টিকিট</span>
            <span className="bg-white/10 px-3 py-1 rounded-full">✓ ২৪ ঘণ্টা জরুরি বিভাগ, ট্রমা ও ওটি সেবা</span>
            <span className="bg-white/10 px-3 py-1 rounded-full">✓ সরকারি আইসিইউ, সেন্ট্রাল অক্সিজেন ও ব্লাড ব্যাংক</span>
          </div>
        </div>
      </div>

      {/* Real-Time Live OPD Counter & Emergency Telemetry Bar */}
      <div className="mx-auto max-w-7xl rounded-2xl border border-rose-200 dark:border-rose-900/60 bg-white dark:bg-zinc-900 p-4 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="relative flex h-3 w-3 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-600" />
          </span>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-black text-zinc-900 dark:text-zinc-100">
                {telemetry?.opd?.statusTextBn || "ওপিডি কাউন্টার সময়: সকাল ৮:০০ - দুপুর ২:৩০ (১০ টাকায় টিকিট) • জরুরি বিভাগ ২৪ ঘণ্টা খোলা"}
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 font-bold">
                {telemetry?.currentTimeBstBn || "লাইভ সময়"}
              </span>
            </div>
            <p className="text-[11px] text-zinc-500 mt-0.5">
              {telemetry?.opd?.nextChangeBn || "সকাল ৮:০০ থেকে দুপুর ২:৩০ পর্যন্ত বহির্বিভাগে সরকারি টিকিট পাওয়া যায়।"}
            </p>
          </div>
        </div>

        {/* 1-Tap Emergency Hotlines */}
        <div className="flex items-center gap-2 flex-wrap shrink-0">
          <a
            href="tel:16263"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs shadow-xs active:scale-95 transition-all"
            title="স্বাস্থ্য বাতায়ন ১৬২৬৩ - ফ্রি ডাক্তার পরামর্শ"
          >
            <PhoneCall className="h-3.5 w-3.5" />
            <span>স্বাস্থ্য বাতায়ন ১৬২৬৩</span>
          </a>
          <a
            href="tel:999"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-black text-xs shadow-xs active:scale-95 transition-all"
            title="জাতীয় জরুরি সেবা ৯৯৯"
          >
            <Siren className="h-3.5 w-3.5" />
            <span>জরুরি ৯৯৯</span>
          </a>
          <Link
            href="/ambulance"
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 font-bold text-xs transition-colors"
          >
            <span>🚑 অ্যাম্বুলেন্স</span>
          </Link>
          <Link
            href="/blood"
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 font-bold text-xs transition-colors"
          >
            <span>🩸 ব্লাড ব্যাংক</span>
          </Link>
        </div>
      </div>

      {/* DGHS (স্বাস্থ্য অধিদপ্তর) Live Systems: Bed, OPD, Emergency, Dengue & Facilities */}
      <div className="mx-auto max-w-7xl">
        <DghsSystemsPanel externalTelemetry={telemetry} />
      </div>

      {/* ========================================================================= */}
      {/* DIVISION & DISTRICT SELECTOR                                             */}
      {/* ========================================================================= */}
      <div className="mx-auto max-w-7xl space-y-4">
        {/* Division Selector Tabs */}
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-2 sm:p-3 shadow-xs">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            <span className="text-xs font-black text-zinc-500 uppercase tracking-wider px-2 shrink-0">
              বিভাগ বাছাই:
            </span>
            <button
              onClick={() => handleDivisionChange("all")}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all shrink-0 ${
                selectedDivision === "all"
                  ? "bg-rose-600 text-white shadow-sm"
                  : "bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700"
              }`}
            >
              সব বিভাগ (৬৪ জেলা)
            </button>
            <button
              onClick={() => handleDivisionChange("dhaka")}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all shrink-0 flex items-center gap-1.5 ${
                selectedDivision === "dhaka"
                  ? "bg-rose-600 text-white shadow-sm"
                  : "bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700"
              }`}
            >
              <span>🏛️ ঢাকা বিভাগ</span>
              <span className="text-[10px] bg-black/20 px-1.5 py-0.5 rounded-md">১৩ জেলা</span>
            </button>
            <button
              onClick={() => handleDivisionChange("chattogram")}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all shrink-0 flex items-center gap-1.5 ${
                selectedDivision === "chattogram"
                  ? "bg-rose-600 text-white shadow-sm"
                  : "bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700"
              }`}
            >
              <span>🌊 চট্টগ্রাম বিভাগ</span>
              <span className="text-[10px] bg-black/20 px-1.5 py-0.5 rounded-md">১১ জেলা</span>
            </button>
            <button
              onClick={() => handleDivisionChange("sylhet")}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all shrink-0 flex items-center gap-1.5 ${
                selectedDivision === "sylhet"
                  ? "bg-rose-600 text-white shadow-sm"
                  : "bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700"
              }`}
            >
              <span>🍃 সিলেট বিভাগ</span>
              <span className="text-[10px] bg-black/20 px-1.5 py-0.5 rounded-md">৪ জেলা</span>
            </button>
          </div>
        </div>

        {/* District Filter Pills */}
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-3 shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-black text-zinc-500 uppercase tracking-wider flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-rose-600" />
              <span>জেলা ফিল্টার করুন ({availableDistricts.length}টি জেলা):</span>
            </span>
            {selectedDistrict !== "all" && (
              <button
                onClick={() => setSelectedDistrict("all")}
                className="text-[11px] font-bold text-rose-600 dark:text-rose-400 hover:underline"
              >
                ফিল্টার মুছুন (সব জেলা দেখুন)
              </button>
            )}
          </div>
          <div className="flex flex-wrap gap-1.5">
            <button
              onClick={() => setSelectedDistrict("all")}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                selectedDistrict === "all"
                  ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 shadow-xs"
                  : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700"
              }`}
            >
              সব জেলা
            </button>
            {availableDistricts.map((dist) => (
              <button
                key={dist}
                onClick={() => setSelectedDistrict(dist)}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                  selectedDistrict === dist
                    ? "bg-rose-600 text-white shadow-xs scale-105"
                    : "bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-rose-50 dark:hover:bg-rose-950/40 hover:text-rose-600"
                }`}
              >
                {dist}
              </button>
            ))}
          </div>
        </div>

        {/* Search & Specialty Filter */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative w-full sm:w-96">
            <Search className="absolute left-3.5 top-2.5 h-4 w-4 text-zinc-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="জেলা বা হাসপাতালের নাম দিয়ে খুঁজুন (যেমন: কুমিল্লা, চমেক, তাজউদ্দীন)..."
              className="w-full rounded-2xl border border-zinc-200 bg-white py-2 pl-10 pr-4 text-xs font-medium focus:border-rose-500 focus:outline-hidden dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 shadow-xs"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1 w-full sm:w-auto scrollbar-none">
            <button
              onClick={() => setSelectedSpecialty("all")}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                selectedSpecialty === "all"
                  ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 shadow-xs"
                  : "bg-white border border-zinc-200 text-zinc-700 hover:bg-zinc-50 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-300"
              }`}
            >
              সব ধরন
            </button>
            <button
              onClick={() => setSelectedSpecialty("cardiac")}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                selectedSpecialty === "cardiac"
                  ? "bg-rose-700 text-white shadow-xs"
                  : "bg-white border border-zinc-200 text-zinc-700 hover:bg-zinc-50 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-300"
              }`}
            >
              ❤️ হৃদরোগ ও কার্ডিয়াক
            </button>
            <button
              onClick={() => setSelectedSpecialty("burn")}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                selectedSpecialty === "burn"
                  ? "bg-rose-700 text-white shadow-xs"
                  : "bg-white border border-zinc-200 text-zinc-700 hover:bg-zinc-50 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-300"
              }`}
            >
              🔥 বার্ন ও প্লাস্টিক
            </button>
            <button
              onClick={() => setSelectedSpecialty("ortho")}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                selectedSpecialty === "ortho"
                  ? "bg-rose-700 text-white shadow-xs"
                  : "bg-white border border-zinc-200 text-zinc-700 hover:bg-zinc-50 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-300"
              }`}
            >
              🦴 হাড়ভাঙ্গা ও ট্রমা
            </button>
            <button
              onClick={() => setSelectedSpecialty("kidney")}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                selectedSpecialty === "kidney"
                  ? "bg-rose-700 text-white shadow-xs"
                  : "bg-white border border-zinc-200 text-zinc-700 hover:bg-zinc-50 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-300"
              }`}
            >
              🩺 কিডনি ও ডায়ালাইসিস
            </button>
            <button
              onClick={() => setSelectedSpecialty("eye")}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                selectedSpecialty === "eye"
                  ? "bg-rose-700 text-white shadow-xs"
                  : "bg-white border border-zinc-200 text-zinc-700 hover:bg-zinc-50 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-300"
              }`}
            >
              👁️ চক্ষু ও ছানি
            </button>
            <button
              onClick={() => setSelectedSpecialty("neuro")}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                selectedSpecialty === "neuro"
                  ? "bg-rose-700 text-white shadow-xs"
                  : "bg-white border border-zinc-200 text-zinc-700 hover:bg-zinc-50 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-300"
              }`}
            >
              🧠 নিউরো ও স্ট্রোক
            </button>
            <button
              onClick={() => setSelectedSpecialty("child")}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                selectedSpecialty === "child"
                  ? "bg-rose-700 text-white shadow-xs"
                  : "bg-white border border-zinc-200 text-zinc-700 hover:bg-zinc-50 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-300"
              }`}
            >
              👶 শিশু ও পেডিয়াট্রিক
            </button>
            <button
              onClick={() => setSelectedSpecialty("cancer")}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                selectedSpecialty === "cancer"
                  ? "bg-rose-700 text-white shadow-xs"
                  : "bg-white border border-zinc-200 text-zinc-700 hover:bg-zinc-50 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-300"
              }`}
            >
              🎗️ ক্যান্সার ও অনকোলজি
            </button>
            <button
              onClick={() => setSelectedSpecialty("chest")}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                selectedSpecialty === "chest"
                  ? "bg-rose-700 text-white shadow-xs"
                  : "bg-white border border-zinc-200 text-zinc-700 hover:bg-zinc-50 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-300"
              }`}
            >
              🫁 বক্ষব্যাধি ও ফুসফুস
            </button>
          </div>
        </div>

        {/* Selected District Emergency Quick Lifeline Bar */}
        {activeDistrictHospital && (
          <div className="rounded-2xl border-2 border-rose-300 bg-rose-50/70 p-4 dark:border-rose-900 dark:bg-rose-950/40 shadow-sm animate-in fade-in">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-black text-rose-800 dark:text-rose-300 uppercase tracking-wide">
                  <Siren className="h-4 w-4 text-rose-600 animate-bounce" />
                  <span>{activeDistrictHospital.districtBn} জেলা জরুরি সহায়তা হেল্পলাইন</span>
                </div>
                <p className="text-xs text-zinc-700 dark:text-zinc-300 mt-0.5">
                  তাৎক্ষণিক অ্যাম্বুলেন্স, পুলিশ, ফায়ার স্টেশন বা সিভিল সার্জন অফিসে এক ট্যাপে কল করুন:
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={`tel:${activeDistrictHospital.emergencyPhone}`}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 text-white px-3 py-1.5 text-xs font-bold hover:bg-rose-700 shadow-xs"
                >
                  <PhoneCall className="h-3.5 w-3.5" />
                  <span>হাসপাতাল ইমার্জেন্সি: {activeDistrictHospital.emergencyPhone}</span>
                </a>
                {activeDistrictHospital.policePhone && (
                  <a
                    href={`tel:${activeDistrictHospital.policePhone}`}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 text-white px-3 py-1.5 text-xs font-bold hover:bg-blue-700 shadow-xs"
                  >
                    <ShieldCheck className="h-3.5 w-3.5" />
                    <span>পুলিশ: {activeDistrictHospital.policePhone}</span>
                  </a>
                )}
                {activeDistrictHospital.fireServicePhone && (
                  <a
                    href={`tel:${activeDistrictHospital.fireServicePhone}`}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-amber-600 text-white px-3 py-1.5 text-xs font-bold hover:bg-amber-700 shadow-xs"
                  >
                    <Flame className="h-3.5 w-3.5" />
                    <span>ফায়ার স্টেশন: {activeDistrictHospital.fireServicePhone}</span>
                  </a>
                )}
                <a
                  href="tel:999"
                  className="inline-flex items-center gap-1 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 px-3 py-1.5 text-xs font-black hover:opacity-90 shadow-xs"
                >
                  <span>জরুরি ৯৯৯</span>
                </a>
              </div>
            </div>
          </div>
        )}

        {/* Results Counter */}
        <div className="flex items-center justify-between text-xs text-zinc-500 font-bold px-1">
          <span>মোট {filteredHospitals.length}টি হাসপাতাল ও জরুরি স্বাস্থ্যকেন্দ্র পাওয়া গেছে</span>
          <span>সর্বশেষ আপডেট: অক্টোবর ২০২৬</span>
        </div>

        {/* Hospital Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredHospitals.map((hospital) => (
            <div
              key={hospital.id}
              className="rounded-3xl border border-zinc-200/90 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900 shadow-xs flex flex-col justify-between space-y-4 hover:border-rose-300 dark:hover:border-rose-900 transition-colors relative overflow-hidden"
            >
              <div className="space-y-3">
                {/* Header with Division & District Badges */}
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="rounded-lg bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 px-2.5 py-0.5 text-[11px] font-black text-rose-800 dark:text-rose-300">
                        {hospital.shortCode}
                      </span>
                      <span className="rounded-lg bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 px-2 py-0.5 text-[10px] font-bold text-zinc-700 dark:text-zinc-300">
                        {hospital.divisionBn}
                      </span>
                      <span className="rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 px-2 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                        জেলা: {hospital.districtBn}
                      </span>
                    </div>

                    <h3 className="text-lg font-black text-zinc-900 dark:text-zinc-100 mt-1.5 leading-snug">
                      {hospital.nameBn}
                    </h3>
                    <p className="text-xs text-rose-700 dark:text-rose-400 font-semibold mt-0.5">
                      {hospital.specialtyBn}
                    </p>
                  </div>

                  <div className="rounded-xl bg-zinc-50 dark:bg-zinc-800 px-3 py-1.5 text-center shrink-0 border border-zinc-200 dark:border-zinc-700 shadow-2xs">
                    <span className="text-[10px] text-zinc-500 font-bold block">ওপিডি টিকিট</span>
                    <span className="text-sm font-black text-emerald-600 dark:text-emerald-400">
                      ৳ {hospital.opdTicketFee}
                    </span>
                  </div>
                </div>

                {/* Location, Hours & Emergency */}
                <div className="space-y-1.5 text-xs text-zinc-600 dark:text-zinc-400">
                  <div className="flex items-start gap-2">
                    <MapPin className="h-4 w-4 shrink-0 text-rose-600 mt-0.5" />
                    <span className="font-medium text-zinc-800 dark:text-zinc-200">{hospital.locationBn}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Clock className="h-4 w-4 shrink-0 text-zinc-400 mt-0.5" />
                    <span>কাউন্টার সময়: {hospital.opdTicketHoursBn}</span>
                  </div>
                  <div className="flex items-start gap-2 text-rose-700 dark:text-rose-400 font-bold">
                    <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5" />
                    <span>{hospital.emergencyOpenBn}</span>
                  </div>
                </div>

                {/* District Emergency Hotlines Row */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 bg-zinc-50 dark:bg-zinc-850 p-2.5 rounded-2xl border border-zinc-100 dark:border-zinc-800 text-[11px]">
                  <div>
                    <span className="text-zinc-400 block text-[9px] font-bold">🚨 পুলিশ কন্ট্রোল</span>
                    <a href={`tel:${hospital.policePhone}`} className="font-bold text-blue-600 dark:text-blue-400 hover:underline">
                      {hospital.policePhone || "999"}
                    </a>
                  </div>
                  <div>
                    <span className="text-zinc-400 block text-[9px] font-bold">🚒 ফায়ার স্টেশন</span>
                    <a href={`tel:${hospital.fireServicePhone}`} className="font-bold text-amber-600 dark:text-amber-400 hover:underline">
                      {hospital.fireServicePhone || "999"}
                    </a>
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <span className="text-zinc-400 block text-[9px] font-bold">🩺 সিভিল সার্জন</span>
                    <a href={`tel:${hospital.civilSurgeonPhone}`} className="font-bold text-teal-600 dark:text-teal-400 hover:underline">
                      {hospital.civilSurgeonPhone || hospital.generalHotline}
                    </a>
                  </div>
                </div>

                {/* Key Services */}
                <div className="pt-1">
                  <div className="text-[11px] font-black uppercase text-zinc-500 tracking-wider mb-1.5">
                    চিকিৎসা সেবাসমূহ:
                  </div>
                  <ul className="space-y-1 text-xs text-zinc-700 dark:text-zinc-300">
                    {hospital.keyServicesBn.map((svc, i) => (
                      <li key={i} className="flex items-center gap-1.5">
                        <CheckCircle className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                        <span>{svc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Directions */}
                <div className="text-[11px] text-zinc-600 dark:text-zinc-400 bg-amber-50/60 dark:bg-amber-950/20 p-2.5 rounded-xl border border-amber-200/50 dark:border-amber-900/40">
                  <span className="font-black text-amber-900 dark:text-amber-300">🧭 যাতায়াত: </span>
                  <span>{hospital.directionsBn}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={`tel:${hospital.emergencyPhone}`}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 text-white px-3.5 py-2 text-xs font-black hover:bg-rose-700 active:scale-95 transition-all shadow-xs"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>জরুরি কল: {hospital.emergencyPhone}</span>
                  </a>

                  {hospital.googleMapsUrl && (
                    <a
                      href={hospital.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-3 py-2 text-xs font-bold text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-700 transition-colors"
                    >
                      <Navigation className="h-3 w-3 text-emerald-600" />
                      <span>ম্যাপ দেখুন</span>
                    </a>
                  )}
                </div>

                {hospital.bloodBankPhone && (
                  <span className="text-[11px] text-zinc-600 dark:text-zinc-400 font-semibold flex items-center gap-1">
                    <Droplet className="h-3.5 w-3.5 text-rose-600" />
                    <span>ব্লাড ব্যাংক: {hospital.bloodBankPhone}</span>
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
