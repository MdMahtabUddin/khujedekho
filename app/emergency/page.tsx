// app/emergency/page.tsx - Single Screen Emergency Mode (Works Offline)
"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  PhoneCall,
  ShieldAlert,
  Hospital,
  Siren,
  MapPin,
  Share2,
  Navigation,
  Copy,
  Check,
  ChevronDown,
  HeartPulse,
} from "lucide-react";
import { calculateDistanceKm } from "@/lib/geo";
import { toBanglaDigits } from "@/lib/openingHours";
import { toBnDigit } from "@/lib/bangladeshDateHelper";
import { SYMPTOM_HOSPITAL_DATA } from "@/lib/healthcarePricingData";

interface EmergencyHospital {
  id: string;
  nameBn: string;
  nameEn: string;
  specialtyBn: string;
  addressBn: string;
  phone: string;
  altPhone?: string;
  lat: number;
  lng: number;
  areaId: string;
  areaBn: string;
  is24x7: boolean;
  hasIcu: boolean;
  hasTrauma: boolean;
  distanceKm?: number;
}

const EMERGENCY_HOSPITALS: EmergencyHospital[] = [
  {
    id: "hosp-dmch",
    nameBn: "ঢাকা মেডিকেল কলেজ হাসপাতাল (DMCH)",
    nameEn: "Dhaka Medical College Hospital",
    specialtyBn: "জাতীয় ট্রমা সেন্টার ও পূর্ণাঙ্গ টারশিয়ারি কেয়ার",
    addressBn: "সচিবালয় রোড, রমনা, পুরান ঢাকা-১০০০",
    phone: "02-55165088",
    altPhone: "01711-458524",
    lat: 23.7259,
    lng: 90.3975,
    areaId: "secretariat",
    areaBn: "শাহবাগ / রমনা",
    is24x7: true,
    hasIcu: true,
    hasTrauma: true,
  },
  {
    id: "hosp-nicvd",
    nameBn: "জাতীয় হৃদরোগ ইনস্টিটিউট ও হাসপাতাল (NICVD)",
    nameEn: "National Institute of Cardiovascular Diseases",
    specialtyBn: "হার্ট অ্যাটাক ও সার্বক্ষণিক কার্ডিয়াক ক্যাথল্যাব",
    addressBn: "শেরেবাংলা নগর, সোহরাওয়ার্দী হাসপাতালের বিপরীত",
    phone: "02-9122560",
    lat: 23.7705,
    lng: 90.3695,
    areaId: "sherebangla",
    areaBn: "শেরেবাংলা নগর / মিরপুর রোড",
    is24x7: true,
    hasIcu: true,
    hasTrauma: true,
  },
  {
    id: "hosp-nins",
    nameBn: "জাতীয় নিউরোসায়েন্সেস ইনস্টিটিউট ও হাসপাতাল",
    nameEn: "National Institute of Neurosciences & Hospital",
    specialtyBn: "ব্রেন স্ট্রোক, প্যারালাইসিস ও নিউরো ট্রমা",
    addressBn: "শেরেবাংলা নগর, ঢাকা-১২০৭",
    phone: "02-9140752",
    lat: 23.7718,
    lng: 90.3688,
    areaId: "sherebangla",
    areaBn: "শেরেবাংলা নগর / মিরপুর রোড",
    is24x7: true,
    hasIcu: true,
    hasTrauma: true,
  },
  {
    id: "hosp-shnibps",
    nameBn: "শেখ হাসিনা জাতীয় বার্ন ও প্লাস্টিক সার্জারি ইনস্টিটিউট",
    nameEn: "Sheikh Hasina Burn & Plastic Surgery Institute",
    specialtyBn: "অগ্নিদগ্ধ ও মারাত্মক পোড়া রোগীদের আইসিইউ",
    addressBn: "চাঁনখারপুল, নিমতলী মোড়, ঢাকা-১০০০",
    phone: "02-223380004",
    lat: 23.7228,
    lng: 90.3989,
    areaId: "chankharpul",
    areaBn: "চাঁনখারপুল / পুরান ঢাকা",
    is24x7: true,
    hasIcu: true,
    hasTrauma: true,
  },
  {
    id: "hosp-nitor",
    nameBn: "জাতীয় অর্থোপেডিক হাসপাতাল ও পুনর্বাসন প্রতিষ্ঠান (পঙ্গু)",
    nameEn: "NITOR (Pangu Hospital)",
    specialtyBn: "হাড় ভাঙা, রোড এক্সিডেন্ট ও জরুরি ট্রমা অপারেশন",
    addressBn: "শ্যামলী, মিরপুর রোড, ঢাকা-১২০৭",
    phone: "02-9114075",
    lat: 23.7725,
    lng: 90.3644,
    areaId: "shyamoli",
    areaBn: "শ্যামলী / মিরপুর",
    is24x7: true,
    hasIcu: true,
    hasTrauma: true,
  },
  {
    id: "hosp-dsh",
    nameBn: "বাংলাদেশ শিশু হাসপাতাল ও ইনস্টিটিউট (ঢাকা শিশু)",
    nameEn: "Bangladesh Shishu Hospital & Institute",
    specialtyBn: "শিশুর জরুরি কেয়ার, এনআইসিইউ ও পিআইসিইউ",
    addressBn: "শেরেবাংলা নগর, মিরপুর রোড, ঢাকা-১২০৭",
    phone: "02-9113645",
    lat: 23.7712,
    lng: 90.3698,
    areaId: "sherebangla",
    areaBn: "শেরেবাংলা নগর / শ্যামলী",
    is24x7: true,
    hasIcu: true,
    hasTrauma: false,
  },
  {
    id: "hosp-square",
    nameBn: "স্কয়ার হাসপাতাল (Square Hospital)",
    nameEn: "Square Hospital",
    specialtyBn: "আন্তর্জাতিক মানের ২৪/৭ ইমার্জেন্সি ও ট্রমা সেন্টার",
    addressBn: "১৮/এফ, বীর উত্তম কাজী নুরুজ্জামান সড়ক, পান্থপথ",
    phone: "02-8159457",
    altPhone: "10616",
    lat: 23.753,
    lng: 90.3824,
    areaId: "panthapath",
    areaBn: "পান্থপথ / ধানমন্ডি",
    is24x7: true,
    hasIcu: true,
    hasTrauma: true,
  },
  {
    id: "hosp-evercare",
    nameBn: "এভারকেয়ার হাসপাতাল ঢাকা (Evercare)",
    nameEn: "Evercare Hospital Dhaka",
    specialtyBn: "জেসিআই স্বীকৃত টারশিয়ারি কেয়ার ও কার্ডিয়াক ইমার্জেন্সি",
    addressBn: "প্লট ৮১, ব্লক ই, বসুন্ধরা আবাসিক এলাকা, ঢাকা-১২২৯",
    phone: "02-8431661",
    altPhone: "10678",
    lat: 23.8105,
    lng: 90.4312,
    areaId: "bashundhara",
    areaBn: "বসুন্ধরা / কুড়িল",
    is24x7: true,
    hasIcu: true,
    hasTrauma: true,
  },
  {
    id: "hosp-labaid",
    nameBn: "ল্যাবএইড কার্ডিয়াক হাসপাতাল (Labaid)",
    nameEn: "Labaid Cardiac Hospital",
    specialtyBn: "২৪ ঘণ্টা জরুরি হৃদরোগ ও সিসিইউ",
    addressBn: "বাড়ি ১, রোড ৪, ধানমন্ডি, ঢাকা-১২০৫",
    phone: "02-9676356",
    altPhone: "10606",
    lat: 23.7431,
    lng: 90.3828,
    areaId: "dhanmondi",
    areaBn: "ধানমন্ডি / সায়েন্সল্যাব",
    is24x7: true,
    hasIcu: true,
    hasTrauma: false,
  },
  {
    id: "hosp-cmch",
    nameBn: "চট্টগ্রাম মেডিকেল কলেজ হাসপাতাল (চমেক)",
    nameEn: "Chattogram Medical College Hospital",
    specialtyBn: "চট্টগ্রাম বিভাগের প্রধান ২৪ ঘণ্টা টারশিয়ারি ট্রমা সেন্টার",
    addressBn: "৫৭ কে.বি. ফজলুল কাদের রোড, পাঁচলাইশ, চট্টগ্রাম",
    phone: "031-619400",
    lat: 22.3592,
    lng: 91.8286,
    areaId: "panchlaish",
    areaBn: "পাঁচলাইশ (চট্টগ্রাম)",
    is24x7: true,
    hasIcu: true,
    hasTrauma: true,
  },
  {
    id: "hosp-sylhet",
    nameBn: "সিলেট এমএজি ওসমানী মেডিকেল কলেজ হাসপাতাল",
    nameEn: "Sylhet MAG Osmani Medical College Hospital",
    specialtyBn: "সিলেট বিভাগের প্রধান ২৪ ঘণ্টা জরুরি রেফারেল হাসপাতাল",
    addressBn: "মেডিকেল রোড, কাজলশাহ, সিলেট-৩১০০",
    phone: "0821-713487",
    lat: 24.8996,
    lng: 91.8544,
    areaId: "sylhet_med",
    areaBn: "কাজলশাহ (সিলেট)",
    is24x7: true,
    hasIcu: true,
    hasTrauma: true,
  },
];

const EMERGENCY_AMBULANCES = [
  {
    id: "amb-999",
    nameBn: "জাতীয় জরুরি অ্যাম্বুলেন্স সেবা (৯৯৯)",
    phone: "999",
    typeBn: "সরকারি কেন্দ্রীয় নিয়ন্ত্রণ কক্ষ",
    badgeBn: "টোল-ফ্রি ২৪ ঘণ্টা",
    noteBn: "পুলিশ, ফায়ার সার্ভিস ও তাৎক্ষণিক অ্যাম্বুলেন্স প্রেরণ",
    isPrimary: true,
  },
  {
    id: "amb-16263",
    nameBn: "স্বাস্থ্য বাতায়ন অ্যাম্বুলেন্স হটলাইন",
    phone: "16263",
    typeBn: "স্বাস্থ্য অধিদপ্তর",
    badgeBn: "২৪/৭ সরকারি",
    noteBn: "সরকারি অ্যাম্বুলেন্স প্রাপ্যতা ও সরাসরি ডাক্তার পরামর্শ",
    isPrimary: true,
  },
  {
    id: "amb-red-crescent",
    nameBn: "বাংলাদেশ রেড ক্রিসেন্ট সোসাইটি অ্যাম্বুলেন্স",
    phone: "02-9330188",
    altPhone: "01811-458524",
    typeBn: "রেড ক্রিসেন্ট",
    badgeBn: "জরুরি সেবা",
    noteBn: "অক্সিজেন ও প্রাথমিক চিকিৎসা সুবিধাসহ সার্বক্ষণিক অ্যাম্বুলেন্স",
  },
  {
    id: "amb-anjuman",
    nameBn: "আনজুমানে মফিদুল ইসলাম অ্যাম্বুলেন্স",
    phone: "02-9336611",
    typeBn: "জনকল্যাণমূলক ট্রাস্ট",
    badgeBn: "সুলভ / ফ্রি",
    noteBn: "স্বল্পমূল্য ও অসহায় রোগীদের জন্য বিনামূল্যে জরুরি সেবা",
  },
  {
    id: "amb-al-markazul",
    nameBn: "আল-মারকাজুল ইসলাম অ্যাম্বুলেন্স সার্ভিস",
    phone: "02-9127867",
    altPhone: "01711-828060",
    typeBn: "জরুরি সেবা",
    badgeBn: "আইসিইউ অ্যাম্বুলেন্স",
    noteBn: "লাইফ সাপোর্ট, ভেন্টিলেটর ও ফ্রিজার অ্যাম্বুলেন্স",
  },
  {
    id: "amb-fire",
    nameBn: "ফায়ার সার্ভিস ও সিভিল ডিফেন্স অ্যাম্বুলেন্স",
    phone: "01730-336699",
    altPhone: "102",
    typeBn: "উদ্ধার ও দুর্ঘটনা",
    badgeBn: "সরকারি ২৪/৭",
    noteBn: "অগ্নিকাণ্ড, সড়ক দুর্ঘটনা ও জরুরি দুর্যোগ উদ্ধার",
  },
];

const FALLBACK_AREAS = [
  { id: "all", nameBn: "সব এলাকা (ঢাকা ও বিভাগীয়)" },
  { id: "dhanmondi", nameBn: "ধানমন্ডি / সায়েন্সল্যাব / শুক্রাবাদ", lat: 23.7431, lng: 90.3828 },
  { id: "shahbagh", nameBn: "শাহবাগ / পিজি / ঢাকা মেডিকেল", lat: 23.7385, lng: 90.3955 },
  { id: "panthapath", nameBn: "পান্থপথ / গ্রিন রোড / বসুন্ধরা সিটি", lat: 23.753, lng: 90.3824 },
  { id: "sherebangla", nameBn: "শেরেবাংলা নগর / শিশু ও হৃদরোগ", lat: 23.7705, lng: 90.3695 },
  { id: "shyamoli", nameBn: "শ্যামলী / কল্যাণপুর / পঙ্গু", lat: 23.7725, lng: 90.3644 },
  { id: "mirpur", nameBn: "মিরপুর ১-১৪ / পাইকপাড়া", lat: 23.8069, lng: 90.3687 },
  { id: "uttara", nameBn: "উত্তরা আজমপুর / এয়ারপোর্ট", lat: 23.8728, lng: 90.3984 },
  { id: "gulshan", nameBn: "গুলশান / বনানী / বাড্ডা", lat: 23.7925, lng: 90.4078 },
  { id: "bashundhara", nameBn: "বসুন্ধরা / কুড়িল / এভারকেয়ার", lat: 23.8105, lng: 90.4312 },
  { id: "chankharpul", nameBn: "পুরান ঢাকা / চাঁনখারপুল / বংশাল", lat: 23.7228, lng: 90.3989 },
  { id: "chattogram", nameBn: "চট্টগ্রাম মহানগর (পাঁচলাইশ/জিইসি)", lat: 22.3592, lng: 91.8286 },
  { id: "sylhet", nameBn: "সিলেট মহানগর (কাজলশাহ/দরগাহ)", lat: 24.8996, lng: 91.8544 },
];

export default function EmergencyPage() {
  const [gpsLocation, setGpsLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [gpsLoading, setGpsLoading] = useState(false);
  const [gpsError, setGpsError] = useState<string | null>(null);
  const [selectedAreaId, setSelectedAreaId] = useState("all");
  const [copiedLocation, setCopiedLocation] = useState(false);

  // Try GPS on mount safely
  useEffect(() => {
    queueMicrotask(() => {
      if (typeof window !== "undefined" && "geolocation" in navigator) {
        setGpsLoading(true);
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            setGpsLocation({
              lat: pos.coords.latitude,
              lng: pos.coords.longitude,
            });
            setGpsLoading(false);
            setGpsError(null);
          },
          () => {
            setGpsLoading(false);
            setGpsError("জিপিএস সংযোগ পাওয়া যায়নি। নিচের ড্রপডাউন থেকে আপনার এলাকা নির্বাচন করুন।");
          },
          { timeout: 7000, enableHighAccuracy: false }
        );
      }
    });
  }, []);

  // Compute reference coordinates (either live GPS or manually selected area)
  const referenceCoords = useMemo(() => {
    if (gpsLocation) return gpsLocation;
    const match = FALLBACK_AREAS.find((a) => a.id === selectedAreaId);
    if (match && typeof match.lat === "number" && typeof match.lng === "number") {
      return { lat: match.lat, lng: match.lng };
    }
    return null;
  }, [gpsLocation, selectedAreaId]);

  // Sort hospitals by distance
  const sortedHospitals = useMemo(() => {
    if (!referenceCoords) {
      return EMERGENCY_HOSPITALS;
    }
    return [...EMERGENCY_HOSPITALS].map((h) => {
      const dist = calculateDistanceKm(
        referenceCoords.lat,
        referenceCoords.lng,
        h.lat,
        h.lng
      );
      return { ...h, distanceKm: dist };
    }).sort((a, b) => (a.distanceKm || 0) - (b.distanceKm || 0));
  }, [referenceCoords]);

  // Location share text
  const shareText = useMemo(() => {
    if (gpsLocation) {
      return `জরুরি সহায়তা প্রয়োজন! আমার লাইভ অবস্থান: https://maps.google.com/?q=${gpsLocation.lat},${gpsLocation.lng} (অক্ষাংশ: ${gpsLocation.lat.toFixed(4)}, দ্রাঘিমাংশ: ${gpsLocation.lng.toFixed(4)})। দ্রুত অ্যাম্বুলেন্স বা পুলিশ পাঠান!`;
    }
    const currentArea = FALLBACK_AREAS.find((a) => a.id === selectedAreaId);
    const areaName = currentArea?.nameBn || "ঢাকা";
    return `জরুরি সহায়তা প্রয়োজন! আমি এখন ${areaName}-তে বিপদে আছি। দ্রুত সাহায্য পাঠান!`;
  }, [gpsLocation, selectedAreaId]);

  const whatsappShareUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`;
  const smsShareUrl = `sms:?body=${encodeURIComponent(shareText)}`;

  const handleCopyLocation = () => {
    if (typeof window !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(shareText);
      setCopiedLocation(true);
      setTimeout(() => setCopiedLocation(false), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 pb-16">
      {/* 1. TOP EMERGENCY HEADER BAR */}
      <div className="sticky top-0 z-40 bg-zinc-900/95 backdrop-blur-md border-b border-rose-900/60 px-4 py-3">
        <div className="mx-auto max-w-4xl flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 text-xs font-bold text-zinc-400 hover:text-white transition-colors"
          >
            <span>← হোমপেইজে ফিরুন</span>
          </Link>
          <div className="flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-rose-500"></span>
            </span>
            <span className="text-xs font-black uppercase tracking-wider text-rose-400">
              জরুরি মোড (Emergency Mode)
            </span>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-4 py-5 space-y-6">
        {/* 2. GIANT CALL 999 BUTTON */}
        <div className="text-center space-y-2">
          <a
            href="tel:999"
            className="w-full min-h-[72px] sm:min-h-[80px] p-4 rounded-3xl bg-gradient-to-r from-red-600 via-rose-600 to-red-700 hover:from-red-700 hover:to-rose-700 text-white font-black text-xl sm:text-2xl shadow-xl shadow-rose-600/40 flex items-center justify-center gap-3 active:scale-95 transition-all cursor-pointer border-2 border-rose-400/50"
            title="জাতীয় জরুরি সেবা ৯৯৯ (অ্যাম্বুলেন্স, পুলিশ ও ফায়ার সার্ভিস)"
          >
            <ShieldAlert className="h-8 w-8 sm:h-9 sm:w-9 shrink-0 animate-bounce" />
            <div className="text-left">
              <span className="block text-2xl sm:text-3xl leading-none font-black tracking-tight">
                কল করুন ৯৯৯ (999)
              </span>
              <span className="block text-xs sm:text-sm font-semibold opacity-95 text-rose-100 mt-1">
                জাতীয় জরুরি সেবা • পুলিশ • ফায়ার সার্ভিস • অ্যাম্বুলেন্স (টোল-ফ্রি)
              </span>
            </div>
          </a>
          <p className="text-[11px] text-zinc-400">
            যেকোনো মোবাইল সংযোগ থেকে ব্যালেন্স ছাড়াই কল করা যায় (২৪ ঘণ্টা সার্বক্ষণিক সচল)
          </p>
        </div>

        {/* 3. SHARE LOCATION VIA WHATSAPP / SMS (LIVE GPS OR AREA FALLBACK) */}
        <div className="rounded-3xl border border-zinc-800 bg-zinc-900/90 p-4 sm:p-5 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Navigation className="h-4 w-4 text-emerald-400 shrink-0" />
              <h2 className="text-sm sm:text-base font-black text-white">
                আপনার জরুরি অবস্থান শেয়ার করুন
              </h2>
            </div>
            {gpsLocation ? (
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-400 bg-emerald-950/60 px-2.5 py-1 rounded-full border border-emerald-800">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>জিপিএস সক্রিয় (অক্ষাংশ: {gpsLocation.lat.toFixed(2)})</span>
              </span>
            ) : (
              <span className="text-[11px] text-zinc-400">
                {gpsLoading ? "জিপিএস খোঁজা হচ্ছে..." : "ম্যানুয়াল এলাকা নির্বাচন"}
              </span>
            )}
          </div>

          {/* Area Selector Fallback */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <div>
              <label className="block text-[11px] font-bold text-zinc-400 mb-1">
                আপনার কাছাকাছি এলাকা বেছে নিন:
              </label>
              <select
                value={selectedAreaId}
                onChange={(e) => setSelectedAreaId(e.target.value)}
                className="w-full min-h-[44px] rounded-2xl border border-zinc-700 bg-zinc-800 px-3 text-xs font-bold text-zinc-100 focus:border-rose-500 focus:outline-hidden"
              >
                {FALLBACK_AREAS.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.nameBn}
                  </option>
                ))}
              </select>
              {gpsError && !gpsLocation && (
                <p className="text-[10px] text-amber-400/90 mt-1">
                  {gpsError}
                </p>
              )}
            </div>

            {/* Quick 1-tap Share Buttons */}
            <div>
              <label className="block text-[11px] font-bold text-zinc-400 mb-1">
                এক ট্যাপে মেসেজ পাঠান:
              </label>
              <div className="grid grid-cols-3 gap-2">
                <a
                  href={whatsappUrl(whatsappShareUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] flex items-center justify-center gap-1 rounded-2xl bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs shadow-xs active:scale-95 transition-all"
                  title="হোয়াটসঅ্যাপে অবস্থান শেয়ার করুন"
                >
                  <Share2 className="h-3.5 w-3.5" />
                  <span>WhatsApp</span>
                </a>

                <a
                  href={smsShareUrl}
                  className="min-h-[44px] flex items-center justify-center gap-1 rounded-2xl bg-sky-700 hover:bg-sky-600 text-white font-bold text-xs shadow-xs active:scale-95 transition-all"
                  title="এসএমএস দিয়ে অবস্থান পাঠান"
                >
                  <span>✉️ SMS</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyLocation}
                  className="min-h-[44px] flex items-center justify-center gap-1 rounded-2xl border border-zinc-700 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 font-bold text-xs active:scale-95 transition-all cursor-pointer"
                  title="ঠিকানা কপি করুন"
                >
                  {copiedLocation ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span className="text-emerald-400">কপি হয়েছে</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>কপি</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 4. NEAREST 24/7 HOSPITALS BY DISTANCE */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-xl bg-rose-950 text-rose-400 border border-rose-800">
                <Hospital className="h-4 w-4" />
              </span>
              <div>
                <h2 className="text-base sm:text-lg font-black text-white">
                  কাছাকাছি ২৪/৭ জরুরি হাসপাতাল ও ট্রমা সেন্টার
                </h2>
                <p className="text-[11px] text-zinc-400">
                  দূরত্ব অনুযায়ী ক্রমানুসারে সাজানো • সবসময় খোলা
                </p>
              </div>
            </div>
            <span className="text-xs font-bold text-rose-400 font-mono">
              {toBnDigit(sortedHospitals.length)}+ টি কেন্দ্র
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {sortedHospitals.map((hosp) => (
              <div
                key={hosp.id}
                className="rounded-3xl border border-zinc-800 bg-zinc-900/80 p-4 space-y-3 flex flex-col justify-between hover:border-zinc-700 transition-all"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase text-emerald-400 bg-emerald-950/60 border border-emerald-800/80 px-2 py-0.5 rounded-md">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      ২৪ ঘণ্টা খোলা
                    </span>
                    {typeof hosp.distanceKm === "number" && (
                      <span className="text-xs font-bold text-emerald-400 font-mono bg-emerald-950/40 px-2 py-0.5 rounded-md border border-emerald-800/60">
                        {toBanglaDigits(hosp.distanceKm.toFixed(1))} কিমি দূরে
                      </span>
                    )}
                  </div>

                  <h3 className="text-sm sm:text-base font-black text-white mt-2 leading-tight">
                    {hosp.nameBn}
                  </h3>
                  <p className="text-xs text-rose-300 font-semibold mt-0.5">
                    {hosp.specialtyBn}
                  </p>
                  <p className="text-[11px] text-zinc-400 mt-1 flex items-start gap-1">
                    <MapPin className="h-3 w-3 shrink-0 text-zinc-500 mt-0.5" />
                    <span>{hosp.addressBn}</span>
                  </p>
                </div>

                {/* Badges: ICU, Trauma */}
                <div className="flex items-center gap-1.5 flex-wrap text-[10px] font-bold">
                  {hosp.hasIcu && (
                    <span className="bg-zinc-800 text-zinc-300 px-2 py-0.5 rounded-md border border-zinc-700">
                      আইসিইউ (ICU) সচল
                    </span>
                  )}
                  {hosp.hasTrauma && (
                    <span className="bg-zinc-800 text-zinc-300 px-2 py-0.5 rounded-md border border-zinc-700">
                      জরুরি ওটি ও ট্রমা
                    </span>
                  )}
                  <span className="bg-zinc-800 text-zinc-300 px-2 py-0.5 rounded-md border border-zinc-700">
                    {hosp.areaBn}
                  </span>
                </div>

                {/* 44px Action Buttons */}
                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-zinc-800/80">
                  <a
                    href={`tel:${hosp.phone}`}
                    className="min-h-[44px] flex items-center justify-center gap-1.5 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-black text-xs shadow-xs active:scale-95 transition-all"
                  >
                    <PhoneCall className="h-4 w-4" />
                    <span>কল দিন ({toBnDigit(hosp.phone)})</span>
                  </a>

                  <a
                    href={`https://www.google.com/maps/dir/?api=1&destination=${hosp.lat},${hosp.lng}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] flex items-center justify-center gap-1.5 rounded-2xl border border-zinc-700 bg-zinc-800 hover:bg-zinc-750 text-zinc-100 font-bold text-xs active:scale-95 transition-all"
                  >
                    <Navigation className="h-4 w-4 text-emerald-400" />
                    <span>দিকনির্দেশনা</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 5. AMBULANCE HOTLINE DIRECTORY */}
        <section className="space-y-3">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-xl bg-amber-950 text-amber-400 border border-amber-800">
              <Siren className="h-4 w-4" />
            </span>
            <div>
              <h2 className="text-base sm:text-lg font-black text-white">
                জরুরি অ্যাম্বুলেন্স হটলাইন নম্বর
              </h2>
              <p className="text-[11px] text-zinc-400">
                জাতীয়, সুলভ ও বিশেষায়িত লাইফ-সাপোর্ট অ্যাম্বুলেন্স
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {EMERGENCY_AMBULANCES.map((amb) => (
              <div
                key={amb.id}
                className="rounded-2xl border border-zinc-800 bg-zinc-900/80 p-3.5 flex items-center justify-between gap-3 hover:border-zinc-700 transition-all"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-xs font-black text-white">{amb.nameBn}</span>
                    <span className="text-[9px] font-bold text-amber-400 bg-amber-950/60 border border-amber-800 px-1.5 py-0.2 rounded">
                      {amb.badgeBn}
                    </span>
                  </div>
                  <p className="text-[10px] text-zinc-400">{amb.noteBn}</p>
                </div>

                <a
                  href={`tel:${amb.phone}`}
                  className="min-h-[44px] px-4 rounded-xl bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-700 hover:to-red-700 text-white font-black text-xs flex items-center gap-1.5 shadow-xs shrink-0 active:scale-95 transition-all"
                >
                  <PhoneCall className="h-3.5 w-3.5" />
                  <span>{toBnDigit(amb.phone)}</span>
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* 6. SYMPTOM -> HOSPITAL GUIDE COLLAPSIBLE */}
        <details className="group rounded-3xl border border-zinc-800 bg-zinc-900/90 overflow-hidden">
          <summary className="p-4 sm:p-5 cursor-pointer list-none flex items-center justify-between text-white">
            <div className="flex items-center gap-2.5">
              <span className="p-2 rounded-xl bg-rose-950 text-rose-400 border border-rose-800">
                <HeartPulse className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-sm sm:text-base font-black">
                  কোন লক্ষণে কোন বিশেষায়িত হাসপাতালে যাবেন? (১৪টি লক্ষণ গাইড)
                </h3>
                <p className="text-[11px] text-zinc-400">
                  হার্ট অ্যাটাক, স্ট্রোক, বার্ন, সাপের কামড় ও বিষক্রিয়ায় করণীয় (ট্যাপ করে খুলুন)
                </p>
              </div>
            </div>
            <ChevronDown className="h-5 w-5 text-zinc-400 group-open:rotate-180 transition-transform duration-200 shrink-0 ml-2" />
          </summary>

          <div className="border-t border-zinc-800 p-4 sm:p-5 space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              {SYMPTOM_HOSPITAL_DATA.map((symp) => (
                <div
                  key={symp.id}
                  className="p-3.5 rounded-2xl border border-zinc-800 bg-zinc-850/80 space-y-2.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-black text-rose-400 text-xs sm:text-sm flex items-center gap-1.5">
                      <span>{symp.icon}</span>
                      <span>{symp.symptomTagBn}</span>
                    </span>
                    <span className="text-[10px] text-amber-300 font-bold bg-amber-950/60 border border-amber-800/70 px-1.5 py-0.5 rounded whitespace-nowrap">
                      {symp.symptomBn.length > 25 ? symp.symptomBn.slice(0, 25) + "..." : symp.symptomBn}
                    </span>
                  </div>

                  <p className="text-[11px] text-zinc-300 leading-snug">
                    <strong className="text-white">🏥 সঠিক গন্তব্য:</strong> {symp.recommendedHospitalBn} ({symp.hospitalLocationBn})
                  </p>

                  <div className="text-[11px] text-emerald-300/90 leading-tight">
                    <strong>সুবিধা:</strong> {symp.emergencyDepartmentBn}
                  </div>

                  <div className="p-2.5 rounded-xl bg-zinc-900/90 border border-zinc-800 text-[11px] text-zinc-300 leading-relaxed">
                    <span className="text-amber-400 font-bold">⚠️ জরুরি করণীয় ও গোল্ডেন আওয়ার: </span>
                    {symp.goldenHourTipBn}
                  </div>

                  {symp.helplinePhone && (
                    <div className="pt-1 flex items-center justify-between text-[11px]">
                      <span className="text-zinc-400">হেল্পলাইন:</span>
                      <a
                        href={`tel:${symp.helplinePhone.replace(/[^0-9]/g, "")}`}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-950 text-emerald-300 border border-emerald-800 font-bold hover:bg-emerald-900 transition-colors"
                      >
                        <PhoneCall className="h-3 w-3" />
                        <span>{symp.helplinePhone}</span>
                      </a>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </details>

        {/* OFFLINE NOTICE STRIP */}
        <div className="p-3 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-between text-[11px] text-zinc-400">
          <span>📡 অফলাইন ব্যাকআপ: প্রথম ভিজিটের পর এই পেইজটি ইন্টারনেট সংযোগ ছাড়াও কাজ করবে।</span>
          <span className="text-emerald-400 font-bold">PWA ক্যাশড</span>
        </div>
      </div>
    </div>
  );
}

function whatsappUrl(url: string) {
  return url;
}
