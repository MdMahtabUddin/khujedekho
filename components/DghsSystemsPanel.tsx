"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Activity,
  BedDouble,
  Building2,
  CheckCircle2,
  Clock,
  ExternalLink,
  Hospital,
  PhoneCall,
  ShieldAlert,
  Stethoscope,
  Bug,
} from "lucide-react";

type DghsTabId = "bed" | "opd" | "emergency" | "dengue" | "facilities";

interface DghsSystemsPanelProps {
  externalTelemetry?: any;
  compact?: boolean;
}

const DGHS_TABS: {
  id: DghsTabId;
  labelBn: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "bed", labelBn: "হাসপাতাল বেড ও আইসিইউ", icon: BedDouble },
  { id: "opd", labelBn: "ওপিডি (বহির্বিভাগ)", icon: Stethoscope },
  { id: "emergency", labelBn: "জরুরি বিভাগ ও ভর্তি", icon: ShieldAlert },
  { id: "dengue", labelBn: "ডেঙ্গু ও সংক্রামক রোগ", icon: Bug },
  { id: "facilities", labelBn: "স্বাস্থ্য প্রতিষ্ঠান ও পোর্টাল", icon: Building2 },
];

export default function DghsSystemsPanel({
  externalTelemetry,
  compact = false,
}: DghsSystemsPanelProps) {
  const [activeTab, setActiveTab] = useState<DghsTabId>("bed");
  const [telemetry, setTelemetry] = useState<any>(externalTelemetry || null);

  useEffect(() => {
    if (externalTelemetry) {
      setTelemetry(externalTelemetry);
      return;
    }
    let mounted = true;
    async function load() {
      try {
        const res = await fetch("/api/health-telemetry", { cache: "no-store" });
        if (res.ok && mounted) {
          setTelemetry(await res.json());
        }
      } catch {
        // Fallback handled by default UI labels
      }
    }
    load();
    const timer = setInterval(load, 60 * 60 * 1000);
    return () => {
      mounted = false;
      clearInterval(timer);
    };
  }, [externalTelemetry]);

  const dghs = telemetry?.dghs;
  const opd = telemetry?.opd;

  return (
    <section className="rounded-3xl border border-teal-200/80 dark:border-teal-900/60 bg-white dark:bg-zinc-900 p-5 sm:p-6 shadow-xs space-y-5">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-zinc-100 dark:border-zinc-800 pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 dark:bg-teal-950/70 border border-teal-200 dark:border-teal-800 px-3 py-1 text-[11px] font-black text-teal-800 dark:text-teal-300">
              <Activity className="h-3.5 w-3.5 text-teal-600" />
              <span>DGHS • স্বাস্থ্য অধিদপ্তর সিস্টেমস</span>
            </span>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-bold border ${
                dghs?.portalOnline
                  ? "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800"
                  : "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800"
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  dghs?.portalOnline ? "bg-emerald-500 animate-pulse" : "bg-amber-500"
                }`}
              />
              <span>
                {dghs?.portalOnline ? "dghs.gov.bd অনলাইন" : "লাইভ স্ট্যান্ডার্ড গাইড"}
              </span>
            </span>
          </div>

          <h2 className="text-lg sm:text-xl font-black text-zinc-900 dark:text-white">
            হাসপাতাল বেড, ওপিডি, জরুরি ভর্তি, ডেঙ্গু ও স্বাস্থ্য প্রতিষ্ঠান ড্যাশবোর্ড
          </h2>
          {!compact && (
            <p className="text-xs text-zinc-600 dark:text-zinc-400">
              স্বাস্থ্য অধিদপ্তরের (DGHS) তথ্য কাঠামো অনুযায়ী সরকারি হাসপাতালের শয্যা, বহির্বিভাগ (OPD), জরুরি বিভাগ, ভর্তি প্রক্রিয়া ও নিবন্ধিত স্বাস্থ্য প্রতিষ্ঠানের সমন্বিত তথ্য।
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <a
            href="tel:16263"
            className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white px-3.5 py-2 text-xs font-black transition-colors"
          >
            <PhoneCall className="h-3.5 w-3.5" />
            <span>১৬২৬৩ (স্বাস্থ্য বাতায়ন)</span>
          </a>
          <a
            href="tel:02223385935"
            className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-200 px-3 py-2 text-xs font-bold transition-colors"
          >
            <span>DGHS কন্ট্রোল: ০২-২২৩৩৮৫৯৩৫</span>
          </a>
        </div>
      </div>

      {/* 5 System Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
        {DGHS_TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl text-xs font-black transition-all shrink-0 cursor-pointer ${
                active
                  ? "bg-teal-600 text-white shadow-sm shadow-teal-600/25"
                  : "bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{tab.labelBn}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      {activeTab === "bed" && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-800/50 p-4 space-y-2">
            <span className="text-[11px] font-black text-teal-700 dark:text-teal-300 uppercase">
              সাধারণ ওয়ার্ড ও পেয়িং বেড
            </span>
            <p className="text-sm font-black text-zinc-900 dark:text-white">
              ওয়ার্ড বেড: বিনামূল্যে • পেয়িং বেড: ৳২৫০ – ৳১,০০০/দিন
            </p>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              মেডিকেল কলেজ ও জেলা সদর হাসপাতালে সাধারণ ওয়ার্ডে শয্যা ও ৩ বেলা খাবার সরকারিভাবে বিনামূল্যে প্রদান করা হয়।
            </p>
          </div>

          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-800/50 p-4 space-y-2">
            <span className="text-[11px] font-black text-rose-700 dark:text-rose-300 uppercase">
              আইসিইউ, সিসিইউ ও এনআইসিইউ
            </span>
            <p className="text-sm font-black text-zinc-900 dark:text-white">
              সরকারি আইসিইউ: ৳১,০০০ – ৳৩,৫০০/দিন
            </p>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              ঢাকা মেডিকেল, বিএসএমএমইউ, সোহরাওয়ার্দী, এনআইসিভিডি ও বিভাগীয় মেডিকেল কলেজগুলোতে সেন্ট্রাল অক্সিজেনসহ আইসিইউ সুবিধা রয়েছে।
            </p>
          </div>

          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-800/50 p-4 space-y-2">
            <span className="text-[11px] font-black text-blue-700 dark:text-blue-300 uppercase">
              DGHS বেড অকুপেন্সি (BOR) সূচক
            </span>
            <p className="text-sm font-black text-zinc-900 dark:text-white">
              মেডিকেল কলেজ ও সদর হাসপাতালে চাহিদা বেশি
            </p>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              গুরুতর রোগী নিয়ে রওনা হওয়ার আগে ১৬২৬৩ বা সংশ্লিষ্ট হাসপাতালের জরুরি বিভাগে কল করে আইসিইউ/শয্যা খালি আছে কি না জেনে নিন।
            </p>
          </div>
        </div>
      )}

      {activeTab === "opd" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/60 dark:bg-emerald-950/20 p-4 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-emerald-800 dark:text-emerald-300 flex items-center gap-1.5">
                <Clock className="h-4 w-4" />
                <span>লাইভ ওপিডি কাউন্টার স্ট্যাটাস</span>
              </span>
              <span className="text-[11px] font-mono font-bold text-zinc-500">
                {telemetry?.currentTimeBstBn || "BST"}
              </span>
            </div>
            <p className="text-sm font-black text-zinc-900 dark:text-white">
              {opd?.statusTextBn || "রবি-বৃহস্পতি সকাল ৮:০০ থেকে দুপুর ২:৩০ পর্যন্ত ওপিডি খোলা"}
            </p>
            <p className="text-xs text-zinc-600 dark:text-zinc-400">
              {opd?.nextChangeBn || "সরকারি ওপিডি টিকিটের মূল্য মাত্র ৳১০ (বিশেষায়িত হাসপাতালে ৳১০-৳৩০)।"}
            </p>
          </div>

          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-800/50 p-4 space-y-2">
            <span className="text-xs font-black text-zinc-900 dark:text-white block">
              বহির্বিভাগে (OPD) যেসব সেবা পাবেন:
            </span>
            <ul className="space-y-1 text-xs text-zinc-600 dark:text-zinc-300">
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                <span>মেডিসিন, সার্জারি, শিশু, গাইনি, চক্ষু, নাক-কান-গলা ও অর্থোপেডিকস</span>
              </li>
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                <span>সরকারি ডায়াগনস্টিক ল্যাবে স্বল্পমূল্যে রক্ত, এক্স-রে ও ইসিজি পরীক্ষা</span>
              </li>
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                <span>ডাক্তারের প্রেসক্রিপশন অনুযায়ী আউটডোর ফার্মেসি থেকে ফ্রি ঔষধ</span>
              </li>
            </ul>
          </div>
        </div>
      )}

      {activeTab === "emergency" && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-2xl border border-rose-200 dark:border-rose-900/60 bg-rose-50/50 dark:bg-rose-950/20 p-4 space-y-2">
            <span className="text-xs font-black text-rose-800 dark:text-rose-300 block">
              ১. তাৎক্ষণিক জরুরি ট্রায়াজ (২৪/৭)
            </span>
            <p className="text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed">
              সড়ক দুর্ঘটনা, বুকে ব্যথা, স্ট্রোক, শ্বাসকষ্ট বা অগ্নিদগ্ধ রোগীকে সরাসরি জরুরি বিভাগে (Emergency) নিয়ে যান — শুক্রবার বা রাতেও ২৪ ঘণ্টা খোলা থাকে।
            </p>
          </div>

          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-800/50 p-4 space-y-2">
            <span className="text-xs font-black text-zinc-900 dark:text-white block">
              ২. হাসপাতালে ভর্তি (Admission) নিয়ম
            </span>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              জরুরি বিভাগের ডিউটি ডাক্তারের ভর্তি স্লিপ নিয়ে অ্যাডমিশন কাউন্টারে ৳১৫-৳৩০ টাকা ফি জমা দিয়ে ওয়ার্ড বা বিশেষায়িত ইউনিটে ভর্তি হতে হয়।
            </p>
          </div>

          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-800/50 p-4 space-y-2">
            <span className="text-xs font-black text-zinc-900 dark:text-white block">
              ৩. জরুরি রেফারেল ও অ্যাম্বুলেন্স
            </span>
            <div className="flex flex-wrap gap-2 pt-1">
              <Link
                href="/health_info"
                className="px-3 py-1.5 rounded-xl bg-rose-600 text-white text-xs font-bold hover:bg-rose-700 transition-colors"
              >
                🚑 অ্যাম্বুলেন্স ডিরেক্টরি
              </Link>
              <Link
                href="/blood"
                className="px-3 py-1.5 rounded-xl bg-zinc-200 dark:bg-zinc-700 text-zinc-900 dark:text-white text-xs font-bold hover:bg-zinc-300 dark:hover:bg-zinc-600 transition-colors"
              >
                🩸 ব্লাড ব্যাংক
              </Link>
            </div>
          </div>
        </div>
      )}

      {activeTab === "dengue" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/50 dark:bg-amber-950/20 p-4 space-y-2">
            <span className="text-xs font-black text-amber-800 dark:text-amber-300 block">
              DGHS ডেঙ্গু ও সংক্রামক রোগ মনিটরিং
            </span>
            <p className="text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed">
              জ্বরের সাথে তীব্র মাথা/চোখে ব্যথা, পেট ব্যথা, বমি বা রক্তক্ষরণ হলে দেরি না করে নিকটস্থ সরকারি হাসপাতালের ডেঙ্গু কর্নারে NS1/CBC পরীক্ষা করান। সরকারি হাসপাতালে ডেঙ্গু পরীক্ষা ও ফ্লুইড সাপোর্ট স্বল্পমূল্যে/বিনামূল্যে পাওয়া যায়।
            </p>
          </div>

          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-800/50 p-4 space-y-2">
            <span className="text-xs font-black text-zinc-900 dark:text-white block">
              রোগ নিয়ন্ত্রণ কন্ট্রোল রুম ও হটলাইন
            </span>
            <div className="flex flex-wrap gap-2 pt-1">
              <a
                href="tel:10655"
                className="px-3 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-black hover:bg-emerald-700 transition-colors"
              >
                📞 IEDCR: ১০৬৫৫
              </a>
              <a
                href="tel:16263"
                className="px-3 py-1.5 rounded-xl bg-teal-600 text-white text-xs font-black hover:bg-teal-700 transition-colors"
              >
                📞 স্বাস্থ্য বাতায়ন: ১৬২৬৩
              </a>
            </div>
          </div>
        </div>
      )}

      {activeTab === "facilities" && (
        <div className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {(dghs?.portals || [
              { nameBn: "DGHS মূল পোর্টাল", url: "https://dghs.gov.bd" },
              { nameBn: "DGHS হেলথ ড্যাশবোর্ড", url: "https://dashboard.dghs.gov.bd" },
              { nameBn: "ফ্যাসিলিটি রেজিস্ট্রি", url: "https://facilityregistry.dghs.gov.bd" },
              { nameBn: "HRM ও জনবল পোর্টাল", url: "https://hrm.dghs.gov.bd" },
            ]).map((portal: { nameBn: string; url: string }) => (
              <a
                key={portal.url}
                href={portal.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-2 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800/60 hover:border-teal-400 dark:hover:border-teal-600 p-3.5 transition-all"
              >
                <div className="min-w-0">
                  <span className="text-xs font-black text-zinc-900 dark:text-white block truncate">
                    {portal.nameBn}
                  </span>
                  <span className="text-[11px] text-zinc-500 truncate block">
                    {portal.url.replace("https://", "")}
                  </span>
                </div>
                <ExternalLink className="h-4 w-4 text-teal-600 shrink-0" />
              </a>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
            <span className="text-zinc-500">
              ঢাকা, চট্টগ্রাম ও সিলেট বিভাগের{" "}
              <strong className="text-zinc-800 dark:text-zinc-200">
                {dghs?.trackedFacilitiesCount || 39}+
              </strong>{" "}
              প্রধান সরকারি মেডিকেল ও জেলা সদর হাসপাতাল তালিকাভুক্ত।
            </span>
            <Link
              href="/health_info"
              className="inline-flex items-center gap-1.5 font-black text-teal-700 dark:text-teal-300 hover:underline"
            >
              <Hospital className="h-3.5 w-3.5" />
              <span>সব সরকারি হাসপাতাল ডিরেক্টরি দেখুন →</span>
            </Link>
          </div>
        </div>
      )}
    </section>
  );
}
