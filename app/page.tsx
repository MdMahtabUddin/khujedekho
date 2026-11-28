// app/page.tsx
"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import { useUserLocation } from "@/components/LocationContext";
import { BusinessCard } from "@/components/BusinessCard";
import { AnimatedHero } from "@/components/AnimatedHero";
import { DhakaLiveAlertTicker } from "@/components/DhakaLiveAlertTicker";
import { TodayMarketScheduleSection } from "@/components/TodayMarketScheduleSection";
import { TransitFourTabsHub } from "@/components/TransitFourTabsHub";
import UnifiedHealthHub from "@/components/UnifiedHealthHub";
import { AmbulanceDispatchSection } from "@/components/AmbulanceDispatchSection";
import { DailyMarketAndCivicTools } from "@/components/DailyMarketAndCivicTools";
import { BangladeshPrayerTimesHub } from "@/components/BangladeshPrayerTimesHub";
import { PrizeBondCheckerWidget } from "@/components/PrizeBondCheckerWidget";
import { useSectionSettings } from "@/components/SectionSettingsContext";
import { showMaintenanceWarning } from "@/components/MaintenanceWarningModal";
import {
  Search,
  MapPin,
  Clock,
  Sparkles,
  CloudSun,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Users,
  Store,
  ChevronRight,
  Navigation,
  Hospital,
  ShieldAlert,
  ShoppingBag,
  Landmark,
  ExternalLink,
  Globe,
  Scale,
  FileText,
  FileBadge,
  CreditCard,
  HeartPulse,
  Receipt,
  TrendingUp,
  Calculator,
  Gift,
  GraduationCap,
  Briefcase,
  Wrench,
  Building2,
  Pill,
  Calendar,
  Moon,
  UtensilsCrossed,
  ChevronDown,
  HelpCircle,
  Bus,
  Zap,
  Train,
  Truck,
  Fuel,
  Mail,
  Car,
  PhoneCall,
  Phone,
  RefreshCw,
  Radio,
  Activity,
  Palmtree,
  Mountain,
  Waves,
  Compass,
} from "lucide-react";
import {
  getDhakaDayInfo,
  getDhakaNow,
  getNextBangladeshHoliday,
  toBnDigit,
} from "@/lib/bangladeshDateHelper";
import { getMetroSystemStatus } from "@/lib/metroLiveTracking";

const POPULAR_FALLBACK_LISTINGS: any[] = [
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
    name: "National Institute of Burn & Plastic Surgery",
    banglaName: "জাতীয় বার্ন ও প্লাস্টিক সার্জারি ইনস্টিটিউট",
    slug: "national-burn-plastic-surgery-institute-dhaka",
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

// Dynamically compute real-time open/closed status for fallback listings using current Dhaka BST time
function enrichFallbackWithLiveClock(listings: any[]): any[] {
  const dhakaNow = getDhakaNow();
  const day = dhakaNow.getDay(); // 0 = Sun ... 5 = Fri, 6 = Sat
  const totalMins = dhakaNow.getHours() * 60 + dhakaNow.getMinutes();

  return listings.map((item) => {
    // 24/7 services stay open 24/7
    if (
      item.liveStatus?.status === "OPEN_24_7" ||
      item.categoryId === "cat-hospital" ||
      item.categoryId === "cat-pharmacy" ||
      item.categoryId === "cat-police" ||
      item.categoryId === "cat-fire"
    ) {
      return item;
    }

    // Govt offices: Sun-Thu 9:00 AM (540) to 5:00 PM (1020)
    if (item.categoryId === "cat-govt") {
      const isWeekend = day === 5 || day === 6;
      const isOfficeHours = totalMins >= 540 && totalMins <= 1020;
      const isOpen = !isWeekend && isOfficeHours;
      return {
        ...item,
        liveStatus: {
          ...item.liveStatus,
          isOpen,
          status: isOpen ? "OPEN" : "CLOSED",
          banglaReason: isWeekend
            ? "সাপ্তাহিক সরকারি ছুটি (রবিবার সকাল ৯টায় খুলবে)"
            : isOpen
            ? "সরকারি অফিস সময় চলছে (বিকাল ৫টা পর্যন্ত)"
            : totalMins < 540
            ? "আজ সকাল ৯:০০ টায় অফিস খুলবে"
            : "আজকের অফিস সময় শেষ (আগামীকাল সকাল ৯টায় খুলবে)",
        },
      };
    }

    // Malls & Markets: 10:00 AM (600) to 8:30 PM (1230), with weekly off-day check
    if (item.categoryId === "cat-mall" || item.categoryId === "cat-market") {
      const hoursText = item.liveStatus?.banglaTodayHoursDisplay || "";
      let isWeeklyOff = false;
      if (day === 2 && hoursText.includes("মঙ্গলবার বন্ধ")) isWeeklyOff = true;
      if (day === 3 && hoursText.includes("বুধবার বন্ধ")) isWeeklyOff = true;
      if (day === 4 && hoursText.includes("বৃহস্পতিবার বন্ধ")) isWeeklyOff = true;
      if (day === 0 && hoursText.includes("রবিবার বন্ধ")) isWeeklyOff = true;

      const isShoppingHours = totalMins >= 600 && totalMins <= 1230;
      const isOpen = !isWeeklyOff && isShoppingHours;
      return {
        ...item,
        liveStatus: {
          ...item.liveStatus,
          isOpen,
          status: isOpen ? "OPEN" : "CLOSED",
          banglaReason: isWeeklyOff
            ? "আজ সাপ্তাহিক পূর্ণদিবস বন্ধ"
            : isOpen
            ? "এখন খোলা রয়েছে (রাত ৮:৩০ পর্যন্ত)"
            : totalMins < 600
            ? "আজ খোলা (সকাল ১০:০০ টায় খুলবে)"
            : "আজকের মতো বন্ধ (আগামীকাল সকাল ১০টায় খুলবে)",
        },
      };
    }

    // Tourist & Heritage spots (e.g., Lalbagh Fort: 9:00 AM - 5:00 PM, closed Sunday)
    if (item.id === "biz-lalbagh-fort") {
      const isSunday = day === 0;
      const isSpotHours = totalMins >= 540 && totalMins <= 1020;
      const isOpen = !isSunday && isSpotHours;
      return {
        ...item,
        liveStatus: {
          ...item.liveStatus,
          isOpen,
          status: isOpen ? "OPEN" : "CLOSED",
          banglaReason: isSunday
            ? "রবিবার সাপ্তাহিক বন্ধ"
            : isOpen
            ? "দর্শনার্থীদের জন্য উন্মুক্ত (বিকাল ৫টা পর্যন্ত)"
            : "এখন বন্ধ (সকাল ৯:০০ টায় খুলবে)",
        },
      };
    }

    return item;
  });
}

export default function HomePage() {
  const { isSectionEnabled, settings } = useSectionSettings();
  const { lang, t } = useLanguage();
  const { userLocation, locationName, detectLocation, detecting } = useUserLocation();
  const router = useRouter();

  const [selectedDivision, setSelectedDivision] = useState("");
  const [selectedDistrict, setSelectedDistrict] = useState("");
  const [allDistricts, setAllDistricts] = useState<any[]>([]);
  const [nearbyTab, setNearbyTab] = useState<string>("all");
  const [onlyOpenNow, setOnlyOpenNow] = useState(false);
  const [visibleCount, setVisibleCount] = useState<number>(12);
  const [businesses, setBusinesses] = useState<any[]>(POPULAR_FALLBACK_LISTINGS);
  type HomeMainTab = "transit" | "prayer" | "markets" | "health" | "directory" | "bajaar" | "jobs";
  const [activeHomeTab, setActiveHomeTab] = useState<HomeMainTab>("transit");
  const [loading, setLoading] = useState(false);
  const [isNightMode, setIsNightMode] = useState(false);
  const [stats, setStats] = useState({
    total: 2707,
    openNow: 1850,
    verifications: 340,
  });
  const [dhakaDateInfo, setDhakaDateInfo] = useState<any>(null);
  const [nextGovtHoliday, setNextGovtHoliday] = useState<any>(null);
  const [liveBstTimeStr, setLiveBstTimeStr] = useState<string>("");
  const [liveCivicPulse, setLiveCivicPulse] = useState<{
    metroOpen: boolean;
    metroLabelBn: string;
    opdOpen: boolean;
    opdLabelBn: string;
    cngOpen: boolean;
    cngLabelBn: string;
    powerGridMwBn: string;
    lastSyncedBn: string;
  }>({
    metroOpen: true,
    metroLabelBn: "উত্তরা ⇋ মতিঝিল সচল",
    opdOpen: true,
    opdLabelBn: "জরুরি বিভাগ ২৪/৭ খোলা",
    cngOpen: true,
    cngLabelBn: "পাম্প ও ফুয়েল খোলা",
    powerGridMwBn: "১৪,২৫০ মেগাওয়াট সচল",
    lastSyncedBn: "এইমাত্র",
  });
  const [isSyncingPulse, setIsSyncingPulse] = useState(false);

  const computeLivePulseSnapshot = () => {
    const dhaka = getDhakaNow();
    const h = dhaka.getHours();
    const m = dhaka.getMinutes();
    const s = dhaka.getSeconds();
    const day = dhaka.getDay();
    const totalMins = h * 60 + m;

    const h12 = h > 12 ? h - 12 : h === 0 ? 12 : h;
    const ampm = h >= 12 ? "PM" : "AM";
    const mPad = m < 10 ? `0${m}` : `${m}`;
    const sPad = s < 10 ? `0${s}` : `${s}`;
    setLiveBstTimeStr(`${toBnDigit(h12)}:${toBnDigit(mPad)}:${toBnDigit(sPad)} ${ampm}`);

    // 1. Metro status
    const metro = getMetroSystemStatus(dhaka);
    const metroOpen = metro.isOpen;
    const metroLabelBn = metroOpen
      ? `চলছে (${toBnDigit(metro.activeTrainsCount)}টি ট্রেন • ${toBnDigit(metro.headwayMinutes)}মি. পরপর)`
      : "এখন বন্ধ (সকাল ৭:১০-এ চালু)";

    // 2. Govt Hospital OPD Ticket Counter (Sun-Thu 8:00 AM - 2:30 PM)
    const isWeekend = day === 5 || day === 6;
    const opdOpen = !isWeekend && totalMins >= 480 && totalMins <= 870;
    const opdLabelBn = opdOpen
      ? "ওপিডি কাউন্টার খোলা (৳১০ টিকিট)"
      : "ওপিডি বন্ধ • জরুরি বিভাগ ২৪/৭ খোলা";

    // 3. CNG Station Peak Rationing (Closed 3:00 PM - 9:00 PM / 900 - 1260 mins)
    const isCngRationing = totalMins >= 900 && totalMins < 1260;
    const cngOpen = !isCngRationing;
    const cngLabelBn = cngOpen
      ? "সিএনজি ও পেট্রোল পাম্প খোলা"
      : "পিক আওয়ার রেশনিং বন্ধ (রাত ৯টায় খুলবে)";

    // 4. National Power Grid BPDB Live telemetry simulation based on time of day
    const baseLoad = h >= 18 && h <= 23 ? 15420 : h >= 10 && h < 18 ? 14380 : 12650;
    const jitter = ((h * 60 + m) % 9) * 15;
    const powerGridMwBn = `${toBnDigit((baseLoad + jitter).toLocaleString("en-IN"))} MW (৫০.০২ Hz)`;

    setLiveCivicPulse({
      metroOpen,
      metroLabelBn,
      opdOpen,
      opdLabelBn,
      cngOpen,
      cngLabelBn,
      powerGridMwBn,
      lastSyncedBn: `${toBnDigit(h12)}:${toBnDigit(mPad)} ${ampm}`,
    });
  };

  useEffect(() => {
    setDhakaDateInfo(getDhakaDayInfo());
    setNextGovtHoliday(getNextBangladeshHoliday());
    setBusinesses((prev) =>
      prev === POPULAR_FALLBACK_LISTINGS ? enrichFallbackWithLiveClock(POPULAR_FALLBACK_LISTINGS) : prev
    );
    computeLivePulseSnapshot();

    const clockInterval = setInterval(() => {
      computeLivePulseSnapshot();
    }, 1000);

    const dateInterval = setInterval(() => {
      setDhakaDateInfo(getDhakaDayInfo());
      setNextGovtHoliday(getNextBangladeshHoliday());
    }, 30000);

    return () => {
      clearInterval(clockInterval);
      clearInterval(dateInterval);
    };
  }, []);

  const DIVISIONS = [
    { id: "", nameBn: "সব ৮ বিভাগ (৬৪ জেলা লাইভ)", nameEn: "All 64 Districts (8 Divisions)", isLive: true },
    { id: "div-dhaka", nameBn: "ঢাকা (১৩ জেলা লাইভ)", nameEn: "Dhaka (13 Dist)", isLive: true },
    { id: "div-chattogram", nameBn: "চট্টগ্রাম (১১ জেলা লাইভ)", nameEn: "Chattogram (11 Dist)", isLive: true },
    { id: "div-sylhet", nameBn: "সিলেট (৪ জেলা লাইভ)", nameEn: "Sylhet (4 Dist)", isLive: true },
    { id: "div-rajshahi", nameBn: "রাজশাহী (৮ জেলা লাইভ)", nameEn: "Rajshahi (8 Dist)", isLive: true },
    { id: "div-khulna", nameBn: "খুলনা (১০ জেলা লাইভ)", nameEn: "Khulna (10 Dist)", isLive: true },
    { id: "div-barishal", nameBn: "বরিশাল (৬ জেলা লাইভ)", nameEn: "Barishal (6 Dist)", isLive: true },
    { id: "div-rangpur", nameBn: "রংপুর (৮ জেলা লাইভ)", nameEn: "Rangpur (8 Dist)", isLive: true },
    { id: "div-mymensingh", nameBn: "ময়মনসিংহ (৪ জেলা লাইভ)", nameEn: "Mymensingh (4 Dist)", isLive: true },
  ];

  const displayTotal = stats.total > 0 ? stats.total : POPULAR_FALLBACK_LISTINGS.length;

  const ALL_HOME_TABS = [
    { id: "transit", href: "/transit", labelBn: "যাতায়াত ও ট্রানজিট", labelEn: "Transit", descBn: "মেট্রোরেল, বাস ও ট্রেন", badge: "লাইভ", badgeEn: "Live", key: "tabTransit" as const },
    { id: "markets", href: "/market-holidays", labelBn: "মার্কেট শিডিউল", labelEn: "Markets", descBn: "আজ কোন মার্কেট খোলা ও বন্ধ", badge: "আজ", badgeEn: "Today", key: "tabMarkets" as const },
    { id: "health", href: "/health_info", labelBn: "জরুরি স্বাস্থ্য", labelEn: "Health", descBn: "হাসপাতাল, ল্যাব ও ৯৯৯", badge: "২৪/৭", badgeEn: "24/7", key: "tabHealth" as const },
    { id: "directory", href: "/search", labelBn: "ডিরেক্টরি", labelEn: "Directory", descBn: "৬৪ জেলার প্রতিষ্ঠান", badge: `${toBnDigit(displayTotal)}+`, badgeEn: `${displayTotal}+`, key: "tabDirectory" as const },
    { id: "bajaar", href: "/bajaar", labelBn: "কাঁচাবাজার", labelEn: "Bajaar", descBn: "কারওয়ান বাজার ও টিসিবি দৈনিক লাইভ দরদাম", badge: "লাইভ", badgeEn: "Live", key: "tabBajaar" as const },
    { id: "jobs", href: "/gov-services-jobs", labelBn: "সরকারি সেবা", labelEn: "Gov Services", descBn: "১৬টি নাগরিক সেবা, সার্কুলার ও পোর্টাল", badge: "১৬+", badgeEn: "16+", key: "tabGovJobs" as const },
  ];

  const availableHomeTabs = ALL_HOME_TABS.filter((t) => isSectionEnabled(t.key));

  useEffect(() => {
    if (availableHomeTabs.length > 0 && !availableHomeTabs.some((t) => t.id === activeHomeTab)) {
      setActiveHomeTab(availableHomeTabs[0].id as any);
    }
  }, [availableHomeTabs, activeHomeTab]);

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

        const res = await fetch(`/api/businesses?${queryParams.toString()}&_t=${Date.now()}`, {
          cache: "no-store",
        });
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data.businesses) && data.businesses.length > 0) {
            setBusinesses(data.businesses);
            const openCount = data.businesses.filter(
              (b: any) => b.liveStatus?.isOpen
            ).length;
            setStats({
              total: data.total || 2707,
              openNow: openCount,
              verifications: 340,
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
    const bizPollTimer = setInterval(loadBusinesses, 60 * 60 * 1000);
    return () => clearInterval(bizPollTimer);
  }, [selectedDivision, selectedDistrict, userLocation]);

  const fallbackWithLiveClock = enrichFallbackWithLiveClock(POPULAR_FALLBACK_LISTINGS);
  const effectiveList = (Array.isArray(businesses) && businesses.length > 0)
    ? businesses
    : fallbackWithLiveClock;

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
      return fallbackWithLiveClock.filter(
        (b) => b.liveStatus?.status === "OPEN_24_7" || b.id.includes("night")
      );
    }

    // 2. ALL PLACES: Guaranteed at least 12 items
    if (nearbyTab === "all") {
      return effectiveList.length >= 12 ? effectiveList : fallbackWithLiveClock;
    }

    // 3. HOSPITALS
    if (nearbyTab === "hospital") {
      const filtered = effectiveList.filter(
        (b) => b.categoryId === "cat-hospital" || b.category?.slug === "hospital"
      );
      return filtered.length > 0 ? filtered : fallbackWithLiveClock.filter((b) => b.categoryId === "cat-hospital");
    }

    // 4. PHARMACIES
    if (nearbyTab === "pharmacy") {
      const filtered = effectiveList.filter(
        (b) => b.categoryId === "cat-pharmacy" || b.category?.slug === "pharmacy"
      );
      return filtered.length > 0 ? filtered : fallbackWithLiveClock.filter((b) => b.categoryId === "cat-pharmacy");
    }

    // 5. SHOPPING MALLS & MARKETS
    if (nearbyTab === "shopping") {
      const filtered = effectiveList.filter(
        (b) => b.categoryId === "cat-mall" || b.categoryId === "cat-market"
      );
      return filtered.length > 0 ? filtered : fallbackWithLiveClock.filter((b) => b.categoryId === "cat-mall" || b.categoryId === "cat-market");
    }

    // 6. EMERGENCY (POLICE & FIRE & AMBULANCE)
    if (nearbyTab === "emergency") {
      const filtered = effectiveList.filter(
        (b) =>
          b.categoryId === "cat-police" ||
          b.categoryId === "cat-fire" ||
          b.categoryId === "cat-hospital"
      );
      return filtered.length > 0 ? filtered : fallbackWithLiveClock.filter((b) => b.categoryId === "cat-police" || b.categoryId === "cat-fire" || b.categoryId === "cat-hospital");
    }

    // 7. GOVT SERVICES
    if (nearbyTab === "govt") {
      const filtered = effectiveList.filter((b) => b.categoryId === "cat-govt");
      return filtered.length > 0 ? filtered : fallbackWithLiveClock.slice(0, 6);
    }

    // 8. SERVICE CENTERS
    if (nearbyTab === "service") {
      const filtered = effectiveList.filter(
        (b) =>
          b.categoryId === "cat-service" ||
          b.categoryId === "cat-electronics"
      );
      return filtered.length > 0 ? filtered : fallbackWithLiveClock.slice(0, 6);
    }

    // 9. TOURIST & HERITAGE
    if (nearbyTab === "heritage") {
      const filtered = effectiveList.filter(
        (b) => b.categoryId === "cat-heritage" || b.categoryId === "cat-place"
      );
      return filtered.length > 0 ? filtered : fallbackWithLiveClock.filter((b) => b.categoryId === "cat-place");
    }

    return effectiveList;
  };

  const rawNearby = getFilteredNearby();
  const filteredNearby = onlyOpenNow ? rawNearby.filter((b) => b.liveStatus?.isOpen) : rawNearby;
  const openNowCount = effectiveList.filter((b) => b.liveStatus?.isOpen).length;

  return (
    <div className={`flex flex-col transition-colors duration-500 ${
      isNightMode ? "bg-zinc-950 text-zinc-100" : ""
    }`}>
      {/* 1. CLEAN HERO SECTION & SMART SEARCH */}
      {isSectionEnabled("heroSearch") && (
        <AnimatedHero stats={{ ...stats, total: displayTotal, openNow: openNowCount }} />
      )}

      {/* Main Page Content Sections with Proper Spacing */}
      <div className="flex flex-col gap-6 mt-4 sm:mt-6">
        {/* ========================================================================= */}
        {/* 3. CIVIC SUPER-APP UNIFIED HUB (CLEAN SEGMENTED NAVIGATOR)               */}
        {/* ========================================================================= */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
          {/* Smart International-Standard Navigator Strip */}
          <div className="rounded-3xl border border-zinc-200/80 dark:border-zinc-800 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-xl p-2 sm:p-3 shadow-sm mb-6 space-y-3">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-1.5">
              {ALL_HOME_TABS.map((tab) => {
                const isTabEnabled = isSectionEnabled(tab.key);
                const isActive = isTabEnabled && activeHomeTab === tab.id;
                const displayLabel = lang === "en" ? tab.labelEn : tab.labelBn;
                const displayBadge = lang === "en" ? tab.badgeEn : tab.badge;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      if (!isTabEnabled) {
                        showMaintenanceWarning(
                          displayLabel,
                          settings.maintenanceNoticeText ||
                            "অ্যাডমিন কর্তৃক এই সেকশনটি সাময়িকভাবে বন্ধ রাখা হয়েছে।",
                          "শীঘ্রই পুনরায় চালু হবে"
                        );
                        return;
                      }
                      if (tab.href) {
                        router.push(tab.href);
                        return;
                      }
                      setActiveHomeTab(tab.id as any);
                    }}
                    className={`flex items-center justify-center gap-1.5 rounded-2xl px-2.5 py-2.5 text-xs font-bold transition-all cursor-pointer active:scale-95 w-full text-center border ${
                      !isTabEnabled
                        ? "bg-zinc-50 dark:bg-zinc-800/40 text-zinc-400 dark:text-zinc-500 border-dashed border-amber-300 dark:border-amber-800"
                        : isActive
                        ? "bg-emerald-600 dark:bg-emerald-500 text-white border-emerald-600 dark:border-emerald-500 shadow-sm font-extrabold"
                        : "bg-zinc-50/80 hover:bg-zinc-100 dark:bg-zinc-800/50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-200 border-zinc-200/70 dark:border-zinc-700/60"
                    }`}
                  >
                    <span className="truncate">{displayLabel}</span>
                    <span
                      className={`text-[9px] px-1.5 py-0.5 rounded-full font-bold shrink-0 ${
                        !isTabEnabled
                          ? "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300"
                          : isActive
                          ? "bg-white/20 text-white"
                          : "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300"
                      }`}
                    >
                      {!isTabEnabled ? (lang === "en" ? "Off" : "বন্ধ") : displayBadge}
                    </span>
                  </button>
                );
              })}
            </div>

            {isSectionEnabled("quickToolsStrip") && (
              <div className="pt-2.5 border-t border-zinc-100 dark:border-zinc-800/80 flex flex-wrap items-center gap-1.5 text-xs">
                <span className="font-bold text-[11px] text-zinc-400 dark:text-zinc-500 shrink-0 px-1">
                  {lang === "en" ? "Quick Access:" : "দ্রুত এক্সেস:"}
                </span>
                {[
                  { href: "/emergency-helpline", bn: "জরুরি হেল্পলাইন (৯৯৯)", en: "Emergency Helpline" },
                  { href: "/gold", bn: "স্বর্ণের দাম (BAJUS)", en: "Gold Rate" },
                  { href: "/forex", bn: "ডলার ও রেমিট্যান্স", en: "Forex & Remittance" },
                  { href: "/fuel-cng", bn: "জ্বালানি ও এলপিজি", en: "Fuel & LPG" },
                  { href: "/gov-services-education", bn: "বিশ্ববিদ্যালয় ভর্তি", en: "Uni Admission" },
                  { href: "/gov-services-jobs", bn: "সরকারি চাকরি", en: "Govt Jobs" },
                  { href: "/tcb-trucks", bn: "টিসিবি ট্রাক সেল", en: "TCB Trucks" },
                  { href: "/post-codes", bn: "পোস্ট কোড", en: "Post Codes" },
                  { href: "/electricity", bn: "বিদ্যুৎ ও লোডশেডিং", en: "Electricity" },
                  { href: "/bppa-tenders", bn: "সরকারি টেন্ডার (BPPA)", en: "BPPA Tenders" },
                  { href: "/gas-water", bn: "গ্যাস ও ওয়াসা", en: "Gas & Water" },
                  { href: "/gov-services-share_market", bn: "শেয়ার বাজার (DSE)", en: "Share Market" },
                  { href: "/holidays", bn: "সরকারি ছুটি", en: "Holidays" },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="inline-flex items-center rounded-full bg-zinc-50 dark:bg-zinc-800/70 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 border border-zinc-200/80 dark:border-zinc-700/70 hover:border-emerald-300 dark:hover:border-emerald-700 px-3 py-1 text-[11px] font-semibold text-zinc-700 dark:text-zinc-200 transition-colors whitespace-nowrap shrink-0"
                  >
                    {lang === "en" ? item.en : item.bn}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Organized 4-Category Essential Civic Services Directory */}
          <div className="mb-6 rounded-3xl border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 sm:p-5 shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-sm sm:text-base font-extrabold text-zinc-900 dark:text-white">
                  {lang === "en" ? "All Civic Services & Smart Tools" : "সকল প্রয়োজনীয় নাগরিক সেবা ও স্মার্ট টুলস"}
                </h2>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                  {lang === "en" ? "Organized by category for instant access across 64 districts" : "৬৪ জেলার জরুরি ও দৈনন্দিন সকল সেবা ক্যাটাগরি অনুযায়ী সাজানো"}
                </p>
              </div>
              <Link
                href="/gov-services-smart_tools"
                className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline inline-flex items-center gap-1"
              >
                <span>{lang === "en" ? "Smart Calculators" : "স্মার্ট ক্যালকুলেটর"}</span>
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {[
                {
                  titleBn: "যাতায়াত ও রুট",
                  titleEn: "Transit & Routes",
                  accent: "text-sky-700 dark:text-sky-300 bg-sky-50 dark:bg-sky-950/50 border-sky-200/70 dark:border-sky-800/60",
                  links: [
                    { href: "/metro", bn: "মেট্রোরেল MRT-6", en: "Metro Rail" },
                    { href: "/buses", bn: "ঢাকা বাস রুট", en: "Bus Routes" },
                    { href: "/trains", bn: "আন্তঃনগর ট্রেন", en: "Trains" },
                    { href: "/launches", bn: "সদরঘাট লঞ্চ", en: "Launches" },
                    { href: "/flights", bn: "বিমান ও FIDS", en: "Flights" },
                    { href: "/tolls", bn: "পদ্মা সেতু ও টোল", en: "Bridge Tolls" },
                  ],
                },
                {
                  titleBn: "জরুরি ও স্বাস্থ্য",
                  titleEn: "Emergency & Health",
                  accent: "text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/50 border-rose-200/70 dark:border-rose-800/60",
                  links: [
                    { href: "/emergency-helpline", bn: "জাতীয় হেল্পলাইন (৯৯৯)", en: "999 Helplines" },
                    { href: "/hospitals", bn: "৬৪ জেলা হাসপাতাল", en: "Hospitals" },
                    { href: "/ambulance", bn: "২৪/৭ অ্যাম্বুলেন্স", en: "Ambulance" },
                    { href: "/blood", bn: "রক্তদান ও ব্লাড ব্যাংক", en: "Blood Bank" },
                    { href: "/health_info", bn: "টিকা ও স্বাস্থ্য তথ্য", en: "Health & EPI" },
                    { href: "/police-services", bn: "থানা ও জিডি সেবা", en: "Police & GD" },
                  ],
                },
                {
                  titleBn: "বাজার, স্বর্ণ ও রেট",
                  titleEn: "Market & Rates",
                  accent: "text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/50 border-amber-200/70 dark:border-amber-800/60",
                  links: [
                    { href: "/bajaar", bn: "আজকের কাঁচাবাজার", en: "Kitchen Market" },
                    { href: "/gold", bn: "BAJUS স্বর্ণের দাম", en: "Gold Rate" },
                    { href: "/forex", bn: "ডলার ও রেমিট্যান্স", en: "Forex Rate" },
                    { href: "/tcb-trucks", bn: "টিসিবি ট্রাক সেল", en: "TCB Trucks" },
                    { href: "/market-holidays", bn: "মার্কেট ছুটির দিন", en: "Market Off-Day" },
                    { href: "/fuel-cng", bn: "জ্বালানি ও এলপিজি", en: "Fuel & LPG" },
                  ],
                },
                {
                  titleBn: "সরকারি ও নাগরিক টুলস",
                  titleEn: "Gov & Civic Tools",
                  accent: "text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200/70 dark:border-emerald-800/60",
                  links: [
                    { href: "/gov-services-jobs", bn: "সরকারি চাকরি", en: "Govt Jobs" },
                    { href: "/gov-services-education", bn: "ভর্তি ও বোর্ড ফলাফল", en: "Education" },
                    { href: "/bppa-tenders", bn: "সরকারি টেন্ডার (BPPA)", en: "BPPA Tenders" },
                    { href: "/post-codes", bn: "৬৪ জেলা পোস্ট কোড", en: "Post Codes" },
                    { href: "/electricity", bn: "বিদ্যুৎ ও লোডশেডিং", en: "Electricity" },
                    { href: "/tourist-places", bn: "দর্শনীয় স্থান", en: "Tourist Places" },
                  ],
                },
              ].map((group) => (
                <div
                  key={group.titleBn}
                  className="rounded-2xl border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-800/40 p-3.5 space-y-2.5"
                >
                  <div className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${group.accent}`}>
                    {lang === "en" ? group.titleEn : group.titleBn}
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {group.links.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="px-2.5 py-1.5 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200/70 dark:border-zinc-700/70 hover:border-emerald-400 text-[11px] font-semibold text-zinc-700 dark:text-zinc-200 truncate transition-colors"
                      >
                        {lang === "en" ? item.en : item.bn}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tab Content Display Area with Clean Spacing & Animation */}
          <div className="space-y-6">
            {/* Tab 1: Transit */}
            {activeHomeTab === "transit" && (
              <div className="animate-in fade-in slide-in-from-bottom-2 duration-200">
                <TransitFourTabsHub />
              </div>
            )}

            {/* Tab 2: Markets */}
            {activeHomeTab === "markets" && (
              <div className="animate-in fade-in slide-in-from-bottom-2 duration-200">
                <TodayMarketScheduleSection />
              </div>
            )}

            {/* Tab 3: Health & Emergency */}
            {activeHomeTab === "health" && (
              <div className="animate-in fade-in slide-in-from-bottom-2 duration-200">
                <UnifiedHealthHub />
              </div>
            )}

            {/* Tab 4: Local Directory */}
            {activeHomeTab === "directory" && (
              <div className="animate-in fade-in slide-in-from-bottom-2 duration-200">
                {/* 6. SECTION 5 — 🏢 শহরের প্রধান নাগরিক প্রতিষ্ঠান ডিরেক্টরি (Fix Empty State Bug & Action Buttons) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Night Mode Active Banner Notification */}
        {isSectionEnabled("nightModeBanner") && isNightMode && (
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

        {/* Clean International-Standard Directory Header & Controls */}
        <div className="space-y-4 mb-5">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200/80 dark:border-emerald-800/70 text-emerald-700 dark:text-emerald-300 text-xs font-bold">
                <span className="inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                <span>{lang === "bn" ? "লাইভ নাগরিক ডিরেক্টরি ও জিপিএস হাব" : "Live GPS Civic Directory"}</span>
                <span className="bg-emerald-200/60 dark:bg-emerald-900/80 text-[10px] px-2 py-0.5 rounded-full font-mono font-bold">
                  {lang === "bn" ? `${toBnDigit(displayTotal)}+ টি প্রতিষ্ঠান` : `${displayTotal}+ Places`}
                </span>
              </div>

              <h2 className="text-xl sm:text-2xl font-extrabold text-zinc-900 dark:text-zinc-100 tracking-tight">
                {lang === "bn"
                  ? (userLocation ? `আপনার কাছাকাছি নাগরিক প্রতিষ্ঠানসমূহ (${locationName || "শহর"})` : "শহরের প্রধান নাগরিক প্রতিষ্ঠান ও খোলার সময়সূচি")
                  : (userLocation ? `Civic Places Near You (${locationName || "City"})` : "Key Civic Places & Operating Hours")}
              </h2>
              <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
                {lang === "bn"
                  ? "জরুরি হাসপাতাল, বিদ্যুৎ, ২৪/৭ ফার্মেসি, থানা, ফায়ার সার্ভিস ও শপিং মলের লাইভ সময়সূচি"
                  : "Live hours for emergency hospitals, power utilities, 24/7 pharmacies, police & fire stations"}
              </p>
              <h3 className="sr-only">
                দোকানপাট, বাজার ও শপিং মল এখন খোলা আছে রাত বা দিনে কখন বন্ধ হবে এবং লাইভ নাগরিক জনমত ভোট
              </h3>
            </div>

            {/* Clean Quick Filter Action Pills */}
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setOnlyOpenNow(!onlyOpenNow)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition-all cursor-pointer active:scale-95 border ${
                  onlyOpenNow
                    ? "bg-emerald-600 text-white border-emerald-600 shadow-sm"
                    : "bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-200 hover:border-emerald-400"
                }`}
              >
                <span className={`h-2 w-2 rounded-full ${onlyOpenNow ? "bg-white" : "bg-emerald-500"}`} />
                <span>{lang === "bn" ? "শুধু এখন খোলা আছে" : "Open Now"}</span>
                {onlyOpenNow && (
                  <span className="text-[10px] bg-white/20 px-1.5 py-0.5 rounded-full font-bold">
                    {lang === "bn" ? "সক্রিয়" : "Active"}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => detectLocation()}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition-all cursor-pointer active:scale-95 border ${
                  userLocation
                    ? "bg-sky-600 text-white border-sky-600 shadow-sm"
                    : "bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-200 hover:border-sky-400"
                }`}
              >
                <Navigation className={`h-3.5 w-3.5 ${detecting ? "animate-spin" : onlyOpenNow ? "" : "text-sky-600 dark:text-sky-400"}`} />
                <span>
                  {lang === "bn"
                    ? (userLocation ? `আমার আশেপাশে (${locationName || "নিকটবর্তী"})` : "আমার আশেপাশে (Near Me)")
                    : (userLocation ? `Near Me (${locationName || "Nearby"})` : "Near Me (GPS)")}
                </span>
              </button>
            </div>
          </div>

          {/* Full-Width Wrapping Division Filter Bar (All 8 Divisions Visible) */}
          <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-zinc-100/80 dark:bg-zinc-900/90 border border-zinc-200/80 dark:border-zinc-800">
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
                  className={`rounded-xl px-3 py-1.5 text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 active:scale-95 ${
                    isSelected
                      ? "bg-emerald-600 text-white shadow-sm"
                      : "bg-white/90 dark:bg-zinc-800/80 border border-zinc-200/70 dark:border-zinc-700/70 text-zinc-700 dark:text-zinc-300 hover:border-emerald-400 hover:bg-white dark:hover:bg-zinc-800"
                  }`}
                >
                  <span>{lang === "bn" ? div.nameBn : div.nameEn}</span>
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
                  বর্তমানে বাংলাদেশের সব ৮ বিভাগের ৬৪ জেলার সরকারি হাসপাতাল, ২৪/৭ ফার্মেসি, থানা ও পুলিশ, ফায়ার সার্ভিস, জরুরি সেবা ও পর্যটন স্থান সম্পূর্ণ লাইভ রয়েছে।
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
              লাইভ ৮ বিভাগ ও ৬৪ জেলা দেখুন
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

        {/* Fast Action Filter Pills moved into header */}

        {/* Premier Featured Spotlight: Bangladesh Tourist Places & Sightseeing Directory */}
        <div className="mb-6 rounded-3xl border border-teal-500/30 hover:border-teal-400/50 bg-gradient-to-br from-teal-900 via-emerald-950 to-zinc-950 text-white p-5 sm:p-6 shadow-xl relative overflow-hidden group transition-all duration-500">
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-teal-400 via-emerald-300 to-transparent animate-beam-shimmer pointer-events-none" />
          <div className="absolute -right-10 -top-10 h-64 w-64 rounded-full bg-teal-500/20 blur-3xl pointer-events-none animate-aurora-glow" />
          <div className="absolute right-1/3 -bottom-10 h-52 w-52 rounded-full bg-emerald-500/15 blur-2xl pointer-events-none animate-pulse-subtle" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="space-y-3 max-w-2xl">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-500/20 border border-teal-400/30 text-teal-200 text-[11px] font-black uppercase tracking-wider">
                  <Palmtree className="h-3.5 w-3.5 text-teal-300" />
                  <span>{lang === "bn" ? "জাতীয় পর্যটন ও দর্শনীয় স্থান ডিরেক্টরি" : "National Tourist Places Directory"}</span>
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/30 text-amber-200 text-[10px] font-black">
                  <span>✨ ৪৩+ দর্শনীয় স্থান</span>
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-200 text-[10px] font-bold">
                  <span>🚨 ২৪/৭ ট্যুরিস্ট পুলিশ সাপোর্ট</span>
                </span>
              </div>

              <div>
                <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                  {lang === "bn"
                    ? "সাজেক, কক্সবাজার, রাতারগুল ও লালবাগসহ আকর্ষণীয় ভ্রমণ গাইড"
                    : "Explore Bangladesh's Top Attractions & Scenic Destinations"}
                </h3>
                <p className="text-xs sm:text-sm text-teal-100/80 leading-relaxed mt-1">
                  {lang === "bn"
                    ? "প্রতিটি পর্যটন স্পটের অফিশিয়াল টিকেট ফি, দর্শনের সঠিক সময়সূচি, সাপ্তাহিক বন্ধের দিন, যাতায়াত রুট এবং জরুরি পুলিশ হেল্পলাইন — সবকিছু এক ঠিকানায়।"
                    : "Official ticket entry fees, visiting hours, weekly closures, how-to-reach guides, and emergency tourist police helplines in one unified portal."}
                </p>
              </div>

              {/* Quick Highlight Category Pills */}
              <div className="flex items-center gap-2 flex-wrap pt-1">
                <Link
                  href="/tourist-places?category=nature"
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white/10 hover:bg-white/20 text-[11px] font-bold text-white border border-white/10 transition-colors"
                >
                  <span>⛰️ পাহাড় ও মেঘ (সাজেক)</span>
                </Link>
                <Link
                  href="/tourist-places?category=beach"
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white/10 hover:bg-white/20 text-[11px] font-bold text-white border border-white/10 transition-colors"
                >
                  <span>🏖️ সমুদ্র ও সৈকত (কক্সবাজার)</span>
                </Link>
                <Link
                  href="/tourist-places?category=water"
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white/10 hover:bg-white/20 text-[11px] font-bold text-white border border-white/10 transition-colors"
                >
                  <span>💦 হাওর ও জলাবন (রাতারগুল)</span>
                </Link>
                <Link
                  href="/tourist-places?category=heritage"
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white/10 hover:bg-white/20 text-[11px] font-bold text-white border border-white/10 transition-colors"
                >
                  <span>🏛️ কেল্লা ও প্রাচীন নগর (লালবাগ)</span>
                </Link>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0">
              <Link
                href="/tourist-places"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 text-zinc-950 font-black text-xs sm:text-sm shadow-lg shadow-emerald-500/25 transition-all duration-300 active:scale-95 group-hover:translate-x-0.5"
              >
                <span>{lang === "bn" ? "সম্পূর্ণ পর্যটন ডিরেক্টরি খুলুন" : "Open Tourist Directory"}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <div className="flex items-center justify-center gap-2 text-[11px] text-teal-200/80 font-medium">
                <span>🛡️ ট্যুরিস্ট পুলিশ: 01320-107998</span>
                <span>•</span>
                <Link href="/market-holidays" className="underline hover:text-white">মার্কেট ছুটি</Link>
              </div>
            </div>
          </div>
        </div>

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

        {/* Contextual Notice When Tourist / Heritage Tab is selected */}
        {nearbyTab === "heritage" && (
          <div className="mb-5 rounded-2xl bg-gradient-to-r from-teal-50 via-emerald-50 to-teal-50 dark:from-teal-950/60 dark:via-emerald-950/40 dark:to-teal-950/60 border border-teal-200 dark:border-teal-800 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-teal-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                <Palmtree className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs sm:text-sm font-black text-teal-950 dark:text-teal-100">
                  {lang === "bn" ? "সম্পূর্ণ দর্শনীয় স্থান ও পর্যটন ভ্রমণ গাইড চান?" : "Looking for Complete Tourist Places & Travel Guides?"}
                </p>
                <p className="text-[11px] text-teal-700 dark:text-teal-300 mt-0.5">
                  {lang === "bn"
                    ? "সাজেক, কক্সবাজার, সেন্ট মার্টিন, রাতারগুল ও লালবাগসহ ৪৩+ দর্শনীয় স্থানের টিকিট ফি, খোলার সময়সূচি ও রুট নির্দেশিকা।"
                    : "Check out 43+ tourist spots with ticket fees, visiting hours, best seasons, and GPS navigation."}
                </p>
              </div>
            </div>
            <Link
              href="/tourist-places"
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold shrink-0 transition-all shadow-xs active:scale-95"
            >
              <span>{lang === "bn" ? "পর্যটন গাইড পেজে যান" : "View Tourist Places Page"}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        )}

        {/* Businesses Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="h-64 rounded-2xl border border-zinc-200 bg-white p-5 animate-pulse dark:border-zinc-800 dark:bg-zinc-900"
              />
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
              </div>
            )}

            {/* Tab 5: Bajaar & Daily Rates */}
            {activeHomeTab === "bajaar" && (
              <div className="animate-in fade-in slide-in-from-bottom-2 duration-200 space-y-6">
                <DailyMarketAndCivicTools />
              </div>
            )}

            {/* Tab 6: Gov Jobs & Citizen Services Preview (International Standard Showcase) */}
            {activeHomeTab === "jobs" && (
              <div className="animate-in fade-in slide-in-from-bottom-2 duration-200 space-y-5">
                <div className="rounded-3xl bg-gradient-to-br from-emerald-500/10 via-teal-500/10 to-indigo-500/10 border-2 border-emerald-300/80 dark:border-emerald-700/60 p-5 sm:p-7 space-y-5 shadow-sm">
                  {/* Executive Header Strip */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-emerald-200/80 dark:border-emerald-900/50 pb-5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-600 via-teal-600 to-indigo-700 text-white shadow-lg shadow-emerald-600/30 shrink-0">
                        <Landmark className="h-6 w-6" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="font-black text-lg sm:text-xl md:text-2xl text-zinc-900 dark:text-zinc-100 tracking-tight leading-snug">
                            জাতীয় সরকারি সেবা ও চাকরি সুপার-হাব (১৬টি সেবা)
                          </h3>
                          <span className="text-[10px] bg-emerald-600 text-white px-2.5 py-0.5 rounded-full font-black animate-pulse flex items-center gap-1">
                            <span className="h-1.5 w-1.5 rounded-full bg-white" />
                            <span>১৬-ইন-১ LIVE</span>
                          </span>
                        </div>
                        <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">
                          ১৮টি অফিশিয়াল সোর্স থেকে সরকারি চাকরি, বিআরটিএ, পাসপোর্ট, স্মার্ট এনআইডি ও সমন্বিত নাগরিক সেবা
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5 flex-wrap shrink-0 self-start sm:self-auto">
                      <a
                        href="tel:121"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/90 dark:bg-zinc-800 border border-emerald-200 dark:border-emerald-800 text-xs font-black text-emerald-800 dark:text-emerald-300 shadow-2xs hover:bg-emerald-50 transition-colors"
                      >
                        <Phone className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                        <span>হটলাইন ১২১</span>
                      </a>
                      <a
                        href="https://alljobs.teletalk.com.bd"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black transition-all shadow-md shadow-emerald-700/25 active:scale-95 cursor-pointer"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>অফিসিয়াল পোর্টাল</span>
                      </a>
                      <Link
                        href="/gov-services"
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-teal-700 to-indigo-700 hover:from-teal-600 hover:to-indigo-600 text-white text-xs font-black transition-all shadow-md shadow-indigo-700/25 active:scale-95 cursor-pointer"
                      >
                        <span>মূল পোর্টাল</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>

                  {/* Row 1: Top 3 Mega Job Circulars */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className="text-xs sm:text-sm font-black uppercase text-zinc-800 dark:text-zinc-200 tracking-wider flex items-center gap-1.5">
                        <span className="text-emerald-600 dark:text-emerald-400">📌</span>
                        <span>শীর্ষ চলমান সরকারি চাকরির মেগা সার্কুলার ও লাইভ স্ট্রিম:</span>
                      </span>
                      <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
                        সক্রিয় বিভাগ: সরকারি চাকরি, পরীক্ষা ও নোটিশ
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                      <div className="p-4 rounded-2xl bg-white/95 dark:bg-zinc-800/90 border border-emerald-400 dark:border-emerald-700/80 space-y-2 shadow-2xs hover:border-emerald-500 hover:shadow-md transition-all duration-200 group flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs sm:text-[13px] font-black text-emerald-950 dark:text-emerald-300">
                              ১. সিএজি (CAG) অডিট
                            </span>
                            <span className="px-2 py-0.5 rounded-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-[10px] font-black shrink-0">
                              🔥 ৩৪৭ পদ (নতুন)
                            </span>
                          </div>
                          <p className="text-xs text-zinc-600 dark:text-zinc-300 mt-1 font-medium">
                            ৪টি ক্যাটাগরি • ডেডলাইন ২৫ নভেম্বর
                          </p>
                        </div>
                        <Link
                          href="/gov-services-jobs"
                          className="pt-2 border-t border-zinc-100 dark:border-zinc-700/60 flex items-center justify-between text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
                        >
                          <span>সার্কুলার ও আবেদন লিংক</span>
                          <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                        </Link>
                      </div>

                      <div className="p-4 rounded-2xl bg-white/95 dark:bg-zinc-800/90 border border-sky-300 dark:border-sky-800/60 space-y-2 shadow-2xs hover:border-sky-500 hover:shadow-md transition-all duration-200 group flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs sm:text-[13px] font-black text-sky-950 dark:text-sky-300">
                              ২. পেট্রোবাংলা (Petrobangla)
                            </span>
                            <span className="px-2.5 py-0.5 rounded-full bg-sky-600 text-white text-[11px] font-black shrink-0">
                              ৭৫৩ পদ
                            </span>
                          </div>
                          <p className="text-xs text-zinc-600 dark:text-zinc-300 mt-1 font-medium">
                            ৩৬টি ক্যাটাগরি • ডেডলাইন ১৭ নভেম্বর
                          </p>
                        </div>
                        <Link
                          href="/gov-services-jobs"
                          className="pt-2 border-t border-zinc-100 dark:border-zinc-700/60 flex items-center justify-between text-xs font-bold text-sky-600 dark:text-sky-400 hover:underline"
                        >
                          <span>সার্কুলার ও আবেদন লিংক</span>
                          <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                        </Link>
                      </div>

                      <div className="p-4 rounded-2xl bg-white/95 dark:bg-zinc-800/90 border border-rose-300 dark:border-rose-800/60 space-y-2 shadow-2xs hover:border-rose-500 hover:shadow-md transition-all duration-200 group flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs sm:text-[13px] font-black text-rose-950 dark:text-rose-300">
                              ৩. বিসিআইসি (BCIC)
                            </span>
                            <span className="px-2 py-0.5 rounded-full bg-rose-600 text-white text-[10px] font-black shrink-0 animate-pulse">
                              ⏳ ৩৯০ পদ (শেষ সময়)
                            </span>
                          </div>
                          <p className="text-xs text-zinc-600 dark:text-zinc-300 mt-1 font-medium">
                            ১৯টি ক্যাটাগরি • ডেডলাইন ১২ নভেম্বর
                          </p>
                        </div>
                        <Link
                          href="/gov-services-jobs"
                          className="pt-2 border-t border-zinc-100 dark:border-zinc-700/60 flex items-center justify-between text-xs font-bold text-rose-600 dark:text-rose-400 hover:underline"
                        >
                          <span>সার্কুলার ও আবেদন লিংক</span>
                          <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                        </Link>
                      </div>
                    </div>
                  </div>

                  {/* Row 2: All 16 Citizen Services Direct Links Grid */}
                  <div className="pt-4 border-t border-emerald-200/60 dark:border-emerald-900/50 space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <span className="text-xs font-black uppercase text-zinc-800 dark:text-zinc-200 tracking-wider flex items-center gap-1.5">
                        <span className="text-amber-500">⚡</span>
                        <span>অন্যান্য শীর্ষ সরকারি নাগরিক সেবা (এক ক্লিকে প্রবেশ করুন):</span>
                      </span>
                      <span className="text-[10px] text-zinc-500 dark:text-zinc-400 font-medium">
                        যেকোনো সেবায় ক্লিক করলেই সরাসরি ওই পেইজে নিয়ে যাবে
                      </span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
                      {[
                        {
                          id: "jobs",
                          tab: "jobs",
                          title: "সরকারি চাকরি",
                          subtitle: "সার্কুলার, পরীক্ষার",
                          badge: "সক্রিয়",
                          icon: Briefcase,
                          iconColor: "text-emerald-600 bg-emerald-50 dark:bg-emerald-950/60",
                          isActive: true,
                        },
                        {
                          id: "education",
                          tab: "education",
                          title: "শিক্ষা বোর্ড",
                          subtitle: "এসএসসি, এইচএসসি",
                          badge: "লাইভ...",
                          icon: GraduationCap,
                          iconColor: "text-blue-600 bg-blue-50 dark:bg-blue-950/60",
                          isActive: false,
                        },
                        {
                          id: "prizebond",
                          tab: "prizebond",
                          title: "প্রাইজবন্ড ড্র",
                          subtitle: "১০০ টাকা",
                          badge: "১১৪তম ড্র",
                          icon: Gift,
                          iconColor: "text-amber-600 bg-amber-50 dark:bg-amber-950/60",
                          isActive: false,
                        },
                        {
                          id: "smart_tools",
                          tab: "smart_tools",
                          title: "স্মার্ট নাগরিক",
                          subtitle: "বিদ্যুৎ বিল,",
                          badge: "৪টি টুল",
                          icon: Calculator,
                          iconColor: "text-teal-600 bg-teal-50 dark:bg-teal-950/60",
                          isActive: false,
                        },
                        {
                          id: "share_market",
                          tab: "share_market",
                          title: "ডিএসই শেয়ার",
                          subtitle: "DSEX সূচক,",
                          badge: "DSE লাইভ",
                          icon: TrendingUp,
                          iconColor: "text-cyan-600 bg-cyan-50 dark:bg-cyan-950/60",
                          isActive: false,
                        },
                        {
                          id: "tax_bills",
                          tab: "tax_bills",
                          title: "আয়কর ও",
                          subtitle: "NBR ই-রিটার্ন",
                          badge: "e-Return",
                          icon: Receipt,
                          iconColor: "text-indigo-600 bg-indigo-50 dark:bg-indigo-950/60",
                          isActive: false,
                        },
                        {
                          id: "health_vaccine",
                          tab: "health_vaccine",
                          title: "স্বাস্থ্যসেবা ও",
                          subtitle: "মেডিকেল খরচ",
                          badge: "স্বাস্থ্য গাইড",
                          icon: HeartPulse,
                          iconColor: "text-rose-600 bg-rose-50 dark:bg-rose-950/60",
                          isActive: false,
                        },
                        {
                          id: "nid",
                          tab: "nid",
                          title: "জাতীয় পরিচয়পত্র",
                          subtitle: "নতুন ভোটার,",
                          badge: "হটলাইন ১০৫",
                          icon: CreditCard,
                          iconColor: "text-purple-600 bg-purple-50 dark:bg-purple-950/60",
                          isActive: false,
                        },
                        {
                          id: "brta",
                          tab: "brta",
                          title: "বিআরটিএ ড্রাইভিং",
                          subtitle: "লাইসেন্স ও ফি",
                          badge: "BSP পোর্টাল",
                          icon: Car,
                          iconColor: "text-sky-600 bg-sky-50 dark:bg-sky-950/60",
                          isActive: false,
                        },
                        {
                          id: "passport",
                          tab: "passport",
                          title: "ই-পাসপোর্ট ফি",
                          subtitle: "ক্যালকুলেটর",
                          badge: "১৫% ভ্যাট",
                          icon: FileBadge,
                          iconColor: "text-emerald-600 bg-emerald-50 dark:bg-emerald-950/60",
                          isActive: false,
                        },
                        {
                          id: "gd_police",
                          tab: "gd_police",
                          title: "অনলাইন জিডি",
                          subtitle: "ও ক্লিয়ারেন্স",
                          badge: "১০০% ফ্রি",
                          icon: ShieldCheck,
                          iconColor: "text-blue-600 bg-blue-50 dark:bg-blue-950/60",
                          isActive: false,
                        },
                        {
                          id: "land_mutation",
                          tab: "land_mutation",
                          title: "ভূমি ই-নামজারি,",
                          subtitle: "খতিয়ান ও",
                          badge: "হটলাইন ১৬১২২",
                          icon: Landmark,
                          iconColor: "text-amber-600 bg-amber-50 dark:bg-amber-950/60",
                          isActive: false,
                        },
                        {
                          id: "bdris",
                          tab: "bdris",
                          title: "জন্ম ও",
                          subtitle: "মৃত্যু নিবন্ধন",
                          badge: "ফি - ৳১০০",
                          icon: FileText,
                          iconColor: "text-teal-600 bg-teal-50 dark:bg-teal-950/60",
                          isActive: false,
                        },
                        {
                          id: "public_demanded",
                          tab: "public_demanded",
                          title: "ই-টিন, ট্রেড",
                          subtitle: "লাইসেন্স ও",
                          badge: "জনপ্রিয়",
                          icon: Store,
                          iconColor: "text-purple-600 bg-purple-50 dark:bg-purple-950/60",
                          isActive: false,
                        },
                        {
                          id: "dncrp",
                          tab: "dncrp",
                          title: "ভোক্তা অধিকার",
                          subtitle: "অভিযোগ ও",
                          badge: "নাগরিক...",
                          icon: Scale,
                          iconColor: "text-rose-600 bg-rose-50 dark:bg-rose-950/60",
                          isActive: false,
                        },
                        {
                          id: "bmet",
                          tab: "bmet",
                          title: "প্রবাসী কল্যাণ",
                          subtitle: "ও স্মার্ট কার্ড",
                          badge: "আমি প্রবাসী",
                          icon: Globe,
                          iconColor: "text-indigo-600 bg-indigo-50 dark:bg-indigo-950/60",
                          isActive: false,
                        },
                      ].map((seba) => {
                        const Icon = seba.icon;
                        const GOV_MODULE_KEY_MAP: Record<string, string> = {
                          jobs: "govModJobs",
                          education: "govModEducation",
                          prizebond: "govModPrizebond",
                          smart_tools: "govModSmartTools",
                          share_market: "govModShareMarket",
                          tax_bills: "govModTaxBills",
                          health_vaccine: "govModHealthVaccine",
                          nid: "govModNid",
                          brta: "govModBrta",
                          passport: "govModPassport",
                          gd_police: "govModGdPolice",
                          land_mutation: "govModLandMutation",
                          bdris: "govModBdris",
                          public_demanded: "govModPublicDemanded",
                          dncrp: "govModDncrp",
                          bmet: "govModBmet",
                        };
                        const settingKey = GOV_MODULE_KEY_MAP[seba.tab];
                        const isModuleDisabled = settingKey ? !isSectionEnabled(settingKey as any) : false;
                        const isModuleInMaintenance =
                          isModuleDisabled ||
                          Boolean(settings?.maintenanceAffectedModules && settings.maintenanceAffectedModules.includes(seba.tab));

                        return (
                          <Link
                            key={seba.id}
                            href={`/gov-services-${seba.tab}`}
                            onClick={(e) => {
                              if (isModuleInMaintenance) {
                                e.preventDefault();
                                showMaintenanceWarning(
                                  `${seba.title} ${seba.subtitle}`,
                                  "সার্ভার ডাটাবেজ আধুনিকায়ন ও সিস্টেম আপগ্রেডের কাজ চলছে। সাময়িক এই অসুবিধার জন্য আমরা আন্তরিকভাবে দুঃখ প্রকাশ করছি।"
                                );
                              }
                            }}
                            className={`p-2.5 rounded-2xl text-left transition-all duration-200 cursor-pointer relative overflow-hidden group flex flex-col justify-between ${
                              seba.isActive
                                ? "bg-gradient-to-br from-emerald-600 via-teal-600 to-indigo-700 text-white shadow-lg shadow-emerald-700/30 ring-2 ring-emerald-400 scale-[1.02]"
                                : isModuleInMaintenance
                                ? "bg-amber-50/50 dark:bg-amber-950/20 border border-amber-300 dark:border-amber-800 text-zinc-800 dark:text-zinc-200 hover:border-amber-500 hover:shadow-sm"
                                : "bg-white/90 dark:bg-zinc-800/80 hover:bg-emerald-50 dark:hover:bg-zinc-800 border border-emerald-200/70 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 hover:border-emerald-400 hover:shadow-sm hover:-translate-y-0.5"
                            }`}
                          >
                            <div className="flex items-center justify-between gap-1 mb-1.5">
                              <span className={`flex h-7 w-7 items-center justify-center rounded-xl ${seba.isActive ? "bg-white/20 text-white" : isModuleInMaintenance ? "text-amber-600 bg-amber-100 dark:bg-amber-950" : `${seba.iconColor} shadow-2xs`}`}>
                                <Icon className="h-4 w-4" />
                              </span>
                              {seba.isActive ? (
                                <span className="text-[9px] font-black bg-white/25 text-white px-1.5 py-0.2 rounded-full">
                                  সক্রিয়
                                </span>
                              ) : isModuleInMaintenance ? (
                                <span className="text-[9px] font-black text-amber-700 dark:text-amber-300 bg-amber-100 dark:bg-amber-950/70 border border-amber-300 dark:border-amber-800 px-1 py-0.2 rounded-md">
                                  🛠️ আপগ্রেড
                                </span>
                              ) : (
                                <span className="text-[9px] font-bold text-zinc-500 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-850 px-1 py-0.2 rounded-md truncate max-w-[55px]">
                                  {seba.badge}
                                </span>
                              )}
                            </div>
                            <div>
                              <span className={`text-[11px] font-black leading-tight truncate block ${seba.isActive ? "text-white" : "text-zinc-900 dark:text-zinc-100"}`}>
                                {seba.title}
                              </span>
                              <span className={`text-[9px] truncate block mt-0.5 ${seba.isActive ? "text-emerald-100" : isModuleInMaintenance ? "text-amber-600 dark:text-amber-400" : "text-zinc-500 dark:text-zinc-400"}`}>
                                {isModuleInMaintenance ? "আপগ্রেডের কাজ চলছে" : seba.subtitle}
                              </span>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

      </div>
    </div>
  );
}
