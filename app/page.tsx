// app/page.tsx
"use client";

import React, { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import { useUserLocation } from "@/components/LocationContext";
import { BusinessCard } from "@/components/BusinessCard";
import { BusinessCardSkeleton } from "@/components/BusinessCardSkeleton";
import { AnimatedHero } from "@/components/AnimatedHero";
import { DhakaLiveAlertTicker } from "@/components/DhakaLiveAlertTicker";
import { TodayMarketScheduleSection } from "@/components/TodayMarketScheduleSection";
import { TransitFourTabsHub } from "@/components/TransitFourTabsHub";
import { HealthcarePricingSection } from "@/components/HealthcarePricingSection";
import { NationalEmergencyHelplinesSection } from "@/components/NationalEmergencyHelplinesSection";
import { DailyMarketAndCivicTools } from "@/components/DailyMarketAndCivicTools";
import { PublicReactionSection } from "@/components/PublicReactionSection";
import {
  Search,
  Clock,
  Sparkles,
  ArrowRight,
  Users,
  Store,
  ChevronRight,
  ChevronDown,
  Navigation,
  Hospital,
  ShieldAlert,
  ShoppingBag,
  Landmark,
  Wrench,
  Building2,
  Pill,
  Moon,
  Bus,
  Train,
} from "lucide-react";
import {
  getDhakaDayInfo,
  getNextBangladeshHoliday,
  toBnDigit,
} from "@/lib/bangladeshDateHelper";
import { getDhakaNow } from "@/lib/openingHours";
import { FAIR_KITCHEN_MARKET_DATA } from "@/lib/healthcarePricingData";

interface FallbackLiveStatus {
  status: string;
  isOpen: boolean;
  banglaTodayHoursDisplay: string;
  banglaReason: string;
}

interface CivicBusinessItem {
  id: string;
  name: string;
  banglaName?: string;
  slug: string;
  categoryId?: string;
  divisionId?: string;
  districtId?: string;
  areaId?: string;
  address?: string;
  banglaAddress?: string;
  latitude?: number;
  longitude?: number;
  phone?: string;
  verified?: boolean;
  ownerVerified?: boolean;
  confidenceScore?: string;
  category?: { id: string; name: string; banglaName: string; slug: string };
  liveStatus?: { isOpen?: boolean; status?: string; banglaTodayHoursDisplay?: string; banglaReason?: string };
  [key: string]: unknown;
}

function resolveFallbackLiveStatus(businessId: string): FallbackLiveStatus {
  const dhaka = getDhakaNow();
  const day = dhaka.dayOfWeek; // 0=Sun..6=Sat
  const mins = dhaka.currentMinutes;

  const ALWAYS_OPEN_IDS = [
    "biz-dmch",
    "biz-square-hospital",
    "biz-evercare-hospital",
    "biz-bsmmu-pg",
    "biz-nicvd",
    "biz-nins",
    "biz-nitor-pangu",
    "biz-shnibps-burn",
    "biz-dsh-child",
    "biz-cmch-chattogram",
    "biz-sylhet-mag-osmani",
    "biz-shahbagh-thana",
    "biz-fire-service-hq",
    "biz-nazirabazar-night-food",
    "biz-chankharpul-night-food",
    "biz-shah-jalal-mazar",
    "biz-patenga-sea-beach",
    "biz-coxsbazar-sea-beach",
  ];

  if (ALWAYS_OPEN_IDS.includes(businessId)) {
    return {
      status: "OPEN",
      isOpen: true,
      banglaTodayHoursDisplay: "২৪ ঘণ্টা সার্বক্ষণিক জরুরি সেবা",
      banglaReason: "সবসময় খোলা",
    };
  }

  let openMins = 600; // 10:00 AM
  let closeMins = 1200; // 08:00 PM
  let closedDay = -1;
  let closedDayNameBn = "";

  if (businessId === "biz-bashundhara-city") {
    closedDay = 2; // Tuesday
    closedDayNameBn = "মঙ্গলবার সাপ্তাহিক বন্ধ";
    openMins = 600;
    closeMins = 1200;
  } else if (businessId === "biz-jamuna-future-park") {
    closedDay = 3; // Wednesday
    closedDayNameBn = "বুধবার সাপ্তাহিক বন্ধ";
    openMins = 660;
    closeMins = 1260;
  } else if (businessId === "biz-newmarket-dhaka") {
    closedDay = 2; // Tuesday
    closedDayNameBn = "মঙ্গলবার সাপ্তাহিক বন্ধ";
    openMins = 600;
    closeMins = 1230;
  } else if (businessId === "biz-lalbagh-fort") {
    closedDay = 0; // Sunday
    closedDayNameBn = "রবিবার সাপ্তাহিক বন্ধ";
    openMins = 540;
    closeMins = 1020;
  } else if (businessId === "biz-hatirjheel" || businessId === "biz-dhanmondi-lake") {
    openMins = 360;
    closeMins = 1350;
  }

  if (closedDay !== -1 && day === closedDay) {
    return {
      status: "CLOSED",
      isOpen: false,
      banglaTodayHoursDisplay: "আজ বন্ধ",
      banglaReason: closedDayNameBn,
    };
  }

  if (mins >= openMins && mins < closeMins) {
    const rem = closeMins - mins;
    return {
      status: rem <= 45 ? "CLOSING_SOON" : "OPEN",
      isOpen: true,
      banglaTodayHoursDisplay: "আজ খোলা রয়েছে",
      banglaReason: rem <= 45 ? `আর ${toBnDigit(rem)} মিনিটে বন্ধ হবে` : "আজ খোলা রয়েছে",
    };
  }

  return {
    status: "CLOSED",
    isOpen: false,
    banglaTodayHoursDisplay: "এখন বন্ধ",
    banglaReason: "আজকের জন্য বন্ধ",
  };
}

const POPULAR_FALLBACK_LISTINGS: CivicBusinessItem[] = [
  {
    id: "biz-bashundhara-city",
    name: "Bashundhara City Shopping Mall",
    banglaName: "বসুন্ধরা সিটি শপিং মল",
    slug: "bashundhara-city-shopping-mall",
    categoryId: "cat-mall",
    divisionId: "div-dhaka",
    districtId: "dist-dhaka",
    areaId: "area-panthapath",
    address: "Panthapath, Dhaka-1215",
    banglaAddress: "পান্থপথ, ঢাকা-১২১৫",
    latitude: 23.7508,
    longitude: 90.3905,
    phone: "+880 2-8158072",
    verified: true,
    ownerVerified: true,
    confidenceScore: "HIGH",
    category: { id: "cat-mall", name: "Shopping Mall", banglaName: "শপিং মল ও মার্কেট", slug: "mall" },
    liveStatus: { isOpen: true, status: "OPEN", banglaTodayHoursDisplay: "সকাল ১০:০০ - রাত ৮:০০", banglaReason: "আজ খোলা রয়েছে" },
  },
  {
    id: "biz-jamuna-future-park",
    name: "Jamuna Future Park",
    banglaName: "যমুনা ফিউচার পার্ক",
    slug: "jamuna-future-park",
    categoryId: "cat-mall",
    divisionId: "div-dhaka",
    districtId: "dist-dhaka",
    areaId: "area-kuril",
    address: "Ka-244, Pragati Sarani, Kuril, Dhaka-1229",
    banglaAddress: "ক-২৪৪, প্রগতি সরণি, কুড়িল, ঢাকা-১২২৯",
    latitude: 23.8135,
    longitude: 90.4242,
    phone: "+880 2-8416060",
    verified: true,
    ownerVerified: true,
    confidenceScore: "HIGH",
    category: { id: "cat-mall", name: "Shopping Mall", banglaName: "শপিং মল ও মার্কেট", slug: "mall" },
    liveStatus: { isOpen: true, status: "OPEN", banglaTodayHoursDisplay: "সকাল ১১:০০ - রাত ৯:০০", banglaReason: "আজ খোলা রয়েছে" },
  },
  {
    id: "biz-newmarket-dhaka",
    name: "New Market",
    banglaName: "নিউ মার্কেট",
    slug: "new-market-dhaka",
    categoryId: "cat-market",
    divisionId: "div-dhaka",
    districtId: "dist-dhaka",
    areaId: "area-newmarket",
    address: "Mirpur Road, New Market, Dhaka-1205",
    banglaAddress: "মিরপুর রোড, নিউ মার্কেট, ঢাকা-১২০৫",
    latitude: 23.7335,
    longitude: 90.3845,
    phone: "+880 2-9661234",
    verified: true,
    ownerVerified: false,
    confidenceScore: "HIGH",
    category: { id: "cat-market", name: "Market", banglaName: "শপিং মল ও মার্কেট", slug: "market" },
    liveStatus: { isOpen: true, status: "OPEN", banglaTodayHoursDisplay: "সকাল ১০:০০ - রাত ৮:৩০", banglaReason: "আজ খোলা রয়েছে" },
  },
  {
    id: "biz-dmch",
    name: "Dhaka Medical College Hospital (DMCH)",
    banglaName: "ঢাকা মেডিকেল কলেজ হাসপাতাল (ডিএমসিএইচ)",
    slug: "dhaka-medical-college-hospital-dmch",
    categoryId: "cat-hospital",
    divisionId: "div-dhaka",
    districtId: "dist-dhaka",
    areaId: "area-secretariat",
    address: "Secretariat Road, Ramna, Dhaka-1000",
    banglaAddress: "সচিবালয় রোড, রমনা, ঢাকা-১০০০",
    latitude: 23.7259,
    longitude: 90.3975,
    phone: "+880 2-55165088",
    verified: true,
    ownerVerified: false,
    confidenceScore: "HIGH",
    category: { id: "cat-hospital", name: "Emergency Hospital", banglaName: "হাসপাতাল", slug: "hospital" },
    liveStatus: { isOpen: true, status: "OPEN_24_7", banglaTodayHoursDisplay: "২৪ ঘণ্টা জরুরি সেবা ও ট্রমা সেন্টার", banglaReason: "সবসময় খোলা" },
  },
  {
    id: "biz-square-hospital",
    name: "Square Hospital",
    banglaName: "স্কয়ার হাসপাতাল",
    slug: "square-hospital-dhaka",
    categoryId: "cat-hospital",
    divisionId: "div-dhaka",
    districtId: "dist-dhaka",
    areaId: "area-panthapath",
    address: "18/F, Bir Uttam Qazi Nuruzzaman Sarak, West Panthapath, Dhaka-1205",
    banglaAddress: "১৮/এফ, বীর উত্তম কাজী নুরুজ্জামান সড়ক, পশ্চিম পান্থপথ, ঢাকা-১২০৫",
    latitude: 23.753,
    longitude: 90.3824,
    phone: "+880 2-8159457",
    verified: true,
    ownerVerified: true,
    confidenceScore: "HIGH",
    category: { id: "cat-hospital", name: "Tertiary Hospital", banglaName: "হাসপাতাল", slug: "hospital" },
    liveStatus: { isOpen: true, status: "OPEN_24_7", banglaTodayHoursDisplay: "২৪ ঘণ্টা আইসিইউ ও জরুরি সেবা", banglaReason: "সবসময় খোলা" },
  },
  {
    id: "biz-evercare-hospital",
    name: "Evercare Hospital Dhaka",
    banglaName: "এভারকেয়ার হাসপাতাল",
    slug: "evercare-hospital-dhaka",
    categoryId: "cat-hospital",
    divisionId: "div-dhaka",
    districtId: "dist-dhaka",
    areaId: "area-bashundhara",
    address: "Plot 81, Block E, Bashundhara R/A, Dhaka-1229",
    banglaAddress: "প্লট ৮১, ব্লক ই, বসুন্ধরা আ/এ, ঢাকা-১২২৯",
    latitude: 23.8105,
    longitude: 90.4312,
    phone: "+880 2-8431661",
    verified: true,
    ownerVerified: true,
    confidenceScore: "HIGH",
    category: { id: "cat-hospital", name: "Tertiary Hospital", banglaName: "হাসপাতাল", slug: "hospital" },
    liveStatus: { isOpen: true, status: "OPEN_24_7", banglaTodayHoursDisplay: "২৪ ঘণ্টা জেসিআই আন্তর্জাতিক কেয়ার", banglaReason: "সবসময় খোলা" },
  },
  {
    id: "biz-labaid-cardiac",
    name: "Labaid Cardiac Hospital",
    banglaName: "ল্যাবএইড কার্ডিয়াক হাসপাতাল",
    slug: "labaid-cardiac-hospital-dhaka",
    categoryId: "cat-hospital",
    divisionId: "div-dhaka",
    districtId: "dist-dhaka",
    areaId: "area-dhanmondi",
    address: "House 1, Road 4, Dhanmondi, Dhaka-1205",
    banglaAddress: "বাড়ি ১, রোড ৪, ধানমন্ডি, ঢাকা-১২০৫",
    latitude: 23.7431,
    longitude: 90.3828,
    phone: "+880 2-9676356",
    verified: true,
    ownerVerified: true,
    confidenceScore: "HIGH",
    category: { id: "cat-hospital", name: "Specialized Hospital", banglaName: "হাসপাতাল", slug: "hospital" },
    liveStatus: { isOpen: true, status: "OPEN_24_7", banglaTodayHoursDisplay: "২৪ ঘণ্টা কার্ডিয়াক ও জরুরি কেয়ার", banglaReason: "সবসময় খোলা" },
  },
  {
    id: "biz-lazz-pharma-kalabagan",
    name: "Lazz Pharma Kalabagan (24/7 Model Pharmacy)",
    banglaName: "লাজ ফার্মা কলাবাগান (২৪ ঘণ্টা মডেল ফার্মেসি)",
    slug: "lazz-pharma-kalabagan-dhaka",
    categoryId: "cat-pharmacy",
    divisionId: "div-dhaka",
    districtId: "dist-dhaka",
    areaId: "area-kalabagan",
    address: "Kalabagan Bus Stand, Mirpur Road, Dhaka-1205",
    banglaAddress: "কলাবাগান বাসস্ট্যান্ড, মিরপুর রোড, ঢাকা-১২০৫",
    latitude: 23.7495,
    longitude: 90.3805,
    phone: "+880 2-9114674",
    verified: true,
    ownerVerified: true,
    confidenceScore: "HIGH",
    category: { id: "cat-pharmacy", name: "Pharmacy", banglaName: "ফার্মেসি ও ঔষধ", slug: "pharmacy" },
    liveStatus: { isOpen: true, status: "OPEN_24_7", banglaTodayHoursDisplay: "২৪ ঘণ্টা খোলা", banglaReason: "সবসময় খোলা" },
  },
  {
    id: "biz-shahbagh-thana",
    name: "Shahbagh Police Station (থানা)",
    banglaName: "শাহবাগ থানা ও পুলিশ কন্ট্রোল রুম",
    slug: "shahbagh-police-station-dhaka",
    categoryId: "cat-police",
    divisionId: "div-dhaka",
    districtId: "dist-dhaka",
    areaId: "area-shahbagh",
    address: "Shahbagh Intersection, Dhaka-1000",
    banglaAddress: "শাহবাগ মোড়, ঢাকা-১০০০",
    latitude: 23.7385,
    longitude: 90.3955,
    phone: "01713-373127",
    verified: true,
    ownerVerified: false,
    confidenceScore: "HIGH",
    category: { id: "cat-police", name: "Police Station", banglaName: "জরুরি সেবা (থানা ও ফায়ার)", slug: "police" },
    liveStatus: { isOpen: true, status: "OPEN_24_7", banglaTodayHoursDisplay: "২৪ ঘণ্টা পুলিশ ডিউটি ও নাগরিক নিরাপত্তা", banglaReason: "সবসময় খোলা" },
  },
  {
    id: "biz-fire-service-hq",
    name: "Fire Service & Civil Defence Central HQ",
    banglaName: "ফায়ার সার্ভিস ও সিভিল ডিফেন্স কেন্দ্রীয় সদর দপ্তর",
    slug: "fire-service-central-hq-dhaka",
    categoryId: "cat-fire",
    divisionId: "div-dhaka",
    districtId: "dist-dhaka",
    areaId: "area-fulbaria",
    address: "Kazi Nazrul Islam Avenue, Siddique Bazar, Dhaka-1000",
    banglaAddress: "সিদ্দিক বাজার, ফুলবাড়িয়া, ঢাকা-১০০০",
    latitude: 23.722,
    longitude: 90.4085,
    phone: "01730-336699",
    verified: true,
    ownerVerified: false,
    confidenceScore: "HIGH",
    category: { id: "cat-fire", name: "Fire Station", banglaName: "জরুরি সেবা (থানা ও ফায়ার)", slug: "fire" },
    liveStatus: { isOpen: true, status: "OPEN_24_7", banglaTodayHoursDisplay: "২৪/৭ জরুরি উদ্ধার ও অগ্নিনির্বাপণ", banglaReason: "সবসময় খোলা" },
  },
  {
    id: "biz-nazirabazar-night-food",
    name: "Nazirabazar Night Food Street",
    banglaName: "নাজিরাবাজার নাইট ফুড স্ট্রিট ও হাজী বিরিয়ানি",
    slug: "nazirabazar-night-food-street",
    categoryId: "cat-restaurant",
    divisionId: "div-dhaka",
    districtId: "dist-dhaka",
    areaId: "area-old-dhaka",
    address: "Nazirabazar, Bangshal, Old Dhaka",
    banglaAddress: "নাজিরাবাজার, বংশাল, পুরান ঢাকা",
    latitude: 23.7188,
    longitude: 90.4035,
    phone: "01711-223344",
    verified: true,
    ownerVerified: false,
    confidenceScore: "HIGH",
    category: { id: "cat-restaurant", name: "Night Food & Dining", banglaName: "খাবার ও নাইট স্পট", slug: "restaurant" },
    liveStatus: { isOpen: true, status: "OPEN_24_7", banglaTodayHoursDisplay: "রাতভর খোলা (সকাল ৬টা পর্যন্ত)", banglaReason: "নাইট ফুড হাব সচল" },
  },
  {
    id: "biz-chankharpul-night-food",
    name: "Chankharpul Night Food Hub & Mama Biryani",
    banglaName: "চানখারপুল মামা বিরিয়ানি ও নাইট ক্যাফে",
    slug: "chankharpul-night-food-mama-biryani",
    categoryId: "cat-restaurant",
    divisionId: "div-dhaka",
    districtId: "dist-dhaka",
    areaId: "area-chankharpul",
    address: "Chankharpul Intersection, Dhaka-1000",
    banglaAddress: "চানখারপুল মোড়, ঢাকা-১০০০",
    latitude: 23.7251,
    longitude: 90.4002,
    phone: "01722-556677",
    verified: true,
    ownerVerified: false,
    confidenceScore: "HIGH",
    category: { id: "cat-restaurant", name: "Night Food & Dining", banglaName: "খাবার ও নাইট স্পট", slug: "restaurant" },
    liveStatus: { isOpen: true, status: "OPEN_24_7", banglaTodayHoursDisplay: "২৪ ঘণ্টা খোলা ও গভীর রাতের খাবার", banglaReason: "নাইট ফুড হাব সচল" },
  },
  {
    id: "biz-hatirjheel",
    name: "Hatirjheel Promenade & Water Taxi",
    banglaName: "হাতিরঝিল লেক ও ওয়াটার ট্যাক্সি",
    slug: "hatirjheel-promenade-and-lake",
    categoryId: "cat-place",
    divisionId: "div-dhaka",
    districtId: "dist-dhaka",
    areaId: "area-tejgaon",
    address: "Tejgaon / Rampura Link Road, Dhaka",
    banglaAddress: "তেজগাঁও / রামপুরা লিংক রোড, ঢাকা",
    latitude: 23.765,
    longitude: 90.412,
    phone: "+880 2-8833445",
    verified: true,
    ownerVerified: false,
    confidenceScore: "HIGH",
    category: { id: "cat-place", name: "Tourist Spot", banglaName: "ঘোরার স্থান ও পর্যটন", slug: "place" },
    liveStatus: { isOpen: true, status: "OPEN", banglaTodayHoursDisplay: "সকাল ৬:০০ - রাত ১১:০০", banglaReason: "আজ খোলা রয়েছে" },
  },
  {
    id: "biz-dhanmondi-lake",
    name: "Dhanmondi Lake & Rabindra Sarobar",
    banglaName: "ধানমন্ডি লেক ও রবীন্দ্র সরোবর",
    slug: "dhanmondi-lake-and-rabindra-sarobar",
    categoryId: "cat-place",
    divisionId: "div-dhaka",
    districtId: "dist-dhaka",
    areaId: "area-dhanmondi",
    address: "Road 8/A, Dhanmondi, Dhaka-1209",
    banglaAddress: "রোড ৮/এ, ধানমন্ডি, ঢাকা-১২০৯",
    latitude: 23.7485,
    longitude: 90.377,
    phone: "+880 2-9665544",
    verified: true,
    ownerVerified: false,
    confidenceScore: "HIGH",
    category: { id: "cat-place", name: "Tourist Spot", banglaName: "ঘোরার স্থান ও পর্যটন", slug: "place" },
    liveStatus: { isOpen: true, status: "OPEN", banglaTodayHoursDisplay: "সকাল ৫:৩০ - রাত ১০:৩০", banglaReason: "আজ খোলা রয়েছে" },
  },
  {
    id: "biz-bsmmu-pg",
    name: "Bangabandhu Sheikh Mujib Medical University (BSMMU)",
    banglaName: "বঙ্গবন্ধু শেখ মুজিব মেডিক্যাল বিশ্ববিদ্যালয় (পিজি হাসপাতাল)",
    slug: "bsmmu-pg-hospital-dhaka",
    categoryId: "cat-hospital",
    divisionId: "div-dhaka",
    districtId: "dist-dhaka",
    areaId: "area-shahbagh",
    address: "Shahbagh, Dhaka-1000",
    banglaAddress: "শাহবাগ মোড়, ঢাকা-১০০০",
    latitude: 23.7389,
    longitude: 90.3957,
    phone: "+880 2-9661051",
    verified: true,
    ownerVerified: false,
    confidenceScore: "HIGH",
    category: { id: "cat-hospital", name: "Specialized Hospital", banglaName: "হাসপাতাল", slug: "hospital" },
    liveStatus: { isOpen: true, status: "OPEN_24_7", banglaTodayHoursDisplay: "২৪ ঘণ্টা জরুরি বিভাগ ও বিশেষায়িত ওপিডি", banglaReason: "সবসময় খোলা" },
  },
  {
    id: "biz-nicvd",
    name: "National Institute of Cardiovascular Diseases (NICVD)",
    banglaName: "জাতীয় হৃদরোগ ইনস্টিটিউট ও হাসপাতাল",
    slug: "nicvd-cardiovascular-hospital-dhaka",
    categoryId: "cat-hospital",
    divisionId: "div-dhaka",
    districtId: "dist-dhaka",
    areaId: "area-sher-e-bangla",
    address: "Sher-e-Bangla Nagar, Dhaka-1207",
    banglaAddress: "শেরেবাংলা নগর, ঢাকা-১২০৭",
    latitude: 23.7719,
    longitude: 90.3703,
    phone: "+880 2-9122560",
    verified: true,
    ownerVerified: false,
    confidenceScore: "HIGH",
    category: { id: "cat-hospital", name: "Specialized Hospital", banglaName: "হাসপাতাল", slug: "hospital" },
    liveStatus: { isOpen: true, status: "OPEN_24_7", banglaTodayHoursDisplay: "২৪ ঘণ্টা ডেডিকেটেড হার্ট অ্যাটাক ও ক্যাথল্যাব কেয়ার", banglaReason: "সবসময় খোলা" },
  },
  {
    id: "biz-nins",
    name: "National Institute of Neurosciences & Hospital (NINS)",
    banglaName: "জাতীয় নিউরোসায়েন্সেস ইনস্টিটিউট ও হাসপাতাল (NINS)",
    slug: "nins-neurosciences-hospital-dhaka",
    categoryId: "cat-hospital",
    divisionId: "div-dhaka",
    districtId: "dist-dhaka",
    areaId: "area-agargaon",
    address: "Agargaon, Sher-e-Bangla Nagar, Dhaka-1207",
    banglaAddress: "আগারগাঁও, শেরেবাংলা নগর, ঢাকা-১২০৭",
    latitude: 23.7745,
    longitude: 90.3695,
    phone: "+880 2-9140752",
    verified: true,
    ownerVerified: false,
    confidenceScore: "HIGH",
    category: { id: "cat-hospital", name: "Specialized Hospital", banglaName: "হাসপাতাল", slug: "hospital" },
    liveStatus: { isOpen: true, status: "OPEN_24_7", banglaTodayHoursDisplay: "২৪ ঘণ্টা জরুরি স্ট্রোক ও নিউরো ট্রমা কেয়ার", banglaReason: "সবসময় খোলা" },
  },
  {
    id: "biz-nitor-pangu",
    name: "National Institute of Traumatology & Orthopaedic Rehabilitation (Pangu Hospital)",
    banglaName: "জাতীয় অর্থোপেডিক ও ট্রমা পুনর্বাসন প্রতিষ্ঠান (পঙ্গু হাসপাতাল)",
    slug: "nitor-pangu-hospital-dhaka",
    categoryId: "cat-hospital",
    divisionId: "div-dhaka",
    districtId: "dist-dhaka",
    areaId: "area-shyamoli",
    address: "Shyamoli, Mirpur Road, Dhaka-1207",
    banglaAddress: "শ্যামলী, মিরপুর রোড, ঢাকা-১২০৭",
    latitude: 23.7725,
    longitude: 90.3644,
    phone: "+880 2-9114075",
    verified: true,
    ownerVerified: false,
    confidenceScore: "HIGH",
    category: { id: "cat-hospital", name: "Specialized Hospital", banglaName: "হাসপাতাল", slug: "hospital" },
    liveStatus: { isOpen: true, status: "OPEN_24_7", banglaTodayHoursDisplay: "২৪ ঘণ্টা রোড এক্সিডেন্ট ফ্র্যাকচার ও ট্রমা ওটি", banglaReason: "সবসময় খোলা" },
  },
  {
    id: "biz-shnibps-burn",
    name: "Sheikh Hasina National Institute of Burn & Plastic Surgery",
    banglaName: "শেখ হাসিনা জাতীয় বার্ন ও প্লাস্টিক সার্জারি ইনস্টিটিউট",
    slug: "shnibps-burn-institute-dhaka",
    categoryId: "cat-hospital",
    divisionId: "div-dhaka",
    districtId: "dist-dhaka",
    areaId: "area-chankharpul",
    address: "Chankharpul, Nimtoli, Dhaka-1000",
    banglaAddress: "চাঁনখারপুল, নিমতলী মোড়, ঢাকা-১০০০",
    latitude: 23.7228,
    longitude: 90.3989,
    phone: "+880 2-223380004",
    verified: true,
    ownerVerified: false,
    confidenceScore: "HIGH",
    category: { id: "cat-hospital", name: "Specialized Hospital", banglaName: "হাসপাতাল", slug: "hospital" },
    liveStatus: { isOpen: true, status: "OPEN_24_7", banglaTodayHoursDisplay: "২৪ ঘণ্টা পোড়া ও এসিডদগ্ধ রোগীদের জরুরি সেবা", banglaReason: "সবসময় খোলা" },
  },
  {
    id: "biz-shishu-hospital",
    name: "Bangladesh Shishu Hospital & Institute",
    banglaName: "বাংলাদেশ শিশু হাসপাতাল ও ইনস্টিটিউট (ঢাকা শিশু হাসপাতাল)",
    slug: "bangladesh-shishu-hospital-dhaka",
    categoryId: "cat-hospital",
    divisionId: "div-dhaka",
    districtId: "dist-dhaka",
    areaId: "area-sher-e-bangla",
    address: "Sher-e-Bangla Nagar, Mirpur Road, Dhaka-1207",
    banglaAddress: "শেরেবাংলা নগর, মিরপুর রোড, ঢাকা-১২০৭",
    latitude: 23.7712,
    longitude: 90.3698,
    phone: "+880 2-9113645",
    verified: true,
    ownerVerified: false,
    confidenceScore: "HIGH",
    category: { id: "cat-hospital", name: "Specialized Hospital", banglaName: "হাসপাতাল", slug: "hospital" },
    liveStatus: { isOpen: true, status: "OPEN_24_7", banglaTodayHoursDisplay: "২৪ ঘণ্টা জরুরি শিশু চিকিৎসা ও ৫০+ বেড এনআইসিইউ", banglaReason: "সবসময় খোলা" },
  },
  {
    id: "biz-cmch-chattogram",
    name: "Chattogram Medical College Hospital (CMCH)",
    banglaName: "চট্টগ্রাম মেডিকেল কলেজ হাসপাতাল (চমেক)",
    slug: "chattogram-medical-college-hospital-cmch",
    categoryId: "cat-hospital",
    divisionId: "div-chattogram",
    districtId: "dist-chattogram",
    areaId: "area-panchlaish",
    address: "57 K.B. Fazlul Kader Road, Panchlaish, Chattogram",
    banglaAddress: "৫৭ কে.বি. ফজলুল কাদের রোড, পাঁচলাইশ, চট্টগ্রাম",
    latitude: 22.3592,
    longitude: 91.8286,
    phone: "+880 31-619400",
    verified: true,
    ownerVerified: false,
    confidenceScore: "HIGH",
    category: { id: "cat-hospital", name: "Tertiary Hospital", banglaName: "হাসপাতাল", slug: "hospital" },
    liveStatus: { isOpen: true, status: "OPEN_24_7", banglaTodayHoursDisplay: "চট্টগ্রাম বিভাগের প্রধান ২৪ ঘণ্টা টারশিয়ারি কেয়ার", banglaReason: "সবসময় খোলা" },
  },
  {
    id: "biz-sylhet-mag-osmani",
    name: "Sylhet MAG Osmani Medical College Hospital",
    banglaName: "সিলেট এমএজি ওসমানী মেডিকেল কলেজ হাসপাতাল",
    slug: "sylhet-mag-osmani-medical-college-hospital",
    categoryId: "cat-hospital",
    divisionId: "div-sylhet",
    districtId: "dist-sylhet",
    areaId: "area-medical-road-sylhet",
    address: "Medical Road, Kajalshah, Sylhet-3100",
    banglaAddress: "মেডিকেল রোড, কাজলশাহ, সিলেট-৩১০০",
    latitude: 24.8996,
    longitude: 91.8544,
    phone: "+880 821-713487",
    verified: true,
    ownerVerified: false,
    confidenceScore: "HIGH",
    category: { id: "cat-hospital", name: "Tertiary Hospital", banglaName: "হাসপাতাল", slug: "hospital" },
    liveStatus: { isOpen: true, status: "OPEN_24_7", banglaTodayHoursDisplay: "সিলেট বিভাগের প্রধান ২৪ ঘণ্টা রেফারেল হাসপাতাল", banglaReason: "সবসময় খোলা" },
  },
  {
    id: "biz-shah-jalal-mazar",
    name: "Hazrat Shah Jalal (R) Mazar Sharif",
    banglaName: "হযরত শাহজালাল (রহ.) মাজার শরীফ ও দরগাহ",
    slug: "hazrat-shah-jalal-mazar-sharif-sylhet",
    categoryId: "cat-place",
    divisionId: "div-sylhet",
    districtId: "dist-sylhet",
    areaId: "area-dargah-sylhet",
    address: "Dargah Gate, Sylhet-3100",
    banglaAddress: "দরগাহ গেট, সিলেট-৩১০০",
    latitude: 24.9015,
    longitude: 91.8682,
    phone: "+880 821-716444",
    verified: true,
    ownerVerified: false,
    confidenceScore: "HIGH",
    category: { id: "cat-place", name: "Tourist Spot", banglaName: "ঘোরার স্থান ও পর্যটন", slug: "place" },
    liveStatus: { isOpen: true, status: "OPEN_24_7", banglaTodayHoursDisplay: "২৪ ঘণ্টা দর্শনার্থীদের জন্য উন্মুক্ত", banglaReason: "সবসময় খোলা" },
  },
  {
    id: "biz-patenga-sea-beach",
    name: "Patenga Sea Beach",
    banglaName: "পতেঙ্গা সমুদ্র সৈকত (চট্টগ্রাম)",
    slug: "patenga-sea-beach-chattogram",
    categoryId: "cat-place",
    divisionId: "div-chattogram",
    districtId: "dist-chattogram",
    areaId: "area-patenga",
    address: "Patenga, Chattogram",
    banglaAddress: "পতেঙ্গা, বিমানবন্দর রোড, চট্টগ্রাম",
    latitude: 22.2285,
    longitude: 91.7944,
    phone: "+880 31-740111",
    verified: true,
    ownerVerified: false,
    confidenceScore: "HIGH",
    category: { id: "cat-place", name: "Tourist Spot", banglaName: "ঘোরার স্থান ও পর্যটন", slug: "place" },
    liveStatus: { isOpen: true, status: "OPEN", banglaTodayHoursDisplay: "সার্বক্ষণিক উন্মুক্ত (সন্ধ্যার পর আলো ঝলমলে)", banglaReason: "উন্মুক্ত পর্যটন স্পট" },
  },
  {
    id: "biz-coxsbazar-sea-beach",
    name: "Cox's Bazar Sea Beach (Laboni Point)",
    banglaName: "কক্সবাজার সমুদ্র সৈকত (লাবণী পয়েন্ট)",
    slug: "coxs-bazar-sea-beach-laboni",
    categoryId: "cat-place",
    divisionId: "div-chattogram",
    districtId: "dist-coxsbazar",
    areaId: "area-laboni-beach",
    address: "Laboni Point, Cox's Bazar",
    banglaAddress: "লাবণী পয়েন্ট, কক্সবাজার",
    latitude: 21.4326,
    longitude: 91.9745,
    phone: "+880 341-62345",
    verified: true,
    ownerVerified: false,
    confidenceScore: "HIGH",
    category: { id: "cat-place", name: "Tourist Spot", banglaName: "ঘোরার স্থান ও পর্যটন", slug: "place" },
    liveStatus: { isOpen: true, status: "OPEN_24_7", banglaTodayHoursDisplay: "বিশ্বের দীর্ঘতম সমুদ্র সৈকত (সার্বক্ষণিক উন্মুক্ত)", banglaReason: "উন্মুক্ত পর্যটন স্পট" },
  },
  {
    id: "biz-lalbagh-fort",
    name: "Lalbagh Fort (লালবাগ কেল্লা)",
    banglaName: "ঐতিহাসিক লালবাগ কেল্লা",
    slug: "lalbagh-fort-dhaka",
    categoryId: "cat-place",
    divisionId: "div-dhaka",
    districtId: "dist-dhaka",
    areaId: "area-lalbagh",
    address: "Lalbagh Road, Old Dhaka-1211",
    banglaAddress: "লালবাগ রোড, পুরান ঢাকা-১২১১",
    latitude: 23.7196,
    longitude: 90.3882,
    phone: "+880 2-9662054",
    verified: true,
    ownerVerified: false,
    confidenceScore: "HIGH",
    category: { id: "cat-place", name: "Tourist Spot", banglaName: "ঘোরার স্থান ও পর্যটন", slug: "place" },
    liveStatus: { isOpen: true, status: "OPEN", banglaTodayHoursDisplay: "সকাল ৯:০০ - বিকাল ৫:০০ (রবিবার বন্ধ)", banglaReason: "দর্শনার্থীদের জন্য উন্মুক্ত" },
  },
];

export default function HomePage() {
  const { lang, t } = useLanguage();
  const { userLocation, locationName } = useUserLocation();
  const router = useRouter();

  const [selectedDivision, setSelectedDivision] = useState("");
  const [selectedDistrict, setSelectedDistrict] = useState("");
  const [allDistricts, setAllDistricts] = useState<{ id: string; name: string; banglaName: string; divisionId: string }[]>([]);
  const [nearbyTab, setNearbyTab] = useState<string>("all");
  const [visibleCount, setVisibleCount] = useState<number>(12);
  const [homeSearchQuery, setHomeSearchQuery] = useState("");
  const [businesses, setBusinesses] = useState<CivicBusinessItem[]>(POPULAR_FALLBACK_LISTINGS);
  const [loading, setLoading] = useState(false);
  const [isNightMode, setIsNightMode] = useState(false);
  const [stats, setStats] = useState({
    total: 2707,
    openNow: 1650,
    verifications: 0,
  });
  const [dhakaDateInfo, setDhakaDateInfo] = useState<ReturnType<typeof getDhakaDayInfo> | null>(null);
  const [nextGovtHoliday, setNextGovtHoliday] = useState<ReturnType<typeof getNextBangladeshHoliday> | null>(null);

  useEffect(() => {
    queueMicrotask(() => {
      setDhakaDateInfo(getDhakaDayInfo());
      setNextGovtHoliday(getNextBangladeshHoliday());
    });
  }, []);

  const DIVISIONS = [
    { id: "", nameBn: "৩টি বিভাগ (২৮ জেলা লাইভ)", nameEn: "All 28 Live Districts", isLive: true },
    { id: "div-dhaka", nameBn: "ঢাকা (১৩ জেলা লাইভ)", nameEn: "Dhaka (13 Dist)", isLive: true },
    { id: "div-chattogram", nameBn: "চট্টগ্রাম (১১ জেলা লাইভ)", nameEn: "Chattogram (11 Dist)", isLive: true },
    { id: "div-sylhet", nameBn: "সিলেট (৪ জেলা লাইভ)", nameEn: "Sylhet (4 Dist)", isLive: true },
    { id: "div-rajshahi", nameBn: "রাজশাহী (শীঘ্রই আসছে)", nameEn: "Rajshahi (Soon)", isLive: false },
    { id: "div-khulna", nameBn: "খুলনা (শীঘ্রই আসছে)", nameEn: "Khulna (Soon)", isLive: false },
    { id: "div-barishal", nameBn: "বরিশাল (শীঘ্রই আসছে)", nameEn: "Barishal (Soon)", isLive: false },
    { id: "div-rangpur", nameBn: "রংপুর (শীঘ্রই আসছে)", nameEn: "Rangpur (Soon)", isLive: false },
    { id: "div-mymensingh", nameBn: "ময়মনসিংহ (শীঘ্রই আসছে)", nameEn: "Mymensingh (Soon)", isLive: false },
  ];

  const displayTotal = stats.total > 0 ? stats.total : POPULAR_FALLBACK_LISTINGS.length;

  const NEARBY_TABS = [
    { id: "all", nameBn: `সব প্রতিষ্ঠান (${toBnDigit(displayTotal)}+)`, nameEn: `All Places (${displayTotal}+)`, icon: <Store className="h-3.5 w-3.5" /> },
    { id: "hospital", nameBn: "হাসপাতাল", nameEn: "Hospitals", icon: <Hospital className="h-3.5 w-3.5" /> },
    { id: "pharmacy", nameBn: "ফার্মেসি ও ঔষধ", nameEn: "Pharmacies", icon: <Pill className="h-3.5 w-3.5" /> },
    { id: "shopping", nameBn: "শপিং মল ও মার্কেট", nameEn: "Malls & Shopping", icon: <ShoppingBag className="h-3.5 w-3.5" /> },
    { id: "emergency", nameBn: "জরুরি সেবা (থানা ও ফায়ার)", nameEn: "Emergency (Police & Fire)", icon: <ShieldAlert className="h-3.5 w-3.5" /> },
    { id: "govt", nameBn: "সরকারি দপ্তর ও জনসেবা", nameEn: "Govt & Services", icon: <Building2 className="h-3.5 w-3.5" /> },
    { id: "service", nameBn: "সার্ভিস সেন্টার ও কেয়ার", nameEn: "Service Centers", icon: <Wrench className="h-3.5 w-3.5" /> },
    { id: "heritage", nameBn: "ঘোরার স্থান ও পর্যটন", nameEn: "Tourist & Spots", icon: <Landmark className="h-3.5 w-3.5" /> },
  ];

  // Load districts metadata for instant quick chips
  useEffect(() => {
    async function loadLocations() {
      try {
        const res = await fetch("/api/locations");
        if (res.ok) {
          const d = await res.json();
          setAllDistricts(d.districts || []);
        }
      } catch (err) {
        console.error("Failed to load locations", err);
      }
    }
    loadLocations();
  }, []);

  useEffect(() => {
    async function loadBusinesses() {
      try {
        const queryParams = new URLSearchParams();
        if (selectedDivision) queryParams.set("division", selectedDivision);
        if (selectedDistrict) queryParams.set("district", selectedDistrict);
        if (userLocation) {
          queryParams.set("lat", userLocation.latitude.toString());
          queryParams.set("lng", userLocation.longitude.toString());
          queryParams.set("sort", "distance");
        }
        queryParams.set("limit", "2000");

        const res = await fetch(`/api/businesses?${queryParams.toString()}`);
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data.businesses) && data.businesses.length > 0) {
            setBusinesses(data.businesses);
            const openCount = data.businesses.filter(
              (b: CivicBusinessItem) => b.liveStatus?.isOpen
            ).length;
            setStats({
              total: data.total || 2707,
              openNow: openCount,
              verifications: data.totalVerifications || data.verifications || 0,
            });
          }
        }
      } catch (err) {
        console.error("Failed to fetch businesses", err);
      } finally {
        setLoading(false);
      }
    }

    loadBusinesses();
  }, [selectedDivision, selectedDistrict, userLocation]);

  const effectiveList = useMemo(() => {
    const list = (Array.isArray(businesses) && businesses.length > 0)
      ? businesses
      : POPULAR_FALLBACK_LISTINGS;
    return list.map((b) => ({
      ...b,
      liveStatus: b.liveStatus?.status ? b.liveStatus : resolveFallbackLiveStatus(b.id),
    }));
  }, [businesses]);

  // Multi-Category & Night Mode Filter with Guaranteed 12+ Fallback
  const getFilteredNearby = () => {
    // 1. NIGHT MODE: Show 24/7 Pharmacies, Hospitals, Police/Fire & Night Food Spots
    if (isNightMode) {
      const nightList = effectiveList.filter(
        (b) =>
          b.liveStatus?.status === "OPEN_24_7" ||
          b.categoryId === "cat-hospital" ||
          b.categoryId === "cat-pharmacy" ||
          b.categoryId === "cat-police" ||
          b.categoryId === "cat-fire" ||
          b.id.includes("night") ||
          b.slug.includes("night") ||
          b.slug.includes("chankharpul") ||
          b.slug.includes("nazirabazar")
      );
      if (nightList.length > 0) return nightList;
      return POPULAR_FALLBACK_LISTINGS.filter(
        (b) => b.liveStatus?.status === "OPEN_24_7" || b.id.includes("night")
      );
    }

    // 2. ALL PLACES: Guaranteed at least 12 items
    if (nearbyTab === "all") {
      return effectiveList.length >= 12 ? effectiveList : POPULAR_FALLBACK_LISTINGS;
    }

    // 3. HOSPITALS
    if (nearbyTab === "hospital") {
      const filtered = effectiveList.filter(
        (b) => b.categoryId === "cat-hospital" || b.category?.slug === "hospital"
      );
      return filtered.length > 0 ? filtered : POPULAR_FALLBACK_LISTINGS.filter((b) => b.categoryId === "cat-hospital");
    }

    // 4. PHARMACIES
    if (nearbyTab === "pharmacy") {
      const filtered = effectiveList.filter(
        (b) => b.categoryId === "cat-pharmacy" || b.category?.slug === "pharmacy"
      );
      return filtered.length > 0 ? filtered : POPULAR_FALLBACK_LISTINGS.filter((b) => b.categoryId === "cat-pharmacy");
    }

    // 5. SHOPPING MALLS & MARKETS
    if (nearbyTab === "shopping") {
      const filtered = effectiveList.filter(
        (b) => b.categoryId === "cat-mall" || b.categoryId === "cat-market"
      );
      return filtered.length > 0 ? filtered : POPULAR_FALLBACK_LISTINGS.filter((b) => b.categoryId === "cat-mall" || b.categoryId === "cat-market");
    }

    // 6. EMERGENCY (POLICE & FIRE & AMBULANCE)
    if (nearbyTab === "emergency") {
      const filtered = effectiveList.filter(
        (b) =>
          b.categoryId === "cat-police" ||
          b.categoryId === "cat-fire" ||
          b.categoryId === "cat-hospital"
      );
      return filtered.length > 0 ? filtered : POPULAR_FALLBACK_LISTINGS.filter((b) => b.categoryId === "cat-police" || b.categoryId === "cat-fire" || b.categoryId === "cat-hospital");
    }

    // 7. GOVT SERVICES
    if (nearbyTab === "govt") {
      const filtered = effectiveList.filter((b) => b.categoryId === "cat-govt");
      return filtered.length > 0 ? filtered : POPULAR_FALLBACK_LISTINGS.slice(0, 6);
    }

    // 8. SERVICE CENTERS
    if (nearbyTab === "service") {
      const filtered = effectiveList.filter(
        (b) =>
          b.categoryId === "cat-service" ||
          b.categoryId === "cat-electronics"
      );
      return filtered.length > 0 ? filtered : POPULAR_FALLBACK_LISTINGS.slice(0, 6);
    }

    // 9. TOURIST & HERITAGE
    if (nearbyTab === "heritage") {
      const filtered = effectiveList.filter(
        (b) => b.categoryId === "cat-heritage" || b.categoryId === "cat-place"
      );
      return filtered.length > 0 ? filtered : POPULAR_FALLBACK_LISTINGS.filter((b) => b.categoryId === "cat-place");
    }

    return effectiveList;
  };

  const filteredNearby = getFilteredNearby();
  const openNowCount = businesses.filter((b) => b.liveStatus?.isOpen).length;

  return (
    <div className={`flex flex-col transition-colors duration-500 ${
      isNightMode ? "bg-zinc-950 text-zinc-100" : ""
    }`}>
      {/* 1. TOP UTILITY BAR & LIVE ALERT TICKER (Weather, Prayer Times, Rolling Dhaka Alerts, Night Mode Toggle) */}
      <DhakaLiveAlertTicker
        isNightMode={isNightMode}
        onToggleNightMode={(active) => setIsNightMode(active)}
      />

      {/* 2. STICKY APP-LIKE SEARCH & RAPID 999 EMERGENCY CTA */}
      <div className="sticky top-0 z-30 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md border-b border-zinc-200/80 dark:border-zinc-800 py-2.5 px-4 shadow-xs">
        <div className="mx-auto max-w-7xl flex items-center justify-between gap-2.5">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (homeSearchQuery.trim()) {
                router.push(`/search?q=${encodeURIComponent(homeSearchQuery.trim())}`);
              }
            }}
            className="relative flex-1"
          >
            <Search className="absolute left-3.5 top-3 h-4 w-4 text-zinc-400" />
            <input
              type="text"
              value={homeSearchQuery}
              onChange={(e) => setHomeSearchQuery(e.target.value)}
              placeholder={lang === "bn" ? "দোকান, হাসপাতাল, বাসের রুট বা বাজারদর খুঁজুন..." : "Search shop, hospital, bus or bajaar..."}
              className="w-full min-h-[44px] pl-10 pr-4 rounded-2xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-850 text-xs sm:text-sm font-semibold text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:outline-hidden focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
            />
          </form>

          {/* Prominent Red 🚨 জরুরি ৯৯৯ Button & Emergency Mode Link */}
          <div className="flex items-center gap-1.5 shrink-0">
            <Link
              href="/emergency"
              className="hidden sm:inline-flex min-h-[44px] items-center justify-center gap-1 px-3 py-2 rounded-2xl bg-zinc-100 hover:bg-rose-50 text-rose-700 dark:bg-zinc-800 dark:text-rose-300 dark:hover:bg-rose-950/40 font-bold text-xs border border-zinc-200 dark:border-zinc-700 transition-colors"
              title="জরুরি মোড (অফলাইন অ্যাম্বুলেন্স ও হাসপাতাল)"
            >
              <span>জরুরি মোড</span>
            </Link>
            <a
              href="tel:999"
              className="min-h-[44px] flex items-center justify-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-2xl bg-gradient-to-r from-rose-600 via-red-600 to-rose-700 hover:from-rose-700 hover:to-red-700 text-white font-black text-xs shadow-md shadow-rose-600/30 shrink-0 cursor-pointer active:scale-95 transition-all animate-pulse"
              title="জাতীয় জরুরি সেবা ৯৯৯ (অ্যাম্বুলেন্স, পুলিশ ও ফায়ার সার্ভিস)"
            >
              <ShieldAlert className="h-4 w-4 shrink-0" />
              <span className="tracking-tight">{lang === "bn" ? "জরুরি ৯৯৯" : "Emergency 999"}</span>
            </a>
          </div>
        </div>
      </div>

      {/* 3. CLEAN HERO SECTION & SMART SEARCH */}
      <AnimatedHero stats={{ ...stats, total: displayTotal, openNow: openNowCount }} />

      {/* 4. 8 LARGE QUICK-ACTION APP TILES */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-4">
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5 sm:gap-3">
          {[
            {
              id: "open_now",
              labelBn: "এখন খোলা",
              subBn: "খোলা প্রতিষ্ঠান",
              href: "/search?openNow=true",
              icon: Clock,
              bg: "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200",
              iconColor: "text-emerald-700 dark:text-emerald-400",
            },
            {
              id: "near_me",
              labelBn: "আমার কাছে",
              subBn: "জিপিএস লোকেশন",
              href: "/search?sort=distance",
              icon: Navigation,
              bg: "bg-sky-50 dark:bg-sky-950/40 border-sky-200 dark:border-sky-800 text-sky-900 dark:text-sky-200",
              iconColor: "text-sky-600 dark:text-sky-400",
            },
            {
              id: "hospital",
              labelBn: "জরুরি হাসপাতাল",
              subBn: "২৪/৭ ইমার্জেন্সি",
              href: "/hospitals",
              icon: Hospital,
              bg: "bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800 text-rose-900 dark:text-rose-200",
              iconColor: "text-rose-600 dark:text-rose-400",
            },
            {
              id: "pharmacy",
              labelBn: "২৪/৭ ফার্মেসি",
              subBn: "মডেল ঔষধালয়",
              href: "/search?category=pharmacy&openNow=true",
              icon: Pill,
              bg: "bg-purple-50 dark:bg-purple-950/40 border-purple-200 dark:border-purple-800 text-purple-900 dark:text-purple-200",
              iconColor: "text-purple-600 dark:text-purple-400",
            },
            {
              id: "bus",
              labelBn: "বাস রুট ও ভাড়া",
              subBn: "লোকাল ও জেলা বাস",
              href: "#bus-section",
              icon: Bus,
              bg: "bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200",
              iconColor: "text-amber-600 dark:text-amber-400",
            },
            {
              id: "metro",
              labelBn: "মেট্রোরেল MRT-6",
              subBn: "১৬ স্টেশন ও শিডিউল",
              href: "/metro",
              icon: Train,
              bg: "bg-teal-50 dark:bg-teal-950/40 border-teal-200 dark:border-teal-800 text-teal-900 dark:text-teal-200",
              iconColor: "text-teal-700 dark:text-teal-400",
            },
            {
              id: "market_holiday",
              labelBn: "মার্কেট ছুটি",
              subBn: "আজ কি বন্ধ?",
              href: "/market-holidays",
              icon: ShoppingBag,
              bg: "bg-orange-50 dark:bg-orange-950/40 border-orange-200 dark:border-orange-800 text-orange-900 dark:text-orange-200",
              iconColor: "text-orange-600 dark:text-orange-400",
            },
            {
              id: "bajaar",
              labelBn: "আজকের বাজারদর",
              subBn: "টিসিবি কাঁচাবাজার",
              href: "/bajaar",
              icon: Store,
              bg: "bg-lime-50 dark:bg-lime-950/40 border-lime-200 dark:border-lime-800 text-lime-900 dark:text-lime-200",
              iconColor: "text-lime-700 dark:text-lime-400",
            },
          ].map((tile) => {
            const IconComp = tile.icon;
            return (
              <Link
                key={tile.id}
                href={tile.href}
                className={`group flex flex-col justify-between p-3 rounded-2xl border ${tile.bg} shadow-2xs hover:shadow-md transition-all active:scale-95 cursor-pointer min-h-[80px] sm:min-h-[88px]`}
              >
                <div className="flex items-center justify-between">
                  <div className={`p-1.5 rounded-xl bg-white/80 dark:bg-zinc-800/80 ${tile.iconColor} shadow-2xs group-hover:scale-110 transition-transform`}>
                    <IconComp className="h-4 w-4" />
                  </div>
                  <ChevronRight className="h-3.5 w-3.5 text-zinc-400 group-hover:translate-x-0.5 transition-transform" />
                </div>
                <div className="mt-2">
                  <p className="text-xs sm:text-sm font-black tracking-tight leading-tight">
                    {tile.labelBn}
                  </p>
                  <p className="text-[10px] text-zinc-500 dark:text-zinc-400 font-medium truncate mt-0.5">
                    {tile.subBn}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Main Page Content Sections with Proper Spacing */}
      <div className="flex flex-col gap-8 sm:gap-10 mt-6 sm:mt-8">
        {/* COMPACT HORIZONTAL 1: 🟢 এই মুহূর্তে খোলা আছে (Open Now) */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
          <div className="flex items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <h2 className="text-base sm:text-lg font-black text-zinc-900 dark:text-white">
                🟢 এই মুহূর্তে খোলা আছে (Open Now)
              </h2>
            </div>
            <Link
              href="/search?openNow=true"
              className="text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline flex items-center gap-1"
            >
              <span>সব দেখুন</span>
              <ChevronRight className="h-3 w-3" />
            </Link>
          </div>

          {loading ? (
            <div className="flex gap-4 overflow-x-auto pb-3 scrollbar-none snap-x">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-[285px] sm:w-[320px] shrink-0 snap-start">
                  <BusinessCardSkeleton />
                </div>
              ))}
            </div>
          ) : (
            <div className="flex gap-4 overflow-x-auto pb-3 scrollbar-none snap-x">
              {effectiveList
                .filter((b) => b.liveStatus?.isOpen)
                .slice(0, 10)
                .map((business) => (
                  <div key={business.id} className="w-[285px] sm:w-[320px] shrink-0 snap-start">
                    <BusinessCard business={business} />
                  </div>
                ))}
            </div>
          )}
        </section>

        {/* COMPACT HORIZONTAL 2: 🥬 আজকের বাজারদর (Today's Bajaar Prices) */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
          <div className="flex items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-lg bg-lime-100 dark:bg-lime-950 text-lime-700 dark:text-lime-300">
                🛒
              </span>
              <div>
                <h2 className="text-base sm:text-lg font-black text-zinc-900 dark:text-white">
                  🥬 আজকের নিত্যপণ্যের বাজারদর
                </h2>
                <p className="text-[10px] text-zinc-500">টিসিবি ও কাঁচাবাজার ন্যায্যমূল্য মনিটরিং</p>
              </div>
            </div>
            <Link
              href="/bajaar"
              className="text-xs font-bold text-lime-700 dark:text-lime-400 hover:underline flex items-center gap-1"
            >
              <span>পূর্ণাঙ্গ দরদাম</span>
              <ChevronRight className="h-3 w-3" />
            </Link>
          </div>

          <div className="flex gap-3 overflow-x-auto pb-3 scrollbar-none snap-x">
            {FAIR_KITCHEN_MARKET_DATA.slice(0, 8).map((item) => (
              <div
                key={item.id}
                className="w-[180px] sm:w-[200px] shrink-0 snap-start p-3.5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-2xs hover:shadow-xs transition-all space-y-2 flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase">
                    {item.unitBn}
                  </span>
                  <h4 className="text-xs font-black text-zinc-900 dark:text-zinc-100 line-clamp-1 mt-0.5">
                    {item.nameBn}
                  </h4>
                </div>

                <div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-sm sm:text-base font-black text-emerald-700 dark:text-emerald-400 font-mono">
                      {item.fairPriceBn}
                    </span>
                  </div>
                  <div className="mt-1 flex items-center justify-between text-[10px] text-zinc-500">
                    <span>বাজার: {item.generalMarketPriceBn}</span>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">
                      {item.tcbSavingBn}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* COMPACT HORIZONTAL 3: 🌙 রাত জাগা ঢাকা (24/7 Emergencies & Night Life) */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
          <div className="flex items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-lg bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">
                🌙
              </span>
              <div>
                <h2 className="text-base sm:text-lg font-black text-zinc-900 dark:text-white">
                  রাত জাগা ঢাকা (২৪ ঘণ্টা জরুরি ও ফুড হাব)
                </h2>
                <p className="text-[10px] text-zinc-500">গভীর রাতে সচল জরুরি হাসপাতাল, ফার্মেসি ও ফুড স্পট</p>
              </div>
            </div>
            <button
              onClick={() => setIsNightMode(!isNightMode)}
              className="text-xs font-bold text-indigo-700 dark:text-indigo-400 hover:underline flex items-center gap-1 cursor-pointer"
            >
              <span>{isNightMode ? "স্বাভাবিক মোড" : "নাইট ফিল্টার"}</span>
            </button>
          </div>

          <div className="flex gap-4 overflow-x-auto pb-3 scrollbar-none snap-x">
            {effectiveList
              .filter((b) =>
                b.liveStatus?.status === "OPEN_24_7" ||
                b.categoryId === "cat-hospital" ||
                b.categoryId === "cat-pharmacy" ||
                b.id.includes("night")
              )
              .slice(0, 8)
              .map((business) => (
                <div key={business.id} className="w-[285px] sm:w-[320px] shrink-0 snap-start">
                  <BusinessCard business={business} />
                </div>
              ))}
          </div>
        </section>

        {/* 🛍️ আজ কোন মার্কেট খোলা ও বন্ধ? */}
        <TodayMarketScheduleSection />

        {/* 🚌 যাতায়াত ও ট্রানজিট হাব (Metro, Bus Routes with Searchable Autocomplete) */}
        <div id="bus-section">
          <TransitFourTabsHub />
        </div>

        {/* LAZY COLLAPSIBLE 1: 🏥 জরুরি স্বাস্থ্যসেবা, লক্ষণ গাইড ও মেডিকেল টেস্ট খরচ ক্যালকুলেটর */}
        <details className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full group rounded-3xl border border-rose-200/80 dark:border-rose-900/50 bg-white dark:bg-zinc-900 shadow-xs overflow-hidden">
          <summary className="p-5 sm:p-6 cursor-pointer list-none flex items-center justify-between text-zinc-900 dark:text-zinc-100">
            <div className="flex items-center gap-2.5">
              <span className="p-2 rounded-xl bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300">🏥</span>
              <div>
                <h3 className="text-base sm:text-lg font-black">
                  {lang === "bn" ? "কোন লক্ষণে কোন বিশেষায়িত হাসপাতালে যাবেন? (১৪টি লক্ষণ ও টেস্ট ক্যালকুলেটর)" : "Symptom to Hospital Guide & Medical Test Calculator"}
                </h3>
                <p className="text-xs text-zinc-500">
                  {lang === "bn" ? "১৪টি জরুরি লক্ষণ, গোল্ডেন আওয়ার পরামর্শ ও সরকারি-বেসরকারি টেস্টের খরচ তুলনা (ট্যাপ করে খুলুন)" : "Tap to open symptom matcher & hospital diagnostic price calculator"}
                </p>
              </div>
            </div>
            <ChevronDown className="h-5 w-5 text-zinc-400 group-open:rotate-180 transition-transform duration-200 shrink-0 ml-2" />
          </summary>
          <div className="border-t border-zinc-100 dark:border-zinc-800 p-4 sm:p-6">
            <HealthcarePricingSection />
          </div>
        </details>

        {/* LAZY COLLAPSIBLE 2: 🚨 জাতীয় জরুরি হেল্পলাইন ও টোল-ফ্রি ডিরেক্টরি */}
        <details className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full group rounded-3xl border border-rose-200/80 dark:border-rose-900/50 bg-white dark:bg-zinc-900 shadow-xs overflow-hidden">
          <summary className="p-5 sm:p-6 cursor-pointer list-none flex items-center justify-between text-zinc-900 dark:text-zinc-100">
            <div className="flex items-center gap-2.5">
              <span className="p-2 rounded-xl bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300">🚨</span>
              <div>
                <h3 className="text-base sm:text-lg font-black">
                  {lang === "bn" ? "জাতীয় জরুরি হেল্পলাইন ও টোল-ফ্রি ডিরেক্টরি (৯৯৯, ৩৩৩, ১০৯...)" : "National Emergency & Toll-Free Rapid Directory"}
                </h3>
                <p className="text-xs text-zinc-500">
                  {lang === "bn" ? "অ্যাম্বুলেন্স, পুলিশ, ফায়ার সার্ভিস ও সরাসরি কল ডায়াল (ট্যাপ করে খুলুন)" : "Direct dial emergency lines"}
                </p>
              </div>
            </div>
            <ChevronDown className="h-5 w-5 text-zinc-400 group-open:rotate-180 transition-transform duration-200 shrink-0 ml-2" />
          </summary>
          <div className="border-t border-zinc-100 dark:border-zinc-800 p-4 sm:p-6">
            <NationalEmergencyHelplinesSection />
          </div>
        </details>

      {/* 6. SECTION 5 — 🏢 শহরের প্রধান নাগরিক প্রতিষ্ঠান ডিরেক্টরি (Fix Empty State Bug & Action Buttons) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Night Mode Active Banner Notification */}
        {isNightMode && (
          <div className="mb-5 flex items-center justify-between gap-3 rounded-2xl bg-indigo-950/80 border border-indigo-500/50 p-3.5 text-xs text-indigo-200 shadow-[0_0_20px_rgba(99,102,241,0.25)]">
            <div className="flex items-center gap-2">
              <Moon className="h-4 w-4 text-amber-300 animate-pulse shrink-0" />
              <span className="font-bold">
                🌙 রাত জাগা ঢাকা সক্রিয়: শুধুমাত্র ২৪ ঘণ্টা জরুরি হাসপাতাল, মডেল ফার্মেসি, ৯৯৯ থানা ও গভীর রাতের ফুড স্পট প্রদর্শিত হচ্ছে।
              </span>
            </div>
            <button
              onClick={() => setIsNightMode(false)}
              className="shrink-0 px-3 py-1 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-[11px] transition-all cursor-pointer"
            >
              স্বাভাবিক মোডে ফিরুন
            </button>
          </div>
        )}

        {/* Dynamic Dhaka Date & Upcoming Government Holiday Live Strip */}
        {dhakaDateInfo && (
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2.5 rounded-2xl bg-emerald-50/90 border border-emerald-200/90 dark:bg-emerald-950/40 dark:border-emerald-800/60 px-4 py-2 text-xs text-emerald-950 dark:text-emerald-200 shadow-2xs">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-black text-sm">📅</span>
              <span className="font-bold">{dhakaDateInfo.formattedDateBn}</span>
              <span className="text-zinc-300 dark:text-zinc-600">•</span>
              <span className="text-[11px] font-semibold text-emerald-800 dark:text-emerald-300">
                লাইভ ট্রানজিট ও স্থানীয় প্রতিষ্ঠান ডিরেক্টরি
              </span>
            </div>
            {nextGovtHoliday && (
              <Link
                href="/market-holidays"
                className="inline-flex items-center gap-1.5 font-bold text-[11px] text-purple-800 dark:text-purple-200 bg-white dark:bg-zinc-800 px-3 py-1 rounded-full border border-purple-200 dark:border-purple-800 shadow-2xs hover:border-purple-400 transition-colors"
              >
                <span>🎉 পরবর্তী ছুটি:</span>
                <span className="font-black">{nextGovtHoliday.nameBn.split("(")[0].trim()}</span>
                <span className="bg-purple-100 text-purple-900 dark:bg-purple-900 dark:text-purple-100 px-1.5 py-0.2 rounded-md font-mono text-[10px]">
                  {nextGovtHoliday.statusTextBn}
                </span>
              </Link>
            )}
          </div>
        )}

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200/90 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs font-black mb-2 shadow-2xs">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>{lang === "bn" ? "লাইভ নাগরিক ডিরেক্টরি ও জিপিএস হাব" : "Live GPS Civic Directory"}</span>
              <span className="bg-emerald-200/60 dark:bg-emerald-900/80 text-[10px] px-1.5 py-0.2 rounded-full font-mono font-bold">
                {toBnDigit(displayTotal)}+ টি প্রতিষ্ঠান
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="relative flex h-3.5 w-3.5 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-600 dark:bg-emerald-400"></span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-zinc-100 font-sans tracking-tight">
                {lang === "bn"
                  ? (userLocation ? `আপনার কাছাকাছি নাগরিক প্রতিষ্ঠানসমূহ (${locationName || "শহর"})` : "শহরের প্রধান নাগরিক প্রতিষ্ঠান ও খোলার সময়সূচি")
                  : (userLocation ? `Civic Places Near You (${locationName || "City"})` : "Key Civic Places & Operating Hours")}
              </h2>
            </div>
            <p className="text-xs text-zinc-500 mt-1 font-medium">
              {lang === "bn"
                ? "জরুরি হাসপাতাল, বিদ্যুৎ, ২৪/৭ ফার্মেসি, শপিং মল এখন খোলা আছে রাত বা দিনে কখন বন্ধ হবে জানুন"
                : "Emergency hospitals, power utilities, 24/7 pharmacies, shopping malls & civic offices"}
            </p>
            <h3 className="sr-only">
              দোকানপাট, বাজার ও শপিং মল এখন খোলা আছে রাত বা দিনে কখন বন্ধ হবে এবং লাইভ নাগরিক জনমত ভোট
            </h3>
          </div>

          {/* Modern Division Filter Bar */}
          <div className="flex items-center gap-1.5 p-1.5 rounded-2xl bg-zinc-100/80 dark:bg-zinc-850/80 backdrop-blur-md border border-zinc-200/80 dark:border-zinc-800 overflow-x-auto scrollbar-none self-start sm:self-auto max-w-full shadow-2xs">
            {DIVISIONS.map((div) => {
              const isSelected = selectedDivision === div.id;
              return (
                <button
                  key={div.id}
                  onClick={() => {
                    setSelectedDivision(div.id);
                    setSelectedDistrict("");
                    setVisibleCount(12);
                  }}
                  className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition-all shrink-0 cursor-pointer flex items-center gap-1.5 active:scale-95 ${
                    isSelected
                      ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md shadow-emerald-600/20 scale-102"
                      : div.isLive
                      ? "bg-white/90 dark:bg-zinc-800/80 border border-zinc-200/80 dark:border-zinc-750 text-zinc-700 dark:text-zinc-300 hover:border-emerald-300 hover:bg-white dark:hover:bg-zinc-800"
                      : "bg-zinc-100/50 dark:bg-zinc-900/50 border border-dashed border-zinc-300 dark:border-zinc-800 text-zinc-400 dark:text-zinc-500 hover:border-zinc-400"
                  }`}
                >
                  <span>{lang === "bn" ? div.nameBn : div.nameEn}</span>
                  {div.isLive && div.id !== "" && (
                    <span
                      className={`text-[9px] px-1.5 py-0.2 rounded-full font-black ${
                        isSelected
                          ? "bg-white/25 text-white"
                          : "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                      }`}
                    >
                      লাইভ
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Coming Soon Notice Banner for remaining 5 divisions */}
        {selectedDivision && !["div-dhaka", "div-chattogram", "div-sylhet"].includes(selectedDivision) && (
          <div className="mb-4 p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
            <div className="flex items-center gap-2.5">
              <span className="text-xl shrink-0">📍</span>
              <div>
                <p className="font-bold">
                  {DIVISIONS.find((d) => d.id === selectedDivision)?.nameBn} বিভাগের ডেটা ফিল্ড ভেরিফিকেশন চলছে!
                </p>
                <p className="text-[11px] text-amber-700 dark:text-amber-300 mt-0.5">
                  বর্তমানে ঢাকা (১৩ জেলা), চট্টগ্রাম (১১ জেলা) ও সিলেট (৪ জেলা) — মোট ৩ বিভাগের ২৮ জেলার সকল সরকারি হাসপাতাল, জরুরি সেবা ও পর্যটন স্থান সম্পূর্ণ লাইভ রয়েছে। বাকি ৫টি বিভাগের ডেটা দ্রুত উন্মুক্ত করা হচ্ছে।
                </p>
              </div>
            </div>
            <button
              onClick={() => {
                setSelectedDivision("");
                setSelectedDistrict("");
                setVisibleCount(12);
              }}
              className="shrink-0 px-3.5 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs cursor-pointer transition-colors shadow-xs active:scale-95"
            >
              লাইভ ৩ বিভাগ ও ২৮ জেলা দেখুন
            </button>
          </div>
        )}

        {/* Dynamic District Sub-Filters (When Division is selected) */}
        {selectedDivision && (
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2.5 mb-3 scrollbar-none text-xs">
            <span className="font-bold text-zinc-500 dark:text-zinc-400 shrink-0 text-[11px] mr-1">
              {lang === "bn" ? "জেলা নির্বাচন:" : "Select District:"}
            </span>
            <button
              onClick={() => {
                setSelectedDistrict("");
                setVisibleCount(12);
              }}
              className={`rounded-full px-3 py-1 text-[11px] font-bold transition-all shrink-0 cursor-pointer active:scale-95 ${
                selectedDistrict === ""
                  ? "bg-emerald-600 text-white shadow-2xs"
                  : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300"
              }`}
            >
              {lang === "bn" ? "সকল জেলা" : "All Districts"}
            </button>
            {allDistricts
              .filter((d) => d.divisionId === selectedDivision)
              .map((dist) => (
                <button
                  key={dist.id}
                  onClick={() => {
                    setSelectedDistrict(dist.id);
                    setVisibleCount(12);
                  }}
                  className={`rounded-full px-3 py-1 text-[11px] font-bold transition-all shrink-0 cursor-pointer active:scale-95 ${
                    selectedDistrict === dist.id
                      ? "bg-emerald-600 text-white shadow-xs"
                      : "bg-emerald-50/70 text-emerald-800 border border-emerald-200/80 hover:bg-emerald-100 dark:bg-emerald-950/40 dark:border-emerald-800 dark:text-emerald-300"
                  }`}
                >
                  {lang === "bn" ? dist.banglaName : dist.name}
                </button>
              ))}
          </div>
        )}

        {/* Modern Segmented Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3.5 scrollbar-none mb-6">
          {NEARBY_TABS.map((tab) => {
            const isActive = nearbyTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setNearbyTab(tab.id);
                  setVisibleCount(12);
                }}
                className={`flex items-center gap-2 rounded-2xl px-4 py-2.5 text-xs font-black whitespace-nowrap transition-all duration-200 cursor-pointer active:scale-95 ${
                  isActive
                    ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md shadow-emerald-600/25 scale-102 border border-emerald-500/50"
                    : "bg-white/90 dark:bg-zinc-850/80 text-zinc-700 dark:text-zinc-300 border border-zinc-200/90 dark:border-zinc-750 hover:border-emerald-300 dark:hover:border-emerald-700 hover:shadow-xs hover:-translate-y-0.5"
                }`}
              >
                <span className="text-sm">{tab.icon}</span>
                <span>{lang === "bn" ? tab.nameBn : tab.nameEn}</span>
              </button>
            );
          })}
        </div>

        {/* Businesses Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <BusinessCardSkeleton key={i} />
            ))}
          </div>
        ) : filteredNearby.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredNearby.slice(0, visibleCount).map((biz) => (
                <BusinessCard key={biz.id} business={biz} />
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              {visibleCount < filteredNearby.length && (
                <button
                  onClick={() => setVisibleCount((prev) => Math.min(prev + 12, filteredNearby.length))}
                  className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-6 py-2.5 text-xs sm:text-sm font-bold text-white shadow-md hover:bg-emerald-700 active:scale-95 transition-all cursor-pointer"
                >
                  <span>{lang === "bn" ? `আরও ১২টি প্রতিষ্ঠান দেখুন (+১২)` : "Load More Places (+12)"}</span>
                </button>
              )}

              <Link
                href={`/search${
                  selectedDivision
                    ? `?division=${selectedDivision}${selectedDistrict ? `&district=${selectedDistrict}` : ""}`
                    : selectedDistrict
                    ? `?district=${selectedDistrict}`
                    : ""
                }`}
                className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300 bg-emerald-50 px-5 py-2.5 text-xs sm:text-sm font-bold text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300 transition-colors"
              >
                <span>{lang === "bn" ? `সবগুলো প্রতিষ্ঠান ও তালিকা দেখুন (${toBnDigit(displayTotal)}+ টি)` : `View All Places (${displayTotal}+)`}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </>
        ) : (
          <div className="rounded-2xl border border-dashed border-zinc-300 bg-white p-10 text-center dark:border-zinc-800 dark:bg-zinc-900">
            <Clock className="h-10 w-10 text-zinc-400 mx-auto mb-3" />
            <p className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">
              {lang === "bn" ? "এই ফিল্টারে কোনো প্রতিষ্ঠান পাওয়া যায়নি।" : "No places found matching this filter."}
            </p>
            <div className="mt-4 flex items-center justify-center gap-2">
              <button
                onClick={() => {
                  setNearbyTab("all");
                  setSelectedDivision("");
                  setSelectedDistrict("");
                  setVisibleCount(12);
                  setIsNightMode(false);
                }}
                className="rounded-full bg-emerald-600 px-5 py-2 text-xs font-bold text-white shadow-xs hover:bg-emerald-700 active:scale-95 transition-all cursor-pointer"
              >
                {lang === "bn" ? "সবগুলো প্রতিষ্ঠান দেখুন" : "View All Places"}
              </button>
            </div>
          </div>
        )}
      </section>

      {/* 7. SECTION 6 — 📊 দৈনিক বাজারদর, ইউটিলিটি ও নাগরিক টুলস (Compact Bottom Drawer) */}
      <DailyMarketAndCivicTools />

      {/* 8. PUBLIC REACTION & BEST OF THE CITY SECTION */}
      <PublicReactionSection />

      {/* 9. COMMUNITY CALLOUT BANNER */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-4">
        <div className="rounded-3xl bg-gradient-to-r from-emerald-800 to-teal-900 p-8 sm:p-10 text-white shadow-xl relative overflow-hidden">
          <div className="relative z-10 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-bold text-emerald-100 backdrop-blur-md mb-3">
              <Users className="h-3.5 w-3.5" />
              <span>{lang === "bn" ? "কমিউনিটি চালিত প্ল্যাটফর্ম" : "Community Driven"}</span>
            </span>
            <h3 className="text-2xl sm:text-3xl font-black tracking-tight leading-snug">
              {lang === "bn"
                ? "দোকান বা প্রতিষ্ঠান খোলা কিনা জানিয়ে সবাইকে সাহায্য করুন!"
                : "Confirm whether a place is open & help your community!"}
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-emerald-100/90 leading-relaxed">
              {lang === "bn"
                ? "শুক্রবার, ঈদের বন্ধ বা সরকারি ছুটির দিনে খোলার সঠিক তথ্য জানিয়ে সবার সময় বাঁচান।"
                : "Help people avoid unnecessary trips during Fridays, Eid holidays, and special events with one-click community confirmation."}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/search"
                className="rounded-xl bg-white px-5 py-2.5 text-xs font-bold text-emerald-950 shadow-md hover:bg-emerald-50 active:scale-95 transition-all"
              >
                {lang === "bn" ? "যাচাই শুরু করুন" : "Start Verifying"}
              </Link>
              <Link
                href="/add-business"
                className="rounded-xl border border-white/30 bg-white/10 px-5 py-2.5 text-xs font-bold text-white hover:bg-white/20 active:scale-95 transition-all"
              >
                {t.suggestBusiness}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 10. HIGH-RANKING SEO FAQ & CIVIC ASSISTANCE SECTION (GOOGLE RICH SNIPPETS) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-10">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              "mainEntity": [
                {
                  "@type": "Question",
                  "name": "ঢাকা বাসের রুট ও স্টপেজ তালিকা কীভাবে দেখব?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "KhujeDekho-র বাস ও টোল হাবে ঢাকার প্রতিটি লোকাল ও সিটিং বাসের পূর্ণাঙ্গ স্টপেজ, লাইভ বাস ট্র্যাকিং, বিআরটিএ সরকারি ভাড়া তালিকা এবং শিক্ষার্থীদের ৫০% হাফ পাসের নিয়মাবলী রয়েছে।"
                  }
                },
                {
                  "@type": "Question",
                  "name": "বাংলাদেশ ট্রেনের সময়সূচি ও টিকিট কীভাবে জানব?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "ট্রেন সার্ভিস পেইজে বাংলাদেশ রেলওয়ের ঢাকা-কক্সবাজার, চট্টগ্রাম, সিলেট, রাজশাহী রুটের সকল আন্তঃনগর ট্রেনের সময়সূচি, টিকিট প্রাপ্যতা ও লাইভ রানিং স্ট্যাটাস দেখুন।"
                  }
                },
                {
                  "@type": "Question",
                  "name": "আজকের লোডশেডিং শিডিউল ও বিদ্যুৎ অভিযোগ নম্বর কী?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "লাইভ বিদ্যুৎ পেইজে ডেসকো (১৬১২০), ডিপিডিসি (১৬১১৬), নেসকো ও পল্লী বিদ্যুৎ আরইবি (১৬৬১৬)-এর লাইভ লোডশেডিং শিডিউল ও সরাসরি অভিযোগ কেন্দ্র পাওয়া যায়।"
                  }
                },
                {
                  "@type": "Question",
                  "name": "টিসিবি ন্যায্যমূল্যের ট্রাক আজ কোথায় বসবে?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "টিসিবি ট্রাক সেল পেইজে ঢাকা ও বিভাগীয় শহরের আজকের ট্রাকের সঠিক লোকেশন এবং সয়াবিন তেল, চিনি, মসুর ডাল ও চালের সরকারি ন্যায্যমূল্য তালিকা আপডেট থাকে।"
                  }
                },
                {
                  "@type": "Question",
                  "name": "ঢাকা, চট্টগ্রাম ও সিলেটের জরুরি হাসপাতাল কোথায় পাব?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "জরুরি হাসপাতাল ডিরেক্টরিতে ঢাকা মেডিকেল, স্কয়ার, এভারকেয়ার সহ ৫০০+ সরকারি-বেসরকারি হাসপাতাল, আইসিইউ ও ২৪/৭ ফার্মেসির সরাসরি ফোন নম্বর রয়েছে।"
                  }
                },
                {
                  "@type": "Question",
                  "name": "ঢাকার কোন মার্কেট কোন দিন বন্ধ থাকে?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "মার্কেট ছুটির তালিকা পেইজে নিউ মার্কেট, গাউছিয়া, বসুন্ধরা সিটি ও যমুনা ফিউচার পার্কের সাপ্তাহিক পূর্ণ ও অর্ধদিবস ছুটির তালিকা দেওয়া রয়েছে।"
                  }
                }
              ]
            })
          }}
        />
        <details className="group rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs overflow-hidden">
          <summary className="p-5 sm:p-6 cursor-pointer list-none flex items-center justify-between text-zinc-900 dark:text-zinc-100">
            <div className="flex items-center gap-2.5">
              <span className="p-2 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
                <Sparkles className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-base sm:text-lg font-black">
                  {lang === "bn"
                    ? "সাধারণ প্রশ্নোত্তর — বাংলাদেশ লাইভ ট্রানজিট ও নাগরিক সেবা (সচরাচর জিজ্ঞাসা)"
                    : "Frequently Asked Questions — Bangladesh Civic & Transit"}
                </h3>
                <p className="text-xs text-zinc-500">
                  {lang === "bn"
                    ? "বাসের রুট, ট্রেনের টিকিট, লোডশেডিং শিডিউল ও মার্কেট ছুটি সংক্রান্ত ৬টি গুরুত্বপূর্ণ প্রশ্নের উত্তর (ট্যাপ করে খুলুন)"
                    : "Tap to open FAQs on buses, trains, load shedding, and market holidays"}
                </p>
              </div>
            </div>
            <ChevronDown className="h-5 w-5 text-zinc-400 group-open:rotate-180 transition-transform duration-200 shrink-0 ml-2" />
          </summary>
          <div className="border-t border-zinc-100 dark:border-zinc-800 p-5 sm:p-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
              <div className="rounded-2xl border border-zinc-150 bg-zinc-50/60 p-4 dark:border-zinc-800 dark:bg-zinc-850 space-y-1.5">
                <h3 className="font-black text-zinc-900 dark:text-zinc-100 text-sm">
                  🚌 ঢাকা বাসের রুট ও স্টপেজ তালিকা কীভাবে দেখব?
                </h3>
                <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-xs">
                  KhujeDekho-র <Link href="/buses" className="text-emerald-600 font-bold underline">বাস ও টোল হাবে</Link> ঢাকার প্রতিটি লোকাল ও সিটিং বাসের পূর্ণাঙ্গ স্টপেজ, লাইভ বাস ট্র্যাকিং, বিআরটিএ সরকারি ভাড়া তালিকা এবং শিক্ষার্থীদের ৫০% হাফ পাসের নিয়মাবলী রয়েছে।
                </p>
              </div>

              <div className="rounded-2xl border border-zinc-150 bg-zinc-50/60 p-4 dark:border-zinc-800 dark:bg-zinc-850 space-y-1.5">
                <h3 className="font-black text-zinc-900 dark:text-zinc-100 text-sm">
                  🚆 বাংলাদেশ ট্রেনের সময়সূচি ও টিকিট কীভাবে জানব?
                </h3>
                <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-xs">
                  <Link href="/trains" className="text-emerald-600 font-bold underline">ট্রেন সার্ভিস পেইজে</Link> বাংলাদেশ রেলওয়ের ঢাকা-কক্সবাজার, চট্টগ্রাম, সিলেট, রাজশাহী রুটের সকল আন্তঃনগর ট্রেনের সময়সূচি, টিকিট প্রাপ্যতা ও লাইভ রানিং স্ট্যাটাস দেখুন।
                </p>
              </div>

              <div className="rounded-2xl border border-zinc-150 bg-zinc-50/60 p-4 dark:border-zinc-800 dark:bg-zinc-850 space-y-1.5">
                <h3 className="font-black text-zinc-900 dark:text-zinc-100 text-sm">
                  ⚡ আজকের লোডশেডিং শিডিউল ও বিদ্যুৎ অভিযোগ নম্বর কী?
                </h3>
                <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-xs">
                  <Link href="/electricity" className="text-emerald-600 font-bold underline">লাইভ বিদ্যুৎ পেইজে</Link> ডেসকো (১৬১২০), ডিপিডিসি (১৬১১৬), নেসকো ও পল্লী বিদ্যুৎ আরইবি (১৬৬১৬)-এর লাইভ লোডশেডিং শিডিউল ও সরাসরি অভিযোগ কেন্দ্র পাওয়া যায়।
                </p>
              </div>

              <div className="rounded-2xl border border-zinc-150 bg-zinc-50/60 p-4 dark:border-zinc-800 dark:bg-zinc-850 space-y-1.5">
                <h3 className="font-black text-zinc-900 dark:text-zinc-100 text-sm">
                  🛒 টিসিবি ন্যায্যমূল্যের ট্রাক আজ কোথায় বসবে?
                </h3>
                <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-xs">
                  <Link href="/tcb-trucks" className="text-emerald-600 font-bold underline">টিসিবি ট্রাক সেল পেইজে</Link> ঢাকা ও বিভাগীয় শহরের আজকের ট্রাকের সঠিক লোকেশন এবং সয়াবিন তেল, চিনি, মসুর ডাল ও চালের সরকারি ন্যায্যমূল্য তালিকা আপডেট থাকে।
                </p>
              </div>

              <div className="rounded-2xl border border-zinc-150 bg-zinc-50/60 p-4 dark:border-zinc-800 dark:bg-zinc-850 space-y-1.5">
                <h3 className="font-black text-zinc-900 dark:text-zinc-100 text-sm">
                  🏥 ঢাকা, চট্টগ্রাম ও সিলেটের জরুরি হাসপাতাল কোথায় পাব?
                </h3>
                <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-xs">
                  <Link href="/hospitals" className="text-emerald-600 font-bold underline">জরুরি হাসপাতাল ডিরেক্টরিতে</Link> ঢাকা মেডিকেল, স্কয়ার, এভারকেয়ার সহ ৫০০+ সরকারি-বেসরকারি হাসপাতাল, আইসিইউ ও ২৪/৭ ফার্মেসির সরাসরি ফোন নম্বর রয়েছে।
                </p>
              </div>

              <div className="rounded-2xl border border-zinc-150 bg-zinc-50/60 p-4 dark:border-zinc-800 dark:bg-zinc-850 space-y-1.5">
                <h3 className="font-black text-zinc-900 dark:text-zinc-100 text-sm">
                  🛍️ ঢাকার কোন মার্কেট কোন দিন বন্ধ থাকে?
                </h3>
                <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-xs">
                  <Link href="/market-holidays" className="text-emerald-600 font-bold underline">মার্কেট ছুটির তালিকা</Link> পেইজে নিউ মার্কেট, গাউছিয়া, বসুন্ধরা সিটি ও যমুনা ফিউচার পার্কের সাপ্তাহিক পূর্ণ ও অর্ধদিবস ছুটির তালিকা দেওয়া রয়েছে।
                </p>
              </div>
            </div>
          </div>
        </details>
      </section>
      </div>
    </div>
  );
}
