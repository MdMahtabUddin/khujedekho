"use client";

// English currency converter (USD/EUR/GBP/SAR/AED -> BDT and back).
// Rates come from /api/forex, which fetches Open Exchange Rates hourly and
// reports isLiveApi. When that fetch fails the API returns reference rates —
// the label below says so instead of claiming "live".
import React, { useCallback, useEffect, useMemo, useState } from "react";

const CODES = ["USD", "EUR", "GBP", "SAR", "AED"] as const;
const NAMES: Record<string, string> = {
  USD: "US Dollar",
  EUR: "Euro",
  GBP: "British Pound",
  SAR: "Saudi Riyal",
  AED: "UAE Dirham",
};
// Reference fallbacks matching the API's own fallback table; replaced on sync.
const FALLBACK: Record<string, number> = { USD: 121.15, EUR: 131.8, GBP: 157.2, SAR: 32.3, AED: 32.98 };

export default function CurrencyEn() {
  const [rates, setRates] = useState<Record<string, number>>(FALLBACK);
  const [status, setStatus] = useState<"syncing" | "live" | "reference">("syncing");
  const [updatedAt, setUpdatedAt] = useState<string | null>(null);
  const [amount, setAmount] = useState(100);
  const [from, setFrom] = useState<string>("USD");

  const sync = useCallback(async () => {
    try {
      const res = await fetch("/api/forex");
      if (!res.ok) throw new Error("bad response");
      const json = await res.json();
      const next: Record<string, number> = { ...FALLBACK };
      for (const c of json.currencies || []) {
        if ((CODES as readonly string[]).includes(c.code) && c.rateInBdt > 0) next[c.code] = c.rateInBdt;
      }
      setRates(next);
      setStatus(json.isLiveApi ? "live" : "reference");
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

  const result = useMemo(() => amount * (rates[from] || 0), [amount, from, rates]);
  const fmt = (n: number, d = 2) => n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });

  return (
    <div className="space-y-6">
      <p className="inline-flex items-center gap-2 rounded-full border border-sky-300 bg-sky-50 px-3 py-1.5 text-xs font-bold text-sky-800 dark:border-sky-800 dark:bg-sky-950 dark:text-sky-300">
        <span className={`h-2 w-2 rounded-full ${status === "live" ? "bg-emerald-500" : "bg-amber-500"}`} />
        {status === "live"
          ? `Mid-market rate via Open Exchange Rates${updatedAt ? ` · ${updatedAt}` : ""}`
          : status === "reference"
            ? "Reference rates — live feed unavailable right now, verify before exchanging"
            : "Syncing rates…"}
      </p>

      <section className="rounded-[2rem] border border-zinc-200/80 bg-white p-6 shadow-[0_18px_50px_-24px_rgba(0,0,0,0.25)] dark:border-zinc-800 dark:bg-zinc-900 sm:p-8">
        <h2 className="text-lg font-black">Convert to Bangladeshi Taka (BDT)</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <label className="block">
            <span className="text-xs font-bold uppercase tracking-wide text-zinc-500">Amount</span>
            <input
              type="number"
              min={0}
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value) || 0)}
              className="mt-1 w-full rounded-xl border border-zinc-300 bg-white px-3 py-2.5 font-semibold dark:border-zinc-700 dark:bg-zinc-950"
            />
          </label>
          <label className="block">
            <span className="text-xs font-bold uppercase tracking-wide text-zinc-500">Currency</span>
            <select
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              className="mt-1 w-full rounded-xl border border-zinc-300 bg-white px-3 py-2.5 font-semibold dark:border-zinc-700 dark:bg-zinc-950"
            >
              {CODES.map((c) => (
                <option key={c} value={c}>
                  {c} — {NAMES[c]}
                </option>
              ))}
            </select>
          </label>
          <div className="rounded-xl bg-sky-50 px-4 py-2.5 dark:bg-sky-950/60">
            <span className="text-xs font-bold uppercase tracking-wide text-sky-700 dark:text-sky-400">
              {fmt(amount)} {from} =
            </span>
            <p className="text-xl font-black text-sky-800 dark:text-sky-300">৳{fmt(result)}</p>
          </div>
        </div>
        <p className="mt-3 text-sm text-zinc-500">
          1 {from} = ৳{fmt(rates[from] || 0)} · ৳1,000 = {fmt(1000 / (rates[from] || 1), 4)} {from}. Banks and
          money changers buy slightly below and sell slightly above this mid-market rate.
        </p>
      </section>

      <section className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {CODES.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setFrom(c)}
            className={`rounded-[1.75rem] border p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg text-left transition-colors ${
              from === c
                ? "border-sky-500 bg-sky-600 text-white"
                : "border-zinc-200 bg-white hover:border-sky-300 dark:border-zinc-800 dark:bg-zinc-900"
            }`}
          >
            <p className={`text-xs font-black uppercase tracking-wide ${from === c ? "text-sky-100" : "text-zinc-500"}`}>
              {c} · {NAMES[c]}
            </p>
            <p className="mt-1 text-lg font-black">৳{fmt(rates[c])}</p>
            <p className={`text-xs ${from === c ? "text-sky-100" : "text-zinc-500"}`}>per 1 {c}</p>
          </button>
        ))}
      </section>
    </div>
  );
}
