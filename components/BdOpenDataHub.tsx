"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Wind,
  Waves,
  BarChart3,
  MapPin,
  FileSpreadsheet,
  ExternalLink,
  RefreshCw,
  CloudSun,
} from "lucide-react";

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

export default function BdOpenDataHub() {
  const [division, setDivision] = useState("dhaka");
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
      // Keep previous data on transient error
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load(division);
  }, [division, load]);

  const aqi = data?.aqiBmd;
  const ffwc = data?.ffwc;
  const econ = data?.economics;
  const geo = data?.geo;
  const tender = data?.tender;

  return (
    <section className="rounded-3xl border border-sky-200 dark:border-sky-900/60 bg-white dark:bg-zinc-900 p-6 shadow-xs space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-100 dark:border-zinc-800 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800 px-3 py-0.5 text-[11px] font-black text-sky-800 dark:text-sky-300">
            LIVE OPEN DATA APIs
          </span>
          <h2 className="text-lg sm:text-xl font-black text-zinc-900 dark:text-white mt-1">
            ৫. AQI, BMD, FFWC বন্যা, BBS অর্থনীতি, জেলা/উপজেলা ও BPPA সরকারি টেন্ডার (লাইভ API)
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Open-Meteo (AQI/Flood), BMD, World Bank/BBS Open Data, bdapis.com এবং BPPA/e-GP পোর্টাল থেকে রিয়েল-টাইম লাইভ ডেটা।
          </p>
        </div>

        <button
          type="button"
          onClick={() => load(division)}
          disabled={loading}
          className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-700 px-3.5 py-2 text-xs font-bold text-zinc-800 dark:text-zinc-200 cursor-pointer shrink-0"
        >
          <RefreshCw className={`h-3.5 w-3.5 text-sky-600 ${loading ? "animate-spin" : ""}`} />
          <span>{loading ? "লোড হচ্ছে..." : "লাইভ রিফ্রেশ"}</span>
        </button>
      </div>

      {/* Top 3 Live Cards: AQI+BMD, FFWC Flood, Govt Tender BPPA */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* 1. AQI & BMD */}
        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-800/40 p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-black text-sky-700 dark:text-sky-300">
              <Wind className="h-4 w-4" />
              <span>AQI ও আবহাওয়া (BMD / Open-Meteo)</span>
            </span>
            <span
              className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                aqi?.bmdPortalOnline
                  ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                  : "bg-zinc-200 text-zinc-700 dark:bg-zinc-700 dark:text-zinc-300"
              }`}
            >
              {aqi?.bmdPortalOnline ? "BMD অনলাইন" : "সেন্সর লাইভ"}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="rounded-xl bg-white dark:bg-zinc-900 p-2 border border-zinc-200/80 dark:border-zinc-700">
              <span className="text-[10px] text-zinc-500 block">ঢাকা AQI</span>
              <span className="text-base font-black font-mono text-amber-600">
                {aqi?.dhakaAqi ?? "--"}
              </span>
            </div>
            <div className="rounded-xl bg-white dark:bg-zinc-900 p-2 border border-zinc-200/80 dark:border-zinc-700">
              <span className="text-[10px] text-zinc-500 block">PM2.5</span>
              <span className="text-base font-black font-mono text-zinc-900 dark:text-white">
                {aqi?.pm25 ?? "--"}
              </span>
            </div>
            <div className="rounded-xl bg-white dark:bg-zinc-900 p-2 border border-zinc-200/80 dark:border-zinc-700">
              <span className="text-[10px] text-zinc-500 block">তাপমাত্রা</span>
              <span className="text-base font-black font-mono text-sky-600">
                {aqi?.tempC != null ? `${aqi.tempC}°C` : "--"}
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] pt-1">
            <Link href="/weather-aqi" className="font-bold text-sky-700 dark:text-sky-300 hover:underline flex items-center gap-1">
              <CloudSun className="h-3.5 w-3.5" />
              <span>৮ বিভাগীয় AQI দেখুন</span>
            </Link>
            <a
              href={aqi?.bmdUrl || "https://bmd.gov.bd"}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-zinc-600 dark:text-zinc-300 hover:underline inline-flex items-center gap-1"
            >
              <span>bmd.gov.bd</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>

        {/* 2. FFWC Flood & River Discharge */}
        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-800/40 p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-black text-cyan-700 dark:text-cyan-300">
              <Waves className="h-4 w-4" />
              <span>FFWC বন্যা ও নদ-নদী প্রবাহ</span>
            </span>
            <span
              className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                ffwc?.ffwcPortalOnline
                  ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                  : "bg-zinc-200 text-zinc-700"
              }`}
            >
              {ffwc?.ffwcPortalOnline ? "FFWC অনলাইন" : "লাইভ"}
            </span>
          </div>

          <div className="space-y-1.5 text-xs">
            {(ffwc?.basins || []).map((b: any) => (
              <div
                key={b.id}
                className="flex items-center justify-between rounded-xl bg-white dark:bg-zinc-900 px-2.5 py-1.5 border border-zinc-200/80 dark:border-zinc-700"
              >
                <span className="font-semibold text-zinc-700 dark:text-zinc-300 truncate">
                  {b.nameBn}
                </span>
                <span className="font-mono font-black text-cyan-700 dark:text-cyan-300 shrink-0">
                  {b.todayDischarge != null ? `${b.todayDischarge} m³/s` : "--"}
                </span>
              </div>
            ))}
          </div>

          <a
            href={ffwc?.ffwcUrl || "https://www.ffwc.gov.bd"}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[11px] font-bold text-cyan-700 dark:text-cyan-300 hover:underline inline-flex items-center gap-1"
          >
            <span>ffwc.gov.bd (বন্যা পূর্বাভাস কেন্দ্র)</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>

        {/* 3. Govt Tender (BPPA / e-GP) */}
        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-800/40 p-4 space-y-3 flex flex-col justify-between">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-black text-violet-700 dark:text-violet-300">
                <FileSpreadsheet className="h-4 w-4" />
                <span>সরকারি টেন্ডার (BPPA / e-GP)</span>
              </span>
              <span
                className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                  tender?.bppaOnline || tender?.eprocureOnline
                    ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                    : "bg-zinc-200 text-zinc-700"
                }`}
              >
                {tender?.bppaOnline || tender?.eprocureOnline ? "পোর্টাল সক্রিয়" : "যাচাই হচ্ছে"}
              </span>
            </div>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              বাংলাদেশ পাবলিক প্রকিউরমেন্ট অথরিটি (BPPA) ও ই-জিপি (e-GP) পোর্টালে চলমান সকল সরকারি দরপত্র, নীতিমালা ও বিজ্ঞপ্তি সরাসরি দেখুন।
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-2">
            <a
              href={tender?.bppaUrl || "https://bppa.gov.bd"}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1 rounded-xl bg-violet-600 hover:bg-violet-700 text-white px-3 py-2 text-xs font-black transition-colors"
            >
              <span>BPPA পোর্টাল</span>
              <ExternalLink className="h-3 w-3" />
            </a>
            <a
              href={tender?.eprocureUrl || "https://www.eprocure.gov.bd"}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1 rounded-xl border border-violet-300 dark:border-violet-800 bg-white dark:bg-zinc-900 hover:bg-violet-50 dark:hover:bg-violet-950/50 text-violet-700 dark:text-violet-300 px-3 py-2 text-xs font-black transition-colors"
            >
              <span>e-GP টেন্ডার</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom 2 Cards: Economic Statistics (BBS/World Bank) & District/Upazila Open Data */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* 4. Economic Statistics (BBS / World Bank Open Data) */}
        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-800/40 p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-black text-emerald-700 dark:text-emerald-300">
              <BarChart3 className="h-4 w-4" />
              <span>অর্থনৈতিক পরিসংখ্যান (BBS / World Bank Open Data)</span>
            </span>
            <a
              href={econ?.bbsUrl || "https://bbs.gov.bd"}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] font-bold text-emerald-700 dark:text-emerald-300 hover:underline inline-flex items-center gap-1"
            >
              <span>bbs.gov.bd</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <div className="rounded-xl bg-white dark:bg-zinc-900 p-3 border border-zinc-200/80 dark:border-zinc-700">
              <span className="text-[10px] text-zinc-500 block">জিডিপি প্রবৃদ্ধি</span>
              <span className="text-base font-black font-mono text-emerald-600">
                {econ?.gdpGrowthPct?.value != null ? `${econ.gdpGrowthPct.value.toFixed(2)}%` : "--"}
              </span>
              <span className="text-[10px] text-zinc-400 block">({econ?.gdpGrowthPct?.year || "-"})</span>
            </div>
            <div className="rounded-xl bg-white dark:bg-zinc-900 p-3 border border-zinc-200/80 dark:border-zinc-700">
              <span className="text-[10px] text-zinc-500 block">মূল্যস্ফীতি (CPI)</span>
              <span className="text-base font-black font-mono text-rose-600">
                {econ?.inflationPct?.value != null ? `${econ.inflationPct.value.toFixed(2)}%` : "--"}
              </span>
              <span className="text-[10px] text-zinc-400 block">({econ?.inflationPct?.year || "-"})</span>
            </div>
            <div className="rounded-xl bg-white dark:bg-zinc-900 p-3 border border-zinc-200/80 dark:border-zinc-700">
              <span className="text-[10px] text-zinc-500 block">মাথাপিছু জিডিপি</span>
              <span className="text-base font-black font-mono text-zinc-900 dark:text-white">
                {econ?.gdpPerCapitaUsd?.value != null ? `$${Math.round(econ.gdpPerCapitaUsd.value).toLocaleString()}` : "--"}
              </span>
              <span className="text-[10px] text-zinc-400 block">({econ?.gdpPerCapitaUsd?.year || "-"})</span>
            </div>
            <div className="rounded-xl bg-white dark:bg-zinc-900 p-3 border border-zinc-200/80 dark:border-zinc-700">
              <span className="text-[10px] text-zinc-500 block">মোট জনসংখ্যা</span>
              <span className="text-base font-black font-mono text-blue-600">
                {econ?.population?.value != null ? `${(econ.population.value / 1e6).toFixed(1)}M` : "--"}
              </span>
              <span className="text-[10px] text-zinc-400 block">({econ?.population?.year || "-"})</span>
            </div>
          </div>
        </div>

        {/* 5. District / Upazila Open Data */}
        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-800/40 p-4 space-y-3">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-black text-amber-700 dark:text-amber-300">
              <MapPin className="h-4 w-4" />
              <span>জেলা ও উপজেলা ওপেন ডেটা (bdapis.com)</span>
            </span>
            <select
              value={division}
              onChange={(e) => setDivision(e.target.value)}
              className="rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-2.5 py-1 text-xs font-bold text-zinc-800 dark:text-zinc-200"
            >
              {DIVISIONS.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.labelBn} বিভাগ
                </option>
              ))}
            </select>
          </div>

          <div className="max-h-40 overflow-y-auto space-y-1.5 pr-1">
            {(geo?.districts || []).map((d: any) => (
              <div
                key={d.district}
                className="rounded-xl bg-white dark:bg-zinc-900 px-3 py-2 border border-zinc-200/80 dark:border-zinc-700 text-xs"
              >
                <div className="flex items-center justify-between font-black text-zinc-900 dark:text-white">
                  <span>{d.districtbn} ({d.district})</span>
                  <span className="text-[10px] text-amber-700 dark:text-amber-300">
                    {d.upazillas.length} উপজেলা
                  </span>
                </div>
                <p className="text-[11px] text-zinc-500 mt-0.5 truncate">
                  {d.upazillas.join(", ")}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
