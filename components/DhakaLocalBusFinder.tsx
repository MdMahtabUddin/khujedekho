// components/DhakaLocalBusFinder.tsx — Dhaka city bus route finder.
// Clean international design. Honesty rules:
// - Route/stop data is collected directory information (cross-checked
//   against public route guides incl. koyjabo.com/local-bus popular
//   routes, Dec 2026); operators can change routes — verify at counter.
// - NO invented frequency, operating hours or fare ranges are shown.
//   Fare shown only via the official BRTA per-km formula calculator.
// - Live position exists only for Dhaka Chaka GPS (BusKothay gateway);
//   other local buses have no public live feed and are never simulated.
"use client";

import React, { useMemo, useState } from "react";
import {
  ArrowLeftRight,
  Bus,
  ChevronDown,
  Coins,
  ExternalLink,
  GraduationCap,
  MapPin,
  Navigation,
  Route as RouteIcon,
  Search,
  X,
} from "lucide-react";
import { DHAKA_BUS_ROUTES, type LocalBus } from "@/lib/dhakaCityBusesData";
import { toBnDigit } from "@/lib/bangladeshDateHelper";

interface DhakaLocalBusFinderProps {
  className?: string;
  defaultOrigin?: string;
  defaultDestination?: string;
}

const POPULAR_PAIRS: Array<[string, string]> = [
  ["মিরপুর ১০", "মতিঝিল"],
  ["উত্তরা আজমপুর", "গুলিস্তান"],
  ["ফার্মগেট", "মিরপুর ১২"],
  ["গাবতলী", "সায়েদাবাদ"],
  ["মোহাম্মদপুর", "কুড়িল বিশ্বরোড"],
  ["সদরঘাট", "বিমানবন্দর"],
];

const SERVICE_FILTERS = [
  { id: "all", label: "সব বাস" },
  { id: "ac", label: "এসি" },
  { id: "seating", label: "সিটিং" },
] as const;

function norm(s: string) {
  return s.toLowerCase().replace(/\s+/g, " ").trim();
}

function stopMatches(stop: string, query: string) {
  const a = norm(stop);
  const b = norm(query);
  return a.includes(b) || b.includes(a);
}

function routeServes(bus: LocalBus, from: string, to: string) {
  const has = (q: string) => !q || bus.stopsBn.some((s) => stopMatches(s, q));
  return has(from) && has(to);
}

export function DhakaLocalBusFinder({
  className = "",
  defaultOrigin = "",
  defaultDestination = "",
}: DhakaLocalBusFinderProps) {
  const [from, setFrom] = useState(defaultOrigin);
  const [to, setTo] = useState(defaultDestination);
  const [query, setQuery] = useState("");
  const [service, setService] = useState<(typeof SERVICE_FILTERS)[number]["id"]>("all");
  const [expanded, setExpanded] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);
  const [km, setKm] = useState(8);
  const [minibus, setMinibus] = useState(false);
  const [student, setStudent] = useState(false);

  const allStops = useMemo(() => {
    const set = new Set<string>();
    DHAKA_BUS_ROUTES.forEach((b) => b.stopsBn.forEach((s) => set.add(s)));
    return [...set].sort((a, b) => a.localeCompare(b, "bn"));
  }, []);

  const results = useMemo(() => {
    return DHAKA_BUS_ROUTES.filter((bus) => {
      if (!routeServes(bus, from, to)) return false;
      if (service === "ac" && !/AC|এসি|শীতাতপ/.test(bus.serviceTypeBn)) return false;
      if (service === "seating" && !/সিটিং/.test(bus.serviceTypeBn)) return false;
      if (query) {
        const q = norm(query);
        const hay = norm(
          `${bus.nameBn} ${bus.nameEn} ${bus.originBn} ${bus.destinationBn} ${bus.stopsBn.join(" ")}`
        );
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [from, to, query, service]);

  const visible = showAll ? results : results.slice(0, 12);
  const fare = Math.max(minibus ? 8 : 10, Math.round(km * (minibus ? 2.6 : 2.7)));
  const finalFare = student ? Math.ceil(fare / 2) : fare;
  const searching = Boolean(from || to || query);

  return (
    <section className={`mx-auto w-full max-w-6xl px-4 sm:px-6 ${className}`}>
      <div className="pt-2 text-center">
        <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-sky-600 dark:text-sky-400">
          KhujeDekho · Dhaka City Bus
        </p>
        <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          ঢাকা সিটি বাস
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-slate-500 dark:text-slate-400">
          কোথা থেকে কোথায় যাবেন লিখলেই সরাসরি বাসের তালিকা — অপারেটর, সব
          স্টপেজ আর BRTA ভাড়ার হিসাব এক জায়গায়।
        </p>
        <p className="mx-auto mt-3 inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400">
          <RouteIcon className="h-3.5 w-3.5 text-sky-500" />
          {toBnDigit(DHAKA_BUS_ROUTES.length)}টি সংগৃহীত রুট · রুট বদলাতে পারে, কাউন্টারে যাচাই করুন
        </p>
      </div>

      <a
        href="https://buskothay.com"
        target="_blank"
        rel="noopener noreferrer"
        className="group mt-6 flex items-center gap-4 rounded-3xl border border-emerald-200 bg-emerald-50/70 p-4 transition hover:shadow-md dark:border-emerald-900 dark:bg-emerald-950/40 sm:p-5"
      >
        <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-600 text-white">
          <Navigation className="h-5 w-5" />
          <span className="absolute -right-1 -top-1 flex h-3 w-3">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-slate-900" />
          </span>
        </span>
        <span className="min-w-0 flex-1 text-left">
          <span className="block font-bold text-slate-900 dark:text-white">
            লাইভ অবস্থান — ঢাকা চাকা বাস (GPS)
          </span>
          <span className="block text-sm text-slate-500 dark:text-slate-400">
            ম্যাপে আসল অবস্থান ও কাছের বাস দেখুন। অন্য লোকাল বাসের পাবলিক
            লাইভ ফিড এখনো নেই — তাই অনুমান করে অবস্থান দেখানো হয় না।
          </span>
        </span>
        <ExternalLink className="h-5 w-5 shrink-0 text-emerald-600 transition group-hover:translate-x-0.5" />
      </a>

      <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-5">
        <div className="grid items-end gap-3 sm:grid-cols-[1fr_auto_1fr]">
          <label className="block text-left">
            <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-400">
              কোথা থেকে
            </span>
            <span className="relative block">
              <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-sky-500" />
              <input
                value={from}
                onChange={(e) => { setFrom(e.target.value); setShowAll(false); }}
                list="dhaka-bus-stops"
                placeholder="যেমন: মিরপুর ১০"
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 pl-9 pr-3 text-[15px] font-medium text-slate-900 outline-none transition focus:border-sky-400 focus:bg-white focus:ring-4 focus:ring-sky-100 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:ring-sky-900"
              />
            </span>
          </label>
          <button
            type="button"
            aria-label="দিক বদলান"
            onClick={() => { setFrom(to); setTo(from); }}
            className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-sky-600 transition hover:rotate-180 hover:border-sky-300 dark:border-slate-700 dark:bg-slate-800"
          >
            <ArrowLeftRight className="h-5 w-5" />
          </button>
          <label className="block text-left">
            <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-400">
              কোথায় যাবেন
            </span>
            <span className="relative block">
              <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-rose-500" />
              <input
                value={to}
                onChange={(e) => { setTo(e.target.value); setShowAll(false); }}
                list="dhaka-bus-stops"
                placeholder="যেমন: মতিঝিল"
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 pl-9 pr-3 text-[15px] font-medium text-slate-900 outline-none transition focus:border-sky-400 focus:bg-white focus:ring-4 focus:ring-sky-100 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:ring-sky-900"
              />
            </span>
          </label>
        </div>
        <datalist id="dhaka-bus-stops">
          {allStops.map((s) => (
            <option key={s} value={s} />
          ))}
        </datalist>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-slate-400">জনপ্রিয়:</span>
          {POPULAR_PAIRS.map(([a, b]) => (
            <button
              key={`${a}-${b}`}
              type="button"
              onClick={() => { setFrom(a); setTo(b); setShowAll(false); }}
              className="rounded-full border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:border-sky-300 hover:text-sky-700 dark:border-slate-700 dark:text-slate-300 dark:hover:text-sky-300"
            >
              {a} → {b}
            </button>
          ))}
          {searching && (
            <button
              type="button"
              onClick={() => { setFrom(""); setTo(""); setQuery(""); }}
              className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300"
            >
              <X className="h-3.5 w-3.5" /> মুছুন
            </button>
          )}
        </div>

        <div className="mt-4 flex flex-col gap-3 border-t border-slate-100 pt-4 dark:border-slate-800 sm:flex-row sm:items-center">
          <span className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(e) => { setQuery(e.target.value); setShowAll(false); }}
              placeholder="বাসের নাম খুঁজুন — যেমন: শিকড়, Victor Classic"
              className="w-full rounded-full border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-3 text-sm text-slate-900 outline-none transition focus:border-sky-400 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </span>
          <div className="flex gap-1 rounded-full bg-slate-100 p-1 dark:bg-slate-800">
            {SERVICE_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setService(f.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                  service === f.id
                    ? "bg-sky-600 text-white shadow"
                    : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-4 grid gap-4 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:grid-cols-[1fr_auto] sm:items-center sm:p-5">
        <div className="text-left">
          <p className="flex items-center gap-2 font-bold text-slate-900 dark:text-white">
            <Coins className="h-5 w-5 text-amber-500" /> BRTA ভাড়া ক্যালকুলেটর
          </p>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            সিটি বাস ৳২.৭০/কিমি (সর্বনিম্ন ৳১০) · মিনিবাস ৳২.৬০/কিমি
            (সর্বনিম্ন ৳৮)। বাসে টাঙানো অনুমোদিত ভাড়ার চার্টই চূড়ান্ত।
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-4">
            <label className="flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
              দূরত্ব
              <input
                type="range"
                min={1}
                max={40}
                value={km}
                onChange={(e) => setKm(Number(e.target.value))}
                className="w-36 accent-sky-600"
              />
              <span className="font-bold text-slate-900 dark:text-white">
                {toBnDigit(km)} কিমি
              </span>
            </label>
            <label className="flex cursor-pointer items-center gap-1.5 text-sm text-slate-600 dark:text-slate-300">
              <input type="checkbox" checked={minibus} onChange={(e) => setMinibus(e.target.checked)} className="accent-sky-600" />
              মিনিবাস
            </label>
            <label className="flex cursor-pointer items-center gap-1.5 text-sm text-slate-600 dark:text-slate-300">
              <input type="checkbox" checked={student} onChange={(e) => setStudent(e.target.checked)} className="accent-sky-600" />
              <GraduationCap className="h-4 w-4" /> শিক্ষার্থী হাফ ভাড়া
            </label>
          </div>
        </div>
        <div className="rounded-2xl bg-sky-50 px-6 py-4 text-center dark:bg-sky-950/50">
          <p className="text-xs font-bold uppercase tracking-wider text-sky-500">আনুমানিক ভাড়া</p>
          <p className="mt-1 text-3xl font-extrabold text-sky-700 dark:text-sky-300">
            ৳{toBnDigit(finalFare)}
          </p>
        </div>
      </div>

      <p className="mt-8 text-left text-sm font-semibold text-slate-500 dark:text-slate-400">
        {searching
          ? `${toBnDigit(results.length)}টি বাস পাওয়া গেছে`
          : `সব রুট (${toBnDigit(results.length)}টি)`}
      </p>

      {results.length === 0 ? (
        <div className="mt-4 rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center dark:border-slate-700 dark:bg-slate-900">
          <Bus className="mx-auto h-10 w-10 text-slate-300" />
          <p className="mt-3 font-bold text-slate-700 dark:text-slate-200">
            সরাসরি বাস পাওয়া যায়নি
          </p>
          <p className="mx-auto mt-1 max-w-sm text-sm text-slate-500 dark:text-slate-400">
            স্টপের নাম অন্যভাবে লিখে দেখুন, অথবা মাঝপথে বাস বদলে যেতে হতে
            পারে। জনপ্রিয় রুটের চিপ থেকেও শুরু করতে পারেন।
          </p>
        </div>
      ) : (
        <div className="mt-4 grid gap-3 pb-4 text-left md:grid-cols-2">
          {visible.map((bus) => {
            const open = expanded === bus.id;
            return (
              <article
                key={bus.id}
                className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 sm:p-5"
              >
                <div className="flex items-start gap-3">
                  <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${bus.colorClass}`}>
                    <Bus className="h-5 w-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="truncate text-[17px] font-extrabold text-slate-900 dark:text-white">
                      {bus.nameBn}
                    </h3>
                    <p className="truncate text-xs font-medium text-slate-400">{bus.nameEn}</p>
                  </div>
                  <span className="shrink-0 rounded-full bg-sky-50 px-2.5 py-1 text-[11px] font-bold text-sky-700 dark:bg-sky-950 dark:text-sky-300">
                    {bus.serviceTypeBn}
                  </span>
                </div>

                <div className="mt-4 flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
                  <span className="truncate">{bus.originBn}</span>
                  <span className="h-px flex-1 bg-gradient-to-r from-sky-300 via-slate-200 to-rose-300 dark:via-slate-700" />
                  <span className="shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                    {toBnDigit(bus.stopsBn.length)} স্টপ
                  </span>
                  <span className="h-px flex-1 bg-gradient-to-r from-rose-300 via-slate-200 to-sky-300 dark:via-slate-700" />
                  <span className="truncate text-right">{bus.destinationBn}</span>
                </div>

                <p className="mt-2.5 line-clamp-2 text-[13px] leading-relaxed text-slate-500 dark:text-slate-400">
                  {bus.stopsBn.join(" → ")}
                </p>

                <button
                  type="button"
                  onClick={() => setExpanded(open ? null : bus.id)}
                  className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-sky-600 hover:text-sky-700 dark:text-sky-400"
                >
                  সব স্টপেজ দেখুন
                  <ChevronDown className={`h-4 w-4 transition ${open ? "rotate-180" : ""}`} />
                </button>

                {open && (
                  <ol className="mt-3 space-y-0 border-t border-slate-100 pt-3 dark:border-slate-800">
                    {bus.stopsBn.map((stop, i) => {
                      const hit =
                        (from && stopMatches(stop, from)) ||
                        (to && stopMatches(stop, to));
                      return (
                        <li key={`${stop}-${i}`} className="relative flex gap-3 pb-2.5 last:pb-0">
                          {i < bus.stopsBn.length - 1 && (
                            <span className="absolute left-[5px] top-4 h-full w-px bg-slate-200 dark:bg-slate-700" />
                          )}
                          <span
                            className={`relative mt-1 h-[11px] w-[11px] shrink-0 rounded-full ring-2 ${
                              hit
                                ? "bg-sky-500 ring-sky-200 dark:ring-sky-900"
                                : "bg-white ring-slate-300 dark:bg-slate-900 dark:ring-slate-600"
                            }`}
                          />
                          <span className={`text-sm ${hit ? "font-extrabold text-sky-700 dark:text-sky-300" : "text-slate-600 dark:text-slate-300"}`}>
                            {stop}
                          </span>
                        </li>
                      );
                    })}
                  </ol>
                )}
              </article>
            );
          })}
        </div>
      )}

      {!showAll && results.length > 12 && (
        <button
          type="button"
          onClick={() => setShowAll(true)}
          className="mb-6 rounded-full bg-sky-600 px-6 py-3 text-sm font-bold text-white shadow transition hover:bg-sky-700"
        >
          আরও {toBnDigit(results.length - 12)}টি বাস দেখুন
        </button>
      )}
    </section>
  );
}
