// app/hospitals/page.tsx - Comprehensive Public Hospitals & Emergency OPD Directory
// Covering all districts of Dhaka, Chattogram and Sylhet Divisions
"use client";

import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/components/LanguageContext";
import DghsSystemsPanel from "@/components/DghsSystemsPanel";
import {
  nationalSpecializedHospitals,
  DHAKA_DISTRICTS,
  CHATTOGRAM_DISTRICTS,
  SYLHET_DISTRICTS,
} from "@/lib/nationalHospitalsData";
import {
  Hospital,
  Clock,
  Phone,
  ArrowLeft,
  Search,
  MapPin,
  ShieldAlert,
  CheckCircle,
  Droplet,
  Flame,
  Siren,
  Navigation,
  PhoneCall,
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
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 pb-16 space-y-6 font-sans">
      {/* Clean Medical-Grade Header */}
      <header className="border-b border-zinc-200/80 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-500 hover:text-emerald-700 dark:text-zinc-400 transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{lang === "bn" ? "মূল পাতায় ফিরুন" : "Back to Home"}</span>
            </Link>

            <div className="inline-flex items-center gap-2 rounded-full border border-rose-200/80 bg-rose-50/70 px-3 py-1 text-xs font-semibold text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-300">
              <Hospital className="h-3.5 w-3.5 text-rose-600 dark:text-rose-400" />
              <span>৬৪ জেলা কভারেজ • সরকারি মেডিকেল ও জেলা হাসপাতাল</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3.5">
            <Image
              src="/shasthobondhu-icon.svg"
              alt="স্বাস্থ্যবন্ধু • ShasthoBondhu লোগো"
              width={1024}
              height={1024}
              preload
              className="h-14 w-14 shrink-0"
            />
            <div>
              <p className="text-xl font-black leading-tight tracking-tight text-zinc-900 dark:text-white sm:text-2xl">
                স্বাস্থ্যবন্ধু <span className="text-rose-500">•</span>{" "}
                <span className="text-rose-600 dark:text-rose-400">ShasthoBondhu</span>
              </p>
              <p className="text-xs font-bold text-zinc-500 dark:text-zinc-400">
                KhujeDekho-এর স্বাস্থ্য সাব-ব্র্যান্ড
              </p>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="flex items-start gap-3.5 max-w-3xl">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-rose-600 text-white shadow-sm ring-1 ring-rose-700/30">
                <Hospital className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl lg:text-[2.1rem] font-black tracking-tight leading-tight text-zinc-900 dark:text-zinc-100">
                  জেলা সদর হাসপাতাল, মেডিকেল কলেজ ও ওপিডি গাইড
                </h1>
                <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-1 leading-relaxed">
                  বহির্বিভাগ (OPD) টিকিট কাউন্টার সময়সূচি (১০-৩০ টাকা), ২৪ ঘণ্টা জরুরি বিভাগ, ট্রমা হটলাইন, সরকারি আইসিইউ ও ব্লাড ব্যাংক তথ্য।
                </p>
              </div>
            </div>

            {/* 1-Tap Emergency Hotlines */}
            <div className="flex items-center gap-2 flex-wrap shrink-0">
              <a
                href="tel:16263"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-sm active:scale-95 transition-all"
                title="স্বাস্থ্য বাতায়ন ১৬২৬৩ - ফ্রি ডাক্তার পরামর্শ"
              >
                <PhoneCall className="h-3.5 w-3.5" />
                <span>স্বাস্থ্য বাতায়ন ১৬২৬৩</span>
              </a>
              <a
                href="tel:999"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow-sm active:scale-95 transition-all"
                title="জাতীয় জরুরি সেবা ৯৯৯"
              >
                <Siren className="h-3.5 w-3.5" />
                <span>জরুরি ৯৯৯</span>
              </a>
              <Link
                href="/ambulance"
                className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 shadow-sm hover:border-rose-300 dark:hover:border-rose-800 hover:text-rose-700 dark:hover:text-rose-300 font-bold text-xs transition-colors"
              >
                <span>অ্যাম্বুলেন্স</span>
              </Link>
              <Link
                href="/blood"
                className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 shadow-sm hover:border-rose-300 dark:hover:border-rose-800 hover:text-rose-700 dark:hover:text-rose-300 font-bold text-xs transition-colors"
              >
                <span>ব্লাড ব্যাংক</span>
              </Link>
              <Link
                href="/health_info"
                className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 shadow-sm hover:border-rose-300 dark:hover:border-rose-800 hover:text-rose-700 dark:hover:text-rose-300 font-bold text-xs transition-colors"
              >
                <span>{lang === "bn" ? "স্বাস্থ্য তথ্য হাব" : "Health Info Hub"}</span>
              </Link>
            </div>
          </div>

          {/* Integrated Live OPD Counter Bar */}
          <div className="rounded-2xl border border-emerald-200/70 dark:border-emerald-900/50 bg-emerald-50/50 dark:bg-emerald-950/25 px-4 py-3 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-600 shrink-0" />
              <span className="text-xs font-bold text-zinc-900 dark:text-zinc-100">
                {telemetry?.opd?.statusTextBn || "ওপিডি কাউন্টার সময়: সকাল ৮:০০ - দুপুর ২:৩০ (১০ টাকায় টিকিট) • জরুরি বিভাগ ২৪ ঘণ্টা খোলা"}
              </span>
            </div>
            <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-white dark:bg-zinc-900 border border-emerald-200/80 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 font-bold self-start sm:self-auto">
              {telemetry?.currentTimeBstBn || "লাইভ সময়"}
            </span>
          </div>
        </div>
      </header>

      <div className="px-4 sm:px-6 lg:px-8 space-y-6">
      {/* DGHS (স্বাস্থ্য অধিদপ্তর) Live Systems: Bed, OPD, Emergency, Dengue & Facilities */}
      <div className="mx-auto max-w-7xl">
        <DghsSystemsPanel externalTelemetry={telemetry} />
      </div>

      {/* ========================================================================= */}
      {/* DIVISION & DISTRICT SELECTOR                                             */}
      {/* ========================================================================= */}
      <div className="mx-auto max-w-7xl space-y-4">
        {/* Division Selector Tabs */}
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 rounded-3xl p-2.5 sm:p-3 shadow-sm ring-1 ring-zinc-950/5 dark:ring-white/5">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            <span className="text-xs font-black text-zinc-500 uppercase tracking-wider px-2 shrink-0">
              বিভাগ বাছাই:
            </span>
            <button
              onClick={() => handleDivisionChange("all")}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all shrink-0 ${
                selectedDivision === "all"
                  ? "bg-rose-600 text-white shadow-sm"
                  : "bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-rose-50 hover:text-rose-700 dark:hover:bg-zinc-700 dark:hover:text-rose-300"
              }`}
            >
              সব বিভাগ (৬৪ জেলা)
            </button>
            <button
              onClick={() => handleDivisionChange("dhaka")}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all shrink-0 flex items-center gap-1.5 ${
                selectedDivision === "dhaka"
                  ? "bg-rose-600 text-white shadow-sm"
                  : "bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-rose-50 hover:text-rose-700 dark:hover:bg-zinc-700 dark:hover:text-rose-300"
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
                  : "bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-rose-50 hover:text-rose-700 dark:hover:bg-zinc-700 dark:hover:text-rose-300"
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
                  : "bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-rose-50 hover:text-rose-700 dark:hover:bg-zinc-700 dark:hover:text-rose-300"
              }`}
            >
              <span>🍃 সিলেট বিভাগ</span>
              <span className="text-[10px] bg-black/20 px-1.5 py-0.5 rounded-md">৪ জেলা</span>
            </button>
          </div>
        </div>

        {/* District Filter Pills */}
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 rounded-3xl p-4 shadow-sm ring-1 ring-zinc-950/5 dark:ring-white/5">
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
                  ? "bg-rose-600 text-white shadow-sm"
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
                    ? "bg-rose-600 text-white shadow-sm"
                    : "bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-rose-50 dark:hover:bg-rose-950/40 hover:text-rose-600 dark:hover:text-rose-400"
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
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="জেলা বা হাসপাতালের নাম দিয়ে খুঁজুন (যেমন: কুমিল্লা, চমেক, তাজউদ্দীন)..."
              className="w-full rounded-full border border-zinc-200 bg-white py-2.5 pl-11 pr-4 text-xs font-medium shadow-sm transition-shadow focus:border-rose-500 focus:outline-none focus:ring-4 focus:ring-rose-500/15 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1 w-full sm:w-auto scrollbar-none">
            <button
              onClick={() => setSelectedSpecialty("all")}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                selectedSpecialty === "all"
                  ? "bg-rose-600 text-white shadow-sm"
                  : "bg-white border border-zinc-200 text-zinc-700 hover:bg-zinc-50 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-300"
              }`}
            >
              সব ধরন
            </button>
            <button
              onClick={() => setSelectedSpecialty("cardiac")}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                selectedSpecialty === "cardiac"
                  ? "bg-rose-600 text-white shadow-sm"
                  : "bg-white border border-zinc-200 text-zinc-700 hover:bg-zinc-50 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-300"
              }`}
            >
              ❤️ হৃদরোগ ও কার্ডিয়াক
            </button>
            <button
              onClick={() => setSelectedSpecialty("burn")}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                selectedSpecialty === "burn"
                  ? "bg-rose-600 text-white shadow-sm"
                  : "bg-white border border-zinc-200 text-zinc-700 hover:bg-zinc-50 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-300"
              }`}
            >
              🔥 বার্ন ও প্লাস্টিক
            </button>
            <button
              onClick={() => setSelectedSpecialty("ortho")}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                selectedSpecialty === "ortho"
                  ? "bg-rose-600 text-white shadow-sm"
                  : "bg-white border border-zinc-200 text-zinc-700 hover:bg-zinc-50 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-300"
              }`}
            >
              🦴 হাড়ভাঙ্গা ও ট্রমা
            </button>
            <button
              onClick={() => setSelectedSpecialty("kidney")}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                selectedSpecialty === "kidney"
                  ? "bg-rose-600 text-white shadow-sm"
                  : "bg-white border border-zinc-200 text-zinc-700 hover:bg-zinc-50 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-300"
              }`}
            >
              🩺 কিডনি ও ডায়ালাইসিস
            </button>
            <button
              onClick={() => setSelectedSpecialty("eye")}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                selectedSpecialty === "eye"
                  ? "bg-rose-600 text-white shadow-sm"
                  : "bg-white border border-zinc-200 text-zinc-700 hover:bg-zinc-50 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-300"
              }`}
            >
              👁️ চক্ষু ও ছানি
            </button>
            <button
              onClick={() => setSelectedSpecialty("neuro")}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                selectedSpecialty === "neuro"
                  ? "bg-rose-600 text-white shadow-sm"
                  : "bg-white border border-zinc-200 text-zinc-700 hover:bg-zinc-50 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-300"
              }`}
            >
              🧠 নিউরো ও স্ট্রোক
            </button>
            <button
              onClick={() => setSelectedSpecialty("child")}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                selectedSpecialty === "child"
                  ? "bg-rose-600 text-white shadow-sm"
                  : "bg-white border border-zinc-200 text-zinc-700 hover:bg-zinc-50 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-300"
              }`}
            >
              👶 শিশু ও পেডিয়াট্রিক
            </button>
            <button
              onClick={() => setSelectedSpecialty("cancer")}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                selectedSpecialty === "cancer"
                  ? "bg-rose-600 text-white shadow-sm"
                  : "bg-white border border-zinc-200 text-zinc-700 hover:bg-zinc-50 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-300"
              }`}
            >
              🎗️ ক্যান্সার ও অনকোলজি
            </button>
            <button
              onClick={() => setSelectedSpecialty("chest")}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                selectedSpecialty === "chest"
                  ? "bg-rose-600 text-white shadow-sm"
                  : "bg-white border border-zinc-200 text-zinc-700 hover:bg-zinc-50 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-300"
              }`}
            >
              🫁 বক্ষব্যাধি ও ফুসফুস
            </button>
          </div>
        </div>

        {/* Selected District Emergency Quick Lifeline Bar */}
        {activeDistrictHospital && (
          <div className="rounded-3xl border border-rose-200 bg-rose-50/70 p-5 dark:border-rose-900/60 dark:bg-rose-950/40 shadow-sm ring-1 ring-rose-600/10 animate-in fade-in">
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
                  className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 text-white px-3 py-1.5 text-xs font-bold hover:bg-rose-700 shadow-sm"
                >
                  <PhoneCall className="h-3.5 w-3.5" />
                  <span>হাসপাতাল ইমার্জেন্সি: {activeDistrictHospital.emergencyPhone}</span>
                </a>
                {activeDistrictHospital.policePhone && (
                  <a
                    href={`tel:${activeDistrictHospital.policePhone}`}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 text-white px-3 py-1.5 text-xs font-bold hover:bg-blue-700 shadow-sm"
                  >
                    <ShieldCheck className="h-3.5 w-3.5" />
                    <span>পুলিশ: {activeDistrictHospital.policePhone}</span>
                  </a>
                )}
                {activeDistrictHospital.fireServicePhone && (
                  <a
                    href={`tel:${activeDistrictHospital.fireServicePhone}`}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-amber-600 text-white px-3 py-1.5 text-xs font-bold hover:bg-amber-700 shadow-sm"
                  >
                    <Flame className="h-3.5 w-3.5" />
                    <span>ফায়ার স্টেশন: {activeDistrictHospital.fireServicePhone}</span>
                  </a>
                )}
                <a
                  href="tel:999"
                  className="inline-flex items-center gap-1 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 px-3 py-1.5 text-xs font-black hover:opacity-90 shadow-sm"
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
              className="rounded-3xl border border-zinc-200/80 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900 shadow-sm ring-1 ring-zinc-950/5 dark:ring-white/5 flex flex-col justify-between space-y-4 hover:border-rose-300 dark:hover:border-rose-900 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 relative overflow-hidden"
            >
              <div className="space-y-3">
                {/* Header with Division & District Badges */}
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="rounded-lg bg-rose-50 dark:bg-rose-950/60 px-2.5 py-0.5 text-[11px] font-black text-rose-800 dark:text-rose-300">
                        {hospital.shortCode}
                      </span>
                      <span className="rounded-lg bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 text-[10px] font-bold text-zinc-700 dark:text-zinc-300">
                        {hospital.divisionBn}
                      </span>
                      <span className="rounded-lg bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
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

                  <div className="rounded-2xl bg-rose-50/80 dark:bg-rose-950/40 px-3.5 py-2 text-center shrink-0 ring-1 ring-rose-100 dark:ring-rose-900/50 shadow-sm">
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
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 bg-zinc-50 dark:bg-zinc-800/60 p-3 rounded-2xl ring-1 ring-zinc-950/5 dark:ring-white/5 text-[11px]">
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
                    className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 text-white px-3.5 py-2 text-xs font-black hover:bg-rose-700 active:scale-95 transition-all shadow-sm"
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
    </div>
  );
}
