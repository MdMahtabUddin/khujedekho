// components/PrizeBondCheckerWidget.tsx - 100 Taka Bangladesh Bank Prize Bond Instant Multi-Draw Search & Win Checker
"use client";

import React, { useState, useMemo } from "react";
import {
  Gift,
  Search,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  RefreshCw,
  Sparkles,
  Trophy,
  ExternalLink,
  Info,
} from "lucide-react";
import {
  PRIZE_BOND_DRAWS,
  checkPrizeBondMatch,
} from "@/lib/citizenGovPulseData";
import { toBnDigit } from "@/lib/bangladeshDateHelper";

export function PrizeBondCheckerWidget() {
  const [inputVal, setInputVal] = useState<string>("");
  const [hasSearched, setHasSearched] = useState<boolean>(false);
  const [sampleLoaded, setSampleLoaded] = useState<boolean>(false);

  // Parse input numbers (supports comma, space, newline separated, English & Bengali digits)
  const parsedNumbers = useMemo(() => {
    if (!inputVal.trim()) return [];
    // Convert Bengali digits to English
    const bnToEnMap: Record<string, string> = {
      "০": "0", "১": "1", "২": "2", "৩": "3", "৪": "4",
      "৫": "5", "৬": "6", "৭": "7", "৮": "8", "৯": "9",
    };
    const normalized = inputVal.replace(/[০-৯]/g, (d) => bnToEnMap[d] || d);
    const tokens = normalized.split(/[\s,;\n\r]+/);
    const validNums: string[] = [];

    for (const t of tokens) {
      const clean = t.replace(/\D/g, "");
      if (clean.length > 0) {
        validNums.push(clean.padStart(7, "0"));
      }
    }
    return Array.from(new Set(validNums));
  }, [inputVal]);

  const searchResults = useMemo(() => {
    if (!hasSearched || parsedNumbers.length === 0) return null;

    const matches: {
      bondNumber: string;
      drawNumber: number;
      drawDateBn: string;
      tierNameBn: string;
      amountTk: number;
      afterTaxTk: number;
    }[] = [];

    for (const num of parsedNumbers) {
      const result = checkPrizeBondMatch(num);
      if (result.isMatch) {
        for (const d of result.matchedDraws) {
          matches.push({
            bondNumber: num,
            ...d,
          });
        }
      }
    }

    return {
      totalSearched: parsedNumbers.length,
      matches,
      totalWinTk: matches.reduce((sum, m) => sum + m.amountTk, 0),
      totalAfterTaxTk: matches.reduce((sum, m) => sum + m.afterTaxTk, 0),
    };
  }, [hasSearched, parsedNumbers]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (parsedNumbers.length > 0) {
      setHasSearched(true);
    }
  };

  const loadWinningSample = () => {
    // Load a sample test list containing a real winning number from Draw 117
    setInputVal("0825316, 0279841, 0135892, 0999999");
    setHasSearched(true);
    setSampleLoaded(true);
  };

  const clearForm = () => {
    setInputVal("");
    setHasSearched(false);
    setSampleLoaded(false);
  };

  return (
    <div className="w-full my-6 rounded-2xl sm:rounded-3xl border border-amber-500/30 bg-gradient-to-br from-amber-950/60 via-zinc-950 to-orange-950/60 p-4 sm:p-6 lg:p-8 text-white shadow-xl backdrop-blur-xl relative overflow-hidden group hover:border-amber-500/50 transition-all duration-500">
      {/* Animated Traveling Border Beam */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-amber-400 via-orange-300 to-transparent animate-beam-shimmer pointer-events-none" />

      {/* Background radial aura */}
      <div className="absolute -top-20 -right-20 h-56 w-56 rounded-full bg-amber-500/15 blur-3xl pointer-events-none animate-aurora-glow" />
      <div className="absolute -bottom-20 -left-20 h-56 w-56 rounded-full bg-orange-500/10 blur-3xl pointer-events-none animate-pulse-subtle" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 text-zinc-950 shadow-lg shadow-amber-500/30 shrink-0">
            <Trophy className="h-6 w-6 sm:h-7 sm:w-7 text-zinc-950" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                ১০০ টাকার প্রাইজবন্ড ড্র রেজাল্ট চেকার
              </h3>
              <span className="text-[10px] font-black uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/40 px-2 py-0.5 rounded-full">
                বাংলাদেশ ব্যাংক অফিসিয়াল
              </span>
            </div>
            <p className="text-xs sm:text-sm text-zinc-300 mt-1">
              সর্বশেষ ১১৭তম, ১১৬তম ও ১১৫তম ড্র-এর সাথে এক ক্লিকে ইনস্ট্যান্ট ম্যাচিং
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={loadWinningSample}
            className="text-xs font-bold bg-white/10 hover:bg-white/15 text-amber-300 border border-amber-500/30 px-3 py-1.5 rounded-xl transition-all cursor-pointer"
          >
            স্যাম্পল টেস্ট
          </button>
          {inputVal && (
            <button
              type="button"
              onClick={clearForm}
              className="text-xs font-semibold text-zinc-400 hover:text-white px-2 py-1 transition-colors cursor-pointer"
            >
              মুছে ফেলুন
            </button>
          )}
        </div>
      </div>

      {/* Input Search Form */}
      <form onSubmit={handleSearch} className="mt-5">
        <div className="flex flex-col gap-2">
          <label className="text-xs sm:text-sm font-bold text-zinc-200 flex items-center justify-between">
            <span>আপনার প্রাইজবন্ড নম্বর দিন (সিঙ্গেল বা কমা দিয়ে একাধিক):</span>
            <span className="text-[11px] text-zinc-400">৭ ডিজিট (যেমন: ০৮২৫৩১৬ বা 0825316)</span>
          </label>
          <div className="flex flex-col sm:flex-row gap-2.5">
            <div className="relative flex-1">
              <input
                type="text"
                value={inputVal}
                onChange={(e) => {
                  setInputVal(e.target.value);
                  if (hasSearched) setHasSearched(false);
                }}
                placeholder="উদাহরণ: 0825316, 0279841, 0135892 (একাধিক নম্বর কমা দিয়ে লিখুন)"
                className="w-full rounded-xl bg-white/10 border border-white/15 px-4 py-3 text-sm text-white placeholder-zinc-400 focus:outline-hidden focus:border-amber-400 font-mono tracking-wider transition-colors shadow-inner"
              />
            </div>
            <button
              type="submit"
              disabled={parsedNumbers.length === 0}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-zinc-950 font-black px-6 py-3 text-sm transition-all shadow-lg shadow-amber-500/20 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer active:scale-95 shrink-0"
            >
              <Search className="h-4 w-4" />
              <span>রেজাল্ট চেক করুন ({toBnDigit(parsedNumbers.length)}টি)</span>
            </button>
          </div>
        </div>
      </form>

      {/* Search Results Display */}
      {searchResults && (
        <div className="mt-5 pt-5 border-t border-white/10">
          {searchResults.matches.length > 0 ? (
            <div className="rounded-2xl bg-gradient-to-br from-emerald-950/80 to-zinc-950 border border-emerald-500/40 p-4 sm:p-6 shadow-xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-400 shrink-0">
                    <Sparkles className="h-6 w-6 animate-pulse" />
                  </div>
                  <div>
                    <h4 className="text-lg font-black text-emerald-300 flex items-center gap-2">
                      <span>🎉 অভিনন্দন! পুরস্কার বিজয়ী নম্বর পাওয়া গেছে!</span>
                    </h4>
                    <p className="text-xs text-zinc-300">
                      আপনার প্রদানকৃত {toBnDigit(searchResults.totalSearched)}টি নম্বরের মধ্যে{" "}
                      {toBnDigit(searchResults.matches.length)}টি পুরস্কার জিতেছে
                    </p>
                  </div>
                </div>

                <div className="text-left sm:text-right">
                  <div className="text-[11px] font-bold text-zinc-400">সর্বমোট পুরস্কার (ট্যাক্স বাদ দিয়ে):</div>
                  <div className="text-xl sm:text-2xl font-black text-amber-300 font-mono">
                    ৳{toBnDigit(searchResults.totalAfterTaxTk.toLocaleString("en-IN"))}
                  </div>
                  <div className="text-[10px] text-zinc-400">(মূল পুরস্কার: ৳{toBnDigit(searchResults.totalWinTk.toLocaleString("en-IN"))} - ২০% সরকারি উৎসে কর)</div>
                </div>
              </div>

              {/* Matched List */}
              <div className="mt-4 space-y-2.5">
                {searchResults.matches.map((m, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-xl bg-white/5 border border-emerald-500/30 px-4 py-3"
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-base font-black text-white bg-emerald-500/20 border border-emerald-500/40 px-2.5 py-1 rounded-lg">
                        {toBnDigit(m.bondNumber)}
                      </span>
                      <div>
                        <div className="text-sm font-black text-emerald-300">{m.tierNameBn}</div>
                        <div className="text-[11px] text-zinc-400">
                          ড্র #{toBnDigit(m.drawNumber)} ({m.drawDateBn})
                        </div>
                      </div>
                    </div>
                    <div className="text-left sm:text-right">
                      <div className="text-sm font-black text-amber-300 font-mono">
                        প্রদেয় অর্থ: ৳{toBnDigit(m.afterTaxTk.toLocaleString("en-IN"))}
                      </div>
                      <div className="text-[10px] text-zinc-400">বাংলাদেশ ব্যাংক অথবা যেকোনো বাণিজ্যিক ব্যাংকে ক্লেইম করুন</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="rounded-2xl bg-zinc-900/60 border border-white/10 p-4 sm:p-6 text-center">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-zinc-400 mb-2">
                <Info className="h-5 w-5" />
              </div>
              <h4 className="text-base font-bold text-white">
                আপনার দেওয়া নম্বরে কোনো পুরস্কার মেলেনি
              </h4>
              <p className="text-xs text-zinc-400 mt-1 max-w-md mx-auto">
                সর্বশেষ ৩টি ড্র-এর বিজয়ী নম্বরের সাথে মিলিয়ে দেখা হয়েছে। প্রাইজবন্ডের ড্র প্রতি ৩ মাস অন্তর অনুষ্ঠিত হয়। পরবর্তী ড্র পর্যন্ত আপনার বন্ড সংরক্ষণ করুন।
              </p>
            </div>
          )}
        </div>
      )}

      {/* Prize Bond Draws Schedule Summary Table */}
      <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-zinc-300">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-bold text-amber-300">🏆 পুরস্কারসমূহ:</span>
          <span>১ম পুরস্কার: ৬ লাখ ৳</span>
          <span>•</span>
          <span>২য় পুরস্কার: ৩ লাখ ২৫ হাজার ৳</span>
          <span>•</span>
          <span>৩য় পুরস্কার: ১ লাখ ৳</span>
          <span>•</span>
          <span>৪র্থ: ৫০ হাজার ৳</span>
          <span>•</span>
          <span>৫ম: ১০ হাজার ৳</span>
        </div>
        <div className="text-[11px] text-zinc-400">
          ড্র তারিখ: প্রতি বছর ৩১ জানুয়ারি, ৩০ এপ্রিল, ৩১ জুলাই ও ৩১ অক্টোবর
        </div>
      </div>
    </div>
  );
}
