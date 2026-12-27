"use client";

// English travel guide list, built from the same 142-place GhureDekho dataset
// as /tourist-places (English name + district fields). Detailed Bangla guides
// stay on the Bangla page; each card links to Google Maps and the full guide.
import React, { useMemo, useState } from "react";
import Link from "next/link";

export interface EnPlace {
  id: string;
  nameEn: string;
  districtEn: string;
  divisionId: string;
  categoryEn: string;
  googleMapsUrl: string;
}

const DIVISIONS = [
  { id: "all", label: "All Bangladesh" },
  { id: "dhaka", label: "Dhaka" },
  { id: "chattogram", label: "Chattogram" },
  { id: "sylhet", label: "Sylhet" },
  { id: "khulna", label: "Khulna" },
  { id: "rajshahi", label: "Rajshahi" },
  { id: "barishal", label: "Barishal" },
  { id: "rangpur", label: "Rangpur" },
  { id: "mymensingh", label: "Mymensingh" },
];

export default function TravelEn({ places }: { places: EnPlace[] }) {
  const [division, setDivision] = useState("all");
  const [query, setQuery] = useState("");
  const [shown, setShown] = useState(24);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return places.filter(
      (p) =>
        (division === "all" || p.divisionId === division) &&
        (!q || p.nameEn.toLowerCase().includes(q) || p.districtEn.toLowerCase().includes(q))
    );
  }, [places, division, query]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-2">
        {DIVISIONS.map((d) => (
          <button
            key={d.id}
            type="button"
            onClick={() => {
              setDivision(d.id);
              setShown(24);
            }}
            className={`rounded-full px-3.5 py-1.5 text-sm font-bold transition-colors ${
              division === d.id
                ? "bg-orange-600 text-white"
                : "bg-white text-zinc-700 ring-1 ring-zinc-200 hover:ring-orange-300 dark:bg-zinc-900 dark:text-zinc-200 dark:ring-zinc-800"
            }`}
          >
            {d.label}
          </button>
        ))}
        <input
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setShown(24);
          }}
          placeholder="Search a place or district…"
          aria-label="Search places"
          className="ml-auto w-full rounded-full border border-zinc-300 bg-white px-4 py-2 text-sm font-semibold sm:w-64 dark:border-zinc-700 dark:bg-zinc-900"
        />
      </div>

      <p className="text-sm font-semibold text-zinc-500">
        {filtered.length} place{filtered.length === 1 ? "" : "s"}
        {division !== "all" ? ` in ${DIVISIONS.find((d) => d.id === division)?.label} division` : " across 64 districts"}
      </p>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.slice(0, shown).map((p) => (
          <article
            key={p.id}
            className="flex flex-col rounded-[1.75rem] border border-zinc-200/80 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-xl dark:border-zinc-800 dark:bg-zinc-900"
          >
            <p className="text-[11px] font-black uppercase tracking-wide text-orange-600">{p.categoryEn}</p>
            <h3 className="mt-1 font-black leading-snug">{p.nameEn}</h3>
            <p className="mt-1 text-sm text-zinc-500">
              {p.districtEn} district · {DIVISIONS.find((d) => d.id === p.divisionId)?.label} division
            </p>
            <div className="mt-4 flex gap-2 pt-1 mt-auto">
              <a
                href={p.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-orange-600 px-3.5 py-1.5 text-sm font-bold text-white hover:bg-orange-700"
              >
                Open in Maps
              </a>
              <Link
                href="/tourist-places"
                hrefLang="bn-BD"
                className="rounded-full px-3.5 py-1.5 text-sm font-bold text-zinc-600 ring-1 ring-zinc-200 hover:ring-orange-300 dark:text-zinc-300 dark:ring-zinc-700"
              >
                Full guide (বাংলা)
              </Link>
            </div>
          </article>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="rounded-3xl border border-dashed border-zinc-300 bg-white p-8 text-center font-semibold text-zinc-500 dark:border-zinc-700 dark:bg-zinc-900">
          No place matches that search yet.
        </p>
      )}
      {shown < filtered.length && (
        <div className="text-center">
          <button
            type="button"
            onClick={() => setShown((s) => s + 24)}
            className="rounded-full bg-zinc-900 px-5 py-2.5 font-bold text-white hover:bg-zinc-700 dark:bg-white dark:text-zinc-900"
          >
            Show more places ({filtered.length - shown} left)
          </button>
        </div>
      )}
    </div>
  );
}
