"use client";

// English prayer times. Reuses lib/bangladeshPrayerTimes (Islamic Foundation
// Bangladesh schedule with division offsets). Times are computed on the
// Asia/Dhaka clock so visitors abroad still see Bangladesh times.
import React, { useEffect, useMemo, useState } from "react";
import { BD_DIVISIONS_PRAYER_OFFSETS, getLivePrayerTimes } from "@/lib/bangladeshPrayerTimes";

function dhakaNow(): Date {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Dhaka",
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
    hour12: false,
  }).formatToParts(new Date());
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value || 0);
  return new Date(get("year"), get("month") - 1, get("day"), get("hour") % 24, get("minute"));
}

export default function PrayerEn() {
  const [divisionId, setDivisionId] = useState("dhaka");
  const [now, setNow] = useState<Date>(() => dhakaNow());

  useEffect(() => {
    const t = setInterval(() => setNow(dhakaNow()), 30000);
    return () => clearInterval(t);
  }, []);

  const live = useMemo(() => getLivePrayerTimes(divisionId, now), [divisionId, now]);

  const weekly = useMemo(
    () =>
      Array.from({ length: 7 }, (_, i) => {
        const d = new Date(now);
        d.setDate(now.getDate() + i);
        const data = getLivePrayerTimes(divisionId, d);
        const at = (id: string) => data.prayers.find((p) => p.id === id)?.timeEn || "";
        return {
          label:
            i === 0
              ? "Today"
              : i === 1
                ? "Tomorrow"
                : d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" }),
          fajr: at("fajr"),
          dhuhr: at("dhuhr"),
          asr: at("asr"),
          maghrib: at("maghrib"),
          isha: at("isha"),
        };
      }),
    [divisionId, now]
  );

  const hours = Math.floor(live.minutesUntilNextPrayer / 60);
  const mins = live.minutesUntilNextPrayer % 60;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end gap-4">
        <label className="block">
          <span className="text-xs font-bold uppercase tracking-wide text-zinc-500">Division</span>
          <select
            value={divisionId}
            onChange={(e) => setDivisionId(e.target.value)}
            className="mt-1 rounded-xl border border-zinc-300 bg-white px-3 py-2.5 font-semibold dark:border-zinc-700 dark:bg-zinc-900"
          >
            {BD_DIVISIONS_PRAYER_OFFSETS.map((d) => (
              <option key={d.id} value={d.id}>
                {d.nameEn}
              </option>
            ))}
          </select>
        </label>
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 dark:border-emerald-900 dark:bg-emerald-950/60">
          <span className="text-xs font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-400">
            Next prayer · {live.division.nameEn}
          </span>
          <p className="font-black text-emerald-800 dark:text-emerald-300">
            {live.nextPrayer.nameEn} at {live.nextPrayer.timeEn}
            <span className="ml-2 text-sm font-semibold">
              in {hours > 0 ? `${hours}h ` : ""}
              {mins}m
            </span>
          </p>
        </div>
        {live.isFridayJummah && (
          <span className="rounded-full bg-amber-100 px-3 py-1.5 text-xs font-black text-amber-800 dark:bg-amber-950 dark:text-amber-300">
            Today is Jummah (Friday)
          </span>
        )}
      </div>

      <section className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {live.prayers.map((p) => (
          <div
            key={p.id}
            className={`rounded-[1.75rem] border p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg text-center ${
              p.isNext
                ? "border-emerald-500 bg-emerald-600 text-white"
                : "border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900"
            }`}
          >
            <p className={`text-xs font-black uppercase tracking-wide ${p.isNext ? "text-emerald-100" : "text-zinc-500"}`}>
              {p.nameEn}
            </p>
            <p className="mt-1 text-lg font-black">{p.timeEn}</p>
            {p.isNext && <p className="mt-1 text-[11px] font-bold">Next</p>}
            {p.isCurrent && !p.isNext && <p className="mt-1 text-[11px] font-bold text-emerald-600">Now</p>}
          </div>
        ))}
      </section>

      <section className="rounded-[2rem] border border-zinc-200/80 bg-white p-6 shadow-[0_18px_50px_-24px_rgba(0,0,0,0.25)] dark:border-zinc-800 dark:bg-zinc-900 sm:p-8">
        <h2 className="text-lg font-black">Next 7 days — {live.division.nameEn}</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead>
              <tr className="border-b border-zinc-200 text-xs uppercase tracking-wide text-zinc-500 dark:border-zinc-800">
                <th className="py-2 pr-3 font-bold">Day</th>
                <th className="py-2 pr-3 font-bold">Fajr</th>
                <th className="py-2 pr-3 font-bold">Dhuhr</th>
                <th className="py-2 pr-3 font-bold">Asr</th>
                <th className="py-2 pr-3 font-bold">Maghrib</th>
                <th className="py-2 font-bold">Isha</th>
              </tr>
            </thead>
            <tbody>
              {weekly.map((r) => (
                <tr key={r.label} className="border-b border-zinc-100 last:border-0 dark:border-zinc-800/60">
                  <td className="py-2.5 pr-3 font-bold">{r.label}</td>
                  <td className="py-2.5 pr-3">{r.fajr}</td>
                  <td className="py-2.5 pr-3">{r.dhuhr}</td>
                  <td className="py-2.5 pr-3">{r.asr}</td>
                  <td className="py-2.5 pr-3">{r.maghrib}</td>
                  <td className="py-2.5">{r.isha}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-xs leading-relaxed text-zinc-500">
          Times follow the Islamic Foundation Bangladesh schedule with division offsets from Dhaka, shown on the
          Asia/Dhaka clock (UTC+6). Local mosque jamaat times can differ by a few minutes — confirm with your
          mosque for congregational prayer.
        </p>
      </section>
    </div>
  );
}
