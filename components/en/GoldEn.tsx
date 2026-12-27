"use client";

// English gold price board. Initial render uses the recorded BAJUS rates from
// lib/forexRatesData (labelled as such); the client then syncs /api/forex and
// only calls the rate "BAJUS synced" when the API reports isLiveBajus.
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { BAJUS_GOLD_SILVER_RATES, BHORI_IN_GRAMS, type BajusMetalRate } from "@/lib/forexRatesData";

const tk = (n: number) => "৳" + Math.round(n).toLocaleString("en-US");

export default function GoldEn() {
  const [rates, setRates] = useState<BajusMetalRate[]>(BAJUS_GOLD_SILVER_RATES);
  const [status, setStatus] = useState<"recorded" | "synced" | "reference">("recorded");
  const [updatedAt, setUpdatedAt] = useState<string | null>(null);
  const [grams, setGrams] = useState(11.664);
  const [karatId, setKaratId] = useState("gold-22k");

  const sync = useCallback(async () => {
    try {
      const res = await fetch("/api/forex");
      if (!res.ok) throw new Error("bad response");
      const json = await res.json();
      if (Array.isArray(json.goldRates) && json.goldRates.length) setRates(json.goldRates);
      setStatus(json.isLiveBajus ? "synced" : "reference");
      if (json.updatedAt) {
        setUpdatedAt(
          new Date(json.updatedAt).toLocaleString("en-GB", {
            timeZone: "Asia/Dhaka",
            day: "numeric",
            month: "short",
            hour: "numeric",
            minute: "2-digit",
          }) + " (Dhaka time)"
        );
      }
    } catch {
      setStatus("reference");
    }
  }, []);

  useEffect(() => {
    sync();
  }, [sync]);

  const gold = rates.filter((r) => r.metalType === "gold");
  const silver = rates.filter((r) => r.metalType === "silver");
  const selected = useMemo(
    () => rates.find((r) => r.id === karatId) || gold[0],
    [rates, karatId, gold]
  );

  const statusText =
    status === "synced"
      ? `BAJUS rate synced${updatedAt ? ` · ${updatedAt}` : ""}`
      : status === "reference"
        ? "Reference rate — could not sync with BAJUS just now, verify before buying"
        : "Last recorded BAJUS rate — syncing…";

  const table = (title: string, rows: BajusMetalRate[]) => (
    <section className="rounded-[2rem] border border-zinc-200/80 bg-white p-6 shadow-[0_18px_50px_-24px_rgba(0,0,0,0.25)] dark:border-zinc-800 dark:bg-zinc-900 sm:p-8">
      <h2 className="text-lg font-black">{title}</h2>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[520px] text-left text-sm">
          <thead>
            <tr className="border-b border-zinc-200 text-xs uppercase tracking-wide text-zinc-500 dark:border-zinc-800">
              <th className="py-2 pr-3 font-bold">Purity</th>
              <th className="py-2 pr-3 font-bold">Per gram</th>
              <th className="py-2 pr-3 font-bold">Per bhori (11.664 g)</th>
              <th className="py-2 font-bold">Change / bhori</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-b border-zinc-100 last:border-0 dark:border-zinc-800/60">
                <td className="py-3 pr-3 font-bold">{r.caratEn}</td>
                <td className="py-3 pr-3">{tk(r.pricePerGramTk)}</td>
                <td className="py-3 pr-3 font-black text-amber-700 dark:text-amber-400">{tk(r.pricePerBhoriTk)}</td>
                <td className="py-3">
                  {r.changeTkPerBhori === 0 ? (
                    <span className="text-zinc-500">No change</span>
                  ) : (
                    <span className={r.trend === "down" ? "font-semibold text-rose-600" : "font-semibold text-emerald-600"}>
                      {r.trend === "down" ? "▼" : "▲"} {tk(r.changeTkPerBhori)}
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );

  return (
    <div className="space-y-6">
      <p className="inline-flex items-center gap-2 rounded-full border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-800 dark:border-amber-800 dark:bg-amber-950 dark:text-amber-300">
        <span className={`h-2 w-2 rounded-full ${status === "synced" ? "bg-emerald-500" : "bg-amber-500"}`} />
        {statusText}
      </p>

      {table("Gold price in Bangladesh today (BAJUS)", gold)}
      {table("Silver price in Bangladesh today (BAJUS)", silver)}

      <section className="rounded-[2rem] border border-zinc-200/80 bg-white p-6 shadow-[0_18px_50px_-24px_rgba(0,0,0,0.25)] dark:border-zinc-800 dark:bg-zinc-900 sm:p-8">
        <h2 className="text-lg font-black">Gold value calculator</h2>
        <p className="mt-1 text-sm text-zinc-500">
          Metal value only — jewellers add VAT and making charges on top of the BAJUS rate.
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <label className="block">
            <span className="text-xs font-bold uppercase tracking-wide text-zinc-500">Purity</span>
            <select
              value={karatId}
              onChange={(e) => setKaratId(e.target.value)}
              className="mt-1 w-full rounded-xl border border-zinc-300 bg-white px-3 py-2.5 font-semibold dark:border-zinc-700 dark:bg-zinc-950"
            >
              {rates.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.caratEn}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="text-xs font-bold uppercase tracking-wide text-zinc-500">Weight (grams)</span>
            <input
              type="number"
              min={0}
              step={0.001}
              value={grams}
              onChange={(e) => setGrams(Number(e.target.value) || 0)}
              className="mt-1 w-full rounded-xl border border-zinc-300 bg-white px-3 py-2.5 font-semibold dark:border-zinc-700 dark:bg-zinc-950"
            />
          </label>
          <div className="rounded-xl bg-amber-50 px-4 py-2.5 dark:bg-amber-950/60">
            <span className="text-xs font-bold uppercase tracking-wide text-amber-700 dark:text-amber-400">
              Metal value · {(grams / BHORI_IN_GRAMS).toFixed(3)} bhori
            </span>
            <p className="text-xl font-black text-amber-800 dark:text-amber-300">
              {selected ? tk(grams * selected.pricePerGramTk) : "—"}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
