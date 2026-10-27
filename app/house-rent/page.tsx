// app/house-rent/page.tsx - Complete Dhaka Area & Sub-Area House Rent, Flat, Sublet & Bachelor Mess Guide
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
  ChevronRight,
  ChevronDown,
  X,
  Star,
  Flame,
  Key,
  Compass,
  Bus,
  Check,
} from "lucide-react";
import { toBnDigit } from "@/lib/bangladeshDateHelper";

export interface SubAreaProfile {
  id: string;
  nameBn: string;
  nameEn: string;
  highlightTag: string;
  descriptionBn: string;
  family2BhkBn: string;
  family3BhkBn: string;
  subletRoomBn: string;
  bachelorSeatBn: string;
  serviceChargeBn: string;
  gasStatusBn: string;
  gasType: "pipeline" | "cylinder" | "central" | "mixed";
  bachelorAllowed: boolean;
  bachelorNoteBn: string;
  tags: string[];
  prosBn: string[];
  consBn: string[];
}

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
  isMetroCorridor: boolean;
  isBachelorFriendly: boolean;
  isAffordable: boolean;
  subAreas: SubAreaProfile[];
}

export const DHAKA_AREA_RENTS: AreaRentProfile[] = [
  // 1. MOHAMMADPUR
  {
    id: "mohammadpur",
    nameBn: "মোহাম্মদপুর",
    nameEn: "Mohammadpur",
    zoneBn: "মিরপুর-মোহাম্মদপুর জোন",
    bachelorSeatBn: "৳ ২,৮০০ – ৪,৫০০",
    bachelorSeatNum: [2800, 4500],
    subletRoomBn: "৳ ৫,৫০০ – ৯,৫০০",
    subletRoomNum: [5500, 9500],
    family2BhkBn: "৳ ১৩,০০০ – ২২,০০০",
    family2BhkNum: [13000, 22000],
    family3BhkBn: "৳ ২১,০০০ – ৩৫,০০০",
    family3BhkNum: [21000, 35000],
    serviceChargeBn: "৳ ২,০০০ – ৫,০০০",
    serviceChargeNum: [2000, 5000],
    advanceMonthsBn: "১ – ২ মাসের ভাড়া",
    gasStatusBn: "অধিকাংশ এলাকায় পাইপলাইন গ্যাস, বসিলা ও নতুন ভবনে এলপিজি সিলিন্ডার",
    gasType: "mixed",
    waterQualityBn: "ওয়াসা পানি সরবরাহ নিয়মিত, ডিপ টিউবওয়েল মিশ্রিত",
    metroConnectivityBn: "নিকটস্থ মেট্রো: আগারগাঁও বা ফার্মগেট স্টেশন (রিকশায় ১৫-২৫ মিনিট)",
    busConnectivityBn: "জাপান গার্ডেন ও মোহাম্মদপুর বাসস্ট্যান্ড থেকে রাজা সিটি, তরঙ্গ প্লাস, মালঞ্চ, মৈত্রী, ভূঁইয়া",
    bachelorFriendlyScoreBn: "★★★★☆ (রিং রোড ও কাটাসুরে দারুণ ব্যাচেলর মেস সুবিধা)",
    highlightsBn: "জাপান গার্ডেন সিটি, তাজমহল রোড, বাবর রোড ও রিং রোডে বাজার ও নাগরিক সুবিধার সেরা সমন্বয়",
    recommendedForBn: "শিক্ষার্থী, চাকরিজীবী ও মধ্যবিত্ত পরিবার",
    isMetroCorridor: false,
    isBachelorFriendly: true,
    isAffordable: true,
    subAreas: [
      {
        id: "japan-garden-city",
        nameBn: "জাপান গার্ডেন সিটি (Japan Garden City)",
        nameEn: "Japan Garden City",
        highlightTag: "২৬টি ভবনের মেগা কনডো",
        descriptionBn: "ঢাকার অন্যতম বৃহৎ পরিকল্পিত গেটেড মেগা কনডোমিনিয়াম কমপ্লেক্স। ২৪ ঘণ্টা নিজস্ব পাওয়ার জেনারেটর, সিকিউরিটি গার্ড, সিসিটিভি, বাচ্চাদের খেলার মাঠ ও সুইমিং পুল সুবিধা。",
        family2BhkBn: "৳ ১৮,০০০ – ২৫,০০০",
        family3BhkBn: "৳ ২৬,০০০ – ৪২,০০০",
        subletRoomBn: "৳ ৯,০০০ – ১৪,০০০ (ফ্যামিলি সাবলেট)",
        bachelorSeatBn: "🚫 ব্যাচেলর নিষিদ্ধ (কড়া নিয়ম)",
        serviceChargeBn: "৳ ৪,৫0০ – ৬,৫০০ (লিফট, জেনারেটর, গার্ড)",
        gasStatusBn: "পাইপলাইন ও সেন্ট্রাল এলপিজি ব্যাকআপ",
        gasType: "pipeline",
        bachelorAllowed: false,
        bachelorNoteBn: "এখানে ব্যাচেলর মেস সম্পূর্ণ নিষিদ্ধ, শুধুমাত্র পরিবার ও কর্পোরেট কর্মকর্তা অনুমোদিত।",
        tags: ["কড়া সিকিউরিটি", "ফ্যামিলি অনলি", "২৪/৭ জেনারেটর", "সুইমিং পুল", "প্লেগ্রাউন্ড"],
        prosBn: ["সম্পূর্ণ নিরাপদ ও ক্লোজড ক্যাম্পাস", "নিজস্ব বাজার ও গ্রোসারি ভেতরেই", "বাচ্চাদের জন্য চমৎকার পরিবেশ"],
        consBn: ["সার্ভিস চার্জ তুলনামূলক বেশি", "ব্যাচেলর প্রবেশ নিষেধ"],
      },
      {
        id: "ring-road",
        nameBn: "রিং রোড ও মোহাম্মাদী হাউজিং",
        nameEn: "Ring Road & Mohammadi Housing",
        highlightTag: "জীবন্ত ও বাণিজ্যিক কেন্দ্র",
        descriptionBn: "জাপান গার্ডেন সিটির ঠিক বিপরীতে রিং রোড সংলগ্ন জমজমাট এলাকা। খাবার রেস্তোরাঁ, সুপারশপ এবং ব্যাচেলর মেস ও চাকরিজীবীদের জন্য ঢাকার অন্যতম হটস্পট।",
        family2BhkBn: "৳ ১৪,০০০ – ২২,০০০",
        family3BhkBn: "৳ ২২,০০০ – ৩৩,০০০",
        subletRoomBn: "৳ ৬,০০০ – ৯,৫০০",
        bachelorSeatBn: "৳ ৩,০০০ – ৪,৫০০",
        serviceChargeBn: "৳ ২,০০০ – ৩,৫০০",
        gasStatusBn: "পাইপলাইন গ্যাস অধিকাংশ ভবনে আছে",
        gasType: "pipeline",
        bachelorAllowed: true,
        bachelorNoteBn: "ব্যাচেলরদের জন্য অত্যন্ত সহজলভ্য ও উন্মুক্ত।",
        tags: ["ব্যাচেলর ফ্রেন্ডলি", "খাবারের দোকান", "বাস টার্মিনাস সংলগ্ন", "সুপারশপ"],
        prosBn: ["যাতায়াত অত্যন্ত সহজ (রাজা সিটি, তরঙ্গ প্লাস বাস)", "রাত ২টা পর্যন্ত দোকানপাট খোলা", "ব্যাচেলর মেস প্রচুর"],
        consBn: ["প্রধান রাস্তায় যানজট ও গাড়ির হর্নের শব্দ"],
      },
      {
        id: "tajmahal-road",
        nameBn: "তাজমহল রোড ও টাউন হল",
        nameEn: "Tajmahal Road & Town Hall",
        highlightTag: "ঐতিহ্যবাহী আবাসিক জোন",
        descriptionBn: "মোহাম্মদপুরের সবচেয়ে বিখ্যাত পারিবারিক ও আবাসিক এলাকা। বিখ্যাত টাউন হল কাঁচাবাজার, মিষ্টির দোকান, ক্লিনিক ও শান্ত ছায়াঘেরা পরিবেশ।",
        family2BhkBn: "৳ ১৬,০০০ – ২৪,০০০",
        family3BhkBn: "৳ ২৫,০০০ – ৩৮,০০০",
        subletRoomBn: "৳ ৭,০০০ – ১১,০০০",
        bachelorSeatBn: "৳ ৩,৫০০ – ৫,০০০ (সীমিত)",
        serviceChargeBn: "৳ ২,৫০০ – ৪,৫০০",
        gasStatusBn: "পাইপলাইন গ্যাস নিয়মিত ও স্বাভাবিক প্রেশার",
        gasType: "pipeline",
        bachelorAllowed: true,
        bachelorNoteBn: "ফ্যামিলি বিল্ডিং বেশি, তবে কিছু ভবনে মার্জিত ব্যাচেলরদের সাবলেট মেলে।",
        tags: ["টাউন হল বাজার", "শান্ত আবাসিক", "পাইপলাইন গ্যাস", "স্কুল-কলেজ"],
        prosBn: ["টাউন হল বাজারের তাজা মাছ ও সবজি", "নিরাপদ ও মার্জিত প্রতিবেশী", "গ্যাসের সমস্যা নেই"],
        consBn: ["ভাড়া কিছুটা চড়া", "বাড়িওয়ালারা নিয়মকানুন নিয়ে কড়া"],
      },
      {
        id: "babar-khilji-road",
        nameBn: "বাবর রোড, হুমায়ূন রোড ও খিলজী রোড",
        nameEn: "Babar, Humayun & Khilji Road",
        highlightTag: "হাসপাতাল ও আসাদগেট সংলগ্ন",
        descriptionBn: "শহীদ সোহরাওয়ার্দী মেডিকেল কলেজ ও শ্যামলী-আসাদগেটের সংলগ্ন। সরকারি চাকরিজীবী, ডাক্তার ও শিক্ষার্থীদের প্রথম পছন্দ।",
        family2BhkBn: "৳ ১৫,০০০ – ২৩,০০০",
        family3BhkBn: "৳ ২৪,০০০ – ৩৬,০০০",
        subletRoomBn: "৳ ৬,৫০০ – ১০,০০০",
        bachelorSeatBn: "৳ ৩,২০০ – ৪,৫০০",
        serviceChargeBn: "৳ ২,০০০ – ৩,৫০০",
        gasStatusBn: "পাইপলাইন গ্যাস নিশ্চিত",
        gasType: "pipeline",
        bachelorAllowed: true,
        bachelorNoteBn: "ডাক্তার, ইন্টার্ন ও মেডিকেল স্টুডেন্টদের জন্য ব্যাচেলর মেস অনুমোদিত।",
        tags: ["মেডিকেল সংলগ্ন", "শ্যামলী কাছে", "আসাদগেট সংযোগ", "শান্ত"],
        prosBn: ["মিরপুর রোড ও আসাদগেটে ২ মিনিটে হাঁটা পথ", "হাসপাতাল ও ডাক্তারদের সেরা এলাকা"],
        consBn: ["পুরনো ভবনের আধিক্য"],
      },
      {
        id: "iqbal-salimullah-road",
        nameBn: "ইকবাল রোড ও সলিমুল্লাহ রোড",
        nameEn: "Iqbal & Salimullah Road",
        highlightTag: "অভিজাত ও নিরিবিলি মোহাম্মদপুর",
        descriptionBn: "মোহাম্মদপুরের সবচেয়ে অভিজাত ও পরিপাটি অংশ। চওড়া রাস্তা, সিকিউরিটি গেট, গাছপালা ঘেরা শান্ত পরিবেশ ও উচ্চমানের আধুনিক অ্যাপার্টমেন্ট।",
        family2BhkBn: "৳ ১৮,০০০ – ২৮,০০০",
        family3BhkBn: "৳ ৩০,০০০ – ৫০,০০০",
        subletRoomBn: "৳ ৯,০০০ – ১৫,০০০",
        bachelorSeatBn: "🚫 ব্যাচেলর মেস বিরল",
        serviceChargeBn: "৳ ৩,৫০০ – ৬,০০০",
        gasStatusBn: "পাইপলাইন গ্যাস সম্পূর্ণ স্বাভাবিক",
        gasType: "pipeline",
        bachelorAllowed: false,
        bachelorNoteBn: "পারিবারিক এলাকা হওয়ায় ব্যাচেলর মেস পাওয়া খুবই কঠিন।",
        tags: ["অভিজাত পরিবার", "চওড়া রাস্তা", "সিকিউরিটি গেট", "ভিআইপি"],
        prosBn: ["মোহাম্মদপুরের সবচেয়ে মার্জিত পরিবেশ", "কোলাহলমুক্ত নিরিবিলি রাত"],
        consBn: ["ভাড়া ও সার্ভিস চার্জ উচ্চ"],
      },
      {
        id: "basila-garden",
        nameBn: "বসিলা ও বসিলা গার্ডেন সিটি",
        nameEn: "Basila & Basila Garden City",
        highlightTag: "সাশ্রয়ী নতুন ফ্ল্যাটের হাব",
        descriptionBn: "মোহাম্মদপুর বাসস্ট্যান্ডের পর বসিলা ব্রিজ পার হয়ে দ্রুত বিকাশমান এলাকা। খোলামেলা নির্মল বাতাস ও অত্যন্ত সুলভ বাসা ভাড়া।",
        family2BhkBn: "৳ ৯,০০০ – ১৪,০০০",
        family3BhkBn: "৳ ১৪,০০০ – ২২,০০০",
        subletRoomBn: "৳ ৪,৫০০ – ৭,০০০",
        bachelorSeatBn: "৳ ২,২০০ – ৩,২০০",
        serviceChargeBn: "৳ ১,২০০ – ২,৫০০",
        gasStatusBn: "পাইপলাইন গ্যাস নেই, এলপিজি সিলিন্ডার গ্যাস নির্ভর",
        gasType: "cylinder",
        bachelorAllowed: true,
        bachelorNoteBn: "ব্যাচেলরদের জন্য অত্যন্ত সুলভ এবং কোনো কড়াকড়ি নেই।",
        tags: ["বাজেট বান্ধব", "নতুন ফ্ল্যাট", "খোলামেলা", "সিলিন্ডার গ্যাস"],
        prosBn: ["ভাড়া ঢাকার অন্য যেকোনো এলাকার চেয়ে অনেক কম", "বড় ও খোলামেলা নতুন অ্যাপার্টমেন্ট"],
        consBn: ["সিলিন্ডার গ্যাস রিফিল ঝামেলা", "বৃষ্টির দিনে বসিলা ব্রিজে ট্রাফিক জ্যাম"],
      },
      {
        id: "katasur-shia-masjid",
        nameBn: "কাটাসুর, শিয়া মসজিদ ও নবোদয় হাউজিং",
        nameEn: "Katasur, Shia Mosque & Nabodaya",
        highlightTag: "খাবারের মেলা ও মেস জোন",
        descriptionBn: "শিয়া মসজিদ কাঁচাবাজার ও কাটাসুর সংলগ্ন এলাকা। প্রচুর ব্যাচেলর মেস, চাকরিজীবীদের সাবলেট ও সুলভ কাঁচাবাজারের সুবিধা।",
        family2BhkBn: "৳ ১২,০০০ – ১৮,০০০",
        family3BhkBn: "৳ ১৯,০০০ – ২৯,০০০",
        subletRoomBn: "৳ ৫,০০০ – ৮,৫০০",
        bachelorSeatBn: "৳ ২,৬০০ – ৩,৮০০",
        serviceChargeBn: "৳ ১,৫০০ – ৩,০০০",
        gasStatusBn: "মিশ্র (পুরনো ভবনে পাইপলাইন, নতুন ভবনে সিলিন্ডার)",
        gasType: "mixed",
        bachelorAllowed: true,
        bachelorNoteBn: "ব্যাচেলর শিক্ষার্থী ও চাকরিজীবীদের বিপুল মেস রয়েছে।",
        tags: ["শিয়া মসজিদ", "সুলভ মেস", "কাঁচাবাজার", "খাবারের দোকান"],
        prosBn: ["খাবারের খরচ ও মেস ভাড়া অত্যন্ত কম", "বাস ও রিকশা সহজে মেলে"],
        consBn: ["গলিগুলো কিছুটা সরু"],
      },
    ],
  },

  // 2. MIRPUR
  {
    id: "mirpur-10",
    nameBn: "মিরপুর",
    nameEn: "Mirpur",
    zoneBn: "মিরপুর জোন (মেট্রোরেল হাব)",
    bachelorSeatBn: "৳ ২,৫০০ – ৪,০০০",
    bachelorSeatNum: [2500, 4000],
    subletRoomBn: "৳ ৫,০০০ – ৮,৫০০",
    subletRoomNum: [5000, 8500],
    family2BhkBn: "৳ ১১,০০০ – ১৯,০০০",
    family2BhkNum: [11000, 19000],
    family3BhkBn: "৳ ১৮,০০০ – ২৯,০০০",
    family3BhkNum: [18000, 29000],
    serviceChargeBn: "৳ ১,৫০০ – ৩,৫০০",
    serviceChargeNum: [1500, 3500],
    advanceMonthsBn: "১ – ২ মাসের ভাড়া",
    gasStatusBn: "অধিকাংশ জায়গায় পাইপলাইন গ্যাস, প্রিপেইড মিটার সাশ্রয়ী",
    gasType: "pipeline",
    waterQualityBn: "ওয়াসা নিয়মিত সরবরাহ করে, ব্যবহারের উপযোগী",
    metroConnectivityBn: "সরাসরি ৪টি মেট্রো স্টেশন: মিরপুর ১০, ১১, কাজীপাড়া ও শেওড়াপাড়া",
    busConnectivityBn: "শিকড়, বিহঙ্গ, প্রজাপতি, খাজাবাবা ও বিকল্প সার্ভিসের বিশাল হাব",
    bachelorFriendlyScoreBn: "★★★★★ (ব্যাচেলরদের সেরা রাজধানী)",
    highlightsBn: "মেট্রোরেল সুবিধায় মতিঝিল বা উত্তরার অফিস যাত্রীদের সেরা পছন্দের বাজেট জোন",
    recommendedForBn: "ব্যাচেলর মেস, চাকরিজীবী ও বাজেট সচেতন পরিবার",
    isMetroCorridor: true,
    isBachelorFriendly: true,
    isAffordable: true,
    subAreas: [
      {
        id: "mirpur-10-circle",
        nameBn: "মিরপুর ১০ ও গোলচত্বর",
        nameEn: "Mirpur 10 & Circle",
        highlightTag: "মেট্রোরেল সেন্ট্রাল মোড়",
        descriptionBn: "মিরপুরের প্রাণকেন্দ্র। মেট্রো স্টেশন ঠিক মাথার ওপর। মতিঝিল বা উত্তরার অফিস যাত্রীদের জন্য যাতায়াতের চেয়ে সেরা সুবিধা আর কোথাও নেই।",
        family2BhkBn: "৳ ১৩,০০০ – ২০,০০০",
        family3BhkBn: "৳ ২১,০০০ – ৩২,০০০",
        subletRoomBn: "৳ ৬,০০০ – ৯,০০০",
        bachelorSeatBn: "৳ ৩,০০০ – ৪,২০০",
        serviceChargeBn: "৳ ২,০০০ – ৩,৫০০",
        gasStatusBn: "পাইপলাইন গ্যাস বিদ্যমান",
        gasType: "pipeline",
        bachelorAllowed: true,
        bachelorNoteBn: "ব্যাচেলর মেস ও চাকরিজীবীদের হোস্টেল প্রচুর।",
        tags: ["মেট্রো স্টেশন ১০", "সেন্ট্রাল ট্রানজিট", "শপিং মল", "স্টেডিয়াম"],
        prosBn: ["মেট্রোতে মতিঝিল ২০ মিনিটে", "যেকোনো বাসের সহজ সংযোগ"],
        consBn: ["চত্বরে সবসময় জটলা ও কোলাহল"],
      },
      {
        id: "shewrapara-kazipara",
        nameBn: "শেওড়াপাড়া ও কাজীপাড়া",
        nameEn: "Shewrapara & Kazipara",
        highlightTag: "প্রাইম মেট্রো করিডোর",
        descriptionBn: "মেট্রোরেলের কাজীপাড়া ও শেওড়াপাড়া স্টেশনের দুই পাশে। মধ্যবিত্ত পরিবার ও ব্যাংক কর্মকর্তাদের অত্যন্ত পছন্দের নিরাপদ আবাসিক বেল্ট।",
        family2BhkBn: "৳ ১৪,০০০ – ২২,০০০",
        family3BhkBn: "৳ ২২,০০০ – ৩৪,০০০",
        subletRoomBn: "৳ ৬,৫০০ – ১০,০০০",
        bachelorSeatBn: "৳ ৩,২০০ – ৪,৫০০",
        serviceChargeBn: "৳ ২,০০০ – ৪,০০০",
        gasStatusBn: "পাইপলাইন গ্যাস নিয়মিত",
        gasType: "pipeline",
        bachelorAllowed: true,
        bachelorNoteBn: "ব্যাচেলর ও সাবলেট অনুমোদিত ভবন সহজে পাওয়া যায়।",
        tags: ["শেওড়াপাড়া মেট্রো", "কাজীপাড়া মেট্রো", "কাঁচাবাজার", "পারিবারিক"],
        prosBn: ["স্টেশনে হেঁটে যাওয়া যায়", "কাঁচাবাজারের চমৎকার সুবিধা"],
        consBn: ["প্রধান সড়ক ব্যস্ত"],
      },
      {
        id: "mirpur-11-pallabi",
        nameBn: "মিরপুর ১১ ও পল্লবী",
        nameEn: "Mirpur 11 & Pallabi",
        highlightTag: "অ্যাফোর্ডেবল ও খাবারে বিখ্যাত",
        descriptionBn: "মিরপুর ১১ মেট্রো স্টেশন সংলগ্ন। বিখ্যাত বেনারসি পল্লী ও বিহারী ক্যাম্পের কাবাব-চাপের দোকান। ভাড়া ঢাকার অন্যতম সাশ্রয়ী।",
        family2BhkBn: "৳ ১১,০০০ – ১৭,০০০",
        family3BhkBn: "৳ ১৭,০০০ – ২৬,০০০",
        subletRoomBn: "৳ ৫,০০০ – ৭,৫০০",
        bachelorSeatBn: "৳ ২,৫০০ – ৩,৫০০",
        serviceChargeBn: "৳ ১,৫০০ – ২,৫০০",
        gasStatusBn: "পাইপলাইন গ্যাস আছে",
        gasType: "pipeline",
        bachelorAllowed: true,
        bachelorNoteBn: "ব্যাচেলরদের জন্য অত্যন্ত সুলভ ও খোলামেলা।",
        tags: ["পল্লবী মেট্রো", "বেনারসি পল্লী", "সুস্বাদু খাবার", "সাশ্রয়ী"],
        prosBn: ["ভাড়া ও খাবারের দাম কম", "মেট্রো সুবিধা"],
        consBn: ["কিছু গলি জনবহুল"],
      },
      {
        id: "mirpur-1-sony",
        nameBn: "মিরপুর ১ ও সনি স্কয়ার",
        nameEn: "Mirpur 1 & Sony Square",
        highlightTag: "বাণিজ্যিক ও বিনোদন কেন্দ্র",
        descriptionBn: "মুক্তবাংলা শপিং কমপ্লেক্স, সনি স্টার সিনেপ্লেক্স ও বিশাল পাইকারি কাঁচাবাজার সংলগ্ন। খাবার ও কেনাকাটার কোনো তুলনা নেই।",
        family2BhkBn: "৳ ১২,০০০ – ১৮,৫০০",
        family3BhkBn: "৳ ১৯,০০০ – ২৯,০০০",
        subletRoomBn: "৳ ৫,৫০০ – ৮,৫০০",
        bachelorSeatBn: "৳ ২,৮০০ – ৩,৮০০",
        serviceChargeBn: "৳ ১,৮০০ – ৩,০০০",
        gasStatusBn: "পাইপলাইন গ্যাস স্বাভাবিক",
        gasType: "pipeline",
        bachelorAllowed: true,
        bachelorNoteBn: "মেস ও হোস্টেল অনেক আছে।",
        tags: ["সনি স্কয়ার", "মুক্তবাংলা", "কাঁচাবাজার", "গাবতলী লিংক"],
        prosBn: ["কাঁচাবাজারের অবিশ্বাস্য সুলভ দর", "গাবতলী বাস টার্মিনাল কাছে"],
        consBn: ["সড়কে যানবাহনের চাপ বেশি"],
      },
      {
        id: "mirpur-2-rupnagar",
        nameBn: "মিরপুর ২ ও রূপনগর আবাসিক",
        nameEn: "Mirpur 2 & Rupnagar",
        highlightTag: "শান্ত আবাসিক ও শিক্ষাপ্রতিষ্ঠান",
        descriptionBn: "ঢাকা কমার্স কলেজ, রূপনগর আবাসিক ও জাতীয় চিড়িয়াখানার সংলগ্ন। সবুজ গাছগাছালি ও শান্ত পারিবারিক আবহ।",
        family2BhkBn: "৳ ১২,০০০ – ১৯,০০০",
        family3BhkBn: "৳ ১৮,০০০ – ২৮,০০০",
        subletRoomBn: "৳ ৫,৫০০ – ৮,৫০০",
        bachelorSeatBn: "৳ ২,৮০০ – ৩,৮০০",
        serviceChargeBn: "৳ ১,৫০০ – ৩,০০০",
        gasStatusBn: "পাইপলাইন গ্যাস ভালো",
        gasType: "pipeline",
        bachelorAllowed: true,
        bachelorNoteBn: "কমার্স কলেজ শিক্ষার্থীদের জন্য প্রচুর মেস।",
        tags: ["কমার্স কলেজ", "রূপনগর", "নিরিবিলি", "চিড়িয়াখানা লিংক"],
        prosBn: ["শান্ত ও খোলামেলা পরিবেশ", "শিক্ষার্থীদের পড়ার চমৎকার পরিবেশ"],
        consBn: ["মেট্রো স্টেশন থেকে সামান্য দূরে"],
      },
      {
        id: "mirpur-12-dohs",
        nameBn: "মিরপুর ১২ ও ডিওএইচএস সংলগ্ন",
        nameEn: "Mirpur 12 & DOHS",
        highlightTag: "নিরাপদ ও সুপরিকল্পিত",
        descriptionBn: "মিরপুর ডিওএইচএস সংলগ্ন ও মেট্রো টার্মিনাস এলাকা। অত্যন্ত কঠোর নিরাপত্তা, পরিচ্ছন্ন রাস্তাঘাট ও সামরিক শৃঙ্খলাপূর্ণ পরিবেশ।",
        family2BhkBn: "৳ ১৮,০০০ – ২৮,০০০",
        family3BhkBn: "৳ ২৮,০০০ – ৪৫,০০০",
        subletRoomBn: "৳ ৮,০০০ – ১৩,০০০",
        bachelorSeatBn: "৳ ৪,০০০ – ৫,৫০০ (ডিওএইচএস বাইরে)",
        serviceChargeBn: "৳ ৩,০০০ – ৫,৫০০",
        gasStatusBn: "পাইপলাইন ও সেন্ট্রাল এলপিজি",
        gasType: "pipeline",
        bachelorAllowed: false,
        bachelorNoteBn: "ডিওএইচএস-এর ভেতরে ব্যাচেলর মেস কঠোরভাবে নিষিদ্ধ, বাইরে অনুমোদন মেলে।",
        tags: ["ডিওএইচএস", "ভিআইপি নিরাপত্তা", "মেট্রো ১২", "পরিচ্ছন্ন"],
        prosBn: ["ঢাকার অন্যতম পরিচ্ছন্ন ও নিরাপদ এলাকা", "মেট্রোরেল টার্মিনাস সুবিধা"],
        consBn: ["ভাড়া মিরপুরের অন্যান্য এলাকার চেয়ে বেশি"],
      },
    ],
  },

  // 3. DHANMONDI
  {
    id: "dhanmondi",
    nameBn: "ধানমন্ডি",
    nameEn: "Dhanmondi",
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
    gasStatusBn: "পাইপলাইন গ্যাস নিয়মিত ও চাপ চমৎকার",
    gasType: "pipeline",
    waterQualityBn: "ওয়াসা পানির মান ভালো, ডিপ টিউবওয়েল ফিল্টার্ড",
    metroConnectivityBn: "নিকটস্থ মেট্রো: শাহবাগ বা কারওয়ান বাজার (রিকশায় ১০-১৫ মিনিট)",
    busConnectivityBn: "২৭ নম্বর বাস, বিকাশ, তরঙ্গ, দীপন ও সিএনজি সহজলভ্য",
    bachelorFriendlyScoreBn: "★★★☆☆ (ফ্যামিলি আধিক্য, শংকর/১৫ নম্বরে ব্যাচেলর মেস মেলে)",
    highlightsBn: "ধানমন্ডি লেক, নামীদামী হাসপাতাল, স্কুল-কলেজ ও শান্ত আবাসিক পরিবেশ",
    recommendedForBn: "উচ্চ-মধ্যবিত্ত পরিবার ও ধানমন্ডি এলাকার শিক্ষার্থী",
    isMetroCorridor: false,
    isBachelorFriendly: false,
    isAffordable: false,
    subAreas: [
      {
        id: "dhanmondi-15-saatmasjid",
        nameBn: "ধানমন্ডি ১৫ ও সাত মসজিদ রোড",
        nameEn: "Dhanmondi 15 & Saat Masjid Road",
        highlightTag: "রেস্টুরেন্ট ও ইউনিভার্সিটি হাব",
        descriptionBn: "ইউআইইউ, ইউল্যাব ও নামীদামী বেসরকারি বিশ্ববিদ্যালয় সংলগ্ন। শিক্ষার্থীদের মেস ও ক্যাফে সংস্কৃতির প্রাণকেন্দ্র।",
        family2BhkBn: "৳ ২২,০০০ – ৩২,০০০",
        family3BhkBn: "৳ ৩৫,০০০ – ৫৫,০০০",
        subletRoomBn: "৳ ৮,৫০০ – ১৩,০০০",
        bachelorSeatBn: "৳ ৪,৫০০ – ৬,৫০০",
        serviceChargeBn: "৳ ৩,৫০০ – ৬,০০০",
        gasStatusBn: "পাইপলাইন গ্যাস নিরবচ্ছিন্ন",
        gasType: "pipeline",
        bachelorAllowed: true,
        bachelorNoteBn: "বিশ্ববিদ্যালয় শিক্ষার্থীদের জন্য ব্যাচেলর মেস অনুমোদিত ভবন রয়েছে।",
        tags: ["সাত মসজিদ রোড", "রেস্টুরেন্ট", "বিশ্ববিদ্যালয়", "জীবন্ত"],
        prosBn: ["খাবার ও আড্ডার দারুণ পরিবেশ", "সব ধরনের নাগরিক সুবিধা হাতের কাছে"],
        consBn: ["সন্ধ্যার পর সড়কে কিছুটা জ্যাম থাকে"],
      },
      {
        id: "dhanmondi-27-asadgate",
        nameBn: "ধানমন্ডি ২৭ ও আসাদগেট সংলগ্ন",
        nameEn: "Dhanmondi 27 & Asad Gate",
        highlightTag: "শান্ত পারিবারিক ও মেট্রো সংযোগ",
        descriptionBn: "ধানমন্ডি ২৭ (পুরাতন) বা রাপা প্লাজা সংলগ্ন। মিরপুর রোডের সরাসরি সংযোগ ও শ্যামলী-আগারগাঁও মেট্রো লিংকের কাছে।",
        family2BhkBn: "৳ ২৪,০০০ – ৩৬,০০০",
        family3BhkBn: "৳ ৩৮,০০০ – ৬০,০০০",
        subletRoomBn: "৳ ৯,০০০ – ১৫,০০০",
        bachelorSeatBn: "৳ ৫,০০০ – ৭,০০০ (সীমিত)",
        serviceChargeBn: "৳ ৪,০০০ – ৭,০০০",
        gasStatusBn: "পাইপলাইন গ্যাস স্বাভাবিক",
        gasType: "pipeline",
        bachelorAllowed: false,
        bachelorNoteBn: "ফ্যামিলি আধিক্য, ব্যাচেলরদের জন্য নিয়ম কড়াকড়ি।",
        tags: ["রাপা প্লাজা", "আসাদগেট লিংক", "শান্ত আবাসিক", "লেকের মুখ"],
        prosBn: ["আসাদগেট বাস ও মেট্রোর সহজ অ্যাক্সেস", "নিরাপদ পরিবেশ"],
        consBn: ["ভাড়া বেশ চড়া"],
      },
      {
        id: "shankar-jigatola",
        nameBn: "শংকর, জিগাতলা ও রায়েরবাজার",
        nameEn: "Shankar, Jigatola & Rayerbazar",
        highlightTag: "সাশ্রয়ী মেস ও সাবলেটের সেরা পছন্দ",
        descriptionBn: "ধানমন্ডির ঠিক পশ্চিম সীমান্ত। ধানমন্ডির মূল রোডের চেয়ে ভাড়া ৪০% কম! শিক্ষার্থী ও তরুণ চাকরিজীবীদের সবচেয়ে জনপ্রিয় ব্যাচেলর জোন।",
        family2BhkBn: "৳ ১৪,০০০ – ২১,০০০",
        family3BhkBn: "৳ ২২,০০০ – ৩৩,০০০",
        subletRoomBn: "৳ ৫,৫০০ – ৯,০০০",
        bachelorSeatBn: "৳ ৩,০০০ – ৪,৫০০",
        serviceChargeBn: "৳ ২,০০০ – ৩,৫০০",
        gasStatusBn: "পাইপলাইন গ্যাস আছে",
        gasType: "pipeline",
        bachelorAllowed: true,
        bachelorNoteBn: "ধানমন্ডি এলাকার সবচেয়ে ব্যাচেলর-বান্ধব জায়গা।",
        tags: ["সাশ্রয়ী ধানমন্ডি", "জিগাতলা বাস", "মেস ক্যাপিটাল", "সুলভ"],
        prosBn: ["ধানমন্ডিতে থেকেও অর্ধেক ভাড়ায় থাকা যায়", "বাস ও খাবারের সহজলভ্যতা"],
        consBn: ["রাস্তায় রিকশার জটলা থাকে"],
      },
      {
        id: "dhanmondi-lake-road",
        nameBn: "ধানমন্ডি লেক পাড় ও রোড ৬-৮",
        nameEn: "Dhanmondi Lake & Road 6-8",
        highlightTag: "অভিজাত ভিআইপি অ্যাপার্টমেন্ট",
        descriptionBn: "ধানমন্ডি লেকের পাড় ঘেঁষা বিশ্বমানের অ্যাপার্টমেন্ট কমপ্লেক্স। লেক ভিউ, ছায়াঘেরা ওয়াকওয়ে ও ঢাকার সবচেয়ে মর্যাদাপূর্ণ পারিবারিক এলাকা।",
        family2BhkBn: "৳ ৩৫,০০০ – ৫৫,০০০",
        family3BhkBn: "৳ ৬০,০০০ – ১,১০,০০০+",
        subletRoomBn: "৳ ১৪,০০০ – ২২,০০০",
        bachelorSeatBn: "🚫 ব্যাচেলর সম্পূর্ণ নিষিদ্ধ",
        serviceChargeBn: "৳ ৬,০০০ – ১২,০০০",
        gasStatusBn: "পাইপলাইন গ্যাস সম্পূর্ণ স্বাভাবিক",
        gasType: "pipeline",
        bachelorAllowed: false,
        bachelorNoteBn: "উচ্চ মর্যাদাপূর্ণ আবাসিক জোন, ব্যাচেলর মেস কোনোভাবেই অনুমোদিত নয়।",
        tags: ["লেক ভিউ", "ভিআইপি", "লাক্সারি কনডো", "ওয়াকওয়ে"],
        prosBn: ["লেকভিউ ও সকাল-সন্ধ্যার নির্মল বাতাস", "অসাধারণ নিরাপত্তা"],
        consBn: ["উচ্চবিত্ত ছাড়া সাধারণের নাগালের বাইরে"],
      },
    ],
  },

  // 4. UTTARA
  {
    id: "uttara",
    nameBn: "উত্তরা",
    nameEn: "Uttara",
    zoneBn: "উত্তর ঢাকা জোন (মেট্রোরেল সূচনা)",
    bachelorSeatBn: "৳ ৩,০০০ – ৫,৫০০",
    bachelorSeatNum: [3000, 5500],
    subletRoomBn: "৳ ৬,০০০ – ১১,০০০",
    subletRoomNum: [6000, 11000],
    family2BhkBn: "৳ ১৪,০০০ – ২৪,০০০",
    family2BhkNum: [14000, 24000],
    family3BhkBn: "৳ ২২,০০০ – ৪৫,০০০",
    family3BhkNum: [22000, 45000],
    serviceChargeBn: "৳ ২,৫০০ – ৫,৫০০",
    serviceChargeNum: [2500, 5500],
    advanceMonthsBn: "১ – ২ মাসের ভাড়া",
    gasStatusBn: "পুরাতন সেক্টরে পাইপলাইন, নতুন সেক্টর ও দিয়াবাড়ীতে সিলিন্ডার ও সেন্ট্রাল এলপিজি",
    gasType: "mixed",
    waterQualityBn: "ওয়াসা পানির মান পরিচ্ছন্ন ও সুপেয়",
    metroConnectivityBn: "মেট্রোরেল সূচনা টার্মিনাস (উত্তরা উত্তর, সেন্টার ও দক্ষিণ স্টেশন)",
    busConnectivityBn: "রাইদা, আজমিরী, প্রভাতী, অনাবিল ও বিমানবন্দর বাস হাব",
    bachelorFriendlyScoreBn: "★★★★☆ (সেক্টর ১০, ১১, ১২-তে প্রচুর মেস ও হোস্টেল)",
    highlightsBn: "খোলামেলা চওড়া রাস্তাঘাট, দিয়াবাড়ী কাশবনের নির্মল হাওয়া ও বিমানবন্দর নৈকট্য",
    recommendedForBn: "এয়ারপোর্ট কর্মী, আইটি প্রফেশনাল ও শান্তিময় পরিবার",
    isMetroCorridor: true,
    isBachelorFriendly: true,
    isAffordable: true,
    subAreas: [
      {
        id: "uttara-sec-1-7",
        nameBn: "সেক্টর ১, ৩, ৪ ও ৭ (এয়ারপোর্ট ও জসীমউদ্দীন সংলগ্ন)",
        nameEn: "Sectors 1, 3, 4 & 7",
        highlightTag: "ভিআইপি ও এয়ারপোর্ট লিংক",
        descriptionBn: "ঢাকা-ময়মনসিংহ মহাসড়ক ও শাহজালাল আন্তর্জাতিক বিমানবন্দরের লাগোয়া। করপোরেট অফিস, এয়ারলাইন্স ক্রু ও অভিজাত পরিবারের ঠিকানা।",
        family2BhkBn: "৳ ২০,০০০ – ৩১,০০০",
        family3BhkBn: "৳ ৩২,০০০ – ৫৫,০০০",
        subletRoomBn: "৳ ৮,০০০ – ১৩,৫০০",
        bachelorSeatBn: "৳ ৪,০০০ – ৬,০০০",
        serviceChargeBn: "৳ ৩,৫০০ – ৬,৫০০",
        gasStatusBn: "পাইপলাইন গ্যাস নিয়মিত",
        gasType: "pipeline",
        bachelorAllowed: false,
        bachelorNoteBn: "ফ্যামিলি আধিক্য, ব্যাচেলর মেস খুবই সীমিত।",
        tags: ["এয়ারপোর্ট সংলগ্ন", "ভিআইপি সেক্টর", "হাইওয়ে অ্যাক্সেস", "অভিজাত"],
        prosBn: ["বিমানবন্দর ও রেলস্টেশন ৫ মিনিটে", "চওড়া খোলামেলা রাস্তা"],
        consBn: ["ভাড়া তুলনামূলক বেশি"],
      },
      {
        id: "uttara-sec-8-14",
        nameBn: "সেক্টর ৮ থেকে ১৪",
        nameEn: "Sectors 8 to 14",
        highlightTag: "পারিবারিক ও শিক্ষাপ্রতিষ্ঠান বেল্ট",
        descriptionBn: "উত্তরার সবচেয়ে সুপরিকল্পিত আবাসিক জোন। পার্ক, লেক, মাইলস্টোন ও স্কলাসটিকা স্কুল সংলগ্ন নিরাপদ পারিবারিক এলাকা।",
        family2BhkBn: "৳ ১৫,০০০ – ২৩,০০০",
        family3BhkBn: "৳ ২৪,০০০ – ৩৮,০০০",
        subletRoomBn: "৳ ৬,৫০০ – ১০,৫০০",
        bachelorSeatBn: "৳ ৩,২০০ – ৪,৮০০",
        serviceChargeBn: "৳ ২,৫০০ – ৪,৫০০",
        gasStatusBn: "অধিকাংশে পাইপলাইন গ্যাস",
        gasType: "pipeline",
        bachelorAllowed: true,
        bachelorNoteBn: "সেক্টর ১০, ১১ ও ১২-তে ব্যাচেলর মেস ও চাকরিজীবীদের হোস্টেল পাওয়া যায়।",
        tags: ["স্কুল জোন", "পার্ক ও লেক", "পারিবারিক আবহ", "মেস ফ্রেন্ডলি"],
        prosBn: ["বাচ্চাদের পড়াশোনা ও খেলার চমৎকার পরিবেশ", "নিরাপদ ও সুশৃঙ্খল"],
        consBn: ["হাইওয়ে থেকে কিছুটা ভেতরে"],
      },
      {
        id: "uttara-diabari-15-18",
        nameBn: "সেক্টর ১৫–১৮ ও দিয়াবাড়ী",
        nameEn: "Diabari & Sectors 15-18",
        highlightTag: "মেট্রোরেল ডিপো ও নতুন ফ্ল্যাট",
        descriptionBn: "মেট্রোরেলের উত্তরা উত্তর (ডিপো) স্টেশন সংলগ্ন। খোলামেলা কাশবন, নির্মল বাতাস ও আধুনিক নতুন ফ্ল্যাটের সুলভ মেগা জোন।",
        family2BhkBn: "৳ ১২,০০০ – ১৭,৫০০",
        family3BhkBn: "৳ ১৮,০০০ – ২৮,০০০",
        subletRoomBn: "৳ ৫,০০০ – ৮,০০০",
        bachelorSeatBn: "৳ ২,৬০০ – ৩,৮০০",
        serviceChargeBn: "৳ ১,৮০০ – ৩,০০০",
        gasStatusBn: "সিলিন্ডার গ্যাস বা সেন্ট্রাল এলপিজি নির্ভর",
        gasType: "cylinder",
        bachelorAllowed: true,
        bachelorNoteBn: "ব্যাচেলরদের জন্য কোনো বাধা নেই, নতুন ভবনগুলোতে ফ্ল্যাট খালি পাওয়া যায়।",
        tags: ["মেট্রোরেল সূচনা", "দিয়াবাড়ী কাশবন", "নির্মল বাতাস", "নতুন ফ্ল্যাট"],
        prosBn: ["মেট্রোরেলের প্রথম স্টেশন থেকেই খালি ট্রেনের সিট", "খোলামেলা দূষণমুক্ত বাতাস", "সুলভ ভাড়া"],
        consBn: ["সিলিন্ডার গ্যাস ব্যবহার করতে হয়", "কিছু ব্লকে রাস্তা এখনও পুরোপুরি তৈরি হয়নি"],
      },
    ],
  },

  // 5. BASHUNDHARA R/A
  {
    id: "bashundhara",
    nameBn: "বসুন্ধরা আবাসিক এলাকা",
    nameEn: "Bashundhara R/A",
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
    waterQualityBn: "বসুন্ধরা নিজস্ব ডিপ টিউবওয়েল পানি, অত্যন্ত পরিষ্কার ও মিষ্টি",
    metroConnectivityBn: "নিকটস্থ মেট্রো: কুড়িল বিশ্বরোড থেকে আগারগাঁও/উত্তরা লিংক",
    busConnectivityBn: "বসুন্ধরা গেট থেকে রাইদা, অনাবিল, তুরাগ, প্রজাপতি",
    bachelorFriendlyScoreBn: "★★★★★ (এনএসইউ, আইইউবি ও এআইইউবি শিক্ষার্থীদের সেরা হাব)",
    highlightsBn: "অত্যন্ত কঠোর প্রাইভেট সিকিউরিটি, নিজস্ব নিরাপত্তা বাহিনী ও পরিচ্ছন্ন পরিবেশ",
    recommendedForBn: "বিশ্ববিদ্যালয় শিক্ষার্থী ও আধুনিক পরিবার",
    isMetroCorridor: false,
    isBachelorFriendly: true,
    isAffordable: false,
    subAreas: [
      {
        id: "bashundhara-block-a-d",
        nameBn: "ব্লক A, B, C ও D (গেট ও বিশ্ববিদ্যালয় সংলগ্ন)",
        nameEn: "Blocks A, B, C & D",
        highlightTag: "NSU/IUB ও যমুনা ফিউচার পার্ক কাছে",
        descriptionBn: "বসুন্ধরার প্রধান প্রবেশদ্বার, এভারকেয়ার হাসপাতাল ও বিশ্ববিদ্যালয়গুলোর নিকটবর্তী। শিক্ষার্থী ও ডাক্তারদের প্রধান ঠিকানা।",
        family2BhkBn: "৳ ২০,০০০ – ৩২,০০০",
        family3BhkBn: "৳ ৩২,০০০ – ৬০,০০০",
        subletRoomBn: "৳ ৮,৫০০ – ১৫,০০০",
        bachelorSeatBn: "৳ ৪,৫০০ – ৭,০০০",
        serviceChargeBn: "৳ ৩,৫০০ – ৭,০০০",
        gasStatusBn: "সিলিন্ডার ও সেন্ট্রাল এলপিজি",
        gasType: "cylinder",
        bachelorAllowed: true,
        bachelorNoteBn: "এনএসইউ ও আইইউবি শিক্ষার্থীদের জন্য ব্যাচেলর ফ্ল্যাট অত্যন্ত সহজলভ্য।",
        tags: ["NSU কাছে", "IUB কাছে", "এভারকেয়ার হাসপাতাল", "প্রাইভেট গার্ড"],
        prosBn: ["হেঁটেই বিশ্ববিদ্যালয়ে যাওয়া যায়", "নিরাপত্তা ব্যবস্থা অসাধারণ"],
        consBn: ["ভাড়া ও সার্ভিস চার্জ উচ্চ"],
      },
      {
        id: "bashundhara-block-e-h",
        nameBn: "ব্লক E, F, G ও H",
        nameEn: "Blocks E, F, G & H",
        highlightTag: "শিক্ষার্থী মেস ও সাশ্রয়ী সাবলেট",
        descriptionBn: "বসুন্ধরা আবাসিক এলাকার মধ্যবর্তী ব্লকগুলো। শান্ত ও নিরিবিলি। প্রচুর শিক্ষার্থী হোস্টেল ও মেস রয়েছে।",
        family2BhkBn: "৳ ১৮,০০০ – ২৬,০০০",
        family3BhkBn: "৳ ২৬,০০০ – ৪৫,০০০",
        subletRoomBn: "৳ ৭,০০০ – ১১,০০০",
        bachelorSeatBn: "৳ ৩,৫০০ – ৫,৫০০",
        serviceChargeBn: "৳ ৩,০০০ – ৫,০০০",
        gasStatusBn: "সিলিন্ডার গ্যাস",
        gasType: "cylinder",
        bachelorAllowed: true,
        bachelorNoteBn: "ব্যাচেলরদের জন্য প্রচুর মেস ও অ্যাপার্টমেন্ট বরাদ্দ রয়েছে।",
        tags: ["মেস বেল্ট", "শান্ত পরিবেশ", "বাইক রাইড", "নিরাপদ"],
        prosBn: ["গেট সংলগ্ন ব্লকের চেয়ে ভাড়া কিছুটা কম", "শান্ত আবাসিক"],
        consBn: ["প্রধান গেট থেকে রিকশায় ৮-১০ মিনিট লাগে"],
      },
      {
        id: "bashundhara-block-i-n",
        nameBn: "ব্লক I থেকে N (নতুন ব্লকসমূহ)",
        nameEn: "Blocks I to N",
        highlightTag: "খোলামেলা বড় ফ্ল্যাট ও কম ভাড়া",
        descriptionBn: "বসুন্ধরার ভিতরের নতুন সম্প্রসারিত অংশ। খোলামেলা পরিবেশ, নতুন বিশাল ফ্ল্যাট এবং সাশ্রয়ী ভাড়া।",
        family2BhkBn: "৳ ১৪,০০০ – ২১,০০০",
        family3BhkBn: "৳ ২২,০০০ – ৩৫,০০০",
        subletRoomBn: "৳ ৫,৫০০ – ৯,০০০",
        bachelorSeatBn: "৳ ৩,০০০ – ৪,৫০০",
        serviceChargeBn: "৳ ২,৫০০ – ৪,০০০",
        gasStatusBn: "এলপিজি সিলিন্ডার",
        gasType: "cylinder",
        bachelorAllowed: true,
        bachelorNoteBn: "ব্যাচেলর ও পরিবার উভয়ের জন্যই সহজলভ্য।",
        tags: ["নতুন বড় ফ্ল্যাট", "নির্মল হাওয়া", "সাশ্রয়ী বসুন্ধরা", "খোলা মাঠ"],
        prosBn: ["বসুন্ধরার উন্নত পরিবেশে সবচেয়ে কম ভাড়ায় থাকা যায়", "নতুন ভবন"],
        consBn: ["গেট থেকে দূরত্ব বেশি, নিজস্ব বাইক/গাড়ি থাকলে ভালো"],
      },
    ],
  },

  // 6. BADDA, BANASREE & AFTABNAGAR
  {
    id: "badda-banasree",
    nameBn: "বাড্ডা, বনশ্রী ও আফতাবনগর",
    nameEn: "Badda, Banasree & Aftabnagar",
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
    waterQualityBn: "ওয়াসা পানি নিয়মিত, আফতাবনগরে পানি ফ্রেশ ও মিষ্টি",
    metroConnectivityBn: "নিকটস্থ মেট্রো: হাতিরঝিল ওয়াটার ট্যাক্সি লিংক ও রামপুরা ব্রিজ",
    busConnectivityBn: "রাইদা, অনাবিল, ভিক্টর ও তরঙ্গ প্লাস",
    bachelorFriendlyScoreBn: "★★★★☆ (ইস্ট ওয়েস্ট বিশ্ববিদ্যালয় শিক্ষার্থীদের মেস জোন)",
    highlightsBn: "হাতিরঝিলের কাছাকাছি মনোরম সান্ধ্য ভ্রমণ ও দ্রুত যোগাযোগের সুবিধা",
    recommendedForBn: "ইস্ট ওয়েস্ট শিক্ষার্থী, আইটি কর্মী ও মধ্যবিত্ত পরিবার",
    isMetroCorridor: false,
    isBachelorFriendly: true,
    isAffordable: true,
    subAreas: [
      {
        id: "banasree-a-m",
        nameBn: "বনশ্রী (ব্লক A থেকে M)",
        nameEn: "Banasree (Blocks A-M)",
        highlightTag: "পরিকল্পিত মধ্যবিত্ত আবাসিক",
        descriptionBn: "রামপুরা ব্রিজ সংলগ্ন সুপরিকল্পিত আবাসিক এলাকা। মসজিদ, নামীদামী স্কুল ও খোলামেলা চওড়া রাস্তা।",
        family2BhkBn: "৳ ১৪,০০০ – ২২,০০০",
        family3BhkBn: "৳ ২২,০০০ – ৩৫,০০০",
        subletRoomBn: "৳ ৬,৫০০ – ১০,০০০",
        bachelorSeatBn: "৳ ৩,০০০ – ৪,৫০০",
        serviceChargeBn: "৳ ২,০০০ – ৩,৮০০",
        gasStatusBn: "অধিকাংশে পাইপলাইন গ্যাস",
        gasType: "pipeline",
        bachelorAllowed: true,
        bachelorNoteBn: "ফ্যামিলি বিল্ডিং বেশি, তবে পেছনের ব্লকগুলোতে ব্যাচেলর মেস পাওয়া যায়।",
        tags: ["পরিকল্পিত ব্লক", "রামপুরা সংলগ্ন", "হাতিরঝিল কাছে", "পাইপলাইন গ্যাস"],
        prosBn: ["হাতিরঝিল ৫ মিনিটে হাঁটা পথ", "শান্তিময় পারিবারিক পরিবেশ"],
        consBn: ["রামপুরা ব্রিজে মাঝে মাঝে যানজট"],
      },
      {
        id: "aftabnagar",
        nameBn: "আফতাবনগর (Aftabnagar)",
        nameEn: "Aftabnagar",
        highlightTag: "ইস্ট ওয়েস্ট ইউনিভার্সিটি ও সবুজ মাঠ",
        descriptionBn: "ইস্ট ওয়েস্ট বিশ্ববিদ্যালয়ের ক্যাম্পাস সংলগ্ন খোলামেলা এলাকা। বিশাল মাঠ, গরুর হাটের মাঠ ও উন্মুক্ত নির্মল বাতাস।",
        family2BhkBn: "৳ ১৩,০০০ – ২০,০০০",
        family3BhkBn: "৳ ২০,০০০ – ৩২,০০০",
        subletRoomBn: "৳ ৫,৫০০ – ৯,০০০",
        bachelorSeatBn: "৳ ২,৮০০ – ৪,২০০",
        serviceChargeBn: "৳ ১,৮০০ – ৩,২০০",
        gasStatusBn: "সিলিন্ডার গ্যাস নির্ভর",
        gasType: "cylinder",
        bachelorAllowed: true,
        bachelorNoteBn: "ইস্ট ওয়েস্ট বিশ্ববিদ্যালয়ের হাজারো শিক্ষার্থীর জন্য মেস স্বৰ্গ।",
        tags: ["ইস্ট ওয়েস্ট ক্যাম্পাস", "খোলা মাঠ", "নির্মল বাতাস", "মেস প্যারাডাইস"],
        prosBn: ["হেঁটেই বিশ্ববিদ্যালয়ে যাওয়া যায়", "খোলামেলা বাতাস"],
        consBn: ["সিলিন্ডার গ্যাস ব্যবহার করতে হয়"],
      },
      {
        id: "merul-badda-hatirjheel",
        nameBn: "মেরুল বাড্ডা ও হাতিরঝিল পাড়",
        nameEn: "Merul Badda & Hatirjheel",
        highlightTag: "হাতিরঝিল ওয়াটার ট্যাক্সি লিংক",
        descriptionBn: "হাতিরঝিলের ঠিক পূর্ব পাড়ে। হাতিরঝিল চক্রাকার বাস ও ওয়াটার ট্যাক্সিতে এফডিসি/কারওয়ান বাজারে ৮ মিনিটে যাওয়া যায়।",
        family2BhkBn: "৳ ১২,০০০ – ১৮,০০০",
        family3BhkBn: "৳ ১৮,০০০ – ২৮,০০০",
        subletRoomBn: "৳ ৫,০০০ – ৮,০০০",
        bachelorSeatBn: "৳ ২,৫০০ – ৩,৮০০",
        serviceChargeBn: "৳ ১,৫০০ – ২,৮০০",
        gasStatusBn: "মিশ্র (পুরনোতে পাইপলাইন, নতুনতে সিলিন্ডার)",
        gasType: "mixed",
        bachelorAllowed: true,
        bachelorNoteBn: "ব্যাচেলরদের জন্য অত্যন্ত সহজলভ্য।",
        tags: ["হাতিরঝিল ওয়াটার ট্যাক্সি", "দ্রুত যোগাযোগ", "সুলভ", "ব্র্যাক ইউনিভার্সিটি কাছে"],
        prosBn: ["হাতিরঝিল দিয়ে জ্যামমুক্ত যাতায়াত", "সুলভ বাসা ভাড়া"],
        consBn: ["কিছু গলি কিছুটা ঘিঞ্জি"],
      },
    ],
  },

  // 7. FARMGATE, TEJGAON & GREEN ROAD
  {
    id: "farmgate-tejgaon",
    nameBn: "ফার্মগেট ও তেজগাঁও",
    nameEn: "Farmgate & Tejgaon",
    zoneBn: "কেন্দ্রীয় সংযোগ জোন (মেট্রো হাব)",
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
    gasStatusBn: "পাইপলাইন গ্যাস নিয়মিত ও চাপ ভালো",
    gasType: "pipeline",
    waterQualityBn: "ওয়াসা পানি নিয়মিত পাওয়া যায়",
    metroConnectivityBn: "সরাসরি ফার্মগেট ও বিজয় সরণি মেট্রো স্টেশন",
    busConnectivityBn: "ঢাকার প্রায় ৯০% লোকাল বাসের সংযোগ পয়েন্ট",
    bachelorFriendlyScoreBn: "★★★★★ (কোচিং ও জব প্রিপারেশনের রাজধানী)",
    highlightsBn: "মেট্রোরেল স্টেশন, মেডিকেল ও বিসিএস কোচিংয়ের প্রাণকেন্দ্র",
    recommendedForBn: "জব সিকার, শিক্ষার্থী ও কেন্দ্রস্থলে অফিস করা চাকরিজীবী",
    isMetroCorridor: true,
    isBachelorFriendly: true,
    isAffordable: true,
    subAreas: [
      {
        id: "farmgate-indira-road",
        nameBn: "ফার্মগেট ও ইন্দিরা রোড",
        nameEn: "Farmgate & Indira Road",
        highlightTag: "কোচিং ও মেসের রাজধানী",
        descriptionBn: "বিসিএস, মেডিকেল ও বিশ্ববিদ্যালয় ভর্তি কোচিংয়ের হাব। ঢাকায় নতুন আসা চাকরিপ্রার্থী ও শিক্ষার্থীদের সবচেয়ে বড় মেস অঞ্চল।",
        family2BhkBn: "৳ ১৬,০০০ – ২৫,০০০",
        family3BhkBn: "৳ ২৬,০০০ – ৪২,০০০",
        subletRoomBn: "৳ ৬,৫০০ – ১১,০০০",
        bachelorSeatBn: "৳ ৩,২০০ – ৫,০০০",
        serviceChargeBn: "৳ ২,০০০ – ৪,০০০",
        gasStatusBn: "পাইপলাইন গ্যাস নিয়মিত",
        gasType: "pipeline",
        bachelorAllowed: true,
        bachelorNoteBn: "ব্যাচেলরদের জন্য অবারিত সুযোগ, হাজার হাজার মেস।",
        tags: ["মেট্রো ফার্মগেট", "কোচিং হাব", "মেস ক্যাপিটাল", "রাত জাগা ঢাকা"],
        prosBn: ["মেট্রো ও যেকোনো বাসের চূড়ান্ত কেন্দ্রবিন্দু", "সব ধরনের বই ও খাবারের সুবিধা"],
        consBn: ["কোলাহল ও মানুষের ভিড় বেশি"],
      },
      {
        id: "manipuri-para",
        nameBn: "মণিপুরিপাড়া (জাতীয় সংসদ সংলগ্ন)",
        nameEn: "Manipuri Para",
        highlightTag: "শান্ত ও সরকারি আবাসিক আবহ",
        descriptionBn: "জাতীয় সংসদ ভবনের পেছনের শান্ত ছায়াঘেরা আবাসিক এলাকা। সরকারি কর্মকর্তা ও মধ্যবিত্তদের অত্যন্ত পরিপাটি ও মার্জিত প্রতিবেশী।",
        family2BhkBn: "৳ ১৮,০০০ – ২৮,০০০",
        family3BhkBn: "৳ ২৮,০০০ – ৪৫,০০০",
        subletRoomBn: "৳ ৭,৫০০ – ১৩,০০০",
        bachelorSeatBn: "৳ ৩,৮০০ – ৫,৫০০",
        serviceChargeBn: "৳ ২,৫০০ – ৪,৫০০",
        gasStatusBn: "পাইপলাইন গ্যাস স্বাভাবিক",
        gasType: "pipeline",
        bachelorAllowed: true,
        bachelorNoteBn: "মার্জিত ব্যাচেলর ও অফিসারদের মেস অনুমোদিত।",
        tags: ["সংসদ ভবন সংলগ্ন", "শান্ত আবাসিক", "বিজয় সরণি মেট্রো", "গাছগাছালি"],
        prosBn: ["ফার্মগেটের কোলাহলের ভেতর শান্তিময় দ্বীপ", "চন্দ্রিমা উদ্যান ও সংসদ ভবনে হাঁটার সুযোগ"],
        consBn: ["ভাড়া কিছুটা বেশি"],
      },
      {
        id: "green-road-panthapath",
        nameBn: "গ্রীন রোড ও পান্থপথ",
        nameEn: "Green Road & Panthapath",
        highlightTag: "স্কয়ার হাসপাতাল ও ডেন্টাল জোন",
        descriptionBn: "স্কয়ার হাসপাতাল, কমফোর্ট ও সেন্ট্রাল হাসপাতাল সংলগ্ন। ডাক্তার, নার্স ও ফার্মাসিস্টদের জন্য সেরা এলাকা।",
        family2BhkBn: "৳ ১৭,০০০ – ২৬,০০০",
        family3BhkBn: "৳ ২৭,০০০ – ৪৬,০০০",
        subletRoomBn: "৳ ৭,০০০ – ১২,০০০",
        bachelorSeatBn: "৳ ৩,৫০০ – ৫,০০০",
        serviceChargeBn: "৳ ২,৫০০ – ৪,৫০০",
        gasStatusBn: "পাইপলাইন গ্যাস নিয়মিত",
        gasType: "pipeline",
        bachelorAllowed: true,
        bachelorNoteBn: "ডাক্তার ও মেডিকেল শিক্ষার্থীদের মেস প্রচুর।",
        tags: ["স্কয়ার হাসপাতাল", "বসুন্ধরা সিটি কাছে", "ডাক্তারদের পছন্দ", "সেন্ট্রাল"],
        prosBn: ["বসুন্ধরা সিটি শপিং মল ও হাসপাতাল ২ মিনিটে", "কেন্দ্রীয় যোগাযোগ"],
        consBn: ["যানজট হতে পারে"],
      },
    ],
  },

  // 8. GULSHAN & BANANI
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
    family3BhkNum: [60000, 150000],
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
    isMetroCorridor: false,
    isBachelorFriendly: false,
    isAffordable: false,
    subAreas: [
      {
        id: "gulshan-1-2",
        nameBn: "গুলশান ১ ও ২ (কূটনৈতিক জোন)",
        nameEn: "Gulshan 1 & 2",
        highlightTag: "আন্তর্জাতিক মানের লাক্সারি",
        descriptionBn: "কূটনৈতিক দূতাবাস, বহুজাতিক করপোরেট হেডকোয়ার্টার ও সর্বোচ্চ নিরাপত্তা বেষ্টিত আধুনিক কনডোমিনিয়াম।",
        family2BhkBn: "৳ ৪৫,০০০ – ৮০,০০০",
        family3BhkBn: "৳ ৭৫,০০০ – ২,০০,০০০+",
        subletRoomBn: "৳ ১৫,০০০ – ৩০,০০০",
        bachelorSeatBn: "৳ ৮,০০০ – ১৪,০০০ (করপোরেট শেয়ারিং)",
        serviceChargeBn: "৳ ৮,০০০ – ২০,০০০",
        gasStatusBn: "সেন্ট্রাল পাইপলাইন ও এলপিজি",
        gasType: "pipeline",
        bachelorAllowed: false,
        bachelorNoteBn: "সাধারণ ব্যাচেলর মেস পাওয়া অসম্ভব, মাল্টিন্যাশনাল কর্মীরা গ্রুপ করে ফ্ল্যাট নেন।",
        tags: ["ডিপ্লোম্যাটিক জোন", "হাই সিকিউরিটি", "লাক্সারি কনডো", "কর্পোরেট"],
        prosBn: ["আন্তর্জাতিক মানের জীবনযাত্রা", "সর্বোচ্চ নিরাপত্তা ও পরিচ্ছন্নতা"],
        consBn: ["ভাড়া ও জীবনযাত্রার খরচ অত্যন্ত ব্যয়বহুল"],
      },
      {
        id: "banani-blocks",
        nameBn: "বনানী (ব্লক A থেকে F)",
        nameEn: "Banani (Blocks A-F)",
        highlightTag: "ক্যাফে, ক্লাব ও এক্সিকিউটিভ ফ্ল্যাট",
        descriptionBn: "রোড ১১-এর ক্যাফে ও বুটিক সংস্কৃতি সংলগ্ন। তরুণ করপোরেট এক্সিকিউটিভ ও ফ্যাশনেবল আধুনিক পরিবারের প্রথম পছন্দ।",
        family2BhkBn: "৳ ৩৫,০০০ – ৬০,০০০",
        family3BhkBn: "৳ ৬০,০০০ – ১,২০,০০০",
        subletRoomBn: "৳ ১২,০০০ – ২২,০০০",
        bachelorSeatBn: "৳ ৬,০০০ – ১০,০০০",
        serviceChargeBn: "৳ ৫,০০০ – ১২,০০০",
        gasStatusBn: "পাইপলাইন গ্যাস নিয়মিত",
        gasType: "pipeline",
        bachelorAllowed: true,
        bachelorNoteBn: "করপোরেট চাকরিজীবীদের শেয়ারিং ফ্ল্যাট পাওয়া যায়।",
        tags: ["রোড ১১ ক্যাফে", "করপোরেট হাব", "আধুনিক লাইফস্টাইল", "বনানী ক্লাব"],
        prosBn: ["ঢাকার সেরা ফুড ও লাইফস্টাইল স্ট্রিট", "রেলস্টেশন ও বিমানবন্দর সহজ সংযোগ"],
        consBn: ["উচ্চ ভাড়া"],
      },
      {
        id: "mohakhali-dohs",
        nameBn: "মহাখালী ডিওএইচএস (Mohakhali DOHS)",
        nameEn: "Mohakhali DOHS",
        highlightTag: "নিরাপদ গেটেড সামরিক কমিউনিটি",
        descriptionBn: "মহাখালী সংলগ্ন সম্পূর্ণ গেটেড ও কঠোর সামরিক নিরাপত্তা বেষ্টিত এলাকা। সম্পূর্ণ শব্দহীন, সুশৃঙ্খল ও বাচ্চাদের জন্য নিরাপদ।",
        family2BhkBn: "৳ ৩০,০০০ – ৫০,০০০",
        family3BhkBn: "৳ ৫০,০০০ – ৯০,০০০",
        subletRoomBn: "৳ ১০,০০০ – ১৮,০০০",
        bachelorSeatBn: "🚫 ব্যাচেলর সম্পূর্ণ নিষিদ্ধ",
        serviceChargeBn: "৳ ৪,৫০০ – ৯,০০০",
        gasStatusBn: "পাইপলাইন গ্যাস সম্পূর্ণ স্বাভাবিক",
        gasType: "pipeline",
        bachelorAllowed: false,
        bachelorNoteBn: "সামরিক বিধিমালার কারণে ব্যাচেলর মেস কোনোভাবেই অনুমোদিত নয়।",
        tags: ["গেটেড সিকিউরিটি", "সামরিক শৃঙ্খলা", "শব্দহীন", "পরিচ্ছন্ন"],
        prosBn: ["ঢাকার অন্যতম নিরাপদ ও পরিচ্ছন্ন আবাসিক", "পার্ক ও ওয়াকওয়ের চমৎকার সুবিধা"],
        consBn: ["বহিরাগত প্রবেশে নিরাপত্তা তল্লাশি"],
      },
    ],
  },

  // 9. OLD DHAKA
  {
    id: "old-dhaka",
    nameBn: "পুরান ঢাকা",
    nameEn: "Old Dhaka",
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
    gasStatusBn: "অধিকাংশ জায়গায় পাইপলাইন গ্যাস, কিছু গলিতে দুপুরে চাপ কম থাকে",
    gasType: "pipeline",
    waterQualityBn: "ওয়াসা পানি গভীর টিউবওয়েল মিশ্রিত",
    metroConnectivityBn: "নিকটস্থ মেট্রো: ঢাকা বিশ্ববিদ্যালয় বা সচিবালয় স্টেশন",
    busConnectivityBn: "আজমিরী, সুপ্রভাত, সদরঘাট লোকাল বাস ও রিকশা",
    bachelorFriendlyScoreBn: "★★★★☆ (জগন্নাথ বিশ্ববিদ্যালয় ও বুয়েট শিক্ষার্থীদের মেস হাব)",
    highlightsBn: "সুলভ কাঁচাবাজার, বিখ্যাত সুস্বাদু ঐতিহ্যবাহী খাবার ও আন্তরিক আতিথেয়তা",
    recommendedForBn: "জবি/বুয়েট/ঢামেক শিক্ষার্থী, ব্যবসায়ী ও আদি ঢাকাবাসী",
    isMetroCorridor: false,
    isBachelorFriendly: true,
    isAffordable: true,
    subAreas: [
      {
        id: "wari-narinda",
        nameBn: "ওয়ারী ও নারিন্দা (Wari & Narinda)",
        nameEn: "Wari & Narinda",
        highlightTag: "পুরান ঢাকার সবচেয়ে বনেদি ও আধুনিক",
        descriptionBn: "পুরান ঢাকার একমাত্র সুপরিকল্পিত গ্রিড প্যাটার্নের আবাসিক এলাকা। চওড়া রাস্তা, নামীদামী ব্র্যান্ডের আউটলেট ও আধুনিক অ্যাপার্টমেন্ট।",
        family2BhkBn: "৳ ১৪,০০০ – ২২,০০০",
        family3BhkBn: "৳ ২২,০০০ – ৩৬,০০০",
        subletRoomBn: "৳ ৬,০০০ – ১০,০০০",
        bachelorSeatBn: "৳ ৩,০০০ – ৪,৫০০",
        serviceChargeBn: "৳ ২,০০০ – ৩,৫০০",
        gasStatusBn: "পাইপলাইন গ্যাস নিয়মিত",
        gasType: "pipeline",
        bachelorAllowed: true,
        bachelorNoteBn: "ফ্যামিলি বিল্ডিং বেশি, তবে মার্জিত ব্যাচেলরদের সাবলেট মেলে।",
        tags: ["র‍্যাংকিন স্ট্রিট", "চওড়া রাস্তা", "ঐতিহ্যবাহী বনেদি", "নিরাপদ"],
        prosBn: ["পুরান ঢাকার সেরা জীবনমান", "র‍্যাংকিন স্ট্রিটে সব শপিং সুবিধা"],
        consBn: ["ভাড়া পুরান ঢাকার অন্যান্য এলাকার চেয়ে বেশি"],
      },
      {
        id: "lalbagh-chawkbazar",
        nameBn: "লালবাগ ও চকবাজার",
        nameEn: "Lalbagh & Chawkbazar",
        highlightTag: "বুয়েট ও ঢাবি শিক্ষার্থীদের মেস",
        descriptionBn: "ঐতিহাসিক লালবাগ কেল্লা ও চকবাজার সংলগ্ন। বুয়েট, ঢাকা বিশ্ববিদ্যালয় ও ঢামেক শিক্ষার্থীদের সবচেয়ে কাছের সাশ্রয়ী মেস এলাকা।",
        family2BhkBn: "৳ ১০,০০০ – ১৬,০০০",
        family3BhkBn: "৳ ১৬,০০০ – ২৫,০০০",
        subletRoomBn: "৳ ৪,৫০০ – ৭,০০০",
        bachelorSeatBn: "৳ ২,২০০ – ৩,৫০০",
        serviceChargeBn: "৳ ১,০০০ – ২,০০০",
        gasStatusBn: "পাইপলাইন গ্যাস (দুপুরে প্রেশার কিছুটা কম)",
        gasType: "pipeline",
        bachelorAllowed: true,
        bachelorNoteBn: "বুয়েট ও ঢাবি শিক্ষার্থীদের শত শত মেস রয়েছে।",
        tags: ["বুয়েট কাছে", "ঢাবি কাছে", "লালবাগ কেল্লা", "সুলভ খাবার"],
        prosBn: ["ক্যাম্পাসে হেঁটে যাওয়া যায়", "খাবারের খরচ অবিশ্বাস্য রকম কম"],
        consBn: ["গলিগুলো সরু ও ঘনবসতিপূর্ণ"],
      },
      {
        id: "sutrapur-sadarghat",
        nameBn: "সূত্রাপুর, আরমানিটোলা ও সদরঘাট",
        nameEn: "Sutrapur & Sadarghat",
        highlightTag: "জগন্নাথ বিশ্ববিদ্যালয় ও নদী সংযোগ",
        descriptionBn: "জগন্নাথ বিশ্ববিদ্যালয় ও সদরঘাট লঞ্চ টার্মিনাল সংলগ্ন। নদীর হাওয়া, বাণিজ্যিক মোকাম ও শিক্ষার্থীদের মেস এলাকা।",
        family2BhkBn: "৳ ৯,৫০০ – ১৫,০০০",
        family3BhkBn: "৳ ১৫,০০০ – ২৪,০০০",
        subletRoomBn: "৳ ৪,০০০ – ৬,৫০০",
        bachelorSeatBn: "৳ ২,০০০ – ৩,২০০",
        serviceChargeBn: "৳ ১,০০০ – ১,৮০০",
        gasStatusBn: "পাইপলাইন গ্যাস বিদ্যমান",
        gasType: "pipeline",
        bachelorAllowed: true,
        bachelorNoteBn: "জবি শিক্ষার্থীদের মেস ও হোস্টেল সহজলভ্য।",
        tags: ["জবি ক্যাম্পাস", "সদরঘাট লঞ্চ", "ব্যবসায়িক মোকাম", "সুলভ"],
        prosBn: ["ভাড়া অত্যন্ত সাশ্রয়ী", "লঞ্চ ভ্রমণ ও ব্যবসা বাণিজ্য সহজ"],
        consBn: ["সদরঘাটমুখী ট্রাফিক জ্যাম থাকে"],
      },
    ],
  },

  // 10. MALIBAGH, SHANTINAGAR & MOGHBAZAR
  {
    id: "malibagh-mouchak",
    nameBn: "মালিবাগ ও শান্তিনগর",
    nameEn: "Malibagh & Shantinagar",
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
    isMetroCorridor: false,
    isBachelorFriendly: true,
    isAffordable: true,
    subAreas: [
      {
        id: "shantinagar-siddheswari",
        nameBn: "শান্তিনগর ও সিদ্ধেশ্বরী",
        nameEn: "Shantinagar & Siddheswari",
        highlightTag: "ভিকারুননিসা ও সুশীল পরিবার",
        descriptionBn: "ভিকারুননিসা নূন স্কুল ও উইলস লিটল ফ্লাওয়ার সংলগ্ন। মতিঝিল ব্যাংকপাড়ার কর্মকর্তা ও পারিবারিক বসবাসের আদর্শ ঠিকানা।",
        family2BhkBn: "৳ ১৮,০০০ – ২৮,০০০",
        family3BhkBn: "৳ ২৮,০০০ – ৪৫,০০০",
        subletRoomBn: "৳ ৭,৫০০ – ১২,০০০",
        bachelorSeatBn: "৳ ৩,৮০০ – ৫,৫০০",
        serviceChargeBn: "৳ ২,৫০০ – ৪,৮০০",
        gasStatusBn: "পাইপলাইন গ্যাস নিয়মিত",
        gasType: "pipeline",
        bachelorAllowed: false,
        bachelorNoteBn: "পারিবারিক এলাকা, ব্যাচেলর মেস বেশ সীমিত।",
        tags: ["ভিকারুননিসা স্কুল", "মতিঝিল লিংক", "শান্ত আবাসিক", "পারিবারিক"],
        prosBn: ["বাচ্চাদের স্কুলের সুবর্ণ সুযোগ", "মতিঝিল অফিসে ১০ মিনিটে যাতায়াত"],
        consBn: ["স্কুল শুরুর সময় রাস্তায় জ্যাম থাকে"],
      },
      {
        id: "malibagh-mouchak-flyover",
        nameBn: "মালিবাগ ও মৌচাক মোড়",
        nameEn: "Malibagh & Mouchak",
        highlightTag: "মৌচাক মার্কেট ও ফ্লাইওভার হাব",
        descriptionBn: "মৌচাক মোড় ও মালিবাগ ফ্লাইওভার সংযোগস্থল। কেনাকাটা, কাঁচাবাজার ও ঢাকার যেকোনো প্রান্তে বাসে চলাচলের অন্যতম বড় টার্মিনাস।",
        family2BhkBn: "৳ ১৫,০০০ – ২৪,০০০",
        family3BhkBn: "৳ ২৪,০০০ – ৩৮,০০০",
        subletRoomBn: "৳ ৬,৫০০ – ১০,০০০",
        bachelorSeatBn: "৳ ৩,২০০ – ৪,৫০০",
        serviceChargeBn: "৳ ২,০০০ – ৩,৮০০",
        gasStatusBn: "পাইপলাইন গ্যাস স্বাভাবিক",
        gasType: "pipeline",
        bachelorAllowed: true,
        bachelorNoteBn: "চাকরিজীবী ও শিক্ষার্থীদের জন্য মেস সুবিধা প্রচুর।",
        tags: ["মৌচাক মার্কেট", "ফ্লাইওভার হাব", "শপিং মল", "বাস nexus"],
        prosBn: ["ফ্লাইওভার দিয়ে যানজট এড়িয়ে দ্রুত চলাচল", "মার্কেট ও কাঁচাবাজার সংলগ্ন"],
        consBn: ["মোড়ে সারাদিন ব্যস্ততা থাকে"],
      },
      {
        id: "moghbazar-dilu-road",
        nameBn: "মগবাজার ও দিলু রোড",
        nameEn: "Moghbazar & Dilu Road",
        highlightTag: "কারওয়ান বাজার ও তেজগাঁও সংযোগ",
        descriptionBn: "কারওয়ান বাজার, বাংলামোটর ও তেজগাঁও শিল্পাঞ্চলের সংলগ্ন। মিডিয়া কর্মী, ব্যবসায়ী ও চাকরিজীবীদের অত্যন্ত পছন্দের কেন্দ্রস্থল।",
        family2BhkBn: "৳ ১৪,০০০ – ২৩,০০০",
        family3BhkBn: "৳ ২৩,০০০ – ৩৬,০০০",
        subletRoomBn: "৳ ৬,০০০ – ৯,৫০০",
        bachelorSeatBn: "৳ ৩,০০০ – ৪,৫০০",
        serviceChargeBn: "৳ ২,০০০ – ৩,৮০০",
        gasStatusBn: "পাইপলাইন গ্যাস নিয়মিত",
        gasType: "pipeline",
        bachelorAllowed: true,
        bachelorNoteBn: "ব্যাচেলর মেস ও চাকরিজীবীদের শেয়ারিং ফ্ল্যাট সহজলভ্য।",
        tags: ["দিলু রোড", "বাংলামোটর কাছে", "কারওয়ান বাজার লিংক", "সেন্ট্রাল"],
        prosBn: ["কারওয়ান বাজার ও বাংলামোটরে ৫ মিনিটে যাওয়া যায়", "সুলভ ভাড়া"],
        consBn: ["বৃষ্টির দিনে কিছু রাস্তায় পানি জমতে পারে"],
      },
    ],
  },
];

export default function HouseRentPage() {
  const [selectedAreaId, setSelectedAreaId] = useState<string>("all");
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<
    "all" | "metro" | "bachelor" | "affordable"
  >("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<"directory" | "calculator" | "cims_rules" | "checklist">(
    "directory"
  );

  // Sub-Area Detailed Modal state
  const [selectedSubArea, setSelectedSubArea] = useState<{
    subArea: SubAreaProfile;
    parentAreaName: string;
  } | null>(null);

  // Calculator State
  const [calcArea, setCalcArea] = useState<string>("mohammadpur");
  const [calcFlatType, setCalcFlatType] = useState<"bachelor" | "sublet" | "2bhk" | "3bhk">("2bhk");
  const [calcIncludeUtilities, setCalcIncludeUtilities] = useState<boolean>(true);

  // Filtered dataset
  const filteredAreas = useMemo(() => {
    return DHAKA_AREA_RENTS.filter((area) => {
      if (selectedAreaId !== "all" && area.id !== selectedAreaId) return false;

      if (activeCategoryFilter === "metro" && !area.isMetroCorridor) return false;
      if (activeCategoryFilter === "bachelor" && !area.isBachelorFriendly) return false;
      if (activeCategoryFilter === "affordable" && !area.isAffordable) return false;

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const subAreaText = area.subAreas.map((s) => s.nameBn + " " + s.nameEn + " " + s.descriptionBn).join(" ");
        const pool = (
          area.nameBn +
          " " +
          area.nameEn +
          " " +
          area.zoneBn +
          " " +
          area.highlightsBn +
          " " +
          area.recommendedForBn +
          " " +
          subAreaText
        ).toLowerCase();
        return pool.includes(q);
      }
      return true;
    });
  }, [selectedAreaId, activeCategoryFilter, searchQuery]);

  // Selected Calculator Area
  const selectedCalcAreaObj = useMemo(() => {
    return DHAKA_AREA_RENTS.find((a) => a.id === calcArea) || DHAKA_AREA_RENTS[0];
  }, [calcArea]);

  // Calculated Budget Details
  const calculatedBudget = useMemo(() => {
    let baseMin = 0;
    let baseMax = 0;
    let label = "";

    switch (calcFlatType) {
      case "bachelor":
        baseMin = selectedCalcAreaObj.bachelorSeatNum[0];
        baseMax = selectedCalcAreaObj.bachelorSeatNum[1];
        label = "১টি ব্যাচেলর মেস সিট";
        break;
      case "sublet":
        baseMin = selectedCalcAreaObj.subletRoomNum[0];
        baseMax = selectedCalcAreaObj.subletRoomNum[1];
        label = "১টি সাবলেট রুম (বাথরুমসহ)";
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
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 pb-20 font-sans">
      {/* Top Header / Breadcrumb */}
      <div className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between text-xs">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-bold text-emerald-600 hover:text-emerald-700 dark:text-emerald-400"
          >
            <span>← মূল পাতায় ফিরে যান</span>
          </Link>
          <span className="text-zinc-500 font-medium hidden sm:inline">
            সঠিক সময়ে সঠিক ঠিকানায় • KhujeDekho Civic Housing Hub
          </span>
        </div>
      </div>

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-emerald-950 via-teal-950 to-zinc-950 text-white pt-8 pb-12 px-4 sm:px-6 lg:px-8 border-b border-emerald-500/20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#34d399_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
        <div className="mx-auto max-w-5xl space-y-4 text-center relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/20 border border-emerald-400/30 px-4 py-1.5 text-xs font-black text-emerald-300 backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
            <span>ঢাকা এরিয়া ও উপ-এলাকা ভিত্তিক বাসা ও ফ্ল্যাট ভাড়া নির্দেশিকা ২০২৬</span>
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight font-sans text-white">
            ঢাকায় কোন এলাকায় বাসা ভাড়া কত?
          </h1>

          <p className="text-xs sm:text-sm text-emerald-100/90 max-w-3xl mx-auto font-normal leading-relaxed">
            মোহাম্মদপুর (জাপান গার্ডেন সিটি, রিং রোড, তাজমহল রোড), মিরপুর (১০, ১১, শেওড়াপাড়া), ধানমন্ডি, উত্তরা, বসুন্ধরা ও পুরান ঢাকাসহ সকল এলাকার ব্যাচেলর মেস, সাবলেট ও ফ্যামিলি ফ্ল্যাট ভাড়া, গ্যাস-পানির অবস্থা ও মাসিক খরচের পূর্ণাঙ্গ গাইড।
          </p>

          {/* Navigation Mode Tabs */}
          <div className="flex items-center justify-center gap-2 pt-2 flex-wrap">
            <button
              onClick={() => setActiveTab("directory")}
              className={`px-4 py-2.5 rounded-2xl text-xs font-black transition-all cursor-pointer flex items-center gap-1.5 ${
                activeTab === "directory"
                  ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/30 scale-105"
                  : "bg-white/10 text-emerald-100 hover:bg-white/20 border border-white/10"
              }`}
            >
              <Building2 className="h-4 w-4" />
              <span>এরিয়া ও উপ-এলাকার তালিকা</span>
            </button>

            <button
              onClick={() => setActiveTab("calculator")}
              className={`px-4 py-2.5 rounded-2xl text-xs font-black transition-all cursor-pointer flex items-center gap-1.5 ${
                activeTab === "calculator"
                  ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/30 scale-105"
                  : "bg-white/10 text-emerald-100 hover:bg-white/20 border border-white/10"
              }`}
            >
              <Calculator className="h-4 w-4" />
              <span>মাসিক বাজেট ক্যালকুলেটর</span>
            </button>

            <button
              onClick={() => setActiveTab("checklist")}
              className={`px-4 py-2.5 rounded-2xl text-xs font-black transition-all cursor-pointer flex items-center gap-1.5 ${
                activeTab === "checklist"
                  ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/30 scale-105"
                  : "bg-white/10 text-emerald-100 hover:bg-white/20 border border-white/10"
              }`}
            >
              <ShieldCheck className="h-4 w-4" />
              <span>ভাড়া নেওয়ার ১০টি সতর্কতা</span>
            </button>

            <button
              onClick={() => setActiveTab("cims_rules")}
              className={`px-4 py-2.5 rounded-2xl text-xs font-black transition-all cursor-pointer flex items-center gap-1.5 ${
                activeTab === "cims_rules"
                  ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/30 scale-105"
                  : "bg-white/10 text-emerald-100 hover:bg-white/20 border border-white/10"
              }`}
            >
              <FileText className="h-4 w-4" />
              <span>DMP সিআইএমএস ফরম ও নিয়ম</span>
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
            <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 sm:p-5 shadow-sm space-y-3">
              <div className="flex flex-col sm:flex-row items-center gap-3">
                <div className="relative flex-1 w-full">
                  <Search className="absolute left-3.5 top-3 h-4 w-4 text-zinc-400" />
                  <input
                    type="text"
                    placeholder="এলাকা বা উপ-এলাকা খুঁজুন (যেমন: জাপান গার্ডেন সিটি, রিং রোড, শেওড়াপাড়া, দিয়াবাড়ী, বসিলা, বনশ্রী)..."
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

              {/* Segmented Preset Category Filter Pills */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none text-xs font-bold border-t border-zinc-100 dark:border-zinc-800 pt-3">
                <span className="text-zinc-400 shrink-0 text-xs mr-1">ফিল্টার:</span>
                <button
                  onClick={() => setActiveCategoryFilter("all")}
                  className={`px-3.5 py-1.5 rounded-full transition-all shrink-0 ${
                    activeCategoryFilter === "all"
                      ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 font-black shadow-xs"
                      : "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300 hover:bg-zinc-200"
                  }`}
                >
                  সকল এলাকা
                </button>
                <button
                  onClick={() => setActiveCategoryFilter("metro")}
                  className={`px-3.5 py-1.5 rounded-full transition-all shrink-0 flex items-center gap-1.5 ${
                    activeCategoryFilter === "metro"
                      ? "bg-emerald-600 text-white font-black shadow-xs"
                      : "bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 hover:bg-emerald-100"
                  }`}
                >
                  <Train className="h-3.5 w-3.5" />
                  <span>🚇 মেট্রোরেল করিডোর (মিরপুর/উত্তরা/ফার্মগেট)</span>
                </button>
                <button
                  onClick={() => setActiveCategoryFilter("bachelor")}
                  className={`px-3.5 py-1.5 rounded-full transition-all shrink-0 flex items-center gap-1.5 ${
                    activeCategoryFilter === "bachelor"
                      ? "bg-amber-600 text-white font-black shadow-xs"
                      : "bg-amber-50 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 hover:bg-amber-100"
                  }`}
                >
                  <Users className="h-3.5 w-3.5" />
                  <span>🎓 ব্যাচেলর ও মেস ফ্রেন্ডলি</span>
                </button>
                <button
                  onClick={() => setActiveCategoryFilter("affordable")}
                  className={`px-3.5 py-1.5 rounded-full transition-all shrink-0 flex items-center gap-1.5 ${
                    activeCategoryFilter === "affordable"
                      ? "bg-sky-600 text-white font-black shadow-xs"
                      : "bg-sky-50 text-sky-800 dark:bg-sky-950/60 dark:text-sky-300 hover:bg-sky-100"
                  }`}
                >
                  <Coins className="h-3.5 w-3.5" />
                  <span>💵 সাশ্রয়ী বাজেট (২-বেড &lt; ২০ হাজার)</span>
                </button>
              </div>
            </div>

            {/* Area Rent Cards Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredAreas.map((area) => (
                <div
                  key={area.id}
                  className="rounded-3xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 sm:p-6 shadow-sm hover:shadow-xl transition-all duration-300 space-y-4 relative overflow-hidden flex flex-col justify-between"
                >
                  <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-emerald-500 via-teal-400 to-sky-500" />

                  <div>
                    {/* Header */}
                    <div className="flex items-start justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-[10px] font-black uppercase text-emerald-600 dark:text-emerald-400 tracking-wider">
                            {area.zoneBn}
                          </span>
                          {area.isMetroCorridor && (
                            <span className="px-2 py-0.2 rounded-full bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300 text-[10px] font-bold">
                              🚇 মেট্রোরেল সুবিধা
                            </span>
                          )}
                        </div>
                        <h3 className="text-xl font-black text-zinc-900 dark:text-white flex items-center gap-1.5 mt-0.5">
                          <span>📍 {area.nameBn}</span>
                        </h3>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 font-medium leading-relaxed">
                          {area.highlightsBn}
                        </p>
                      </div>

                      <span className="text-[11px] font-bold text-sky-700 dark:text-sky-300 bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800 px-2.5 py-1 rounded-xl shrink-0">
                        অগ্রিম: {area.advanceMonthsBn}
                      </span>
                    </div>

                    {/* Pricing Matrix 4-Tier */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs mt-4">
                      {/* 1. Bachelor Seat */}
                      <div className="p-2.5 rounded-2xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/60 dark:border-amber-900/40 space-y-0.5">
                        <span className="text-[10px] font-bold text-amber-800 dark:text-amber-300 block">
                          🎓 ব্যাচেলর সিট
                        </span>
                        <p className="text-xs sm:text-sm font-black font-mono text-zinc-900 dark:text-white">
                          {area.bachelorSeatBn}
                        </p>
                        <p className="text-[9px] text-zinc-500">প্রতি সিট / মেস</p>
                      </div>

                      {/* 2. Sublet */}
                      <div className="p-2.5 rounded-2xl bg-sky-50/70 dark:bg-sky-950/30 border border-sky-200/60 dark:border-sky-900/40 space-y-0.5">
                        <span className="text-[10px] font-bold text-sky-800 dark:text-sky-300 block">
                          🚪 সাবলেট ১ রুম
                        </span>
                        <p className="text-xs sm:text-sm font-black font-mono text-zinc-900 dark:text-white">
                          {area.subletRoomBn}
                        </p>
                        <p className="text-[9px] text-zinc-500">১ রুম বাথরুমসহ</p>
                      </div>

                      {/* 3. 2-BHK Family */}
                      <div className="p-2.5 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200/60 dark:border-emerald-900/40 space-y-0.5">
                        <span className="text-[10px] font-bold text-emerald-800 dark:text-emerald-300 block">
                          🏠 ফ্যামিলি ২ রুম
                        </span>
                        <p className="text-xs sm:text-sm font-black font-mono text-zinc-900 dark:text-white">
                          {area.family2BhkBn}
                        </p>
                        <p className="text-[9px] text-zinc-500">২ বেড + ড্রয়িং</p>
                      </div>

                      {/* 4. 3-BHK Family */}
                      <div className="p-2.5 rounded-2xl bg-purple-50/70 dark:bg-purple-950/30 border border-purple-200/60 dark:border-purple-900/40 space-y-0.5">
                        <span className="text-[10px] font-bold text-purple-800 dark:text-purple-300 block">
                          🏰 ফ্যামিলি ৩ রুম
                        </span>
                        <p className="text-xs sm:text-sm font-black font-mono text-zinc-900 dark:text-white">
                          {area.family3BhkBn}
                        </p>
                        <p className="text-[9px] text-zinc-500">৩ বেড + লিফট</p>
                      </div>
                    </div>

                    {/* ========================================================= */}
                    {/* SUB-AREAS CAPSULE PATTERN (যেমন: জাপান গার্ডেন সিটি, রিং রোড ইত্যাদি) */}
                    {/* ========================================================= */}
                    <div className="mt-4 pt-3 border-t border-zinc-100 dark:border-zinc-800 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-black text-zinc-800 dark:text-zinc-200 flex items-center gap-1.5">
                          <span>🏙️</span>
                          <span>{area.nameBn}-এর প্রধান উপ-এলাকা ও মহলার ভাড়া:</span>
                        </span>
                        <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                          বিস্তারিত দেখতে চাপুন 👇
                        </span>
                      </div>

                      {/* Sub-area Clickable Capsule Pills */}
                      <div className="flex flex-wrap gap-2">
                        {area.subAreas.map((sub) => (
                          <button
                            key={sub.id}
                            type="button"
                            onClick={() => setSelectedSubArea({ subArea: sub, parentAreaName: area.nameBn })}
                            className="group inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 hover:bg-emerald-50 dark:bg-zinc-800/80 dark:hover:bg-emerald-950/60 text-zinc-800 dark:text-zinc-200 hover:text-emerald-700 dark:hover:text-emerald-300 text-xs font-bold transition-all shadow-2xs hover:border-emerald-400 cursor-pointer text-left"
                          >
                            <Building className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 group-hover:scale-110 transition-transform" />
                            <span>{sub.nameBn.split("(")[0]}</span>
                            <span className="px-1.5 py-0.2 rounded bg-zinc-200/80 dark:bg-zinc-700 text-[10px] font-mono text-zinc-700 dark:text-zinc-300">
                              {sub.family2BhkBn.split("–")[0]}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Utilities & Livability Features */}
                    <div className="space-y-1.5 text-xs text-zinc-600 dark:text-zinc-300 pt-3 border-t border-zinc-100 dark:border-zinc-800 mt-3">
                      <div className="flex items-start gap-2">
                        <Zap className="h-3.5 w-3.5 text-amber-500 shrink-0 mt-0.5" />
                        <span><strong>গ্যাস সরবরাহ:</strong> {area.gasStatusBn}</span>
                      </div>

                      <div className="flex items-start gap-2">
                        <Train className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span><strong>মেট্রো ও বাস:</strong> {area.metroConnectivityBn} • {area.busConnectivityBn}</span>
                      </div>

                      <div className="flex items-start gap-2">
                        <Coins className="h-3.5 w-3.5 text-indigo-500 shrink-0 mt-0.5" />
                        <span><strong>বিল্ডিং সার্ভিস চার্জ:</strong> {area.serviceChargeBn} / মাস (লিফট, সিকিউরিটি)</span>
                      </div>
                    </div>
                  </div>

                  {/* Footer Actions */}
                  <div className="flex items-center justify-between pt-3 border-t border-zinc-100 dark:border-zinc-800 text-xs mt-3">
                    <span className="text-[11px] text-emerald-700 dark:text-emerald-400 font-bold truncate max-w-[200px] sm:max-w-[280px]">
                      👥 সেরা: {area.recommendedForBn}
                    </span>

                    <button
                      type="button"
                      onClick={() => {
                        setCalcArea(area.id);
                        setActiveTab("calculator");
                        window.scrollTo({ top: 400, behavior: "smooth" });
                      }}
                      className="inline-flex items-center gap-1 font-black text-xs text-emerald-700 dark:text-emerald-400 hover:underline cursor-pointer"
                    >
                      <span>বাজেট হিসাব করুন</span>
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 2: MONTHLY BUDGET & RENT CALCULATOR */}
        {/* ========================================================= */}
        {activeTab === "calculator" && (
          <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8 shadow-sm space-y-6 max-w-4xl mx-auto">
            <div className="border-b border-zinc-100 dark:border-zinc-800 pb-4">
              <span className="text-xs font-black uppercase text-emerald-600 dark:text-emerald-400 tracking-wider">
                স্মার্ট নাগরিক ফাইন্যান্স টুল
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-white mt-1">
                মাসিক বাসা ভাড়া ও জীবনযাত্রার বাজেট ক্যালকুলেটর
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                ভাড়া + গ্যাস + বিদ্যুৎ + সার্ভিস চার্জ হিসাব করে ঢাকায় আপনার প্রকৃত মাসিক খরচ নির্ধারণ করুন।
              </p>
            </div>

            {/* Input Controls */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Select Area */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
                  ১. এলাকা নির্বাচন করুন:
                </label>
                <select
                  value={calcArea}
                  onChange={(e) => setCalcArea(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-2xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-xs font-bold text-zinc-900 dark:text-zinc-100 focus:outline-none cursor-pointer"
                >
                  {DHAKA_AREA_RENTS.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.nameBn} ({a.zoneBn})
                    </option>
                  ))}
                </select>
              </div>

              {/* Select Accommodation Type */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
                  ২. আবাসন ধরন:
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setCalcFlatType("bachelor")}
                    className={`px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      calcFlatType === "bachelor"
                        ? "bg-amber-600 text-white font-black"
                        : "bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300"
                    }`}
                  >
                    ব্যাচেলর মেস সিট
                  </button>
                  <button
                    type="button"
                    onClick={() => setCalcFlatType("sublet")}
                    className={`px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      calcFlatType === "sublet"
                        ? "bg-sky-600 text-white font-black"
                        : "bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300"
                    }`}
                  >
                    সাবলেট ১ রুম
                  </button>
                  <button
                    type="button"
                    onClick={() => setCalcFlatType("2bhk")}
                    className={`px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      calcFlatType === "2bhk"
                        ? "bg-emerald-600 text-white font-black"
                        : "bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300"
                    }`}
                  >
                    ২ বেড ফ্যামিলি ফ্ল্যাট
                  </button>
                  <button
                    type="button"
                    onClick={() => setCalcFlatType("3bhk")}
                    className={`px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      calcFlatType === "3bhk"
                        ? "bg-purple-600 text-white font-black"
                        : "bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300"
                    }`}
                  >
                    ৩ বেড ফ্যামিলি ফ্ল্যাট
                  </button>
                </div>
              </div>
            </div>

            {/* Utility Toggle */}
            <div className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-850 border border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200 block">
                  ইউটিলিটি বিল (বিদ্যুৎ, গ্যাস, পানি) সংযুক্ত করুন
                </span>
                <span className="text-[11px] text-zinc-500">
                  {calcIncludeUtilities
                    ? "বিদ্যুৎ বিল, গ্যাস ও পানির আনুমানিক গড় খরচ যুক্ত আছে"
                    : "শুধুমাত্র মূল বাড়িভাড়া ও সার্ভিস চার্জ অন্তর্ভুক্ত"}
                </span>
              </div>
              <input
                type="checkbox"
                checked={calcIncludeUtilities}
                onChange={(e) => setCalcIncludeUtilities(e.target.checked)}
                className="h-5 w-5 accent-emerald-600 rounded cursor-pointer"
              />
            </div>

            {/* Calculation Output Card */}
            <div className="rounded-3xl border border-emerald-300/80 bg-gradient-to-br from-emerald-950 via-teal-950 to-zinc-950 text-white p-6 shadow-xl space-y-4">
              <div className="flex items-center justify-between border-b border-emerald-700/60 pb-3">
                <span className="text-xs text-emerald-200 font-bold">
                  📍 {selectedCalcAreaObj.nameBn} • {calculatedBudget.label}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 text-[10px] font-black uppercase">
                  মাসিক প্রাক্কলন
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
                <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
                  <span className="text-[11px] text-emerald-200 font-bold uppercase block">
                    ১. মূল বাড়িভাড়া
                  </span>
                  <p className="text-lg sm:text-xl font-black font-mono mt-1 text-white">
                    ৳ {toBnDigit(calculatedBudget.baseMin)} – {toBnDigit(calculatedBudget.baseMax)}
                  </p>
                </div>

                <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
                  <span className="text-[11px] text-amber-200 font-bold uppercase block">
                    ২. সার্ভিস চার্জ ও গার্ড
                  </span>
                  <p className="text-lg sm:text-xl font-black font-mono mt-1 text-amber-300">
                    ৳ {toBnDigit(calculatedBudget.svcMin)} – {toBnDigit(calculatedBudget.svcMax)}
                  </p>
                </div>

                <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
                  <span className="text-[11px] text-sky-200 font-bold uppercase block">
                    ৩. বিদ্যুৎ + গ্যাস + পানি
                  </span>
                  <p className="text-lg sm:text-xl font-black font-mono mt-1 text-sky-300">
                    ৳ {toBnDigit(calculatedBudget.utilMin)} – {toBnDigit(calculatedBudget.utilMax)}
                  </p>
                </div>
              </div>

              {/* Grand Total */}
              <div className="p-4 rounded-2xl bg-emerald-600/30 border border-emerald-400/40 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
                <div>
                  <span className="text-xs font-bold text-emerald-200 uppercase block">
                    💵 সর্বমোট সম্ভাব্য মাসিক ব্যয়:
                  </span>
                  <p className="text-2xl sm:text-3xl font-black font-mono text-emerald-300 mt-0.5">
                    ৳ {toBnDigit(calculatedBudget.totalMin)} – {toBnDigit(calculatedBudget.totalMax)}
                  </p>
                </div>
                <div className="text-xs text-emerald-100/90 text-right">
                  <span className="block font-bold">অগ্রিম জামানত প্রয়োজন হতে পারে:</span>
                  <span className="font-mono text-amber-300 font-bold">
                    {calculatedBudget.advanceSuggested}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 3: TENANT CAUTION & CHECKLIST (ভাড়া নেওয়ার ১০টি সতর্কতা) */}
        {/* ========================================================= */}
        {activeTab === "checklist" && (
          <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8 shadow-sm space-y-6 max-w-4xl mx-auto">
            <div className="border-b border-zinc-100 dark:border-zinc-800 pb-4">
              <span className="text-xs font-black uppercase text-amber-600 dark:text-amber-400 tracking-wider">
                নাগরিক সচেতনতা নির্দেশিকা
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-white mt-1">
                ঢাকায় বাসা ভাড়া নেওয়ার আগে ১০টি অবশ্যকরণীয় সতর্কতা
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                অগ্রিম টাকা দেওয়ার আগে এই বিষয়গুলো যাচাই করে নিলে পরবর্তীতে অনাকাঙ্ক্ষিত ঝামেলা ও অতিরিক্ত খরচ থেকে বাঁচবেন।
              </p>
            </div>

            <div className="space-y-3.5 text-xs text-zinc-700 dark:text-zinc-300">
              {[
                {
                  title: "১. আলাদা বিদ্যুৎ মিটার বনাম সাব-মিটার (Sub-meter Unit Rate)",
                  desc: "ফ্ল্যাটে আলাদা ডেসকো/ডিপিডিসি প্রিপেইড মিটার আছে কি না দেখুন। সাব-মিটার থাকলে বাড়িওয়ালা প্রতি ইউনিট কত টাকা নিচ্ছেন (সাধারণত সরকারি রেট ৳৭-৳৮ হলেও অনেক জায়গায় ৳১২-৳১৫ দাবি করে) তা আগেই চুক্তিপত্রে লিখে নিন।",
                },
                {
                  title: "২. গ্যাস সরবরাহ: পাইপলাইন নাকি সিলিন্ডার?",
                  desc: "তাজমহল রোড বা ধানমন্ডিতে পাইপলাইন নিয়মিত থাকলেও বসিলা বা বসুন্ধরায় সিলিন্ডার নির্ভর। সিলিন্ডার হলে প্রতি মাসে প্রায় ৳১,৩৫০–৳১,৫০০ বাড়তি বাজেট রাখতে হবে। পাইপলাইন থাকলেও দিনের বেলায় প্রেশার থাকে কি না বর্তমান প্রতিবেশীদের কাছে জিজ্ঞেস করুন।",
                },
                {
                  title: "৩. বর্ষাকালে জলাবদ্ধতা ও নিচতলায় পানি ওঠা",
                  desc: "মিরপুর, শান্তিনগর, বাড্ডা বা গ্রীন রোডের কিছু গলিতে ভারী বৃষ্টিতে পানি জমে। নিচতলা বা ১ম তলার ফ্ল্যাট নেওয়ার আগে বর্ষাকালে রাস্তায় পানি ওঠে কি না স্থানীয় দোকানদারকে গোপনে জিজ্ঞাসা করুন।",
                },
                {
                  title: "৪. লিফট ও জেনারেটরের ব্যাকআপ নিয়মাবলী",
                  desc: "লোডশেডিংয়ের সময় লিফট, ফ্যান ও এক বাতি জেনারেটরে চলে কি না এবং লিফট রাত কয়টা পর্যন্ত চলে (অনেক ভবনে রাত ১১টায় লিফট বন্ধ করে দেয়) তা জেনে নিন।",
                },
                {
                  title: "৫. অগ্রিম জামানত ও ফেরত পাওয়ার শর্ত (Advance Refund Policy)",
                  desc: "ঢাকায় সাধারণত ১ থেকে ২ মাসের ভাড়া অগ্রিম হিসেবে নেয়। বাসা ছাড়ার কতদিন আগে নোটিশ দিতে হবে (সাধারণত ১ থেকে ২ মাস) এবং অগ্রিমের টাকা শেষ মাসের ভাড়ার সাথে সমন্বয় হবে কি না তা ৩০০ টাকার স্ট্যাম্পে লিখে নিন।",
                },
                {
                  title: "৬. ওয়াসা পানির মান ও পাম্পের সময়",
                  desc: "পানির রং ঘোলা বা দুর্গন্ধযুক্ত কি না, ভবনে নিজস্ব ডিপ টিউবওয়েল ফিল্টার আছে কি না এবং দিনে কয়বার পাম্প ছাড়ে তা বাড়িওয়ালার সাথে পরিষ্কার করুন।",
                },
                {
                  title: "৭. ব্যাচেলর মেহমান ও রাত প্রবেশের নিয়ম",
                  desc: "ব্যাচেলরদের ক্ষেত্রে রাত কয়টার মধ্যে প্রধান গেট বন্ধ হয় এবং বন্ধু বা আত্মীয়-স্বজন রাতে থাকতে পারবে কি না তা আগেই পরিষ্কার হওয়া বাঞ্ছনীয়।",
                },
                {
                  title: "৮. ছাদ ও গ্যারেজ ব্যবহারের অধিকার",
                  desc: "কাপড় শুকানো বা বিকেলে হাঁটার জন্য ছাদে ওঠার অনুমতি আছে কি না এবং বাইক বা গাড়ি পার্কিংয়ের জন্য আলাদা কত চার্জ দিতে হবে তা জেনে নিন।",
                },
                {
                  title: "৯. ময়লার বিল ও সার্ভিস চার্জের বিস্তারিত বিভাজন",
                  desc: "সার্ভিস চার্জের মধ্যে গার্ড, লিফট, জেনারেটর, কমন লাইট ও ময়লার বিল সব অন্তর্ভুক্ত কি না নাকি প্রতি মাসে আলাদা বিল দাবি করা হবে তা নিশ্চিত হোন।",
                },
                {
                  title: "১০. ৩০০ টাকার নন-জুডিশিয়াল স্ট্যাম্পে বাড়িভাড়া চুক্তিপত্র",
                  desc: "মৌখিক কথায় কোনো আর্থিক লেনদেন করবেন না। অগ্রিমের চেক বা অনলাইন ব্যাংকিং ট্রানজেকশন রসিদ সংরক্ষণ করুন এবং উভয় পক্ষের স্বাক্ষরিত চুক্তিপত্র সাথে রাখুন।",
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-850 border border-zinc-200 dark:border-zinc-800 space-y-1.5"
                >
                  <h4 className="font-black text-sm text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                    <span>{item.title}</span>
                  </h4>
                  <p className="text-zinc-600 dark:text-zinc-400 pl-6 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 4: DMP CIMS RULES (ভাড়াটিয়া নিবন্ধন ফরম ও নিয়ম) */}
        {/* ========================================================= */}
        {activeTab === "cims_rules" && (
          <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8 shadow-sm space-y-6 max-w-4xl mx-auto">
            <div className="border-b border-zinc-100 dark:border-zinc-800 pb-4">
              <span className="text-xs font-black uppercase text-emerald-600 dark:text-emerald-400 tracking-wider">
                ডিএমপি নাগরিক নিরাপত্তা বিধান
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-white mt-1">
                DMP ভাড়াটিয়া নিবন্ধন ফরম (CIMS) নিয়মাবলী
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                ঢাকা মেট্রোপলিটন পুলিশের (DMP) নিয়ম অনুযায়ী প্রতিটি ভাড়াটিয়াকে বাসা নেওয়ার সাথে সাথে তথ্য ফরম পূরণ করে স্থানীয় থানায় জমা দেওয়া বাধ্যতামূলক।
              </p>
            </div>

            <div className="space-y-4 text-xs text-zinc-700 dark:text-zinc-300">
              <div className="p-4 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 space-y-2">
                <h4 className="font-black text-sm text-emerald-900 dark:text-emerald-200 flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-emerald-600" />
                  <span>CIMS ফরমে যে যে কাগজপত্র জমা দিতে হয়:</span>
                </h4>
                <ul className="list-disc pl-5 space-y-1 text-emerald-950 dark:text-emerald-300 leading-relaxed">
                  <li>ভাড়াটিয়া এবং পরিবারের সকল প্রাপ্তবয়স্ক সদস্যের জাতীয় পরিচয়পত্র (NID) বা জন্ম সনদের ফটোকপি</li>
                  <li>প্রতিটি সদস্যের ১ কপি পাসপোর্ট সাইজ রঙিন ছবি</li>
                  <li>কর্মক্ষেত্রের আইডি কার্ডের ফটোকপি বা পেশার প্রমাণপত্র</li>
                  <li>পূর্ববর্তী বাসার ঠিকানা ও বাড়িওয়ালার মোবাইল নম্বর</li>
                  <li>জরুরি প্রয়োজনে যোগাযোগের জন্য রক্তের সম্পর্কের ব্যক্তির ফোন নম্বর</li>
                  <li>কাজের লোক বা গৃহকর্মীর এনআইডি ও ছবি (যদি থাকে)</li>
                </ul>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-850 border border-zinc-200 dark:border-zinc-800 space-y-2">
                  <h4 className="font-black text-sm text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5">
                    <span>🏢</span>
                    <span>বাড়িওয়ালার দায়িত্ব:</span>
                  </h4>
                  <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    ভাড়াটিয়ার কাছ থেকে ফরম পূরণ করিয়ে ২ কপি সংরক্ষণ করা—১ কপি নিজের কাছে এবং অপর কপি সংশ্লিষ্ট এলাকার বিট পুলিশ অফিসার বা থানায় জমা দেওয়া।
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-850 border border-zinc-200 dark:border-zinc-800 space-y-2">
                  <h4 className="font-black text-sm text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5">
                    <span>📱</span>
                    <span>অনলাইনে DMP CIMS অ্যাপ:</span>
                  </h4>
                  <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    স্মার্টফোনে গুগল প্লে স্টোর থেকে <strong>DMP Citizen Information Management System (CIMS)</strong> অ্যাপ নামিয়ে বাড়িওয়ালা নিজেই ঘরে বসে ডিজিটাল তথ্য সাবমিট করতে পারেন।
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* ========================================================= */}
      {/* SUB-AREA DETAILED MODAL (যেমন: জাপান গার্ডেন সিটির ক্লিক করলে ওপেন হবে) */}
      {/* ========================================================= */}
      {selectedSubArea && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 shadow-2xl space-y-5">
            {/* Close Button */}
            <button
              onClick={() => setSelectedSubArea(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-600 dark:text-zinc-300 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Modal Header */}
            <div className="border-b border-zinc-100 dark:border-zinc-800 pb-3 pr-8">
              <span className="text-[10px] font-black uppercase text-emerald-600 dark:text-emerald-400 tracking-wider">
                {selectedSubArea.parentAreaName} • উপ-এলাকা ও মহলা বিবরণ
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-white mt-0.5">
                {selectedSubArea.subArea.nameBn}
              </h2>
              <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 text-xs font-bold border border-emerald-200 dark:border-emerald-800">
                ✨ {selectedSubArea.subArea.highlightTag}
              </span>
            </div>

            {/* Description */}
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
              {selectedSubArea.subArea.descriptionBn}
            </p>

            {/* Pricing Matrix in Modal */}
            <div className="grid grid-cols-2 gap-2.5 text-xs">
              <div className="p-3 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 space-y-0.5">
                <span className="text-[11px] font-bold text-emerald-800 dark:text-emerald-300">
                  🏠 ফ্যামিলি ২-বেডরুম
                </span>
                <p className="text-base font-black font-mono text-zinc-900 dark:text-white">
                  {selectedSubArea.subArea.family2BhkBn}
                </p>
              </div>

              <div className="p-3 rounded-2xl bg-purple-50/70 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800 space-y-0.5">
                <span className="text-[11px] font-bold text-purple-800 dark:text-purple-300">
                  🏰 ফ্যামিলি ৩-বেডরুম
                </span>
                <p className="text-base font-black font-mono text-zinc-900 dark:text-white">
                  {selectedSubArea.subArea.family3BhkBn}
                </p>
              </div>

              <div className="p-3 rounded-2xl bg-sky-50/70 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800 space-y-0.5">
                <span className="text-[11px] font-bold text-sky-800 dark:text-sky-300">
                  🚪 সাবলেট সিঙ্গেল রুম
                </span>
                <p className="text-base font-black font-mono text-zinc-900 dark:text-white">
                  {selectedSubArea.subArea.subletRoomBn}
                </p>
              </div>

              <div className="p-3 rounded-2xl bg-amber-50/70 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 space-y-0.5">
                <span className="text-[11px] font-bold text-amber-800 dark:text-amber-300">
                  🎓 ব্যাচেলর মেস সিট
                </span>
                <p className="text-base font-black font-mono text-zinc-900 dark:text-white">
                  {selectedSubArea.subArea.bachelorSeatBn}
                </p>
              </div>
            </div>

            {/* Bachelor Policy Alert */}
            <div
              className={`p-3.5 rounded-2xl text-xs flex items-start gap-2.5 ${
                selectedSubArea.subArea.bachelorAllowed
                  ? "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-800"
                  : "bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200 border border-rose-200 dark:border-rose-800"
              }`}
            >
              {selectedSubArea.subArea.bachelorAllowed ? (
                <Check className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
              ) : (
                <AlertTriangle className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" />
              )}
              <div>
                <strong className="block font-black">
                  ব্যাচেলর মেস নীতিমালা: {selectedSubArea.subArea.bachelorAllowed ? "অনুমোদিত" : "নিষিদ্ধ / কঠোর কড়াকড়ি"}
                </strong>
                <span className="leading-relaxed">{selectedSubArea.subArea.bachelorNoteBn}</span>
              </div>
            </div>

            {/* Pros & Cons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-850 border border-zinc-200 dark:border-zinc-800 space-y-1.5">
                <span className="font-black text-emerald-600 dark:text-emerald-400 block">
                  👍 সুবিধার দিকগুলো:
                </span>
                <ul className="space-y-1 text-zinc-600 dark:text-zinc-300">
                  {selectedSubArea.subArea.prosBn.map((p, i) => (
                    <li key={i} className="flex items-center gap-1.5">
                      <span className="text-emerald-500 font-bold">•</span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-850 border border-zinc-200 dark:border-zinc-800 space-y-1.5">
                <span className="font-black text-rose-600 dark:text-rose-400 block">
                  ⚠️ বিবেচ্য দিকগুলো:
                </span>
                <ul className="space-y-1 text-zinc-600 dark:text-zinc-300">
                  {selectedSubArea.subArea.consBn.map((c, i) => (
                    <li key={i} className="flex items-center gap-1.5">
                      <span className="text-rose-500 font-bold">•</span>
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Modal Bottom Button */}
            <button
              onClick={() => setSelectedSubArea(null)}
              className="w-full py-2.5 rounded-2xl bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:hover:bg-white text-white dark:text-zinc-900 text-xs font-black transition-colors"
            >
              বন্ধ করুন
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
