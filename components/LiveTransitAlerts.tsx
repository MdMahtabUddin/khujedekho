// components/LiveTransitAlerts.tsx - Live CNG rationing status + BMD river-port
// warning cards. Merged into /transit from the former /live-tracking hub so its
// unique real-time widgets survive that page's removal (metro live status was
// already duplicated inside TransitFourTabsHub, and the rest of /live-tracking
// was a directory of links to the mode pages).
"use client";

import React, { useState, useEffect } from "react";
import { Fuel, Ship } from "lucide-react";
import { getBstDate } from "@/lib/metroLiveTracking";
import { getLiveCngRationingStatus, CngStationStatus } from "@/lib/cngRationingData";
import { BMD_RIVER_WARNING } from "@/lib/ferryWaterwaysLive";

export function LiveTransitAlerts() {
  const [cngStatus, setCngStatus] = useState<CngStationStatus>(getLiveCngRationingStatus());

  useEffect(() => {
    const update = () => setCngStatus(getLiveCngRationingStatus(getBstDate()));
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* 1. CNG Rationing Live Card */}
        <div
          className={`rounded-3xl border p-5 shadow-xs flex flex-col justify-between ${
            cngStatus.isRationingActive
              ? "border-rose-300 bg-rose-50/70 dark:border-rose-900 dark:bg-rose-950/30"
              : "border-emerald-300 bg-emerald-50/70 dark:border-emerald-900 dark:bg-emerald-950/30"
          }`}
        >
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black uppercase tracking-wider text-zinc-500 flex items-center gap-1.5">
                <Fuel className="h-3.5 w-3.5 text-amber-600" />
                <span>সরকারি সিএনজি গ্যাস রেশনিং লাইভ স্ট্যাটাস</span>
              </span>
              <span
                className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-black ${cngStatus.statusBadgeColor}`}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-current animate-ping" />
                <span>{cngStatus.statusTitleBn}</span>
              </span>
            </div>

            <h3 className="font-black text-sm text-zinc-900 dark:text-zinc-100">
              {cngStatus.isRationingActive
                ? `গ্যাস চালু হতে বাকি: ${cngStatus.timeRemainingStr}`
                : `পরবর্তী রেশনিং (বিকাল ৫টা) শুরু হতে বাকি: ${cngStatus.timeRemainingStr}`}
            </h3>

            <p className="text-xs text-zinc-600 dark:text-zinc-300">
              {cngStatus.statusMessageBn}
            </p>
          </div>

          <div className="pt-3 border-t border-zinc-200/60 dark:border-zinc-800 text-[11px] text-zinc-500 flex items-center justify-between">
            <span>{cngStatus.nextEventTimeStr}</span>
            <span className="font-semibold text-zinc-700 dark:text-zinc-300">
              দর: ৪৩.০০ ৳/ঘনমিটার
            </span>
          </div>
        </div>

        {/* 2. BMD River Port Warning */}
        <div className="rounded-3xl border border-amber-300 bg-amber-50/70 p-5 shadow-xs dark:border-amber-900 dark:bg-amber-950/30 flex flex-col justify-between">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black uppercase tracking-wider text-amber-800 dark:text-amber-400 flex items-center gap-1.5">
                <Ship className="h-3.5 w-3.5 text-cyan-600" />
                <span>আবহাওয়া অধিদপ্তর ও বিআইডব্লিউটিএ নদীবন্দর সংকেত</span>
              </span>
              <span className="text-xs font-black bg-amber-500 text-white px-2.5 py-0.5 rounded-full">
                সংকেত নং {BMD_RIVER_WARNING.signalNumber}
              </span>
            </div>

            <h3 className="font-black text-sm text-zinc-900 dark:text-zinc-100">
              {BMD_RIVER_WARNING.signalNameBn}
            </h3>

            <p className="text-xs text-zinc-600 dark:text-zinc-300">
              {BMD_RIVER_WARNING.instructionsBn}
            </p>
          </div>

          <div className="pt-3 border-t border-amber-200 dark:border-amber-900/60 text-[11px] text-amber-800 dark:text-amber-400 flex items-center justify-between">
            <span>বন্দর: {BMD_RIVER_WARNING.affectedPortsBn.slice(0, 4).join(", ")} সহ অন্যান্য</span>
            <span className="font-semibold">{BMD_RIVER_WARNING.issuedAtBn}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
