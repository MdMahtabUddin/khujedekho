"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { VACCINATION_SCHEDULE } from "@/lib/citizenGovPulseData";
import {
  MEDICAL_TEST_FEES,
  GOVT_HOSPITAL_BED_CHARGES,
  GOVT_FREE_HEALTH_BENEFITS,
} from "@/lib/healthHubData";
import { nationalSpecializedHospitals } from "@/lib/nationalHospitalsData";
import { AmbulanceDispatchSection } from "@/components/AmbulanceDispatchSection";
import { AnimatedBrandLink } from "@/components/AnimatedBrandLink";
import HospitalDirectory from "@/components/HospitalDirectory";
import {
  Activity,
  BedDouble,
  Bug,
  CheckCircle2,
  Clock,
  ExternalLink,
  HeartPulse,
  Hospital,
  PhoneCall,
  Pill,
  Search,
  Siren,
  Stethoscope,
  Syringe,
} from "lucide-react";

type HealthHubTab = "dghs" | "hospitals" | "ambulance" | "tests" | "beds" | "vaccines" | "benefits";

export default function UnifiedHealthHub({
  headingAs = "h2",
  brandLockup = false,
}: {
  headingAs?: "h1" | "h2";
  brandLockup?: boolean;
}) {
  const HeadingTag = headingAs;
  const [activeTab, setActiveTab] = useState<HealthHubTab>("dghs");
  const [testSearch, setTestSearch] = useState("");
  const [telemetry, setTelemetry] = useState<any>(null);

  useEffect(() => {
    let mounted = true;
    fetch("/api/health-telemetry", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => {
        if (mounted && j) setTelemetry(j);
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, []);

  const filteredTests = useMemo(() => {
    const q = testSearch.trim().toLowerCase();
    if (!q) return MEDICAL_TEST_FEES;
    return MEDICAL_TEST_FEES.filter(
      (t) =>
        t.nameBn.toLowerCase().includes(q) ||
        t.nameEn.toLowerCase().includes(q) ||
        (t.categoryBn && t.categoryBn.toLowerCase().includes(q))
    );
  }, [testSearch]);

  const dghs = telemetry?.dghs;

  // Canonical DGHS portal list for the whole page — merged once here (telemetry
  // portals + the two portals that used to be duplicated in the DGHS panel),
  // de-duplicated by URL so each portal appears exactly once.
  const portalList = useMemo(() => {
    const base: { nameBn: string; url: string }[] = dghs?.portals || [
      { nameBn: "DGHS মূল পোর্টাল", url: "https://dghs.gov.bd" },
      { nameBn: "DGHS হেলথ ড্যাশবোর্ড", url: "https://dashboard.dghs.gov.bd" },
      { nameBn: "ই-অ্যাপয়েন্টমেন্ট", url: "https://eappointment.dghs.gov.bd" },
      { nameBn: "ফ্যাসিলিটি রেজিস্ট্রি", url: "https://facilityregistry.dghs.gov.bd" },
    ];
    const extras: { nameBn: string; url: string }[] = [
      { nameBn: "ই-অ্যাপয়েন্টমেন্ট", url: "https://eappointment.dghs.gov.bd" },
      { nameBn: "HRM ও জনবল পোর্টাল", url: "https://hrm.dghs.gov.bd" },
    ];
    const seen = new Set<string>();
    const merged: { nameBn: string; url: string }[] = [];
    for (const p of [...base, ...extras]) {
      if (!seen.has(p.url)) {
        seen.add(p.url);
        merged.push(p);
      }
    }
    return merged;
  }, [dghs]);

  const tabs: {
    id: HealthHubTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: "dghs", label: "DGHS সিস্টেমস", icon: Activity },
    { id: "hospitals", label: `হাসপাতাল তালিকা (${nationalSpecializedHospitals.length}+)`, icon: Hospital },
    { id: "ambulance", label: "অ্যাম্বুলেন্স ও জরুরি", icon: Siren },
    { id: "tests", label: "মেডিকেল টেস্ট ফি", icon: Stethoscope },
    { id: "beds", label: "বেড ও আইসিইউ", icon: BedDouble },
    { id: "vaccines", label: "ইপিআই টিকা", icon: Syringe },
    { id: "benefits", label: "ফ্রি ঔষধ ও অনুদান", icon: Pill },
  ];

  return (
    <section className={`overflow-hidden border border-zinc-200/90 bg-white ring-1 ring-zinc-950/5 dark:border-zinc-800 dark:bg-zinc-900 dark:ring-white/5 ${brandLockup ? "rounded-[2rem] shadow-[0_18px_50px_-20px_rgba(0,0,0,0.18)] dark:shadow-black/40" : "rounded-3xl shadow-sm"}`}>
      {/* Clean Minimalist Header */}
      <div className="relative px-6 py-7 sm:px-8 border-b border-zinc-100 dark:border-zinc-800 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        {brandLockup && (
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-violet-400/[0.07] blur-3xl dark:bg-violet-500/[0.06]"
          />
        )}
        <div className="relative space-y-1.5">
          {brandLockup && (
            <div className="flex flex-wrap items-center gap-3 pb-3 mb-1 border-b border-zinc-100 dark:border-zinc-800">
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
                  স্বাস্থ্যবন্ধু <span className="text-violet-500">•</span>{" "}
                  <span className="text-violet-600 dark:text-violet-400">ShasthoBondhu</span>
                </p>
                <p className="text-xs font-bold text-zinc-500 dark:text-zinc-400">
                  <AnimatedBrandLink />-এর স্বাস্থ্য সাব-ব্র্যান্ড
                </p>
              </div>
              <span className="ml-auto inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-3 py-1 text-[11px] font-black text-violet-700 dark:border-violet-900 dark:bg-violet-950/60 dark:text-violet-300">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-500 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-violet-500" />
                </span>
                হাসপাতাল ও জরুরি স্বাস্থ্য তথ্য
              </span>
            </div>
          )}
          <div className="flex items-center gap-2.5 flex-wrap">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-violet-600 dark:text-violet-400">
              <HeartPulse className="h-4 w-4" />
              <span>জাতীয় জরুরি স্বাস্থ্য ও DGHS হাব</span>
            </span>
            <span className="text-zinc-300 dark:text-zinc-700">•</span>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              <span className={`h-2 w-2 rounded-full ${dghs?.portalOnline ? "bg-emerald-500 animate-pulse" : "bg-emerald-500"}`} />
              <span>{dghs?.portalOnline ? "DGHS পোর্টাল অনলাইন" : "২৪/৭ ভেরিফাইড সেবা"}</span>
            </span>
          </div>
          <HeadingTag className="text-xl sm:text-2xl font-black tracking-tight text-zinc-900 dark:text-white">
            স্বাস্থ্যসেবা, হাসপাতাল ও জরুরি সহায়তা কেন্দ্র
          </HeadingTag>
        </div>

        {/* Quiet, High-Contrast Action Pills */}
        <div className="relative flex flex-wrap items-center gap-2 shrink-0">
          <a
            href="tel:16263"
            className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white px-3.5 py-2 text-xs font-bold transition-colors"
          >
            <PhoneCall className="h-3.5 w-3.5" />
            <span>স্বাস্থ্য বাতায়ন ১৬২৬৩</span>
          </a>
          <a
            href="tel:999"
            className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-700 px-3.5 py-2 text-xs font-bold text-zinc-800 dark:text-zinc-200 transition-colors"
          >
            <span>জরুরি ৯৯৯</span>
          </a>
          <button
            type="button"
            onClick={() => setActiveTab("hospitals")}
            className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 px-3.5 py-2 text-xs font-bold hover:opacity-90 transition-opacity cursor-pointer"
          >
            <Hospital className="h-3.5 w-3.5" />
            <span>সব হাসপাতাল</span>
          </button>
        </div>
      </div>

      {/* Clean Underline Navigation Tabs */}
      <div className="px-6 sm:px-8 border-b border-zinc-100 dark:border-zinc-800 flex items-center gap-6 overflow-x-auto no-scrollbar">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 py-3.5 text-xs font-bold border-b-2 transition-colors shrink-0 cursor-pointer ${
                active
                  ? "border-rose-600 text-rose-600 dark:border-rose-400 dark:text-rose-400"
                  : "border-transparent text-zinc-500 hover:text-zinc-900 hover:border-zinc-300 dark:text-zinc-400 dark:hover:text-zinc-200 dark:hover:border-zinc-600"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Spacious Single-Focus Content Area */}
      <div className="p-6 sm:p-8">
        {/* 1. DGHS LIVE SYSTEMS */}
        {activeTab === "dghs" && (
          <div className="space-y-6">
            {/* 4 Clean Executive Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <button
                type="button"
                onClick={() => setActiveTab("hospitals")}
                className="text-left rounded-2xl bg-zinc-50/80 dark:bg-zinc-950/50 border border-zinc-200/70 dark:border-zinc-800 hover:border-rose-400 dark:hover:border-rose-600 p-4 space-y-1 shadow-sm transition-all cursor-pointer group"
              >
                <span className="text-[11px] font-semibold text-zinc-500 flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-emerald-600" />
                    <span>ওপিডি কাউন্টার (৳১০)</span>
                  </span>
                  <span className="text-[10px] font-bold text-rose-600 group-hover:underline">দেখুন →</span>
                </span>
                <div className="text-base font-black text-zinc-900 dark:text-white">লাইভ কাউন্টার স্ট্যাটাস</div>
                <p className="text-[11px] text-zinc-500">সময়সূচি ও লাইভ অবস্থা হাসপাতাল ট্যাবে</p>
              </button>

              <div className="rounded-2xl bg-zinc-50/80 dark:bg-zinc-950/50 border border-transparent p-4 space-y-1 shadow-sm ring-1 ring-zinc-950/5 dark:ring-white/10">
                <span className="text-[11px] font-semibold text-zinc-500">জরুরি ও ভর্তি</span>
                <div className="text-base font-black text-rose-600">২৪/৭ সার্বক্ষণিক</div>
                <p className="text-[11px] text-zinc-500">ট্রায়াজ, ট্রমা, বার্ন ও কার্ডিয়াক</p>
              </div>

              <button
                type="button"
                onClick={() => setActiveTab("hospitals")}
                className="text-left rounded-2xl bg-zinc-50/80 dark:bg-zinc-950/50 border border-zinc-200/70 dark:border-zinc-800 hover:border-rose-400 dark:hover:border-rose-600 p-4 space-y-1 shadow-sm transition-all cursor-pointer group"
              >
                <span className="text-[11px] font-semibold text-zinc-500 flex items-center justify-between">
                  <span>তালিকাভুক্ত হাসপাতাল</span>
                  <span className="text-[10px] font-bold text-rose-600 group-hover:underline">দেখুন →</span>
                </span>
                <div className="text-base font-black text-zinc-900 dark:text-white tabular-nums">
                  {dghs?.trackedFacilitiesCount || nationalSpecializedHospitals.length}+ টি
                </div>
                <p className="text-[11px] text-zinc-500">মেডিকেল কলেজ ও জেলা সদর</p>
              </button>

              <div className="rounded-2xl bg-zinc-50/80 dark:bg-zinc-950/50 border border-transparent p-4 space-y-1 shadow-sm ring-1 ring-zinc-950/5 dark:ring-white/10">
                <span className="text-[11px] font-semibold text-zinc-500">ডেঙ্গু ও নিয়ন্ত্রণ কক্ষ</span>
                <div className="text-base font-black text-teal-600">IEDCR • DGHS কন্ট্রোল রুম</div>
                <p className="text-[11px] text-zinc-500">হটলাইন ও গাইড নিচের কন্ট্রোল রুম কার্ডে</p>
              </div>
            </div>

            {/* Clean Official DGHS Portals Row */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                অফিসিয়াল DGHS সিস্টেমস ও পোর্টাল
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3">
                {portalList.map((p: { nameBn: string; url: string }) => (
                  <a
                    key={p.url}
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-2 rounded-2xl border border-zinc-200/80 dark:border-zinc-800 hover:border-rose-300 dark:hover:border-rose-800 hover:shadow-sm hover:-translate-y-0.5 px-4 py-3 transition-all"
                  >
                    <div className="min-w-0">
                      <span className="text-xs font-bold text-zinc-900 dark:text-white block truncate">{p.nameBn}</span>
                      <span className="text-[11px] text-zinc-400 truncate block">{p.url.replace("https://", "")}</span>
                    </div>
                    <ExternalLink className="h-3.5 w-3.5 text-zinc-400 shrink-0" />
                  </a>
                ))}
              </div>
            </div>
            {/* OPD services + dengue control room (unique content formerly inside
                the DGHS panel in the hospitals tab — now kept once, here) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/40 dark:bg-zinc-950/20 p-5 space-y-2.5 shadow-sm ring-1 ring-zinc-950/5 dark:ring-white/5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
                  <Stethoscope className="h-3.5 w-3.5 text-emerald-600" />
                  <span>বহির্বিভাগে (OPD) যেসব সেবা পাবেন</span>
                </h3>
                <ul className="space-y-1.5 text-xs text-zinc-600 dark:text-zinc-300">
                  <li className="flex items-start gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>মেডিসিন, সার্জারি, শিশু, গাইনি, চক্ষু, নাক-কান-গলা ও অর্থোপেডিকস</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>সরকারি ডায়াগনস্টিক ল্যাবে স্বল্পমূল্যে রক্ত, এক্স-রে ও ইসিজি পরীক্ষা</span>
                  </li>
                </ul>
                <button
                  type="button"
                  onClick={() => setActiveTab("benefits")}
                  className="text-[11px] font-bold text-rose-600 dark:text-rose-400 hover:underline cursor-pointer"
                >
                  প্রেসক্রিপশন অনুযায়ী ফ্রি ঔষধের বিস্তারিত: ‘ফ্রি ঔষধ ও অনুদান’ ট্যাবে →
                </button>
              </div>

              <div className="rounded-2xl border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/40 dark:bg-zinc-950/20 p-5 space-y-2.5 shadow-sm ring-1 ring-zinc-950/5 dark:ring-white/5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
                  <Bug className="h-3.5 w-3.5 text-amber-600" />
                  <span>ডেঙ্গু ও রোগ নিয়ন্ত্রণ কক্ষ</span>
                </h3>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  জ্বরের সাথে তীব্র মাথা/চোখে ব্যথা, পেট ব্যথা, বমি বা রক্তক্ষরণ হলে দেরি না করে নিকটস্থ সরকারি হাসপাতালের ডেঙ্গু কর্নারে NS1/CBC পরীক্ষা করান। সরকারি হাসপাতালে ডেঙ্গু পরীক্ষা ও ফ্লুইড সাপোর্ট স্বল্পমূল্যে/বিনামূল্যে পাওয়া যায়।
                </p>
                <div className="flex flex-wrap gap-2 pt-0.5">
                  <a
                    href="tel:10655"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 text-xs font-bold transition-colors"
                  >
                    <PhoneCall className="h-3.5 w-3.5" />
                    <span>IEDCR: ১০৬৫৫</span>
                  </a>
                  <a
                    href="tel:02223385935"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-700 px-3 py-1.5 text-xs font-bold text-zinc-800 dark:text-zinc-200 transition-colors"
                  >
                    <span>DGHS কন্ট্রোল রুম: ০২-২২৩৩৮৫৯৩৫</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 2. HOSPITAL DIRECTORY (full directory moved from the former /hospitals page) */}
        {activeTab === "hospitals" && <HospitalDirectory />}

        {/* 3. AMBULANCE & EMERGENCY */}
        {activeTab === "ambulance" && (
          <div className="space-y-6">
            {/* Emergency admission guide (unique content formerly inside the DGHS panel) */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                জরুরি ভর্তি গাইড
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="rounded-2xl border border-rose-200/80 dark:border-rose-900/50 bg-rose-50/50 dark:bg-rose-950/20 p-4 space-y-1.5 shadow-sm ring-1 ring-zinc-950/5 dark:ring-white/5">
                  <span className="text-xs font-black text-rose-800 dark:text-rose-300 block">
                    ১. তাৎক্ষণিক জরুরি ট্রায়াজ (২৪/৭)
                  </span>
                  <p className="text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed">
                    সড়ক দুর্ঘটনা, বুকে ব্যথা, স্ট্রোক, শ্বাসকষ্ট বা অগ্নিদগ্ধ রোগীকে সরাসরি জরুরি বিভাগে (Emergency) নিয়ে যান — শুক্রবার বা রাতেও ২৪ ঘণ্টা খোলা থাকে।
                  </p>
                </div>
                <div className="rounded-2xl border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/40 dark:bg-zinc-950/20 p-4 space-y-1.5 shadow-sm ring-1 ring-zinc-950/5 dark:ring-white/5">
                  <span className="text-xs font-black text-zinc-900 dark:text-white block">
                    ২. হাসপাতালে ভর্তি (Admission) নিয়ম
                  </span>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    জরুরি বিভাগের ডিউটি ডাক্তারের ভর্তি স্লিপ নিয়ে অ্যাডমিশন কাউন্টারে ৳১৫-৳৩০ টাকা ফি জমা দিয়ে ওয়ার্ড বা বিশেষায়িত ইউনিটে ভর্তি হতে হয়।
                  </p>
                </div>
                <div className="rounded-2xl border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/40 dark:bg-zinc-950/20 p-4 space-y-1.5 shadow-sm ring-1 ring-zinc-950/5 dark:ring-white/5">
                  <span className="text-xs font-black text-zinc-900 dark:text-white block">
                    ৩. জরুরি রেফারেল ও অ্যাম্বুলেন্স
                  </span>
                  <div className="flex flex-wrap gap-2 pt-1">
                    <Link
                      href="#ambulance-directory"
                      className="px-3 py-1.5 rounded-xl bg-rose-600 text-white text-xs font-bold hover:bg-rose-700 transition-colors"
                    >
                      অ্যাম্বুলেন্স ডিরেক্টরি
                    </Link>
                    <Link
                      href="/blood"
                      className="px-3 py-1.5 rounded-xl bg-zinc-200 dark:bg-zinc-700 text-zinc-900 dark:text-white text-xs font-bold hover:bg-zinc-300 dark:hover:bg-zinc-600 transition-colors"
                    >
                      ব্লাড ব্যাংক
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <div id="ambulance-directory" className="-m-2 scroll-mt-24">
              <AmbulanceDispatchSection full />
            </div>
          </div>
        )}

        {/* 3. MEDICAL TESTS & FEES (Clean International Table) */}
        {activeTab === "tests" && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="relative w-full sm:w-80">
                <Search className="h-4 w-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={testSearch}
                  onChange={(e) => setTestSearch(e.target.value)}
                  placeholder="টেস্ট খুঁজুন (CBC, X-Ray, MRI, Dengue)..."
                  className="w-full pl-11 pr-4 py-2.5 rounded-full border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-xs shadow-sm transition-shadow focus:outline-none focus:border-rose-500 focus:ring-4 focus:ring-rose-500/15"
                />
              </div>
              <span className="text-xs text-zinc-500 font-medium">
                মোট {filteredTests.length}টি টেস্ট প্রদর্শিত হচ্ছে
              </span>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-zinc-200/80 dark:border-zinc-800 shadow-sm max-h-96 overflow-y-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-zinc-50 dark:bg-zinc-800/70 text-[11px] font-bold text-zinc-500 border-b border-zinc-200/80 dark:border-zinc-800 sticky top-0">
                  <tr>
                    <th className="px-4 py-3">পরীক্ষার নাম</th>
                    <th className="px-4 py-3">বিভাগ</th>
                    <th className="px-4 py-3 text-right">সরকারি ফি</th>
                    <th className="px-4 py-3 text-right">বেসরকারি (গড়)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                  {filteredTests.map((t) => (
                    <tr key={t.id} className="odd:bg-white even:bg-zinc-50/60 hover:bg-rose-50/50 dark:odd:bg-transparent dark:even:bg-zinc-800/30 dark:hover:bg-zinc-800/50 transition-colors">
                      <td className="px-4 py-3 font-bold text-zinc-900 dark:text-white">{t.nameBn}</td>
                      <td className="px-4 py-3 text-zinc-500">{t.categoryBn}</td>
                      <td className="px-4 py-3 text-right font-mono font-black text-emerald-700 dark:text-emerald-400">
                        {t.govtFeeBn}
                      </td>
                      <td className="px-4 py-3 text-right font-mono font-semibold text-zinc-600 dark:text-zinc-300">
                        {t.privateFeeBn}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 4. HOSPITAL BED & ICU (Clean International Table) */}
        {activeTab === "beds" && (
          <div className="space-y-4">
          <div className="overflow-x-auto rounded-2xl border border-zinc-200/80 dark:border-zinc-800 shadow-sm">
            <table className="w-full text-left text-xs">
              <thead className="bg-zinc-50 dark:bg-zinc-800/70 text-[11px] font-bold text-zinc-500 border-b border-zinc-200/80 dark:border-zinc-800">
                <tr>
                  <th className="px-4 py-3">শয্যা / ইউনিটের ধরন</th>
                  <th className="px-4 py-3">বিবরণ ও সুবিধা</th>
                  <th className="px-4 py-3 text-right">সরকারি চার্জ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                {GOVT_HOSPITAL_BED_CHARGES.map((bed) => (
                  <tr key={bed.typeBn} className="odd:bg-white even:bg-zinc-50/60 hover:bg-rose-50/50 dark:odd:bg-transparent dark:even:bg-zinc-800/30 dark:hover:bg-zinc-800/50 transition-colors">
                    <td className="px-4 py-3 font-bold text-zinc-900 dark:text-white whitespace-nowrap">
                      {bed.typeBn}
                      <span className="block text-[10px] font-normal text-zinc-400">{bed.subBn}</span>
                    </td>
                    <td className="px-4 py-3 text-zinc-600 dark:text-zinc-300 max-w-md">{bed.notesBn}</td>
                    <td className="px-4 py-3 text-right font-mono font-black text-rose-600 whitespace-nowrap">
                      {bed.rateBn}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Unique notes formerly inside the DGHS panel's bed tab */}
          <div className="rounded-2xl border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/40 dark:bg-zinc-950/20 p-5 space-y-2 shadow-sm ring-1 ring-zinc-950/5 dark:ring-white/5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
              <BedDouble className="h-3.5 w-3.5 text-rose-600" />
              <span>আইসিইউ ও বেড অকুপেন্সি নোট</span>
            </h3>
            <ul className="space-y-1.5 text-xs text-zinc-600 dark:text-zinc-300">
              <li className="flex items-start gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5" />
                <span>ঢাকা মেডিকেল, বিএসএমএমইউ, সোহরাওয়ার্দী, এনআইসিভিডি ও বিভাগীয় মেডিকেল কলেজগুলোতে সেন্ট্রাল অক্সিজেনসহ আইসিইউ সুবিধা রয়েছে।</span>
              </li>
              <li className="flex items-start gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5" />
                <span>মেডিকেল কলেজ ও সদর হাসপাতালে বেডের চাহিদা বেশি — গুরুতর রোগী নিয়ে রওনা হওয়ার আগে স্বাস্থ্য বাতায়ন হটলাইনে (উপরের বাটন) বা সংশ্লিষ্ট হাসপাতালের জরুরি বিভাগে কল করে আইসিইউ/শয্যা খালি আছে কি না জেনে নিন।</span>
              </li>
            </ul>
          </div>
          </div>
        )}

        {/* 5. VACCINATION SCHEDULE */}
        {activeTab === "vaccines" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {VACCINATION_SCHEDULE.map((v) => (
              <div key={v.id} className="rounded-2xl border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/40 dark:bg-zinc-950/20 p-4 space-y-1.5 shadow-sm ring-1 ring-zinc-950/5 dark:ring-white/5 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-black text-zinc-900 dark:text-white">{v.vaccineNameBn}</span>
                  <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 shrink-0">
                    {v.targetAgeBn}
                  </span>
                </div>
                <p className="text-xs text-zinc-600 dark:text-zinc-400">{v.preventsDiseaseBn}</p>
                <div className="text-[11px] text-zinc-500 pt-0.5">
                  {v.doseNumberBn} • {v.centerCategoryBn} ({v.costBn})
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 6. FREE MEDICINES & GOVT BENEFITS */}
        {activeTab === "benefits" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {GOVT_FREE_HEALTH_BENEFITS.map((b) => (
              <div key={b.titleBn} className="rounded-2xl border border-zinc-200/80 dark:border-zinc-800 p-5 space-y-2 shadow-sm ring-1 ring-zinc-950/5 dark:ring-white/5 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-xs sm:text-sm font-black text-zinc-900 dark:text-white leading-snug">{b.titleBn}</h3>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 shrink-0">
                    {b.badgeBn}
                  </span>
                </div>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">{b.descBn}</p>
                <div className="pt-1 flex items-center justify-between text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
                  <span>{b.actionText}</span>
                  {b.portalUrl && (
                    <a href={b.portalUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:underline">
                      <span>পোর্টাল</span><ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
