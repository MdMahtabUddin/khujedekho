// components/TransitFareRouteGuide.tsx - Comprehensive Multi-Modal Route & Fare Guide
"use client";

import React, { useState, useMemo } from "react";
import {
  Compass,
  Navigation,
  Bus,
  Car,
  Footprints,
  Info,
  Clock,
  Sparkles,
  MapPin,
  Train,
  Bike,
  Copy,
  Check,
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  GraduationCap,
  SlidersHorizontal,
} from "lucide-react";
import { Business } from "@/lib/types";
import { LocalBus } from "@/lib/dhakaCityBusesData";
import { BusDetailsModal } from "@/components/BusDetailsModal";
import {
  DHAKA_ORIGIN_HUBS,
  calculateCommuteDetails,
  RouteCalculationResult,
} from "@/lib/routeFareCalculator";
import { toBnDigit } from "@/lib/bangladeshDateHelper";

interface TransitFareRouteGuideProps {
  business: Business;
  lang?: "bn" | "en";
  className?: string;
}

export function TransitFareRouteGuide({
  business,
  lang = "bn",
  className = "",
}: TransitFareRouteGuideProps) {
  const displayName = lang === "bn" ? business.banglaName || business.name : business.name;
  const displayAddress = lang === "bn" ? business.banglaAddress || business.address : business.address;

  // Selected Origin State (default to a popular hub like Mirpur 10 or Farmgate)
  const [selectedOrigin, setSelectedOrigin] = useState("মিরপুর ১০");
  const [selectedBusForModal, setSelectedBusForModal] = useState<LocalBus | null>(null);
  const [copied, setCopied] = useState(false);

  // Destination area from business
  const destinationArea = useMemo(() => {
    if (business.address.includes("বনানী") || business.address.includes("Banani") || business.areaId === "area-banani") return "বনানী";
    if (business.address.includes("গুলশান") || business.address.includes("Gulshan") || business.areaId === "area-gulshan") return "গুলশান";
    if (business.address.includes("উত্তরা") || business.address.includes("Uttara") || business.areaId === "area-uttara") return "উত্তরা";
    if (business.address.includes("ধানমন্ডি") || business.address.includes("Dhanmondi") || business.areaId === "area-dhanmondi") return "ধানমন্ডি";
    if (business.address.includes("মতিঝিল") || business.address.includes("Motijheel")) return "মতিঝিল";
    if (business.address.includes("মিরপুর") || business.address.includes("Mirpur") || business.areaId === "area-mirpur") return "মিরপুর";
    if (business.address.includes("মহাখালী") || business.address.includes("Mohakhali")) return "মহাখালী";
    if (business.address.includes("মোহাম্মদপুর") || business.address.includes("Mohammadpur")) return "মোহাম্মদপুর";
    if (business.address.includes("পুরান ঢাকা") || business.address.includes("সদরঘাট")) return "পুরান ঢাকা";
    return business.address.split(",")[0] || "ঢাকা";
  }, [business]);

  // Compute Route and Commute Details dynamically
  const routeData: RouteCalculationResult = useMemo(() => {
    return calculateCommuteDetails(
      selectedOrigin,
      displayName,
      destinationArea,
      business.transit
    );
  }, [selectedOrigin, displayName, destinationArea, business.transit]);

  // Copy full route guide to clipboard
  const handleCopyGuide = async () => {
    const textToCopy = `📍 ${selectedOrigin} থেকে ${displayName} (${destinationArea}) যাওয়ার গাইড:\n` +
      `🛣️ প্রস্তাবিত রুট: ${routeData.recommendedWayBn}\n` +
      `📏 দূরত্ব: ${routeData.distanceDisplayBn} (সময়: ${routeData.durationDisplayBn})\n\n` +
      `🚌 বাসে গেলে: ${routeData.options.find(o => o.mode === "bus")?.fareDisplayBn || "২০-৩৫ ৳"} (নিকটস্থ স্টপ: ${routeData.nearestBusStopBn})\n` +
      `🛺 সিএনজিতে: ${routeData.options.find(o => o.mode === "cng")?.fareDisplayBn || "২০০-৩০০ ৳"}\n` +
      `🚗 রাইড শেয়ারিং: ${routeData.options.find(o => o.mode === "rideshare")?.fareDisplayBn || "বাইক ১০০৳ / কার ৩০০৳"}\n` +
      `🛞 শেষ দূরত্ব: ${routeData.lastMileTipBn}\n\n` +
      `খুঁজে দেখো: https://khujedekho.xyz/business/${business.slug}`;

    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(textToCopy);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = textToCopy;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (e) {
      console.error("Failed to copy:", e);
    }
  };

  const googleMapsDirectionsUrl = business.googleMapsUrl ||
    `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(selectedOrigin + ", Dhaka")}&destination=${business.latitude},${business.longitude}`;

  return (
    <div className={`rounded-3xl border border-sky-200/90 bg-gradient-to-br from-sky-50/60 via-white to-blue-50/40 p-5 sm:p-7 shadow-xs dark:border-sky-900/40 dark:from-zinc-900 dark:via-zinc-900 dark:to-sky-950/20 space-y-6 ${className}`}>
      
      {/* 1. Header with Title & Action Buttons */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-sky-100 dark:border-zinc-800 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 dark:bg-sky-950 px-3 py-1 text-[11px] font-black text-sky-800 dark:text-sky-300">
            <Compass className="h-3.5 w-3.5 text-sky-600 animate-spin-slow" />
            <span>{lang === "bn" ? "যাতায়াত ও সর্বমুখী ভাড়া নির্দেশিকা" : "Smart Transit & Multi-Modal Fare Guide"}</span>
          </span>
          <h3 className="mt-1.5 text-xl sm:text-2xl font-black text-zinc-900 dark:text-zinc-50 flex items-center gap-2">
            <span>{lang === "bn" ? `কীভাবে যাবেন ${displayName}-এ?` : `How to Reach ${displayName}?`}</span>
          </h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            {displayAddress} • আপনার পছন্দের এলাকা থেকে বাস, সিএনজি, রাইড শেয়ার ও রিকশা ভাড়া
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto flex-wrap">
          <button
            type="button"
            onClick={handleCopyGuide}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-750 transition-colors cursor-pointer shadow-2xs"
            title="সম্পূর্ণ রুট ও ভাড়া কপি করুন"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-600" />
                <span className="text-emerald-600">কপি হয়েছে!</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-zinc-600 dark:text-zinc-300" />
                <span>রুট কপি</span>
              </>
            )}
          </button>

          <a
            href={googleMapsDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 px-4 py-2 text-xs font-black text-white shadow-xs active:scale-95 transition-all cursor-pointer"
          >
            <Navigation className="h-3.5 w-3.5" />
            <span>{lang === "bn" ? "লাইভ রুট ডিরেকশন" : "Live Route Directions"}</span>
          </a>
        </div>
      </div>

      {/* 2. Interactive Origin Location Selector */}
      <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white/90 dark:bg-zinc-850/90 p-4 space-y-2.5 shadow-2xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <label className="text-xs font-black uppercase tracking-wider text-zinc-700 dark:text-zinc-200 flex items-center gap-1.5">
            <MapPin className="h-4 w-4 text-emerald-600" />
            <span>{lang === "bn" ? "📍 আপনি কোথা থেকে আসছেন? (Origin বাছাই করুন):" : "📍 Where are you coming from?"}</span>
          </label>

          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold text-zinc-500">অন্যান্য এলাকা:</span>
            <select
              value={selectedOrigin}
              onChange={(e) => setSelectedOrigin(e.target.value)}
              className="rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 px-3 py-1.5 text-xs font-bold text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-sky-500 cursor-pointer"
            >
              {DHAKA_ORIGIN_HUBS.map((hub) => (
                <option key={hub} value={hub} className="text-zinc-900">
                  {hub}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Quick Origin Chips */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {DHAKA_ORIGIN_HUBS.slice(0, 10).map((hub) => {
            const isSelected = selectedOrigin === hub;
            return (
              <button
                key={hub}
                type="button"
                onClick={() => setSelectedOrigin(hub)}
                className={`text-[11px] font-bold px-3 py-1 rounded-xl transition-all cursor-pointer ${
                  isSelected
                    ? "bg-emerald-600 text-white shadow-xs scale-105"
                    : "bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-sky-100 dark:hover:bg-zinc-700 hover:text-sky-700 border border-zinc-200/80 dark:border-zinc-700"
                }`}
              >
                {hub}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Recommended Way & Telemetry Banner */}
      <div className="rounded-2xl border border-sky-200/80 bg-gradient-to-r from-sky-100/70 via-blue-50/50 to-indigo-50/60 dark:from-sky-950/40 dark:via-zinc-850 dark:to-indigo-950/30 p-4 space-y-2">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded-md bg-sky-600 text-white text-[10px] font-black uppercase">
              প্রস্তাবিত রুট
            </span>
            <span className="text-xs font-black text-zinc-900 dark:text-white">
              {routeData.recommendedWayBn}
            </span>
          </div>

          <div className="flex items-center gap-2 text-xs font-bold text-zinc-600 dark:text-zinc-300">
            <span className="bg-white dark:bg-zinc-800 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-zinc-700 shadow-2xs">
              📏 {routeData.distanceDisplayBn}
            </span>
            <span className="bg-white dark:bg-zinc-800 px-2.5 py-0.5 rounded-full border border-sky-200 dark:border-zinc-700 shadow-2xs">
              ⏱️ {routeData.durationDisplayBn}
            </span>
          </div>
        </div>

        <p className="text-[11px] text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5">
          <Sparkles className="h-3 w-3 text-amber-500 shrink-0" />
          <span>{routeData.trafficStatusBn}</span>
        </p>
      </div>

      {/* 4. Multi-Modal Transport Mode Cards Grid (Bus, CNG, Rideshare, Rickshaw, Metro) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* CARD 1: BUS & PUBLIC TRANSIT */}
        <div className="rounded-2xl border border-blue-200 dark:border-blue-900/50 bg-white dark:bg-zinc-850 p-4.5 shadow-2xs space-y-3 flex flex-col justify-between hover:border-blue-400 transition-all">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-xl bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400">
                  <Bus className="h-4 w-4" />
                </div>
                <span className="text-xs font-black text-zinc-900 dark:text-white">
                  বাস ও গণপরিবহন
                </span>
              </div>
              <span className="text-[10px] font-bold bg-blue-50 text-blue-800 dark:bg-blue-950 dark:text-blue-300 px-2 py-0.5 rounded-full">
                সবচেয়ে সাশ্রয়ী
              </span>
            </div>

            <div>
              <span className="text-[10px] text-zinc-500 font-bold block uppercase">আনুমানিক বাস ভাড়া:</span>
              <p className="text-xl font-black text-emerald-600 dark:text-emerald-400">
                {routeData.options.find(o => o.mode === "bus")?.fareDisplayBn || "৳২০ – ৳৩৫"}
              </p>
              <span className="text-[10px] text-emerald-700 dark:text-emerald-400 font-bold inline-flex items-center gap-1">
                <GraduationCap className="h-3 w-3" />
                <span>হাফ পাস: ৫০% ছাড় বহাল</span>
              </span>
            </div>

            {/* Nearest Stop */}
            <div className="text-xs pt-1 border-t border-zinc-100 dark:border-zinc-800">
              <span className="text-[10px] font-bold text-zinc-500 block">নিকটস্থ বাস স্টপ:</span>
              <p className="font-bold text-zinc-800 dark:text-zinc-200 text-[11px] leading-snug">
                {routeData.nearestBusStopBn}
              </p>
            </div>

            {/* Exact Matching Buses */}
            <div className="text-xs pt-1 space-y-1">
              <span className="text-[10px] font-bold text-sky-700 dark:text-sky-400 block">
                যেসব বাস এই রুটে চলে (ক্লিক করে রুট দেখুন):
              </span>
              <div className="flex flex-wrap gap-1">
                {routeData.options.find(o => o.mode === "bus")?.matchedBuses?.map((bus) => (
                  <button
                    key={bus.id}
                    type="button"
                    onClick={() => setSelectedBusForModal(bus)}
                    className="inline-flex items-center gap-1 text-[11px] font-black px-2 py-0.5 rounded-lg bg-sky-50 dark:bg-sky-950/60 text-sky-800 dark:text-sky-200 border border-sky-200 dark:border-sky-800 hover:bg-sky-600 hover:text-white transition-all cursor-pointer shadow-2xs group"
                    title={`${bus.nameBn} বাসের বিস্তারিত স্টপেজ ও ভাড়া দেখতে ক্লিক করুন`}
                  >
                    <span>{bus.nameBn}</span>
                    <ChevronRight className="h-2.5 w-2.5 opacity-60 group-hover:translate-x-0.5" />
                  </button>
                )) || (
                  <span className="text-[11px] text-zinc-500">
                    {business.transit?.popularBuses || "লোকাল ও সিটিং বাস"}
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="pt-2 text-[10px] text-zinc-500 dark:text-zinc-400 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
            <span>সময়: {routeData.options.find(o => o.mode === "bus")?.durationDisplayBn}</span>
            <span className="text-blue-600 font-bold">বিআরটিএ রেট</span>
          </div>
        </div>

        {/* CARD 2: CNG AUTO-RICKSHAW */}
        <div className="rounded-2xl border border-emerald-200 dark:border-emerald-900/50 bg-white dark:bg-zinc-850 p-4.5 shadow-2xs space-y-3 flex flex-col justify-between hover:border-emerald-400 transition-all">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400">
                  <Car className="h-4 w-4" />
                </div>
                <span className="text-xs font-black text-zinc-900 dark:text-white">
                  সিএনজি অটোরিকশা
                </span>
              </div>
              <span className="text-[10px] font-bold bg-emerald-50 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 px-2 py-0.5 rounded-full">
                ৪ জন যাত্রী
              </span>
            </div>

            <div>
              <span className="text-[10px] text-zinc-500 font-bold block uppercase">সিএনজি ভাড়া রেঞ্জ:</span>
              <p className="text-xl font-black text-zinc-900 dark:text-white">
                {routeData.options.find(o => o.mode === "cng")?.fareDisplayBn || "৳২০০ – ৳৩৫০"}
              </p>
              <span className="text-[10px] text-zinc-500">মিটার ও চুক্তিভিত্তিক রেট</span>
            </div>

            <div className="text-xs pt-1 border-t border-zinc-100 dark:border-zinc-800 space-y-1">
              <span className="text-[10px] font-bold text-zinc-500 block">ভাড়ার বিবরণ:</span>
              <ul className="text-[11px] text-zinc-700 dark:text-zinc-300 space-y-0.5">
                <li>• মিটার ভাড়া: {routeData.options.find(o => o.mode === "cng")?.breakdownBn?.[0]?.valueBn}</li>
                <li>• পিক আওয়ার চুক্তি: {routeData.options.find(o => o.mode === "cng")?.breakdownBn?.[1]?.valueBn}</li>
              </ul>
            </div>
          </div>

          <div className="pt-2 text-[10px] text-zinc-500 dark:text-zinc-400 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
            <span>সময়: {routeData.options.find(o => o.mode === "cng")?.durationDisplayBn}</span>
            <span className="text-emerald-600 font-bold">সরাসরি গন্তব্যে</span>
          </div>
        </div>

        {/* CARD 3: RIDESHARE (UBER / PATHAO / INDRIVE) */}
        <div className="rounded-2xl border border-purple-200 dark:border-purple-900/50 bg-white dark:bg-zinc-850 p-4.5 shadow-2xs space-y-3 flex flex-col justify-between hover:border-purple-400 transition-all">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-xl bg-purple-100 dark:bg-purple-950 text-purple-600 dark:text-purple-400">
                  <Bike className="h-4 w-4" />
                </div>
                <span className="text-xs font-black text-zinc-900 dark:text-white">
                  রাইড শেয়ার (উবার / পাঠাও)
                </span>
              </div>
              <span className="text-[10px] font-bold bg-purple-50 text-purple-800 dark:bg-purple-950 dark:text-purple-300 px-2 py-0.5 rounded-full">
                ডোর-টু-ডোর
              </span>
            </div>

            <div>
              <span className="text-[10px] text-zinc-500 font-bold block uppercase">বাইক ও কার ভাড়া:</span>
              <p className="text-base font-black text-purple-900 dark:text-purple-300 leading-snug">
                {routeData.options.find(o => o.mode === "rideshare")?.fareDisplayBn}
              </p>
              <span className="text-[10px] text-zinc-500">জ্যাম এড়াতে বাইক দ্রুততম</span>
            </div>

            <div className="text-xs pt-1 border-t border-zinc-100 dark:border-zinc-800 space-y-1">
              <span className="text-[10px] font-bold text-zinc-500 block">অ্যাপস রেট:</span>
              <ul className="text-[11px] text-zinc-700 dark:text-zinc-300 space-y-0.5">
                <li>• 🏍️ বাইক: {routeData.options.find(o => o.mode === "rideshare")?.breakdownBn?.[0]?.valueBn}</li>
                <li>• 🚗 এসি কার: {routeData.options.find(o => o.mode === "rideshare")?.breakdownBn?.[1]?.valueBn}</li>
              </ul>
            </div>
          </div>

          <div className="pt-2 text-[10px] text-zinc-500 dark:text-zinc-400 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
            <span>সময়: {routeData.options.find(o => o.mode === "rideshare")?.durationDisplayBn}</span>
            <span className="text-purple-600 font-bold">Uber / Pathao</span>
          </div>
        </div>

        {/* CARD 4: RICKSHAW & LAST MILE */}
        <div className="rounded-2xl border border-amber-200 dark:border-amber-900/50 bg-white dark:bg-zinc-850 p-4.5 shadow-2xs space-y-3 flex flex-col justify-between hover:border-amber-400 transition-all">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-xl bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-400">
                  <Footprints className="h-4 w-4" />
                </div>
                <span className="text-xs font-black text-zinc-900 dark:text-white">
                  রিকশা ও শেষ দূরত্ব
                </span>
              </div>
              <span className="text-[10px] font-bold bg-amber-50 text-amber-800 dark:bg-amber-950 dark:text-amber-300 px-2 py-0.5 rounded-full">
                লাস্ট-মাইল
              </span>
            </div>

            <div>
              <span className="text-[10px] text-zinc-500 font-bold block uppercase">বাস/মেট্রো থেকে রিকশা:</span>
              <p className="text-xl font-black text-amber-700 dark:text-amber-400">
                {routeData.options.find(o => o.mode === "rickshaw")?.fareDisplayBn || "৳২০ – ৳৩৫"}
              </p>
              <span className="text-[10px] text-zinc-500">হেঁটে ৩-৫ মিনিট দূরত্ব</span>
            </div>

            <div className="text-xs pt-1 border-t border-zinc-100 dark:border-zinc-800">
              <span className="text-[10px] font-bold text-zinc-500 block">নেমে যেভাবে পৌঁছাবেন:</span>
              <p className="text-[11px] text-zinc-700 dark:text-zinc-300 leading-relaxed font-medium">
                {routeData.lastMileTipBn}
              </p>
            </div>
          </div>

          <div className="pt-2 text-[10px] text-zinc-500 dark:text-zinc-400 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
            <span>দূরত্ব: ৩০০-৫০০ মিটার</span>
            <span className="text-amber-600 font-bold">হেঁটে বা রিকশায়</span>
          </div>
        </div>

      </div>

      {/* 5. Metro Rail Banner (If Available on this route or near destination) */}
      {(business.transit?.metroStation || routeData.metroAvailable) && (
        <div className="rounded-2xl border border-purple-200 dark:border-purple-900/50 bg-gradient-to-r from-purple-50 via-white to-indigo-50 dark:from-purple-950/30 dark:via-zinc-850 dark:to-indigo-950/20 p-4 space-y-2">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-xl bg-purple-600 text-white">
                <Train className="h-4 w-4" />
              </div>
              <div>
                <span className="text-xs font-black text-purple-950 dark:text-purple-200 flex items-center gap-1.5">
                  <span>মেট্রোরেল (MRT-6) যাতায়াত সুবিধা</span>
                  <span className="text-[10px] font-bold bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200 px-2 py-0.5 rounded-full">
                    এমআরটি পাসে ১০% ছাড়
                  </span>
                </span>
                <p className="text-xs text-purple-900 dark:text-purple-300 font-medium">
                  {business.transit?.metroStation || routeData.metroStationNameBn}
                </p>
              </div>
            </div>

            <a
              href="/transit-metro"
              className="text-xs font-bold text-purple-700 dark:text-purple-300 hover:underline flex items-center gap-1 self-start sm:self-auto"
            >
              <span>মেট্রো সময়সূচী ও এক্সিট গেট ম্যাপ</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      )}

      {/* 6. Route & Traffic Advice Callout */}
      {(business.transit?.directionTips || routeData.recommendedWayBn) && (
        <div className="flex items-start gap-3 rounded-2xl bg-white dark:bg-zinc-850 p-4 text-xs border border-zinc-200/80 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 shadow-2xs">
          <Info className="h-4 w-4 text-sky-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <span className="font-black text-zinc-900 dark:text-zinc-100 block">
              {lang === "bn" ? "💡 রুট ও ট্রাফিক দিকনির্দেশনা:" : "💡 Route & Traffic Advice:"}
            </span>
            <p className="text-[11px] leading-relaxed text-zinc-600 dark:text-zinc-300">
              {business.transit?.directionTips
                ? `${business.transit.directionTips} ${selectedOrigin} থেকে রওয়ানা হলে গুগল ম্যাপে লাইভ জ্যাম পর্যবেক্ষণ করে বের হওয়ার পরামর্শ দেওয়া হচ্ছে।`
                : `${selectedOrigin} থেকে সোজা প্রধান সড়ক বা ফ্লাইওভার দিয়ে সহজে পৌঁছানো যায়।`}
            </p>
          </div>
        </div>
      )}

      {/* 7. Interactive Bus Details Modal */}
      <BusDetailsModal
        bus={selectedBusForModal}
        onClose={() => setSelectedBusForModal(null)}
        userOrigin={selectedOrigin}
        userDestination={destinationArea}
      />
    </div>
  );
}
