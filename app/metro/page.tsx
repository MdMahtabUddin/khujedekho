// app/metro/page.tsx - Dhaka Metro Rail (MRT Line-6) Live Tracking, Animated Viaduct & Smart Fare Guide
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import { METRO_STATIONS, calculateMetroFare } from "@/lib/extraCivicData";
import {
  getMetroSystemStatus,
  getNextTrainArrivals,
  MetroSystemLiveStatus,
  NextTrainArrival,
} from "@/lib/metroLiveTracking";
import {
  ArrowLeft,
  Train,
  Clock,
  CreditCard,
  MapPin,
  ShieldCheck,
  PhoneCall,
  Sparkles,
  ArrowRight,
  Info,
  Activity,
  Users,
  Compass,
  Radio,
  Timer,
  CheckCircle2,
  Zap,
  Gauge,
  Navigation,
  Volume2,
  ChevronRight,
  Leaf,
  AlertCircle,
} from "lucide-react";

// =========================================================================
// CUSTOM METRO TRAIN SHAPE (KAWASAKI MRT LINE-6 AERO COACH SILHOUETTE)
// Replaces generic red & green dots with real animated MRT train icons
// =========================================================================
interface MetroTrainShapeProps {
  color: "red" | "green" | "teal" | "amber";
  size?: "xs" | "sm" | "md" | "lg";
  isMoving?: boolean;
  direction?: "left" | "right";
  trainNumber?: string;
  className?: string;
}

function MetroTrainShape({
  color = "green",
  size = "md",
  isMoving = false,
  direction = "right",
  trainNumber,
  className = "",
}: MetroTrainShapeProps) {
  const isRed = color === "red";
  const isGreen = color === "green";

  // Width & height scaling
  const dimensions = {
    xs: { w: 32, h: 16, viewBox: "0 0 54 26" },
    sm: { w: 42, h: 20, viewBox: "0 0 54 26" },
    md: { w: 56, h: 26, viewBox: "0 0 54 26" },
    lg: { w: 72, h: 34, viewBox: "0 0 54 26" },
  }[size];

  const stopColor1 = isRed ? "#fb7185" : isGreen ? "#34d399" : "#38bdf8";
  const stopColor2 = isRed ? "#e11d48" : isGreen ? "#059669" : "#0284c7";
  const stopColor3 = isRed ? "#881337" : isGreen ? "#064e3b" : "#0f172a";
  const glowColor = isRed ? "rgba(244,63,94,0.6)" : "rgba(16,185,129,0.6)";

  return (
    <div
      className={`inline-flex items-center gap-1 relative ${
        direction === "left" ? "-scale-x-100" : ""
      } ${className}`}
    >
      <div
        className={`relative inline-block transition-transform duration-300 ${
          isMoving ? "animate-pulse" : ""
        }`}
        style={{ filter: `drop-shadow(0 0 6px ${glowColor})` }}
      >
        <svg
          width={dimensions.w}
          height={dimensions.h}
          viewBox={dimensions.viewBox}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id={`mrtBody-${color}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={stopColor1} />
              <stop offset="55%" stopColor={stopColor2} />
              <stop offset="100%" stopColor={stopColor3} />
            </linearGradient>
            <linearGradient id={`mrtCockpit-${color}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0f172a" />
              <stop offset="100%" stopColor="#1e293b" />
            </linearGradient>
          </defs>

          {/* Roof Pantograph (Overhead DC Wire Collector) */}
          <path d="M15 4 L21 1.5 L27 1.5 L23 4" stroke="#94a3b8" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="19" y1="1.5" x2="29" y2="1.5" stroke="#e2e8f0" strokeWidth="1.5" strokeLinecap="round" />

          {/* Aerodynamic Kawasaki Streamlined Body Profile */}
          <path
            d="M3 7 C3 5 4.5 4 6.5 4 L41 4 C46 4 51 8 52.5 13.5 C51 19 46 22 41 22 L6.5 22 C4.5 22 3 21 3 19 Z"
            fill={`url(#mrtBody-${color})`}
            stroke="#ffffff"
            strokeWidth="0.8"
            strokeOpacity="0.6"
          />

          {/* Front Bullet Cockpit Windshield */}
          <path
            d="M39 6.5 L47 10.5 C48.5 11.5 48.5 14 47 15 L39 18.5 Z"
            fill={`url(#mrtCockpit-${color})`}
            stroke="#38bdf8"
            strokeWidth="0.7"
          />
          {/* Cockpit Sun Reflection Line */}
          <path d="M41 8.5 L46 11.5" stroke="#ffffff" strokeWidth="0.8" strokeLinecap="round" opacity="0.8" />

          {/* 4 Illuminated Passenger Windows */}
          <rect x="7" y="7.5" width="5.5" height="5.5" rx="1" fill="#0f172a" />
          <rect x="15" y="7.5" width="5.5" height="5.5" rx="1" fill="#0f172a" />
          <rect x="23" y="7.5" width="5.5" height="5.5" rx="1" fill="#0f172a" />
          <rect x="31" y="7.5" width="5.5" height="5.5" rx="1" fill="#0f172a" />

          {/* Warm Interior LED Glow */}
          <rect x="7.8" y="8.3" width="3.9" height="3.9" rx="0.5" fill="#fef08a" opacity="0.9" />
          <rect x="15.8" y="8.3" width="3.9" height="3.9" rx="0.5" fill="#fef08a" opacity="0.9" />
          <rect x="23.8" y="8.3" width="3.9" height="3.9" rx="0.5" fill="#fef08a" opacity="0.9" />
          <rect x="31.8" y="8.3" width="3.9" height="3.9" rx="0.5" fill="#fef08a" opacity="0.9" />

          {/* High-speed White Livery Body Stripe */}
          <path d="M4 16 L43 16" stroke="#ffffff" strokeWidth="1.2" opacity="0.9" />

          {/* Dual High-Intensity LED Headlights */}
          <circle cx="50" cy="16.5" r="1.8" fill="#ffffff" />
          <circle cx="50" cy="16.5" r="1" fill="#fef08a" />

          {/* Running Bogies / Undercarriage Wheels */}
          <rect x="8" y="22" width="7" height="2" rx="0.8" fill="#334155" />
          <circle cx="9.5" cy="23.5" r="1.2" fill="#64748b" />
          <circle cx="13.5" cy="23.5" r="1.2" fill="#64748b" />

          <rect x="28" y="22" width="7" height="2" rx="0.8" fill="#334155" />
          <circle cx="29.5" cy="23.5" r="1.2" fill="#64748b" />
          <circle cx="33.5" cy="23.5" r="1.2" fill="#64748b" />
        </svg>

        {/* Speed streak lines when moving */}
        {isMoving && (
          <div className="absolute -left-2 top-2 flex flex-col gap-0.5 opacity-70 pointer-events-none">
            <span className="h-0.5 w-2 rounded-full bg-white/80 animate-pulse" />
            <span className="h-0.5 w-3 rounded-full bg-white/60 animate-pulse" />
          </div>
        )}
      </div>

      {trainNumber && (
        <span
          className={`font-mono font-black text-[9px] px-1 py-0.2 rounded-sm ${
            direction === "left" ? "-scale-x-100" : ""
          } ${
            isRed
              ? "bg-rose-950 text-rose-300 border border-rose-500/40"
              : "bg-emerald-950 text-emerald-300 border border-emerald-500/40"
          }`}
        >
          {trainNumber}
        </span>
      )}
    </div>
  );
}

// Directional Metro Badge (Replaces plain text with shape)
function MetroShapeBadge({
  color,
  label,
  subLabel,
  direction = "right",
  isMoving = true,
}: {
  color: "red" | "green";
  label: string;
  subLabel?: string;
  direction?: "left" | "right";
  isMoving?: boolean;
}) {
  const isRed = color === "red";
  return (
    <div
      className={`inline-flex items-center gap-2.5 px-3 py-1.5 rounded-2xl border transition-all shadow-xs ${
        isRed
          ? "border-rose-400/60 bg-gradient-to-r from-rose-500/15 via-rose-500/5 to-transparent text-rose-900 dark:text-rose-200 dark:bg-rose-950/40"
          : "border-emerald-400/60 bg-gradient-to-r from-emerald-500/15 via-emerald-500/5 to-transparent text-emerald-900 dark:text-emerald-200 dark:bg-emerald-950/40"
      }`}
    >
      <MetroTrainShape color={color} size="sm" direction={direction} isMoving={isMoving} />
      <div className="text-left">
        <span className="font-black text-xs block leading-tight">{label}</span>
        {subLabel && <span className="text-[10px] opacity-80 block">{subLabel}</span>}
      </div>
    </div>
  );
}

export default function MetroPage() {
  const { lang } = useLanguage();
  const [fromStationId, setFromStationId] = useState<string>("uttara-north");
  const [toStationId, setToStationId] = useState<string>("motijheel");
  const [trackedStationId, setTrackedStationId] = useState<string>("farmgate");

  // Dynamic live speed state to give realistic running feel (70 - 85 km/h)
  const [liveSpeed, setLiveSpeed] = useState<number>(82);

  // Live Metro State
  const [systemStatus, setSystemStatus] = useState<MetroSystemLiveStatus>(getMetroSystemStatus());
  const [arrivals, setArrivals] = useState<{
    downTrain: NextTrainArrival | null;
    upTrain: NextTrainArrival | null;
  }>(getNextTrainArrivals(trackedStationId));

  // Ticker to update countdown every second and oscillate running speed
  useEffect(() => {
    const interval = setInterval(() => {
      const nowBst = new Date();
      setSystemStatus(getMetroSystemStatus(nowBst));
      setArrivals(getNextTrainArrivals(trackedStationId, nowBst));

      // Realistic speed variance between 74 and 84 km/h
      setLiveSpeed(76 + Math.floor(Math.sin(Date.now() / 3000) * 6 + 3));
    }, 1000);
    return () => clearInterval(interval);
  }, [trackedStationId]);

  const fareResult = calculateMetroFare(fromStationId, toStationId);

  const swapStations = () => {
    const temp = fromStationId;
    setFromStationId(toStationId);
    setToStationId(temp);
  };

  const trackedStation =
    METRO_STATIONS.find((s) => s.id === trackedStationId) || METRO_STATIONS[10];

  // Up & Down trains active count
  const upTrains = systemStatus.activeTrains.filter((t) => t.direction === "UP");
  const downTrains = systemStatus.activeTrains.filter((t) => t.direction === "DOWN");

  return (
    <div className="min-h-screen bg-zinc-50 pb-20 dark:bg-zinc-950 font-sans">
      {/* Top Header */}
      <div className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900 shadow-2xs">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-500 hover:text-emerald-700 dark:text-zinc-400 transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{lang === "bn" ? "মূল পাতায় ফিরুন" : "Back to Home"}</span>
            </Link>

            <div className="flex items-center gap-2">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span>বাংলাদেশ সময়: {systemStatus.currentBstTimeStr} (BST)</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-tr from-emerald-600 via-teal-600 to-emerald-700 text-white shadow-lg shadow-emerald-600/30 shrink-0">
                <Train className="h-8 w-8 animate-pulse" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-zinc-100 tracking-tight">
                    ঢাকা মেট্রোরেল (MRT-6) লাইভ ট্র্যাকার
                  </h1>
                  <span className="text-[11px] bg-emerald-600 text-white px-2.5 py-0.5 rounded-full font-black animate-pulse shadow-xs">
                    LIVE
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-0.5">
                  উত্তরা উত্তর (দিয়াবাড়ী) ⇋ মতিঝিল ১৬টি স্টেশনের লাইভ ট্রেন রানিং স্ট্যাটাস, আগমন কাউন্টডাউন ও ভাড়া।
                </p>
              </div>
            </div>

            {/* Quick Live Running Telemetry HUD */}
            <div className="flex items-center gap-2 flex-wrap">
              <div className="flex items-center gap-2 rounded-2xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 px-3.5 py-2 text-xs">
                <Gauge className="h-4 w-4 text-emerald-600 dark:text-emerald-400 animate-spin-slow" />
                <div>
                  <span className="text-[10px] text-zinc-400 block font-bold leading-none">লাইভ ক্রুজ স্পিড</span>
                  <span className="font-mono font-black text-emerald-600 dark:text-emerald-400 text-sm">
                    {systemStatus.isOpen ? `${liveSpeed} কিমি/ঘণ্টা` : "০ কিমি/ঘণ্টা"}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 rounded-2xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 px-3.5 py-2 text-xs">
                <Zap className="h-4 w-4 text-amber-500 animate-pulse" />
                <div>
                  <span className="text-[10px] text-zinc-400 block font-bold leading-none">ক্যাটেনারি ভোল্টেজ</span>
                  <span className="font-mono font-black text-zinc-800 dark:text-zinc-200 text-sm">
                    {systemStatus.isOpen ? "১৫০০V DC" : "স্ট্যান্ডবাই"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-7 space-y-7">
        {/* ============================================================== */}
        {/* 1. REAL-TIME NEXT TRAIN ARRIVAL COUNTDOWN HERO */}
        {/* ============================================================== */}
        <div className="rounded-3xl border border-teal-500/30 bg-gradient-to-br from-teal-950 via-zinc-900 to-emerald-950 text-white p-6 sm:p-8 shadow-2xl relative overflow-hidden space-y-6">
          {/* Subtle moving viaduct rail backdrop */}
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#14b8a6_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
          <div className="absolute top-0 right-0 -mt-10 -mr-10 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-5 relative z-10">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3 py-1 text-xs font-bold text-teal-200 backdrop-blur-md mb-2">
                <Timer className="h-3.5 w-3.5 text-teal-300 animate-pulse" />
                <span>প্ল্যাটফর্ম ডিসপ্লে বোর্ড • লাইভ কাউন্টডাউন</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black flex items-center gap-2">
                <MapPin className="h-6 w-6 text-emerald-400" />
                <span>{trackedStation.nameBn} স্টেশন ({trackedStation.areaBn})</span>
              </h2>
              <p className="text-xs text-teal-100/80 mt-1">
                স্টেশন সিলেক্ট করুন — সাথে সাথে উভয় প্ল্যাটফর্মের পরবর্তী ট্রেনের নির্ধারিত সময় ও মিনিট-সেকেন্ড কাউন্টডাউন পরিবর্তিত হবে।
              </p>
            </div>

            {/* Station Quick Selector */}
            <div className="space-y-1 relative z-10">
              <label className="text-xs font-bold text-teal-200 block">
                স্টেশন নির্বাচন করুন:
              </label>
              <select
                value={trackedStationId}
                onChange={(e) => setTrackedStationId(e.target.value)}
                className="rounded-2xl border border-teal-400/50 bg-teal-950/90 px-4 py-2.5 text-xs font-bold text-white shadow-md focus:outline-hidden focus:ring-2 focus:ring-emerald-400 cursor-pointer"
              >
                {METRO_STATIONS.map((st) => (
                  <option key={st.id} value={st.id} className="text-zinc-900 bg-white">
                    {st.order}. {st.nameBn} ({st.areaBn})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Dual Direction Live Cards (Motijheel: GREEN MetroShape, Uttara: RED MetroShape) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 relative z-10">
            {/* Direction 1: Towards Motijheel (Down line -> GREEN / সবুজ ট্রেন শেপ) */}
            <div className="rounded-2xl bg-gradient-to-br from-emerald-950/80 via-zinc-900 to-zinc-900 p-5 backdrop-blur-md border border-emerald-500/50 space-y-3 shadow-lg relative overflow-hidden group hover:border-emerald-400 transition-all">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <MetroTrainShape color="green" size="sm" direction="right" isMoving={true} />
                  <div>
                    <span className="text-xs font-black text-emerald-300 block">
                      মতিঝিল অভিমুখী (ডাউন-লাইন)
                    </span>
                    <span className="text-[10px] text-emerald-400/80 font-mono">ট্রেন অগ্রসরমান</span>
                  </div>
                </div>

                <span className="text-[10px] bg-emerald-500/20 text-emerald-200 border border-emerald-400/40 px-2.5 py-0.5 rounded-full font-bold shrink-0">
                  প্ল্যাটফর্ম ২ (দক্ষিণগামী)
                </span>
              </div>

              {arrivals.downTrain ? (
                <div className="space-y-3 pt-1">
                  <div className="flex items-baseline justify-between">
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl sm:text-5xl font-black font-mono text-emerald-300 tracking-tight drop-shadow-[0_0_12px_rgba(52,211,153,0.5)]">
                        {String(arrivals.downTrain.minutesUntilArrival).padStart(2, "0")}:
                        {String(arrivals.downTrain.secondsUntilArrival).padStart(2, "0")}
                      </span>
                      <span className="text-xs text-emerald-200 font-bold">মিনিট বাকি</span>
                    </div>

                    <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-950/60 px-2 py-1 rounded-lg border border-emerald-800">
                      ETA {arrivals.downTrain.scheduledTimeStr}
                    </span>
                  </div>

                  {/* Animated Arrival Progress Bar */}
                  <div className="space-y-1">
                    <div className="h-2 w-full bg-emerald-950 rounded-full overflow-hidden border border-emerald-800/60 p-0.5">
                      <div
                        className="h-full bg-gradient-to-r from-teal-400 to-emerald-400 rounded-full transition-all duration-1000 animate-pulse"
                        style={{
                          width: `${Math.max(
                            8,
                            100 -
                              ((arrivals.downTrain.minutesUntilArrival * 60 +
                                arrivals.downTrain.secondsUntilArrival) /
                                (arrivals.downTrain.headwayMinutes * 60)) *
                                100
                          )}%`,
                        }}
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between text-xs text-emerald-100/90 pt-2 border-t border-emerald-500/20">
                    <div>
                      কোচ ভিড়: <strong className="text-amber-300">{arrivals.downTrain.crowdLevel}</strong>
                    </div>
                    <div>
                      ব্যবধান: <strong>{arrivals.downTrain.headwayMinutes} মিনিট</strong>
                    </div>
                    <div>
                      গতি: <strong>{liveSpeed} km/h</strong>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="py-4 text-xs text-zinc-300">
                  মতিঝিল শেষ স্টেশন হওয়ায় এখান থেকে কোনো দক্ষিণগামী ট্রেন নেই।
                </div>
              )}
            </div>

            {/* Direction 2: Towards Uttara North (Up line -> RED / লাল ট্রেন শেপ) */}
            <div className="rounded-2xl bg-gradient-to-br from-rose-950/80 via-zinc-900 to-zinc-900 p-5 backdrop-blur-md border border-rose-500/50 space-y-3 shadow-lg relative overflow-hidden group hover:border-rose-400 transition-all">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <MetroTrainShape color="red" size="sm" direction="left" isMoving={true} />
                  <div>
                    <span className="text-xs font-black text-rose-300 block">
                      উত্তরা উত্তর (দিয়াবাড়ী) অভিমুখী (আপ-লাইন)
                    </span>
                    <span className="text-[10px] text-rose-400/80 font-mono">ট্রেন অগ্রসরমান</span>
                  </div>
                </div>

                <span className="text-[10px] bg-rose-500/20 text-rose-200 border border-rose-400/40 px-2.5 py-0.5 rounded-full font-bold shrink-0">
                  প্ল্যাটফর্ম ১ (উত্তরগামী)
                </span>
              </div>

              {arrivals.upTrain ? (
                <div className="space-y-3 pt-1">
                  <div className="flex items-baseline justify-between">
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl sm:text-5xl font-black font-mono text-rose-300 tracking-tight drop-shadow-[0_0_12px_rgba(251,113,133,0.5)]">
                        {String(arrivals.upTrain.minutesUntilArrival).padStart(2, "0")}:
                        {String(arrivals.upTrain.secondsUntilArrival).padStart(2, "0")}
                      </span>
                      <span className="text-xs text-rose-200 font-bold">মিনিট বাকি</span>
                    </div>

                    <span className="text-xs font-mono font-bold text-rose-400 bg-rose-950/60 px-2 py-1 rounded-lg border border-rose-800">
                      ETA {arrivals.upTrain.scheduledTimeStr}
                    </span>
                  </div>

                  {/* Animated Arrival Progress Bar */}
                  <div className="space-y-1">
                    <div className="h-2 w-full bg-rose-950 rounded-full overflow-hidden border border-rose-800/60 p-0.5">
                      <div
                        className="h-full bg-gradient-to-r from-orange-400 to-rose-400 rounded-full transition-all duration-1000 animate-pulse"
                        style={{
                          width: `${Math.max(
                            8,
                            100 -
                              ((arrivals.upTrain.minutesUntilArrival * 60 +
                                arrivals.upTrain.secondsUntilArrival) /
                                (arrivals.upTrain.headwayMinutes * 60)) *
                                100
                          )}%`,
                        }}
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between text-xs text-rose-100/90 pt-2 border-t border-rose-500/20">
                    <div>
                      কোচ ভিড়: <strong className="text-amber-300">{arrivals.upTrain.crowdLevel}</strong>
                    </div>
                    <div>
                      ব্যবধান: <strong>{arrivals.upTrain.headwayMinutes} মিনিট</strong>
                    </div>
                    <div>
                      গতি: <strong>{liveSpeed - 2} km/h</strong>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="py-4 text-xs text-zinc-300">
                  উত্তরা উত্তর প্রথম স্টেশন হওয়ায় এখান থেকে কোনো উত্তরগামী ট্রেন নেই।
                </div>
              )}
            </div>
          </div>

          {/* Sound Notification & Operational Notice */}
          <div className="text-[11px] text-teal-200/90 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/10 relative z-10">
            <div className="flex items-center gap-2">
              <span className="h-6 w-6 rounded-full bg-white/15 flex items-center justify-center shrink-0">
                <Volume2 className="h-3.5 w-3.5 text-teal-300" />
              </span>
              <span>
                <strong>স্টেশন অডিও ঘোষণা:</strong> পরবর্তী ট্রেন দ্রুত প্ল্যাটফর্মে প্রবেশ করছে, অনুগ্রহ করে হলুদ নিরাপত্তা রেখার পেছনে অবস্থান করুন।
              </span>
            </div>

            <span className="font-semibold text-white/90 shrink-0">
              মেট্রোরেল হেল্পলাইন: <strong>১৬১২২</strong>
            </span>
          </div>
        </div>

        {/* ============================================================== */}
        {/* 2. VISUAL DUAL-TRACK RUNNING VIADUCT WITH METROSHAPES */}
        {/* ============================================================== */}
        <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-100 pb-4 dark:border-zinc-800">
            <div>
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-ping" />
                <h3 className="font-black text-lg text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                  <span>১৬টি স্টেশনের লাইভ ভায়াডাক্ট ও রানিং ট্রেন ট্র্যাক</span>
                </h3>
              </div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                বর্তমানে ঢাকা এমআরটি লাইন-৬ এ <strong>{systemStatus.activeTrainsCount}টি ট্রেন</strong> সার্বক্ষণিক চলমান অবস্থায় রয়েছে।
              </p>
            </div>

            {/* Custom Metroshape Legend (Replaced red & green circle dots!) */}
            <div className="flex items-center gap-2 flex-wrap">
              <MetroShapeBadge
                color="red"
                direction="left"
                label="উত্তরা উত্তর অভিমুখী"
                subLabel="আপ-লাইন (প্ল্যাটফর্ম ১)"
              />
              <MetroShapeBadge
                color="green"
                direction="right"
                label="মতিঝিল অভিমুখী"
                subLabel="ডাউন-লাইন (প্ল্যাটফর্ম ২)"
              />
            </div>
          </div>

          {/* Interactive Dual-Track Continuous Elevated Rail Visualizer */}
          <div className="rounded-2xl bg-zinc-950 p-4 sm:p-5 border border-zinc-800 shadow-inner overflow-x-auto scrollbar-none relative space-y-4">
            <div className="min-w-[850px] space-y-3">
              {/* Top Track: Red Line (Towards Uttara North, UP line) */}
              <div className="flex items-center gap-2 bg-rose-950/30 p-2.5 rounded-xl border border-rose-900/40 relative">
                <span className="text-[10px] font-black uppercase text-rose-300 w-28 shrink-0 flex items-center gap-1.5">
                  <MetroTrainShape color="red" size="xs" direction="left" isMoving={true} />
                  <span>আপ-ট্র্যাক</span>
                </span>
                
                {/* 16 Station Points along the top track */}
                <div className="flex-1 flex items-center justify-between relative">
                  {/* Glowing Rail Line */}
                  <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-1 bg-gradient-to-r from-rose-600 via-rose-500 to-rose-600 rounded-full opacity-80" />
                  
                  {METRO_STATIONS.map((st) => {
                    const hasUpTrain = upTrains.some((t) => t.currentStationId === st.id);
                    const isSelected = st.id === trackedStationId;
                    return (
                      <button
                        key={`up-${st.id}`}
                        onClick={() => setTrackedStationId(st.id)}
                        title={`${st.nameBn} - আপ লাইন`}
                        className="relative z-10 flex flex-col items-center group cursor-pointer focus:outline-hidden"
                      >
                        {hasUpTrain ? (
                          <div className="animate-bounce">
                            <MetroTrainShape color="red" size="xs" direction="left" isMoving={true} />
                          </div>
                        ) : (
                          <span
                            className={`h-3 w-3 rounded-full border transition-all ${
                              isSelected
                                ? "bg-rose-400 border-white ring-2 ring-rose-500 scale-125"
                                : "bg-zinc-800 border-rose-700/60 group-hover:bg-rose-600"
                            }`}
                          />
                        )}
                        <span className="text-[9px] text-zinc-400 mt-1 truncate max-w-[50px] text-center font-bold group-hover:text-rose-300">
                          {st.nameBn.replace(" উত্তর", "").replace(" সেন্টার", "").replace(" দক্ষিণ", "")}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Bottom Track: Green Line (Towards Motijheel, DOWN line) */}
              <div className="flex items-center gap-2 bg-emerald-950/30 p-2.5 rounded-xl border border-emerald-900/40 relative">
                <span className="text-[10px] font-black uppercase text-emerald-300 w-28 shrink-0 flex items-center gap-1.5">
                  <MetroTrainShape color="green" size="xs" direction="right" isMoving={true} />
                  <span>ডাউন-ট্র্যাক</span>
                </span>

                {/* 16 Station Points along the bottom track */}
                <div className="flex-1 flex items-center justify-between relative">
                  {/* Glowing Rail Line */}
                  <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-1 bg-gradient-to-r from-emerald-600 via-teal-500 to-emerald-600 rounded-full opacity-80" />

                  {METRO_STATIONS.map((st) => {
                    const hasDownTrain = downTrains.some((t) => t.currentStationId === st.id);
                    const isSelected = st.id === trackedStationId;
                    return (
                      <button
                        key={`down-${st.id}`}
                        onClick={() => setTrackedStationId(st.id)}
                        title={`${st.nameBn} - ডাউন লাইন`}
                        className="relative z-10 flex flex-col items-center group cursor-pointer focus:outline-hidden"
                      >
                        {hasDownTrain ? (
                          <div className="animate-bounce">
                            <MetroTrainShape color="green" size="xs" direction="right" isMoving={true} />
                          </div>
                        ) : (
                          <span
                            className={`h-3 w-3 rounded-full border transition-all ${
                              isSelected
                                ? "bg-emerald-400 border-white ring-2 ring-emerald-500 scale-125"
                                : "bg-zinc-800 border-emerald-700/60 group-hover:bg-emerald-600"
                            }`}
                          />
                        )}
                        <span className="text-[9px] text-zinc-400 mt-1 truncate max-w-[50px] text-center font-bold group-hover:text-emerald-300">
                          {st.nameBn.replace(" উত্তর", "").replace(" সেন্টার", "").replace(" দক্ষিণ", "")}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* 16-Station Interactive Cards Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-2.5 pt-1">
            {METRO_STATIONS.map((st) => {
              const isSelected = st.id === trackedStationId;
              const trainsAtStation = systemStatus.activeTrains.filter(
                (t) => t.currentStationId === st.id
              );
              const hasUpTrain = trainsAtStation.some((t) => t.direction === "UP");
              const hasDownTrain = trainsAtStation.some((t) => t.direction === "DOWN");
              const hasAnyTrain = hasUpTrain || hasDownTrain;

              return (
                <button
                  key={st.id}
                  onClick={() => setTrackedStationId(st.id)}
                  className={`p-3 rounded-2xl border text-left transition-all relative flex flex-col justify-between min-h-[105px] group cursor-pointer ${
                    isSelected
                      ? "border-emerald-500 bg-emerald-50/80 dark:bg-emerald-950/40 ring-2 ring-emerald-500 shadow-md scale-[1.02]"
                      : hasAnyTrain
                      ? "border-zinc-300 bg-white dark:border-zinc-700 dark:bg-zinc-850 shadow-sm hover:border-emerald-400"
                      : "border-zinc-200 bg-zinc-50/70 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-850 dark:hover:bg-zinc-800"
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <span
                      className={`h-5 w-5 rounded-full flex items-center justify-center text-[10px] font-black ${
                        isSelected
                          ? "bg-emerald-600 text-white"
                          : "bg-zinc-200 text-zinc-700 dark:bg-zinc-700 dark:text-zinc-300"
                      }`}
                    >
                      {st.order}
                    </span>

                    {/* Live Metro Shape Train Badges */}
                    <div className="flex items-center gap-1">
                      {hasUpTrain && (
                        <div title="উত্তরা অভিমুখী আপ-ট্রেন অবস্থান করছে" className="animate-bounce">
                          <MetroTrainShape color="red" size="xs" direction="left" isMoving={true} />
                        </div>
                      )}
                      {hasDownTrain && (
                        <div title="মতিঝিল অভিমুখী ডাউন-ট্রেন অবস্থান করছে" className="animate-bounce">
                          <MetroTrainShape color="green" size="xs" direction="right" isMoving={true} />
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="mt-2">
                    <h4
                      className={`text-xs font-black truncate leading-tight ${
                        isSelected
                          ? "text-emerald-900 dark:text-emerald-300"
                          : "text-zinc-800 dark:text-zinc-200"
                      }`}
                    >
                      {st.nameBn}
                    </h4>
                    <span className="text-[10px] text-zinc-400 block truncate mt-0.5">
                      {st.areaBn}
                    </span>
                  </div>

                  {hasAnyTrain && (
                    <div className="mt-1 pt-1 border-t border-zinc-100 dark:border-zinc-800 flex items-center gap-1 text-[9px] font-bold text-emerald-600 dark:text-emerald-400">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping" />
                      <span>ট্রেন সচল</span>
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Dual Fleet Breakdown with Metroshapes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-zinc-100 dark:border-zinc-800">
            {/* Red Fleet: Towards Uttara North */}
            <div className="rounded-2xl border border-rose-200 bg-rose-50/40 dark:border-rose-900/40 dark:bg-rose-950/20 p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <MetroTrainShape color="red" size="sm" direction="left" isMoving={true} />
                  <span className="text-xs font-black text-rose-700 dark:text-rose-300">
                    উত্তরা উত্তর অভিমুখী ট্রেন বহর (আপ-লাইন)
                  </span>
                </div>
                <span className="text-[10px] bg-rose-100 dark:bg-rose-900/60 text-rose-800 dark:text-rose-200 px-2.5 py-0.5 rounded-full font-bold">
                  {upTrains.length}টি ট্রেন লাইনে চলমান
                </span>
              </div>

              <div className="space-y-2">
                {upTrains.map((t) => {
                  const curStation = METRO_STATIONS.find((s) => s.id === t.currentStationId);
                  const nxtStation = METRO_STATIONS.find((s) => s.id === t.nextStationId);
                  return (
                    <div
                      key={t.id}
                      className="p-3 rounded-xl bg-white dark:bg-zinc-850 border border-rose-200/70 dark:border-rose-900/40 flex items-center justify-between text-xs shadow-2xs group hover:border-rose-400 transition-all"
                    >
                      <div className="flex items-center gap-2.5">
                        <MetroTrainShape color="red" size="xs" direction="left" isMoving={t.status !== "AT_STATION"} />
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="font-mono font-black text-rose-700 dark:text-rose-400">
                              {t.trainNumber}
                            </span>
                            <span className="text-[9px] bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 px-1.5 py-0.2 rounded-sm font-bold">
                              ৬-কোচ এসি
                            </span>
                          </div>
                          <p className="text-[11px] text-zinc-600 dark:text-zinc-300 font-medium mt-0.5">
                            অবস্থান: <strong>{curStation?.nameBn || t.currentStationId}</strong>
                          </p>
                        </div>
                      </div>

                      <div className="text-right">
                        <span className="text-[10px] text-zinc-400 block">
                          পরবর্তী: {nxtStation?.nameBn}
                        </span>
                        <span className="text-[10px] font-black text-rose-600 dark:text-rose-400 inline-flex items-center gap-1">
                          <span className="h-1.5 w-1.5 rounded-full bg-rose-500 animate-pulse" />
                          {t.status === "AT_STATION" ? "স্টেশনে থামানো" : `যাত্রাপথে (${liveSpeed - 2} km/h)`}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Green Fleet: Towards Motijheel */}
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/40 dark:border-emerald-900/40 dark:bg-emerald-950/20 p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <MetroTrainShape color="green" size="sm" direction="right" isMoving={true} />
                  <span className="text-xs font-black text-emerald-700 dark:text-emerald-300">
                    মতিঝিল অভিমুখী ট্রেন বহর (ডাউন-লাইন)
                  </span>
                </div>
                <span className="text-[10px] bg-emerald-100 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-200 px-2.5 py-0.5 rounded-full font-bold">
                  {downTrains.length}টি ট্রেন লাইনে চলমান
                </span>
              </div>

              <div className="space-y-2">
                {downTrains.map((t) => {
                  const curStation = METRO_STATIONS.find((s) => s.id === t.currentStationId);
                  const nxtStation = METRO_STATIONS.find((s) => s.id === t.nextStationId);
                  return (
                    <div
                      key={t.id}
                      className="p-3 rounded-xl bg-white dark:bg-zinc-850 border border-emerald-200/70 dark:border-emerald-900/40 flex items-center justify-between text-xs shadow-2xs group hover:border-emerald-400 transition-all"
                    >
                      <div className="flex items-center gap-2.5">
                        <MetroTrainShape color="green" size="xs" direction="right" isMoving={t.status !== "AT_STATION"} />
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="font-mono font-black text-emerald-700 dark:text-emerald-400">
                              {t.trainNumber}
                            </span>
                            <span className="text-[9px] bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 px-1.5 py-0.2 rounded-sm font-bold">
                              ৬-কোচ এসি
                            </span>
                          </div>
                          <p className="text-[11px] text-zinc-600 dark:text-zinc-300 font-medium mt-0.5">
                            অবস্থান: <strong>{curStation?.nameBn || t.currentStationId}</strong>
                          </p>
                        </div>
                      </div>

                      <div className="text-right">
                        <span className="text-[10px] text-zinc-400 block">
                          পরবর্তী: {nxtStation?.nameBn}
                        </span>
                        <span className="text-[10px] font-black text-emerald-600 dark:text-emerald-400 inline-flex items-center gap-1">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          {t.status === "AT_STATION" ? "স্টেশনে থামানো" : `যাত্রাপথে (${liveSpeed} km/h)`}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* ============================================================== */}
        {/* 3. INTERACTIVE FARE & RAPID PASS CALCULATOR */}
        {/* ============================================================== */}
        <div className="rounded-3xl border border-emerald-300/80 bg-gradient-to-br from-emerald-50/70 via-white to-white p-6 sm:p-8 shadow-xs dark:border-emerald-900/60 dark:from-emerald-950/30 dark:via-zinc-900 dark:bg-zinc-900 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-emerald-100 pb-4 dark:border-zinc-800">
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-emerald-800 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-900/60 px-2.5 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800">
                ভাড়া ক্যালকুলেটর
              </span>
              <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 mt-1">
                স্টেশন নির্বাচন করুন ও সরাসরি ভাড়া ও সময় জানুন
              </h2>
            </div>
            <span className="text-xs font-bold text-zinc-500 flex items-center gap-1">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              <span>সর্বনিম্ন ভাড়া ২০ ৳ • র‍্যাপিড পাসে ১০% ছাড়</span>
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-7 gap-4 items-center">
            {/* From Station */}
            <div className="md:col-span-3 space-y-1.5">
              <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 block">
                কোথা থেকে উঠবেন (প্রস্থান স্টেশন):
              </label>
              <select
                value={fromStationId}
                onChange={(e) => setFromStationId(e.target.value)}
                className="w-full rounded-2xl border border-zinc-300 bg-white p-3 text-sm font-bold text-zinc-900 shadow-xs dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100 focus:outline-hidden focus:ring-2 focus:ring-emerald-500 cursor-pointer"
              >
                {METRO_STATIONS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.order}. {s.nameBn} ({s.areaBn})
                  </option>
                ))}
              </select>
            </div>

            {/* Swap Button */}
            <div className="md:col-span-1 flex justify-center pt-3 md:pt-4">
              <button
                onClick={swapStations}
                title="স্টেশন অদল-বদল করুন"
                className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-800 hover:bg-emerald-200 dark:bg-emerald-900 dark:text-emerald-200 transition-transform active:rotate-180 shadow-xs cursor-pointer"
              >
                ⇄
              </button>
            </div>

            {/* To Station */}
            <div className="md:col-span-3 space-y-1.5">
              <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 block">
                কোথায় যাবেন (গন্তব্য স্টেশন):
              </label>
              <select
                value={toStationId}
                onChange={(e) => setToStationId(e.target.value)}
                className="w-full rounded-2xl border border-zinc-300 bg-white p-3 text-sm font-bold text-zinc-900 shadow-xs dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100 focus:outline-hidden focus:ring-2 focus:ring-emerald-500 cursor-pointer"
              >
                {METRO_STATIONS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.order}. {s.nameBn} ({s.areaBn})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Result Card Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-emerald-100 dark:border-zinc-800">
            <div className="rounded-2xl border border-emerald-200 bg-white p-5 text-center dark:border-zinc-800 dark:bg-zinc-850 space-y-1 shadow-2xs">
              <span className="text-[11px] font-bold text-zinc-500 block">সিঙ্গেল জার্নি টিকিট ভাড়া</span>
              <p className="text-3xl font-black text-emerald-800 dark:text-emerald-400 font-mono">
                {fareResult.singleFare} ৳
              </p>
              <span className="text-[10px] text-zinc-400">কাউন্টার বা ভেন্ডিং মেশিন টিকিট</span>
            </div>

            <div className="rounded-2xl border border-emerald-400 bg-gradient-to-tr from-emerald-600 to-teal-600 text-white p-5 text-center shadow-md shadow-emerald-600/20 space-y-1 relative overflow-hidden">
              <div className="absolute top-2 right-2 bg-white/20 text-[9px] px-2 py-0.5 rounded-full font-black">
                সাশ্রয় {fareResult.singleFare - fareResult.rapidPassFare} ৳
              </div>
              <span className="text-[11px] font-bold text-emerald-100 block">MRT / র‍্যাপিড পাস ভাড়া (১০% ছাড়)</span>
              <p className="text-3xl font-black text-white font-mono">
                {fareResult.rapidPassFare} ৳
              </p>
              <span className="text-[10px] text-emerald-200">সরাসরি কার্ড সুইপে ১০% ডিসকাউন্ট</span>
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-white p-5 text-center dark:border-zinc-800 dark:bg-zinc-850 space-y-1 shadow-2xs">
              <span className="text-[11px] font-bold text-zinc-500 block">ভ্রমণ সময় ও দূরত্ব</span>
              <p className="text-3xl font-black text-zinc-900 dark:text-zinc-100 font-mono">
                ~{fareResult.approxMinutes} মিনিট
              </p>
              <span className="text-[10px] text-zinc-500">{fareResult.stationCount} টি স্টেশন দূরত্ব</span>
            </div>
          </div>

          <div className="flex items-center gap-2 p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-900 dark:text-emerald-200">
            <Leaf className="h-4 w-4 text-emerald-600 shrink-0" />
            <span>
              <strong>পরিবেশবান্ধব ও সাশ্রয়ী:</strong> সড়কে বাসে যেতে যেখানে ১ থেকে ২ ঘণ্টা সময় লাগে, মেট্রোরেলে মাত্র ৩২ মিনিটে সম্পূর্ণ যানজটমুক্তভাবে উত্তরা থেকে মতিঝিল পৌঁছানো যায়।
            </span>
          </div>
        </div>

        {/* ============================================================== */}
        {/* 4. METRO OPERATING TIMINGS & RAPID PASS RULES */}
        {/* ============================================================== */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 space-y-3">
            <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-black text-base">
              <Clock className="h-5 w-5" />
              <h3>মেট্রোরেল সময়সূচি ও ট্রেনের ব্যবধান</h3>
            </div>
            <div className="space-y-2 text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
              <p>
                • <strong>শনিবার থেকে বৃহস্পতিবার:</strong> সকাল ৭:১০ থেকে রাত ৯:৪০ পর্যন্ত নিয়মিত ট্রেন চলে।
              </p>
              <p>
                • <strong>শুক্রবার বিশেষ সময়:</strong> দুপুর ৩:০০ থেকে রাত ৯:৪০ পর্যন্ত ট্রেন চলাচল করে (সকালে বন্ধ থাকে)।
              </p>
              <p>
                • <strong>পিক আওয়ার (সকাল ৮:০০ – ১১:০০ ও বিকাল ৪:০০ – রাত ৮:০০):</strong> প্রতি ৮ মিনিট পরপর ট্রেন ছাড়ে।
              </p>
              <p>
                • <strong>অফ-পিক আওয়ার:</strong> প্রতি ১০ থেকে ১২ মিনিট পরপর ট্রেন চলাচল করে।
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 space-y-3">
            <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-black text-base">
              <CreditCard className="h-5 w-5" />
              <h3>এমআরটি ও র‍্যাপিড পাস নেওয়ার নিয়ম</h3>
            </div>
            <div className="space-y-2 text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
              <p>
                • <strong>পাস কেনা:</strong> যেকোনো মেট্রো স্টেশনের টিকিট কাউন্টারে ৫০০ টাকা দিয়ে কার্ড সংগ্রহ করা যায় (২০০ টাকা জামানত + ৩০০ টাকা ব্যালেন্স)।
              </p>
              <p>
                • <strong>১০% ছাড়:</strong> প্রতিটি ট্রিপে স্বয়ংক্রিয়ভাবে মূল ভাড়ার উপর ১০% ছাড় প্রযোজ্য।
              </p>
              <p>
                • <strong>রিচার্জ:</strong> ভেন্ডিং মেশিন বা কাউন্টার থেকে সর্বনিম্ন ১০০ টাকা থেকে সর্বোচ্চ ১০,০০০ টাকা রিচার্জ সম্ভব।
              </p>
              <p>
                • <strong>হেল্পলাইন:</strong> ১৬১২২ (মেট্রোরেল ও যাত্রী সহায়তার হটলাইন)।
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
