"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { VACCINATION_SCHEDULE } from "@/lib/citizenGovPulseData";
import {
  MEDICAL_TEST_FEES,
  GOVT_HOSPITAL_BED_CHARGES,
  GOVT_FREE_HEALTH_BENEFITS,
} from "@/lib/healthHubData";
import {
  Activity,
  BedDouble,
  Clock,
  ExternalLink,
  HeartPulse,
  Hospital,
  PhoneCall,
  Pill,
  Search,
  ShieldCheck,
  Stethoscope,
  Syringe,
} from "lucide-react";

type HealthHubTab = "dghs" | "tests" | "beds" | "vaccines" | "benefits";

export default function UnifiedHealthHub() {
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
  const opd = telemetry?.opd;

  const tabs: {
    id: HealthHubTab;
    label: string;
    count?: number;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: "dghs", label: "DGHS লাইভ সিস্টেমস", icon: Activity },
    { id: "tests", label: "মেডিকেল টেস্ট ও ফি", count: MEDICAL_TEST_FEES.length, icon: Stethoscope },
    { id: "beds", label: "হাসপাতাল বেড ও আইসিইউ", count: GOVT_HOSPITAL_BED_CHARGES.length, icon: BedDouble },
    { id: "vaccines", label: "ইপিআই টিকা শিডিউল", count: VACCINATION_SCHEDULE.length, icon: Syringe },
    { id: "benefits", label: "ফ্রি ঔষধ ও সরকারি সহায়তা", count: GOVT_FREE_HEALTH_BENEFITS.length, icon: Pill },
  ];

  return (
    <section className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm overflow-hidden">
      {/* Executive Header + 24/7 Hotlines */}
      <div className="px-6 py-5 sm:px-8 sm:py-6 border-b border-zinc-100 dark:border-zinc-800 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 px-3 py-0.5 text-[11px] font-black text-rose-700 dark:text-rose-300">
              <HeartPulse className="h-3.5 w-3.5" />
              <span>DGHS & জাতীয় স্বাস্থ্যসেবা হাব</span>
            </span>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-bold border ${
                dghs?.portalOnline
                  ? "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800"
                  : "bg-zinc-100 text-zinc-600 border-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:border-zinc-700"
              }`}
            >
              <span className={`h-2 w-2 rounded-full ${dghs?.portalOnline ? "bg-emerald-500 animate-pulse" : "bg-zinc-400"}`} />
              <span>{dghs?.portalOnline ? "dghs.gov.bd অনলাইন" : "২৪/৭ ভেরিফাইড"}</span>
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-white tracking-tight">
            স্বাস্থ্য অধিদপ্তর (DGHS), সরকারি টেস্ট ফি, বেড-আইসিইউ ও টিকা গাইড
          </h2>
          <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
            সরকারি হাসপাতালের ওপিডি কাউন্টার, বেড/আইসিইউ চার্জ, মেডিকেল টেস্ট ফি, ইপিআই টিকা ও ফ্রি ঔষধ সুবিধা একসাথে।
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <a
            href="tel:16263"
            className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white px-3.5 py-2 text-xs font-black transition-colors"
          >
            <PhoneCall className="h-3.5 w-3.5" />
            <span>১৬২৬৩ (স্বাস্থ্য বাতায়ন)</span>
          </a>
          <a
            href="tel:10655"
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-3.5 py-2 text-xs font-black transition-colors"
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>১০৬৫৫ (IEDCR)</span>
          </a>
          <Link
            href="/hospitals"
            className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-700 px-3.5 py-2 text-xs font-bold text-zinc-800 dark:text-zinc-200"
          >
            <Hospital className="h-3.5 w-3.5 text-rose-600" />
            <span>সব হাসপাতাল</span>
          </Link>
        </div>
      </div>

      {/* Segmented Navigation Tabs */}
      <div className="px-6 py-3 sm:px-8 bg-zinc-50/70 dark:bg-zinc-950/50 border-b border-zinc-100 dark:border-zinc-800 flex items-center gap-2 overflow-x-auto no-scrollbar">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-black transition-all shrink-0 cursor-pointer ${
                active
                  ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 shadow-xs"
                  : "bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border border-zinc-200/80 dark:border-zinc-800 hover:border-zinc-300"
              }`}
            >
              <Icon className={`h-3.5 w-3.5 ${active ? "text-rose-400 dark:text-rose-600" : "text-zinc-400"}`} />
              <span>{tab.label}</span>
              {typeof tab.count === "number" && (
                <span
                  className={`text-[10px] font-mono px-1.5 py-0.2 rounded-md ${
                    active ? "bg-white/20 text-white dark:bg-zinc-900/15 dark:text-zinc-900" : "bg-zinc-100 dark:bg-zinc-800 text-zinc-500"
                  }`}
                >
                  {tab.count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Single-Focus Tab Content */}
      <div className="p-6 sm:p-8">
        {/* 1. DGHS LIVE SYSTEMS */}
        {activeTab === "dghs" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-1">
                <span className="text-[11px] font-semibold text-zinc-500 flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5 text-emerald-600" />
                  <span>ওপিডি কাউন্টার (৳১০ টিকিট)</span>
                </span>
                <div className={`text-sm font-black ${opd?.isOpen ? "text-emerald-600" : "text-amber-600"}`}>
                  {opd?.isOpen ? "এখন খোলা আছে" : "রবি–বৃহঃ ৮:০০–২:৩০"}
                </div>
                <p className="text-[11px] text-zinc-500 truncate">{opd?.nextChangeBn || "জরুরি বিভাগ ২৪/৭ খোলা"}</p>
              </div>

              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-1">
                <span className="text-[11px] font-semibold text-zinc-500">জরুরি ও ভর্তি (Admission)</span>
                <div className="text-sm font-black text-rose-600">২৪ ঘণ্টা খোলা</div>
                <p className="text-[11px] text-zinc-500">ট্রায়াজ, ট্রমা, বার্ন ও কার্ডিয়াক</p>
              </div>

              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-1">
                <span className="text-[11px] font-semibold text-zinc-500">DGHS হাসপাতাল কভারেজ</span>
                <div className="text-sm font-black text-zinc-900 dark:text-white">
                  {dghs?.trackedFacilitiesCount || 39}+ বিশেষায়িত ও জেলা হাসপাতাল
                </div>
                <p className="text-[11px] text-zinc-500">কন্ট্রোল: ০২-২২৩৩৮৫৯৩৫</p>
              </div>

              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-1">
                <span className="text-[11px] font-semibold text-zinc-500">ডেঙ্গু ও সংক্রামক রোগ</span>
                <div className="text-sm font-black text-teal-600">IEDCR • ১০৬৫৫</div>
                <p className="text-[11px] text-zinc-500">দৈনিক মনিটরিং ও ডেঙ্গু কর্নার</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {(dghs?.portals || [
                { nameBn: "DGHS মূল পোর্টাল", url: "https://dghs.gov.bd" },
                { nameBn: "DGHS হেলথ ড্যাশবোর্ড", url: "https://dashboard.dghs.gov.bd" },
                { nameBn: "ই-অ্যাপয়েন্টমেন্ট", url: "https://eappointment.dghs.gov.bd" },
                { nameBn: "ফ্যাসিলিটি রেজিস্ট্রি", url: "https://facilityregistry.dghs.gov.bd" },
              ]).map((p: { nameBn: string; url: string }) => (
                <a
                  key={p.url}
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-2 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-800/40 hover:border-rose-400 p-3.5 transition-colors"
                >
                  <div className="min-w-0">
                    <span className="text-xs font-black text-zinc-900 dark:text-white block truncate">{p.nameBn}</span>
                    <span className="text-[11px] text-zinc-500 truncate block">{p.url.replace("https://", "")}</span>
                  </div>
                  <ExternalLink className="h-3.5 w-3.5 text-rose-600 shrink-0" />
                </a>
              ))}
            </div>
          </div>
        )}

        {/* 2. MEDICAL TESTS & FEES */}
        {activeTab === "tests" && (
          <div className="space-y-4">
            <div className="relative max-w-md">
              <Search className="h-4 w-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={testSearch}
                onChange={(e) => setTestSearch(e.target.value)}
                placeholder="টেস্টের নাম লিখুন (যেমন: CBC, X-Ray, MRI, Dengue)..."
                className="w-full pl-10 pr-4 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-rose-500"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 max-h-96 overflow-y-auto pr-1">
              {filteredTests.map((t) => (
                <div key={t.id} className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-2 bg-zinc-50/50 dark:bg-zinc-800/30">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-xs font-black text-zinc-900 dark:text-white leading-snug">{t.nameBn}</h3>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-zinc-200/70 dark:bg-zinc-700 text-zinc-700 dark:text-zinc-200 shrink-0">
                      {t.categoryBn}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs pt-1">
                    <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200/70 dark:border-emerald-900 p-2">
                      <span className="text-[10px] text-emerald-700 dark:text-emerald-300 block">সরকারি ফি</span>
                      <span className="font-mono font-black text-emerald-900 dark:text-emerald-200">{t.govtFeeBn}</span>
                    </div>
                    <div className="rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 p-2">
                      <span className="text-[10px] text-zinc-500 block">বেসরকারি (গড়)</span>
                      <span className="font-mono font-black text-zinc-800 dark:text-zinc-200">{t.privateFeeBn}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 3. HOSPITAL BED & ICU */}
        {activeTab === "beds" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {GOVT_HOSPITAL_BED_CHARGES.map((bed) => (
              <div key={bed.typeBn} className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-2 bg-zinc-50/50 dark:bg-zinc-800/30">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-black text-zinc-900 dark:text-white">{bed.typeBn}</span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${bed.color}`}>{bed.badgeBn}</span>
                </div>
                <div className="font-mono text-sm font-black text-rose-600">{bed.rateBn}</div>
                <p className="text-[11px] text-zinc-600 dark:text-zinc-400 leading-relaxed">{bed.notesBn}</p>
                <p className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">{bed.subBn}</p>
              </div>
            ))}
          </div>
        )}

        {/* 4. VACCINATION SCHEDULE */}
        {activeTab === "vaccines" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {VACCINATION_SCHEDULE.map((v) => (
              <div key={v.id} className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-1.5 bg-zinc-50/50 dark:bg-zinc-800/30">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-black text-zinc-900 dark:text-white">{v.vaccineNameBn}</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                    {v.targetAgeBn}
                  </span>
                </div>
                <p className="text-[11px] text-zinc-600 dark:text-zinc-400">{v.preventsDiseaseBn}</p>
                <div className="text-[11px] font-semibold text-zinc-700 dark:text-zinc-300">
                  ডোজ ও কেন্দ্র: {v.doseNumberBn} • {v.centerCategoryBn} ({v.costBn})
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 5. FREE MEDICINES & GOVT BENEFITS */}
        {activeTab === "benefits" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {GOVT_FREE_HEALTH_BENEFITS.map((b) => (
              <div key={b.titleBn} className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-2 bg-zinc-50/50 dark:bg-zinc-800/30">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-black text-zinc-900 dark:text-white">{b.titleBn}</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-teal-50 text-teal-700 dark:bg-teal-950/60 dark:text-teal-300 shrink-0">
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
