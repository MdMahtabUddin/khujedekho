"use client";

// components/BusTripExplorer.tsx
// On-site intercity bus explorer: full collected Shohoz trip listings
// (operator, departure/arrival, fare, coach, boarding points) plus
// BDTickets route/operator availability for the same route.
//
// Honesty rules:
// - Shohoz trips are the collected snapshot of 17 Nov 2026
//   (lib/shohozScrapedData.json), NOT live. Seats from the snapshot
//   are deliberately not shown. Times/fares/seats for a travel date
//   are final only on the booking page.
// - At most 25 schedules per route were collected, while the
//   platform listed more trips (route.totalTrips) — the UI says so.
// - BDTickets templated price fields are never shown (unverified);
//   only route availability, operator names and the booking link.

import React, { useMemo, useState } from "react";
import { SHOHOZ_ROUTES, type ShohozRoute } from "@/lib/shohozData";
import { BDTICKETS_ROUTES, BDTICKETS_OPERATORS } from "@/lib/bdticketsData";
import { toBnDigit } from "@/lib/bangladeshDateHelper";
import {
  ArrowLeftRight,
  ArrowRight,
  Bus,
  Clock3,
  ExternalLink,
  MapPin,
  Search,
  Ticket,
} from "lucide-react";

const COLLECTED_BN = "১৭ নভেম্বর ২০২৬";
const COLLECTED_EN = "17 November 2026";

// City-name variants across the two datasets.
const NORM: Record<string, string> = {
  chittagong: "chattogram",
  chattogram: "chattogram",
  comilla: "cumilla",
  cumilla: "cumilla",
  barisal: "barishal",
  barishal: "barishal",
  jessore: "jashore",
  jashore: "jashore",
  bogra: "bogura",
  bogura: "bogura",
};
const norm = (s: string) => {
  const k = s.toLowerCase().replace(/[^a-z]/g, "");
  return NORM[k] ?? k;
};

interface City {
  en: string;
  bn: string;
}

const CITIES: City[] = (() => {
  const map = new Map<string, City>();
  for (const r of SHOHOZ_ROUTES) {
    map.set(norm(r.fromEn), { en: r.fromEn, bn: r.fromBn });
    map.set(norm(r.toEn), { en: r.toEn, bn: r.toBn });
  }
  for (const r of BDTICKETS_ROUTES) {
    if (!map.has(norm(r.fromEn)))
      map.set(norm(r.fromEn), { en: r.fromEn, bn: r.fromBn });
    if (!map.has(norm(r.toEn)))
      map.set(norm(r.toEn), { en: r.toEn, bn: r.toBn });
  }
  return [...map.values()].sort((a, b) =>
    a.en === "Dhaka" ? -1 : b.en === "Dhaka" ? 1 : a.en.localeCompare(b.en)
  );
})();

const OPERATOR_NAME = new Map(BDTICKETS_OPERATORS.map((o) => [o.id, o]));

function shohozUrl(fromEn: string, toEn: string): string {
  const d = new Date(Date.now() + 24 * 60 * 60 * 1000);
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const doj = `${String(d.getDate()).padStart(2, "0")}-${months[d.getMonth()]}-${d.getFullYear()}`;
  return `https://www.shohoz.com/bus-tickets/booking/bus/search/?doj=${doj}&fromcity=${encodeURIComponent(fromEn)}&tocity=${encodeURIComponent(toEn)}`;
}

const fmtTime = (t: string, bn: boolean, num: (n: number) => string) => {
  const [rawH, m] = t.split(":").map(Number);
  const h = rawH % 24;
  const suffix = bn
    ? h < 5 ? "রাত" : h < 12 ? "সকাল" : h < 16 ? "দুপুর" : h < 19 ? "বিকাল" : "রাত"
    : h < 12 ? "AM" : "PM";
  const hh = h % 12 === 0 ? 12 : h % 12;
  return bn
    ? `${suffix} ${num(hh)}:${toBnDigit(String(m).padStart(2, "0"))}`
    : `${hh}:${String(m).padStart(2, "0")} ${suffix}`;
};

type Sort = "time" | "fareAsc" | "fareDesc";
type Band = "all" | "morning" | "day" | "evening" | "night";
const BANDS: { id: Band; bn: string; en: string; test: (h: number) => boolean }[] = [
  { id: "all", bn: "সব সময়", en: "Any time", test: () => true },
  { id: "morning", bn: "সকাল", en: "Morning", test: (h) => h >= 4 && h < 12 },
  { id: "day", bn: "দুপুর", en: "Day", test: (h) => h >= 12 && h < 17 },
  { id: "evening", bn: "বিকাল/সন্ধ্যা", en: "Evening", test: (h) => h >= 17 && h < 22 },
  { id: "night", bn: "রাত", en: "Night", test: (h) => h >= 22 || h < 4 },
];

export default function BusTripExplorer({
  bn,
  num,
}: {
  bn: boolean;
  num: (n: number) => string;
}) {
  const [from, setFrom] = useState("Dhaka");
  const [to, setTo] = useState("Cox's Bazar");
  const [acOnly, setAcOnly] = useState<"all" | "AC" | "Non AC">("all");
  const [operator, setOperator] = useState("all");
  const [band, setBand] = useState<Band>("all");
  const [sort, setSort] = useState<Sort>("time");
  const [shown, setShown] = useState(10);

  const route: ShohozRoute | undefined = useMemo(
    () =>
      SHOHOZ_ROUTES.find(
        (r) => norm(r.fromEn) === norm(from) && norm(r.toEn) === norm(to)
      ),
    [from, to]
  );
  const bdRoute = useMemo(
    () =>
      BDTICKETS_ROUTES.find(
        (r) => norm(r.fromEn) === norm(from) && norm(r.toEn) === norm(to)
      ),
    [from, to]
  );

  const operators = useMemo(
    () =>
      route
        ? [...new Set(route.schedules.map((s) => s.operator.trim()))].sort()
        : [],
    [route]
  );

  const trips = useMemo(() => {
    if (!route) return [];
    const bandTest = BANDS.find((b) => b.id === band)!.test;
    const list = route.schedules.filter(
      (s) =>
        (acOnly === "all" || s.busType === acOnly) &&
        (operator === "all" || s.operator.trim() === operator) &&
        bandTest(Number(s.departureTime.split(":")[0]))
    );
    return [...list].sort((a, b) =>
      sort === "time"
        ? a.departureTime.localeCompare(b.departureTime)
        : sort === "fareAsc"
          ? a.fare - b.fare
          : b.fare - a.fare
    );
  }, [route, acOnly, operator, band, sort]);

  const reset = () => {
    setOperator("all");
    setShown(10);
  };
  const fromCity = CITIES.find((c) => c.en === from);
  const toCity = CITIES.find((c) => c.en === to);
  const totalCollected = SHOHOZ_ROUTES.reduce((n, r) => n + r.schedules.length, 0);

  const selectCls =
    "w-full appearance-none rounded-2xl bg-zinc-50 px-4 py-3 text-sm font-black text-zinc-900 ring-1 ring-zinc-200 outline-none focus:ring-2 focus:ring-[#0284C7] dark:bg-zinc-800/60 dark:text-white dark:ring-zinc-700";
  const chip = (active: boolean) =>
    `rounded-full px-3.5 py-1.5 text-xs font-black transition ${
      active
        ? "bg-[#0284C7] text-white"
        : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
    }`;

  return (
    <section className="rounded-[2rem] bg-white p-4 shadow-sm ring-1 ring-zinc-200/70 dark:bg-zinc-900 dark:ring-zinc-800 sm:p-6">
      <h2 className="flex items-center gap-2 text-lg font-black tracking-tight text-zinc-900 dark:text-white sm:text-xl">
        <Search className="h-5 w-5 text-[#0284C7]" />
        {bn ? "সব বাস একসাথে খুঁজুন" : "Search all buses in one place"}
      </h2>
      <p className="mt-1.5 max-w-3xl text-xs leading-relaxed text-zinc-500 dark:text-zinc-400 sm:text-sm">
        {bn
          ? `Shohoz-এর ${num(SHOHOZ_ROUTES.length)} রুটের ${num(totalCollected)}টি সংগৃহীত ট্রিপ (অপারেটর, ছাড়ার সময়, ভাড়া, কোচ, বোর্ডিং পয়েন্ট) আর BDTickets-এর ${num(BDTICKETS_ROUTES.length)} রুটের অপারেটর তালিকা — সব এই পেজেই। তথ্য সংগৃহীত ${COLLECTED_BN}, লাইভ নয়; আসন ও চূড়ান্ত ভাড়া বুকিং পেজে যাচাই করুন।`
          : `${num(totalCollected)} collected Shohoz trips on ${num(SHOHOZ_ROUTES.length)} routes (operator, departure, fare, coach, boarding) plus BDTickets operator lists for ${num(BDTICKETS_ROUTES.length)} routes — all on this page. Collected ${COLLECTED_EN}, not live; seats and final fare are on the booking page.`}
      </p>

      {/* Route picker */}
      <div className="mt-4 grid grid-cols-[1fr_auto_1fr] items-end gap-2">
        <label className="block">
          <span className="mb-1 block text-[11px] font-black text-zinc-500 dark:text-zinc-400">
            {bn ? "কোথা থেকে" : "From"}
          </span>
          <select
            value={from}
            onChange={(e) => { setFrom(e.target.value); reset(); }}
            className={selectCls}
            aria-label={bn ? "কোথা থেকে" : "From"}
          >
            {CITIES.map((c) => (
              <option key={c.en} value={c.en}>{bn ? c.bn : c.en}</option>
            ))}
          </select>
        </label>
        <button
          type="button"
          aria-label={bn ? "রুট উল্টান" : "Swap route"}
          onClick={() => { setFrom(to); setTo(from); reset(); }}
          className="mb-1 flex h-10 w-10 items-center justify-center rounded-full bg-sky-50 text-[#0284C7] ring-1 ring-sky-100 transition hover:bg-sky-100 dark:bg-sky-950/60 dark:ring-sky-900"
        >
          <ArrowLeftRight className="h-4 w-4" />
        </button>
        <label className="block">
          <span className="mb-1 block text-[11px] font-black text-zinc-500 dark:text-zinc-400">
            {bn ? "কোথায় যাবেন" : "To"}
          </span>
          <select
            value={to}
            onChange={(e) => { setTo(e.target.value); reset(); }}
            className={selectCls}
            aria-label={bn ? "কোথায় যাবেন" : "To"}
          >
            {CITIES.map((c) => (
              <option key={c.en} value={c.en}>{bn ? c.bn : c.en}</option>
            ))}
          </select>
        </label>
      </div>

      {/* Popular routes */}
      <div className="mt-3 flex flex-wrap gap-1.5">
        {[
          ["Dhaka", "Cox's Bazar"],
          ["Dhaka", "Chittagong"],
          ["Dhaka", "Sylhet"],
          ["Dhaka", "Rajshahi"],
          ["Dhaka", "Khulna"],
          ["Dhaka", "Barisal"],
          ["Dhaka", "Rangpur"],
          ["Dhaka", "Bogura"],
        ].map(([f, t]) => (
          <button
            key={`${f}-${t}`}
            type="button"
            onClick={() => { setFrom(f); setTo(t); reset(); }}
            className={chip(from === f && to === t)}
          >
            {bn
              ? `${CITIES.find((c) => c.en === f)?.bn ?? f} → ${CITIES.find((c) => c.en === t)?.bn ?? t}`
              : `${f} → ${t}`}
          </button>
        ))}
      </div>

      {/* Result summary */}
      <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-zinc-100 pt-4 dark:border-zinc-800">
        <h3 className="text-base font-black text-zinc-900 dark:text-white">
          {bn
            ? `${fromCity?.bn ?? from} → ${toCity?.bn ?? to}`
            : `${from} → ${to}`}
        </h3>
        {route ? (
          <span className="rounded-full bg-sky-50 px-2.5 py-1 text-[11px] font-black tabular-nums text-sky-700 ring-1 ring-sky-100 dark:bg-sky-950/60 dark:text-sky-300 dark:ring-sky-900">
            Shohoz: {bn
              ? `${num(route.schedules.length)}টি ট্রিপের বিবরণ (প্ল্যাটফর্মে মোট ${num(route.totalTrips)}টি তালিকাভুক্ত ছিল)`
              : `${num(route.schedules.length)} trip details (of ${num(route.totalTrips)} listed)`}
          </span>
        ) : null}
        {bdRoute ? (
          <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-black tabular-nums text-emerald-700 ring-1 ring-emerald-100 dark:bg-emerald-950/50 dark:text-emerald-300 dark:ring-emerald-900">
            BDTickets: {bn
              ? `${num(bdRoute.operatorIds.length)}টি অপারেটর`
              : `${num(bdRoute.operatorIds.length)} operators`}
          </span>
        ) : null}
      </div>

      {route ? (
        <>
          {/* Filters */}
          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            {(["all", "AC", "Non AC"] as const).map((v) => (
              <button key={v} type="button" onClick={() => { setAcOnly(v); setShown(10); }} className={chip(acOnly === v)}>
                {v === "all" ? (bn ? "সব কোচ" : "All coaches") : v === "AC" ? (bn ? "এসি" : "AC") : bn ? "নন-এসি" : "Non-AC"}
              </button>
            ))}
            {BANDS.map((b) => (
              <button key={b.id} type="button" onClick={() => { setBand(b.id); setShown(10); }} className={chip(band === b.id)}>
                {bn ? b.bn : b.en}
              </button>
            ))}
            <select
              value={operator}
              onChange={(e) => { setOperator(e.target.value); setShown(10); }}
              aria-label={bn ? "অপারেটর" : "Operator"}
              className="rounded-full bg-zinc-100 px-3.5 py-1.5 text-xs font-black text-zinc-700 outline-none ring-1 ring-zinc-200 dark:bg-zinc-800 dark:text-zinc-200 dark:ring-zinc-700"
            >
              <option value="all">{bn ? "সব অপারেটর" : "All operators"}</option>
              {operators.map((o) => (
                <option key={o} value={o}>{o}</option>
              ))}
            </select>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              aria-label={bn ? "সাজান" : "Sort"}
              className="ml-auto rounded-full bg-zinc-100 px-3.5 py-1.5 text-xs font-black text-zinc-700 outline-none ring-1 ring-zinc-200 dark:bg-zinc-800 dark:text-zinc-200 dark:ring-zinc-700"
            >
              <option value="time">{bn ? "ছাড়ার সময় অনুযায়ী" : "By departure"}</option>
              <option value="fareAsc">{bn ? "ভাড়া কম → বেশি" : "Fare low → high"}</option>
              <option value="fareDesc">{bn ? "ভাড়া বেশি → কম" : "Fare high → low"}</option>
            </select>
          </div>
          <p className="mt-2 text-[11px] font-bold tabular-nums text-zinc-400">
            {bn ? `${num(trips.length)}টি ট্রিপ মিলেছে` : `${num(trips.length)} trips match`}
          </p>

          {/* Trip cards */}
          {trips.length === 0 ? (
            <p className="mt-3 rounded-2xl bg-zinc-50 p-4 text-sm font-semibold text-zinc-500 ring-1 ring-zinc-200/70 dark:bg-zinc-800/50 dark:text-zinc-400 dark:ring-zinc-700/60">
              {bn ? "এই ফিল্টারে কোনো ট্রিপ নেই — ফিল্টার বদলে দেখুন।" : "No trips match these filters — try changing them."}
            </p>
          ) : (
            <div className="mt-3 grid grid-cols-1 gap-3 lg:grid-cols-2">
              {trips.slice(0, shown).map((s) => (
                <article
                  key={s.tripId}
                  className="rounded-2xl bg-zinc-50/80 p-4 ring-1 ring-zinc-200/70 dark:bg-zinc-800/50 dark:ring-zinc-700/60"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#0284C7] ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-700">
                      <Bus className="h-4 w-4" />
                    </span>
                    <h4 className="text-sm font-black text-zinc-900 dark:text-white">
                      {s.operator.trim()}
                    </h4>
                    <span className={`rounded-full px-2 py-0.5 text-[10px] font-black ring-1 ${s.busType === "AC" ? "bg-sky-50 text-sky-700 ring-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:ring-sky-800" : "bg-zinc-100 text-zinc-600 ring-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:ring-zinc-700"}`}>
                      {s.busType === "AC" ? (bn ? "এসি" : "AC") : bn ? "নন-এসি" : "Non-AC"}
                    </span>
                    <span className="rounded-full bg-orange-50 px-2 py-0.5 text-[10px] font-black text-orange-700 ring-1 ring-orange-200 dark:bg-orange-950/50 dark:text-orange-300 dark:ring-orange-800">
                      Shohoz
                    </span>
                    <span className="ml-auto text-base font-black tabular-nums text-emerald-700 dark:text-emerald-400">
                      ৳{num(s.fare)}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] font-semibold text-zinc-500 dark:text-zinc-400">
                    {s.busDesc}
                  </p>
                  <div className="mt-3 flex items-center gap-2 text-sm font-black tabular-nums text-zinc-900 dark:text-white">
                    <Clock3 className="h-4 w-4 shrink-0 text-[#0284C7]" />
                    {fmtTime(s.departureTime, bn, num)}
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-zinc-400" />
                    {fmtTime(s.arrivalTime, bn, num)}
                    <span className="text-[11px] font-semibold text-zinc-400">
                      {bn ? "(সংগৃহীত শিডিউল)" : "(collected schedule)"}
                    </span>
                  </div>
                  <details className="group mt-2">
                    <summary className="cursor-pointer list-none text-[11px] font-black text-sky-700 marker:hidden dark:text-sky-300">
                      <MapPin className="mr-1 inline h-3 w-3" />
                      {bn
                        ? `বোর্ডিং পয়েন্ট (${num(s.boardingPoints.length)}টি) — খুলুন`
                        : `Boarding points (${num(s.boardingPoints.length)}) — open`}
                    </summary>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {s.boardingPoints.map((p) => (
                        <span key={p} className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-zinc-600 ring-1 ring-zinc-200 dark:bg-zinc-900 dark:text-zinc-300 dark:ring-zinc-700">
                          {p}
                        </span>
                      ))}
                      {s.droppingPoints.map((p) => (
                        <span key={p} className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-100 dark:bg-emerald-950/50 dark:text-emerald-300 dark:ring-emerald-900">
                          {bn ? "নামা: " : "Drop: "}{p}
                        </span>
                      ))}
                    </div>
                  </details>
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <a
                      href={shohozUrl(route.fromEn, route.toEn)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full bg-[#0284C7] px-3.5 py-1.5 text-[11px] font-black text-white transition hover:bg-sky-700"
                    >
                      <Ticket className="h-3 w-3" />
                      {bn ? "Shohoz-এ টিকিট কাটুন" : "Book on Shohoz"}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                    <span className="text-[10px] font-semibold text-zinc-400">
                      {bn ? "আসন/চূড়ান্ত ভাড়া বুকিং পেজে" : "Seats/final fare on booking page"}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}
          {shown < trips.length ? (
            <button
              type="button"
              onClick={() => setShown((n) => n + 20)}
              className="mt-4 w-full rounded-full bg-sky-50 py-3 text-sm font-black text-sky-700 ring-1 ring-sky-100 transition hover:bg-sky-100 dark:bg-sky-950/60 dark:text-sky-300 dark:ring-sky-900"
            >
              {bn
                ? `আরও ট্রিপ দেখুন (বাকি ${num(trips.length - shown)}টি)`
                : `Show more trips (${num(trips.length - shown)} left)`}
            </button>
          ) : null}
        </>
      ) : (
        <p className="mt-3 rounded-2xl bg-zinc-50 p-4 text-sm font-semibold leading-relaxed text-zinc-500 ring-1 ring-zinc-200/70 dark:bg-zinc-800/50 dark:text-zinc-400 dark:ring-zinc-700/60">
          {bn
            ? "এই রুটের Shohoz ট্রিপের সংগৃহীত বিবরণ আমাদের কাছে নেই — বানানো শিডিউল দেখানো হয় না। নিচের বুকিং লিংকে সরাসরি প্ল্যাটফর্মে দেখুন।"
            : "We have no collected Shohoz trip details for this route — no schedules are invented here. Check the platforms directly via the booking links below."}
        </p>
      )}

      {/* BDTickets panel */}
      {bdRoute ? (
        <div className="mt-4 rounded-2xl bg-emerald-50/70 p-4 ring-1 ring-emerald-100 dark:bg-emerald-950/30 dark:ring-emerald-900">
          <div className="flex flex-wrap items-center gap-2">
            <h4 className="text-sm font-black text-zinc-900 dark:text-white">
              {bn ? "BDTickets-এ এই রুটের অপারেটর" : "Operators on BDTickets for this route"}
            </h4>
            <span className="rounded-full bg-emerald-600 px-2 py-0.5 text-[10px] font-black text-white">
              BDTickets
            </span>
            <a
              href={bdRoute.bdticketsSearchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-auto inline-flex items-center gap-1 rounded-full bg-emerald-600 px-3.5 py-1.5 text-[11px] font-black text-white transition hover:bg-emerald-700"
            >
              <Ticket className="h-3 w-3" />
              {bn ? "BDTickets-এ টিকিট কাটুন" : "Book on BDTickets"}
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {bdRoute.operatorIds.map((id) => {
              const op = OPERATOR_NAME.get(id);
              if (!op) return null;
              return (
                <div key={id} className="rounded-xl bg-white p-3 ring-1 ring-emerald-100 dark:bg-zinc-900 dark:ring-emerald-900">
                  <p className="text-xs font-black text-zinc-900 dark:text-white">
                    {bn ? op.nameBn : op.nameEn}
                  </p>
                  <p className="mt-0.5 text-[11px] font-semibold text-zinc-500 dark:text-zinc-400">
                    {op.types.join(" • ")}
                  </p>
                </div>
              );
            })}
          </div>
          <p className="mt-2 text-[10px] font-semibold text-zinc-400">
            {bn
              ? "BDTickets-এর সংগৃহীত রুট/অপারেটর তালিকা — ছাড়ার সময়, ভাড়া ও আসন বুকিং পেজেই চূড়ান্ত।"
              : "Collected BDTickets route/operator directory — departure times, fares and seats are final only on the booking page."}
          </p>
        </div>
      ) : null}

      {!route && !bdRoute ? (
        <div className="mt-3 flex flex-wrap gap-1.5">
          <a href="https://www.shohoz.com/bus-tickets" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-full bg-[#0284C7] px-3.5 py-1.5 text-[11px] font-black text-white transition hover:bg-sky-700">
            Shohoz <ExternalLink className="h-3 w-3" />
          </a>
          <a href="https://bdtickets.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-full bg-emerald-600 px-3.5 py-1.5 text-[11px] font-black text-white transition hover:bg-emerald-700">
            BDTickets <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      ) : null}
    </section>
  );
}
