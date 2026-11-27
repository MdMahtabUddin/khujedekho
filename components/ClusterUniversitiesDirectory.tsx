"use client";

import React, { useMemo, useState } from "react";
import {
  GST_24_UNIVERSITIES,
  AGRI_9_UNIVERSITIES,
  GOVT_MEDICAL_37_COLLEGES,
  GOVT_DENTAL_COLLEGES,
  ClusterInstitution,
} from "@/lib/clusterUniversitiesData";
import { ExternalLink, GraduationCap, MapPin, Search } from "lucide-react";

type ClusterTab = "gst" | "agri" | "medical" | "dental";

export default function ClusterUniversitiesDirectory() {
  const [tab, setTab] = useState<ClusterTab>("gst");
  const [search, setSearch] = useState("");

  const activeList: ClusterInstitution[] = useMemo(() => {
    const source =
      tab === "gst"
        ? GST_24_UNIVERSITIES
        : tab === "agri"
        ? AGRI_9_UNIVERSITIES
        : tab === "medical"
        ? GOVT_MEDICAL_37_COLLEGES
        : GOVT_DENTAL_COLLEGES;
    const q = search.trim().toLowerCase();
    if (!q) return source;
    return source.filter(
      (i) =>
        i.nameBn.toLowerCase().includes(q) ||
        i.shortCode.toLowerCase().includes(q) ||
        i.locationBn.toLowerCase().includes(q)
    );
  }, [tab, search]);

  const tabs: { id: ClusterTab; label: string; count: string }[] = [
    { id: "gst", label: "জিএসটি গুচ্ছ (GST)", count: "২৪টি" },
    { id: "agri", label: "কৃষি গুচ্ছ (Agri)", count: "৯টি" },
    { id: "medical", label: "সরকারি মেডিকেল", count: "৩৭টি • ৫,৩৮০ আসন" },
    { id: "dental", label: "সরকারি ডেন্টাল", count: "৯টি • ৫৪৫ আসন" },
  ];

  return (
    <section className="rounded-3xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 sm:p-6 shadow-xs space-y-5">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-zinc-100 dark:border-zinc-800 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-violet-600 dark:text-violet-400">
            <GraduationCap className="h-4 w-4" />
            <span>গুচ্ছভুক্ত ও মেডিকেল প্রতিষ্ঠানসমূহের পূর্ণাঙ্গ তালিকা</span>
          </span>
          <h3 className="text-lg sm:text-xl font-black text-zinc-900 dark:text-white mt-0.5">
            জিএসটি ২৪ বিশ্ববিদ্যালয়, কৃষি গুচ্ছ ৯ বিশ্ববিদ্যালয় ও ৩৭ মেডিকেল/ডেন্টাল
          </h3>
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="h-4 w-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="বিশ্ববিদ্যালয়, মেডিকেল বা জেলা খুঁজুন..."
            className="w-full pl-10 pr-4 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-xs focus:outline-none focus:ring-2 focus:ring-violet-500"
          />
        </div>
      </div>

      {/* Sub-tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
        {tabs.map((t) => {
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-black transition-all shrink-0 cursor-pointer ${
                active
                  ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 shadow-xs"
                  : "bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700"
              }`}
            >
              <span>{t.label}</span>
              <span
                className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                  active
                    ? "bg-white/20 text-white dark:bg-zinc-900/15 dark:text-zinc-900"
                    : "bg-white dark:bg-zinc-900 text-zinc-500"
                }`}
              >
                {t.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Individual Institutions Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {activeList.map((inst, idx) => (
          <a
            key={inst.id}
            href={inst.website}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-2xl border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950/40 hover:border-violet-400 dark:hover:border-violet-600 p-4 flex flex-col justify-between gap-2.5 transition-all"
          >
            <div className="space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-violet-50 dark:bg-violet-950/60 text-violet-700 dark:text-violet-300">
                  {idx + 1}. {inst.shortCode}
                </span>
                {inst.seatsBn && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300">
                    {inst.seatsBn}
                  </span>
                )}
              </div>
              <h4 className="text-xs sm:text-sm font-black text-zinc-900 dark:text-white group-hover:text-violet-600 transition-colors leading-snug">
                {inst.nameBn}
              </h4>
            </div>

            <div className="flex items-center justify-between text-[11px] text-zinc-500 pt-1 border-t border-zinc-200/60 dark:border-zinc-800">
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3 w-3 text-rose-500" />
                <span>{inst.locationBn}</span>
              </span>
              <span className="inline-flex items-center gap-1 font-bold text-violet-600 dark:text-violet-400">
                <span>ওয়েবসাইট</span>
                <ExternalLink className="h-3 w-3" />
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
