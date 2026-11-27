// app/blood/page.tsx - Emergency Blood Bank, Donor Directory & Live Patient Blood Request Board
"use client";

import React, { useState, useEffect } from "react";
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
  PlusCircle,
  X,
  AlertCircle,
  Users,
} from "lucide-react";

interface BloodRequest {
  id: string;
  patientNameBn: string;
  bloodGroup: string;
  bagsNeeded: number;
  hospitalNameBn: string;
  areaBn: string;
  reasonBn: string;
  contactPhone: string;
  neededTimeBn: string;
  isUrgent: boolean;
}

export default function BloodBankPage() {
  const { lang } = useLanguage();
  const [search, setSearch] = useState("");
  const [selectedGroup, setSelectedGroup] = useState<string>("ALL");
  const [showRequestModal, setShowRequestModal] = useState<boolean>(false);
  const [telemetry, setTelemetry] = useState<any>(null);

  // Live health telemetry sync
  useEffect(() => {
    async function loadTelemetry() {
      try {
        const res = await fetch("/api/health-telemetry");
        if (res.ok) {
          const data = await res.json();
          setTelemetry(data);
        }
      } catch (e) {
        console.warn("Telemetry error:", e);
      }
    }
    loadTelemetry();
    const timer = setInterval(loadTelemetry, 60 * 60 * 1000);
    return () => clearInterval(timer);
  }, []);

  // Restore saved blood requests from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem("khujedekho_blood_requests");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setBloodRequests(parsed);
        }
      }
    } catch (e) {
      // ignore
    }
  }, []);

  // Live Emergency Blood Requests state
  const [bloodRequests, setBloodRequests] = useState<BloodRequest[]>([
    {
      id: "req-1",
      patientNameBn: "রোগী: রুকসানা বেগম (আইসিইউ)",
      bloodGroup: "O-",
      bagsNeeded: 2,
      hospitalNameBn: "ঢাকা মেডিকেল কলেজ হাসপাতাল (DMCH)",
      areaBn: "শাহবাগ, ঢাকা",
      reasonBn: "জরুরি সিজারিয়ান অপারেশন ও রক্তক্ষরণ",
      contactPhone: "01711-445588",
      neededTimeBn: "আজ দুপুর ৩:০০ টার মধ্যে জরুরি",
      isUrgent: true,
    },
    {
      id: "req-2",
      patientNameBn: "রোগী: ফাহিম আহমেদ (থ্যালাসেমিয়া)",
      bloodGroup: "B+",
      bagsNeeded: 1,
      hospitalNameBn: "বঙ্গবন্ধু শেখ মুজিব মেডিকেল বিশ্ববিদ্যালয় (PG Hospital)",
      areaBn: "শাহবাগ, ঢাকা",
      reasonBn: "মাসিক নিয়মিত রক্ত পরিসঞ্চালন",
      contactPhone: "01912-334499",
      neededTimeBn: "আজ সন্ধ্যার মধ্যে",
      isUrgent: false,
    },
    {
      id: "req-3",
      patientNameBn: "রোগী: শফিকুল ইসলাম (কার্ডিয়াক সার্জারি)",
      bloodGroup: "AB+",
      bagsNeeded: 3,
      hospitalNameBn: "জাতীয় হৃদরোগ ইনস্টিটিউট (NICVD)",
      areaBn: "শেরেবাংলা নগর, ঢাকা",
      reasonBn: "ওপেন হার্ট বাইপাস সার্জারি",
      contactPhone: "01819-887766",
      neededTimeBn: "আগামীকাল সকাল ৮:০০ টা",
      isUrgent: true,
    },
  ]);

  // Form states for new blood request
  const [newPatientName, setNewPatientName] = useState("");
  const [newBloodGroup, setNewBloodGroup] = useState("A+");
  const [newBags, setNewBags] = useState(1);
  const [newHospital, setNewHospital] = useState("");
  const [newArea, setNewArea] = useState("");
  const [newReason, setNewReason] = useState("");
  const [newPhone, setNewPhone] = useState("");
  const [newNeededTime, setNewNeededTime] = useState("");

  const handlePostRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPatientName || !newHospital || !newPhone) return;

    const newReq: BloodRequest = {
      id: `req-${Date.now()}`,
      patientNameBn: `রোগী: ${newPatientName}`,
      bloodGroup: newBloodGroup,
      bagsNeeded: newBags,
      hospitalNameBn: newHospital,
      areaBn: newArea || "ঢাকা",
      reasonBn: newReason || "জরুরি চিকিৎসা",
      contactPhone: newPhone,
      neededTimeBn: newNeededTime || "দ্রুত প্রয়োজন",
      isUrgent: true,
    };

    const updated = [newReq, ...bloodRequests];
    setBloodRequests(updated);
    try {
      localStorage.setItem("khujedekho_blood_requests", JSON.stringify(updated));
    } catch (e) {}
    setShowRequestModal(false);
    // Reset
    setNewPatientName("");
    setNewHospital("");
    setNewArea("");
    setNewReason("");
    setNewPhone("");
    setNewNeededTime("");
  };

  const filteredBanks = EMERGENCY_BLOOD_BANKS.filter((b) => {
    const matchesGroup =
      selectedGroup === "ALL" || b.availableGroups.includes(selectedGroup);
    const q = search.toLowerCase().trim();
    const matchesSearch =
      !q ||
      b.nameBn.toLowerCase().includes(q) ||
      b.areaBn.toLowerCase().includes(q) ||
      b.addressBn.toLowerCase().includes(q);

    return matchesGroup && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-zinc-50 pb-20 dark:bg-zinc-950 font-sans">
      {/* Header */}
      <div className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-2">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-500 hover:text-emerald-700 dark:text-zinc-400 transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{lang === "bn" ? "মূল পাতায় ফিরুন" : "Back to Home"}</span>
            </Link>

            <button
              onClick={() => setShowRequestModal(true)}
              className="inline-flex items-center gap-2 rounded-full bg-rose-600 px-4 py-1.5 text-xs font-black text-white shadow-md shadow-rose-600/20 hover:bg-rose-700 active:scale-95 transition-all self-start sm:self-auto"
            >
              <PlusCircle className="h-3.5 w-3.5" />
              <span>রক্তের আবেদন পোস্ট করুন</span>
            </button>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-600 text-white shadow-md shadow-rose-600/20">
              <Droplet className="h-7 w-7" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                <span>জরুরি ব্লাড ব্যাংক ও রক্তের লাইভ চাহিদা বোর্ড</span>
                <span className="text-xs bg-rose-600 text-white px-2.5 py-0.5 rounded-full font-bold">
                  LIVE
                </span>
              </h1>
              <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
                রোগীদের রক্তের তাৎক্ষণিক আবেদন, কোয়ান্টাম, রেড ক্রিসেন্ট, সন্ধানী ও বাঁধন ব্লাড ব্যাংক ডিরেক্টরি।
              </p>
            </div>
          </div>

          {/* Search bar */}
          <div className="mt-5 max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-zinc-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="ব্লাড ব্যাংক বা এলাকা লিখে খুঁজুন (উদা: শান্তিনগর, ঢাকা মেডিকেল)..."
                className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 py-2.5 pl-9 pr-4 text-xs font-bold text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white focus:outline-hidden shadow-xs"
              />
            </div>
          </div>
        </div>
      </div>


      {/* 24/7 Verified Blood Centers Quick Dial Strip */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-4">
        <div className="rounded-2xl border border-rose-200 dark:border-rose-900/60 bg-white dark:bg-zinc-900 p-4 shadow-xs space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-2.5">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-500 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-rose-600" />
              </span>
              <span className="text-xs font-black text-zinc-900 dark:text-zinc-100">
                কেন্দ্রীয় ভেরিফায়েড ২৪/৭ ব্লাড ব্যাংক ও হটলাইন
              </span>
            </div>
            <span className="text-[11px] font-mono text-zinc-400">
              {telemetry?.currentTimeBstBn || "২৪ ঘণ্টা লাইভ"} • {telemetry?.blood?.lastVerifiedBn || "যাচাইকৃত ডাটা"}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 text-xs">
            <a
              href="tel:01714010869"
              className="p-2.5 rounded-xl border border-rose-200/80 bg-rose-50/50 hover:bg-rose-100 dark:border-rose-900/40 dark:bg-rose-950/20 text-rose-950 dark:text-rose-200 space-y-0.5 transition-colors"
            >
              <span className="font-black block truncate text-[11px]">কোয়ান্টাম ল্যাব (শান্তিনগর)</span>
              <span className="font-mono text-rose-700 dark:text-rose-400 font-bold text-[11px] block">01714-010869</span>
              <span className="text-[10px] text-zinc-500 block">২৪ ঘণ্টা প্লাটিলেট ও রক্ত</span>
            </a>

            <a
              href="tel:01811458524"
              className="p-2.5 rounded-xl border border-rose-200/80 bg-rose-50/50 hover:bg-rose-100 dark:border-rose-900/40 dark:bg-rose-950/20 text-rose-950 dark:text-rose-200 space-y-0.5 transition-colors"
            >
              <span className="font-black block truncate text-[11px]">রেড ক্রিসেন্ট ব্লাড সেন্টার</span>
              <span className="font-mono text-rose-700 dark:text-rose-400 font-bold text-[11px] block">01811-458524</span>
              <span className="text-[10px] text-zinc-500 block">মোহাম্মদপুর • ২৪ ঘণ্টা</span>
            </a>

            <a
              href="tel:01713398386"
              className="p-2.5 rounded-xl border border-blue-200/80 bg-blue-50/50 hover:bg-blue-100 dark:border-blue-900/40 dark:bg-blue-950/20 text-blue-950 dark:text-blue-200 space-y-0.5 transition-colors"
            >
              <span className="font-black block truncate text-[11px]">পুলিশ ব্লাড ব্যাংক</span>
              <span className="font-mono text-blue-700 dark:text-blue-400 font-bold text-[11px] block">01713-398386</span>
              <span className="text-[10px] text-zinc-500 block">রাজারবাগ হাসপাতাল</span>
            </a>

            <a
              href="tel:01819284851"
              className="p-2.5 rounded-xl border border-emerald-200/80 bg-emerald-50/50 hover:bg-emerald-100 dark:border-emerald-900/40 dark:bg-emerald-950/20 text-emerald-950 dark:text-emerald-200 space-y-0.5 transition-colors"
            >
              <span className="font-black block truncate text-[11px]">সন্ধানী কেন্দ্রীয় অফিস</span>
              <span className="font-mono text-emerald-700 dark:text-emerald-400 font-bold text-[11px] block">01819-284851</span>
              <span className="text-[10px] text-zinc-500 block">ডিএমসিএইচ ক্যাম্পাস</span>
            </a>

            <a
              href="tel:01534982674"
              className="p-2.5 rounded-xl border border-teal-200/80 bg-teal-50/50 hover:bg-teal-100 dark:border-teal-900/40 dark:bg-teal-950/20 text-teal-950 dark:text-teal-200 space-y-0.5 transition-colors"
            >
              <span className="font-black block truncate text-[11px]">বাঁধন (ঢাবি টিএসসি)</span>
              <span className="font-mono text-teal-700 dark:text-teal-400 font-bold text-[11px] block">01534-982674</span>
              <span className="text-[10px] text-zinc-500 block">স্বেচ্ছাসেবী ডোনার নেটওয়ার্ক</span>
            </a>
          </div>
        </div>
      </div>
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* ============================================================== */}
        {/* 1. LIVE URGENT PATIENT BLOOD REQUESTS BOARD */}
        {/* ============================================================== */}
        <div className="rounded-3xl border border-rose-300 bg-white p-6 shadow-xs dark:border-rose-950 dark:bg-zinc-900 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-rose-100 dark:border-zinc-800 pb-3">
            <div>
              <span className="text-[10px] font-black uppercase text-rose-600 tracking-wider">
                লাইভ বোর্ড
              </span>
              <h2 className="text-lg font-black text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-600 animate-ping" />
                <span>হাসপাতালে চিকিৎসাধীন রোগীদের জরুরি রক্তের আবেদন</span>
              </h2>
            </div>
            <button
              onClick={() => setShowRequestModal(true)}
              className="text-xs font-bold text-rose-600 hover:underline"
            >
              + নতুন আবেদন দিন
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
            {bloodRequests.map((req) => (
              <div
                key={req.id}
                className="rounded-2xl border border-rose-200 bg-rose-50/40 p-4 dark:border-rose-900/60 dark:bg-rose-950/20 space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-2xl font-black text-rose-600 font-mono bg-white dark:bg-zinc-800 px-3 py-1 rounded-xl border border-rose-200 dark:border-rose-900 shadow-2xs">
                      {req.bloodGroup}
                    </span>
                    <span className="text-[10px] bg-rose-600 text-white font-black px-2 py-0.5 rounded-full">
                      {req.bagsNeeded} ব্যাগ প্রয়োজন
                    </span>
                  </div>

                  <div>
                    <h3 className="font-black text-sm text-zinc-900 dark:text-zinc-100">
                      {req.patientNameBn}
                    </h3>
                    <p className="text-xs text-zinc-600 dark:text-zinc-300 font-semibold mt-0.5">
                      📍 {req.hospitalNameBn} ({req.areaBn})
                    </p>
                    <p className="text-[11px] text-zinc-500 mt-1">
                      কারণ: {req.reasonBn}
                    </p>
                  </div>
                </div>

                <div className="pt-2 border-t border-rose-200/60 dark:border-zinc-800 flex items-center justify-between">
                  <span className="text-[10px] text-rose-700 dark:text-rose-400 font-bold">
                    ⏰ {req.neededTimeBn}
                  </span>
                  <a
                    href={`tel:${req.contactPhone}`}
                    className="inline-flex items-center gap-1 rounded-xl bg-rose-600 text-white px-3 py-1 text-xs font-bold hover:bg-rose-700 transition-colors shadow-xs"
                  >
                    <PhoneCall className="h-3 w-3" />
                    <span>কল দিন</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ============================================================== */}
        {/* 2. BLOOD GROUPS FAST FILTER */}
        {/* ============================================================== */}
        <div className="rounded-3xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black uppercase tracking-wider text-zinc-500">
              রক্তের গ্রুপ দিয়ে ফিল্টার করুন
            </span>
            <span className="text-xs text-zinc-400">
              সিলেক্টেড: <strong>{selectedGroup === "ALL" ? "সব গ্রুপ" : selectedGroup}</strong>
            </span>
          </div>

          <div className="grid grid-cols-4 sm:grid-cols-9 gap-2">
            <button
              onClick={() => setSelectedGroup("ALL")}
              className={`rounded-2xl border p-3 text-center transition-all ${
                selectedGroup === "ALL"
                  ? "border-rose-600 bg-rose-600 text-white shadow-md shadow-rose-600/20"
                  : "border-zinc-200 bg-zinc-50 text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
              }`}
            >
              <span className="text-sm font-black block">সব গ্রুপ</span>
            </button>
            {["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"].map((grp) => (
              <button
                key={grp}
                onClick={() => setSelectedGroup(grp)}
                className={`rounded-2xl border p-3 text-center transition-all ${
                  selectedGroup === grp
                    ? "border-rose-600 bg-rose-600 text-white shadow-md shadow-rose-600/20"
                    : "border-rose-200 bg-rose-50/50 hover:bg-rose-100 dark:border-rose-950 dark:bg-zinc-850 dark:text-zinc-200"
                }`}
              >
                <span className="text-base font-black font-mono block">{grp}</span>
                <span className="text-[9px] opacity-75 block">
                  {grp.includes("-") ? "নেগেটিভ" : "পজিটিভ"}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* ============================================================== */}
        {/* 3. MAJOR BLOOD BANKS DIRECTORY */}
        {/* ============================================================== */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-black text-zinc-900 dark:text-zinc-100">
              জাতীয় ব্লাড ব্যাংক ও স্বেচ্ছাসেবী প্রতিষ্ঠান ({filteredBanks.length})
            </h2>
            <span className="text-xs text-zinc-500">২৪ ঘণ্টা যোগাযোগযোগ্য</span>
          </div>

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
        </div>
      </main>

      {/* ============================================================== */}
      {/* MODAL: POST NEW BLOOD REQUEST */}
      {/* ============================================================== */}
      {showRequestModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in">
          <div className="w-full max-w-lg rounded-3xl border border-zinc-200 bg-white p-6 shadow-2xl dark:border-zinc-800 dark:bg-zinc-900 space-y-4">
            <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-3">
              <h3 className="font-black text-base text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                <Droplet className="h-5 w-5 text-rose-600" />
                <span>রক্তের জরুরি আবেদন পোস্ট করুন</span>
              </h3>
              <button
                onClick={() => setShowRequestModal(false)}
                className="rounded-full p-1 text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handlePostRequest} className="space-y-3 text-xs font-semibold">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label>রোগীর নাম:</label>
                  <input
                    type="text"
                    required
                    value={newPatientName}
                    onChange={(e) => setNewPatientName(e.target.value)}
                    placeholder="উদা: তাসলিমা আক্তার"
                    className="w-full rounded-xl border border-zinc-300 p-2 text-xs dark:border-zinc-700 dark:bg-zinc-800"
                  />
                </div>

                <div className="space-y-1">
                  <label>রক্তের গ্রুপ:</label>
                  <select
                    value={newBloodGroup}
                    onChange={(e) => setNewBloodGroup(e.target.value)}
                    className="w-full rounded-xl border border-zinc-300 p-2 text-xs dark:border-zinc-700 dark:bg-zinc-800 font-bold"
                  >
                    {["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"].map((g) => (
                      <option key={g} value={g}>{g}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label>কত ব্যাগ রক্ত প্রয়োজন:</label>
                  <input
                    type="number"
                    min="1"
                    max="10"
                    value={newBags}
                    onChange={(e) => setNewBags(Number(e.target.value))}
                    className="w-full rounded-xl border border-zinc-300 p-2 text-xs dark:border-zinc-700 dark:bg-zinc-800"
                  />
                </div>

                <div className="space-y-1">
                  <label>কখন রক্ত লাগবে:</label>
                  <input
                    type="text"
                    value={newNeededTime}
                    onChange={(e) => setNewNeededTime(e.target.value)}
                    placeholder="উদা: আজ বিকাল ৪টার মধ্যে"
                    className="w-full rounded-xl border border-zinc-300 p-2 text-xs dark:border-zinc-700 dark:bg-zinc-800"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label>হাসপাতালের নাম ও ঠিকানা:</label>
                <input
                  type="text"
                  required
                  value={newHospital}
                  onChange={(e) => setNewHospital(e.target.value)}
                  placeholder="উদা: স্কয়ার হাসপাতাল, পান্থপথ"
                  className="w-full rounded-xl border border-zinc-300 p-2 text-xs dark:border-zinc-700 dark:bg-zinc-800"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label>যোগাযোগের মোবাইল নম্বর:</label>
                  <input
                    type="tel"
                    required
                    value={newPhone}
                    onChange={(e) => setNewPhone(e.target.value)}
                    placeholder="017xxxxxxxx"
                    className="w-full rounded-xl border border-zinc-300 p-2 text-xs dark:border-zinc-700 dark:bg-zinc-800 font-mono"
                  />
                </div>

                <div className="space-y-1">
                  <label>রোগীর সমস্যা / কারণ:</label>
                  <input
                    type="text"
                    value={newReason}
                    onChange={(e) => setNewReason(e.target.value)}
                    placeholder="উদা: অপারেশন / ডেঙ্গু"
                    className="w-full rounded-xl border border-zinc-300 p-2 text-xs dark:border-zinc-700 dark:bg-zinc-800"
                  />
                </div>
              </div>

              <div className="pt-3 flex items-center justify-end gap-2 border-t border-zinc-100 dark:border-zinc-800">
                <button
                  type="button"
                  onClick={() => setShowRequestModal(false)}
                  className="rounded-xl border border-zinc-300 px-4 py-2 text-xs font-bold text-zinc-600 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300"
                >
                  বাতিল
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-rose-600 px-5 py-2 text-xs font-black text-white hover:bg-rose-700 shadow-md shadow-rose-600/20"
                >
                  আবেদন প্রকাশ করুন
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
