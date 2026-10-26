// app/house-rent/page.tsx - Complete Dhaka Area-Wise House Rent, Flat & Bachelor Mess Guide & Budget Calculator
"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  Home,
  Building,
  Building2,
  Users,
  Search,
  MapPin,
  Coins,
  ShieldCheck,
  Zap,
  Droplets,
  Train,
  CheckCircle2,
  AlertTriangle,
  Info,
  SlidersHorizontal,
  Calculator,
  ArrowRight,
  Sparkles,
  PhoneCall,
  FileText,
  Calendar,
  Layers,
} from "lucide-react";
import { toBnDigit } from "@/lib/bangladeshDateHelper";

export interface AreaRentProfile {
  id: string;
  nameBn: string;
  nameEn: string;
  zoneBn: string;
  bachelorSeatBn: string;
  bachelorSeatNum: [number, number];
  subletRoomBn: string;
  subletRoomNum: [number, number];
  family2BhkBn: string;
  family2BhkNum: [number, number];
  family3BhkBn: string;
  family3BhkNum: [number, number];
  serviceChargeBn: string;
  serviceChargeNum: [number, number];
  advanceMonthsBn: string;
  gasStatusBn: string;
  gasType: "pipeline" | "cylinder" | "mixed";
  waterQualityBn: string;
  metroConnectivityBn: string;
  busConnectivityBn: string;
  bachelorFriendlyScoreBn: string;
  highlightsBn: string;
  recommendedForBn: string;
}

export const DHAKA_AREA_RENTS: AreaRentProfile[] = [
  {
    id: "mohammadpur",
    nameBn: "মোহাম্মদপুর (জাপান গার্ডেন ও রিং রোড)",
    nameEn: "Mohammadpur (Japan Garden & Ring Road)",
    zoneBn: "মিরপুর-মোহাম্মদপুর জোন",
    bachelorSeatBn: "৳ ২,৮০০ – ৪,৫০০",
    bachelorSeatNum: [2800, 4500],
    subletRoomBn: "৳ ৫,৫০০ – ৯,৫০০",
    subletRoomNum: [5500, 9500],
    family2BhkBn: "৳ ১৩,০০০ – ২২,০০০",
    family2BhkNum: [13000, 22000],
    family3BhkBn: "৳ ২১,০০০ – ৩৫,০০০",
    family3BhkNum: [21000, 35000],
    serviceChargeBn: "৳ ২,০০০ – ৪,০০০",
    serviceChargeNum: [2000, 4000],
    advanceMonthsBn: "১ – ২ মাসের ভাড়া",
    gasStatusBn: "অধিকাংশ ভবনে পাইপলাইন গ্যাস আছে, কিছু নতুন ভবনে এলপিজি",
    gasType: "mixed",
    waterQualityBn: "ওয়াসা পানি মাঝারি, ফিল্টার বা ফোটানো আবশ্যক",
    metroConnectivityBn: "নিকটস্থ মেট্রো: আগারগাঁও বা ফার্মগেট (রিকশায় ২০-৩০ মিনিট)",
    busConnectivityBn: "জাপান গার্ডেন ও মোহাম্মদপুর বাসস্ট্যান্ড থেকে রাজা সিটি, তরঙ্গ প্লাস, মালঞ্চ, প্রজাপতি",
    bachelorFriendlyScoreBn: "★★★★☆ (ব্যাচেলরদের জন্য খুবই জনপ্রিয়)",
    highlightsBn: "জাপান গার্ডেন সিটি, তাজমহল রোড, বাবর রোড ও রিং রোডে খাবার ও বাজারের দারুণ সুবিধা",
    recommendedForBn: "শিক্ষার্থী, চাকরিজীবী ও মধ্যবিত্ত পরিবার",
  },
  {
    id: "mirpur-10",
    nameBn: "মিরপুর (১০, ১১ ও শেওড়াপাড়া)",
    nameEn: "Mirpur (10, 11 & Shewrapara)",
    zoneBn: "মিরপুর জোন",
    bachelorSeatBn: "৳ ২,৫০০ – ৪,০০০",
    bachelorSeatNum: [2500, 4000],
    subletRoomBn: "৳ ৫,০০০ – ৮,০০০",
    subletRoomNum: [5000, 8000],
    family2BhkBn: "৳ ১১,০০০ – ১৮,০০০",
    family2BhkNum: [11000, 18000],
    family3BhkBn: "৳ ১৮,০০০ – ২৮,০০০",
    family3BhkNum: [18000, 28000],
    serviceChargeBn: "৳ ১,৫০০ – ৩,০০০",
    serviceChargeNum: [1500, 3000],
    advanceMonthsBn: "১ – ২ মাসের ভাড়া",
    gasStatusBn: "দিনের বেলা গ্যাস কিছুটা মৃদু, প্রিপেইড গ্যাস বিল সাশ্রয়ী",
    gasType: "pipeline",
    waterQualityBn: "ওয়াসা সরবরাহ নিয়মিত, ব্যবহারের উপযোগী",
    metroConnectivityBn: "সরাসরি ৩টি মেট্রো স্টেশন (মিরপুর ১০, ১১ ও কাজীপাড়া)",
    busConnectivityBn: "শিকড়, বিহঙ্গ, প্রজাপতি, খাজাবাবা ও বিকল্প সার্ভিসের বিশাল হাব",
    bachelorFriendlyScoreBn: "★★★★★ (ব্যাচেলরদের সেরা পছন্দ)",
    highlightsBn: "মেট্রোরেল সুবিধায় মতিঝিল বা উত্তরার অফিস যাত্রীদের সেরা পছন্দের কম বাজেটের জোন",
    recommendedForBn: "ব্যাচেলর মেস, চাকরিজীবী ও বাজেট সচেতন পরিবার",
  },
  {
    id: "dhanmondi",
    nameBn: "ধানমন্ডি (১৫, ২৭ ও শংকর)",
    nameEn: "Dhanmondi (15, 27 & Shankar)",
    zoneBn: "কেন্দ্রীয় ধানমন্ডি জোন",
    bachelorSeatBn: "৳ ৪,০০০ – ৭,০০০",
    bachelorSeatNum: [4000, 7000],
    subletRoomBn: "৳ ৮,০০০ – ১৪,০০০",
    subletRoomNum: [8000, 14000],
    family2BhkBn: "৳ ২২,০০০ – ৩৫,০০০",
    family2BhkNum: [22000, 35000],
    family3BhkBn: "৳ ৩৫,০০০ – ৬৫,০০০+",
    family3BhkNum: [35000, 65000],
    serviceChargeBn: "৳ ৩,৫০০ – ৮,০০০",
    serviceChargeNum: [3500, 8000],
    advanceMonthsBn: "২ মাসের ভাড়া",
    gasStatusBn: "পাইপলাইন গ্যাস নিয়মিত ও চাপ ভালো",
    gasType: "pipeline",
    waterQualityBn: "ওয়াসা পানির মান ভালো, ডিপ টিউবওয়েল সংযোগ",
    metroConnectivityBn: "নিকটস্থ মেট্রো: শাহবাগ বা কারওয়ান বাজার (রিকশায় ১৫-২০ মিনিট)",
    busConnectivityBn: "২৭ নম্বর বাস, বিকাশ, তরঙ্গ, দীপন ও সিএনজি সহজলভ্য",
    bachelorFriendlyScoreBn: "★★★☆☆ (ফ্যামিলি আধিক্য, শংকর/১৫ নম্বরে ব্যাচেলর মেস মেলে)",
    highlightsBn: "ধানমন্ডি লেক, নামীদামী হাসপাতাল, স্কুল-কলেজ ও শান্ত আবাসিক পরিবেশ",
    recommendedForBn: "উচ্চ-মধ্যবিত্ত পরিবার ও ধানমন্ডি এলাকার শিক্ষার্থী",
  },
  {
    id: "uttara",
    nameBn: "উত্তরা (সেক্টর ১ থেকে ১৪ ও দিয়াবাড়ী)",
    nameEn: "Uttara (Sectors 1-14 & Diabari)",
    zoneBn: "উত্তর ঢাকা জোন",
    bachelorSeatBn: "৳ ৩,০০০ – ৫,৫০০",
    bachelorSeatNum: [3000, 5500],
    subletRoomBn: "৳ ৬,০০০ – ১১,০০০",
    subletRoomNum: [6000, 11000],
    family2BhkBn: "৳ ১৪,০০০ – ২৪,০০০",
    family2BhkNum: [14000, 24000],
    family3BhkBn: "৳ ২২,০০০ – ৪৫,০০০",
    family3BhkNum: [22000, 45000],
    serviceChargeBn: "৳ ২,৫০০ – ৫,০০০",
    serviceChargeNum: [2500, 5000],
    advanceMonthsBn: "১ – ২ মাসের ভাড়া",
    gasStatusBn: "পুরাতন সেক্টরে পাইপলাইন, নতুন সেক্টর ও দিয়াবাড়ীতে সিলিন্ডার",
    gasType: "mixed",
    waterQualityBn: "ওয়াসা পানির মান পরিচ্ছন্ন ও সুপেয়",
    metroConnectivityBn: "মেট্রোরেল টার্মিনাস (উত্তরা উত্তর, সেন্টার ও দক্ষিণ স্টেশন)",
    busConnectivityBn: "রাইদা, আজমিরী, প্রভাতী, অনাবিল ও বিমানবন্দর বাস হাব",
    bachelorFriendlyScoreBn: "★★★★☆ (সেক্টর ১০, ১১, ১২-তে প্রচুর মেস ও হোস্টেল)",
    highlightsBn: "খোলামেলা চওড়া রাস্তাঘাট, দিয়াবাড়ী কাশবনের নির্মল হাওয়া ও বিমানবন্দর নৈকট্য",
    recommendedForBn: "এয়ারপোর্ট কর্মী, আইটি প্রফেশনাল ও শান্তিময় পরিবার",
  },
  {
    id: "bashundhara",
    nameBn: "বসুন্ধরা আবাসিক এলাকা (ব্লক এ থেকে এম)",
    nameEn: "Bashundhara R/A (Blocks A-M)",
    zoneBn: "পূর্ব ঢাকা জোন",
    bachelorSeatBn: "৳ ৩,৫০০ – ৬,৫০০",
    bachelorSeatNum: [3500, 6500],
    subletRoomBn: "৳ ৭,০০০ – ১২,৫০০",
    subletRoomNum: [7000, 12500],
    family2BhkBn: "৳ ১৮,০০০ – ২৮,০০০",
    family2BhkNum: [18000, 28000],
    family3BhkBn: "৳ ২৮,০০০ – ৫৫,০০০",
    family3BhkNum: [28000, 55000],
    serviceChargeBn: "৳ ৩,০০০ – ৬,০০০",
    serviceChargeNum: [3000, 6000],
    advanceMonthsBn: "২ মাসের ভাড়া",
    gasStatusBn: "অধিকাংশ নতুন ভবনে সিলিন্ডার বা সেন্ট্রাল এলপিজি",
    gasType: "cylinder",
    waterQualityBn: "বসুন্ধরা নিজস্ব ডিপ টিউবওয়েল পানি, অত্যন্ত পরিষ্কার",
    metroConnectivityBn: "নিকটস্থ মেট্রো: কুড়িল বিশ্বরোড থেকে আগারগাঁও/উত্তরা লিংক",
    busConnectivityBn: "বসুন্ধরা গেট থেকে রাইদা, অনাবিল, তুরাগ, প্রজাপতি",
    bachelorFriendlyScoreBn: "★★★★★ (এনএসইউ, আইইউবি ও এআইইউবি শিক্ষার্থীদের সেরা হাব)",
    highlightsBn: "অত্যন্ত কঠোর প্রাইভেট সিকিউরিটি, নিরিবিলি পরিবেশ ও আধুনিক স্থাপত্য",
    recommendedForBn: "বিশ্ববিদ্যালয় শিক্ষার্থী ও আধুনিক পরিবার",
  },
  {
    id: "gulshan-banani",
    nameBn: "গুলশান ও বনানী",
    nameEn: "Gulshan & Banani",
    zoneBn: "কর্পোরেট ডিপ্লোম্যাটিক জোন",
    bachelorSeatBn: "৳ ৬,০০০ – ১২,০০০",
    bachelorSeatNum: [6000, 12000],
    subletRoomBn: "৳ ১২,০০০ – ২৫,০০০",
    subletRoomNum: [12000, 25000],
    family2BhkBn: "৳ ৩৫,০০০ – ৭০,০০০",
    family2BhkNum: [35000, 70000],
    family3BhkBn: "৳ ৬০,০০০ – ১,৫০,০০০+",
    family3BhkNum: [6000, 150000],
    serviceChargeBn: "৳ ৬,০০০ – ১৫,০০০+",
    serviceChargeNum: [6000, 15000],
    advanceMonthsBn: "২ – ৩ মাসের ভাড়া",
    gasStatusBn: "পাইপলাইন ও সেন্ট্রাল এলপিজি সম্পূর্ণ নিরবচ্ছিন্ন",
    gasType: "pipeline",
    waterQualityBn: "উচ্চমানের ডিপ টিউবওয়েল ফিল্টার্ড পানি",
    metroConnectivityBn: "নিকটস্থ স্টেশন: বনানী ফ্লাইওভার লিংক বা মহাখালী মেট্রো পয়েন্ট",
    busConnectivityBn: "ঢাকা চাকা ও গুলশান-বনানী স্পেশাল এসি বাস",
    bachelorFriendlyScoreBn: "★★☆☆☆ (উচ্চ বাজেট আবশ্যক, কর্পোরেট ব্যাচেলর উপযোগী)",
    highlightsBn: "আন্তর্জাতিক মানের রেস্টুরেন্ট, কূটনৈতিক মিশন ও প্রিমিয়াম লাইফস্টাইল",
    recommendedForBn: "কর্পোরেট এক্সিকিউটিভ, বিদেশি নাগরিক ও অভিজাত পরিবার",
  },
  {
    id: "badda-banasree",
    nameBn: "বাড্ডা, আফতাবনগর ও বনশ্রী",
    nameEn: "Badda, Aftabnagar & Banasree",
    zoneBn: "রামপুরা-বাড্ডা জোন",
    bachelorSeatBn: "৳ ২,৫০০ – ৪,০০০",
    bachelorSeatNum: [2500, 4000],
    subletRoomBn: "৳ ৫,০০০ – ৮,৫০০",
    subletRoomNum: [5000, 8500],
    family2BhkBn: "৳ ১২,০০০ – ১৯,০০০",
    family2BhkNum: [12000, 19000],
    family3BhkBn: "৳ ১৮,০০০ – ৩০,০০০",
    family3BhkNum: [18000, 30000],
    serviceChargeBn: "৳ ১,৮০০ – ৩,৫০০",
    serviceChargeNum: [1800, 3500],
    advanceMonthsBn: "১ – ২ মাসের ভাড়া",
    gasStatusBn: "বনশ্রীতে পাইপলাইন গ্যাস, আফতাবনগরের নতুন ভবনে সিলিন্ডার",
    gasType: "mixed",
    waterQualityBn: "ওয়াসা পানি নিয়মিত, আফতাবনগরে পানি ফ্রেশ",
    metroConnectivityBn: "নিকটস্থ মেট্রো: রামপুরা/হাতিরঝিল ওয়াটার ট্যাক্সি লিংক",
    busConnectivityBn: "রাইদা, অনাবিল, ভিক্টর ও তরঙ্গ প্লাস",
    bachelorFriendlyScoreBn: "★★★★☆ (ইস্ট ওয়েস্ট বিশ্ববিদ্যালয় শিক্ষার্থীদের মেস জোন)",
    highlightsBn: "হাতিরঝিলের কাছাকাছি মনোরম সান্ধ্য ভ্রমণ ও দ্রুত যোগাযোগের সুবিধা",
    recommendedForBn: "ইস্ট ওয়েস্ট শিক্ষার্থী, আইটি কর্মী ও মধ্যবিত্ত পরিবার",
  },
  {
    id: "farmgate-tejgaon",
    nameBn: "ফার্মগেট, তেজগাঁও ও মণিপুরিপাড়া",
    nameEn: "Farmgate, Tejgaon & Manipuri Para",
    zoneBn: "কেন্দ্রীয় সংযোগ জোন",
    bachelorSeatBn: "৳ ৩,০০০ – ৫,০০০",
    bachelorSeatNum: [3000, 5000],
    subletRoomBn: "৳ ৬,০০০ – ১০,০০০",
    subletRoomNum: [6000, 10000],
    family2BhkBn: "৳ ১৫,০০০ – ২৪,০০০",
    family2BhkNum: [15000, 24000],
    family3BhkBn: "৳ ২৫,০০০ – ৪২,০০০",
    family3BhkNum: [25000, 42000],
    serviceChargeBn: "৳ ২,০০০ – ৪,৫০০",
    serviceChargeNum: [2000, 4500],
    advanceMonthsBn: "১ – ২ মাসের ভাড়া",
    gasStatusBn: "পাইপলাইন গ্যাস নিয়মিত",
    gasType: "pipeline",
    waterQualityBn: "ওয়াসা পানি নিয়মিত",
    metroConnectivityBn: "সরাসরি ফার্মগেট ও বিজয় সরণি মেট্রো স্টেশন",
    busConnectivityBn: "ঢাকার প্রায় ৯০% লোকাল বাসের সংযোগ পয়েন্ট",
    bachelorFriendlyScoreBn: "★★★★★ (কোচিং ও জব প্রিপারেশনের রাজধানী)",
    highlightsBn: "মেট্রোরেল স্টেশন, মেডিকেল ও বিসিএস কোচিংয়ের প্রাণকেন্দ্র",
    recommendedForBn: "জব সিকার, শিক্ষার্থী ও কেন্দ্রস্থলে অফিস করা চাকরিজীবী",
  },
  {
    id: "old-dhaka",
    nameBn: "পুরান ঢাকা (লালবাগ, ওয়ারী ও সূত্রাপুর)",
    nameEn: "Old Dhaka (Lalbagh, Wari & Sutrapur)",
    zoneBn: "ঐতিহাসিক দক্ষিণ ঢাকা জোন",
    bachelorSeatBn: "৳ ২,২০০ – ৩,৮০০",
    bachelorSeatNum: [2200, 3800],
    subletRoomBn: "৳ ৪,৫০০ – ৭,৫০০",
    subletRoomNum: [4500, 7500],
    family2BhkBn: "৳ ১০,০০০ – ১৭,০০০",
    family2BhkNum: [10000, 17000],
    family3BhkBn: "৳ ১৬,০০০ – ২৮,০০০",
    family3BhkNum: [16000, 28000],
    serviceChargeBn: "৳ ১,২০০ – ২,৫০০",
    serviceChargeNum: [1200, 2500],
    advanceMonthsBn: "১ – ২ মাসের ভাড়া",
    gasStatusBn: "অধিকাংশ জায়গায় পাইপলাইন গ্যাস, কিছু গলিতে প্রেসার কম থাকে",
    gasType: "pipeline",
    waterQualityBn: "ওয়াসা পানি গভীর টিউবওয়েল মিশ্রিত",
    metroConnectivityBn: "নিকটস্থ মেট্রো: ঢাকা বিশ্ববিদ্যালয় বা সচিবালয় স্টেশন",
    busConnectivityBn: "আজমিরী, সুপ্রভাত, সদরঘাট লোকাল বাস ও রিকশা",
    bachelorFriendlyScoreBn: "★★★★☆ (জগন্নাথ বিশ্ববিদ্যালয় ও বুয়েট শিক্ষার্থীদের মেস হাব)",
    highlightsBn: "সুলভ কাঁচাবাজার, বিখ্যাত সুস্বাদু ঐতিহ্যবাহী খাবার ও আন্তরিক আতিথেয়তা",
    recommendedForBn: "জবি/বুয়েট/ঢামেক শিক্ষার্থী, ব্যবসায়ী ও আদি ঢাকাবাসী",
  },
  {
    id: "malibagh-mouchak",
    nameBn: "মালিবাগ, মৌচাক ও শান্তিনগর",
    nameEn: "Malibagh, Mouchak & Shantinagar",
    zoneBn: "কেন্দ্রীয় বাণিজ্যিক-আবাসিক জোন",
    bachelorSeatBn: "৳ ৩,২০০ – ৫,০০০",
    bachelorSeatNum: [3200, 5000],
    subletRoomBn: "৳ ৬,৫০০ – ১০,৫০০",
    subletRoomNum: [6500, 10500],
    family2BhkBn: "৳ ১৫,০০০ – ২৫,০০০",
    family2BhkNum: [15000, 25000],
    family3BhkBn: "৳ ২৫,০০০ – ৪২,০০০",
    family3BhkNum: [25000, 42000],
    serviceChargeBn: "৳ ২,২০০ – ৪,৫০০",
    serviceChargeNum: [2200, 4500],
    advanceMonthsBn: "১ – ২ মাসের ভাড়া",
    gasStatusBn: "পাইপলাইন গ্যাস নিয়মিত পাওয়া যায়",
    gasType: "pipeline",
    waterQualityBn: "ওয়াসা সরবরাহ স্বাভাবিক",
    metroConnectivityBn: "নিকটস্থ মেট্রো: মতিঝিল বা সচিবালয় স্টেশন (রিকশায় ১০-১৫ মিনিট)",
    busConnectivityBn: "গাজীপুর, সায়েদাবাদ, মিরপুর ও ধানমন্ডিগামী সকল বাসের স্টপেজ",
    bachelorFriendlyScoreBn: "★★★★☆ (মতিঝিল ব্যাংক পাড়া ও শান্তিনগরের চাকরিজীবীদের হাব)",
    highlightsBn: "মৌচাক মার্কেট, ফরচুন শপিং মল ও শান্তিনগরের দুর্দান্ত শপিং ও কানেক্টিভিটি",
    recommendedForBn: "ব্যাংক কর্মকর্তা, মতিঝিল অফিসের চাকরিজীবী ও পরিবার",
  },
];

export default function HouseRentPage() {
  const [selectedAreaId, setSelectedAreaId] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<"directory" | "calculator" | "cims_rules">("directory");

  // Calculator State
  const [calcArea, setCalcArea] = useState<string>("mohammadpur");
  const [calcFlatType, setCalcFlatType] = useState<"bachelor" | "sublet" | "2bhk" | "3bhk">("2bhk");
  const [calcIncludeUtilities, setCalcIncludeUtilities] = useState<boolean>(true);

  const filteredAreas = useMemo(() => {
    return DHAKA_AREA_RENTS.filter((area) => {
      if (selectedAreaId !== "all" && area.id !== selectedAreaId) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const pool = (
          area.nameBn +
          " " +
          area.nameEn +
          " " +
          area.zoneBn +
          " " +
          area.highlightsBn +
          " " +
          area.recommendedForBn
        ).toLowerCase();
        return pool.includes(q);
      }
      return true;
    });
  }, [selectedAreaId, searchQuery]);

  // Calculated Budget Details
  const selectedCalcAreaObj = useMemo(() => {
    return DHAKA_AREA_RENTS.find((a) => a.id === calcArea) || DHAKA_AREA_RENTS[0];
  }, [calcArea]);

  const calculatedBudget = useMemo(() => {
    let baseMin = 0;
    let baseMax = 0;
    let label = "";

    switch (calcFlatType) {
      case "bachelor":
        baseMin = selectedCalcAreaObj.bachelorSeatNum[0];
        baseMax = selectedCalcAreaObj.bachelorSeatNum[1];
        label = "১টি ব্যাচেলর সিট";
        break;
      case "sublet":
        baseMin = selectedCalcAreaObj.subletRoomNum[0];
        baseMax = selectedCalcAreaObj.subletRoomNum[1];
        label = "১টি সাবলেট সিঙ্গেল রুম";
        break;
      case "2bhk":
        baseMin = selectedCalcAreaObj.family2BhkNum[0];
        baseMax = selectedCalcAreaObj.family2BhkNum[1];
        label = "২ বেডরুম ফ্যামিলি ফ্ল্যাট";
        break;
      case "3bhk":
        baseMin = selectedCalcAreaObj.family3BhkNum[0];
        baseMax = selectedCalcAreaObj.family3BhkNum[1];
        label = "৩ বেডরুম ফ্যামিলি ফ্ল্যাট";
        break;
    }

    const svcMin = calcFlatType === "bachelor" ? 500 : selectedCalcAreaObj.serviceChargeNum[0];
    const svcMax = calcFlatType === "bachelor" ? 1000 : selectedCalcAreaObj.serviceChargeNum[1];

    const utilMin = calcIncludeUtilities ? (calcFlatType === "bachelor" ? 600 : 1800) : 0;
    const utilMax = calcIncludeUtilities ? (calcFlatType === "bachelor" ? 1200 : 3500) : 0;

    const totalMin = baseMin + svcMin + utilMin;
    const totalMax = baseMax + svcMax + utilMax;

    return {
      label,
      baseMin,
      baseMax,
      svcMin,
      svcMax,
      utilMin,
      utilMax,
      totalMin,
      totalMax,
      advanceSuggested: `৳ ${toBnDigit(baseMin * 1.5)} – ${toBnDigit(baseMax * 2)} (১-২ মাসের অগ্রিম)`,
    };
  }, [selectedCalcAreaObj, calcFlatType, calcIncludeUtilities]);

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 pb-20">
      {/* Top Hero Banner */}
      <section className="bg-gradient-to-b from-emerald-950 via-teal-950 to-zinc-950 text-white pt-8 pb-12 px-4 sm:px-6 lg:px-8 border-b border-emerald-500/20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#34d399_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
        <div className="mx-auto max-w-5xl space-y-4 text-center relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/20 border border-emerald-400/30 px-4 py-1 text-xs font-black text-emerald-300 backdrop-blur-md">
            <span>🏠</span>
            <span>ঢাকা এরিয়া-ভিত্তিক বাসা ও ফ্ল্যাট ভাড়া নির্দেশিকা ২০২৬</span>
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight font-sans text-white">
            ঢাকায় কোন এলাকায় বাসা ভাড়া কত?
          </h1>

          <p className="text-xs sm:text-sm text-emerald-100/90 max-w-2xl mx-auto font-normal leading-relaxed">
            মোহাম্মদপুর, ধানমন্ডি, মিরপুর, উত্তরা, বসুন্ধরা ও পুরান ঢাকাসহ প্রধান এলাকাগুলোর ব্যাচেলর সিট, সাবলেট এবং ২/৩ রুমের ফ্যামিলি ফ্ল্যাট ভাড়া, গ্যাস-পানির অবস্থা ও মাসিক বাজেট এক ক্লিকেই জানুন।
          </p>

          {/* Navigation Mode Tabs */}
          <div className="flex items-center justify-center gap-2 pt-2 flex-wrap">
            <button
              onClick={() => setActiveTab("directory")}
              className={`px-4 py-2 rounded-2xl text-xs font-black transition-all cursor-pointer flex items-center gap-1.5 ${
                activeTab === "directory"
                  ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/30 scale-105"
                  : "bg-white/10 text-emerald-100 hover:bg-white/20 border border-white/10"
              }`}
            >
              <Building2 className="h-4 w-4" />
              <span>এরিয়া-ভিত্তিক ভাড়ার তালিকা</span>
            </button>

            <button
              onClick={() => setActiveTab("calculator")}
              className={`px-4 py-2 rounded-2xl text-xs font-black transition-all cursor-pointer flex items-center gap-1.5 ${
                activeTab === "calculator"
                  ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/30 scale-105"
                  : "bg-white/10 text-emerald-100 hover:bg-white/20 border border-white/10"
              }`}
            >
              <Calculator className="h-4 w-4" />
              <span>মাসিক বাজেট ক্যালকুলেটর</span>
            </button>

            <button
              onClick={() => setActiveTab("cims_rules")}
              className={`px-4 py-2 rounded-2xl text-xs font-black transition-all cursor-pointer flex items-center gap-1.5 ${
                activeTab === "cims_rules"
                  ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/30 scale-105"
                  : "bg-white/10 text-emerald-100 hover:bg-white/20 border border-white/10"
              }`}
            >
              <FileText className="h-4 w-4" />
              <span>DMP সিআইএমএস ও চুক্তিপত্র সহায়িকা</span>
            </button>
          </div>
        </div>
      </section>

      {/* Main Container */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-6">
        {/* ========================================================= */}
        {/* TAB 1: AREA-WISE RENT DIRECTORY */}
        {/* ========================================================= */}
        {activeTab === "directory" && (
          <div className="space-y-6">
            {/* Search & Area Filter Bar */}
            <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 shadow-sm flex flex-col sm:flex-row items-center gap-3">
              <div className="relative flex-1 w-full">
                <Search className="absolute left-3.5 top-3 h-4 w-4 text-zinc-400" />
                <input
                  type="text"
                  placeholder="এলাকা লিখে খুঁজুন (যেমন: মোহাম্মদপুর, ধানমন্ডি, মিরপুর, জাপান গার্ডেন, উত্তরা)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-xs font-bold text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              {/* Area Quick Selector */}
              <select
                value={selectedAreaId}
                onChange={(e) => setSelectedAreaId(e.target.value)}
                className="w-full sm:w-auto px-4 py-2.5 rounded-2xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-xs font-bold text-zinc-900 dark:text-zinc-100 focus:outline-none cursor-pointer"
              >
                <option value="all">-- ঢাকার সকল প্রধান এলাকা ({DHAKA_AREA_RENTS.length}টি) --</option>
                {DHAKA_AREA_RENTS.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.nameBn}
                  </option>
                ))}
              </select>
            </div>

            {/* Area Rent Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {filteredAreas.map((area) => (
                <div
                  key={area.id}
                  className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 sm:p-6 shadow-sm hover:shadow-xl transition-all duration-300 space-y-4 relative overflow-hidden"
                >
                  <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-emerald-500 via-teal-400 to-sky-500" />

                  {/* Header */}
                  <div className="flex items-start justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
                    <div>
                      <span className="text-[10px] font-black uppercase text-emerald-600 dark:text-emerald-400 tracking-wider">
                        {area.zoneBn}
                      </span>
                      <h3 className="text-lg sm:text-xl font-black text-zinc-900 dark:text-white flex items-center gap-1.5 mt-0.5">
                        <span>📍 {area.nameBn}</span>
                      </h3>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 line-clamp-1 font-medium">
                        {area.highlightsBn}
                      </p>
                    </div>

                    <span className="text-[11px] font-bold text-sky-700 dark:text-sky-300 bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800 px-2.5 py-1 rounded-xl shrink-0">
                      অগ্রিম: {area.advanceMonthsBn}
                    </span>
                  </div>

                  {/* Pricing Matrix 4-Tier */}
                  <div className="grid grid-cols-2 gap-2.5 text-xs">
                    {/* 1. Bachelor Seat */}
                    <div className="p-3 rounded-2xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/60 dark:border-amber-900/40 space-y-1">
                      <div className="flex items-center justify-between text-[11px] font-bold text-amber-800 dark:text-amber-300">
                        <span>🎓 ব্যাচেলর সিট</span>
                      </div>
                      <p className="text-sm font-black font-mono text-zinc-900 dark:text-white">
                        {area.bachelorSeatBn}
                      </p>
                      <p className="text-[10px] text-zinc-500 dark:text-zinc-400">প্রতি সিট / মেস</p>
                    </div>

                    {/* 2. Sublet */}
                    <div className="p-3 rounded-2xl bg-sky-50/70 dark:bg-sky-950/30 border border-sky-200/60 dark:border-sky-900/40 space-y-1">
                      <div className="flex items-center justify-between text-[11px] font-bold text-sky-800 dark:text-sky-300">
                        <span>🚪 সাবলেট ১ রুম</span>
                      </div>
                      <p className="text-sm font-black font-mono text-zinc-900 dark:text-white">
                        {area.subletRoomBn}
                      </p>
                      <p className="text-[10px] text-zinc-500 dark:text-zinc-400">১ রুম (বাথরুমসহ)</p>
                    </div>

                    {/* 3. 2-BHK Family */}
                    <div className="p-3 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200/60 dark:border-emerald-900/40 space-y-1">
                      <div className="flex items-center justify-between text-[11px] font-bold text-emerald-800 dark:text-emerald-300">
                        <span>🏠 ফ্যামিলি ২ রুম</span>
                      </div>
                      <p className="text-sm font-black font-mono text-zinc-900 dark:text-white">
                        {area.family2BhkBn}
                      </p>
                      <p className="text-[10px] text-zinc-500 dark:text-zinc-400">২ বেড + ড্রয়িং ডাইনিং</p>
                    </div>

                    {/* 4. 3-BHK Family */}
                    <div className="p-3 rounded-2xl bg-purple-50/70 dark:bg-purple-950/30 border border-purple-200/60 dark:border-purple-900/40 space-y-1">
                      <div className="flex items-center justify-between text-[11px] font-bold text-purple-800 dark:text-purple-300">
                        <span>🏰 ফ্যামিলি ৩ রুম</span>
                      </div>
                      <p className="text-sm font-black font-mono text-zinc-900 dark:text-white">
                        {area.family3BhkBn}
                      </p>
                      <p className="text-[10px] text-zinc-500 dark:text-zinc-400">৩ বেড + লিফট জেনারেটর</p>
                    </div>
                  </div>

                  {/* Utilities & Livability Features */}
                  <div className="space-y-1.5 text-xs text-zinc-600 dark:text-zinc-300 pt-2 border-t border-zinc-100 dark:border-zinc-800">
                    <div className="flex items-start gap-2">
                      <Zap className="h-3.5 w-3.5 text-amber-500 shrink-0 mt-0.5" />
                      <span><strong>গ্যাস সরবরাহ:</strong> {area.gasStatusBn}</span>
                    </div>

                    <div className="flex items-start gap-2">
                      <Droplets className="h-3.5 w-3.5 text-sky-500 shrink-0 mt-0.5" />
                      <span><strong>ওয়াসা পানি:</strong> {area.waterQualityBn}</span>
                    </div>

                    <div className="flex items-start gap-2">
                      <Train className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span><strong>মেট্রো ও বাস:</strong> {area.metroConnectivityBn} • {area.busConnectivityBn}</span>
                    </div>

                    <div className="flex items-start gap-2">
                      <Coins className="h-3.5 w-3.5 text-indigo-500 shrink-0 mt-0.5" />
                      <span><strong>বিল্ডিং সার্ভিস চার্জ:</strong> {area.serviceChargeBn} / মাস (লিফট, সিকিউরিটি, জেনারেটর)</span>
                    </div>
                  </div>

                  {/* Footer Badge & Quick Action */}
                  <div className="flex items-center justify-between pt-2 border-t border-zinc-100 dark:border-zinc-800 text-xs">
                    <span className="text-[11px] text-emerald-700 dark:text-emerald-400 font-bold">
                      👥 যাদের জন্য সেরা: {area.recommendedForBn}
                    </span>

                    <button
                      onClick={() => {
                        setCalcArea(area.id);
                        setActiveTab("calculator");
                      }}
                      className="inline-flex items-center gap-1 font-black text-emerald-600 dark:text-emerald-400 hover:underline cursor-pointer"
                    >
                      <span>বাজেট হিসাব করুন</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 2: INTERACTIVE BUDGET CALCULATOR */}
        {/* ========================================================= */}
        {activeTab === "calculator" && (
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8 shadow-xl space-y-6">
              <div className="border-b border-zinc-100 dark:border-zinc-800 pb-4">
                <div className="inline-flex items-center gap-1.5 text-xs font-black text-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 px-3 py-1 rounded-full mb-1">
                  <Calculator className="h-3.5 w-3.5" />
                  <span>স্মার্ট বাসা ভাড়া ক্যালকুলেটর</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-white">
                  মাসিক সম্ভাব্য মোট খরচ ও অগ্রিম জামানত হিসাব করুন
                </h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                  ঢাকার যেকোনো এলাকা ও বাসা টাইপ নির্বাচন করে সার্ভিস চার্জ ও ইউটিলিটিসহ মোট খরচের আনুমানিক ধারণা নিন।
                </p>
              </div>

              {/* Selector Controls */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* 1. Area */}
                <div className="space-y-1.5">
                  <label className="text-xs font-black text-zinc-700 dark:text-zinc-300">
                    এলাকা নির্বাচন করুন:
                  </label>
                  <select
                    value={calcArea}
                    onChange={(e) => setCalcArea(e.target.value)}
                    className="w-full p-3 rounded-2xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-xs font-bold text-zinc-900 dark:text-zinc-100 cursor-pointer"
                  >
                    {DHAKA_AREA_RENTS.map((a) => (
                      <option key={a.id} value={a.id}>
                        {a.nameBn}
                      </option>
                    ))}
                  </select>
                </div>

                {/* 2. Flat Type */}
                <div className="space-y-1.5">
                  <label className="text-xs font-black text-zinc-700 dark:text-zinc-300">
                    বাসার ধরণ (Flat Type):
                  </label>
                  <select
                    value={calcFlatType}
                    onChange={(e) => setCalcFlatType(e.target.value as any)}
                    className="w-full p-3 rounded-2xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-xs font-bold text-zinc-900 dark:text-zinc-100 cursor-pointer"
                  >
                    <option value="bachelor">🎓 ব্যাচেলর সিট / মেস</option>
                    <option value="sublet">🚪 সাবলেট ১ রুম</option>
                    <option value="2bhk">🏠 ২ বেডরুম ফ্যামিলি ফ্ল্যাট</option>
                    <option value="3bhk">🏰 ৩ বেডরুম ফ্যামিলি ফ্ল্যাট</option>
                  </select>
                </div>
              </div>

              {/* Include Utilities Checkbox */}
              <label className="flex items-center gap-2 text-xs font-bold text-zinc-700 dark:text-zinc-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={calcIncludeUtilities}
                  onChange={(e) => setCalcIncludeUtilities(e.target.checked)}
                  className="rounded text-emerald-600 focus:ring-emerald-500 h-4 w-4"
                />
                <span>বিদ্যুৎ, গ্যাস, পানি ও ময়লা বিলের আনুমানিক খরচ যুক্ত করুন</span>
              </label>

              {/* Calculation Summary Box */}
              <div className="rounded-3xl bg-gradient-to-br from-emerald-500/10 via-teal-500/5 to-transparent border border-emerald-500/30 p-6 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-emerald-500/20 pb-3">
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                      হিসাবকৃত ফলাফল: {selectedCalcAreaObj.nameBn}
                    </span>
                    <h4 className="text-lg font-black text-zinc-900 dark:text-white">
                      {calculatedBudget.label}
                    </h4>
                  </div>

                  <div className="text-right">
                    <span className="text-xs text-zinc-500 block">মোট মাসিক সম্ভাব্য বাজেট:</span>
                    <span className="text-xl sm:text-2xl font-black font-mono text-emerald-600 dark:text-emerald-400">
                      ৳ {toBnDigit(calculatedBudget.totalMin)} – {toBnDigit(calculatedBudget.totalMax)}
                    </span>
                  </div>
                </div>

                {/* Breakdown List */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div className="p-3 rounded-2xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700">
                    <span className="text-zinc-500 block">মূল বাসা ভাড়া:</span>
                    <strong className="text-sm font-mono text-zinc-900 dark:text-white">
                      ৳ {toBnDigit(calculatedBudget.baseMin)} – {toBnDigit(calculatedBudget.baseMax)}
                    </strong>
                  </div>

                  <div className="p-3 rounded-2xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700">
                    <span className="text-zinc-500 block">সার্ভিস চার্জ (লিফট/গার্ড):</span>
                    <strong className="text-sm font-mono text-zinc-900 dark:text-white">
                      ৳ {toBnDigit(calculatedBudget.svcMin)} – {toBnDigit(calculatedBudget.svcMax)}
                    </strong>
                  </div>

                  <div className="p-3 rounded-2xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700">
                    <span className="text-zinc-500 block">ইউটিলিটি বিল (গ্যাস/বিদ্যুৎ):</span>
                    <strong className="text-sm font-mono text-zinc-900 dark:text-white">
                      ৳ {toBnDigit(calculatedBudget.utilMin)} – {toBnDigit(calculatedBudget.utilMax)}
                    </strong>
                  </div>
                </div>

                {/* Advance Security Notice */}
                <div className="rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 p-3 text-xs text-amber-900 dark:text-amber-200 flex items-center justify-between">
                  <span><strong>💰 প্রস্তাবিত অগ্রিম জামানত (Advance):</strong> সাধারণত বাড়িওয়ালারা {calculatedBudget.advanceSuggested} চেয়ে থাকেন।</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 3: DMP CIMS & TENANT LEGAL RULES */}
        {/* ========================================================= */}
        {activeTab === "cims_rules" && (
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8 shadow-xl space-y-5">
              <div className="border-b border-zinc-100 dark:border-zinc-800 pb-4">
                <span className="text-xs font-black text-rose-600 bg-rose-50 dark:bg-rose-950/60 px-3 py-1 rounded-full">
                  আইন ও নিরাপত্তা নির্দেশিকা
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-white mt-1">
                  ঢাকা মেট্রোপলিটন পুলিশ (DMP) সিটিজেন ইনফরমেশন ও ভাড়াটিয়া সুরক্ষা নীতিমালা
                </h3>
              </div>

              <div className="space-y-4 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 space-y-2">
                  <h4 className="font-bold text-zinc-900 dark:text-white text-sm flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    <span>১. সিআইএমএস (CIMS) ফরম পূরণ বাধ্যতামূলক:</span>
                  </h4>
                  <p>
                    ঢাকায় যেকোনো ভাড়া বাসায় ওঠার পর সংশ্লিষ্ট থানার <strong>Citizen Information Management System (CIMS)</strong> সফটওয়্যারে জাতীয় পরিচয়পত্র (NID), ছবি ও পারিবারিক তথ্য প্রদান করে ফরম জমা দেওয়া আইনত বাধ্যতামূলক। এতে কোনো ঝামেলা ছাড়াই ভাড়াটিয়ার নাগরিক নিরাপত্তা নিশ্চিত হয়।
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 space-y-2">
                  <h4 className="font-bold text-zinc-900 dark:text-white text-sm flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    <span>২. লিখিত চুক্তিপত্র ও নোটিশ পিরিয়ড:</span>
                  </h4>
                  <p>
                    বাড়িভাড়া নিয়ন্ত্রণ আইন ১৯৯১ অনুযায়ী ৩০০ টাকার নন-জুডিশিয়াল স্ট্যাম্পে বাড়িওয়ালা ও ভাড়াটিয়ার মধ্যে লিখিত চুক্তিপত্র থাকা আবশ্যক। বাসা ছাড়ার বা ছাড়ানোর ক্ষেত্রে <strong>কমপক্ষে ১ মাস আগে</strong> লিখিত নোটিশ প্রদান করতে হয়।
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 space-y-2">
                  <h4 className="font-bold text-zinc-900 dark:text-white text-sm flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    <span>৩. অগ্রিম জামানত ও ভাড়া প্রাপ্তির রসিদ:</span>
                  </h4>
                  <p>
                    আইন অনুযায়ী ১ মাসের বেশি অগ্রিম ভাড়া দাবি করা অনুচিত, তবে ঢাকার প্রচলিত সংস্কৃতিতে ১ থেকে ২ মাসের ভাড়া জামানত রাখা হয়। প্রতি মাসে ভাড়া পরিশোধের পর বাড়িওয়ালার কাছ থেকে স্বাক্ষরযুক্ত মানি রিসিট গ্রহণ করা উচিত।
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
