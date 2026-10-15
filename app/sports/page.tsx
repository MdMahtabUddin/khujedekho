// app/sports/page.tsx - Dedicated Live Sports Hub (Cricket & Football for Bangladesh)
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import {
  CricketMatch,
  FootballMatch,
  SportsDataPayload,
  getSportsData,
} from "@/lib/sportsData";
import {
  ArrowLeft,
  RefreshCw,
  Trophy,
  Flame,
  Calendar,
  Clock,
  ShieldCheck,
  ChevronRight,
  TrendingUp,
  MapPin,
  Sparkles,
} from "lucide-react";

export default function SportsPage() {
  const { lang } = useLanguage();
  const [sportsData, setSportsData] = useState<SportsDataPayload | null>(null);
  const [activeTab, setActiveTab] = useState<"all" | "cricket" | "football" | "bpl">("all");
  const [filterStatus, setFilterStatus] = useState<"all" | "live" | "upcoming" | "recent">("all");
  const [loading, setLoading] = useState(false);
  const [currentTime, setCurrentTime] = useState("");

  const loadData = async (force = false) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/sports${force ? "?refresh=true" : ""}`, { cache: "no-store" });
      const json = await res.json();
      if (json.success && json.data) {
        setSportsData(json.data);
      } else {
        setSportsData(getSportsData());
      }
    } catch {
      setSportsData(getSportsData());
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
    const updateClock = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        })
      );
    };
    updateClock();
    const clockTimer = setInterval(updateClock, 1000);
    const refreshTimer = setInterval(loadData, 30000); // 30s auto-refresh
    return () => {
      clearInterval(clockTimer);
      clearInterval(refreshTimer);
    };
  }, []);

  const allCricket = sportsData
    ? [...sportsData.liveCricket, ...sportsData.upcomingCricket, ...sportsData.recentCricket]
    : [];

  const allFootball = sportsData
    ? [...sportsData.liveFootball, ...sportsData.upcomingFootball, ...sportsData.recentFootball]
    : [];

  const filteredCricket = allCricket.filter((m) => {
    if (filterStatus === "live" && m.status !== "LIVE") return false;
    if (filterStatus === "upcoming" && m.status !== "UPCOMING") return false;
    if (filterStatus === "recent" && m.status !== "RECENT") return false;
    if (activeTab === "bpl" && m.matchType !== "BPL") return false;
    return true;
  });

  const filteredFootball = allFootball.filter((m) => {
    if (filterStatus === "live" && m.status !== "LIVE") return false;
    if (filterStatus === "upcoming" && m.status !== "UPCOMING") return false;
    if (filterStatus === "recent" && m.status !== "RECENT") return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-zinc-50 pb-20 dark:bg-zinc-950 font-sans">
      {/* Header Banner */}
      <div className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-500 hover:text-emerald-700 dark:text-zinc-400 mb-2 transition-colors"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>{lang === "bn" ? "মূল পাতায় ফিরুন" : "Back to Home"}</span>
              </Link>
              <div className="flex items-center gap-2">
                <span className="flex h-3 w-3 rounded-full bg-rose-500 animate-ping" />
                <h1 className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-zinc-100">
                  {lang === "bn" ? "খেলাধুলা লাইভ স্কোর ও সময়সূচি" : "Live Sports Scores & Match Center"}
                </h1>
              </div>
              <p className="mt-1 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
                {lang === "bn"
                  ? "বাংলাদেশ ক্রিকেট দল, বিপিএল (BPL), জাতীয় ফুটবল দল, ইংলিশ প্রিমিয়ার লিগ (EPL) ও চ্যাম্পিয়ন্স লিগের লাইভ আপডেট।"
                  : "Live scores, ball-by-ball updates, upcoming fixtures & BPL points table."}
              </p>
            </div>

            <div className="flex items-center gap-3 self-start md:self-auto">
              <div className="rounded-2xl border border-zinc-200 bg-zinc-50 px-3.5 py-1.5 text-right dark:border-zinc-800 dark:bg-zinc-800">
                <span className="text-[10px] font-bold text-zinc-500 block">বাংলাদেশ সময় (BST)</span>
                <span className="text-xs font-black text-emerald-800 dark:text-emerald-300 font-mono">
                  {currentTime || "07:00 PM"}
                </span>
              </div>
              <button
                onClick={() => loadData(true)}
                title="রিফ্রেশ করুন"
                className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-xs font-bold text-zinc-700 shadow-xs hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-800 dark:text-zinc-200"
              >
                <RefreshCw className={`h-3.5 w-3.5 text-rose-600 ${loading ? "animate-spin" : ""}`} />
                <span>{lang === "bn" ? "রিফ্রেশ" : "Refresh"}</span>
              </button>
            </div>
          </div>

          {/* Tab Filter Control */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-100 pt-4 dark:border-zinc-800">
            {/* Category Filter */}
            <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none">
              {[
                { id: "all", nameBn: "সব খেলাধুলা", nameEn: "All Sports" },
                { id: "cricket", nameBn: "🏏 ক্রিকেট", nameEn: "Cricket" },
                { id: "football", nameBn: "⚽ ফুটবল", nameEn: "Football" },
                { id: "bpl", nameBn: "🏆 বিপিএল পয়েন্ট টেবিল", nameEn: "BPL Table" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`rounded-2xl px-4 py-2 text-xs font-black transition-all ${
                    activeTab === tab.id
                      ? "bg-rose-600 text-white shadow-xs"
                      : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300"
                  }`}
                >
                  {lang === "bn" ? tab.nameBn : tab.nameEn}
                </button>
              ))}
            </div>

            {/* Status Filter */}
            {activeTab !== "bpl" && (
              <div className="flex items-center gap-1 bg-zinc-100 dark:bg-zinc-800 p-1 rounded-2xl text-xs font-bold">
                {[
                  { id: "all", labelBn: "সব" },
                  { id: "live", labelBn: "🔴 লাইভ" },
                  { id: "upcoming", labelBn: "আসন্ন" },
                  { id: "recent", labelBn: "ফলাফল" },
                ].map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setFilterStatus(s.id as any)}
                    className={`rounded-xl px-3 py-1 text-xs font-bold transition-all ${
                      filterStatus === s.id
                        ? "bg-white text-zinc-900 shadow-xs dark:bg-zinc-900 dark:text-white"
                        : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400"
                    }`}
                  >
                    {s.labelBn}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* ============================================================== */}
        {/* SECTION 1: CRICKET MATCHES */}
        {/* ============================================================== */}
        {(activeTab === "all" || activeTab === "cricket") && (
          <section className="space-y-4">
            <div className="flex items-center justify-between border-b border-zinc-200 pb-2 dark:border-zinc-800">
              <div className="flex items-center gap-2">
                <span className="text-xl">🏏</span>
                <h2 className="text-lg font-black text-zinc-900 dark:text-zinc-100">
                  {lang === "bn" ? "লাইভ ও আসন্ন ক্রিকেট ম্যাচ" : "Cricket Matches & Series"}
                </h2>
              </div>
              <span className="text-xs font-bold text-zinc-500">
                {filteredCricket.length} টি ম্যাচ তালিকাভুক্ত
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {filteredCricket.map((match) => (
                <div
                  key={match.id}
                  className={`rounded-3xl border p-5 shadow-xs transition-all ${
                    match.status === "LIVE"
                      ? "border-rose-400 bg-linear-to-br from-rose-50/70 via-white to-white dark:border-rose-900 dark:from-rose-950/20 dark:via-zinc-900 dark:bg-zinc-900 ring-2 ring-rose-500/10"
                      : "border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900"
                  }`}
                >
                  {/* Top League & Live badge */}
                  <div className="flex items-center justify-between gap-2 border-b border-zinc-100 pb-3 dark:border-zinc-800">
                    <span className="text-xs font-black text-zinc-700 dark:text-zinc-300">
                      {match.tournamentBn} • <span className="text-zinc-500">{match.matchType}</span>
                    </span>

                    {match.status === "LIVE" ? (
                      <span className="flex items-center gap-1.5 rounded-full bg-rose-600 px-3 py-0.5 text-[10px] font-black uppercase text-white shadow-xs animate-pulse">
                        <span className="h-1.5 w-1.5 rounded-full bg-white" />
                        লাইভ
                      </span>
                    ) : match.status === "UPCOMING" ? (
                      <span className="rounded-full bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300 px-2.5 py-0.5 text-[10px] font-bold">
                        {match.startTime}
                      </span>
                    ) : (
                      <span className="rounded-full bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 px-2.5 py-0.5 text-[10px] font-bold">
                        ফলাফল
                      </span>
                    )}
                  </div>

                  {/* Team Scores Card */}
                  <div className="py-4 space-y-3">
                    {/* Team 1 */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <span className="text-2xl">{match.team1.flag}</span>
                        <div>
                          <h3 className="text-base font-black text-zinc-900 dark:text-zinc-100">
                            {match.team1.nameBn}
                          </h3>
                          <span className="text-[11px] text-zinc-500 font-bold">{match.team1.shortName}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        {match.team1.score ? (
                          <>
                            <span className="text-lg font-black text-zinc-900 dark:text-white font-mono">
                              {match.team1.score}
                            </span>
                            {match.team1.overs && (
                              <span className="text-xs text-zinc-500 block font-mono">
                                ({match.team1.overs} ওভার)
                              </span>
                            )}
                          </>
                        ) : (
                          <span className="text-xs text-zinc-400 font-bold">ব্যাট বাকি</span>
                        )}
                      </div>
                    </div>

                    {/* Team 2 */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <span className="text-2xl">{match.team2.flag}</span>
                        <div>
                          <h3 className="text-base font-black text-zinc-900 dark:text-zinc-100">
                            {match.team2.nameBn}
                          </h3>
                          <span className="text-[11px] text-zinc-500 font-bold">{match.team2.shortName}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        {match.team2.score ? (
                          <>
                            <span className="text-lg font-black text-zinc-900 dark:text-white font-mono">
                              {match.team2.score}
                            </span>
                            {match.team2.overs && (
                              <span className="text-xs text-zinc-500 block font-mono">
                                ({match.team2.overs} ওভার)
                              </span>
                            )}
                          </>
                        ) : (
                          <span className="text-xs text-zinc-400 font-bold">ব্যাট বাকি</span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Live Details Sub-panel */}
                  {match.liveDetails && (
                    <div className="rounded-2xl bg-zinc-50 border border-zinc-200/80 p-3.5 dark:bg-zinc-800/60 dark:border-zinc-800 space-y-2.5 text-xs">
                      {match.liveDetails.equationBn && (
                        <div className="font-black text-rose-700 dark:text-rose-400">
                          ⚡ {match.liveDetails.equationBn}
                        </div>
                      )}

                      <div className="grid grid-cols-2 gap-2 text-zinc-700 dark:text-zinc-300">
                        {match.liveDetails.batter1 && (
                          <p>
                            🏏 <strong>{match.liveDetails.batter1.nameBn}</strong>:{" "}
                            {match.liveDetails.batter1.runs} ({match.liveDetails.batter1.balls} বল)
                            {match.liveDetails.batter1.isStriker ? " *" : ""}
                          </p>
                        )}
                        {match.liveDetails.bowler && (
                          <p className="text-right">
                            🎯 <strong>{match.liveDetails.bowler.nameBn}</strong>:{" "}
                            {match.liveDetails.bowler.wickets}/{match.liveDetails.bowler.runs} (
                            {match.liveDetails.bowler.overs} ওভ)
                          </p>
                        )}
                      </div>

                      {/* Recent balls */}
                      <div className="flex items-center gap-1.5 pt-1">
                        <span className="text-[10px] text-zinc-500 font-bold">চলতি ওভার:</span>
                        {match.liveDetails.recentBalls.map((b, i) => (
                          <span
                            key={i}
                            className={`flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-black font-mono ${
                              b === "W"
                                ? "bg-rose-600 text-white"
                                : b === "4" || b === "6"
                                ? "bg-emerald-600 text-white"
                                : "bg-zinc-200 text-zinc-800 dark:bg-zinc-700 dark:text-zinc-200"
                            }`}
                          >
                            {b}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Result Note */}
                  {match.resultBn && (
                    <div className="mt-3 rounded-xl bg-emerald-50 p-2.5 text-xs font-bold text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300 border border-emerald-200/60 dark:border-emerald-900">
                      🏆 {match.resultBn}
                      {match.playerOfTheMatchBn && (
                        <span className="block text-[11px] text-emerald-700 dark:text-emerald-400 mt-0.5">
                          ম্যাচ সেরা: {match.playerOfTheMatchBn}
                        </span>
                      )}
                    </div>
                  )}

                  {/* Venue footer */}
                  <div className="mt-3 flex items-center justify-between text-[11px] text-zinc-500 pt-2 border-t border-zinc-100 dark:border-zinc-800">
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {match.venueBn}
                    </span>
                    <span>{match.statusNoteBn}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ============================================================== */}
        {/* SECTION 2: FOOTBALL MATCHES */}
        {/* ============================================================== */}
        {(activeTab === "all" || activeTab === "football") && (
          <section className="space-y-4">
            <div className="flex items-center justify-between border-b border-zinc-200 pb-2 dark:border-zinc-800">
              <div className="flex items-center gap-2">
                <span className="text-xl">⚽</span>
                <h2 className="text-lg font-black text-zinc-900 dark:text-zinc-100">
                  {lang === "bn" ? "লাইভ ও আসন্ন ফুটবল ম্যাচ" : "Football Matches"}
                </h2>
              </div>
              <span className="text-xs font-bold text-zinc-500">
                {filteredFootball.length} টি ম্যাচ
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {filteredFootball.map((match) => (
                <div
                  key={match.id}
                  className="rounded-3xl border border-zinc-200 bg-white p-5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 space-y-4"
                >
                  <div className="flex items-center justify-between border-b border-zinc-100 pb-3 dark:border-zinc-800">
                    <span className="text-xs font-black text-zinc-700 dark:text-zinc-300">
                      {match.tournamentBn}
                    </span>

                    {match.status === "LIVE" ? (
                      <span className="flex items-center gap-1.5 rounded-full bg-rose-600 px-3 py-0.5 text-[10px] font-black uppercase text-white animate-pulse">
                        <span className="h-1.5 w-1.5 rounded-full bg-white" />
                        {match.minute || "LIVE"}
                      </span>
                    ) : match.status === "UPCOMING" ? (
                      <span className="rounded-full bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300 px-2.5 py-0.5 text-[10px] font-bold">
                        {match.startTime}
                      </span>
                    ) : (
                      <span className="rounded-full bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 px-2.5 py-0.5 text-[10px] font-bold">
                        ফুলটাইম
                      </span>
                    )}
                  </div>

                  {/* Scoreboard */}
                  <div className="flex items-center justify-between py-2">
                    <div className="flex-1 text-center">
                      <span className="text-3xl block mb-1">{match.team1.flag}</span>
                      <h3 className="text-sm font-black text-zinc-900 dark:text-white">
                        {match.team1.nameBn}
                      </h3>
                    </div>

                    <div className="px-4 text-center">
                      {match.team1.goals !== undefined && match.team2.goals !== undefined ? (
                        <div className="text-3xl font-black text-zinc-900 dark:text-white font-mono tracking-wider">
                          {match.team1.goals} - {match.team2.goals}
                        </div>
                      ) : (
                        <span className="text-sm font-black text-zinc-400">VS</span>
                      )}
                      <span className="text-[10px] text-zinc-500 font-bold block mt-1">
                        {match.statusNoteBn}
                      </span>
                    </div>

                    <div className="flex-1 text-center">
                      <span className="text-3xl block mb-1">{match.team2.flag}</span>
                      <h3 className="text-sm font-black text-zinc-900 dark:text-white">
                        {match.team2.nameBn}
                      </h3>
                    </div>
                  </div>

                  {/* Scorers */}
                  {match.scorersBn && match.scorersBn.length > 0 && (
                    <div className="rounded-xl bg-zinc-50 p-2.5 text-[11px] text-zinc-600 dark:bg-zinc-800/60 dark:text-zinc-300">
                      ⚽ <strong>গোলদাতা:</strong> {match.scorersBn.join(", ")}
                    </div>
                  )}

                  <div className="flex items-center justify-between text-[11px] text-zinc-500 pt-2 border-t border-zinc-100 dark:border-zinc-800">
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {match.venueBn}
                    </span>
                    <span>{match.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ============================================================== */}
        {/* SECTION 3: BPL POINTS TABLE */}
        {/* ============================================================== */}
        {(activeTab === "all" || activeTab === "bpl") && sportsData && (
          <section className="rounded-3xl border border-amber-200 bg-white p-6 shadow-xs dark:border-amber-950 dark:bg-zinc-900 space-y-4">
            <div className="flex items-center justify-between border-b border-zinc-100 pb-3 dark:border-zinc-800">
              <div className="flex items-center gap-2">
                <Trophy className="h-5 w-5 text-amber-500" />
                <h2 className="text-base font-black text-zinc-900 dark:text-zinc-100">
                  {lang === "bn" ? "বাংলাদেশ প্রিমিয়ার লিগ (BPL) পয়েন্ট টেবিল" : "BPL Points Table"}
                </h2>
              </div>
              <span className="text-xs font-bold text-amber-700 dark:text-amber-300">
                শীর্ষ ৪ দল প্লে-অফে যাবে
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-zinc-200 text-zinc-500 dark:border-zinc-800 font-bold">
                    <th className="py-2.5 pr-2">পজিশন ও দল</th>
                    <th className="py-2.5 px-3 text-center">ম্যাচ</th>
                    <th className="py-2.5 px-3 text-center">জয়</th>
                    <th className="py-2.5 px-3 text-center">হার</th>
                    <th className="py-2.5 px-3 text-center">NRR</th>
                    <th className="py-2.5 pl-3 text-right">পয়েন্ট</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800 font-medium">
                  {sportsData.bplPointsTable.map((team, idx) => (
                    <tr
                      key={idx}
                      className={`hover:bg-zinc-50 dark:hover:bg-zinc-850 ${
                        idx < 4 ? "bg-amber-50/20 dark:bg-amber-950/10" : ""
                      }`}
                    >
                      <td className="py-3 pr-2 font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-zinc-100 dark:bg-zinc-800 text-[10px] font-black">
                          {idx + 1}
                        </span>
                        <span>{team.teamBn}</span>
                        {idx < 4 && (
                          <span className="text-[9px] text-amber-600 font-bold">★ কোয়ালিফায়ার</span>
                        )}
                      </td>
                      <td className="py-3 px-3 text-center font-mono">{team.played}</td>
                      <td className="py-3 px-3 text-center font-mono text-emerald-600 font-bold">
                        {team.won}
                      </td>
                      <td className="py-3 px-3 text-center font-mono text-rose-600">{team.lost}</td>
                      <td className="py-3 px-3 text-center font-mono">{team.nrr}</td>
                      <td className="py-3 pl-3 text-right font-black text-amber-600 dark:text-amber-400 font-mono text-sm">
                        {team.points}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
