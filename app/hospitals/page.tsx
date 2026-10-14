// app/hospitals/page.tsx - Specialized National Public Hospitals & Emergency OPD Directory
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import { nationalSpecializedHospitals } from "@/lib/nationalHospitalsData";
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
  Droplet
} from "lucide-react";

export default function SpecializedHospitalsPage() {
  const { lang } = useLanguage();
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedSpecialty, setSelectedSpecialty] = useState<string>("all");

  const filteredHospitals = nationalSpecializedHospitals.filter((hospital) => {
    const matchesSearch =
      !searchQuery.trim() ||
      hospital.nameBn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      hospital.shortCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
      hospital.specialtyBn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      hospital.locationBn.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;

    if (selectedSpecialty === "cardiac") {
      return hospital.id === "nicvd";
    }
    if (selectedSpecialty === "burn") {
      return hospital.id === "shnibps";
    }
    if (selectedSpecialty === "ortho") {
      return hospital.id === "nitor";
    }
    if (selectedSpecialty === "kidney") {
      return hospital.id === "nikdu";
    }
    if (selectedSpecialty === "eye") {
      return hospital.id === "nio";
    }

    return true;
  });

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
        <div className="inline-flex items-center gap-2 rounded-full bg-rose-100 dark:bg-rose-950/80 px-3.5 py-1 text-xs font-bold text-rose-800 dark:text-rose-300">
          <Activity className="h-3.5 w-3.5 text-rose-600" />
          <span>২৪ ঘণ্টা সরকারি জরুরি স্বাস্থ্যসেবা ও ওপিডি ডিরেক্টরি</span>
        </div>
      </div>

      {/* Hero Header */}
      <div className="mx-auto max-w-7xl rounded-3xl bg-gradient-to-r from-rose-950 via-zinc-900 to-indigo-950 text-white p-6 sm:p-10 shadow-xl relative overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-rose-200 backdrop-blur-md">
            <Hospital className="h-4 w-4" />
            <span>জাতীয় বিশেষায়িত সরকারি চিকিৎসাকেন্দ্র</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black tracking-tight">
            সরকারি বিশেষায়িত হাসপাতাল ও ওপিডি গাইড
          </h1>

          <p className="text-xs sm:text-sm text-rose-100/90 leading-relaxed">
            ঢাকা মেডিকেল (ঢামেক), পিজি (BSMMU), জাতীয় হৃদরোগ, বার্ন ইনস্টিটিউট, পঙ্গু হাসপাতাল, কিডনি ও চক্ষু ইনস্টিটিউটের
            বহির্বিভাগ (OPD) টিকিট কাউন্টার সময়সূচি, জরুরি বিভাগ ফোন নম্বর এবং চিকিৎসাসেবার বিবরণ।
          </p>

          <div className="pt-2 flex flex-wrap gap-2 text-xs font-bold text-rose-200">
            <span className="bg-white/10 px-3 py-1 rounded-full">✓ মাত্র ১০-৩০ টাকায় বিশেষজ্ঞ পরামর্শ</span>
            <span className="bg-white/10 px-3 py-1 rounded-full">✓ ২৪ ঘণ্টা জরুরি বিভাগ ও ট্রমা কেয়ার</span>
            <span className="bg-white/10 px-3 py-1 rounded-full">✓ সরকারি আইসিইউ ও ব্লাড ব্যাংক হটলাইন</span>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="mx-auto max-w-7xl space-y-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative w-full sm:w-96">
            <Search className="absolute left-3.5 top-2.5 h-4 w-4 text-zinc-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="হাসপাতাল বা রোগের নাম খুঁজুন (যেমন: ঢামেক, হার্ট, বার্ন)..."
              className="w-full rounded-2xl border border-zinc-200 bg-white py-2 pl-10 pr-4 text-xs font-medium focus:border-rose-500 focus:outline-hidden dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 shadow-xs"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1 w-full sm:w-auto scrollbar-none">
            <button
              onClick={() => setSelectedSpecialty("all")}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                selectedSpecialty === "all"
                  ? "bg-rose-700 text-white shadow-xs"
                  : "bg-white border border-zinc-200 text-zinc-700 hover:bg-zinc-50 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-300"
              }`}
            >
              সব হাসপাতাল
            </button>
            <button
              onClick={() => setSelectedSpecialty("cardiac")}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                selectedSpecialty === "cardiac"
                  ? "bg-rose-700 text-white shadow-xs"
                  : "bg-white border border-zinc-200 text-zinc-700 hover:bg-zinc-50 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-300"
              }`}
            >
              ❤️ হৃদরোগ
            </button>
            <button
              onClick={() => setSelectedSpecialty("burn")}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                selectedSpecialty === "burn"
                  ? "bg-rose-700 text-white shadow-xs"
                  : "bg-white border border-zinc-200 text-zinc-700 hover:bg-zinc-50 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-300"
              }`}
            >
              🔥 বার্ন ও পোড়া
            </button>
            <button
              onClick={() => setSelectedSpecialty("ortho")}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                selectedSpecialty === "ortho"
                  ? "bg-rose-700 text-white shadow-xs"
                  : "bg-white border border-zinc-200 text-zinc-700 hover:bg-zinc-50 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-300"
              }`}
            >
              🦴 হাড় ও পঙ্গু
            </button>
            <button
              onClick={() => setSelectedSpecialty("kidney")}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                selectedSpecialty === "kidney"
                  ? "bg-rose-700 text-white shadow-xs"
                  : "bg-white border border-zinc-200 text-zinc-700 hover:bg-zinc-50 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-300"
              }`}
            >
              🩺 কিডনি
            </button>
            <button
              onClick={() => setSelectedSpecialty("eye")}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                selectedSpecialty === "eye"
                  ? "bg-rose-700 text-white shadow-xs"
                  : "bg-white border border-zinc-200 text-zinc-700 hover:bg-zinc-50 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-300"
              }`}
            >
              👁️ চক্ষু
            </button>
          </div>
        </div>

        {/* Hospital Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredHospitals.map((hospital) => (
            <div
              key={hospital.id}
              className="rounded-3xl border border-zinc-200/90 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900 shadow-xs flex flex-col justify-between space-y-4 hover:border-rose-300 dark:hover:border-rose-900 transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="rounded-lg bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 px-2.5 py-0.5 text-[11px] font-black text-rose-800 dark:text-rose-300">
                      {hospital.shortCode}
                    </span>
                    <h3 className="text-lg font-black text-zinc-900 dark:text-zinc-100 mt-1">
                      {hospital.nameBn}
                    </h3>
                    <p className="text-xs text-rose-700 dark:text-rose-400 font-semibold">
                      {hospital.specialtyBn}
                    </p>
                  </div>

                  <div className="rounded-xl bg-zinc-50 dark:bg-zinc-800 px-3 py-1.5 text-center shrink-0 border border-zinc-200 dark:border-zinc-700">
                    <span className="text-[10px] text-zinc-500 font-bold block">ওপিডি টিকিট</span>
                    <span className="text-sm font-black text-emerald-600 dark:text-emerald-400">
                      ৳ {hospital.opdTicketFee}
                    </span>
                  </div>
                </div>

                <div className="space-y-1.5 text-xs text-zinc-600 dark:text-zinc-400">
                  <div className="flex items-start gap-2">
                    <MapPin className="h-4 w-4 shrink-0 text-zinc-400 mt-0.5" />
                    <span>{hospital.locationBn}</span>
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

                <div className="pt-2">
                  <div className="text-[11px] font-black uppercase text-zinc-500 tracking-wider mb-1.5">
                    প্রধান সেবাসমূহ:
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

                <div className="text-[11px] text-zinc-500 bg-zinc-50 dark:bg-zinc-850 p-2.5 rounded-xl border border-zinc-100 dark:border-zinc-800">
                  🧭 যাতায়াত: {hospital.directionsBn}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-2">
                <a
                  href={`tel:${hospital.emergencyPhone}`}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 text-white px-3.5 py-2 text-xs font-black hover:bg-rose-700 transition-colors shadow-xs"
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>জরুরি বিভাগ: {hospital.emergencyPhone}</span>
                </a>

                {hospital.bloodBankPhone && (
                  <span className="text-[11px] text-zinc-500 font-semibold flex items-center gap-1">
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
