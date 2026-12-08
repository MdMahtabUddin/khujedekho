"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Activity,
  BarChart3,
  ExternalLink,
  FileSpreadsheet,
  Hospital,
  MapPin,
  PhoneCall,
  RefreshCw,
  Search,
  Waves,
  Wind,
} from "lucide-react";

type OpenDataTab = "dghs" | "aqi" | "ffwc" | "economics" | "geo" | "tender";

const DIVISIONS = [
  { id: "dhaka", labelBn: "ঢাকা" },
  { id: "chattogram", labelBn: "চট্টগ্রাম" },
  { id: "rajshahi", labelBn: "রাজশাহী" },
  { id: "khulna", labelBn: "খুলনা" },
  { id: "barishal", labelBn: "বরিশাল" },
  { id: "sylhet", labelBn: "সিলেট" },
  { id: "rangpur", labelBn: "রংপুর" },
  { id: "mymensingh", labelBn: "ময়মনসিংহ" },
];

function getAqiBadge(aqi: number | null) {
  if (aqi == null) return { label: "N/A", cls: "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300" };
  if (aqi <= 50) return { label: "ভালো", cls: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300" };
  if (aqi <= 100) return { label: "সহনীয়", cls: "bg-lime-50 text-lime-700 dark:bg-lime-950/60 dark:text-lime-300" };
  if (aqi <= 150) return { label: "সতর্কতা", cls: "bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300" };
  return { label: "অস্বাস্থ্যকর", cls: "bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300" };
}

export default function BdOpenDataHub() {
  const [activeTab, setActiveTab] = useState<OpenDataTab>("dghs");
  const [division, setDivision] = useState("dhaka");
  const [districtSearch, setDistrictSearch] = useState("");
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async (div: string) => {
    try {
      setLoading(true);
      const res = await fetch(`/api/bd-open-data?division=${encodeURIComponent(div)}`, {
        cache: "no-store",
      });
      if (res.ok) {
        setData(await res.json());
      }
    } catch {
      // Keep previous state on transient network error
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load(division);
  }, [division, load]);

  const dghs = data?.dghs;
  const aqi = data?.aqiBmd;
  const ffwc = data?.ffwc;
  const econ = data?.economics;
  const geo = data?.geo;
  const tender = data?.tender;

  const filteredDistricts = useMemo(() => {
    const list = geo?.districts || [];
    const q = districtSearch.trim().toLowerCase();
    if (!q) return list;
    return list.filter(
      (d: any) =>
        d.district.toLowerCase().includes(q) ||
        d.districtbn.toLowerCase().includes(q) ||
        d.upazillas.some((u: string) => u.toLowerCase().includes(q))
    );
  }, [geo, districtSearch]);

  const tabs: {
    id: OpenDataTab;
    label: string;
    sub: string;
    online?: boolean;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: "dghs", label: "DGHS স্বাস্থ্য", sub: "বেড, ওপিডি ও জরুরি", online: dghs?.portalOnline, icon: Activity },
    { id: "aqi", label: "AQI ও BMD", sub: "বায়ুমান ও আবহাওয়া", online: aqi?.bmdPortalOnline, icon: Wind },
    { id: "ffwc", label: "FFWC বন্যা", sub: "নদ-নদীর প্রবাহ", online: ffwc?.ffwcPortalOnline, icon: Waves },
    { id: "economics", label: "BBS অর্থনীতি", sub: "জিডিপি ও মূল্যস্ফীতি", online: Boolean(econ?.gdpGrowthPct?.value), icon: BarChart3 },
    { id: "geo", label: "জেলা ও উপজেলা", sub: "৮ বিভাগ ওপেন ডেটা", online: Boolean(geo?.districts?.length), icon: MapPin },
    { id: "tender", label: "BPPA টেন্ডার", sub: "সরকারি ই-জিপি", online: Boolean(tender?.bppaOnline || tender?.eprocureOnline), icon: FileSpreadsheet },
  ];

  return (
    <section className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm overflow-hidden">
      {/* Top Executive Header */}
      <div className="px-6 py-5 sm:px-8 sm:py-6 border-b border-zinc-100 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Bangladesh National Open Data Hub
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black tracking-tight text-zinc-900 dark:text-white">
            বাংলাদেশ লাইভ সরকারি ও ওপেন ডেটা পোর্টাল
          </h2>
          <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
            DGHS, AQI/BMD, FFWC, BBS অর্থনীতি, জেলা-উপজেলা ও BPPA টেন্ডার — প্রতিটি বিভাগ আলাদা ট্যাবে সাজানো।
          </p>
        </div>

        <button
          type="button"
          onClick={() => load(division)}
          disabled={loading}
          className="inline-flex items-center gap-2 self-start sm:self-auto rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-700 px-4 py-2 text-xs font-bold text-zinc-800 dark:text-zinc-200 transition-colors cursor-pointer disabled:opacity-60"
        >
          <RefreshCw className={`h-3.5 w-3.5 text-emerald-600 ${loading ? "animate-spin" : ""}`} />
          <span>{loading ? "আপডেট হচ্ছে..." : "লাইভ রিফ্রেশ"}</span>
        </button>
      </div>

      {/* Clean Segmented Navigation Tabs */}
      <div className="px-6 py-3 sm:px-8 bg-zinc-50/70 dark:bg-zinc-950/50 border-b border-zinc-100 dark:border-zinc-800">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`text-left rounded-2xl p-3 border transition-all cursor-pointer ${
                  active
                    ? "bg-zinc-900 text-white border-zinc-900 dark:bg-white dark:text-zinc-900 dark:border-white shadow-sm"
                    : "bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border-zinc-200/80 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700"
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <Icon className={`h-4 w-4 ${active ? "text-emerald-400 dark:text-emerald-600" : "text-zinc-400"}`} />
                  <span
                    className={`h-2 w-2 rounded-full ${
                      tab.online ? "bg-emerald-500" : "bg-zinc-300 dark:bg-zinc-700"
                    }`}
                  />
                </div>
                <div className="text-xs font-black truncate">{tab.label}</div>
                <div className={`text-[11px] truncate ${active ? "text-zinc-300 dark:text-zinc-600" : "text-zinc-400"}`}>
                  {tab.sub}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Focused Single-Tab Workspace */}
      <div className="p-6 sm:p-8">
        {/* 1. DGHS HEALTH */}
        {activeTab === "dghs" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-1">
                <span className="text-[11px] font-semibold text-zinc-500">DGHS পোর্টাল</span>
                <div className="text-lg font-black text-emerald-600">
                  {dghs?.portalOnline ? "অনলাইন (সক্রিয়)" : "স্ট্যান্ডার্ড গাইড"}
                </div>
                <span className="text-[11px] text-zinc-400">dghs.gov.bd</span>
              </div>
              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-1">
                <span className="text-[11px] font-semibold text-zinc-500">তালিকাভুক্ত হাসপাতাল</span>
                <div className="text-lg font-black tabular-nums text-zinc-900 dark:text-white">
                  {dghs?.trackedHospitals ?? 39}+ টি
                </div>
                <span className="text-[11px] text-zinc-400">মেডিকেল কলেজ ও জেলা সদর</span>
              </div>
              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-1">
                <span className="text-[11px] font-semibold text-zinc-500">বহির্বিভাগ (OPD)</span>
                <div className={`text-lg font-black ${dghs?.isOpdOpen ? "text-emerald-600" : "text-amber-600"}`}>
                  {dghs?.isOpdOpen ? "কাউন্টার খোলা" : "কাউন্টার বন্ধ"}
                </div>
                <span className="text-[11px] text-zinc-400">{dghs?.opdHoursBn || "সকাল ৮:০০ – দুপুর ২:৩০"}</span>
              </div>
              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-1">
                <span className="text-[11px] font-semibold text-zinc-500">জরুরি ও ভর্তি</span>
                <div className="text-lg font-black text-rose-600">২৪/৭ খোলা</div>
                <span className="text-[11px] text-zinc-400">হেল্পলাইন: ১৬২৬৩</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="rounded-2xl bg-zinc-50 dark:bg-zinc-800/40 border border-zinc-200/80 dark:border-zinc-800 p-5 space-y-3">
                <h3 className="text-sm font-black text-zinc-900 dark:text-white">
                  হাসপাতাল শয্যা, ওপিডি ও জরুরি ভর্তি তথ্য
                </h3>
                <ul className="space-y-2 text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                  <li>• <strong>সাধারণ ওয়ার্ড বেড:</strong> সরকারি মেডিকেল ও জেলা হাসপাতালে বিনামূল্যে (পেয়িং বেড ৳২৫০–৳১,০০০)।</li>
                  <li>• <strong>আইসিইউ / সিসিইউ:</strong> সরকারি ফি ৳১,০০০–৳৩,৫০০/দিন (যাওয়ার আগে ১৬২৬৩-এ কল করুন)।</li>
                  <li>• <strong>ডেঙ্গু কর্নার ও ভর্তি:</strong> জরুরি বিভাগে ২৪ ঘণ্টা ট্রায়াজ, NS1/CBC পরীক্ষা ও ফ্লুইড সাপোর্ট।</li>
                </ul>
              </div>

              <div className="rounded-2xl bg-zinc-50 dark:bg-zinc-800/40 border border-zinc-200/80 dark:border-zinc-800 p-5 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-black text-zinc-900 dark:text-white">
                      লাইভ DGHS সিস্টেমস ও পোর্টাল (dghs.gov.bd)
                    </h3>
                    {dghs?.eAppointmentOnline && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                        ই-অ্যাপয়েন্টমেন্ট লাইভ
                      </span>
                    )}
                  </div>
                  <div className="space-y-1.5 max-h-44 overflow-y-auto pr-1">
                    {(dghs?.liveSystems?.length ? dghs.liveSystems : [
                      { title: "DGHS মূল পোর্টাল (dghs.gov.bd)", url: "https://dghs.gov.bd" },
                      { title: "DGHS হেলথ ড্যাশবোর্ড", url: "https://dashboard.dghs.gov.bd" },
                      { title: "ফ্যাসিলিটি রেজিস্ট্রি", url: "https://facilityregistry.dghs.gov.bd" },
                    ]).map((sys: { title: string; url: string }) => (
                      <a
                        key={sys.url}
                        href={sys.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between gap-2 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 px-3 py-2 text-xs font-bold hover:border-teal-500 transition-colors"
                      >
                        <span className="truncate text-zinc-800 dark:text-zinc-200">{sys.title}</span>
                        <ExternalLink className="h-3.5 w-3.5 text-teal-600 shrink-0" />
                      </a>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <Link href="/health_info" className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 text-xs font-black">
                    <Hospital className="h-3.5 w-3.5" />
                    <span>সকল সরকারি হাসপাতাল দেখুন</span>
                  </Link>
                  <a href="tel:16263" className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-300 dark:border-zinc-700 px-3.5 py-2 text-xs font-bold">
                    <PhoneCall className="h-3.5 w-3.5 text-emerald-600" />
                    <span>কল ১৬২৬৩</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 2. AQI & BMD */}
        {activeTab === "aqi" && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/40 border border-zinc-200/80 dark:border-zinc-800 p-5">
              <div>
                <span className="text-xs font-bold text-zinc-500">ঢাকা লাইভ বায়ুমান (US AQI) ও আবহাওয়া</span>
                <div className="flex items-baseline gap-3 mt-1">
                  <span className="text-3xl font-black tabular-nums text-zinc-900 dark:text-white">
                    {aqi?.dhakaAqi ?? "--"}
                  </span>
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${getAqiBadge(aqi?.dhakaAqi).cls}`}>
                    {getAqiBadge(aqi?.dhakaAqi).label}
                  </span>
                  <span className="text-sm font-bold text-zinc-600 dark:text-zinc-300">
                    • {aqi?.tempC != null ? `${aqi.tempC}°C` : "--"} • PM2.5: {aqi?.pm25 ?? "--"}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Link href="/weather-aqi" className="rounded-xl bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 text-xs font-black">
                  পূর্ণাঙ্গ আবহাওয়া ও AQI
                </Link>
                <a href="https://bmd.gov.bd" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-xl border border-zinc-300 dark:border-zinc-700 px-3.5 py-2 text-xs font-bold">
                  <span>BMD পোর্টাল</span><ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              {(aqi?.divisions || []).map((d: any) => {
                const badge = getAqiBadge(d.aqi);
                return (
                  <div key={d.id} className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black text-zinc-900 dark:text-white">{d.nameBn}</span>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${badge.cls}`}>{badge.label}</span>
                    </div>
                    <div className="text-2xl font-black tabular-nums text-zinc-900 dark:text-white">
                      {d.aqi ?? "--"} <span className="text-[11px] font-semibold text-zinc-400">AQI</span>
                    </div>
                    <div className="text-[11px] text-zinc-500 flex items-center justify-between">
                      <span>তাপমাত্রা: {d.tempC != null ? `${d.tempC}°C` : "--"}</span>
                      <span>PM2.5: {d.pm25 ?? "--"}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* 3. FFWC FLOOD & RIVERS */}
        {activeTab === "ffwc" && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-black text-zinc-900 dark:text-white">
                  প্রধান নদ-নদীর লাইভ পানি প্রবাহ (River Discharge)
                </h3>
                <p className="text-xs text-zinc-500">উৎস: Open-Meteo Flood Telemetry & FFWC Bangladesh</p>
              </div>
              <a href="https://www.ffwc.gov.bd" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white px-4 py-2 text-xs font-black">
                <span>ffwc.gov.bd</span><ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {(ffwc?.basins || []).map((b: any) => (
                <div key={b.id} className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-2">
                  <span className="text-xs font-black text-zinc-800 dark:text-zinc-200 block">{b.nameBn}</span>
                  <div className="text-2xl font-black tabular-nums text-cyan-600 dark:text-cyan-400">
                    {b.todayDischarge != null ? b.todayDischarge : "--"}{" "}
                    <span className="text-xs font-semibold text-zinc-400">m³/s</span>
                  </div>
                  <div className="text-[11px] text-zinc-500">
                    ৩ দিনের পূর্বাভাস: {(b.forecast || []).map((v: number) => `${v}`).join(" → ") || "--"}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 4. BBS / WORLD BANK ECONOMICS */}
        {activeTab === "economics" && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-black text-zinc-900 dark:text-white">
                  বাংলাদেশ সামষ্টিক অর্থনৈতিক সূচক (BBS / World Bank Open Data)
                </h3>
                <p className="text-xs text-zinc-500">লাইভ অফিসিয়াল ইন্ডিকেটর ডেটা</p>
              </div>
              <a href="https://bbs.gov.bd" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 text-xs font-black">
                <span>bbs.gov.bd</span><ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-1">
                <span className="text-xs font-semibold text-zinc-500">জিডিপি প্রবৃদ্ধি</span>
                <div className="text-3xl font-black tabular-nums text-emerald-600">
                  {econ?.gdpGrowthPct?.value != null ? `${econ.gdpGrowthPct.value.toFixed(2)}%` : "--"}
                </div>
                <span className="text-[11px] text-zinc-400">সাল: {econ?.gdpGrowthPct?.year || "-"}</span>
              </div>
              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-1">
                <span className="text-xs font-semibold text-zinc-500">মূল্যস্ফীতি (CPI)</span>
                <div className="text-3xl font-black tabular-nums text-rose-600">
                  {econ?.inflationPct?.value != null ? `${econ.inflationPct.value.toFixed(2)}%` : "--"}
                </div>
                <span className="text-[11px] text-zinc-400">সাল: {econ?.inflationPct?.year || "-"}</span>
              </div>
              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-1">
                <span className="text-xs font-semibold text-zinc-500">মাথাপিছু জিডিপি</span>
                <div className="text-3xl font-black tabular-nums text-zinc-900 dark:text-white">
                  {econ?.gdpPerCapitaUsd?.value != null ? `$${Math.round(econ.gdpPerCapitaUsd.value).toLocaleString()}` : "--"}
                </div>
                <span className="text-[11px] text-zinc-400">সাল: {econ?.gdpPerCapitaUsd?.year || "-"}</span>
              </div>
              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-1">
                <span className="text-xs font-semibold text-zinc-500">মোট জনসংখ্যা</span>
                <div className="text-3xl font-black tabular-nums text-blue-600">
                  {econ?.population?.value != null ? `${(econ.population.value / 1e6).toFixed(1)}M` : "--"}
                </div>
                <span className="text-[11px] text-zinc-400">সাল: {econ?.population?.year || "-"}</span>
              </div>
            </div>
          </div>
        )}

        {/* 5. DISTRICT / UPAZILA OPEN DATA */}
        {activeTab === "geo" && (
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2 flex-wrap">
                {DIVISIONS.map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => setDivision(d.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                      division === d.id
                        ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900"
                        : "bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700"
                    }`}
                  >
                    {d.labelBn}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <div className="relative flex-1 sm:w-56">
                  <Search className="h-3.5 w-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={districtSearch}
                    onChange={(e) => setDistrictSearch(e.target.value)}
                    placeholder="জেলা বা উপজেলা খুঁজুন..."
                    className="w-full pl-9 pr-3 py-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-xs focus:outline-none focus:ring-2 focus:ring-zinc-400"
                  />
                </div>
                <Link
                  href="/post-codes"
                  className="inline-flex items-center gap-1 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 text-xs font-black shrink-0"
                >
                  <span>পোস্ট কোড ও প্রসিদ্ধ থানা →</span>
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-h-96 overflow-y-auto pr-1">
              {filteredDistricts.map((d: any) => (
                <div key={d.district} className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-black text-zinc-900 dark:text-white">
                      {d.districtbn} <span className="text-xs font-normal text-zinc-500">({d.district})</span>
                    </span>
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300">
                      {d.upazillas.length} টি
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {d.upazillas.map((u: string) => (
                      <span key={u} className="text-[11px] px-2 py-0.5 rounded-lg bg-zinc-50 dark:bg-zinc-800/70 border border-zinc-200/70 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300">
                        {u}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 6. GOVT TENDER (BPPA / e-GP) */}
        {activeTab === "tender" && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-black text-zinc-900 dark:text-white">
                      BPPA (বাংলাদেশ পাবলিক প্রকিউরমেন্ট অথরিটি)
                    </span>
                    <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${tender?.bppaOnline ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300" : "bg-zinc-100 text-zinc-600"}`}>
                      {tender?.bppaOnline ? "পোর্টাল অনলাইন" : "যাচাইকৃত"}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    সরকারি ক্রয় নীতিমালা (PPR), প্রজ্ঞাপন, সার্কুলার ও অফিসিয়াল নোটিশ সরাসরি BPPA পোর্টালে দেখুন।
                  </p>
                </div>
                <a href="https://bppa.gov.bd" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 px-4 py-2.5 text-xs font-black">
                  <span>bppa.gov.bd খুলুন</span><ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-black text-zinc-900 dark:text-white">
                      e-GP (ইলেকট্রনিক গভর্নমেন্ট প্রকিউরমেন্ট)
                    </span>
                    <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${tender?.eprocureOnline ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300" : "bg-zinc-100 text-zinc-600"}`}>
                      {tender?.eprocureOnline ? "পোর্টাল অনলাইন" : "যাচাইকৃত"}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    সকল সরকারি মন্ত্রণালয়, এলজিইডি, সড়ক ও জনপথ এবং অন্যান্য সংস্থার চলমান লাইভ দরপত্র (Tender) সার্চ করুন।
                  </p>
                </div>
                <a href="https://www.eprocure.gov.bd" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2.5 text-xs font-black">
                  <span>eprocure.gov.bd (লাইভ টেন্ডার)</span><ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Live BPPA Notices / Circulars Feed */}
            {Array.isArray(tender?.liveNotices) && tender.liveNotices.length > 0 && (
              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-800/40 p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-black text-zinc-900 dark:text-white">
                    সর্বশেষ লাইভ BPPA বিজ্ঞপ্তি ও টেন্ডার আপডেট
                  </h3>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                    LIVE • bppa.gov.bd
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {tender.liveNotices.map((item: { title: string; url: string }) => (
                    <a
                      key={item.url}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-2 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 px-3.5 py-2.5 text-xs font-bold hover:border-emerald-500 transition-colors"
                    >
                      <span className="truncate text-zinc-800 dark:text-zinc-200">{item.title}</span>
                      <ExternalLink className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
