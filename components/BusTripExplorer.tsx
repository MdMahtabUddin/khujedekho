"use client";

// components/BusTripExplorer.tsx
// Unified KhujeDekho intercity bus explorer. Trip listings and the
// operator directory from both collected booking datasets are merged
// into ONE list per route — no platform names in the UI; the generic
// "টিকিট কাটুন" button deep-links to the underlying booking page.
//
// Honesty rules:
// - Trips are the collected snapshot of 17 Nov 2026
//   (lib/shohozScrapedData.json), NOT live. Seats from the snapshot
//   are deliberately not shown. Times/fares/seats for a travel date
//   are final only on the booking page.
// - At most 25 schedules per route were collected; more trips may
//   exist on the booking page — the UI says so generically.
// - Directory operators (lib/bdticketsData.ts) have no verified
//   times/fares, so their cards say "সময়/ভাড়া বুকিং পেজে" and
//   templated price fields are never shown.
// - Duplicate trips (same operator + departure + fare) are merged,
//   and directory operators already represented by trips on the
//   route do not get a second card.

import React, { useMemo, useState } from "react";
import { SHOHOZ_ROUTES, type ShohozRoute } from "@/lib/shohozData";
import { BDTICKETS_ROUTES, BDTICKETS_OPERATORS } from "@/lib/bdticketsData";
import { toBnDigit } from "@/lib/bangladeshDateHelper";
import {
  ArrowLeftRight,
  Bus,
  ChevronDown,
  Clock3,
  ExternalLink,
  Info,
  MapPin,
  Sparkles,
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

const OPERATOR_BY_ID = new Map(BDTICKETS_OPERATORS.map((o) => [o.id, o]));

// Booking deep link for a route (generic button text in the UI).
function bookingUrl(fromEn: string, toEn: string): string {
  const d = new Date(Date.now() + 24 * 60 * 60 * 1000);
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const doj = `${String(d.getDate()).padStart(2, "0")}-${months[d.getMonth()]}-${d.getFullYear()}`;
  return `https://www.shohoz.com/bus-tickets/booking/bus/search/?doj=${doj}&fromcity=${encodeURIComponent(fromEn)}&tocity=${encodeURIComponent(toEn)}`;
}

const cleanOperator = (name: string) => {
  const collapsed = name.replace(/\s+/g, " ").trim().replace(/\.$/, "");
  // SHYAMOLI PARIBAHAN → Shyamoli Paribahan
  return collapsed === collapsed.toUpperCase()
    ? collapsed
        .toLowerCase()
        .replace(/\b\w/g, (c) => c.toUpperCase())
    : collapsed;
};
const cleanDesc = (desc: string) => desc.replace(/^\d+\s*,\s*/, "").trim();
// Brand core for cross-dataset operator matching (Hanif Enterprise ≈
// Hanif, Shyamoli N.R. Travels ≈ Shyamoli Paribahan, …).
const operatorCore = (name: string) =>
  cleanOperator(name).toLowerCase().replace(/[^a-z]/g, " ").split(" ")[0];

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

// Collected-schedule journey length; omitted when the snapshot looks
// implausible (>18h) rather than presenting a nonsense duration.
const durationLabel = (
  dep: string,
  arr: string,
  bn: boolean,
  num: (n: number) => string
): string | null => {
  const toMin = (t: string) => {
    const [h, m] = t.split(":").map(Number);
    return (h % 24) * 60 + m;
  };
  let mins = toMin(arr) - toMin(dep);
  if (mins <= 0) mins += 24 * 60;
  if (mins < 60 || mins > 18 * 60) return null;
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return bn
    ? `≈ ${num(h)} ঘণ্টা${m ? ` ${num(m)} মিনিট` : ""}`
    : `≈ ${h}h${m ? ` ${m}m` : ""}`;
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

interface TripItem {
  kind: "trip";
  key: string;
  operator: string;
  busType: "AC" | "Non AC";
  desc: string;
  departureTime: string;
  arrivalTime: string;
  fare: number;
  boardingPoints: string[];
  droppingPoints: string[];
  url: string;
}
interface OperatorItem {
  kind: "operator";
  key: string;
  operator: string;
  types: string[];
  url: string;
}
type Item = TripItem | OperatorItem;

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

  const money = (n: number) =>
    bn
      ? `৳${toBnDigit(n.toLocaleString("en-IN"))}`
      : `৳${n.toLocaleString("en-IN")}`;

  const route: ShohozRoute | undefined = useMemo(
    () =>
      SHOHOZ_ROUTES.find(
        (r) => norm(r.fromEn) === norm(from) && norm(r.toEn) === norm(to)
      ),
    [from, to]
  );
  const directoryRoute = useMemo(
    () =>
      BDTICKETS_ROUTES.find(
        (r) => norm(r.fromEn) === norm(from) && norm(r.toEn) === norm(to)
      ),
    [from, to]
  );

  // ---- Merge both datasets into one deduplicated list ----
  const allItems = useMemo<Item[]>(() => {
    const items: Item[] = [];
    const seenTrips = new Set<string>();
    const tripOperatorCores = new Set<string>();
    if (route) {
      for (const s of route.schedules) {
        const op = cleanOperator(s.operator);
        const dedupeKey = `${operatorCore(op)}|${s.departureTime}|${s.fare}`;
        if (seenTrips.has(dedupeKey)) continue;
        seenTrips.add(dedupeKey);
        tripOperatorCores.add(operatorCore(op));
        items.push({
          kind: "trip",
          key: `trip-${s.tripId}-${dedupeKey}`,
          operator: op,
          busType: s.busType,
          desc: cleanDesc(s.busDesc),
          departureTime: s.departureTime,
          arrivalTime: s.arrivalTime,
          fare: s.fare,
          boardingPoints: s.boardingPoints,
          droppingPoints: s.droppingPoints,
          url: bookingUrl(route.fromEn, route.toEn),
        });
      }
    }
    if (directoryRoute) {
      for (const id of directoryRoute.operatorIds) {
        const op = OPERATOR_BY_ID.get(id);
        if (!op) continue;
        // Already covered by trips above — no duplicate card.
        if (tripOperatorCores.has(operatorCore(op.nameEn))) continue;
        items.push({
          kind: "operator",
          key: `op-${id}`,
          operator: bn ? op.nameBn : cleanOperator(op.nameEn),
          types: op.types,
          url: directoryRoute.bdticketsSearchUrl,
        });
      }
    }
    return items;
  }, [route, directoryRoute, bn]);

  const tripCount = allItems.filter((i) => i.kind === "trip").length;
  const extraOperators = allItems.length - tripCount;

  const operators = useMemo(
    () => [...new Set(allItems.map((i) => i.operator))].sort(),
    [allItems]
  );

  const items = useMemo(() => {
    const bandTest = BANDS.find((b) => b.id === band)!.test;
    const list = allItems.filter((i) => {
      if (operator !== "all" && i.operator !== operator) return false;
      if (i.kind === "trip") {
        return (
          (acOnly === "all" || i.busType === acOnly) &&
          bandTest(Number(i.departureTime.split(":")[0]))
        );
      }
      // Operator cards carry no time — only in the "any time" view.
      if (band !== "all") return false;
      if (acOnly === "AC")
        return i.types.some((t) => /\bAC\b|sleeper|business/i.test(t));
      if (acOnly === "Non AC")
        return i.types.some((t) => /non[-\s]?ac|economy/i.test(t));
      return true;
    });
    // Trips first (sorted), operator cards after — one list.
    const trips = list.filter((i): i is TripItem => i.kind === "trip");
    const ops = list.filter((i): i is OperatorItem => i.kind === "operator");
    trips.sort((a, b) =>
      sort === "time"
        ? a.departureTime.localeCompare(b.departureTime)
        : sort === "fareAsc"
          ? a.fare - b.fare
          : b.fare - a.fare
    );
    return [...trips, ...ops];
  }, [allItems, acOnly, operator, band, sort]);

  const reset = () => {
    setOperator("all");
    setShown(10);
  };
  const fromCity = CITIES.find((c) => c.en === from);
  const toCity = CITIES.find((c) => c.en === to);

  const mergedRouteCount = useMemo(() => {
    const keys = new Set<string>();
    for (const r of SHOHOZ_ROUTES) keys.add(`${norm(r.fromEn)}>${norm(r.toEn)}`);
    for (const r of BDTICKETS_ROUTES) keys.add(`${norm(r.fromEn)}>${norm(r.toEn)}`);
    return keys.size;
  }, []);
  const totalTrips = useMemo(
    () =>
      SHOHOZ_ROUTES.reduce((n, r) => {
        const seen = new Set<string>();
        for (const s of r.schedules)
          seen.add(`${operatorCore(s.operator)}|${s.departureTime}|${s.fare}`);
        return n + seen.size;
      }, 0),
    []
  );

  const chip = (active: boolean) =>
    `rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
      active
        ? "bg-[#0284C7] text-white shadow-sm shadow-sky-600/25"
        : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
    }`;
  const pillSelect =
    "rounded-full bg-zinc-100 px-3.5 py-1.5 text-xs font-bold text-zinc-700 outline-none ring-1 ring-zinc-200 transition focus:ring-2 focus:ring-[#0284C7] dark:bg-zinc-800 dark:text-zinc-200 dark:ring-zinc-700";

  return (
    <section className="overflow-hidden rounded-[2rem] bg-white shadow-sm ring-1 ring-zinc-200/70 dark:bg-zinc-900 dark:ring-zinc-800">
      {/* Header */}
      <div className="p-5 pb-0 sm:p-7 sm:pb-0">
        <p className="flex items-center gap-1.5 text-[11px] font-black uppercase tracking-[0.18em] text-[#0284C7]">
          <Sparkles className="h-3.5 w-3.5" />
          KhujeDekho · {bn ? "আন্তঃজেলা বাস" : "Intercity buses"}
        </p>
        <h2 className="mt-2 text-2xl font-black tracking-tight text-zinc-900 dark:text-white sm:text-3xl">
          {bn ? "সব বাস একসাথে খুঁজুন" : "Search all buses in one place"}
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
          {bn
            ? `${num(mergedRouteCount)}টি রুটে ${num(totalTrips)}টি ট্রিপের বিবরণ — অপারেটর, ছাড়ার সময়, ভাড়া, কোচ আর বোর্ডিং পয়েন্ট এক তালিকায়। পছন্দের বাসে ‘টিকিট কাটুন’ চাপলেই বুকিং পেজ খুলবে।`
            : `${num(totalTrips)} trip details across ${num(mergedRouteCount)} routes — operator, departure, fare, coach and boarding points in one list. Tap “Book ticket” on any bus to open its booking page.`}
        </p>
        <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-[11px] font-bold text-amber-700 ring-1 ring-amber-100 dark:bg-amber-950/40 dark:text-amber-300 dark:ring-amber-900">
          <Info className="h-3 w-3" />
          {bn
            ? `তথ্য সংগৃহীত: ${COLLECTED_BN} • আসন ও চূড়ান্ত ভাড়া বুকিং পেজে যাচাই করুন`
            : `Collected: ${COLLECTED_EN} • Verify seats and final fare on the booking page`}
        </p>
      </div>

      {/* Route picker */}
      <div className="px-5 pt-5 sm:px-7">
        <div className="grid grid-cols-[1fr_auto_1fr] items-stretch gap-2 rounded-3xl bg-zinc-50 p-2 ring-1 ring-zinc-200/80 dark:bg-zinc-800/50 dark:ring-zinc-700/60">
          <label className="block rounded-2xl px-3 py-2 transition focus-within:bg-white focus-within:ring-2 focus-within:ring-[#0284C7] dark:focus-within:bg-zinc-900">
            <span className="block text-[10px] font-black uppercase tracking-widest text-zinc-400">
              {bn ? "কোথা থেকে" : "From"}
            </span>
            <select
              value={from}
              onChange={(e) => { setFrom(e.target.value); reset(); }}
              className="w-full appearance-none bg-transparent py-0.5 text-base font-black text-zinc-900 outline-none dark:text-white"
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
            className="my-auto flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#0284C7] shadow-sm ring-1 ring-zinc-200 transition hover:rotate-180 hover:ring-sky-300 dark:bg-zinc-900 dark:ring-zinc-700"
          >
            <ArrowLeftRight className="h-4 w-4" />
          </button>
          <label className="block rounded-2xl px-3 py-2 transition focus-within:bg-white focus-within:ring-2 focus-within:ring-[#0284C7] dark:focus-within:bg-zinc-900">
            <span className="block text-[10px] font-black uppercase tracking-widest text-zinc-400">
              {bn ? "কোথায় যাবেন" : "To"}
            </span>
            <select
              value={to}
              onChange={(e) => { setTo(e.target.value); reset(); }}
              className="w-full appearance-none bg-transparent py-0.5 text-base font-black text-zinc-900 outline-none dark:text-white"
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
      </div>

      {/* Result summary + filters */}
      <div className="px-5 pt-6 sm:px-7">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 border-t border-zinc-100 pt-5 dark:border-zinc-800">
          <h3 className="text-lg font-black tracking-tight text-zinc-900 dark:text-white">
            {bn
              ? `${fromCity?.bn ?? from} → ${toCity?.bn ?? to}`
              : `${from} → ${to}`}
          </h3>
          {allItems.length ? (
            <span className="text-xs font-bold tabular-nums text-zinc-400">
              {bn
                ? `${num(tripCount)}টি ট্রিপ${extraOperators ? ` + ${num(extraOperators)}টি অপারেটর` : ""} • আরও ট্রিপ বুকিং পেজে থাকতে পারে`
                : `${num(tripCount)} trips${extraOperators ? ` + ${num(extraOperators)} operators` : ""} • more trips may be on the booking page`}
            </span>
          ) : null}
        </div>

        {allItems.length ? (
          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            {(["all", "AC", "Non AC"] as const).map((v) => (
              <button key={v} type="button" onClick={() => { setAcOnly(v); setShown(10); }} className={chip(acOnly === v)}>
                {v === "all" ? (bn ? "সব কোচ" : "All coaches") : v === "AC" ? (bn ? "এসি" : "AC") : bn ? "নন-এসি" : "Non-AC"}
              </button>
            ))}
            <span className="mx-1 hidden h-5 w-px bg-zinc-200 dark:bg-zinc-700 sm:block" />
            {BANDS.map((b) => (
              <button key={b.id} type="button" onClick={() => { setBand(b.id); setShown(10); }} className={chip(band === b.id)}>
                {bn ? b.bn : b.en}
              </button>
            ))}
            <select
              value={operator}
              onChange={(e) => { setOperator(e.target.value); setShown(10); }}
              aria-label={bn ? "অপারেটর" : "Operator"}
              className={pillSelect}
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
              className={`${pillSelect} ml-auto`}
            >
              <option value="time">{bn ? "ছাড়ার সময় অনুযায়ী" : "By departure"}</option>
              <option value="fareAsc">{bn ? "ভাড়া কম → বেশি" : "Fare low → high"}</option>
              <option value="fareDesc">{bn ? "ভাড়া বেশি → কম" : "Fare high → low"}</option>
            </select>
          </div>
        ) : null}
        {allItems.length ? (
          <p className="mt-2 text-[11px] font-bold tabular-nums text-zinc-400">
            {bn ? `${num(items.length)}টি ফলাফল মিলেছে` : `${num(items.length)} results match`}
          </p>
        ) : null}
      </div>

      {/* Unified list */}
      <div className="p-5 pt-4 sm:p-7 sm:pt-4">
        {allItems.length === 0 ? (
          <div className="rounded-3xl bg-zinc-50 p-6 text-center ring-1 ring-zinc-200/70 dark:bg-zinc-800/50 dark:ring-zinc-700/60">
            <Bus className="mx-auto h-8 w-8 text-zinc-300 dark:text-zinc-600" />
            <p className="mx-auto mt-2 max-w-md text-sm font-semibold leading-relaxed text-zinc-500 dark:text-zinc-400">
              {bn
                ? "এই রুটের সংগৃহীত বাসের বিবরণ আমাদের কাছে নেই — বানানো শিডিউল দেখানো হয় না। নিচের ৬৪ জেলার তালিকায় টার্মিনাল ও অপারেটরের তথ্য পাবেন।"
                : "We have no collected bus details for this route — no schedules are invented here. See the 64-district list below for terminal and operator information."}
            </p>
            <a
              href={bookingUrl(from, to)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#0284C7] px-4 py-2 text-xs font-black text-white transition hover:bg-sky-700"
            >
              <Ticket className="h-3.5 w-3.5" />
              {bn ? "টিকিট কাটুন" : "Book ticket"}
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        ) : items.length === 0 ? (
          <p className="rounded-3xl bg-zinc-50 p-5 text-sm font-semibold text-zinc-500 ring-1 ring-zinc-200/70 dark:bg-zinc-800/50 dark:text-zinc-400 dark:ring-zinc-700/60">
            {bn ? "এই ফিল্টারে কোনো বাস নেই — ফিল্টার বদলে দেখুন।" : "No buses match these filters — try changing them."}
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-3 xl:grid-cols-2">
            {items.slice(0, shown).map((item) =>
              item.kind === "trip" ? (
                <article
                  key={item.key}
                  className="group rounded-3xl bg-white p-4 ring-1 ring-zinc-200/80 transition duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-sky-600/5 hover:ring-sky-300 dark:bg-zinc-800/40 dark:ring-zinc-700/60 dark:hover:ring-sky-800 sm:p-5"
                >
                  <div className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-3 sm:grid-cols-[auto_1fr_auto]">
                    {/* Timeline */}
                    <div className="flex flex-col items-start">
                      <span className="text-base font-black tabular-nums leading-tight text-zinc-900 dark:text-white">
                        {fmtTime(item.departureTime, bn, num)}
                      </span>
                      <span className="my-1 ml-1.5 flex flex-col items-center gap-0.5" aria-hidden>
                        <span className="h-1.5 w-1.5 rounded-full bg-[#0284C7]" />
                        <span className="h-6 w-px bg-gradient-to-b from-sky-300 to-zinc-200 dark:from-sky-700 dark:to-zinc-700" />
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      </span>
                      <span className="text-sm font-bold tabular-nums leading-tight text-zinc-500 dark:text-zinc-400">
                        {fmtTime(item.arrivalTime, bn, num)}
                      </span>
                      {durationLabel(item.departureTime, item.arrivalTime, bn, num) ? (
                        <span className="mt-1 inline-flex items-center gap-1 text-[10px] font-bold tabular-nums text-zinc-400">
                          <Clock3 className="h-3 w-3" />
                          {durationLabel(item.departureTime, item.arrivalTime, bn, num)}
                        </span>
                      ) : null}
                    </div>

                    {/* Operator + coach */}
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-[#0284C7] ring-1 ring-sky-100 dark:bg-sky-950/60 dark:ring-sky-900">
                          <Bus className="h-4 w-4" />
                        </span>
                        <h4 className="text-sm font-black text-zinc-900 dark:text-white">
                          {item.operator}
                        </h4>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-black ring-1 ${
                            item.busType === "AC"
                              ? "bg-sky-50 text-sky-700 ring-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:ring-sky-800"
                              : "bg-zinc-100 text-zinc-600 ring-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:ring-zinc-700"
                          }`}
                        >
                          {item.busType === "AC" ? (bn ? "এসি" : "AC") : bn ? "নন-এসি" : "Non-AC"}
                        </span>
                      </div>
                      {item.desc ? (
                        <p className="mt-1.5 text-[11px] font-semibold leading-relaxed text-zinc-500 dark:text-zinc-400">
                          {item.desc}
                        </p>
                      ) : null}
                      <details className="group/details mt-2">
                        <summary className="flex cursor-pointer list-none items-center gap-1 text-[11px] font-black text-sky-700 marker:hidden dark:text-sky-300">
                          <MapPin className="h-3 w-3" />
                          {bn
                            ? `বোর্ডিং পয়েন্ট (${num(item.boardingPoints.length)}টি)`
                            : `Boarding points (${num(item.boardingPoints.length)})`}
                          <ChevronDown className="h-3.5 w-3.5 transition-transform group-open/details:rotate-180" />
                        </summary>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {item.boardingPoints.map((p) => (
                            <span key={p} className="rounded-full bg-zinc-50 px-2.5 py-0.5 text-[11px] font-semibold text-zinc-600 ring-1 ring-zinc-200 dark:bg-zinc-900 dark:text-zinc-300 dark:ring-zinc-700">
                              {p}
                            </span>
                          ))}
                          {item.droppingPoints.map((p) => (
                            <span key={p} className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-100 dark:bg-emerald-950/50 dark:text-emerald-300 dark:ring-emerald-900">
                              {bn ? "নামা: " : "Drop: "}{p}
                            </span>
                          ))}
                        </div>
                      </details>
                    </div>

                    {/* Fare + booking */}
                    <div className="col-span-2 flex items-center justify-between gap-3 border-t border-zinc-100 pt-3 dark:border-zinc-700/60 sm:col-span-1 sm:flex-col sm:items-end sm:justify-center sm:border-0 sm:pt-0">
                      <div className="sm:text-right">
                        <p className="text-xl font-black tabular-nums leading-none text-zinc-900 dark:text-white">
                          {money(item.fare)}
                        </p>
                        <p className="mt-1 text-[10px] font-semibold text-zinc-400">
                          {bn ? "সংগৃহীত ভাড়া" : "Collected fare"}
                        </p>
                      </div>
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#0284C7] px-4 py-2 text-xs font-black text-white shadow-sm shadow-sky-600/25 transition hover:bg-sky-700"
                      >
                        <Ticket className="h-3.5 w-3.5" />
                        {bn ? "টিকিট কাটুন" : "Book ticket"}
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                </article>
              ) : (
                <article
                  key={item.key}
                  className="group rounded-3xl bg-zinc-50/60 p-4 ring-1 ring-dashed ring-zinc-300/80 transition duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-sky-600/5 hover:ring-sky-300 dark:bg-zinc-800/30 dark:ring-zinc-700 dark:hover:ring-sky-800 sm:p-5"
                >
                  <div className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-3 sm:grid-cols-[auto_1fr_auto]">
                    <div className="flex flex-col items-start">
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-zinc-400 ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-700">
                        <Clock3 className="h-4 w-4" />
                      </span>
                      <span className="mt-2 max-w-[7rem] text-[11px] font-bold leading-snug text-zinc-400">
                        {bn ? "সময় বুকিং পেজে" : "Times on booking page"}
                      </span>
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white text-[#0284C7] ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-700">
                          <Bus className="h-4 w-4" />
                        </span>
                        <h4 className="text-sm font-black text-zinc-900 dark:text-white">
                          {item.operator}
                        </h4>
                      </div>
                      {item.types.length ? (
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {item.types.map((t) => (
                            <span key={t} className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-zinc-600 ring-1 ring-zinc-200 dark:bg-zinc-900 dark:text-zinc-300 dark:ring-zinc-700">
                              {t}
                            </span>
                          ))}
                        </div>
                      ) : null}
                      <p className="mt-2 text-[11px] font-semibold text-zinc-400">
                        {bn
                          ? "এই অপারেটরের ছাড়ার সময় ও ভাড়া বুকিং পেজে তারিখ অনুযায়ী দেখুন"
                          : "See this operator's departure times and fares for your date on the booking page"}
                      </p>
                    </div>
                    <div className="col-span-2 flex items-center justify-between gap-3 border-t border-zinc-200/70 pt-3 dark:border-zinc-700/60 sm:col-span-1 sm:flex-col sm:items-end sm:justify-center sm:border-0 sm:pt-0">
                      <p className="text-xs font-black text-zinc-400 sm:text-right">
                        {bn ? "ভাড়া বুকিং পেজে" : "Fare on booking page"}
                      </p>
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#0284C7] px-4 py-2 text-xs font-black text-white shadow-sm shadow-sky-600/25 transition hover:bg-sky-700"
                      >
                        <Ticket className="h-3.5 w-3.5" />
                        {bn ? "টিকিট কাটুন" : "Book ticket"}
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                </article>
              )
            )}
          </div>
        )}

        {shown < items.length ? (
          <button
            type="button"
            onClick={() => setShown((n) => n + 20)}
            className="mt-4 w-full rounded-full bg-sky-50 py-3 text-sm font-black text-sky-700 ring-1 ring-sky-100 transition hover:bg-sky-100 dark:bg-sky-950/60 dark:text-sky-300 dark:ring-sky-900"
          >
            {bn
              ? `আরও বাস দেখুন (বাকি ${num(items.length - shown)}টি)`
              : `Show more buses (${num(items.length - shown)} left)`}
          </button>
        ) : null}
      </div>
    </section>
  );
}
