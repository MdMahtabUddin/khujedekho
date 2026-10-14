// components/DhakaTrafficSection.tsx
"use client";

import React, { useState } from "react";
import { useLanguage } from "./LanguageContext";
import { Train, Car, Navigation, AlertCircle, CheckCircle2, Clock, RefreshCw, Send } from "lucide-react";

interface RouteTraffic {
  id: string;
  roadNameBn: string;
  roadNameEn: string;
  status: "clear" | "moderate" | "heavy";
  statusTextBn: string;
  statusTextEn: string;
  updatedMinsAgo: number;
  tipBn: string;
  tipEn: string;
  transportType: "metro" | "road" | "lake";
}

export function DhakaTrafficSection() {
  const { lang } = useLanguage();
  const [reported, setReported] = useState(false);
  const [selectedRoad, setSelectedRoad] = useState("");
  const [userStatus, setUserStatus] = useState<"clear" | "moderate" | "heavy">("moderate");

  const [routes, setRoutes] = useState<RouteTraffic[]>([
    {
      id: "rt-metro",
      roadNameBn: "🚊 মেট্রোরেল (উত্তরা ⇋ মতিঝিল)",
      roadNameEn: "Metro Rail MRT Line-6",
      status: "clear",
      statusTextBn: "🟢 জ্যামমুক্ত ও নির্বিঘ্ন চলাচল",
      statusTextEn: "Smooth running (Every 6 mins)",
      updatedMinsAgo: 5,
      tipBn: "সবচেয়ে দ্রুত যাতায়াতের জন্য মেট্রোরেল ব্যবহার করুন।",
      tipEn: "Fastest way across Dhaka right now.",
      transportType: "metro",
    },
    {
      id: "rt-mirpur",
      roadNameBn: "🚗 মিরপুর রোড (মিরপুর ১০ ⇋ সায়েন্সল্যাব)",
      roadNameEn: "Mirpur Road",
      status: "moderate",
      statusTextBn: "🟡 মাঝারি ট্রাফিক (ধীরগতি)",
      statusTextEn: "Moderate Slow Traffic",
      updatedMinsAgo: 12,
      tipBn: "আসাদগেট ও কলাবাগানে সিগন্যালে কিছুটা অপেক্ষা করতে হবে।",
      tipEn: "Expect 5-10 mins signal delay at Asadgate.",
      transportType: "road",
    },
    {
      id: "rt-kazi-nazrul",
      roadNameBn: "🚙 কাজী নজরুল ইসলাম এভিনিউ (বাংলামোটর ⇋ শাহবাগ)",
      roadNameEn: "Kazi Nazrul Islam Ave",
      status: "clear",
      statusTextBn: "🟢 স্বাভাবিক গতি",
      statusTextEn: "Normal Flow",
      updatedMinsAgo: 8,
      tipBn: "শাহবাগ মোড় পার হতে সময় লাগছে ২ মিনিট।",
      tipEn: "Smooth movement near Shahbagh.",
      transportType: "road",
    },
    {
      id: "rt-progoti",
      roadNameBn: "🚗 প্রগতি সরণি (কুড়িল বিশ্বরোড ⇋ রামপুরা)",
      roadNameEn: "Progoti Shoroni",
      status: "heavy",
      statusTextBn: "🔴 ভারী যানজট",
      statusTextEn: "Heavy Congestion",
      updatedMinsAgo: 15,
      tipBn: "বাড্ডা মোড়ে দীর্ঘ সিগন্যাল, সম্ভব হলে হাতিরঝিল দিয়ে যান।",
      tipEn: "Avoid Badda junction if possible, use Hatirjheel.",
      transportType: "road",
    },
    {
      id: "rt-hatirjheel",
      roadNameBn: "🌊 হাতিরঝিল ওয়াটার ট্যাক্সি ও চক্রাকার বাস",
      roadNameEn: "Hatirjheel Water Taxi & Circular Bus",
      status: "clear",
      statusTextBn: "🟢 দ্রুত ও নিয়মিত সার্ভিস",
      statusTextEn: "Fast & Regular Boats",
      updatedMinsAgo: 6,
      tipBn: "এফডিসি থেকে রামপুরা যেতে বোট ছাড়ছে প্রতি ১০ মিনিটে।",
      tipEn: "Boats running every 10 minutes.",
      transportType: "lake",
    },
  ]);

  const handleReportTraffic = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRoad) return;

    setRoutes((prev) =>
      prev.map((r) => {
        if (r.id === selectedRoad) {
          return {
            ...r,
            status: userStatus,
            statusTextBn:
              userStatus === "clear"
                ? "🟢 জ্যামমুক্ত (লাইভ আপডেট)"
                : userStatus === "moderate"
                ? "🟡 মাঝারি ট্রাফিক (লাইভ আপডেট)"
                : "🔴 ভারী যানজট (লাইভ আপডেট)",
            statusTextEn:
              userStatus === "clear"
                ? "Clear Flow (Live Update)"
                : userStatus === "moderate"
                ? "Moderate (Live Update)"
                : "Heavy Traffic (Live Update)",
            updatedMinsAgo: 1,
          };
        }
        return r;
      })
    );

    setReported(true);
    setTimeout(() => setReported(false), 3000);
  };

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-zinc-200/90 bg-white p-6 sm:p-8 shadow-xs dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-100 pb-5 dark:border-zinc-800">
          <div>
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-ping" />
              <span className="text-xs font-black uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full dark:bg-emerald-950 dark:text-emerald-300">
                {lang === "bn" ? "লাইভ রুট পরিস্থিতি" : "Live Route Status"}
              </span>
              <span className="text-[11px] text-zinc-400 font-medium">Dhaka Metropolitan</span>
            </div>
            <h2 className="text-lg sm:text-2xl font-black text-zinc-900 dark:text-zinc-50 mt-1">
              {lang === "bn"
                ? "🚦 রাস্তায় বের হওয়ার আগে জ্যাম ও রুট দেখে নিন"
                : "🚦 Check Live Traffic Before Leaving Home"}
            </h2>
          </div>

          <div className="flex items-center gap-2 text-xs font-bold text-zinc-500">
            <Clock className="h-3.5 w-3.5 text-emerald-600" />
            <span>{lang === "bn" ? "প্রতি মিনিটে আপডেট হচ্ছে" : "Updated Real-time"}</span>
          </div>
        </div>

        {/* Routes Grid */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {routes.map((route) => (
            <div
              key={route.id}
              className={`rounded-2xl border p-4.5 transition-all ${
                route.status === "clear"
                  ? "border-emerald-200/80 bg-emerald-50/40 dark:border-emerald-900/40 dark:bg-emerald-950/20"
                  : route.status === "moderate"
                  ? "border-amber-200/80 bg-amber-50/40 dark:border-amber-900/40 dark:bg-amber-950/20"
                  : "border-rose-200/80 bg-rose-50/40 dark:border-rose-900/40 dark:bg-rose-950/20"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-bold text-sm text-zinc-900 dark:text-zinc-100">
                  {lang === "bn" ? route.roadNameBn : route.roadNameEn}
                </h3>
                <span className="text-[10px] text-zinc-400 whitespace-nowrap">
                  {lang === "bn" ? `${route.updatedMinsAgo} মি আগে` : `${route.updatedMinsAgo}m ago`}
                </span>
              </div>

              <div className="mt-2 flex items-center gap-1.5">
                <span
                  className={`text-xs font-black ${
                    route.status === "clear"
                      ? "text-emerald-700 dark:text-emerald-300"
                      : route.status === "moderate"
                      ? "text-amber-700 dark:text-amber-300"
                      : "text-rose-700 dark:text-rose-300"
                  }`}
                >
                  {lang === "bn" ? route.statusTextBn : route.statusTextEn}
                </span>
              </div>

              <p className="mt-2 text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed border-t border-zinc-100 dark:border-zinc-800/80 pt-2">
                💡 {lang === "bn" ? route.tipBn : route.tipEn}
              </p>
            </div>
          ))}
        </div>

        {/* Instant User Report Section */}
        <div className="mt-6 pt-5 border-t border-zinc-100 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs text-zinc-600 dark:text-zinc-400 font-medium">
            {lang === "bn"
              ? "আপনি কি এই মুহূর্তে কোনো রাস্তায় আছেন? আপনার এলাকার জ্যামের অবস্থা জানিয়ে অন্য যাত্রীদের সহায়তা করুন।"
              : "Are you on the road right now? Help fellow commuters with a 1-click update."}
          </p>

          <form onSubmit={handleReportTraffic} className="flex flex-wrap items-center gap-2">
            <select
              value={selectedRoad}
              onChange={(e) => setSelectedRoad(e.target.value)}
              className="rounded-xl border border-zinc-200 bg-white px-3 py-1.5 text-xs font-bold text-zinc-800 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
            >
              <option value="">{lang === "bn" ? "রাস্তা নির্বাচন করুন..." : "Select Road..."}</option>
              {routes.map((r) => (
                <option key={r.id} value={r.id}>
                  {lang === "bn" ? r.roadNameBn : r.roadNameEn}
                </option>
              ))}
            </select>

            <select
              value={userStatus}
              onChange={(e) => setUserStatus(e.target.value as any)}
              className="rounded-xl border border-zinc-200 bg-white px-3 py-1.5 text-xs font-bold text-zinc-800 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
            >
              <option value="clear">🟢 জ্যামমুক্ত (Clear)</option>
              <option value="moderate">🟡 মাঝারি জ্যাম (Moderate)</option>
              <option value="heavy">🔴 ভারী জ্যাম (Heavy)</option>
            </select>

            <button
              type="submit"
              disabled={!selectedRoad}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-1.5 text-xs font-bold text-white shadow-xs hover:bg-emerald-700 disabled:opacity-40 transition-all"
            >
              <Send className="h-3 w-3" />
              <span>{lang === "bn" ? "আপডেট দিন" : "Submit"}</span>
            </button>
          </form>
        </div>

        {reported && (
          <div className="mt-3 rounded-xl bg-emerald-600 p-2 text-center text-xs font-bold text-white shadow-md animate-fade-in">
            ✓ {lang === "bn" ? "আপনার ট্রাফিক আপডেট গ্রহণ করা হয়েছে! ধন্যবাদ।" : "Traffic status updated! Thank you."}
          </div>
        )}
      </div>
    </section>
  );
}
