"use client";

// app/gov-services/page.tsx - Comprehensive Bangladesh National Civic Portal: Govt Jobs, Education, Vaccines, Tax/Bills, Share Market & Fees
import { toBnDigit, getDhakaDayInfo } from "@/lib/bangladeshDateHelper";

import React, { useState, useEffect, useMemo, useCallback, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useLanguage } from "@/components/LanguageContext";
import { useSectionSettings } from "@/components/SectionSettingsContext";
import type { SectionSettings } from "@/lib/sectionSettingsTypes";
import {
  GOVT_JOB_CIRCULARS,
  getJobDeadlineCountdown,
  EDUCATION_BOARD_UPDATES,
  getLiveEducationUpdates,
  VACCINATION_SCHEDULE,
  INCOME_TAX_SLABS,
  UTILITY_BILL_GUIDELINES,
  SHARE_MARKET_DATA,
  getDseMarketStatus,
  GovtJobCircular,
  PRIZE_BOND_DRAWS,
  checkPrizeBondMatch,
  UNIVERSITY_ADMISSIONS,
  calculateElectricityBill,
  convertLandArea,
  calculateZakat,
  CITIZEN_RIGHTS_SERVICES,
} from "@/lib/citizenGovPulseData";
import {
  ePassportFeeList,
  nidServiceFeeList,
  brtaFeeList,
  LAND_MUTATION_FEES,
  BDRIS_FEE_LIST,
  PUBLIC_DEMANDED_GOVT_SERVICES,
  consumerRightsGuide,
} from "@/lib/govCitizenServicesData";
import {
  ONLINE_GD_ELIGIBLE_ITEMS,
  POLICE_CLEARANCE_STEPS,
  FIR_VS_GD_DIFFERENCES,
  EMERGENCY_POLICE_HOTLINES,
} from "@/lib/policeServicesData";
import {
  BRTA_LICENSE_STEPS,
  BRTA_FEES_DATA,
  TRAFFIC_SIGNS_GUIDE,
} from "@/lib/brtaGuideData";
import GovOfficialMonitorHub from "@/components/GovOfficialMonitorHub";
import {
  Briefcase,
  GraduationCap,
  HeartPulse,
  Receipt,
  TrendingUp,
  TrendingDown,
  ShieldCheck,
  Calculator,
  Search,
  Clock,
  Calendar,
  ExternalLink,
  Phone,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Sparkles,
  FileText,
  CreditCard,
  Building,
  Activity,
  Zap,
  Droplet,
  Flame,
  BadgeAlert,
  Copy,
  Check,
  ChevronDown,
  ChevronUp,
  RefreshCw,
  Info,
  Scale,
  Award,
  Share2,
  Download,
  MapPin,
  Radio,
  Car,
  Plane,
  Globe,
  Landmark,
  FileBadge,
} from "lucide-react";


interface SectionHighlightItem {
  id: string;
  numberPrefix: string;
  title: string;
  badge: string;
  desc: string;
  actionLabel: string;
  actionHref?: string;
  badgeColorClass: string;
  borderColorClass: string;
}

const SECTION_HIGHLIGHTS: Record<string, {
  officialPortalUrl: string;
  officialPortalName: string;
  hotline?: string;
  highlightsTitle: string;
  highlights: SectionHighlightItem[];
}> = {
  jobs: {
    officialPortalUrl: "https://alljobs.teletalk.com.bd",
    officialPortalName: "Teletalk AllJobs ও BPSC পোর্টাল",
    hotline: "হটলাইন ১২১",
    highlightsTitle: "শীর্ষ চলমান সরকারি চাকরির মেগা সার্কুলার ও লাইভ স্ট্রিম:",
    highlights: [
      {
        id: "job-1",
        numberPrefix: "১.",
        title: "পেট্রোবাংলা (Petrobangla)",
        badge: "৭৫৩ পদ",
        desc: "৩৬টি ক্যাটাগরি • ডেডলাইন ১৭ নভেম্বর",
        actionLabel: "সার্কুলার ও আবেদন লিংক →",
        actionHref: "https://petrobangla.org.bd",
        badgeColorClass: "bg-emerald-600 text-white",
        borderColorClass: "border-emerald-300 dark:border-emerald-800",
      },
      {
        id: "job-2",
        numberPrefix: "২.",
        title: "চট্টগ্রাম বন্দর কর্তৃপক্ষ (CPA)",
        badge: "৩৯৩ পদ",
        desc: "২২টি ক্যাটাগরি • ডেডলাইন ৮ ডিসেম্বর",
        actionLabel: "সার্কুলার ও আবেদন লিংক →",
        actionHref: "https://cpa.gov.bd",
        badgeColorClass: "bg-sky-600 text-white",
        borderColorClass: "border-sky-300 dark:border-sky-800",
      },
      {
        id: "job-3",
        numberPrefix: "৩.",
        title: "বিসিআইসি (BCIC)",
        badge: "৩১০ পদ",
        desc: "১৯টি ক্যাটাগরি • ডেডলাইন ১২ নভেম্বর",
        actionLabel: "সার্কুলার ও আবেদন লিংক →",
        actionHref: "https://bcic.gov.bd",
        badgeColorClass: "bg-teal-600 text-white",
        borderColorClass: "border-teal-300 dark:border-teal-800",
      },
    ],
  },
  education: {
    officialPortalUrl: "http://www.educationboardresults.gov.bd",
    officialPortalName: "শিক্ষা মন্ত্রণালয় ও বোর্ড রেজাল্ট পোর্টাল",
    hotline: "মাউশি হেল্পলাইন ১৬০০০",
    highlightsTitle: "শিক্ষা বোর্ড, লাইভ নোটিশ ও বিশ্ববিদ্যালয় ভর্তি আপডেট:",
    highlights: [
      {
        id: "edu-1",
        numberPrefix: "১.",
        title: "১১টি শিক্ষা বোর্ড রেজাল্ট পোর্টাল",
        badge: "এসএসসি / এইচএসসি",
        desc: "অনলাইনে মার্কশিট, পুনঃনিরীক্ষণ ও মূল রেজাল্ট যাচাই",
        actionLabel: "রেজাল্ট পোর্টাল দেখুন →",
        actionHref: "http://www.educationboardresults.gov.bd",
        badgeColorClass: "bg-blue-600 text-white",
        borderColorClass: "border-blue-300 dark:border-blue-800",
      },
      {
        id: "edu-2",
        numberPrefix: "২.",
        title: "শিক্ষা মন্ত্রণালয় ও মাউশি লাইভ ফিড",
        badge: "রিয়েল-টাইম নোটিশ",
        desc: "ছুটির তালিকা, রুটিন ও অফিসিয়াল গেজেট লাইভ স্ট্রিম",
        actionLabel: "নোটিশ স্ট্রিম দেখুন →",
        badgeColorClass: "bg-emerald-600 text-white",
        borderColorClass: "border-emerald-300 dark:border-emerald-800",
      },
      {
        id: "edu-3",
        numberPrefix: "৩.",
        title: "পাবলিক বিশ্ববিদ্যালয় ভর্তি ২০২৬",
        badge: "জিএসটি ও ঢাবি/রাবি",
        desc: "ইউনিটভিত্তিক যোগ্যতা, সিট সংখ্যা ও আবেদন ট্র্যাকার",
        actionLabel: "ভর্তি ট্র্যাকার দেখুন →",
        badgeColorClass: "bg-indigo-600 text-white",
        borderColorClass: "border-indigo-300 dark:border-indigo-800",
      },
    ],
  },
  nid: {
    officialPortalUrl: "https://services.nidw.gov.bd",
    officialPortalName: "নির্বাচন কমিশন NID সেবা পোর্টাল",
    hotline: "টোল-ফ্রি ১০৫",
    highlightsTitle: "স্মার্ট এনআইডি কার্ড, তথ্য সংশোধন ও আবেদন সেবা:",
    highlights: [
      {
        id: "nid-1",
        numberPrefix: "১.",
        title: "নতুন ভোটার নিবন্ধন ও স্মার্ট কার্ড",
        badge: "১০০% ফ্রি",
        desc: "অনলাইন ফরম পূরণ, স্লিপ ডাউনলোড ও বায়োমেট্রিক শিডিউল",
        actionLabel: "আবেদন নির্দেশিকা দেখুন →",
        actionHref: "https://services.nidw.gov.bd",
        badgeColorClass: "bg-emerald-600 text-white",
        borderColorClass: "border-emerald-300 dark:border-emerald-800",
      },
      {
        id: "nid-2",
        numberPrefix: "২.",
        title: "এনআইডি তথ্য ও নাম সংশোধন ফি",
        badge: "৳২৩০ - ৳৪৬০",
        desc: "নিজের নাম, পিতা-মাতা, জন্ম তারিখ সংশোধন সরকারি ফি",
        actionLabel: "ফি তালিকা ও হিসাব →",
        badgeColorClass: "bg-amber-600 text-white",
        borderColorClass: "border-amber-300 dark:border-amber-800",
      },
      {
        id: "nid-3",
        numberPrefix: "৩.",
        title: "হারানো এনআইডি পুনঃমুদ্রণ",
        badge: "জরুরি ৳৩৪৫",
        desc: "জিডি ছাড়া অনলাইনে আবেদন করে পিডিএফ কপি ডাউনলোড",
        actionLabel: "পুনঃমুদ্রণ নিয়ম দেখুন →",
        actionHref: "https://services.nidw.gov.bd",
        badgeColorClass: "bg-teal-600 text-white",
        borderColorClass: "border-teal-300 dark:border-teal-800",
      },
    ],
  },
  passport: {
    officialPortalUrl: "https://epassport.gov.bd",
    officialPortalName: "ইমিগ্রেশন ও পাসপোর্ট অধিদপ্তর (DIP)",
    hotline: "কল সেন্টার ০২-৮১৮১০৩৩",
    highlightsTitle: "ই-পাসপোর্ট ফি, মেয়াদ ও অনলাইন ডেলিভারি টাইমলাইন:",
    highlights: [
      {
        id: "pass-1",
        numberPrefix: "১.",
        title: "৫ বছর মেয়াদি ৪৮ পৃষ্ঠা পাসপোর্ট",
        badge: "১৫% ভ্যাটসহ",
        desc: "নিয়মিত ৳৪,০২৫ (১৫ দিন) | জরুরি ৳৬,৩২৫ (৭ দিন)",
        actionLabel: "ফি ক্যালকুলেটরে দেখুন →",
        badgeColorClass: "bg-emerald-600 text-white",
        borderColorClass: "border-emerald-300 dark:border-emerald-800",
      },
      {
        id: "pass-2",
        numberPrefix: "২.",
        title: "১০ বছর মেয়াদি ৪৮/৬৪ পৃষ্ঠা",
        badge: "সর্বাধিক জনপ্রিয়",
        desc: "৪৮ পৃষ্ঠা নিয়মিত ৳৫,৭৫০ | অতীব জরুরি ৳১০,৩৫০ (২ দিন)",
        actionLabel: "পূর্ণাঙ্গ ফি তালিকা →",
        badgeColorClass: "bg-indigo-600 text-white",
        borderColorClass: "border-indigo-300 dark:border-indigo-800",
      },
      {
        id: "pass-3",
        numberPrefix: "৩.",
        title: "অনলাইন ই-পাসপোর্ট স্লট বুকিং",
        badge: "epassport.gov.bd",
        desc: "কোনো প্রকার সত্যায়ন ছাড়া সরাসরি অনলাইন আবেদন ও স্লট",
        actionLabel: "সরাসরি DIP পোর্টালে যান ↗",
        actionHref: "https://epassport.gov.bd",
        badgeColorClass: "bg-sky-600 text-white",
        borderColorClass: "border-sky-300 dark:border-sky-800",
      },
    ],
  },
  brta: {
    officialPortalUrl: "https://bsp.brta.gov.bd",
    officialPortalName: "BRTA সার্ভিস পোর্টাল (BSP)",
    hotline: "হটলাইন ১৬১০৭",
    highlightsTitle: "বিআরটিএ ড্রাইভিং লাইসেন্স, ফি ও যানবাহন সেবা:",
    highlights: [
      {
        id: "brta-1",
        numberPrefix: "১.",
        title: "স্মার্ট ড্রাইভিং লাইসেন্স ফি",
        badge: "১০ ও ৫ বছর",
        desc: "অপেশাদার ১০ বছর ৳৪,৫৫১ | পেশাদার ৫ বছর ৳২,৮২৭",
        actionLabel: "লাইসেন্স নির্দেশিকা →",
        badgeColorClass: "bg-blue-600 text-white",
        borderColorClass: "border-blue-300 dark:border-blue-800",
      },
      {
        id: "brta-2",
        numberPrefix: "২.",
        title: "অনলাইন লার্নার ড্রাইভিং পারমিট",
        badge: "ঘরে বসেই পরীক্ষা",
        desc: "BSP পোর্টালে ১ ক্যাটাগরি ৳৫৮০ ও ২ ক্যাটাগরি ৳৮৮০",
        actionLabel: "লার্নার আবেদন লিংক →",
        actionHref: "https://bsp.brta.gov.bd",
        badgeColorClass: "bg-emerald-600 text-white",
        borderColorClass: "border-emerald-300 dark:border-emerald-800",
      },
      {
        id: "brta-3",
        numberPrefix: "৩.",
        title: "১০০+ অফিসিয়াল ট্রাফিক সাইন",
        badge: "টেস্ট প্রস্তুতি",
        desc: "বাধ্যতামূলক, সতর্কতামূলক ও তথ্যমূলক ট্রাফিক চিহ্নের গাইড",
        actionLabel: "ট্রাফিক সাইন লাইব্রেরি →",
        badgeColorClass: "bg-amber-600 text-white",
        borderColorClass: "border-amber-300 dark:border-amber-800",
      },
    ],
  },
  gd_police: {
    officialPortalUrl: "https://gd.police.gov.bd",
    officialPortalName: "বাংলাদেশ পুলিশ অনলাইন জিডি পোর্টাল",
    hotline: "ইমার্জেন্সি ৯৯৯",
    highlightsTitle: "অনলাইন জিডি, এফআইআর ও পুলিশ ক্লিয়ারেন্স সনদ:",
    highlights: [
      {
        id: "gd-1",
        numberPrefix: "১.",
        title: "অনলাইন জিডি ড্রাফট জেনারেটর",
        badge: "১০০% ফ্রি",
        desc: "হারানো সার্টিফিকেট, এনআইডি ও মোবাইলের তাৎক্ষণিক দরখাস্ত",
        actionLabel: "জিডি ড্রাফট প্রস্তুত করুন →",
        actionHref: "https://gd.police.gov.bd",
        badgeColorClass: "bg-blue-600 text-white",
        borderColorClass: "border-blue-300 dark:border-blue-800",
      },
      {
        id: "gd-2",
        numberPrefix: "২.",
        title: "পুলিশ ক্লিয়ারেন্স সার্টিফিকেট",
        badge: "সরকারি ফি ৳৫০০",
        desc: "ভিসা ও চাকরির জন্য সোনালী ব্যাংকের ১-২২০১ কোডে চালান",
        actionLabel: "ক্লিয়ারেন্স আবেদন লিংক →",
        actionHref: "https://pcc.police.gov.bd",
        badgeColorClass: "bg-teal-600 text-white",
        borderColorClass: "border-teal-300 dark:border-teal-800",
      },
      {
        id: "gd-3",
        numberPrefix: "৩.",
        title: "জিডি বনাম এফআইআর (মামলা)",
        badge: "আইনি পার্থক্য",
        desc: "অ-আমলযোগ্য ঘটনার জন্য জিডি এবং আমলযোগ্য অপরাধে এফআইআর",
        actionLabel: "আইনি গাইড দেখুন →",
        badgeColorClass: "bg-indigo-600 text-white",
        borderColorClass: "border-indigo-300 dark:border-indigo-800",
      },
    ],
  },
  land_mutation: {
    officialPortalUrl: "https://mutation.land.gov.bd",
    officialPortalName: "ভূমি মন্ত্রণালয় ই-নামজারি ও সেবা পোর্টাল",
    hotline: "টোল-ফ্রি ১৬১২২",
    highlightsTitle: "ভূমি ই-নামজারি, খতিয়ান পর্চা ও উন্নয়ন কর (খাজনা):",
    highlights: [
      {
        id: "land-1",
        numberPrefix: "১.",
        title: "দালালমুক্ত ই-নামজারি আবেদন",
        badge: "নির্দিষ্ট ফি ৳১,১৭০",
        desc: "২৮ কার্যদিবসের মধ্যে নামজারি নিশ্চিতকরণ সরকারি গেজেট",
        actionLabel: "নামজারি পোর্টাল →",
        actionHref: "https://mutation.land.gov.bd",
        badgeColorClass: "bg-amber-600 text-white",
        borderColorClass: "border-amber-300 dark:border-amber-800",
      },
      {
        id: "land-2",
        numberPrefix: "২.",
        title: "অনলাইন খতিয়ান (পর্চা) ও মৌজা ম্যাপ",
        badge: "ডাকযোগে ডেলিভারি",
        desc: "CS, SA, RS, BS ও সিটি জরিপ খতিয়ানের অনলাইন সার্টিফাইড কপি",
        actionLabel: "পর্চা আবেদন লিংক →",
        actionHref: "https://eporcha.gov.bd",
        badgeColorClass: "bg-emerald-600 text-white",
        borderColorClass: "border-emerald-300 dark:border-emerald-800",
      },
      {
        id: "land-3",
        numberPrefix: "৩.",
        title: "ভূমি সেবা কল সেন্টার ১৬১২২",
        badge: "২৪/৭ সাপোর্ট",
        desc: "ভূমি উন্নয়ন কর, মিস-কেস ও খতিয়ান সংক্রান্ত সরাসরি সমাধান",
        actionLabel: "১৬১২২ ডায়াল করুন →",
        badgeColorClass: "bg-teal-600 text-white",
        borderColorClass: "border-teal-300 dark:border-teal-800",
      },
    ],
  },
  bdris: {
    officialPortalUrl: "https://bdris.gov.bd",
    officialPortalName: "জন্ম ও মৃত্যু নিবন্ধন রেজিস্ট্রার জেনারেল পোর্টাল",
    hotline: "হেল্পলাইন ০২-৫৫১৩৮৮৫৯",
    highlightsTitle: "১৭ ডিজিট অনলাইন জন্ম নিবন্ধন যাচাই ও সংশোধন:",
    highlights: [
      {
        id: "bdris-1",
        numberPrefix: "১.",
        title: "অনলাইন ১৭ ডিজিট জন্ম নিবন্ধন যাচাই",
        badge: "ইনস্ট্যান্ট ভেরিফাই",
        desc: "জন্ম তারিখ ও ১৭ ডিজিটের নম্বর দিয়ে অফিশিয়াল ডাটাবেজ ম্যাচ",
        actionLabel: "BDRIS পোর্টালে যাচাই →",
        actionHref: "https://everify.bdris.gov.bd",
        badgeColorClass: "bg-cyan-600 text-white",
        borderColorClass: "border-cyan-300 dark:border-cyan-800",
      },
      {
        id: "bdris-2",
        numberPrefix: "২.",
        title: "নাম ও জন্ম তারিখ সংশোধন ফি",
        badge: "৳৫০ - ৳১০০",
        desc: "বাংলা/ইংরেজি নাম ও পিতা-মাতার এনআইডি সিঙ্ক ফি স্ল্যাব",
        actionLabel: "সংশোধন নির্দেশিকা →",
        badgeColorClass: "bg-teal-600 text-white",
        borderColorClass: "border-teal-300 dark:border-teal-800",
      },
      {
        id: "bdris-3",
        numberPrefix: "৩.",
        title: "প্রবাসীদের দূতাবাস নিবন্ধন সেবা",
        badge: "ইউএসডি $১ - $২",
        desc: "বিদেশে জন্ম নেওয়া শিশুদের বাংলাদেশ দূতাবাসে নিবন্ধন নিয়ম",
        actionLabel: "দূতাবাস সেবা গাইড →",
        badgeColorClass: "bg-indigo-600 text-white",
        borderColorClass: "border-indigo-300 dark:border-indigo-800",
      },
    ],
  },
  share_market: {
    officialPortalUrl: "https://www.dsebd.org",
    officialPortalName: "ঢাকা স্টক এক্সচেঞ্জ (DSE) লাইভ পোর্টাল",
    hotline: "DSE হেল্পডেস্ক ০২-৯৫৬৪৬০৩",
    highlightsTitle: "ডিএসই ও সিএসই শেয়ার বাজার, সূচক ও সেক্টরাল হিটম্যাপ:",
    highlights: [
      {
        id: "stock-1",
        numberPrefix: "১.",
        title: "DSEX প্রধান সূচক ও দৈনিক লেনদেন",
        badge: "রিয়েল-টাইম সেশন",
        desc: "সকাল ১০টা থেকে দুপুর ২:২০ পর্যন্ত লাইভ মার্কেট ডাটা ফিড",
        actionLabel: "লাইভ স্টক টেবিল দেখুন →",
        badgeColorClass: "bg-emerald-600 text-white",
        borderColorClass: "border-emerald-300 dark:border-emerald-800",
      },
      {
        id: "stock-2",
        numberPrefix: "২.",
        title: "শীর্ষ দরবৃদ্ধি ও দরপতন (Gainers/Losers)",
        badge: "টপ পারফর্মার",
        desc: "দিনের সর্বোচ্চ লাভজনক ও সক্রিয় শেয়ারের ভলিউম ও টার্নওভার",
        actionLabel: "গেইনার তালিকা দেখুন →",
        badgeColorClass: "bg-sky-600 text-white",
        borderColorClass: "border-sky-300 dark:border-sky-800",
      },
      {
        id: "stock-3",
        numberPrefix: "৩.",
        title: "বিএসইসি (BSEC) বিনিয়োগকারী নিরাপত্তা",
        badge: "CDBL ফ্রি অ্যালার্ট",
        desc: "মার্জিন ঋণ সতর্কতা, পি/ই রেশিও ও বিও অ্যাকাউন্ট সুরক্ষা বিধি",
        actionLabel: "নিরাপত্তা গাইড দেখুন →",
        badgeColorClass: "bg-indigo-600 text-white",
        borderColorClass: "border-indigo-300 dark:border-indigo-800",
      },
    ],
  },
  prizebond: {
    officialPortalUrl: "https://www.bb.org.bd",
    officialPortalName: "বাংলাদেশ ব্যাংক প্রাইজবন্ড সেল",
    hotline: "বাংলাদেশ ব্যাংক ১৬২৩৬",
    highlightsTitle: "প্রাইজবন্ড ড্র রেজাল্ট, একক/সিরিজ ও অফলাইন চেকার:",
    highlights: [
      {
        id: "pb-1",
        numberPrefix: "১.",
        title: "১১৪তম ড্র পর্যন্ত অফিসিয়াল ফলাফল",
        badge: "বাংলাদেশ ব্যাংক",
        desc: "১ম পুরস্কার ৳ ৬ লাখ, ২য় পুরস্কার ৳ ৩.২৫ লাখ প্রতি সিরিজে",
        actionLabel: "ড্র চেকার ব্যবহার করুন →",
        badgeColorClass: "bg-amber-600 text-white",
        borderColorClass: "border-amber-300 dark:border-amber-800",
      },
      {
        id: "pb-2",
        numberPrefix: "২.",
        title: "ইনস্ট্যান্ট একক ও সিরিজ চেকার",
        badge: "১০০% নিরাপদ",
        desc: "এক ক্লিকে আপনার ১০০ টাকার প্রাইজবন্ড বিজয়ী হয়েছে কিনা যাচাই",
        actionLabel: "নম্বর যাচাই করুন →",
        badgeColorClass: "bg-emerald-600 text-white",
        borderColorClass: "border-emerald-300 dark:border-emerald-800",
      },
      {
        id: "pb-3",
        numberPrefix: "৩.",
        title: "পুরস্কার দাবি ও কর কর্তন বিধিমালা",
        badge: "২০% সরকারি উৎসে কর",
        desc: "ড্র অনুষ্ঠিত হওয়ার ২ বছরের মধ্যে বাংলাদেশ ব্যাংকে দাবি পেশ",
        actionLabel: "পুরস্কার দাবি নিয়ম →",
        badgeColorClass: "bg-teal-600 text-white",
        borderColorClass: "border-teal-300 dark:border-teal-800",
      },
    ],
  },
  smart_tools: {
    officialPortalUrl: "#",
    officialPortalName: "জাতীয় নাগরিক ইউটিলিটি টুলস",
    hotline: "ইন-ব্রাউজার নিরাপদ",
    highlightsTitle: "স্মার্ট ইউটিলিটি ক্যালকুলেটর ও নির্ভুল কনভার্টার:",
    highlights: [
      {
        id: "tool-1",
        numberPrefix: "১.",
        title: "ভূমি পরিমাপ রূপান্তরক (Land Area)",
        badge: "শতাংশ / কাঠা / বিঘা",
        desc: "স্কয়ার ফিট, শতাংশ, কাঠা, বিঘা ও একরের তাৎক্ষণিক নির্ভুল হিসাব",
        actionLabel: "ভূমি ক্যালকুলেটর →",
        badgeColorClass: "bg-emerald-600 text-white",
        borderColorClass: "border-emerald-300 dark:border-emerald-800",
      },
      {
        id: "tool-2",
        numberPrefix: "২.",
        title: "বিদ্যুৎ বিল হিসাবক (NESCO/DPDC)",
        badge: "আবাসিক ধাপ ১-৬",
        desc: "ইউনিট ইনপুট দিয়ে ডিমান্ড চার্জ ও ভ্যাটসহ মোট বিল গণনা",
        actionLabel: "বিদ্যুৎ বিল হিসাব →",
        badgeColorClass: "bg-amber-600 text-white",
        borderColorClass: "border-amber-300 dark:border-amber-800",
      },
      {
        id: "tool-3",
        numberPrefix: "৩.",
        title: "স্বর্ণের মান ও যাকাত ক্যালকুলেটর",
        badge: "২২/২১/১৮ ক্যারেট",
        desc: "বর্তমান বাজারমূল্য অনুযায়ী নিসাব ও ২.৫% যাকাত হিসাব",
        actionLabel: "যাকাত ক্যালকুলেটর →",
        badgeColorClass: "bg-teal-600 text-white",
        borderColorClass: "border-teal-300 dark:border-teal-800",
      },
    ],
  },
  tax_bills: {
    officialPortalUrl: "https://etaxnbr.gov.bd",
    officialPortalName: "জাতীয় রাজস্ব বোর্ড (NBR) ই-ট্যাক্স পোর্টাল",
    hotline: "আয়কর হেল্পলাইন ০৯৬১২৭১৭১৭১",
    highlightsTitle: "২০২৪-২৫ আয়কর স্ল্যাব, রেয়াত ও ইউটিলিটি বিল নির্দেশিকা:",
    highlights: [
      {
        id: "tax-1",
        numberPrefix: "১.",
        title: "২০২৪-২৫ করমুক্ত বার্ষিক আয়সীমা",
        badge: "৳ ৩,৫০,০০০+",
        desc: "সাধারণ করদাতা ৳ ৩.৫ লাখ, নারী ও প্রবীণ করদাতা ৳ ৪ লাখ",
        actionLabel: "কর স্ল্যাব টেবিল →",
        badgeColorClass: "bg-emerald-600 text-white",
        borderColorClass: "border-emerald-300 dark:border-emerald-800",
      },
      {
        id: "tax-2",
        numberPrefix: "২.",
        title: "কর রেয়াত ও অনুমোদিত বিনিয়োগ",
        badge: "সর্বোচ্চ ১৫%",
        desc: "ডিপিএস (অনূর্ধ্ব ৳ ১.২ লাখ), জীবন বীমা ও সঞ্চয়পত্রে রেয়াত",
        actionLabel: "রেয়াত নিয়মাবলী →",
        badgeColorClass: "bg-sky-600 text-white",
        borderColorClass: "border-sky-300 dark:border-sky-800",
      },
      {
        id: "tax-3",
        numberPrefix: "৩.",
        title: "অনলাইন ই-রিটার্ন দাখিল পোর্টাল",
        badge: "etaxnbr.gov.bd",
        desc: "কাগজবিহীন অনলাইন রিটার্ন জমা দিয়ে তাৎক্ষণিক ট্যাক্স সার্টিফিকেট",
        actionLabel: "ই-রিটার্ন পোর্টালে যান ↗",
        actionHref: "https://etaxnbr.gov.bd",
        badgeColorClass: "bg-teal-600 text-white",
        borderColorClass: "border-teal-300 dark:border-teal-800",
      },
    ],
  },
  health_vaccine: {
    officialPortalUrl: "https://dghs.gov.bd",
    officialPortalName: "স্বাস্থ্য অধিদপ্তর (DGHS) ইপিআই উইং",
    hotline: "স্বাস্থ্য বাতায়ন ১৬২৬৩",
    highlightsTitle: "ইপিআই শিশু টিকাদান, এইচপিভি ভ্যাকসিন ও স্বাস্থ্য সহায়তা:",
    highlights: [
      {
        id: "vac-1",
        numberPrefix: "১.",
        title: "জাতীয় ইপিআই শিশু টিকাদান শিডিউল",
        badge: "১০টি রোগের টিকা",
        desc: "বিসিজি, পেন্টাভ্যালেন্ট, পোলিও ও এমআর টিকার বয়সভিত্তিক সূচি",
        actionLabel: "টিকা শিডিউল দেখুন →",
        badgeColorClass: "bg-rose-600 text-white",
        borderColorClass: "border-rose-300 dark:border-rose-800",
      },
      {
        id: "vac-2",
        numberPrefix: "২.",
        title: "কিশোরীদের এইচপিভি (HPV) ভ্যাকসিন",
        badge: "১ ডোজ বিনামূল্যে",
        desc: "১০-১৪ বছর বয়সী কিশোরীদের জরায়ুমুখ ক্যান্সার প্রতিরোধী টিকা",
        actionLabel: "রেজিস্ট্রেশন নিয়ম →",
        actionHref: "https://vaxepi.gov.bd",
        badgeColorClass: "bg-teal-600 text-white",
        borderColorClass: "border-teal-300 dark:border-teal-800",
      },
      {
        id: "vac-3",
        numberPrefix: "৩.",
        title: "সরকারি স্বাস্থ্য বাতায়ন ১৬২৬৩",
        badge: "২৪/৭ ফ্রি কল",
        desc: "এমবিবিএস ডাক্তারের পরামর্শ, সরকারি অ্যাম্বুলেন্স ও হাসপাতাল তথ্য",
        actionLabel: "১৬২৬৩ ডায়াল করুন →",
        badgeColorClass: "bg-indigo-600 text-white",
        borderColorClass: "border-indigo-300 dark:border-indigo-800",
      },
    ],
  },
  public_demanded: {
    officialPortalUrl: "https://secure.incometax.gov.bd",
    officialPortalName: "এনবিআর ই-টিন ও পৌরসভা লাইসেন্স পোর্টাল",
    hotline: "হেল্পলাইন ০৯৬১২৭১৭১৭১",
    highlightsTitle: "ফ্রি ই-টিন (e-TIN), জিরো রিটার্ন (PSR) ও ট্রেড লাইসেন্স:",
    highlights: [
      {
        id: "pub-1",
        numberPrefix: "১.",
        title: "৩ মিনিটে ফ্রি ই-টিন (e-TIN) তৈরি",
        badge: "১০০% অনলাইন",
        desc: "এনআইডি ও মোবাইল নম্বর দিয়ে ঘরে বসেই টিন সার্টিফিকেট ডাউনলোড",
        actionLabel: "ই-টিন পোর্টাল →",
        actionHref: "https://secure.incometax.gov.bd",
        badgeColorClass: "bg-purple-600 text-white",
        borderColorClass: "border-purple-300 dark:border-purple-800",
      },
      {
        id: "pub-2",
        numberPrefix: "২.",
        title: "এক পাতায় জিরো রিটার্ন (PSR) দাখিল",
        badge: "ব্যাংক লোন ও লাইসেন্স",
        desc: "যাদের আয় করযোগ্য সীমার নিচে তাদের রিটার্ন জমার স্লিপ প্রাপ্তি",
        actionLabel: "পিএসআর নিয়মাবলী →",
        badgeColorClass: "bg-indigo-600 text-white",
        borderColorClass: "border-indigo-300 dark:border-indigo-800",
      },
      {
        id: "pub-3",
        numberPrefix: "৩.",
        title: "পৌরসভা ও সিটি কর্পোরেশন ট্রেড লাইসেন্স",
        badge: "ব্যবসা সনদ",
        desc: "ভাড়ার চুক্তিপত্র, এনআইডি ও হোল্ডিং ট্যাক্স দাখিলে ট্রেড লাইসেন্স",
        actionLabel: "ট্রেড লাইসেন্স গাইড →",
        badgeColorClass: "bg-teal-600 text-white",
        borderColorClass: "border-teal-300 dark:border-teal-800",
      },
    ],
  },
  dncrp: {
    officialPortalUrl: "https://dncrp.gov.bd",
    officialPortalName: "জাতীয় ভোক্তা অধিকার সংরক্ষণ অধিদপ্তর",
    hotline: "ভোক্তা হটলাইন ১৬১২১",
    highlightsTitle: "ভোক্তা অধিকার অভিযোগ (২৫% পুরস্কার) ও ফ্রি লিগ্যাল এইড:",
    highlights: [
      {
        id: "dncrp-1",
        numberPrefix: "১.",
        title: "ভোক্তা অধিকারে অভিযোগ দায়ের",
        badge: "জরিমানার ২৫% পুরস্কার",
        desc: "অতিরিক্ত দাম, ওজনে কারচুপি বা ভেজাল পণ্যে ৩০ দিনের মধ্যে অভিযোগ",
        actionLabel: "অভিযোগ ড্রাফট ও নিয়ম →",
        actionHref: "https://dncrp.gov.bd",
        badgeColorClass: "bg-rose-600 text-white",
        borderColorClass: "border-rose-300 dark:border-rose-800",
      },
      {
        id: "dncrp-2",
        numberPrefix: "২.",
        title: "ভোক্তা অধিকার হটলাইন ১৬১২১",
        badge: "সরাসরি অভিযোগ",
        desc: "ক্যাশ মেমো বা রসিদ যুক্ত করে তাৎক্ষণিক মোবাইল কোর্ট পরিচালনা",
        actionLabel: "১৬১২১ ডায়াল করুন →",
        badgeColorClass: "bg-amber-600 text-white",
        borderColorClass: "border-amber-300 dark:border-amber-800",
      },
      {
        id: "dncrp-3",
        numberPrefix: "৩.",
        title: "সরকারি লিগ্যাল এইড ১৬৪৩০",
        badge: "১০০% ফ্রি সরকারি আইনজীবী",
        desc: "অসচ্ছল নাগরিকদের জেলা লিগ্যাল এইড অফিসের মাধ্যমে ফ্রি আইনি মামলা",
        actionLabel: "লিগ্যাল এইড গাইড →",
        badgeColorClass: "bg-teal-600 text-white",
        borderColorClass: "border-teal-300 dark:border-teal-800",
      },
    ],
  },
  bmet: {
    officialPortalUrl: "https://www.amiprobashi.com",
    officialPortalName: "আমি প্রবাসী ও প্রবাসী কল্যাণ বাতায়ন",
    hotline: "প্রবাসী বাতায়ন ১৬১৩৫",
    highlightsTitle: "আমি প্রবাসী, BMET স্মার্ট কার্ড ও ৩ লাখ টাকার কল্যাণ বীমা:",
    highlights: [
      {
        id: "bmet-1",
        numberPrefix: "১.",
        title: "আমি প্রবাসী অ্যাপে নিবন্ধন ও ডাটাবেজ",
        badge: "সরকারি অনুমোদন",
        desc: "ঘরে বসেই পাসপোর্ট স্ক্যান করে BMET ডাটাবেজ অন্তর্ভুক্তি ও ভেরিফিকেশন",
        actionLabel: "আমি প্রবাসী অ্যাপ লিংক →",
        actionHref: "https://www.amiprobashi.com",
        badgeColorClass: "bg-indigo-600 text-white",
        borderColorClass: "border-indigo-300 dark:border-indigo-800",
      },
      {
        id: "bmet-2",
        numberPrefix: "২.",
        title: "প্রাক-বহির্গমন ওরিয়েন্টেশন (PDO) বুকিং",
        badge: "বাধ্যতামূলক প্রশিক্ষণ",
        desc: "বিদেশ গমনের পূর্বে সরকারি ৩ দিনের কর্মশালা ও ফিঙ্গারপ্রিন্ট স্লট",
        actionLabel: "পিডিও বুকিং নিয়ম →",
        badgeColorClass: "bg-teal-600 text-white",
        borderColorClass: "border-teal-300 dark:border-teal-800",
      },
      {
        id: "bmet-3",
        numberPrefix: "৩.",
        title: "প্রবাসী কল্যাণ বীমা (৩ লাখ টাকা)",
        badge: "১৬১৩৫ হটলাইন",
        desc: "প্রবাসী কল্যাণ ব্যাংক থেকে ঋণ ও প্রবাসীদের জন্য তাৎক্ষণিক সুরক্ষা কভার",
        actionLabel: "কল্যাণ বাতায়ন ১৬১৩৫ →",
        badgeColorClass: "bg-sky-600 text-white",
        borderColorClass: "border-sky-300 dark:border-sky-800",
      },
    ],
  },
  citizen_fees: {
    officialPortalUrl: "https://bangladesh.gov.bd",
    officialPortalName: "বাংলাদেশ জাতীয় তথ্য বাতায়ন",
    hotline: "জাতীয় কল সেন্টার ৩৩৩",
    highlightsTitle: "সকল নাগরিক সেবার সরকারি হালনাগাদ ফি ও চালান কোড:",
    highlights: [
      {
        id: "fee-1",
        numberPrefix: "১.",
        title: "ই-পাসপোর্ট, এনআইডি ও বিআরটিএ ফি",
        badge: "১৫% ভ্যাটসহ",
        desc: "সকল নাগরিক সনদের সরকারি নির্ধারিত চালান ও অনলাইন পেমেন্ট",
        actionLabel: "ফি নির্দেশিকা দেখুন →",
        badgeColorClass: "bg-emerald-600 text-white",
        borderColorClass: "border-emerald-300 dark:border-emerald-800",
      },
      {
        id: "fee-2",
        numberPrefix: "২.",
        title: "ভূমি ই-নামজারি ও পুলিশ ক্লিয়ারেন্স",
        badge: "দালালমুক্ত ৳১,১৭০ ও ৳৫০০",
        desc: "সরাসরি সরকারি সোনালী সেবা চালানের কোড ও পেমেন্ট পদ্ধতি",
        actionLabel: "চালান কোড দেখুন →",
        badgeColorClass: "bg-teal-600 text-white",
        borderColorClass: "border-teal-300 dark:border-teal-800",
      },
      {
        id: "fee-3",
        numberPrefix: "৩.",
        title: "জন্ম নিবন্ধন ও ট্রেড লাইসেন্স ফি",
        badge: "পৌরসভা ও সিটি কর্পোরেশন",
        desc: "সংশোধন ফি ৳৫০-৳১০০ ও ট্রেড লাইসেন্স ক্যাটাগরি অনুযায়ী ফি স্ল্যাব",
        actionLabel: "পূর্ণাঙ্গ ফি গাইড →",
        badgeColorClass: "bg-indigo-600 text-white",
        borderColorClass: "border-indigo-300 dark:border-indigo-800",
      },
    ],
  },
};

function GovServicesContent() {
  const { lang } = useLanguage();
  const { isSectionEnabled } = useSectionSettings();
  const searchParams = useSearchParams();

  // Tab state (7 Live Stream Modules + 10 Dedicated Citizen Services)
  type TabKey =
    | "jobs"
    | "education"
    | "prizebond"
    | "smart_tools"
    | "share_market"
    | "tax_bills"
    | "health_vaccine"
    | "nid"
    | "brta"
    | "passport"
    | "gd_police"
    | "land_mutation"
    | "bdris"
    | "public_demanded"
    | "dncrp"
    | "bmet"
    | "citizen_fees";
  const requestedTab = (searchParams?.get("tab") as TabKey) || "jobs";
  const [activeTab, setActiveTab] = useState<TabKey>(requestedTab);
  const [menuFilter, setMenuFilter] = useState<"all" | "citizen" | "stream">("all");
  const [menuSearch, setMenuSearch] = useState("");

  // Sync with query param if it changes
  useEffect(() => {
    const t = searchParams?.get("tab") as TabKey | null;
    if (t) {
      setActiveTab(t);
      if ([
        "nid",
        "brta",
        "passport",
        "gd_police",
        "land_mutation",
        "bdris",
        "public_demanded",
        "dncrp",
        "bmet",
      ].includes(t)) {
        setFeeSubTab(t as CitizenSubTabKey);
      } else if (t === "citizen_fees") {
        setFeeSubTab("all");
      }
    }
  }, [searchParams]);

  // Clock for real-time countdown updates
  const [ticker, setTicker] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => setTicker((t) => t + 1), 60000); // 1-min update
    return () => clearInterval(timer);
  }, []);

  // Live education-board status (re-evaluated every minute against the Dhaka clock)
  const [eduNow, setEduNow] = useState<Date | null>(null);
  useEffect(() => {
    setEduNow(new Date());
  }, [ticker]);
  const liveEduUpdates = useMemo(() => getLiveEducationUpdates(eduNow), [eduNow]);

  // 1. JOBS FILTERS, COUNTERS & STATE (STRICT LIVE DATA - NO EXPIRED DEFAULT)
  const [jobCategoryFilter, setJobCategoryFilter] = useState<string>("all");
  const [jobStatusFilter, setJobStatusFilter] = useState<"active" | "urgent" | "mega" | "all" | "closed">("active");
  const [jobSearchQuery, setJobSearchQuery] = useState("");
  const [showSmsGuide, setShowSmsGuide] = useState(false);
  const [jobCopiedId, setJobCopiedId] = useState<string | null>(null);

  // Live Notice Board Scraper Feed State (Teletalk & Bangladesh Bank Live)
  const [liveNoticeFeed, setLiveNoticeFeed] = useState<any[]>([]);
  const [liveFeedLastSync, setLiveFeedLastSync] = useState<string>("লাইভ সিঙ্ক হচ্ছে...");
  const [isFetchingLiveJobs, setIsFetchingLiveJobs] = useState<boolean>(false);
  const [jobViewTab, setJobViewTab] = useState<"detailed" | "live_feed">("detailed");

  const fetchGovJobsApi = useCallback(async () => {
    setIsFetchingLiveJobs(true);
    try {
      const res = await fetch("/api/gov-jobs?includeFeed=true", { cache: "no-store" });
      if (res.ok) {
        const json = await res.json();
        if (json.success) {
          if (json.liveFeed && json.liveFeed.length > 0) {
            setLiveNoticeFeed(json.liveFeed);
          }
          setLiveFeedLastSync(json.displayTimeBn || "আজকের লাইভ ডাটা");
        }
      }
    } catch (err) {
      console.warn("Failed to load /api/gov-jobs:", err);
    } finally {
      setIsFetchingLiveJobs(false);
    }
  }, []);

  useEffect(() => {
    fetchGovJobsApi();
    const interval = setInterval(fetchGovJobsApi, 10 * 60 * 1000);
    return () => clearInterval(interval);
  }, [fetchGovJobsApi]);

  const activeJobsCount = useMemo(() => {
    return GOVT_JOB_CIRCULARS.filter((j) => !getJobDeadlineCountdown(j.deadlineDate).isExpired).length;
  }, [ticker]);

  const activeVacanciesCount = useMemo(() => {
    return GOVT_JOB_CIRCULARS.filter((j) => !getJobDeadlineCountdown(j.deadlineDate).isExpired).reduce(
      (sum, j) => sum + j.totalVacancies,
      0
    );
  }, [ticker]);

  const urgentJobsCount = useMemo(() => {
    return GOVT_JOB_CIRCULARS.filter((j) => {
      const cd = getJobDeadlineCountdown(j.deadlineDate);
      return !cd.isExpired && (cd.days <= 3 || !!j.isUrgent);
    }).length;
  }, [ticker]);

  const megaJobsCount = useMemo(() => {
    return GOVT_JOB_CIRCULARS.filter((j) => !getJobDeadlineCountdown(j.deadlineDate).isExpired && j.totalVacancies >= 80).length;
  }, [ticker]);

  const filteredJobs = useMemo(() => {
    return GOVT_JOB_CIRCULARS.filter((job) => {
      const matchCat = jobCategoryFilter === "all" || job.category === jobCategoryFilter;
      const cd = getJobDeadlineCountdown(job.deadlineDate);
      let matchStatus = true;
      if (jobStatusFilter === "active") {
        matchStatus = !cd.isExpired;
      } else if (jobStatusFilter === "urgent") {
        matchStatus = !cd.isExpired && (cd.days <= 3 || !!job.isUrgent);
      } else if (jobStatusFilter === "mega") {
        matchStatus = !cd.isExpired && job.totalVacancies >= 80;
      } else if (jobStatusFilter === "closed") {
        matchStatus = cd.isExpired;
      }
      const q = jobSearchQuery.toLowerCase().trim();
      const matchQ =
        !q ||
        job.postTitleBn.toLowerCase().includes(q) ||
        job.organizationBn.toLowerCase().includes(q) ||
        job.organizationEn.toLowerCase().includes(q) ||
        job.educationQualificationBn.toLowerCase().includes(q) ||
        (job.circularNoticeNo && job.circularNoticeNo.toLowerCase().includes(q)) ||
        (job.postingAreaBn && job.postingAreaBn.toLowerCase().includes(q));
      return matchCat && matchStatus && matchQ;
    });
  }, [jobCategoryFilter, jobStatusFilter, jobSearchQuery, ticker]);

  const handleShareJob = async (job: GovtJobCircular) => {
    const cd = getJobDeadlineCountdown(job.deadlineDate);
    const shareText = `📌 সরকারি চাকরি সার্কুলার: ${job.postTitleBn}\n🏢 প্রতিষ্ঠান: ${job.organizationBn}\n👥 শূন্যপদ: ${job.totalVacancies.toLocaleString("bn-BD")} টি | বেতন: ${job.salaryGradeBn}\n⏰ ডেডলাইন: ${cd.textBn}\n🔗 অনলাইন আবেদন: ${job.applyUrl}\n\nখুঁজে দেখুন বাংলাদেশ: https://khujedekho.vercel.app/gov-services?tab=jobs`;

    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: job.postTitleBn,
          text: shareText,
          url: job.applyUrl,
        });
        return;
      } catch (e) {
        // Fallback to clipboard
      }
    }
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(shareText);
      setJobCopiedId(job.id);
      setTimeout(() => setJobCopiedId(null), 2500);
    }
  };

  // 2. EDUCATION: BOARD + UNIVERSITY SUB-TAB
  const [eduSubTab, setEduSubTab] = useState<"board" | "live_notices" | "university">("board");
  const [univSearchQuery, setUnivSearchQuery] = useState("");
  const [eduNoticeSearchQuery, setEduNoticeSearchQuery] = useState("");
  const [eduNoticeCategory, setEduNoticeCategory] = useState<string>("all");
  const [liveEduNotices, setLiveEduNotices] = useState<any[]>([]);
  const [isFetchingEduNotices, setIsFetchingEduNotices] = useState(false);
  const [eduNoticesLastSync, setEduNoticesLastSync] = useState<string>("");

  const fetchEduNotices = useCallback(async () => {
    setIsFetchingEduNotices(true);
    try {
      const res = await fetch("/api/education-notices");
      if (res.ok) {
        const data = await res.json();
        if (data.notices) {
          setLiveEduNotices(data.notices);
          setEduNoticesLastSync(new Date().toLocaleTimeString("bn-BD", { hour: "2-digit", minute: "2-digit" }));
        }
      }
    } catch (err) {
      console.warn("Failed to load edu notices:", err);
    } finally {
      setIsFetchingEduNotices(false);
    }
  }, []);

  useEffect(() => {
    fetchEduNotices();
  }, [fetchEduNotices]);

  const filteredEduNotices = useMemo(() => {
    return liveEduNotices.filter((n) => {
      const matchCat = eduNoticeCategory === "all" || n.category === eduNoticeCategory;
      const q = eduNoticeSearchQuery.toLowerCase().trim();
      const matchQ = !q || n.titleBn.toLowerCase().includes(q) || n.sourceNameBn.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [liveEduNotices, eduNoticeCategory, eduNoticeSearchQuery]);

  const filteredUniversities = useMemo(() => {
    const q = univSearchQuery.toLowerCase().trim();
    if (!q) return UNIVERSITY_ADMISSIONS;
    return UNIVERSITY_ADMISSIONS.filter(
      (u) =>
        u.universityNameBn.toLowerCase().includes(q) ||
        u.unitNameBn.toLowerCase().includes(q) ||
        u.clusterTypeBn.toLowerCase().includes(q)
    );
  }, [univSearchQuery]);

  const [copiedId, setCopiedId] = useState<string | null>(null);
  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  // 3. PRIZE BOND CHECKER STATE
  const [bondInput, setBondInput] = useState("");
  const [selectedDrawNumber, setSelectedDrawNumber] = useState<number>(117);
  const [bondCheckResult, setBondCheckResult] = useState<{
    hasChecked: boolean;
    inputNumber: string;
    isMatch: boolean;
    matchedDraws: {
      drawNumber: number;
      drawDateBn: string;
      tierNameBn: string;
      amountTk: number;
      afterTaxTk: number;
    }[];
  } | null>(null);

  const handleCheckPrizeBond = (overrideNumber?: string) => {
    const target = overrideNumber !== undefined ? overrideNumber : bondInput;
    if (!target.trim()) return;
    const res = checkPrizeBondMatch(target.trim());
    setBondCheckResult({
      hasChecked: true,
      inputNumber: target.trim(),
      isMatch: res.isMatch,
      matchedDraws: res.matchedDraws,
    });
  };

  // 4. SMART CIVIC TOOLS (ELECTRICITY, LAND AREA, ZAKAT)
  const requestedTool = (searchParams?.get("tool") as "electricity" | "land" | "zakat") || "land";
  const [smartToolTab, setSmartToolTab] = useState<"electricity" | "land" | "zakat">(requestedTool);

  useEffect(() => {
    const t = searchParams?.get("tool");
    if (t === "electricity" || t === "land" || t === "zakat") {
      setSmartToolTab(t);
    }
  }, [searchParams]);

  // Electricity state
  const [electricUnits, setElectricUnits] = useState<number>(160);
  const electricityCalculation = useMemo(
    () => calculateElectricityBill(electricUnits),
    [electricUnits]
  );

  // Land converter state
  const [landValue, setLandValue] = useState<number>(1);
  const [landFromUnit, setLandFromUnit] = useState<
    "decimal" | "katha" | "bigha" | "acre" | "chhatak" | "sqft" | "sqm"
  >("katha");
  const landCalculation = useMemo(
    () => convertLandArea(landValue, landFromUnit),
    [landValue, landFromUnit]
  );

  // Zakat state
  const [zCash, setZCash] = useState<number>(120000);
  const [zBank, setZBank] = useState<number>(80000);
  const [zGoldGrams, setZGoldGrams] = useState<number>(0);
  const [zSilverGrams, setZSilverGrams] = useState<number>(0);
  const [zStock, setZStock] = useState<number>(0);
  const [zDebts, setZDebts] = useState<number>(25000);
  const zakatCalculation = useMemo(
    () => calculateZakat(zCash, zBank, zGoldGrams, zSilverGrams, zStock, zDebts),
    [zCash, zBank, zGoldGrams, zSilverGrams, zStock, zDebts]
  );

  // 5. VACCINE FILTER
  const [vaccineAgeFilter, setVaccineAgeFilter] = useState<string>("all");
  const filteredVaccines = useMemo(() => {
    if (vaccineAgeFilter === "all") return VACCINATION_SCHEDULE;
    return VACCINATION_SCHEDULE.filter((v) =>
      vaccineAgeFilter === "child" ? !v.id.includes("hpv") : v.id.includes("hpv")
    );
  }, [vaccineAgeFilter]);

  // 6. TAX CALCULATOR
  const [annualIncome, setAnnualIncome] = useState<number>(600000);
  const [isFemaleOrSenior, setIsFemaleOrSenior] = useState(false);

  const calculatedTax = useMemo(() => {
    const taxFreeLimit = isFemaleOrSenior ? 400000 : 350000;
    let taxable = Math.max(0, annualIncome - taxFreeLimit);
    if (taxable === 0) return 0;

    let totalTax = 0;
    const slab1 = Math.min(taxable, 100000);
    totalTax += slab1 * 0.05;
    taxable -= slab1;

    if (taxable > 0) {
      const slab2 = Math.min(taxable, 400000);
      totalTax += slab2 * 0.1;
      taxable -= slab2;
    }

    if (taxable > 0) {
      const slab3 = Math.min(taxable, 500000);
      totalTax += slab3 * 0.15;
      taxable -= slab3;
    }

    if (taxable > 0) {
      const slab4 = Math.min(taxable, 500000);
      totalTax += slab4 * 0.2;
      taxable -= slab4;
    }

    if (taxable > 0) {
      totalTax += taxable * 0.25;
    }

    return Math.round(totalTax);
  }, [annualIncome, isFemaleOrSenior]);

  // 7. SHARE MARKET STATUS & REAL-TIME DATA
  const [shareMarketData, setShareMarketData] = useState<any>(SHARE_MARKET_DATA);
  const [liveMarketStatus, setLiveMarketStatus] = useState<any>(getDseMarketStatus());
  const [shareTab, setShareTab] = useState<"gainers" | "losers" | "most_active" | "bluechips">("gainers");

  const fetchLiveShareMarket = useCallback(async () => {
    try {
      const res = await fetch("/api/share-market");
      if (res.ok) {
        const data = await res.json();
        if (data.overview) {
          setShareMarketData(data.overview);
          setLiveMarketStatus(data.marketStatus);
        }
      }
    } catch (err) {
      console.warn("Share market fetch failed:", err);
    }
  }, []);

  useEffect(() => {
    fetchLiveShareMarket();
    const interval = setInterval(fetchLiveShareMarket, 60000); // 1-minute live update
    return () => clearInterval(interval);
  }, [fetchLiveShareMarket]);

  // 8. CITIZEN SERVICES, GD, BRTA, PASSPORT, NID, LAND, BMET & RIGHTS HUB STATE
  type CitizenSubTabKey =
    | "all"
    | "gd_police"
    | "brta"
    | "passport"
    | "nid"
    | "land_mutation"
    | "bdris"
    | "public_demanded"
    | "dncrp"
    | "bmet";
  const requestedService = (searchParams?.get("service") as CitizenSubTabKey) || "all";
  const [feeSubTab, setFeeSubTab] = useState<CitizenSubTabKey>(requestedService);
  const [citizenSearchQuery, setCitizenSearchQuery] = useState<string>("");

  // Interactive GD Draft Generator State inside citizen_fees
  const [gdApplicantName, setGdApplicantName] = useState<string>("");
  const [gdThanaName, setGdThanaName] = useState<string>("রমনা");
  const [gdDistrictName, setGdDistrictName] = useState<string>("ঢাকা");
  const [gdLostItem, setGdLostItem] = useState<string>("জাতীয় পরিচয়পত্র (NID)");
  const [gdLostDetails, setGdLostDetails] = useState<string>("");
  const [gdCopied, setGdCopied] = useState<boolean>(false);

  // Interactive Police Clearance Document Checklist State
  const [pccChecklist, setPccChecklist] = useState<Record<string, boolean>>({
    passport: false,
    attested: false,
    challan: false,
    chairmanCert: false,
    addressMatch: false,
  });

  // Interactive e-Passport Fee Calculator State
  const [calcPassportPages, setCalcPassportPages] = useState<48 | 64>(48);
  const [calcPassportYears, setCalcPassportYears] = useState<5 | 10>(10);
  const [calcPassportDelivery, setCalcPassportDelivery] = useState<"regular" | "express" | "super">("regular");

  // Interactive BRTA Category Filter
  const [brtaCategoryFilter, setBrtaCategoryFilter] = useState<string>("all");

  // Live Government e-Services Portal Telemetry (synced hourly & every 60s from /api/citizen-services)
  const [citizenPortalsTelemetry, setCitizenPortalsTelemetry] = useState<any>(null);
  const [isSyncingCitizenPortals, setIsSyncingCitizenPortals] = useState<boolean>(false);

  const fetchCitizenServicesLive = useCallback(async () => {
    setIsSyncingCitizenPortals(true);
    try {
      const res = await fetch("/api/citizen-services", { cache: "no-store" });
      if (res.ok) {
        const json = await res.json();
        if (json.success) {
          setCitizenPortalsTelemetry(json);
        }
      }
    } catch (err) {
      console.warn("Failed to load /api/citizen-services:", err);
    } finally {
      setIsSyncingCitizenPortals(false);
    }
  }, []);

  useEffect(() => {
    fetchCitizenServicesLive();
    const interval = setInterval(fetchCitizenServicesLive, 60 * 1000);
    return () => clearInterval(interval);
  }, [fetchCitizenServicesLive]);

  const generatedGdDraftText = `বরাবর,
ভারপ্রাপ্ত কর্মকর্তা (ওসি)
${gdThanaName || "সংশ্লিষ্ট"} থানা, ${gdDistrictName || "ঢাকা"}।

বিষয়: ${gdLostItem} হারিয়ে যাওয়ার প্রেক্ষিতে সাধারণ ডায়েরি (জিডি) করার আবেদন।

জনাব,
যথাবিহিত সম্মান প্রদর্শনপূর্বক বিনীত নিবেদন এই যে, আমি ${gdApplicantName || "[আপনার নাম]"}, পিতা/স্বামী: [পিতার নাম], বর্তমান ও স্থায়ী ঠিকানা: [আপনার ঠিকানা]।

গত [তারিখ ও আনুমানিক সময়] ঘটিকায় ${gdThanaName} থানাধীন এলাকা দিয়ে যাওয়ার সময় আমার ${gdLostItem} অসাবধানতাবশত হারিয়ে যায়। হারানো নথির বিবরণ: ${gdLostDetails || "[নম্বর/বিবরণ লিখুন]"}। সম্ভাব্য সকল স্থানে খোঁজাখুঁজি করেও উক্ত নথি/মালামাল পাওয়া যায়নি। ভবিষ্যতে যেকোনো আইনি জটিলতা এড়াতে বিষয়টি সাধারণ ডায়েরিভুক্ত করে আমাকে একটি জিডি এন্ট্রি নম্বর প্রদান করার অনুরোধ জানাচ্ছি।

বিনীত,
${gdApplicantName || "[আপনার নাম]"}
তারিখ: ${new Date().toLocaleDateString("bn-BD")}`;

  const matchedPassportPackage = useMemo(() => {
    return (
      ePassportFeeList.find(
        (p) => p.pages === calcPassportPages && p.validityYears === calcPassportYears
      ) || ePassportFeeList[1]
    );
  }, [calcPassportPages, calcPassportYears]);

  const SERVICE_MODULES: {
    id: TabKey;
    titleBn: string;
    subtitleBn: string;
    badgeBn: string;
    icon: any;
    activeGrad: string;
    iconColor: string;
    heroTitleBn: string;
    heroDescBn: string;
    category: "stream" | "citizen";
  }[] = [
    {
      id: "jobs",
      titleBn: "সরকারি চাকরি, পরীক্ষা ও নোটিশ",
      subtitleBn: "সার্কুলার, পরীক্ষার তারিখ, প্রবেশপত্র ও ফলাফল",
      badgeBn: "LIVE STREAM",
      icon: Briefcase,
      activeGrad: "from-emerald-600 via-teal-600 to-emerald-700 text-white shadow-lg shadow-emerald-600/25 ring-2 ring-emerald-500/40",
      iconColor: "text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60",
      heroTitleBn: "সরকারি চাকরির সার্কুলার, পরীক্ষার তারিখ, প্রবেশপত্র ও অফিসিয়াল নোটিশ লাইভ স্ট্রিম",
      heroDescBn:
        "১৮টি অফিসিয়াল সরকারি ওয়েবসাইট (alljobs.teletalk.com.bd, bpsc.gov.bd, dpe.gov.bd, dshe.gov.bd, eprocure.gov.bd ও গেজেট পোর্টাল) থেকে কোনো আলাদা ক্যাটাগরি ছাড়াই প্রকাশমাত্রই সরাসরি লাইভ আপডেট।",
      category: "stream",
    },
    {
      id: "education",
      titleBn: "শিক্ষা বোর্ড ও ভর্তি",
      subtitleBn: "এসএসসি, এইচএসসি ও বিশ্ববিদ্যালয় ভর্তি",
      badgeBn: "লাইভ নোটিশ",
      icon: GraduationCap,
      activeGrad: "from-blue-600 via-indigo-600 to-blue-700 text-white shadow-lg shadow-blue-600/25 ring-2 ring-blue-500/40",
      iconColor: "text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60",
      heroTitleBn: "এসএসসি-এইচএসসি বোর্ড ফলাফল, শিক্ষা মন্ত্রণালয় নোটিশ ও বিশ্ববিদ্যালয় ভর্তি গাইড",
      heroDescBn:
        "১১টি শিক্ষা বোর্ডের পরীক্ষা ও ফলাফলের লাইভ টাইমলাইন, খাতা পুনর্নিরীক্ষণ নিয়ম, মাউশি নোটিশ স্ট্রিম এবং পাবলিক ও গুচ্ছ বিশ্ববিদ্যালয় ভর্তি তথ্য।",
      category: "stream",
    },
    {
      id: "prizebond",
      titleBn: "প্রাইজবন্ড ড্র ও চেকার",
      subtitleBn: "১০০ টাকা বন্ডের ফলাফল ও নম্বর যাচাই",
      badgeBn: "১১৭তম ড্র",
      icon: Award,
      activeGrad: "from-amber-600 via-orange-600 to-amber-700 text-white shadow-lg shadow-amber-600/25 ring-2 ring-amber-500/40",
      iconColor: "text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/60",
      heroTitleBn: "বাংলাদেশ ব্যাংক ১০০ টাকা প্রাইজবন্ড ড্র ফলাফল ও তাৎক্ষণিক নম্বর যাচাই",
      heroDescBn:
        "আপনার ৭ ডিজিটের প্রাইজবন্ড নম্বর লিখে ১ ক্লিকেই যাচাই করুন সর্বশেষ ড্র-সমূহে ৬ লাখ বা ১ লাখ টাকার পুরস্কার জিতেছেন কি না।",
      category: "stream",
    },
    {
      id: "smart_tools",
      titleBn: "স্মার্ট নাগরিক ক্যালকুলেটর",
      subtitleBn: "বিদ্যুৎ বিল, জমির মাপ ও যাকাত হিসাব",
      badgeBn: "৩টি টুল",
      icon: Calculator,
      activeGrad: "from-purple-600 via-violet-600 to-indigo-700 text-white shadow-lg shadow-purple-600/25 ring-2 ring-purple-500/40",
      iconColor: "text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-950/60",
      heroTitleBn: "বিইআরসি বিদ্যুৎ বিল স্ল্যাব, জমির শতক-কাঠা কনভার্টার ও যাকাত ক্যালকুলেটর",
      heroDescBn:
        "মাসিক ব্যবহৃত ইউনিট থেকে ভ্যাটসহ বিদ্যুৎ বিল হিসাব, শতক-কাঠা-বিঘা-বর্গফুট রূপান্তর এবং স্বর্ণ-রৌপ্য নিসাব অনুযায়ী যাকাত হিসাব করুন।",
      category: "stream",
    },
    {
      id: "share_market",
      titleBn: "ডিএসই শেয়ার বাজার লাইভ",
      subtitleBn: "DSEX সূচক, টার্নওভার ও শীর্ষ শেয়ার",
      badgeBn: "DSE লাইভ",
      icon: TrendingUp,
      activeGrad: "from-sky-600 via-cyan-600 to-blue-700 text-white shadow-lg shadow-sky-600/25 ring-2 ring-sky-500/40",
      iconColor: "text-sky-600 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/60",
      heroTitleBn: "ঢাকা স্টক এক্সচেঞ্জ (DSE) ও সিএসই পুঁজিবাজার লাইভ সূচক ও লেনদেন চিত্র",
      heroDescBn:
        "DSEX, DSE30 ও DSES শরিয়াহ সূচকের রিয়েল-টাইম আপডেট, দৈনিক টার্নওভার এবং শীর্ষ দর বৃদ্ধি ও দর পতনের তালিকা।",
      category: "stream",
    },
    {
      id: "tax_bills",
      titleBn: "আয়কর ও ইউটিলিটি বিল",
      subtitleBn: "NBR ই-রিটার্ন কর স্ল্যাব ও বিল গাইড",
      badgeBn: "e-Return",
      icon: Receipt,
      activeGrad: "from-teal-600 via-emerald-600 to-cyan-700 text-white shadow-lg shadow-teal-600/25 ring-2 ring-teal-500/40",
      iconColor: "text-teal-600 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/60",
      heroTitleBn: "জাতীয় রাজস্ব বোর্ড (NBR) অনলাইন আয়কর হিসাব ও সরকারি ইউটিলিটি বিল গাইড",
      heroDescBn:
        "আপনার বার্ষিক আয় অনুযায়ী করমুক্ত সীমা ও প্রদেয় আয়কর হিসাব করুন এবং বিদ্যুৎ, গ্যাস ও ওয়াসা প্রিপেইড মিটার রিচার্জের নিয়ম জানুন।",
      category: "stream",
    },
    {
      id: "health_vaccine",
      titleBn: "স্বাস্থ্য ও ইপিআই টিকাদান",
      subtitleBn: "শিশু ও কিশোরীদের সরকারি টিকা শিডিউল",
      badgeBn: `${VACCINATION_SCHEDULE.length}টি টিকা`,
      icon: HeartPulse,
      activeGrad: "from-rose-600 via-pink-600 to-rose-700 text-white shadow-lg shadow-rose-600/25 ring-2 ring-rose-500/40",
      iconColor: "text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/60",
      heroTitleBn: "জাতীয় সম্প্রসারিত টিকাদান কর্মসূচি (EPI) ও জরুরি স্বাস্থ্য সহায়তা গাইড",
      heroDescBn:
        "নবজাতক থেকে ১৫ মাস বয়সী শিশুদের সরকারি টিকা ও কিশোরীদের জরায়ুমুখ ক্যান্সার (HPV) টিকার বয়স, ডোজ ও স্বাস্থ্য বাতায়ন হেল্পলাইন।",
      category: "stream",
    },
    // 10 DEDICATED FIRST-CLASS CITIZEN SERVICE MODULES
    {
      id: "nid",
      titleBn: "জাতীয় পরিচয়পত্র (Smart NID)",
      subtitleBn: "নতুন ভোটার, সংশোধন, রি-ইস্যু ও হটলাইন ১০৫",
      badgeBn: "হটলাইন ১০৫",
      icon: CreditCard,
      activeGrad: "from-teal-600 via-emerald-600 to-teal-700 text-white shadow-lg shadow-teal-600/25 ring-2 ring-teal-500/40",
      iconColor: "text-teal-600 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/60",
      heroTitleBn: "বাংলাদেশ নির্বাচন কমিশন জাতীয় পরিচয়পত্র (Smart NID) ও সংশোধন গাইড",
      heroDescBn:
        "নতুন ভোটার আবেদন, এনআইডি সংশোধন, রি-ইস্যু ফি স্ল্যাব ও হটলাইন ১০৫ সেবা সরাসরি জানুন।",
      category: "citizen",
    },
    {
      id: "brta",
      titleBn: "বিআরটিএ ড্রাইভিং লাইসেন্স ও গাড়ি",
      subtitleBn: "লার্নার, স্মার্ট কার্ড, ফি ও BSP পোর্টাল",
      badgeBn: "BSP পোর্টাল",
      icon: Car,
      activeGrad: "from-sky-600 via-blue-600 to-indigo-700 text-white shadow-lg shadow-sky-600/25 ring-2 ring-sky-500/40",
      iconColor: "text-sky-600 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/60",
      heroTitleBn: "বিআরটিএ ড্রাইভিং লাইসেন্স, মোটরযান ফি ও ট্রাফিক সাইন পূর্ণাঙ্গ গাইড",
      heroDescBn:
        "BSP পোর্টালে লার্নার লাইসেন্স আবেদন, স্মার্ট কার্ড ফি, লিখিত-প্র্যাকটিক্যাল পরীক্ষার ধাপ ও ট্রাফিক সাইন নির্দেশিকা।",
      category: "citizen",
    },
    {
      id: "passport",
      titleBn: "ই-পাসপোর্ট ফি ও ক্যালকুলেটর",
      subtitleBn: "৪৮/৬৪ পৃষ্ঠা ও ৫/১০ বছর মেয়াদ ফি",
      badgeBn: "১৫% ভ্যাটসহ",
      icon: Plane,
      activeGrad: "from-emerald-600 via-teal-600 to-emerald-700 text-white shadow-lg shadow-emerald-600/25 ring-2 ring-emerald-500/40",
      iconColor: "text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60",
      heroTitleBn: "ইমিগ্রেশন ও পাসপোর্ট অধিদপ্তর (DIP) সরকারি ই-পাসপোর্ট ফি ও ক্যালকুলেটর",
      heroDescBn:
        "৪৮ ও ৬৪ পৃষ্ঠা এবং ৫ ও ১০ বছর মেয়াদে নিয়মিত, জরুরি ও অতীব জরুরি ই-পাসপোর্টের ১৫% ভ্যাটসহ সঠিক ফি গণনা করুন।",
      category: "citizen",
    },
    {
      id: "gd_police",
      titleBn: "অনলাইন জিডি ও পুলিশ ক্লিয়ারেন্স",
      subtitleBn: "জিডি দরখাস্ত, এফআইআর ও ক্লিয়ারেন্স সনদ",
      badgeBn: "১০০% ফ্রি / ৳৫০০",
      icon: ShieldCheck,
      activeGrad: "from-blue-600 via-indigo-600 to-blue-700 text-white shadow-lg shadow-blue-600/25 ring-2 ring-blue-500/40",
      iconColor: "text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60",
      heroTitleBn: "বাংলাদেশ পুলিশ অনলাইন জিডি ড্রাফট জেনারেটর ও পুলিশ ক্লিয়ারেন্স সার্টিফিকেট গাইড",
      heroDescBn:
        "হারানো ও সংক্রান্ত ঘটনার তাৎক্ষণিক অনলাইন জিডি ড্রাফট তৈরি, এফআইআর পার্থক্য ও ৫০০ টাকা চালানে ক্লিয়ারেন্স আবেদন।",
      category: "citizen",
    },
    {
      id: "land_mutation",
      titleBn: "ভূমি ই-নামজারি, খতিয়ান ও খাজনা",
      subtitleBn: "নামজারি ৳১,১৭০, পর্চা ও ১৬১২২",
      badgeBn: "হটলাইন ১৬১২২",
      icon: Landmark,
      activeGrad: "from-amber-600 via-orange-600 to-amber-700 text-white shadow-lg shadow-amber-600/25 ring-2 ring-amber-500/40",
      iconColor: "text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/60",
      heroTitleBn: "ভূমি মন্ত্রণালয় ই-নামজারি, খতিয়ান পর্চা ও উন্নয়ন কর (খাজনা) নির্দেশিকা",
      heroDescBn:
        "দালালমুক্ত নির্দিষ্ট সরকারি ফি ৳১,১৭০-এ ২৮ দিনের ই-নামজারি, মৌজা ম্যাপ ও হটলাইন ১৬১২২ সেবা।",
      category: "citizen",
    },
    {
      id: "bdris",
      titleBn: "জন্ম ও মৃত্যু নিবন্ধন (BDRIS)",
      subtitleBn: "১৭ ডিজিট অনলাইন যাচাই ও সংশোধন",
      badgeBn: "ফ্রি - ৳১০০",
      icon: FileText,
      activeGrad: "from-cyan-600 via-teal-600 to-emerald-700 text-white shadow-lg shadow-cyan-600/25 ring-2 ring-cyan-500/40",
      iconColor: "text-cyan-600 dark:text-cyan-400 bg-cyan-50 dark:bg-cyan-950/60",
      heroTitleBn: "রেজিস্ট্রার জেনারেলের কার্যালয় জন্ম ও মৃত্যু নিবন্ধন (BDRIS) অনলাইন ভেরিফিকেশন",
      heroDescBn:
        "১৭ ডিজিটের অনলাইন জন্ম নিবন্ধন নম্বর ও জন্ম তারিখ যাচাই, সংশোধন ফি স্ল্যাব ও প্রবাসীদের দূতাবাস সেবা।",
      category: "citizen",
    },
    {
      id: "public_demanded",
      titleBn: "ই-টিন, ট্রেড লাইসেন্স ও PSR",
      subtitleBn: "জিরো রিটার্ন PSR ও ব্যবসা লাইসেন্স",
      badgeBn: "জনপ্রিয় সেবা",
      icon: Briefcase,
      activeGrad: "from-purple-600 via-violet-600 to-indigo-700 text-white shadow-lg shadow-purple-600/25 ring-2 ring-purple-500/40",
      iconColor: "text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-950/60",
      heroTitleBn: "ই-টিন (e-TIN), জিরো রিটার্ন (PSR), ই-ট্রেড লাইসেন্স ও ওয়ারিশ সনদ গাইড",
      heroDescBn:
        "ব্যাংক লোন ও ট্রেড লাইসেন্সের জন্য ফ্রি ই-টিন ও জিরো রিটার্ন দাখিল এবং পৌরসভা/সিটি কর্পোরেশন সনদ প্রক্রিয়া।",
      category: "citizen",
    },
    {
      id: "dncrp",
      titleBn: "ভোক্তা অধিকার (২৫%) ও লিগ্যাল এইড",
      subtitleBn: "১৬১২১ অভিযোগ ও ১৬৪৩০ ফ্রি আইনি সেবা",
      badgeBn: "নাগরিক অধিকার",
      icon: Scale,
      activeGrad: "from-rose-600 via-pink-600 to-rose-700 text-white shadow-lg shadow-rose-600/25 ring-2 ring-rose-500/40",
      iconColor: "text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/60",
      heroTitleBn: "জাতীয় ভোক্তা অধিকার সংরক্ষণ অধিদপ্তর (DNCRP) ও সরকারি লিগ্যাল এইড গাইড",
      heroDescBn:
        "অতিরিক্ত দাম, ওজনে কারচুপি বা ভেজাল পণ্যের বিরুদ্ধে অভিযোগ করে জরিমানার ২৫% তাৎক্ষণিক ক্ষতিপূরণ এবং ফ্রি আইনি পরামর্শ।",
      category: "citizen",
    },
    {
      id: "bmet",
      titleBn: "প্রবাসী কল্যাণ ও BMET কার্ড",
      subtitleBn: "আমি প্রবাসী, স্মার্ট কার্ড ও প্রবাসী বাতায়ন",
      badgeBn: "প্রবাসী বন্ধু",
      icon: Globe,
      activeGrad: "from-indigo-600 via-violet-600 to-blue-700 text-white shadow-lg shadow-indigo-600/25 ring-2 ring-indigo-500/40",
      iconColor: "text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60",
      heroTitleBn: "প্রবাসী কল্যাণ ও বৈদেশিক কর্মসংস্থান মন্ত্রণালয় এবং BMET স্মার্ট কার্ড হাব",
      heroDescBn:
        "আমি প্রবাসী অ্যাপে নিবন্ধন, প্রাক-বহির্গমন ওরিয়েন্টেশন (PDO), ৩ লাখ টাকার কল্যাণ বীমা ও প্রবাসী বাতায়ন ১৬১৩৫ সেবা।",
      category: "citizen",
    },

  ];

  const activeModule = SERVICE_MODULES.find((m) => m.id === activeTab) || SERVICE_MODULES[0];

  const handleSelectTab = (tabId: TabKey) => {
    setActiveTab(tabId);
    if ([
      "nid",
      "brta",
      "passport",
      "gd_police",
      "land_mutation",
      "bdris",
      "public_demanded",
      "dncrp",
      "bmet",
    ].includes(tabId)) {
      setFeeSubTab(tabId as CitizenSubTabKey);
    } else if (tabId === "citizen_fees") {
      setFeeSubTab("all");
    }
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("tab", tabId);
      window.history.replaceState(null, "", url.toString());
    }
  };

    const modKeyMap: Record<string, keyof SectionSettings> = {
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
    citizen_fees: "govModCitizenFees",
  };

  const displayedModules = useMemo(() => {
    let mods = SERVICE_MODULES;
    if (menuFilter === "citizen") mods = SERVICE_MODULES.filter((m) => m.category === "citizen");
    else if (menuFilter === "stream") mods = SERVICE_MODULES.filter((m) => m.category === "stream");
    mods = mods.filter((m) => !modKeyMap[m.id] || isSectionEnabled(modKeyMap[m.id]));
    if (menuSearch.trim()) {
      const q = menuSearch.trim().toLowerCase();
      mods = mods.filter(
        (m) =>
          m.titleBn.toLowerCase().includes(q) ||
          m.subtitleBn.toLowerCase().includes(q) ||
          m.heroTitleBn.toLowerCase().includes(q) ||
          m.badgeBn.toLowerCase().includes(q)
      );
    }
    return mods;
  }, [menuFilter, menuSearch, isSectionEnabled]);

  const dhakaDateStr = useMemo(() => {
    try {
      const dInfo = getDhakaDayInfo();
      return `${dInfo.dayBn}, ${dInfo.dayNumberBn} ${dInfo.monthBn} ${dInfo.yearBn}`;
    } catch {
      return "লাইভ সেশন";
    }
  }, []);

  const getSectionMetrics = (tab: TabKey) => {
    switch (tab) {
      case "jobs":
        return [
          { label: "চলমান সরকারি চাকরি", value: `${toBnDigit(activeJobsCount)}টি সার্কুলার`, sub: "১৮টি সরকারি সোর্স পোর্টাল", color: "text-amber-400" },
          { label: "লাইভ নোটিশ ও সূচি", value: "রিয়েল-টাইম সিঙ্ক", sub: "পরীক্ষা ও প্রবেশপত্র ফিড", color: "text-emerald-400" },
          { label: "সার্ভিস স্ট্যাটাস", value: "১০০% ভেরিফায়েড", sub: "স্বয়ংক্রিয় লাইভ স্ট্রিম", color: "text-teal-300" },
        ];
      case "education":
        return [
          { label: "শিক্ষা বোর্ডসমূহ", value: "১১টি সাধারণ ও কারিগরি", sub: "এসএসসি ও এইচএসসি পোর্টাল", color: "text-sky-400" },
          { label: "লাইভ নোটিশ ও সার্কুলার", value: `${toBnDigit(liveEduNotices.length > 0 ? liveEduNotices.length : 14)}টি আপডেট`, sub: "মন্ত্রণালয় ও বোর্ড সাইট", color: "text-amber-300" },
          { label: "বিশ্ববিদ্যালয় ভর্তি", value: "জিএসটি ও পাবলিক", sub: "২০২৬ সার্কুলার ট্র্যাকার", color: "text-emerald-300" },
        ];
      case "prizebond":
        return [
          { label: "ড্র রেজাল্ট ডাটাবেজ", value: "১১৪তম ড্র পর্যন্ত", sub: "বাংলাদেশ ব্যাংক অফিশিয়াল", color: "text-amber-400" },
          { label: "সর্বোচ্চ পুরস্কার", value: "৳ ৬,০০,০০০", sub: "প্রতি সিরিজে একক ড্র", color: "text-emerald-400" },
          { label: "ইনস্ট্যান্ট চেকার", value: "১০০% নিরাপদ", sub: "অফলাইন অ্যালগরিদম ম্যাচ", color: "text-teal-300" },
        ];
      case "share_market":
        return [
          { label: "বাজার সেশন স্ট্যাটাস", value: liveMarketStatus?.isOpen ? "মার্কেট ওপেন" : "মার্কেট ক্লোজড", sub: shareMarketData.tradingHoursBn, color: liveMarketStatus?.isOpen ? "text-emerald-400" : "text-rose-400" },
          { label: "দৈনিক মোট টার্নওভার", value: `৳ ${toBnDigit(shareMarketData.dailyTurnoverCrore)} কোটি`, sub: "DSE + CSE কম্বাইন্ড", color: "text-amber-300" },
          { label: "DSEX প্রধান সূচক", value: `${toBnDigit(shareMarketData.dsex?.index || "৫,৩৫০")}`, sub: `${toBnDigit(shareMarketData.dsex?.change || "+০.০")} (${toBnDigit(shareMarketData.dsex?.changePercent || "০.০")}%)`, color: "text-emerald-400" },
        ];
      case "smart_tools":
        return [
          { label: "ইউটিলিটি ক্যালকুলেটর", value: "৪টি আধুনিক টুলস", sub: "ভূমি, বিদ্যুৎ, স্বর্ণ ও যাকাত", color: "text-emerald-400" },
          { label: "হিসাব নির্ভুলতা", value: "১০০% স্ট্যান্ডার্ড", sub: "সরকারি গেজেট ও বিধিমালা", color: "text-teal-300" },
          { label: "ডাটা নিরাপত্তা", value: "ইন-ব্রাউজার হিসাব", sub: "কোনো তথ্য সংরক্ষিত হয় না", color: "text-sky-300" },
        ];
      case "health_vaccine":
        return [
          { label: "সরকারি টিকাদান", value: "সকল ইপিআই ভ্যাকসিন", sub: "শিশু ও কিশোরী শিডিউল", color: "text-rose-400" },
          { label: "জরুরি স্বাস্থ্য সহায়তা", value: "হটলাইন ১৬২৬৩", sub: "২৪/৭ সরকারি স্বাস্থ্য বাতায়ন", color: "text-emerald-400" },
          { label: "হাসপাতাল ডিরেক্টরি", value: "জাতীয় সেবা পোর্টাল", sub: "অনলাইন সেবা নির্দেশিকা", color: "text-teal-300" },
        ];
      case "tax_bills":
        return [
          { label: "করমুক্ত বার্ষিক আয়সীমা", value: "৳ ৩,৫০,০০০+", sub: "নারী ও প্রবীণদের ৳ ৪ লাখ", color: "text-amber-400" },
          { label: "ই-রিটার্ন দাখিল পোর্টাল", value: "etaxnbr.gov.bd", sub: "অনলাইনে আয়কর সার্টিফিকেট", color: "text-emerald-400" },
          { label: "ইউটিলিটি বিল সেবা", value: "ডেসকো, ডিপিডিসি ও তিতাস", sub: "লাইভ পেমেন্ট গাইড", color: "text-teal-300" },
        ];
      default:
        return [
          { label: "অফিশিয়াল সার্ভিস লিংক", value: "ভেরিফায়েড পোর্টাল", sub: "বাংলাদেশ সরকার গেজেট অনুমোদিত", color: "text-emerald-400" },
          { label: "সরকারি ফি ও চালান", value: "হালনাগাদ ফি তালিকা", sub: "সরাসরি ট্রেজারি চালান ও পেমেন্ট", color: "text-teal-300" },
          { label: "নাগরিক গাইডলাইন", value: "ধাপে ধাপে নির্দেশিকা", sub: "প্রয়োজনীয় কাগজপত্র ও শর্তাবলী", color: "text-sky-300" },
        ];
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50/60 dark:bg-zinc-950 py-3 sm:py-5 px-3 sm:px-6 lg:px-8 space-y-4">
      {/* ========================================================================= */}
      {/* 1. UNIFIED INTERNATIONAL STANDARD 16-SERVICE EXECUTIVE SUPER-HUB CARD     */}
      {/* ========================================================================= */}
      <section className="mx-auto max-w-7xl animate-in fade-in duration-300">
        <div className="rounded-3xl bg-gradient-to-br from-emerald-500/10 via-teal-500/10 to-indigo-500/10 dark:from-zinc-950 dark:via-zinc-900 dark:to-emerald-950/80 border-2 border-emerald-300/80 dark:border-emerald-700/60 p-5 sm:p-7 space-y-6 shadow-xl relative overflow-hidden group">
          {/* Ambient Lighting Orbs */}
          <div className="absolute top-0 right-0 -mt-16 -mr-16 h-72 w-72 rounded-full bg-emerald-500/15 blur-3xl pointer-events-none group-hover:bg-emerald-500/25 transition-all duration-700" />
          <div className="absolute bottom-0 left-1/3 -mb-16 h-56 w-56 rounded-full bg-teal-500/10 blur-3xl pointer-events-none" />

          {/* Executive Header Strip */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-emerald-200/80 dark:border-emerald-900/50 pb-5 relative z-10">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-600 via-teal-600 to-indigo-700 text-white shadow-lg shadow-emerald-600/30 shrink-0">
                <Landmark className="h-6 w-6" />
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="font-black text-lg sm:text-xl md:text-2xl text-zinc-900 dark:text-zinc-100 tracking-tight leading-snug">
                    জাতীয় সরকারি সেবা ও চাকরি সুপার-হাব (১৬টি সেবা)
                  </h1>
                  <span className="text-[10px] bg-emerald-600 text-white px-2.5 py-0.5 rounded-full font-black animate-pulse flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-white" />
                    <span>১৬-ইন-১ LIVE</span>
                  </span>
                </div>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5 font-normal">
                  ১৮টি অফিশিয়াল সোর্স থেকে সরকারি চাকরি, বিআরটিএ, পাসপোর্ট, স্মার্ট এনআইডি ও সমন্বিত নাগরিক সেবা
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 flex-wrap shrink-0 self-start sm:self-auto">
              {SECTION_HIGHLIGHTS[activeTab]?.hotline && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/90 dark:bg-zinc-800 border border-emerald-200 dark:border-emerald-800 text-xs font-black text-emerald-800 dark:text-emerald-300 shadow-2xs">
                  <Phone className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span>{SECTION_HIGHLIGHTS[activeTab].hotline}</span>
                </span>
              )}
              {SECTION_HIGHLIGHTS[activeTab]?.officialPortalUrl && SECTION_HIGHLIGHTS[activeTab].officialPortalUrl !== "#" ? (
                <a
                  href={SECTION_HIGHLIGHTS[activeTab].officialPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-500 hover:to-teal-600 text-white text-xs font-black transition-all shadow-md shadow-emerald-700/25 active:scale-95 cursor-pointer"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>অফিশিয়াল পোর্টাল</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    const el = document.getElementById("active-service-details");
                    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-500 hover:to-teal-600 text-white text-xs font-black transition-all shadow-md shadow-emerald-700/25 active:scale-95 cursor-pointer"
                >
                  <span>নিচে বিস্তারিত দেখুন</span>
                  <ChevronDown className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Active Section Headline & 3 Highlight Cards */}
          <div className="space-y-3 relative z-10">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs sm:text-sm font-black uppercase text-zinc-800 dark:text-zinc-200 tracking-wider flex items-center gap-1.5">
                <span className="text-emerald-600 dark:text-emerald-400">📌</span>
                <span>{SECTION_HIGHLIGHTS[activeTab]?.highlightsTitle || `${activeModule.titleBn} - শীর্ষ গুরুত্বপূর্ণ তথ্য ও সেবা:`}</span>
              </span>
              <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400 hidden sm:inline-flex items-center gap-1">
                <span>সক্রিয় বিভাগ: {activeModule.titleBn}</span>
              </span>
            </div>

            {/* 3 Interactive Highlight Cards for the Active Section */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {(SECTION_HIGHLIGHTS[activeTab]?.highlights || []).map((hl) => {
                const CardContent = (
                  <div className={`p-4 rounded-2xl bg-white/90 dark:bg-zinc-800/90 border ${hl.borderColorClass} space-y-2.5 shadow-2xs hover:shadow-md hover:border-emerald-500 dark:hover:border-emerald-400 transition-all duration-200 relative overflow-hidden group/card flex flex-col justify-between h-full`}>
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs sm:text-[13px] font-black text-zinc-900 dark:text-zinc-100 group-hover/card:text-emerald-700 dark:group-hover/card:text-emerald-400 transition-colors">
                          {hl.numberPrefix} {hl.title}
                        </span>
                        <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-black shrink-0 ${hl.badgeColorClass} shadow-2xs`}>
                          {hl.badge}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-600 dark:text-zinc-300 font-medium leading-relaxed">
                        {hl.desc}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-zinc-100 dark:border-zinc-700/60 flex items-center justify-between text-xs font-bold text-emerald-600 dark:text-emerald-400">
                      <span>{hl.actionLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5 group-hover/card:translate-x-1 transition-transform" />
                    </div>
                  </div>
                );

                if (hl.actionHref && hl.actionHref !== "#") {
                  return (
                    <a
                      key={hl.id}
                      href={hl.actionHref}
                      target={hl.actionHref.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="block cursor-pointer"
                    >
                      {CardContent}
                    </a>
                  );
                }

                return (
                  <button
                    key={hl.id}
                    type="button"
                    onClick={() => {
                      const el = document.getElementById("active-service-details");
                      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
                    }}
                    className="block text-left w-full cursor-pointer"
                  >
                    {CardContent}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 16 Citizen Services Interactive Switcher Grid */}
          <div className="pt-4 border-t border-emerald-200/60 dark:border-emerald-900/50 space-y-3 relative z-10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span className="text-xs font-black uppercase text-zinc-800 dark:text-zinc-200 tracking-wider flex items-center gap-1.5">
                <span className="text-amber-500">⚡</span>
                <span>অন্যান্য শীর্ষ সরকারি নাগরিক সেবা (এক ক্লিকে প্রবেশ করুন):</span>
              </span>
              <span className="text-[10px] text-zinc-500 dark:text-zinc-400 font-medium">
                যেকোনো সেবায় ক্লিক করলেই তার কার্ড ও বিস্তারিত নিচে খুলে যাবে
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
              {SERVICE_MODULES.filter((m) => m.id !== "citizen_fees").map((mod) => {
                const isSelected = activeTab === mod.id;
                const Icon = mod.icon;
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => {
                      handleSelectTab(mod.id);
                      // Smooth scroll down to the card and details
                      const el = document.getElementById("active-service-details");
                      if (el) {
                        setTimeout(() => {
                          el.scrollIntoView({ behavior: "smooth", block: "start" });
                        }, 50);
                      }
                    }}
                    className={`p-2.5 rounded-2xl text-left transition-all duration-200 cursor-pointer relative overflow-hidden group flex flex-col justify-between ${
                      isSelected
                        ? "bg-gradient-to-br from-emerald-600 via-teal-600 to-indigo-700 text-white shadow-lg shadow-emerald-700/30 ring-2 ring-emerald-400 scale-[1.02]"
                        : "bg-white/90 dark:bg-zinc-800/80 hover:bg-emerald-50 dark:hover:bg-zinc-800 border border-emerald-200/70 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 hover:border-emerald-400 hover:shadow-sm hover:-translate-y-0.5"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1 mb-1.5">
                      <span className={`flex h-7 w-7 items-center justify-center rounded-xl ${isSelected ? "bg-white/20 text-white" : `${mod.iconColor} shadow-2xs`}`}>
                        <Icon className="h-4 w-4" />
                      </span>
                      {isSelected ? (
                        <span className="text-[9px] font-black bg-white/25 text-white px-1.5 py-0.2 rounded-full">
                          সক্রিয়
                        </span>
                      ) : (
                        <span className="text-[9px] font-bold text-zinc-500 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-850 px-1 py-0.2 rounded-md truncate max-w-[55px]">
                          {mod.badgeBn}
                        </span>
                      )}
                    </div>
                    <div>
                      <span className={`text-[11px] font-black leading-tight truncate block ${isSelected ? "text-white" : "text-zinc-900 dark:text-zinc-100"}`}>
                        {mod.titleBn.split(" ")[0]} {mod.titleBn.split(" ")[1] || ""}
                      </span>
                      <span className={`text-[9px] truncate block mt-0.5 ${isSelected ? "text-emerald-100" : "text-zinc-500 dark:text-zinc-400"}`}>
                        {mod.subtitleBn.split(" ")[0]} {mod.subtitleBn.split(" ")[1] || ""}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. ACTIVE SERVICE IN-DEPTH DETAILS CONTAINER (REVEALED IMMEDIATELY BELOW)  */}
      {/* ========================================================================= */}
      <div id="active-service-details" className="space-y-6 scroll-mt-6">


      {/* TAB CONTENT 1: MODERN INTERNATIONAL STANDARD UNIFIED LIVE STREAM (JOB CIRCULARS, EXAM DATES, ADMIT CARDS, RESULTS & NOTICES) */}
      {activeTab === "jobs" && (
        <div className="mx-auto max-w-7xl animate-in fade-in duration-200">
          <GovOfficialMonitorHub />
        </div>
      )}

      {/* TAB CONTENT 2: EDUCATION BOARD SSC & HSC + UNIVERSITY ADMISSIONS */}
      {activeTab === "education" && (
        <div className="mx-auto max-w-7xl space-y-6 animate-in fade-in duration-200">
          {/* Sub-tab Navigation */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-zinc-900 p-4 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-xs">
            <div className="flex items-center gap-2 flex-wrap">
              <button
                onClick={() => setEduSubTab("board")}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  eduSubTab === "board"
                    ? "bg-blue-600 text-white shadow-sm"
                    : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200"
                }`}
              >
                এসএসসি ও এইচএসসি বোর্ড আপডেট ({EDUCATION_BOARD_UPDATES.length})
              </button>
              <button
                onClick={() => setEduSubTab("live_notices")}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  eduSubTab === "live_notices"
                    ? "bg-emerald-600 text-white shadow-sm ring-2 ring-emerald-500/30"
                    : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200"
                }`}
              >
                <Radio className="h-3.5 w-3.5 animate-pulse text-amber-300" />
                <span>বোর্ড ও মন্ত্রণালয় লাইভ নোটিশ ফিড</span>
                {liveEduNotices.length > 0 && (
                  <span className="ml-1 px-1.5 py-0.2 rounded-full bg-white/20 text-[10px] font-bold">
                    {liveEduNotices.length}
                  </span>
                )}
              </button>
              <button
                onClick={() => setEduSubTab("university")}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  eduSubTab === "university"
                    ? "bg-blue-600 text-white shadow-sm ring-2 ring-blue-500/30"
                    : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200"
                }`}
              >
                পাবলিক ও জাতীয় বিশ্ববিদ্যালয় ভর্তি ২০২৬-২৭ ({UNIVERSITY_ADMISSIONS.length})
              </button>
            </div>

            {eduSubTab === "live_notices" && (
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <div className="relative w-full sm:w-64">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-400" />
                  <input
                    type="text"
                    value={eduNoticeSearchQuery}
                    onChange={(e) => setEduNoticeSearchQuery(e.target.value)}
                    placeholder="নোটিশ খুঁজুন..."
                    className="w-full pl-9 pr-3 py-1.5 rounded-xl text-xs border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <button
                  type="button"
                  onClick={fetchEduNotices}
                  disabled={isFetchingEduNotices}
                  title="রিফ্রেশ করুন"
                  className="p-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 transition-colors cursor-pointer"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${isFetchingEduNotices ? "animate-spin text-emerald-600" : ""}`} />
                </button>
              </div>
            )}

            {eduSubTab === "university" && (
              <div className="relative w-full sm:w-72">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-400" />
                <input
                  type="text"
                  value={univSearchQuery}
                  onChange={(e) => setUnivSearchQuery(e.target.value)}
                  placeholder="বিশ্ববিদ্যালয় বা গুচ্ছ খুঁজুন..."
                  className="w-full pl-9 pr-3 py-1.5 rounded-xl text-xs border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            )}
          </div>

          {/* Sub-view A: Board Exams */}
          {eduSubTab === "board" && (
            <div className="space-y-6">
              {/* Trust & Verified Board Results Header */}
              <div className="p-4 rounded-3xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200/80 dark:border-blue-900/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs shadow-xs">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0">
                    <ShieldCheck className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="font-black text-blue-950 dark:text-blue-200">
                      ৯টি সাধারণ, মাদ্রাসা ও কারিগরি শিক্ষা বোর্ড ভেরিফাইড পোর্টাল:
                    </span>
                    <p className="text-[11px] text-zinc-600 dark:text-zinc-400">
                      ফলাফল ও অনলাইন মার্কশিট educationboardresults.gov.bd-তে, এসএমএসে ফল 16140 নম্বরে, খাতা পুনর্নিরীক্ষণ rescrutiny.eduboardresults.gov.bd-তে।
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="px-2.5 py-1 rounded-xl bg-blue-600/10 text-blue-700 dark:text-blue-300 font-bold text-[10px] border border-blue-300 dark:border-blue-800">
                    ✓ শিক্ষা বোর্ডের অফিশিয়াল পোর্টাল
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {liveEduUpdates.map((edu) => (
                <div
                  key={edu.id}
                  className={`rounded-3xl border bg-white dark:bg-zinc-900 p-6 sm:p-7 shadow-xs space-y-6 ${
                    edu.isResultToday
                      ? "border-emerald-400 ring-2 ring-emerald-400/30 dark:border-emerald-600"
                      : "border-zinc-200 dark:border-zinc-800"
                  }`}
                >
                  <div className="border-b border-zinc-100 dark:border-zinc-800 pb-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-black ${
                          edu.liveStatusType === "result_out"
                            ? "bg-emerald-600 text-white"
                            : edu.liveStatusType === "re_scrutiny"
                            ? "bg-amber-500 text-zinc-950"
                            : "bg-blue-100 text-blue-900 dark:bg-blue-950 dark:text-blue-300"
                        }`}
                      >
                        {edu.liveStatusBadgeBn}
                      </span>
                      {eduNow && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 px-2 py-0.5 text-[10px] font-black text-rose-700 dark:text-rose-300">
                          <span className="relative flex h-1.5 w-1.5">
                            <span className="absolute inline-flex h-full w-full rounded-full bg-rose-500 opacity-60 animate-ping" />
                            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-rose-600" />
                          </span>
                          লাইভ
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg font-black text-zinc-900 dark:text-zinc-100 mt-2">
                      {edu.titleBn}
                    </h3>
                    <span className="text-xs text-zinc-400 block mt-1">
                      {edu.resultPublishedISO ? "ফল প্রকাশ" : "হালনাগাদ"}: {edu.announcementDateBn} • ঢাকা শিক্ষা বোর্ড কন্ট্রোল রুম
                    </span>
                  </div>

                  {/* Official result statistics (shown once published) */}
                  {edu.resultStats && (edu.liveStatusType === "result_out" || edu.liveStatusType === "re_scrutiny") && (
                    <div className="grid grid-cols-3 gap-2.5">
                      {[
                        { label: "পাসের হার", value: edu.resultStats.passRateBn, sub: "১১টি বোর্ড" },
                        { label: "জিপিএ-৫", value: edu.resultStats.gpa5Bn, sub: "সারা দেশে" },
                        { label: "মোট পাস", value: edu.resultStats.totalPassedBn, sub: "শিক্ষার্থী" },
                      ].map((s) => (
                        <div
                          key={s.label}
                          className="rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 p-3 text-center"
                        >
                          <p className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400">{s.label}</p>
                          <p className="text-base sm:text-lg font-black text-emerald-950 dark:text-emerald-100 leading-tight mt-0.5">
                            {s.value}
                          </p>
                          <p className="text-[10px] text-zinc-500">{s.sub}</p>
                        </div>
                      ))}
                      {edu.resultStats.generalBoardPassRateBn && (
                        <p className="col-span-3 text-[11px] text-zinc-500 dark:text-zinc-400">
                          ৯টি সাধারণ শিক্ষা বোর্ডে পাসের হার {edu.resultStats.generalBoardPassRateBn}
                          {edu.sourceBn ? ` • সূত্র: ${edu.sourceBn}` : ""}
                        </p>
                      )}
                    </div>
                  )}

                  {/* Timeline progression */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-black text-zinc-500 uppercase tracking-wider">পরীক্ষা ও ফলাফলের ধাপসমূহ:</h4>
                    <div className="space-y-2.5">
                      {edu.liveTimeline.map((item, idx) => (
                        <div
                          key={idx}
                          className={`flex items-start gap-3 p-3 rounded-2xl text-xs ${
                            item.isActive
                              ? "bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800"
                              : item.isCompleted
                              ? "bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-200/80 dark:border-emerald-800/80"
                              : "bg-zinc-50 dark:bg-zinc-800/40 border border-zinc-200 dark:border-zinc-800"
                          }`}
                        >
                          <div className="mt-0.5">
                            {item.isActive ? (
                              <span className="relative flex h-4 w-4 items-center justify-center">
                                <span className="absolute inline-flex h-3 w-3 rounded-full bg-amber-400 opacity-60 animate-ping" />
                                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-amber-500" />
                              </span>
                            ) : item.isCompleted ? (
                              <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                            ) : (
                              <Clock className="h-4 w-4 text-zinc-400" />
                            )}
                          </div>
                          <div className="flex-1 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                            <span className={`font-bold ${item.isActive ? "text-amber-950 dark:text-amber-200" : item.isCompleted ? "text-emerald-950 dark:text-emerald-200" : "text-zinc-700 dark:text-zinc-300"}`}>
                              {item.eventBn}
                              {item.isActive && <span className="ml-1.5 text-[10px] font-black text-amber-700 dark:text-amber-300">(এখন চলছে)</span>}
                            </span>
                            <span className="text-[11px] font-mono text-zinc-500 font-semibold">{item.dateBn}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* SMS Result Checking Rule */}
                  <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black text-amber-900 dark:text-amber-200 flex items-center gap-1.5">
                        <Phone className="h-3.5 w-3.5" />
                        এসএমএসে ফল ও খাতা পুনর্নিরীক্ষণ ফরম্যাট:
                      </span>
                      <button
                        onClick={() => handleCopy(edu.id, edu.smsRuleBn)}
                        className="inline-flex items-center gap-1 text-[11px] font-black text-amber-800 dark:text-amber-300 hover:underline cursor-pointer"
                      >
                        {copiedId === edu.id ? <Check className="h-3 w-3 text-emerald-600" /> : <Copy className="h-3 w-3" />}
                        <span>{copiedId === edu.id ? "কপি হয়েছে!" : "কপি করুন"}</span>
                      </button>
                    </div>
                    <p className="font-mono text-xs font-bold text-zinc-800 dark:text-zinc-200 bg-white/80 dark:bg-zinc-900/80 p-2 rounded-xl border border-amber-100 dark:border-amber-900">
                      {edu.smsRuleBn}
                    </p>
                    <p className="text-[11px] text-zinc-600 dark:text-zinc-400">
                      খাতা পুনর্নিরীক্ষণের ফি প্রতি বিষয়: ৳ {edu.reScrutinyFeePerSubject} টাকা।
                    </p>
                  </div>

                  {/* Direct Action Link */}
                  <div className="flex flex-col sm:flex-row items-stretch gap-3 pt-2">
                    <a
                      href={edu.resultPortalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 rounded-2xl bg-zinc-900 hover:bg-zinc-800 text-white dark:bg-zinc-100 dark:text-zinc-900 font-bold py-3 px-4 text-xs transition-colors shadow-xs"
                    >
                      <span>অফিশিয়াল রেজাল্ট পোর্টালে যান</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                    {edu.reScrutinyPortalUrl && (edu.liveStatusType === "result_out" || edu.liveStatusType === "re_scrutiny") && (
                      <a
                        href={edu.reScrutinyPortalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 rounded-2xl bg-amber-500 hover:bg-amber-600 text-zinc-950 font-bold py-3 px-4 text-xs transition-colors shadow-xs"
                      >
                        <span>পুনর্নিরীক্ষণ আবেদন (প্রতি পত্র ৳{edu.reScrutinyFeePerSubject})</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
              </div>
            </div>
          )}

          {/* Sub-view B: Live Education Notices Feed */}
          {eduSubTab === "live_notices" && (
            <div className="space-y-5 animate-in fade-in duration-200">
              {/* Telemetry Header */}
              <div className="p-4 rounded-3xl bg-emerald-50/80 dark:bg-emerald-950/30 border border-emerald-200/90 dark:border-emerald-900/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs shadow-xs">
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                    <Radio className="h-5 w-5 animate-pulse" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-black text-emerald-950 dark:text-emerald-100 text-sm">
                        শিক্ষা বোর্ড ও শিক্ষা মন্ত্রণালয় সরাসরি লাইভ নোটিশ ফিড
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-rose-600 text-white font-black text-[10px] animate-pulse">
                        LIVE SYNC
                      </span>
                    </div>
                    <p className="text-[11px] text-zinc-600 dark:text-zinc-400 mt-0.5">
                      মাধ্যমিক ও উচ্চ শিক্ষা বিভাগ (SHED), মাউশি (DSHE) ও শিক্ষা বোর্ড সার্ভার থেকে স্বয়ংক্রিয়ভাবে সংগৃহীত।
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0 text-[11px] text-emerald-800 dark:text-emerald-300 font-bold">
                  {eduNoticesLastSync && <span>সর্বশেষ সিঙ্ক: {eduNoticesLastSync}</span>}
                  <button
                    onClick={fetchEduNotices}
                    disabled={isFetchingEduNotices}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold transition-all shadow-xs cursor-pointer active:scale-95 disabled:opacity-50"
                  >
                    <RefreshCw className={`h-3 w-3 ${isFetchingEduNotices ? "animate-spin" : ""}`} />
                    <span>{isFetchingEduNotices ? "সিঙ্ক হচ্ছে..." : "এখনই রিফ্রেশ"}</span>
                  </button>
                </div>
              </div>

              {/* Category Pills Filter */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none text-xs">
                {[
                  { id: "all", label: "সকল নোটিশ" },
                  { id: "hsc", label: "🎓 এইচএসসি ও সমমান" },
                  { id: "ssc", label: "📚 এসএসসি" },
                  { id: "admission", label: "🏛️ ভর্তি ও নীতিমালা" },
                  { id: "admin", label: "📋 নিয়োগ ও পদায়ন" },
                  { id: "general", label: "📌 সাধারণ নির্দেশিকা" },
                ].map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setEduNoticeCategory(c.id)}
                    className={`px-3 py-1.5 rounded-xl font-bold whitespace-nowrap transition-all cursor-pointer ${
                      eduNoticeCategory === c.id
                        ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 shadow-xs"
                        : "bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50"
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>

              {/* Notices List */}
              {isFetchingEduNotices && liveEduNotices.length === 0 ? (
                <div className="p-12 text-center rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-3">
                  <RefreshCw className="h-8 w-8 text-emerald-600 animate-spin mx-auto" />
                  <p className="text-sm font-bold text-zinc-700 dark:text-zinc-300">
                    শিক্ষা বোর্ডের অফিসিয়াল নোটিশ বোর্ড থেকে লাইভ তথ্য লোড হচ্ছে...
                  </p>
                </div>
              ) : filteredEduNotices.length === 0 ? (
                <div className="p-10 text-center rounded-3xl bg-white dark:bg-zinc-900 border border-dashed border-zinc-300 dark:border-zinc-700">
                  <p className="text-sm font-bold text-zinc-500">কোনো নোটিশ পাওয়া যায়নি।</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredEduNotices.map((notice) => (
                    <div
                      key={notice.id}
                      className={`relative flex flex-col justify-between p-5 rounded-3xl border bg-white dark:bg-zinc-900 transition-all hover:shadow-md ${
                        notice.isUrgent
                          ? "border-emerald-400 dark:border-emerald-600/80 ring-1 ring-emerald-400/30"
                          : "border-zinc-200 dark:border-zinc-800 hover:border-zinc-300"
                      }`}
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-800 px-2.5 py-0.5 rounded-lg truncate max-w-[200px]">
                            🏛️ {notice.sourceNameBn}
                          </span>
                          <span className="text-[11px] font-mono text-zinc-500 font-semibold shrink-0">
                            📅 {notice.publishDateBn}
                          </span>
                        </div>

                        <h4 className="font-black text-sm sm:text-base text-zinc-900 dark:text-zinc-100 leading-snug">
                          {notice.titleBn}
                        </h4>
                      </div>

                      <div className="pt-4 mt-3 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between gap-2">
                        <span
                          className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-md ${
                            notice.category === "hsc"
                              ? "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300"
                              : notice.category === "ssc"
                              ? "bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300"
                              : notice.category === "admission"
                              ? "bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300"
                              : "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                          }`}
                        >
                          {notice.category.toUpperCase()}
                        </span>

                        <a
                          href={notice.fileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white dark:bg-zinc-100 dark:text-zinc-900 font-bold text-xs transition-colors shadow-xs"
                        >
                          <span>{notice.fileUrl.endsWith(".pdf") ? "অফিসিয়াল PDF" : "বিস্তারিত নোটিশ"}</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Sub-view C: University Admissions (Upcoming 2026-27 Session) */}
          {eduSubTab === "university" && (
            <div className="space-y-5">
              {/* Trust & Verified Schedule Notice */}
              <div className="p-4 rounded-3xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200/80 dark:border-blue-900/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs shadow-xs">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0">
                    <GraduationCap className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="font-black text-blue-950 dark:text-blue-200">
                      আসন্ন ২০২৬-২০২৭ শিক্ষাবর্ষ স্নাতক ভর্তি পরীক্ষা নির্দেশিকা:
                    </span>
                    <p className="text-[11px] text-zinc-600 dark:text-zinc-400">
                      সকল বিশ্ববিদ্যালয়ের অফিসিয়াল ওয়েবসাইট, কেন্দ্রীয় ভর্তি সেল ও অ্যাকাডেমিক কাউন্সিলের অনুমোদিত সময়সূচি অনুসারে যাচাইকৃত।
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="px-2.5 py-1 rounded-xl bg-blue-600/10 text-blue-700 dark:text-blue-300 font-bold text-[10px] border border-blue-300 dark:border-blue-800">
                    সেশন: ২০২৬-২৭ (আপকামিং)
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredUniversities.map((uni) => (
                  <div
                    key={uni.id}
                    className="group rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 shadow-xs flex flex-col justify-between space-y-4 hover:border-blue-400 dark:hover:border-blue-600 hover:shadow-lg transition-all"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="text-[10px] font-black uppercase tracking-wider text-blue-700 bg-blue-50 dark:bg-blue-950/80 px-2.5 py-1 rounded-full border border-blue-200 dark:border-blue-800">
                            {uni.clusterTypeBn}
                          </span>
                          <span className="text-[10px] font-bold text-violet-700 dark:text-violet-300 bg-violet-50 dark:bg-violet-950/60 px-2 py-0.5 rounded-full border border-violet-200 dark:border-violet-800">
                            {uni.sessionBn || "২০২৬-২৭ সেশন"}
                          </span>
                        </div>
                        <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-md shrink-0">
                          {uni.statusBadgeBn}
                        </span>
                      </div>

                      <div>
                        <h4 className="text-base font-black text-zinc-900 dark:text-white leading-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                          {uni.universityNameBn}
                        </h4>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 font-medium">
                          {uni.unitNameBn}
                        </p>
                      </div>

                      <div className="space-y-2 text-xs bg-zinc-50 dark:bg-zinc-800/50 p-3.5 rounded-2xl border border-zinc-100 dark:border-zinc-800">
                        <div className="flex items-center justify-between">
                          <span className="text-zinc-500">আবেদনের শেষ তারিখ:</span>
                          <span className="font-bold text-rose-600 dark:text-rose-400">{uni.applicationDeadlineBn}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-zinc-500">পরীক্ষার সময়সূচি:</span>
                          <span className="font-bold text-zinc-800 dark:text-zinc-200">{uni.examDateBn}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-zinc-500">ন্যূনতম জিপিএ:</span>
                          <span className="font-bold text-zinc-800 dark:text-zinc-200">{uni.minGpaBn}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-zinc-500">মোট আসন সংখ্যা:</span>
                          <span className="font-mono font-bold text-emerald-600">{uni.seatCountBn}</span>
                        </div>
                      </div>

                      <p className="text-[11px] text-zinc-600 dark:text-zinc-400 leading-relaxed bg-zinc-50 dark:bg-zinc-800/30 p-2.5 rounded-xl border border-zinc-100 dark:border-zinc-800/60">
                        💡 {uni.notesBn}
                      </p>

                      {uni.sourceVerificationBn && (
                        <div className="flex items-center gap-1.5 text-[10px] text-zinc-400 pt-1">
                          <CheckCircle2 className="h-3 w-3 text-blue-500 shrink-0" />
                          <span className="truncate">{uni.sourceVerificationBn}</span>
                        </div>
                      )}
                    </div>

                    <a
                      href={uni.applyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-center gap-2 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 px-4 text-xs transition-colors shadow-xs"
                    >
                      <span>অনলাইন ভর্তি পোর্টালে যান</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB CONTENT 3: BANGLADESH BANK 100 TAKA PRIZE BOND CHECKER */}
      {activeTab === "prizebond" && (
        <div className="mx-auto max-w-7xl space-y-6 animate-in fade-in duration-200">
          {/* Header & Instant Checker Form */}
          <div className="bg-gradient-to-r from-amber-500/10 via-yellow-500/5 to-emerald-500/10 dark:from-amber-950/30 dark:to-zinc-900 p-6 sm:p-8 rounded-3xl border border-amber-200 dark:border-amber-800/60 shadow-xs space-y-5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div>
                <span className="text-xs font-black uppercase tracking-wider text-amber-800 bg-amber-100 dark:bg-amber-950 dark:text-amber-300 px-3 py-1 rounded-full border border-amber-300 dark:border-amber-800">
                  বাংলাদেশ ব্যাংক জাতীয় প্রাইজবন্ড
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-white mt-1.5">
                  ১০০ টাকা প্রাইজবন্ড ড্র ফলাফল ও ইনস্ট্যান্ট চেকার
                </h3>
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-1">
                  আপনার প্রাইজবন্ডের ৭ ডিজিটের নম্বরটি লিখে সাথে সাথে মিলিয়ে নিন কোনো ড্র-তে পুরস্কার জিতেছেন কি না।
                </p>
              </div>

              <div className="text-right">
                <span className="text-[11px] font-bold text-zinc-500 block">সর্বোচ্চ পুরস্কার</span>
                <span className="text-xl font-black font-mono text-emerald-600">৳ ৬,০০,০০০</span>
              </div>
            </div>

            {/* Checker Input Box */}
            <div className="bg-white dark:bg-zinc-900 p-4 sm:p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-3">
              <label className="text-xs font-black text-zinc-800 dark:text-zinc-200 block">
                আপনার প্রাইজবন্ড নম্বর লিখুন (৭ ডিজিট):
              </label>
              <div className="flex flex-col sm:flex-row items-center gap-3">
                <div className="relative flex-1 w-full">
                  <Award className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-amber-600" />
                  <input
                    type="text"
                    maxLength={7}
                    value={bondInput}
                    onChange={(e) => setBondInput(e.target.value.replace(/\D/g, ""))}
                    placeholder="যেমন: 0825316 বা 0279841"
                    className="w-full pl-10 pr-4 py-3 rounded-xl font-mono text-base font-bold border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500 tracking-wider"
                  />
                </div>
                <button
                  onClick={() => handleCheckPrizeBond()}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs sm:text-sm transition-colors shadow-xs flex items-center justify-center gap-2 cursor-pointer shrink-0"
                >
                  <Search className="h-4 w-4" />
                  <span>যাচাই করুন</span>
                </button>
              </div>

              {/* Demo Test Pills */}
              <div className="flex items-center gap-2 flex-wrap pt-1 text-[11px]">
                <span className="text-zinc-400 font-bold">ডেমো টেস্ট নম্বর:</span>
                {[
                  { num: "0825316", label: "১ম পুরস্কার (৬ লাখ)" },
                  { num: "0279841", label: "২য় পুরস্কার (৩.২৫ লাখ)" },
                  { num: "0135892", label: "৩য় পুরস্কার (১ লাখ)" },
                  { num: "0384712", label: "৪র্থ পুরস্কার (৫০ হাজার)" },
                ].map((demo, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setBondInput(demo.num);
                      handleCheckPrizeBond(demo.num);
                    }}
                    className="px-2.5 py-1 rounded-lg bg-zinc-100 dark:bg-zinc-800 hover:bg-amber-100 hover:text-amber-800 dark:hover:bg-amber-950/60 dark:hover:text-amber-300 font-mono font-bold text-zinc-600 dark:text-zinc-300 transition-colors border border-zinc-200 dark:border-zinc-700"
                  >
                    {demo.num} ({demo.label})
                  </button>
                ))}
              </div>
            </div>

            {/* Checker Output Alert */}
            {bondCheckResult && bondCheckResult.hasChecked && (
              <div className="animate-in fade-in duration-200">
                {bondCheckResult.isMatch ? (
                  <div className="p-5 rounded-2xl bg-emerald-100 dark:bg-emerald-950/80 border-2 border-emerald-500 text-emerald-950 dark:text-emerald-200 space-y-3 shadow-md">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                        <Award className="h-6 w-6" />
                      </div>
                      <div>
                        <h4 className="text-base font-black">
                          🎉 অভিনন্দন! আপনার প্রাইজবন্ড নম্বর {bondCheckResult.inputNumber} পুরস্কার বিজয়ী হয়েছে!
                        </h4>
                        <p className="text-xs text-emerald-800 dark:text-emerald-300 mt-0.5">
                          নিচের তালিকায় আপনার বিজয়ী ড্র এবং পুরস্কারের বিবরণ দেওয়া হলো:
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                      {bondCheckResult.matchedDraws.map((m, idx) => (
                        <div key={idx} className="p-3.5 rounded-xl bg-white/90 dark:bg-zinc-900/90 border border-emerald-300 dark:border-emerald-800 text-xs space-y-1.5">
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-zinc-500">{m.drawNumber}তম ড্র ({m.drawDateBn})</span>
                            <span className="font-black text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded">
                              {m.tierNameBn}
                            </span>
                          </div>
                          <div className="flex items-center justify-between font-mono pt-1">
                            <span className="text-zinc-500">মোট পুরস্কার:</span>
                            <span className="font-black text-sm text-zinc-900 dark:text-white">৳ {m.amountTk.toLocaleString("bn-BD")}</span>
                          </div>
                          <div className="flex items-center justify-between font-mono text-[11px] text-zinc-500 border-t border-zinc-100 dark:border-zinc-800 pt-1">
                            <span>২০% উৎসে কর কর্তন পর প্রদেয়:</span>
                            <span className="font-bold text-emerald-600">৳ {m.afterTaxTk.toLocaleString("bn-BD")}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="p-4 rounded-2xl bg-zinc-100 dark:bg-zinc-800/80 border border-zinc-300 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 flex items-start gap-3">
                    <Info className="h-5 w-5 text-zinc-500 shrink-0 mt-0.5" />
                    <div className="text-xs space-y-1">
                      <p className="font-bold">
                        দুঃখিত, আপনার প্রাইজবন্ড নম্বর {bondCheckResult.inputNumber} সর্বশেষ ড্র-সমূহে বিজয়ী হয়নি।
                      </p>
                      <p className="text-zinc-500 text-[11px]">
                        প্রাইজবন্ডের ড্র প্রতি বছর ৪ বার (৩১ জানুয়ারি, ৩০ এপ্রিল, ৩১ জুলাই ও ৩১ অক্টোবর) অনুষ্ঠিত হয়। আপনার বন্ডটি ড্র হওয়ার দিন থেকে ২ বছর পর্যন্ত পরবর্তী যেকোনো ড্রতে অংশ নিতে পারবে, তাই বন্ডটি যত্ন করে সংরক্ষণ করুন।
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Historical Draw Tables */}
          <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-100 dark:border-zinc-800 pb-4">
              <div>
                <h4 className="font-black text-base text-zinc-900 dark:text-white">
                  বাংলাদেশ ব্যাংক অফিশিয়াল প্রাইজবন্ড ড্র ফলাফল
                </h4>
                <span className="text-xs text-zinc-500">
                  নিচের ড্র সিলেক্ট করে সম্পূর্ণ বিজয়ী নম্বর তালিকা দেখুন
                </span>
              </div>

              <div className="flex items-center gap-2">
                {PRIZE_BOND_DRAWS.map((draw) => (
                  <button
                    key={draw.drawNumber}
                    onClick={() => setSelectedDrawNumber(draw.drawNumber)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      selectedDrawNumber === draw.drawNumber
                        ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 shadow-sm"
                        : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200"
                    }`}
                  >
                    {draw.drawNumber}তম ড্র ({draw.drawDateBn.split(" ")[1]})
                  </button>
                ))}
              </div>
            </div>

            {(() => {
              const currentDraw = PRIZE_BOND_DRAWS.find((d) => d.drawNumber === selectedDrawNumber) || PRIZE_BOND_DRAWS[0];
              return (
                <div className="space-y-5">
                  <div className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                    <div>
                      <span className="font-bold text-zinc-800 dark:text-zinc-200">{currentDraw.drawNumber}তম ১০০ টাকা প্রাইজবন্ড ড্র</span>
                      <span className="text-zinc-500 block text-[11px]">অনুষ্ঠানের স্থান: {currentDraw.heldAtBn}</span>
                    </div>
                    <span className="font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-3 py-1 rounded-xl">
                      {currentDraw.seriesIncludedBn}
                    </span>
                  </div>

                  <div className="space-y-4">
                    {currentDraw.prizes.map((p, idx) => (
                      <div key={idx} className="p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 space-y-2">
                        <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-2">
                          <span className="font-black text-xs sm:text-sm text-zinc-900 dark:text-white flex items-center gap-1.5">
                            <Award className="h-4 w-4 text-amber-600" />
                            {p.tierNameBn}
                          </span>
                          <span className="text-xs font-mono font-bold text-emerald-600">
                            প্রতি সিরিজে ৳ {p.amountTk.toLocaleString("bn-BD")}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-2 pt-1 font-mono text-xs">
                          {p.numbers.map((num, nIdx) => (
                            <span
                              key={nIdx}
                              className="px-2.5 py-1 rounded-lg bg-zinc-100 dark:bg-zinc-800 font-bold text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-700"
                            >
                              {num}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-xs text-amber-900 dark:text-amber-300 leading-relaxed">
                    💡 <strong>পুরস্কার দাবি করার নিয়ম:</strong> ড্র অনুষ্ঠানের তারিখ থেকে ২ (দুই) বছরের মধ্যে বাংলাদেশ ব্যাংকের যেকোনো অফিস বা যেকোনো বাণিজ্যিক ব্যাংকের শাখায় মূল প্রাইজবন্ড, জাতীয় পরিচয়পত্র (NID) এবং নির্দিষ্ট আবেদন ফরম পূরণ করে জমা দিতে হবে। আয়কর আইনানুযায়ী প্রাইজবন্ড পুরস্কারের ওপর ২০% উৎসে কর কর্তন করা হয়।
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      )}

      {/* TAB CONTENT 4: SMART CIVIC UTILITY CALCULATORS */}
      {activeTab === "smart_tools" && (
        <div className="mx-auto max-w-7xl space-y-6 animate-in fade-in duration-200">
          {/* Sub-tools Navigation — 4-Column Visible Switcher */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 bg-white dark:bg-zinc-900 p-2 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-2xs">
            {[
              { id: "land", label: "📐 জমির হিসাব ও শতক-কাঠা কনভার্টার" },
              { id: "electricity", label: "⚡ বিদ্যুৎ বিল স্ল্যাব ক্যালকুলেটর" },
              { id: "zakat", label: "🪙 যাকাত হিসাব ক্যালকুলেটর" },
            ].map((st) => (
              <button
                key={st.id}
                onClick={() => setSmartToolTab(st.id as any)}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer text-center ${
                  smartToolTab === st.id
                    ? "bg-emerald-600 text-white shadow-sm"
                    : "bg-zinc-50 dark:bg-zinc-800/70 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                }`}
              >
                {st.label}
              </button>
            ))}
            <Link
              href="/forex"
              className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all text-center bg-amber-50 dark:bg-amber-950/60 border border-amber-300 dark:border-amber-800 text-amber-900 dark:text-amber-200 hover:bg-amber-100 flex items-center justify-center gap-1.5"
            >
              <span>🥇 স্বর্ণের দাম ও রেমিট্যান্স হাব</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0" />
            </Link>
          </div>

          {/* Sub-tool 1: Electricity Bill Calculator */}
          {smartToolTab === "electricity" && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-1 bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-xs space-y-5">
                <div>
                  <span className="text-xs font-black uppercase tracking-wider text-amber-600 bg-amber-50 dark:bg-amber-950 px-2.5 py-0.5 rounded-full border border-amber-200 dark:border-amber-800">
                    বিইআরসি (BERC) অফিশিয়াল ট্যারিফ
                  </span>
                  <h3 className="text-base font-black text-zinc-900 dark:text-white mt-2">
                    মাসিক বিদ্যুৎ খরচ (ইউনিট)
                  </h3>
                  <p className="text-xs text-zinc-500 mt-1">
                    ডেসকো, ডিপিডিসি, নেসকো, ওজোপাডিকো ও পল্লী বিদ্যুৎ আবাসিক গ্রাহকদের জন্য।
                  </p>
                </div>

                <div className="space-y-3">
                  <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
                    ব্যবহৃত ইউনিট সংখ্যা (kWh):
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={2000}
                    value={electricUnits}
                    onChange={(e) => setElectricUnits(Math.max(0, parseInt(e.target.value, 10) || 0))}
                    className="w-full font-mono text-xl font-black p-3 rounded-2xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                  <input
                    type="range"
                    min={0}
                    max={600}
                    value={electricUnits}
                    onChange={(e) => setElectricUnits(parseInt(e.target.value, 10) || 0)}
                    className="w-full accent-amber-600"
                  />
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {[50, 100, 150, 250, 350, 500].map((u) => (
                      <button
                        key={u}
                        onClick={() => setElectricUnits(u)}
                        className="px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-zinc-100 dark:bg-zinc-800 hover:bg-amber-100 text-zinc-700 dark:text-zinc-300 transition-colors"
                      >
                        {u} ইউনিট
                      </button>
                    ))}
                  </div>
                </div>

                {/* Total Bill Card */}
                <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-200 dark:border-amber-800 text-center space-y-1">
                  <span className="text-xs font-bold text-amber-900 dark:text-amber-300">ভ্যাটসহ আনুমানিক প্রদেয় বিল</span>
                  <p className="text-2xl font-black font-mono text-amber-700 dark:text-amber-400">
                    ৳ {electricityCalculation.totalBillTk.toLocaleString("bn-BD")}
                  </p>
                  <span className="text-[10px] text-zinc-500 block">৫% সরকারি ভ্যাট ও ডিমান্ড চার্জ অন্তর্ভুক্ত</span>
                </div>
              </div>

              {/* Breakdown Details */}
              <div className="lg:col-span-2 bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-xs space-y-4">
                <h4 className="font-black text-sm text-zinc-900 dark:text-white">
                  ট্যারিফ স্ল্যাব অনুযায়ী খরচের হিসাব বিবরণী:
                </h4>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-zinc-50 dark:bg-zinc-800/60 border-b border-zinc-200 dark:border-zinc-800 text-zinc-500 font-bold">
                      <tr>
                        <th className="py-2 px-3">ট্যারিফ স্ল্যাব</th>
                        <th className="py-2 px-3 text-center">ইউনিট</th>
                        <th className="py-2 px-3 text-right">প্রতি ইউনিট দর</th>
                        <th className="py-2 px-3 text-right">মোট টাকা</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                      {electricityCalculation.slabCharges.map((sc, idx) => (
                        <tr key={idx} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/40">
                          <td className="py-2 px-3 font-semibold text-zinc-800 dark:text-zinc-200">{sc.slabNameBn}</td>
                          <td className="py-2 px-3 font-mono font-bold text-center text-zinc-600">{sc.slabUnits}</td>
                          <td className="py-2 px-3 font-mono text-right text-zinc-500">৳ {sc.ratePerUnit.toFixed(2)}</td>
                          <td className="py-2 px-3 font-mono font-black text-right text-zinc-900 dark:text-white">৳ {sc.totalSlabTk.toFixed(2)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="space-y-2 pt-3 border-t border-zinc-100 dark:border-zinc-800 text-xs">
                  <div className="flex items-center justify-between text-zinc-600 dark:text-zinc-400">
                    <span>মোট এনার্জি চার্জ:</span>
                    <span className="font-mono font-bold">৳ {electricityCalculation.energyCostTk.toFixed(2)}</span>
                  </div>
                  <div className="flex items-center justify-between text-zinc-600 dark:text-zinc-400">
                    <span>ডিমান্ড চার্জ (সিঙ্গেল ফেজ):</span>
                    <span className="font-mono font-bold">৳ {electricityCalculation.demandChargeTk.toFixed(2)}</span>
                  </div>
                  <div className="flex items-center justify-between text-zinc-600 dark:text-zinc-400">
                    <span>মিটার ভাড়া / সার্ভিস চার্জ:</span>
                    <span className="font-mono font-bold">৳ {electricityCalculation.meterRentTk.toFixed(2)}</span>
                  </div>
                  <div className="flex items-center justify-between text-zinc-600 dark:text-zinc-400">
                    <span>সরকারি ভ্যাট (৫%):</span>
                    <span className="font-mono font-bold">৳ {electricityCalculation.vatTk.toFixed(2)}</span>
                  </div>
                  <div className="flex items-center justify-between font-black text-sm text-zinc-900 dark:text-white pt-2 border-t border-zinc-200 dark:border-zinc-700">
                    <span>সর্বমোট বিদ্যুৎ বিল:</span>
                    <span className="font-mono text-emerald-600">৳ {electricityCalculation.totalBillTk.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Sub-tool 2: Land Area Converter */}
          {smartToolTab === "land" && (
            <div className="bg-white dark:bg-zinc-900 p-6 sm:p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-xs space-y-6">
              <div className="max-w-xl space-y-4">
                <div>
                  <h3 className="text-lg font-black text-zinc-900 dark:text-white">
                    বাংলাদেশি ভূমির পরিমাপ ও শতক-কাঠা-বিঘা রূপান্তরক
                  </h3>
                  <p className="text-xs text-zinc-500 mt-0.5">
                    যেকোনো একটি এককে জমির পরিমাণ লিখুন, বাকি সবগুলো এককে স্বয়ংক্রিয়ভাবে হিসাব হয়ে যাবে।
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 block mb-1">
                      জমির পরিমাণ লিখুন:
                    </label>
                    <input
                      type="number"
                      min={0}
                      step="any"
                      value={landValue}
                      onChange={(e) => setLandValue(parseFloat(e.target.value) || 0)}
                      className="w-full font-mono text-lg font-black p-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 block mb-1">
                      একক নির্বাচন করুন:
                    </label>
                    <select
                      value={landFromUnit}
                      onChange={(e) => setLandFromUnit(e.target.value as any)}
                      className="w-full text-xs font-bold p-3 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    >
                      <option value="katha">কাঠা (Katha)</option>
                      <option value="decimal">শতক / শতাংশ (Decimal)</option>
                      <option value="bigha">বিঘা (Bigha)</option>
                      <option value="acre">একর (Acre)</option>
                      <option value="chhatak">ছটাক (Chhatak)</option>
                      <option value="sqft">বর্গফুট (Sq. Feet)</option>
                      <option value="sqm">বর্গমিটার (Sq. Meter)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Converted Output Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 pt-2">
                {[
                  { nameBn: "কাঠা (Katha)", val: landCalculation.katha, note: "১ কাঠা = ৭২০ বর্গফুট" },
                  { nameBn: "শতক / শতাংশ (Decimal)", val: landCalculation.decimal, note: "১ শতক = ৪৩৫.৬ বর্গফুট" },
                  { nameBn: "বিঘা (Bigha)", val: landCalculation.bigha, note: "১ বিঘা = ২০ কাঠা = ৩৩ শতক" },
                  { nameBn: "একর (Acre)", val: landCalculation.acre, note: "১ একর = ১০০ শতক = ৩.০৩ বিঘা" },
                  { nameBn: "ছটাক (Chhatak)", val: landCalculation.chhatak, note: "১ কাঠা = ১৬ ছটাক = ৪৫ বর্গফুট" },
                  { nameBn: "বর্গফুট (Sq. Feet)", val: landCalculation.sqFeet, note: "মোট বর্গফুট" },
                  { nameBn: "বর্গমিটার (Sq. Meters)", val: landCalculation.sqMeters, note: "১ বর্গমিটার = ১০.৭৬ বর্গফুট" },
                ].map((item, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 space-y-1">
                    <span className="text-xs font-bold text-zinc-500 block truncate">{item.nameBn}</span>
                    <p className="text-lg font-black font-mono text-emerald-600 dark:text-emerald-400">
                      {item.val.toLocaleString("bn-BD")}
                    </p>
                    <span className="text-[10px] text-zinc-400 block">{item.note}</span>
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-950 dark:text-emerald-200">
                💡 <strong>বাংলাদেশে প্রচলিত ভূমির হিসাব সূত্র:</strong> ১ কাঠা = ১.৬৫ শতক = ৭২০ বর্গফুট • ১ বিঘা = ২০ কাঠা = ৩৩ শতক = ১৪,৪০০ বর্গফুট • ১ একর = ১০০ শতক = ৩ বিঘা ৮ ছটাক = ৪৩,৫৬০ বর্গফুট।
              </div>
            </div>
          )}

          {/* Sub-tool 3: Zakat Calculator */}
          {smartToolTab === "zakat" && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-xs space-y-4">
                <h3 className="text-base font-black text-zinc-900 dark:text-white">
                  যাকাতযোগ্য সম্পদ ও দেনার বিবরণী লিখুন
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="font-bold text-zinc-700 dark:text-zinc-300 block mb-1">
                      হাতে থাকা নগদ ক্যাশ (৳):
                    </label>
                    <input
                      type="number"
                      value={zCash}
                      onChange={(e) => setZCash(parseFloat(e.target.value) || 0)}
                      className="w-full font-mono font-bold p-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-zinc-700 dark:text-zinc-300 block mb-1">
                      ব্যাংক ব্যালেন্স ও সেভিংস (৳):
                    </label>
                    <input
                      type="number"
                      value={zBank}
                      onChange={(e) => setZBank(parseFloat(e.target.value) || 0)}
                      className="w-full font-mono font-bold p-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-zinc-700 dark:text-zinc-300 block mb-1">
                      স্বর্ণের পরিমাণ (গ্রাম):
                    </label>
                    <input
                      type="number"
                      value={zGoldGrams}
                      onChange={(e) => setZGoldGrams(parseFloat(e.target.value) || 0)}
                      placeholder="১ ভরি = ১১.৬৬৪ গ্রাম"
                      className="w-full font-mono font-bold p-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-zinc-700 dark:text-zinc-300 block mb-1">
                      রৌপ্যের পরিমাণ (গ্রাম):
                    </label>
                    <input
                      type="number"
                      value={zSilverGrams}
                      onChange={(e) => setZSilverGrams(parseFloat(e.target.value) || 0)}
                      className="w-full font-mono font-bold p-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-zinc-700 dark:text-zinc-300 block mb-1">
                      বিক্রয়যোগ্য ব্যবসায়িক পণ্যের মূল্য (৳):
                    </label>
                    <input
                      type="number"
                      value={zStock}
                      onChange={(e) => setZStock(parseFloat(e.target.value) || 0)}
                      className="w-full font-mono font-bold p-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-rose-600 block mb-1">
                      তাৎক্ষণিক প্রদেয় দেনা / ঋণ (বাদ যাবে) (৳):
                    </label>
                    <input
                      type="number"
                      value={zDebts}
                      onChange={(e) => setZDebts(parseFloat(e.target.value) || 0)}
                      className="w-full font-mono font-bold p-2.5 rounded-xl border border-rose-300 dark:border-rose-700 bg-rose-50/50 dark:bg-rose-950/20 text-rose-900 dark:text-rose-200"
                    />
                  </div>
                </div>
              </div>

              {/* Zakat Result Summary */}
              <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-xs flex flex-col justify-between space-y-4">
                <div className="space-y-3 text-xs">
                  <span className={`px-3 py-1 rounded-full font-black text-xs inline-block ${
                    zakatCalculation.isZakatEligible
                      ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                      : "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400"
                  }`}>
                    {zakatCalculation.isZakatEligible ? "✅ আপনার ওপর যাকাত ফরজ" : "ℹ️ নিসাব পূর্ণ হয়নি"}
                  </span>

                  <div className="space-y-1.5 pt-2">
                    <div className="flex justify-between">
                      <span className="text-zinc-500">মোট নীট সম্পদ:</span>
                      <span className="font-mono font-bold">৳ {zakatCalculation.netWealthTk.toLocaleString("bn-BD")}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-500">বর্তমান রূপার নিসাব:</span>
                      <span className="font-mono text-zinc-600">৳ {zakatCalculation.nisabSilverThresholdTk.toLocaleString("bn-BD")}</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-300 dark:border-emerald-800 text-center space-y-1">
                  <span className="text-xs font-bold text-emerald-900 dark:text-emerald-300">প্রদেয় যাকাত (২.৫%)</span>
                  <p className="text-2xl font-black font-mono text-emerald-600 dark:text-emerald-400">
                    ৳ {zakatCalculation.zakatPayableTk.toLocaleString("bn-BD")}
                  </p>
                  <span className="text-[10px] text-zinc-500 block">সম্পদ নিসাব অতিক্রম করলে বছরে ১ বার প্রদেয়</span>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB CONTENT 5: HEALTH, HOSPITALS & VACCINES */}
      {activeTab === "health_vaccine" && (
        <div className="mx-auto max-w-7xl space-y-6 animate-in fade-in duration-200">
          {/* Header & Filter */}
          <div className="bg-white dark:bg-zinc-900 p-5 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-black uppercase text-rose-600 bg-rose-50 dark:bg-rose-950/80 px-2.5 py-0.5 rounded-full border border-rose-200 dark:border-rose-900">
                জাতীয় সম্প্রসারিত টিকাদান কর্মসূচি (EPI)
              </span>
              <h3 className="text-lg font-black text-zinc-900 dark:text-white mt-1">
                শিশু ও কিশোরীদের সরকারি টিকাদান শিডিউল ও স্বাস্থ্য সতর্কতা
              </h3>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setVaccineAgeFilter("all")}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  vaccineAgeFilter === "all"
                    ? "bg-rose-600 text-white"
                    : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300"
                }`}
              >
                সকল টিকা ({VACCINATION_SCHEDULE.length})
              </button>
              <button
                onClick={() => setVaccineAgeFilter("child")}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  vaccineAgeFilter === "child"
                    ? "bg-rose-600 text-white"
                    : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300"
                }`}
              >
                শিশু ইপিআই (০-১৫ মাস)
              </button>
              <button
                onClick={() => setVaccineAgeFilter("hpv")}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  vaccineAgeFilter === "hpv"
                    ? "bg-rose-600 text-white"
                    : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300"
                }`}
              >
                এইচপিভি (কিশোরী)
              </button>
            </div>
          </div>

          {/* Emergency Helplines Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-2xl p-4 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 flex items-center gap-3">
              <div className="h-10 w-10 rounded-2xl bg-rose-600 text-white flex items-center justify-center shrink-0">
                <HeartPulse className="h-5 w-5" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-rose-700 dark:text-rose-300 block">স্বাস্থ্য বাতায়ন (ডাক্তার পরামর্শ)</span>
                <p className="text-lg font-black font-mono text-zinc-900 dark:text-white">১৬২৬৩</p>
              </div>
            </div>
            <div className="rounded-2xl p-4 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 flex items-center gap-3">
              <div className="h-10 w-10 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-300 block">আইইডিসিআর (মহামারি ও সংক্রামক)</span>
                <p className="text-lg font-black font-mono text-zinc-900 dark:text-white">১০৬৫৫</p>
              </div>
            </div>
            <div className="rounded-2xl p-4 bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900 flex items-center gap-3">
              <div className="h-10 w-10 rounded-2xl bg-blue-600 text-white flex items-center justify-center shrink-0">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-blue-700 dark:text-blue-300 block">জাতীয় জরুরি সেবা (অ্যাম্বুলেন্স)</span>
                <p className="text-lg font-black font-mono text-zinc-900 dark:text-white">৯৯৯</p>
              </div>
            </div>
          </div>

          {/* Vaccines Schedule Table / Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredVaccines.map((vax) => (
              <div
                key={vax.id}
                className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 shadow-xs space-y-3.5 flex flex-col justify-between"
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-2.5">
                    <div>
                      <h4 className="font-black text-sm text-zinc-900 dark:text-white">
                        {vax.vaccineNameBn}
                      </h4>
                      <span className="text-[10px] text-zinc-400 font-mono block">
                        {vax.vaccineNameEn}
                      </span>
                    </div>
                    <span className="rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 px-2 py-0.5 text-[10px] font-black shrink-0">
                      {vax.costBn}
                    </span>
                  </div>

                  <div className="bg-rose-50/60 dark:bg-rose-950/30 p-2.5 rounded-2xl border border-rose-100 dark:border-rose-900/60">
                    <span className="text-[10px] font-bold text-rose-700 dark:text-rose-300 block">টিকা দেওয়ার বয়স:</span>
                    <p className="text-xs font-black text-zinc-900 dark:text-white mt-0.5">{vax.targetAgeBn}</p>
                  </div>

                  <div className="space-y-1.5 text-xs text-zinc-600 dark:text-zinc-300">
                    <p>
                      🛡️ <strong>প্রতিরোধক রোগ:</strong> {vax.preventsDiseaseBn}
                    </p>
                    <p>
                      💉 <strong>ডোজ:</strong> {vax.doseNumberBn}
                    </p>
                    <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-relaxed">
                      💡 <strong>পরামর্শ:</strong> {vax.importantNotesBn}
                    </p>
                  </div>
                </div>

                <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800 text-[11px] text-zinc-500 flex items-center justify-between">
                  <span>টিকাদান কেন্দ্র: সরকারি ক্লিনিক</span>
                  {vax.id.includes("hpv") && (
                    <a
                      href="https://vaxepi.gov.bd"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-rose-600 dark:text-rose-400 font-bold hover:underline"
                    >
                      vaxepi.gov.bd ↗
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB CONTENT 4: INCOME TAX & UTILITY BILLS */}
      {activeTab === "tax_bills" && (
        <div className="mx-auto max-w-7xl space-y-8 animate-in fade-in duration-200">
          {/* Income Tax Calculator & Slabs */}
          <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8 shadow-xs space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-100 dark:border-zinc-800 pb-5">
              <div>
                <span className="rounded-full bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-300 px-3 py-1 text-xs font-black">
                  জাতীয় রাজস্ব বোর্ড (NBR) কর নির্ধারণ ও স্ল্যাব ২০২৬
                </span>
                <h3 className="text-xl font-black text-zinc-900 dark:text-white mt-2">
                  অনলাইন আয়কর হিসাব ও করমুক্ত আয়সীমা
                </h3>
              </div>
              <a
                href="https://etaxnbr.gov.bd"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 px-4 text-xs transition-colors self-start md:self-auto shadow-xs"
              >
                <span>ই-রিটার্ন পোর্টাল (etaxnbr.gov.bd)</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            {/* Interactive Calculator */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 bg-zinc-50 dark:bg-zinc-800/40 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-700/60">
              <div className="lg:col-span-2 space-y-4">
                <label className="block text-xs font-black text-zinc-700 dark:text-zinc-300">
                  আপনার বার্ষিক মোট আয় (টাকা):
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-3 text-sm font-bold text-zinc-400">৳</span>
                  <input
                    type="number"
                    value={annualIncome}
                    onChange={(e) => setAnnualIncome(Math.max(0, Number(e.target.value)))}
                    step={10000}
                    className="w-full pl-9 pr-4 py-3 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 text-base font-mono font-black text-zinc-900 dark:text-zinc-100 focus:outline-hidden focus:border-emerald-500"
                  />
                </div>

                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id="femaleOrSenior"
                    checked={isFemaleOrSenior}
                    onChange={(e) => setIsFemaleOrSenior(e.target.checked)}
                    className="h-4 w-4 rounded-md border-zinc-300 text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                  />
                  <label htmlFor="femaleOrSenior" className="text-xs font-bold text-zinc-700 dark:text-zinc-300 cursor-pointer">
                    আমি মহিলা করদাতা অথবা ৬৫ বছর বা তার বেশি বয়সী জ্যেষ্ঠ নাগরিক (করমুক্ত সীমা ৪,০০,০০০ টাকা)
                  </label>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 text-center flex flex-col justify-center">
                <span className="text-xs font-bold text-zinc-400">আনুমানিক প্রদেয় কর (Net Payable Tax):</span>
                <p className="text-2xl sm:text-3xl font-black font-mono text-emerald-600 dark:text-emerald-400 mt-1">
                  ৳ {calculatedTax.toLocaleString("bn-BD")}
                </p>
                <span className="text-[10px] text-zinc-500 dark:text-zinc-400 mt-1">
                  {calculatedTax === 0 ? "🎉 আপনার কোনো কর দিতে হবে না (জিরো রিটার্ন)" : "কর রেয়াত ও বিনিয়োগ বাদে আনুমানিক সাধারণ কর"}
                </span>
              </div>
            </div>

            {/* Slabs Table */}
            <div>
              <h4 className="text-xs font-black text-zinc-500 uppercase tracking-wider mb-3">সরকারি আয়কর হার ও স্ল্যাব তালিকা:</h4>
              <div className="overflow-x-auto rounded-2xl border border-zinc-200 dark:border-zinc-800">
                <table className="w-full text-left text-xs">
                  <thead className="bg-zinc-50 dark:bg-zinc-800/80 border-b border-zinc-200 dark:border-zinc-800 text-zinc-500">
                    <tr>
                      <th className="py-2.5 px-4 font-bold">আয়সীমার স্তর (Income Tier)</th>
                      <th className="py-2.5 px-4 font-bold text-right">করের হার (%)</th>
                      <th className="py-2.5 px-4 font-bold">বিবরণ</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                    {INCOME_TAX_SLABS.map((slab, i) => (
                      <tr key={i} className="hover:bg-zinc-50 dark:hover:bg-zinc-850">
                        <td className="py-2.5 px-4 font-bold text-zinc-800 dark:text-zinc-200">{slab.tierBn}</td>
                        <td className="py-2.5 px-4 font-mono font-black text-right text-amber-700 dark:text-amber-400">
                          {slab.taxRatePercent}%
                        </td>
                        <td className="py-2.5 px-4 text-zinc-500">{slab.descriptionBn}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Government Utility Bills Payment Guidelines */}
          <div className="space-y-4">
            <h3 className="text-xl font-black text-zinc-900 dark:text-white">
              সরকারি ইউটিলিটি বিল পরিশোধ ও প্রিপেইড কার্ড রিচার্জ নির্দেশিকা
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {UTILITY_BILL_GUIDELINES.map((util) => (
                <div
                  key={util.id}
                  className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 shadow-xs space-y-4"
                >
                  <div className="flex items-start justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
                    <div>
                      <h4 className="font-black text-sm text-zinc-900 dark:text-white">{util.serviceCategoryBn}</h4>
                      <span className="text-xs text-zinc-400 mt-0.5 block">{util.organizationBn}</span>
                    </div>
                    <span className="rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 px-2.5 py-0.5 text-[10px] font-black shrink-0">
                      সহজ সমাধান
                    </span>
                  </div>

                  <div className="space-y-2">
                    <span className="text-[10px] font-bold text-zinc-400 uppercase">পরিশোধের মাধ্যম:</span>
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {util.supportedMethods.map((m, idx) => (
                        <span key={idx} className="rounded-xl bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 px-2.5 py-1 text-[11px] font-bold">
                          {m}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <span className="text-[10px] font-bold text-zinc-400 uppercase">ধাপসমূহ:</span>
                    <ol className="space-y-1.5 list-decimal list-inside text-xs text-zinc-600 dark:text-zinc-300">
                      {util.stepsBn.map((st, sIdx) => (
                        <li key={sIdx} className="leading-relaxed">
                          {st}
                        </li>
                      ))}
                    </ol>
                  </div>

                  {util.prepaidCardRechargeInfoBn && (
                    <div className="p-3 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-xs text-amber-900 dark:text-amber-300">
                      💡 <strong>প্রিপেইড টিপ:</strong> {util.prepaidCardRechargeInfoBn}
                    </div>
                  )}

                  <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800 text-xs text-zinc-500 flex items-center justify-between">
                    <span>হটলাইন: {util.helpline}</span>
                    <a
                      href={util.officialPortalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-600 dark:text-emerald-400 font-bold hover:underline flex items-center gap-1"
                    >
                      <span>পোর্টাল</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT 5: SHARE MARKET (DSE & CSE) - MODERN INTERNATIONAL FINANCIAL TERMINAL */}
      {activeTab === "share_market" && (
        <div className="mx-auto max-w-7xl space-y-6 animate-in fade-in duration-200">
          {/* Market Status Toolbar with quick stats & refresh button */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-white dark:bg-zinc-900 p-3 sm:p-4 rounded-2xl border border-zinc-200/90 dark:border-zinc-800 shadow-2xs">
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className={`px-3 py-1 rounded-full text-xs font-black border flex items-center gap-1.5 ${liveMarketStatus?.colorClass || "bg-zinc-100 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200 border-zinc-300 dark:border-zinc-700"}`}>
                <span className={`h-2 w-2 rounded-full ${liveMarketStatus?.isOpen ? "bg-emerald-500 animate-ping" : "bg-rose-500"}`} />
                <span>{liveMarketStatus?.statusTextBn || "মার্কেট বন্ধ (Post-Market Session)"}</span>
              </span>
              <span className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-800/80 px-2.5 py-0.5 rounded-lg border border-zinc-200/80 dark:border-zinc-700/60">
                BST ট্রেডিং সময়: {shareMarketData.tradingHoursBn}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <div className="text-right">
                <span className="text-[10px] text-zinc-400 font-bold block uppercase tracking-wider">
                  দৈনিক মোট টার্নওভার
                </span>
                <span className="text-sm font-black font-mono text-emerald-600 dark:text-emerald-400">
                  ৳ {toBnDigit(shareMarketData.dailyTurnoverCrore)} কোটি
                </span>
              </div>
              <button
                type="button"
                onClick={fetchLiveShareMarket}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-900 dark:text-white text-xs font-bold transition-all cursor-pointer shadow-2xs active:scale-95"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span>লাইভ রিফ্রেশ</span>
              </button>
            </div>
          </div>

          {/* 2. Four Indices Cards with Sparklines & 52-Week Range */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                name: "DSEX প্রধান মূল্য সূচক",
                enName: "DSE Broad Index",
                val: shareMarketData.dsex.index,
                change: shareMarketData.dsex.change,
                pct: shareMarketData.dsex.changePercent,
                range: "৫,৩৪০ — ৫,৩৮০",
              },
              {
                name: "DSE30 ব্লু চিপ ৩০",
                enName: "Top 30 Companies",
                val: shareMarketData.dse30.index,
                change: shareMarketData.dse30.change,
                pct: shareMarketData.dse30.changePercent,
                range: "১,৯৩৫ — ১,৯৫২",
              },
              {
                name: "DSES শরিয়াহ ইনডেক্স",
                enName: "Shariah Compliant",
                val: shareMarketData.dses.index,
                change: shareMarketData.dses.change,
                pct: shareMarketData.dses.changePercent,
                range: "১,১৮৮ — ১,১৯৮",
              },
              {
                name: "CASPI সিএসই সামগ্রিক",
                enName: "Chittagong Stock Exchange",
                val: shareMarketData.caspi.index,
                change: shareMarketData.caspi.change,
                pct: shareMarketData.caspi.changePercent,
                range: "১৪,৮৮০ — ১৪,৯৫০",
              },
            ].map((idx, i) => {
              const isPos = idx.change >= 0;
              return (
                <div
                  key={i}
                  className="p-5 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xs flex flex-col justify-between space-y-3 hover:border-emerald-300 dark:hover:border-emerald-800 transition-all"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black text-zinc-900 dark:text-white truncate">
                        {idx.name}
                      </span>
                      <span className="text-[10px] text-zinc-400 font-mono">
                        {idx.enName}
                      </span>
                    </div>

                    <div className="mt-2 flex items-baseline justify-between">
                      <p className="text-2xl font-black font-mono tracking-tight text-zinc-950 dark:text-white">
                        {idx.val.toFixed(2)}
                      </p>

                      <div
                        className={`inline-flex items-center gap-0.5 text-xs font-black font-mono px-2 py-0.5 rounded-lg ${
                          isPos
                            ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                            : "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300"
                        }`}
                      >
                        {isPos ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                        <span>
                          {isPos ? `+${idx.change.toFixed(2)}` : idx.change.toFixed(2)} ({isPos ? `+${idx.pct}%` : `${idx.pct}%`})
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Range Bar */}
                  <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800/80 text-[10.5px] text-zinc-400 flex items-center justify-between">
                    <span>আজকের রেঞ্জ:</span>
                    <span className="font-mono font-bold text-zinc-700 dark:text-zinc-300">{idx.range}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* 3. Market Breadth & Sentiment Visual Bar */}
          <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="font-black text-sm sm:text-base text-zinc-900 dark:text-white flex items-center gap-2">
                  <span>বাজারের সেন্টিমেন্ট ও গতিশীলতা (Market Breadth)</span>
                </h3>
                <span className="text-xs text-zinc-500">
                  মোট ৩৯৬টি ট্রেডেড কোম্পানির সার্বিক দর বৃদ্ধির গতিপ্রকৃতি
                </span>
              </div>

              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-xs font-black border border-emerald-300 dark:border-emerald-800 self-start sm:self-auto">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>বুলিশ সেন্টিমেন্ট (Adv/Dec Ratio: ২.০x)</span>
              </span>
            </div>

            {/* 3-Color Stacked Sentiment Bar */}
            <div className="space-y-2">
              <div className="h-3 w-full rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden flex shadow-inner">
                <div style={{ width: "56.5%" }} className="bg-emerald-500 hover:opacity-90 transition-all" title="২২৪টি বৃদ্ধি (৫৬.৫%)" />
                <div style={{ width: "28.3%" }} className="bg-rose-500 hover:opacity-90 transition-all" title="১১২টি হ্রাস (২৮.৩%)" />
                <div style={{ width: "15.2%" }} className="bg-zinc-400 dark:bg-zinc-600 hover:opacity-90 transition-all" title="৬০টি অপরিবর্তিত (১৫.২%)" />
              </div>

              <div className="grid grid-cols-3 gap-2 text-center text-xs pt-1">
                <div className="p-2.5 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-200/80 dark:border-emerald-900/60">
                  <span className="text-[11px] text-emerald-800 dark:text-emerald-300 font-bold block">▲ দর বৃদ্ধি (Gainers)</span>
                  <span className="font-mono text-base font-black text-emerald-700 dark:text-emerald-300">
                    {toBnDigit(shareMarketData.advancedCount)} টি (৫৬.৫%)
                  </span>
                </div>

                <div className="p-2.5 rounded-2xl bg-rose-50/70 dark:bg-rose-950/40 border border-rose-200/80 dark:border-rose-900/60">
                  <span className="text-[11px] text-rose-800 dark:text-rose-300 font-bold block">▼ দর পতন (Losers)</span>
                  <span className="font-mono text-base font-black text-rose-700 dark:text-rose-300">
                    {toBnDigit(shareMarketData.declinedCount)} টি (২৮.৩%)
                  </span>
                </div>

                <div className="p-2.5 rounded-2xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200/80 dark:border-zinc-700">
                  <span className="text-[11px] text-zinc-500 block">■ অপরিবর্তিত (Unchanged)</span>
                  <span className="font-mono text-base font-black text-zinc-700 dark:text-zinc-200">
                    {toBnDigit(shareMarketData.unchangedCount)} টি (১৫.২%)
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* 4. Sector-Wise Performance Heatmap Grid */}
          <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-black text-sm sm:text-base text-zinc-900 dark:text-white">
                  খাতভিত্তিক পারফরম্যান্স হিটম্যাপ (Sector Wise Return)
                </h3>
                <span className="text-xs text-zinc-500">
                  আজকের বাজারে বিভিন্ন সেক্টরের গড় মূল্য হ্রাস-বৃদ্ধির হার
                </span>
              </div>
              <span className="text-xs font-bold text-zinc-400 hidden sm:inline">DSE Sectoral Data</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              {[
                { sector: "🏦 ব্যাংকিং খাত", pct: "+১.২%", up: true, desc: "ব্র্যাক ও সিটি ব্যাংক ইতিবাচক" },
                { sector: "💊 ওষুধ ও রসায়ন", pct: "+০.৮%", up: true, desc: "স্কয়ার ফার্মার নেতৃত্বে স্থিতিশীল" },
                { sector: "📱 টেলিকমিউনিকেশন", pct: "+২.৮%", up: true, desc: "গ্রামীণফোনে ব্যাপক লেনদেন" },
                { sector: "⚡ বিদ্যুৎ ও জ্বালানি", pct: "-০.৪%", up: false, desc: "সামান্য মূল্য সংশোধন" },
                { sector: "🏗️ প্রকৌশল ও সিমেন্ট", pct: "+০.৫%", up: true, desc: "লাফার্জহোলসিম সক্রিয়" },
                { sector: "🍲 খাদ্য ও আনুসঙ্গিক", pct: "-১.১%", up: false, desc: "ব্যাটবিসি ও ওরিয়ন দরপতন" },
                { sector: "🧵 টেক্সটাইল ও বস্ত্র", pct: "+০.২%", up: true, desc: "রপ্তানিমুখী খাতের প্রবৃদ্ধি" },
                { sector: "💻 আইটি ও সফটওয়্যার", pct: "+১.৯%", up: true, desc: "নতুন বিনিয়োগের আগ্রহ" },
              ].map((s, idx) => (
                <div
                  key={idx}
                  className={`p-3.5 rounded-2xl border transition-all ${
                    s.up
                      ? "border-emerald-200/80 bg-emerald-50/40 dark:border-emerald-950 dark:bg-emerald-950/20"
                      : "border-rose-200/80 bg-rose-50/40 dark:border-rose-950 dark:bg-rose-950/20"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-black text-zinc-900 dark:text-white">{s.sector}</span>
                    <span className={`font-mono font-black text-xs ${s.up ? "text-emerald-700 dark:text-emerald-300" : "text-rose-700 dark:text-rose-300"}`}>
                      {s.pct}
                    </span>
                  </div>
                  <span className="text-[10px] text-zinc-500 mt-1 block truncate">{s.desc}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 5. Trading Tables with 4 Sub-Tabs */}
          <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 p-6 shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-100 dark:border-zinc-800 pb-3">
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
                {[
                  { id: "gainers", label: "📈 শীর্ষ দর বৃদ্ধি (Gainers)" },
                  { id: "losers", label: "📉 শীর্ষ দর পতন (Losers)" },
                  { id: "most_active", label: "⚡ সর্বাধিক লেনদেন (Turnover)" },
                  { id: "bluechips", label: "💎 ব্লু চিপ ও ক্যাটাগরি 'A'" },
                ].map((st) => (
                  <button
                    key={st.id}
                    onClick={() => setShareTab(st.id as any)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                      shareTab === st.id
                        ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20"
                        : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200"
                    }`}
                  >
                    {st.label}
                  </button>
                ))}
              </div>

              <span className="text-[11px] text-zinc-400">
                LTP (সর্বশেষ লেনদেন দর) • ১৫ মিনিট বিলম্বিত
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800/60 text-zinc-500 font-bold">
                    <th className="py-3 px-4">কোম্পানির নাম ও সিম্বল</th>
                    <th className="py-3 px-4 text-center">ক্যাটাগরি</th>
                    <th className="py-3 px-4 text-right">সর্বশেষ ক্লোজিং দর</th>
                    <th className="py-3 px-4 text-right">পয়েন্ট পরিবর্তন</th>
                    <th className="py-3 px-4 text-right">শতাংশ (%)</th>
                    <th className="py-3 px-4 text-right">ট্রেডিং ভলিউম</th>
                    <th className="py-3 px-4 text-right">টার্নওভার (মূল্য)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800 font-medium">
                  {(shareTab === "gainers"
                    ? SHARE_MARKET_DATA.topGainers
                    : shareTab === "losers"
                    ? SHARE_MARKET_DATA.topLosers
                    : shareTab === "most_active"
                    ? SHARE_MARKET_DATA.mostActive
                    : [
                        ...SHARE_MARKET_DATA.topGainers.slice(0, 2),
                        ...SHARE_MARKET_DATA.mostActive.slice(0, 2),
                      ]
                  ).map((stock, idx) => {
                    const isPositive = stock.changePrice >= 0;
                    return (
                      <tr key={idx} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/40 transition-colors">
                        <td className="py-3.5 px-4 font-bold text-zinc-900 dark:text-white">
                          <div className="flex items-center gap-2">
                            <span>{stock.nameBn}</span>
                            <span className="text-[10px] text-zinc-500 font-mono bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 rounded-md font-bold">
                              {stock.ticker}
                            </span>
                          </div>
                        </td>
                        <td className="py-3.5 px-4 text-center">
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-emerald-50 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                            'A'
                          </span>
                        </td>
                        <td className="py-3.5 px-4 font-mono font-black text-right text-zinc-900 dark:text-white text-sm">
                          ৳ {stock.closePrice.toFixed(2)}
                        </td>
                        <td className={`py-3.5 px-4 font-mono font-bold text-right ${isPositive ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"}`}>
                          {isPositive ? `+${stock.changePrice.toFixed(2)}` : stock.changePrice.toFixed(2)}
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <span
                            className={`inline-flex items-center gap-0.5 font-mono font-black text-xs px-2 py-0.5 rounded-md ${
                              isPositive
                                ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                                : "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300"
                            }`}
                          >
                            {isPositive ? "+" : ""}{stock.changePercent}%
                          </span>
                        </td>
                        <td className="py-3.5 px-4 font-mono text-right text-zinc-500">
                          {stock.volumeShares}
                        </td>
                        <td className="py-3.5 px-4 font-mono font-bold text-right text-zinc-900 dark:text-zinc-200">
                          ৳ {stock.turnoverCrore} কোটি
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* 6. BSEC Investor Safety & BO Account Advisory Guide */}
          <div className="p-6 sm:p-7 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-2xl bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-base font-black text-zinc-900 dark:text-white">
                  পুঁজিবাজারে বিনিয়োগকারীর নিরাপত্তা ও বিএসইসি (BSEC) নির্দেশিকা
                </h3>
                <p className="text-xs text-zinc-500">
                  ঝুঁকি এড়াতে ফান্ডামেন্টাল অ্যানালাইসিস এবং নিয়মমাফিক বিও (BO) অ্যাকাউন্ট পরিচালনার গাইড
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1 text-xs">
              <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/70 dark:border-zinc-700/70 space-y-2">
                <span className="font-black text-zinc-900 dark:text-white block">
                  ১. ফান্ডামেন্টাল অ্যানালাইসিস যাচাই
                </span>
                <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  শেয়ার কেনার আগে কোম্পানির অডিটেড ইপিএস (EPS), পি/ই রেশিও (P/E Ratio ২০-এর নিচে থাকা নিরাপদ) এবং বিগত ৩ বছরের ডিভিডেন্ড প্রদানের ট্র্যাক রেকর্ড নিরীক্ষা করুন।
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/70 dark:border-zinc-700/70 space-y-2">
                <span className="font-black text-zinc-900 dark:text-white block">
                  ২. সিডিবিএল (CDBL) এসএমএস অ্যালার্ট
                </span>
                <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  নিজের বিও অ্যাকাউন্টে সিডিবিএলের ফ্রি এসএমএস অ্যালার্ট নিশ্চিত করুন, যাতে ব্রোকারেজ হাউজ আপনার অজান্তে কোনো অননুমোদিত ট্রেড করতে না পারে।
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/70 dark:border-zinc-700/70 space-y-2">
                <span className="font-black text-zinc-900 dark:text-white block">
                  ৩. মার্জিন ঋণ ও গুজব সতর্কতা
                </span>
                <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  সোশ্যাল মিডিয়া বা কানকথার গুজবে ভিত্তিহীন 'Z' ক্যাটাগরি বা ওভারভ্যালুড জাঙ্ক শেয়ারে উচ্চ সুদের মার্জিন ঋণ নিয়ে বড় বিনিয়োগ করা থেকে কঠোরভাবে বিরত থাকুন।
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT: COMPREHENSIVE CITIZEN SERVICES (NID, BRTA, PASSPORT, GD, LAND, BDRIS, TIN/TRADE, DNCRP, BMET & ALL FEES) */}
      {[
        "citizen_fees",
        "nid",
        "brta",
        "passport",
        "gd_police",
        "land_mutation",
        "bdris",
        "public_demanded",
        "dncrp",
        "bmet",
      ].includes(activeTab) && (
        <div className="mx-auto max-w-7xl space-y-6 animate-in fade-in duration-200">
          {/* ===================================================================== */}
          {/* MODULE 1: ONLINE GD, FIR & POLICE CLEARANCE (gd_police)               */}
          {/* ===================================================================== */}
          {(feeSubTab === "all" || feeSubTab === "gd_police") && (
            <div className="rounded-3xl border-2 border-blue-200 dark:border-blue-900/70 bg-white dark:bg-zinc-900 p-5 sm:p-7 shadow-sm space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-blue-100 dark:border-zinc-800 pb-4">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-2 rounded-full bg-blue-100 dark:bg-blue-950 px-3 py-0.5 text-[11px] font-black text-blue-800 dark:text-blue-300">
                    <span>🚓 বাংলাদেশ পুলিশ ই-সার্ভিস • ১০০% সরকারি ফ্রি জিডি ও ক্লিয়ারেন্স গাইড</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-white">
                    অনলাইন জিডি (Online GD), মামলা (FIR) ও পুলিশ ক্লিয়ারেন্স সার্টিফিকেট পূর্ণাঙ্গ নির্দেশিকা
                  </h3>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400">
                    থানায় না গিয়ে ঘরে বসেই ৩ মিনিটে হারানো জিনিসের অনলাইন জিডি, দরখাস্ত প্রস্তুতকারক এবং পাসপোর্ট/ভিসার পুলিশ ক্লিয়ারেন্স নিয়মাবলি।
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <a
                    href="https://gd.police.gov.bd"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 text-xs font-black shadow-xs transition-all"
                  >
                    <span>অনলাইন জিডি পোর্টাল</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href="https://pcc.police.gov.bd"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white px-4 py-2.5 text-xs font-black shadow-xs transition-all"
                  >
                    <span>পুলিশ ক্লিয়ারেন্স (PCC)</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href="tel:999"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white px-3.5 py-2.5 text-xs font-black shadow-xs transition-all"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>৯৯৯ জরুরি</span>
                  </a>
                </div>
              </div>

              {/* Eligible Items for Online GD */}
              <div className="space-y-3">
                <h4 className="font-black text-sm text-zinc-900 dark:text-white">
                  ১. কী কী বিষয়ে ঘরে বসে অনলাইনে জিডি (gd.police.gov.bd) করতে পারবেন?
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                  {ONLINE_GD_ELIGIBLE_ITEMS.map((item) => (
                    <div
                      key={item.id}
                      className="p-3 rounded-2xl bg-blue-50/50 dark:bg-zinc-800/70 border border-blue-200/70 dark:border-zinc-700 flex items-center gap-2.5 text-xs font-bold text-zinc-800 dark:text-zinc-200"
                    >
                      <span className="text-xl shrink-0">{item.icon}</span>
                      <span>{item.labelBn}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 5 Steps of Online GD */}
              <div className="space-y-3">
                <h4 className="font-black text-sm text-zinc-900 dark:text-white">
                  ২. অনলাইনে সাধারণ ডায়েরি (GD) করার ৫টি সরকারি ধাপ (সম্পূর্ণ ফ্রি):
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                  {[
                    {
                      step: "০১",
                      title: "পোর্টাল বা অ্যাপ লগইন",
                      desc: "gd.police.gov.bd ওয়েবসাইট অথবা Google Play থেকে 'Online GD' অ্যাপ ডাউনলোড করে চালু করুন।",
                    },
                    {
                      step: "০২",
                      title: "NID ও জন্মতারিখ যাচাই",
                      desc: "আপনার ১০ বা ১৭ ডিজিটের জাতীয় পরিচয়পত্র নম্বর ও জন্মতারিখ দিলে স্বয়ংক্রিয়ভাবে পরিচয় যাচাই হবে।",
                    },
                    {
                      step: "০৩",
                      title: "লাইভ সেলফি ও OTP",
                      desc: "মোবাইল ক্যামেরায় মুখমণ্ডলের ছবি তুলুন এবং মোবাইলে আসা ওটিপি (OTP) কোড দিয়ে প্রোফাইল চালু করুন।",
                    },
                    {
                      step: "০৪",
                      title: "ঘটনার স্থান ও থানা নির্বাচন",
                      desc: "যে এলাকা থেকে জিনিসটি হারিয়েছে সেই সংশ্লিষ্ট থানা নির্বাচন করে হারানো নথির বিবরণ ও সময় লিখুন।",
                    },
                    {
                      step: "০৫",
                      title: "কিউআর কোডসহ জিডি কপি",
                      desc: "সাবমিট করার সাথে সাথেই অনলাইন জিডি ট্র্যাকিং নম্বর ও কিউআর কোডসহ অফিসিয়াল PDF কপি ডাউনলোড করুন।",
                    },
                  ].map((s) => (
                    <div
                      key={s.step}
                      className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700 space-y-1.5"
                    >
                      <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-blue-600 text-white font-mono text-xs font-black">
                        {s.step}
                      </span>
                      <h5 className="font-black text-xs text-zinc-900 dark:text-white">{s.title}</h5>
                      <p className="text-[11px] text-zinc-600 dark:text-zinc-400 leading-relaxed">{s.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Interactive GD Application Draft Generator */}
              <div className="rounded-2xl border border-blue-200 dark:border-zinc-700 bg-blue-50/30 dark:bg-zinc-800/40 p-4 sm:p-5 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-blue-100 dark:border-zinc-700 pb-3">
                  <div>
                    <h4 className="font-black text-sm sm:text-base text-zinc-900 dark:text-white">
                      📝 স্বয়ংক্রিয় জিডি (GD) দরখাস্ত প্রস্তুতকারক (১ ক্লিকে কপি করুন)
                    </h4>
                    <p className="text-xs text-zinc-500">
                      আপনার নাম, থানা ও হারানো জিনিসের নাম লিখলে নিচে স্বয়ংক্রিয়ভাবে নির্ভুল আইনি জিডি দরখাস্ত তৈরি হবে:
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard.writeText(generatedGdDraftText);
                      setGdCopied(true);
                      setTimeout(() => setGdCopied(false), 2500);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 text-xs font-black shadow-xs cursor-pointer shrink-0"
                  >
                    {gdCopied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                    <span>{gdCopied ? "জিডি দরখাস্ত কপি হয়েছে!" : "দরখাস্ত কপি করুন"}</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 text-xs">
                  <div>
                    <label className="font-bold text-zinc-700 dark:text-zinc-300 block mb-1">আপনার নাম:</label>
                    <input
                      type="text"
                      value={gdApplicantName}
                      onChange={(e) => setGdApplicantName(e.target.value)}
                      placeholder="উদা: মো. আরিফুল ইসলাম"
                      className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 p-2 text-zinc-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-zinc-700 dark:text-zinc-300 block mb-1">থানার নাম:</label>
                    <input
                      type="text"
                      value={gdThanaName}
                      onChange={(e) => setGdThanaName(e.target.value)}
                      placeholder="উদা: ধানমন্ডি"
                      className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 p-2 text-zinc-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-zinc-700 dark:text-zinc-300 block mb-1">জেলার নাম:</label>
                    <input
                      type="text"
                      value={gdDistrictName}
                      onChange={(e) => setGdDistrictName(e.target.value)}
                      placeholder="উদা: ঢাকা"
                      className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 p-2 text-zinc-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-zinc-700 dark:text-zinc-300 block mb-1">হারানো নথি/বস্তু:</label>
                    <select
                      value={gdLostItem}
                      onChange={(e) => setGdLostItem(e.target.value)}
                      className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 p-2 text-zinc-900 dark:text-white"
                    >
                      <option value="জাতীয় পরিচয়পত্র (NID)">জাতীয় পরিচয়পত্র (NID)</option>
                      <option value="পাসপোর্ট">পাসপোর্ট</option>
                      <option value="মোবাইল ফোন ও সিম">মোবাইল ফোন ও সিম</option>
                      <option value="ড্রাইভিং লাইসেন্স ও ব্লু-বুক">ড্রাইভিং লাইসেন্স ও ব্লু-বুক</option>
                      <option value="শিক্ষাগত সনদপত্র">শিক্ষাগত সনদপত্র</option>
                      <option value="ব্যাংক চেক বই ও কার্ড">ব্যাংক চেক বই ও কার্ড</option>
                    </select>
                  </div>
                  <div>
                    <label className="font-bold text-zinc-700 dark:text-zinc-300 block mb-1">নম্বর / IMEI বিবরণ:</label>
                    <input
                      type="text"
                      value={gdLostDetails}
                      onChange={(e) => setGdLostDetails(e.target.value)}
                      placeholder="উদা: NID নং- ১৯৯XXXXXX"
                      className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 p-2 text-zinc-900 dark:text-white"
                    />
                  </div>
                </div>

                <div className="rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 p-3.5 font-mono text-xs text-zinc-800 dark:text-zinc-200 whitespace-pre-wrap leading-relaxed">
                  {generatedGdDraftText}
                </div>
              </div>

              {/* Police Clearance 5 Steps & Interactive Document Checklist */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <div className="rounded-2xl border border-teal-200 dark:border-zinc-800 bg-teal-50/30 dark:bg-zinc-800/40 p-4 sm:p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="font-black text-sm text-zinc-900 dark:text-white">
                      ৩. পুলিশ ক্লিয়ারেন্স সার্টিফিকেট (PCC) পাওয়ার ৫টি ধাপ:
                    </h4>
                    <span className="text-[11px] font-black text-teal-700 dark:text-teal-300 bg-teal-100 dark:bg-teal-950 px-2.5 py-0.5 rounded-full">
                      চালান ফি: ৳৫০০
                    </span>
                  </div>
                  <div className="space-y-2.5 text-xs">
                    {POLICE_CLEARANCE_STEPS.map((st) => (
                      <div
                        key={st.stepNo}
                        className="p-3 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-700 flex items-start gap-2.5"
                      >
                        <span className="h-5 w-5 rounded-md bg-teal-600 text-white font-mono text-[11px] font-black flex items-center justify-center shrink-0 mt-0.5">
                          {st.stepNo}
                        </span>
                        <div>
                          <span className="font-black text-zinc-900 dark:text-white block">{st.titleBn}</span>
                          <span className="text-zinc-600 dark:text-zinc-400 text-[11px] leading-relaxed">
                            {st.descBn}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* GD vs FIR Differences + Police Clearance Checklist */}
                <div className="space-y-4">
                  <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-800/40 p-4 sm:p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="font-black text-sm text-zinc-900 dark:text-white">
                        📋 পুলিশ ক্লিয়ারেন্স ডকুমেন্ট চেকলিস্ট (টিক দিন):
                      </h4>
                      <span className="text-xs font-mono font-black text-teal-600">
                        {Object.values(pccChecklist).filter(Boolean).length}/৫ সম্পন্ন
                      </span>
                    </div>
                    <div className="space-y-2 text-xs">
                      {[
                        { key: "passport", label: "মূল পাসপোর্টের তথ্য পাতার স্ক্যান কপি (কমপক্ষে ৩ মাস মেয়াদ)" },
                        { key: "attested", label: "১ম শ্রেণির গেজেটেড কর্মকর্তা কর্তৃক পাসপোর্টের সত্যায়িত কপি" },
                        { key: "challan", label: "সোনালী ব্যাংক/ই-চালানে ৳৫০০ ফি জমার রসিদ (কোড: ১-২২০১-০০০১-২৬৮১)" },
                        { key: "chairmanCert", label: "ইউনিয়ন চেয়ারম্যান বা ওয়ার্ড কাউন্সিলর প্রদত্ত নাগরিক/চারিত্রিক সনদ" },
                        { key: "addressMatch", label: "পাসপোর্টের ঠিকানা ও সংশ্লিষ্ট থানার নামের হুবহু মিল" },
                      ].map((c) => (
                        <button
                          key={c.key}
                          type="button"
                          onClick={() =>
                            setPccChecklist((prev) => ({ ...prev, [c.key]: !prev[c.key] }))
                          }
                          className={`w-full p-2.5 rounded-xl border text-left flex items-center justify-between gap-2 cursor-pointer transition-all ${
                            pccChecklist[c.key]
                              ? "bg-teal-50 dark:bg-teal-950/40 border-teal-400 text-teal-900 dark:text-teal-200 font-bold"
                              : "bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300"
                          }`}
                        >
                          <span>{c.label}</span>
                          <span className="font-mono text-xs">{pccChecklist[c.key] ? "✓" : "○"}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* GD vs FIR Quick Comparison */}
                  <div className="rounded-2xl border border-rose-200 dark:border-rose-900/50 bg-rose-50/40 dark:bg-rose-950/20 p-4 space-y-2 text-xs">
                    <h5 className="font-black text-rose-900 dark:text-rose-200">
                      ⚖️ জিডি (GD) বনাম এজাহার/মামলা (FIR) ও আইনি প্রতিকার:
                    </h5>
                    <ul className="space-y-1.5 text-zinc-700 dark:text-zinc-300 list-disc list-inside leading-relaxed">
                      <li>
                        <strong>সাধারণ ডায়েরি (GD):</strong> নথি হারানো, চুরি বা হুমকির আশঙ্কায় ভবিষ্যৎ নিরাপত্তার জন্য থানায় বা অনলাইনে তথ্য লিপিবদ্ধ রাখা (১০০% ফ্রি)।
                      </li>
                      <li>
                        <strong>মামলা বা এফআইআর (FIR):</strong> চুরি, ডাকাতি, ছিনতাই, মারধর বা গুরুতর অপরাধ ঘটলে সরাসরি থানায় এজাহার দায়ের (১০০% ফ্রি)।
                      </li>
                      <li>
                        <strong>থানা মামলা না নিলে:</strong> পুলিশ সুপার (SP)/ডিসি বরাবর লিখিত অভিযোগ অথবা সরাসরি ম্যাজিস্ট্রেট আদালতে <strong>সিআর (CR) মামলা</strong> দায়ের করুন (ফ্রি সরকারি উকিল হেল্পলাইন: <strong>১৬৪৩০</strong>)।
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ===================================================================== */}
          {/* MODULE 2: BRTA DRIVING LICENCE, VEHICLE REGISTRATION & SIGNS (brta)   */}
          {/* ===================================================================== */}
          {(feeSubTab === "all" || feeSubTab === "brta") && (
            <div className="rounded-3xl border-2 border-sky-200 dark:border-sky-900/70 bg-white dark:bg-zinc-900 p-5 sm:p-7 shadow-sm space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-sky-100 dark:border-zinc-800 pb-4">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-2 rounded-full bg-sky-100 dark:bg-sky-950 px-3 py-0.5 text-[11px] font-black text-sky-800 dark:text-sky-300">
                    <span>🚗 বাংলাদেশ সড়ক পরিবহন কর্তৃপক্ষ (BRTA) • বিএসপি পোর্টাল ও অফিশিয়াল ফি</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-white">
                    বিআরটিএ ড্রাইভিং লাইসেন্স, মোটরযান রেজিস্ট্রেশন ফি ও ট্রাফিক সাইন গাইড
                  </h3>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400">
                    দালাল ছাড়া ঘরে বসে লার্নার ও স্মার্ট কার্ড ড্রাইভিং লাইসেন্স করার ৫টি ধাপ, বাইক/কারের রেজিস্ট্রেশন ফি এবং লিখিত পরীক্ষার ট্রাফিক সাইন।
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <a
                    href="https://bsp.brta.gov.bd"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white px-4 py-2.5 text-xs font-black shadow-xs transition-all"
                  >
                    <span>বিএসপি পোর্টাল (bsp.brta.gov.bd)</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href="tel:16107"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-sky-300 dark:border-sky-800 bg-sky-50 dark:bg-sky-950/60 text-sky-900 dark:text-sky-200 px-3.5 py-2.5 text-xs font-black"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>হেল্পলাইন: ১৬১০৭</span>
                  </a>
                </div>
              </div>

              {/* 5 Steps to Get Smart Card Driving Licence */}
              <div className="space-y-3">
                <h4 className="font-black text-sm text-zinc-900 dark:text-white">
                  ১. অনলাইনে ড্রাইভিং লাইসেন্স (Learner থেকে Smart Card) পাওয়ার ৫টি ধাপ:
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
                  {BRTA_LICENSE_STEPS.map((st) => (
                    <div
                      key={st.stepNo}
                      className="p-3.5 rounded-2xl bg-sky-50/50 dark:bg-zinc-800/60 border border-sky-200/70 dark:border-zinc-700 space-y-1.5"
                    >
                      <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-sky-600 text-white font-mono text-xs font-black">
                        ০{st.stepNo}
                      </span>
                      <h5 className="font-black text-xs text-zinc-900 dark:text-white">{st.titleBn}</h5>
                      <p className="text-[11px] text-zinc-600 dark:text-zinc-400 leading-relaxed">{st.descBn}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Complete BRTA Official Fee Table */}
              <div className="space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <h4 className="font-black text-sm text-zinc-900 dark:text-white">
                    ২. বিআরটিএ ড্রাইভিং লাইসেন্স, ডোপ টেস্ট ও যানবাহন রেজিস্ট্রেশন সরকারি ফি তালিকা (১৫% ভ্যাটসহ):
                  </h4>
                  <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
                    ✓ বিকাশ/নগদ/ব্যাংক কার্ডে অনলাইন পেমেন্ট সুবিধা
                  </span>
                </div>

                <div className="overflow-x-auto rounded-2xl border border-zinc-200 dark:border-zinc-800">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-zinc-50 dark:bg-zinc-800/70 border-b border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 font-black">
                      <tr>
                        <th className="py-3 px-4">সেবার নাম ও ক্যাটাগরি</th>
                        <th className="py-3 px-4">উদ্দেশ্য ও বিবরণ</th>
                        <th className="py-3 px-4 text-right">সরকারি ফি (৳)</th>
                        <th className="py-3 px-4">মেয়াদ</th>
                        <th className="py-3 px-4">প্রয়োজনীয় নথিপত্র ও নোট</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                      {brtaFeeList.map((brta, idx) => (
                        <tr key={idx} className="hover:bg-zinc-50/70 dark:hover:bg-zinc-800/40">
                          <td className="py-3 px-4 font-black text-zinc-900 dark:text-white">
                            {brta.categoryBn}
                          </td>
                          <td className="py-3 px-4 text-zinc-600 dark:text-zinc-300">{brta.purposeBn}</td>
                          <td className="py-3 px-4 font-mono font-black text-right text-sky-700 dark:text-sky-400 text-sm whitespace-nowrap">
                            ৳ {brta.feeAmount.toLocaleString("bn-BD")}
                          </td>
                          <td className="py-3 px-4 font-bold text-zinc-600 dark:text-zinc-400 whitespace-nowrap">
                            {brta.validityBn}
                          </td>
                          <td className="py-3 px-4 text-zinc-500 text-[11px]">{brta.noteBn}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Traffic Signs Guide & SMS Status Check */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                <div className="lg:col-span-8 space-y-3">
                  <h4 className="font-black text-sm text-zinc-900 dark:text-white">
                    ৩. ড্রাইভিং পরীক্ষার গুরুত্বপূর্ণ ট্রাফিক সাইন ও নিয়মাবলি:
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {TRAFFIC_SIGNS_GUIDE.map((sign) => (
                      <div
                        key={sign.id}
                        className="p-3 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700 text-center space-y-1"
                      >
                        <span className="text-2xl block">{sign.symbol}</span>
                        <h5 className="font-black text-xs text-zinc-900 dark:text-white">{sign.titleBn}</h5>
                        <p className="text-[10px] text-zinc-500 dark:text-zinc-400 leading-snug">{sign.ruleBn}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-4 rounded-2xl border border-sky-200 dark:border-zinc-700 bg-sky-50/40 dark:bg-zinc-800/50 p-4 space-y-3 text-xs">
                  <h4 className="font-black text-sm text-zinc-900 dark:text-white">
                    📱 এসএমএস স্ট্যাটাস চেক ও সার্কেল অফিস:
                  </h4>
                  <div className="p-3 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 space-y-1">
                    <span className="text-[10px] font-black uppercase text-sky-700 dark:text-sky-400">
                      ড্রাইভিং লাইসেন্স স্ট্যাটাস SMS (২৬৯৬৯ নম্বরে)
                    </span>
                    <p className="font-mono font-black text-zinc-900 dark:text-white bg-zinc-100 dark:bg-zinc-800 px-2.5 py-1.5 rounded-lg">
                      DL &lt;space&gt; Reference_No
                    </p>
                    <p className="text-[10px] text-zinc-500">
                      পাঠিয়ে দিন <strong>26969</strong> নম্বরে অথবা বিএসপি অ্যাপে ই-লাইসেন্স দেখুন।
                    </p>
                  </div>
                  <div className="space-y-1.5 text-[11px] text-zinc-600 dark:text-zinc-300">
                    <p className="font-black text-zinc-900 dark:text-white">ঢাকার ৩টি বিআরটিএ সার্কেল অফিস:</p>
                    <p>• <strong>মিরপুর সার্কেল-১:</strong> মিরপুর-১৩ (পুলিশ লাইন্স সংলগ্ন)</p>
                    <p>• <strong>ইকুরিয়া সার্কেল-২:</strong> দক্ষিণ কেরানীগঞ্জ, ঢাকা</p>
                    <p>• <strong>দিয়াবাড়ী সার্কেল-৩:</strong> সেক্টর-১৫, উত্তরা, ঢাকা</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ===================================================================== */}
          {/* MODULE 3: e-PASSPORT INTERACTIVE CALCULATOR & FEE CHART (passport)    */}
          {/* ===================================================================== */}
          {(feeSubTab === "all" || feeSubTab === "passport") && (
            <div className="rounded-3xl border-2 border-emerald-200 dark:border-emerald-900/70 bg-white dark:bg-zinc-900 p-5 sm:p-7 shadow-sm space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-emerald-100 dark:border-zinc-800 pb-4">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 dark:bg-emerald-950 px-3 py-0.5 text-[11px] font-black text-emerald-800 dark:text-emerald-300">
                    <span>🛂 ইমিগ্রেশন ও পাসপোর্ট অধিদপ্তর (DIP) • ১৫% ভ্যাটসহ সরকারি ফি</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-white">
                    ই-পাসপোর্ট (e-Passport) ইন্টারেক্টিভ ফি ক্যালকুলেটর ও অফিশিয়াল চার্ট
                  </h3>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400">
                    ৪৮ বা ৬৪ পৃষ্ঠা এবং ৫ বা ১০ বছর মেয়াদের রেগুলার, এক্সপ্রেস ও সুপার এক্সপ্রেস ডেলিভারি ফি হিসাব করুন।
                  </p>
                </div>

                <a
                  href="https://www.epassport.gov.bd"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2.5 text-xs font-black shadow-xs transition-all self-start md:self-auto shrink-0"
                >
                  <span>ই-পাসপোর্ট পোর্টাল (epassport.gov.bd)</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              {/* Interactive e-Passport Fee Selector */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center rounded-2xl bg-emerald-50/50 dark:bg-zinc-800/50 border border-emerald-200/80 dark:border-zinc-700 p-4 sm:p-5">
                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div>
                    <label className="font-bold text-zinc-700 dark:text-zinc-300 block mb-1">পৃষ্ঠা সংখ্যা:</label>
                    <div className="grid grid-cols-2 gap-1.5">
                      {[48, 64].map((pg) => (
                        <button
                          key={pg}
                          type="button"
                          onClick={() => setCalcPassportPages(pg as 48 | 64)}
                          className={`py-2 rounded-xl font-black cursor-pointer border ${
                            calcPassportPages === pg
                              ? "bg-emerald-600 text-white border-emerald-600"
                              : "bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700"
                          }`}
                        >
                          {pg.toLocaleString("bn-BD")} পৃষ্ঠা
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="font-bold text-zinc-700 dark:text-zinc-300 block mb-1">পাসপোর্টের মেয়াদ:</label>
                    <div className="grid grid-cols-2 gap-1.5">
                      {[5, 10].map((yr) => (
                        <button
                          key={yr}
                          type="button"
                          onClick={() => setCalcPassportYears(yr as 5 | 10)}
                          className={`py-2 rounded-xl font-black cursor-pointer border ${
                            calcPassportYears === yr
                              ? "bg-emerald-600 text-white border-emerald-600"
                              : "bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700"
                          }`}
                        >
                          {yr.toLocaleString("bn-BD")} বছর
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="font-bold text-zinc-700 dark:text-zinc-300 block mb-1">ডেলিভারির ধরন:</label>
                    <select
                      value={calcPassportDelivery}
                      onChange={(e) => setCalcPassportDelivery(e.target.value as any)}
                      className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 p-2 font-bold text-zinc-900 dark:text-white"
                    >
                      <option value="regular">রেগুলার (১৫-২১ কর্মদিবস)</option>
                      <option value="express">এক্সপ্রেস জরুরি (৭-১০ কর্মদিবস)</option>
                      <option value="super">সুপার এক্সপ্রেস (২ কর্মদিবস)</option>
                    </select>
                  </div>
                </div>

                <div className="lg:col-span-5 rounded-2xl bg-emerald-600 text-white p-4 text-center shadow-md space-y-1">
                  <span className="text-[11px] font-bold text-emerald-100 block">
                    নির্ধারিত সরকারি ফি (১৫% ভ্যাটসহ ই-চালান / অনলাইন পেমেন্ট)
                  </span>
                  <p className="text-2xl sm:text-3xl font-black font-mono">
                    ৳{" "}
                    {(calcPassportDelivery === "regular"
                      ? matchedPassportPackage.regularFee
                      : calcPassportDelivery === "express"
                      ? matchedPassportPackage.expressFee
                      : matchedPassportPackage.superExpressFee
                    ).toLocaleString("bn-BD")}
                  </p>
                  <span className="text-[11px] text-emerald-100 block">
                    {calcPassportPages.toLocaleString("bn-BD")} পৃষ্ঠা • {calcPassportYears.toLocaleString("bn-BD")} বছর মেয়াদ •{" "}
                    {calcPassportDelivery === "regular"
                      ? matchedPassportPackage.regularDays
                      : calcPassportDelivery === "express"
                      ? matchedPassportPackage.expressDays
                      : matchedPassportPackage.superExpressDays}
                  </span>
                </div>
              </div>

              <div className="overflow-x-auto rounded-2xl border border-zinc-200 dark:border-zinc-800">
                <table className="w-full text-left text-xs">
                  <thead className="bg-zinc-50 dark:bg-zinc-800/60 border-b border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 font-black">
                    <tr>
                      <th className="py-3 px-4">পৃষ্ঠা ও মেয়াদ</th>
                      <th className="py-3 px-4">রেগুলার (১৫-২১ কর্মদিবস)</th>
                      <th className="py-3 px-4">এক্সপ্রেস জরুরি (৭-১০ দিন)</th>
                      <th className="py-3 px-4">সুপার এক্সপ্রেস (২ দিন)</th>
                      <th className="py-3 px-4">যাদের জন্য প্রযোজ্য</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                    {ePassportFeeList.map((pass, idx) => (
                      <tr key={idx} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/40">
                        <td className="py-3 px-4 font-black text-zinc-900 dark:text-white whitespace-nowrap">
                          {pass.pages.toLocaleString("bn-BD")} পৃষ্ঠা • {pass.validityYears.toLocaleString("bn-BD")} বছর মেয়াদ
                        </td>
                        <td className="py-3 px-4 font-mono font-black text-emerald-700 dark:text-emerald-400 text-sm">
                          ৳ {pass.regularFee.toLocaleString("bn-BD")}
                        </td>
                        <td className="py-3 px-4 font-mono font-black text-blue-700 dark:text-blue-400 text-sm">
                          ৳ {pass.expressFee.toLocaleString("bn-BD")}
                        </td>
                        <td className="py-3 px-4 font-mono font-black text-purple-700 dark:text-purple-400 text-sm">
                          ৳ {pass.superExpressFee.toLocaleString("bn-BD")}
                        </td>
                        <td className="py-3 px-4 text-zinc-500 text-[11px]">{pass.noteBn}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ===================================================================== */}
          {/* MODULE 4: SMART NID CORRECTION, RE-ISSUE & NEW VOTER (nid)            */}
          {/* ===================================================================== */}
          {(feeSubTab === "all" || feeSubTab === "nid") && (
            <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 sm:p-7 shadow-xs space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-100 dark:border-zinc-800 pb-4">
                <div>
                  <span className="text-[11px] font-black uppercase text-teal-700 dark:text-teal-300 bg-teal-100 dark:bg-teal-950 px-3 py-0.5 rounded-full">
                    🪪 বাংলাদেশ নির্বাচন কমিশন (EC) • জাতীয় পরিচয়পত্র অনুবিভাগ
                  </span>
                  <h3 className="text-lg sm:text-xl font-black text-zinc-900 dark:text-white mt-1">
                    জাতীয় পরিচয়পত্র (Smart NID) সংশোধন, নতুন নিবন্ধন ও রি-ইস্যু সরকারি ফি চার্ট
                  </h3>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href="https://services.nidw.gov.bd"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 text-xs font-black"
                  >
                    <span>NID পোর্টাল (services.nidw.gov.bd)</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href="tel:105"
                    className="inline-flex items-center gap-1 rounded-xl border border-teal-300 dark:border-teal-800 px-3 py-2 text-xs font-black text-teal-800 dark:text-teal-300"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>১০৫</span>
                  </a>
                </div>
              </div>

              <div className="overflow-x-auto rounded-2xl border border-zinc-200 dark:border-zinc-800">
                <table className="w-full text-left text-xs">
                  <thead className="bg-zinc-50 dark:bg-zinc-800/60 border-b border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 font-black">
                    <tr>
                      <th className="py-3 px-4">সেবার বিবরণ</th>
                      <th className="py-3 px-4">ধরন</th>
                      <th className="py-3 px-4 text-right">মোট ফি (১৫% ভ্যাটসহ)</th>
                      <th className="py-3 px-4">সেবা প্রাপ্তির সময়</th>
                      <th className="py-3 px-4">প্রয়োজনীয় দলিলাদি</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                    {nidServiceFeeList.map((nid, idx) => (
                      <tr key={idx} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/40">
                        <td className="py-3 px-4 font-black text-zinc-900 dark:text-white">{nid.serviceNameBn}</td>
                        <td className="py-3 px-4 font-bold text-zinc-500 whitespace-nowrap">{nid.type}</td>
                        <td className="py-3 px-4 font-mono font-black text-right text-emerald-700 dark:text-emerald-400 text-sm whitespace-nowrap">
                          {nid.totalFee === 0 ? "ফ্রি (৳০)" : `৳ ${nid.totalFee.toLocaleString("bn-BD")}`}
                        </td>
                        <td className="py-3 px-4 font-bold text-zinc-600 dark:text-zinc-300 whitespace-nowrap">
                          {nid.deliveryTimeBn}
                        </td>
                        <td className="py-3 px-4 text-zinc-500 text-[11px]">{nid.requiredDocsBn}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ===================================================================== */}
          {/* MODULE 5: LAND e-MUTATION, KHATIAN & LD TAX (land_mutation)           */}
          {/* ===================================================================== */}
          {(feeSubTab === "all" || feeSubTab === "land_mutation") && (
            <div className="rounded-3xl border-2 border-amber-200 dark:border-amber-900/60 bg-white dark:bg-zinc-900 p-5 sm:p-7 shadow-xs space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-amber-100 dark:border-zinc-800 pb-4">
                <div>
                  <span className="text-[11px] font-black uppercase text-amber-800 dark:text-amber-300 bg-amber-100 dark:bg-amber-950 px-3 py-0.5 rounded-full">
                    🏞️ ভূমি মন্ত্রণালয় • স্মার্ট ভূমি সেবা (land.gov.bd)
                  </span>
                  <h3 className="text-lg sm:text-xl font-black text-zinc-900 dark:text-white mt-1">
                    অনলাইন ই-নামজারি (৳১,১৭০ সরকারি ফি), খতিয়ান (পর্চা) ও ভূমি উন্নয়ন কর গাইড
                  </h3>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href="https://land.gov.bd"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 text-xs font-black"
                  >
                    <span>ভূমি সেবা পোর্টাল (land.gov.bd)</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href="tel:16122"
                    className="inline-flex items-center gap-1 rounded-xl border border-amber-300 dark:border-amber-800 px-3 py-2 text-xs font-black text-amber-800 dark:text-amber-300"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>১৬১২২</span>
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {LAND_MUTATION_FEES.map((lf) => (
                  <div
                    key={lf.id}
                    className="rounded-2xl border border-amber-200/80 dark:border-zinc-800 bg-amber-50/30 dark:bg-zinc-800/40 p-4 space-y-2.5 flex flex-col justify-between"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-black uppercase bg-amber-100 dark:bg-amber-950 text-amber-900 dark:text-amber-300 px-2.5 py-0.5 rounded-md">
                          {lf.timelineBn}
                        </span>
                        <span className="font-mono font-black text-base text-amber-700 dark:text-amber-400">
                          {lf.totalFeeTk > 0 ? `৳ ${lf.totalFeeTk.toLocaleString("bn-BD")}` : "অনলাইন দাখিলা"}
                        </span>
                      </div>
                      <h4 className="font-black text-sm text-zinc-900 dark:text-white">{lf.serviceNameBn}</h4>
                      <p className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                        ফি বিভাজন: {lf.feeBreakdownBn}
                      </p>
                      <p className="text-[11px] text-zinc-600 dark:text-zinc-400 leading-relaxed">
                        <strong>প্রয়োজনীয় নথিপত্র:</strong> {lf.requiredDocsBn}
                      </p>
                    </div>
                    <div className="pt-2 border-t border-amber-200/60 dark:border-zinc-700 flex items-center justify-between text-xs">
                      <Link
                        href="/gov-services?tab=smart_tools&tool=land"
                        className="font-bold text-amber-700 dark:text-amber-400 hover:underline"
                      >
                        📐 জমির মাপ ক্যালকুলেটর →
                      </Link>
                      <a
                        href={lf.portalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-black text-emerald-700 dark:text-emerald-400 hover:underline"
                      >
                        <span>সরাসরি আবেদন</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ===================================================================== */}
          {/* MODULE 6: BDRIS BIRTH & DEATH REGISTRATION (bdris)                    */}
          {/* ===================================================================== */}
          {(feeSubTab === "all" || feeSubTab === "bdris") && (
            <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 sm:p-7 shadow-xs space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-100 dark:border-zinc-800 pb-4">
                <div>
                  <span className="text-[11px] font-black uppercase text-cyan-700 dark:text-cyan-300 bg-cyan-100 dark:bg-cyan-950 px-3 py-0.5 rounded-full">
                    📜 রেজিস্ট্রার জেনারেলের কার্যালয় • জন্ম ও মৃত্যু নিবন্ধন (BDRIS)
                  </span>
                  <h3 className="text-lg sm:text-xl font-black text-zinc-900 dark:text-white mt-1">
                    ডিজিটাল জন্ম ও মৃত্যু নিবন্ধন ১৭ ডিজিট যাচাই, সংশোধন ও সরকারি ফি চার্ট
                  </h3>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href="https://everify.bdris.gov.bd"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white px-3.5 py-2 text-xs font-black"
                  >
                    <span>১৭ ডিজিট জন্ম সনদ যাচাই</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href="https://bdris.gov.bd"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-300 dark:border-cyan-800 px-3.5 py-2 text-xs font-black text-cyan-800 dark:text-cyan-300"
                  >
                    <span>আবেদন ও সংশোধন</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              <div className="overflow-x-auto rounded-2xl border border-zinc-200 dark:border-zinc-800">
                <table className="w-full text-left text-xs">
                  <thead className="bg-zinc-50 dark:bg-zinc-800/60 border-b border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 font-black">
                    <tr>
                      <th className="py-3 px-4">নিবন্ধন বা সংশোধনের ধরন</th>
                      <th className="py-3 px-4 text-right">দেশে সরকারি ফি</th>
                      <th className="py-3 px-4 text-right">বিদেশে দূতাবাস ফি</th>
                      <th className="py-3 px-4">সময়সীমা</th>
                      <th className="py-3 px-4">প্রয়োজনীয় কাগজপত্র</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                    {BDRIS_FEE_LIST.map((b) => (
                      <tr key={b.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/40">
                        <td className="py-3 px-4 font-black text-zinc-900 dark:text-white">{b.ageOrServiceBn}</td>
                        <td className="py-3 px-4 font-mono font-black text-right text-emerald-700 dark:text-emerald-400 whitespace-nowrap">
                          {b.bdFeeTk === 0 ? "ফ্রি (৳০)" : `৳ ${b.bdFeeTk.toLocaleString("bn-BD")}`}
                        </td>
                        <td className="py-3 px-4 font-mono font-bold text-right text-zinc-600 dark:text-zinc-300 whitespace-nowrap">
                          {b.embassyFeeUsd === 0 ? "ফ্রি ($0)" : `$${b.embassyFeeUsd}`}
                        </td>
                        <td className="py-3 px-4 font-bold text-zinc-600 dark:text-zinc-400 whitespace-nowrap">
                          {b.timelineBn}
                        </td>
                        <td className="py-3 px-4 text-zinc-500 text-[11px]">{b.requiredDocsBn}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ===================================================================== */}
          {/* MODULE 7: PUBLIC DEMANDED SERVICES (e-TIN, Trade Licence, Apostille)  */}
          {/* ===================================================================== */}
          {(feeSubTab === "all" || feeSubTab === "public_demanded") && (
            <div className="rounded-3xl border-2 border-purple-200 dark:border-purple-900/60 bg-white dark:bg-zinc-900 p-5 sm:p-7 shadow-xs space-y-5">
              <div className="border-b border-purple-100 dark:border-zinc-800 pb-4">
                <span className="text-[11px] font-black uppercase text-purple-800 dark:text-purple-300 bg-purple-100 dark:bg-purple-950 px-3 py-0.5 rounded-full">
                  💼 সর্বাধিক চাহিদাসম্পন্ন নাগরিক, ব্যবসা ও প্রবাসী সরকারি সেবা
                </span>
                <h3 className="text-lg sm:text-xl font-black text-zinc-900 dark:text-white mt-1">
                  ই-টিন ও জিরো রিটার্ন (PSR), ট্রেড লাইসেন্স, ওয়ারিশ সনদ, ই-অ্যাপোস্টিল ও বিএমইটি গাইড
                </h3>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                {PUBLIC_DEMANDED_GOVT_SERVICES.map((srv) => (
                  <div
                    key={srv.id}
                    className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/60 dark:bg-zinc-800/40 p-5 flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-black uppercase bg-purple-100 dark:bg-purple-950 text-purple-800 dark:text-purple-300 px-2.5 py-0.5 rounded-full">
                          {srv.categoryBn}
                        </span>
                        <span className="text-[10px] font-bold text-zinc-500">হটলাইন: {srv.helpline}</span>
                      </div>
                      <h4 className="font-black text-sm sm:text-base text-zinc-900 dark:text-white">
                        {srv.titleBn}
                      </h4>
                      <p className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
                        সরকারি ফি: {srv.govtFeeBn}
                      </p>
                      <ol className="space-y-1.5 list-decimal list-inside text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                        {srv.stepsBn.map((st, i) => (
                          <li key={i}>{st}</li>
                        ))}
                      </ol>
                    </div>

                    <div className="pt-3 border-t border-zinc-200 dark:border-zinc-700 space-y-2 text-xs">
                      <p className="text-[11px] text-zinc-500">
                        <strong>প্রয়োজনীয় কাগজ:</strong> {srv.requiredDocsBn.join(", ")}
                      </p>
                      <a
                        href={srv.portalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 w-full rounded-xl bg-purple-600 hover:bg-purple-700 text-white py-2 font-black transition-all"
                      >
                        <span>অফিশিয়াল পোর্টাল ({srv.portalName})</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ===================================================================== */}
          {/* MODULE 8: CONSUMER RIGHTS (25% REWARD) & FREE LEGAL AID (dncrp)       */}
          {/* ===================================================================== */}
          {(feeSubTab === "all" || feeSubTab === "dncrp") && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {/* DNCRP 25% Reward */}
              <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 shadow-xs space-y-4">
                <div>
                  <span className="text-xs font-black uppercase text-emerald-700 bg-emerald-100 dark:bg-emerald-950 px-2.5 py-0.5 rounded-full border border-emerald-300 dark:border-emerald-800">
                    ভোক্তা অধিকার সংরক্ষণ আইন ২০০৯ • হটলাইন ১৬১২১
                  </span>
                  <h4 className="font-black text-base text-zinc-900 dark:text-white mt-1.5">
                    ভোক্তা অধিকার সংরক্ষণ অধিদপ্তর (DNCRP) অভিযোগ ও জরিমানার ২৫% প্রাপ্তি
                  </h4>
                  <p className="text-xs text-zinc-600 dark:text-zinc-300 mt-1 leading-relaxed">
                    কোনো ব্যবসায়ী পণ্যের গায়ের অতিরিক্ত মূল্য নিলে, মেয়াদোত্তীর্ণ বা ভেজাল পণ্য দিলে অভিযোগ করুন—প্রমাণিত হলে জরিমানার ২৫% অভিযোগকারীকে সরাসরি প্রদান করা হয়।
                  </p>
                </div>

                {CITIZEN_RIGHTS_SERVICES.filter((c) => c.id === "dncrp").map((item) => (
                  <div
                    key={item.id}
                    className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 space-y-3 text-xs"
                  >
                    <h5 className="font-black text-zinc-900 dark:text-white">অভিযোগ করার প্রয়োজনীয় ধাপসমূহ:</h5>
                    <ol className="space-y-1.5 list-decimal list-inside text-zinc-700 dark:text-zinc-300 leading-relaxed">
                      {item.stepsBn.map((st, i) => (
                        <li key={i}>{st}</li>
                      ))}
                    </ol>
                    <div className="flex items-center justify-between pt-3 border-t border-zinc-200 dark:border-zinc-700">
                      <span>
                        জাতীয় হটলাইন: <strong>{item.helpline}</strong>
                      </span>
                      <a
                        href={item.officialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1"
                      >
                        <span>ডিএনসিআরপি পোর্টাল</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>

              {/* Legal Aid 16430 & ACC 106 */}
              <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 shadow-xs space-y-4">
                <div>
                  <span className="text-xs font-black uppercase text-blue-700 bg-blue-100 dark:bg-blue-950 px-2.5 py-0.5 rounded-full border border-blue-300 dark:border-blue-800">
                    আইন ও বিচার বিভাগ • টোল-ফ্রি হেল্পলাইন ১৬৪৩০ ও দুদক ১০৬
                  </span>
                  <h4 className="font-black text-base text-zinc-900 dark:text-white mt-1.5">
                    জাতীয় আইনগত সহায়তা সংস্থা (সরকারি খরচে বিনামূল্যে আইনজীবী ও মামলা পরিচালনা)
                  </h4>
                  <p className="text-xs text-zinc-600 dark:text-zinc-300 mt-1 leading-relaxed">
                    অসচ্ছল নাগরিক এবং নির্যাতিত নারী ও শিশুদের জন্য সরকারি খরচে আদালতে আইনজীবী নিয়োগ, পারিবারিক ও জমিজমা বিরোধ নিষ্পত্তির সম্পূর্ণ বিনামূল্যে সেবা।
                  </p>
                </div>

                <div className="space-y-3 text-xs bg-zinc-50 dark:bg-zinc-800/50 p-4 rounded-2xl border border-zinc-200 dark:border-zinc-700">
                  <ol className="space-y-1.5 list-decimal list-inside text-zinc-700 dark:text-zinc-300 leading-relaxed">
                    <li>
                      টোল-ফ্রি জাতীয় হেল্পলাইন <strong>১৬৪৩০</strong> এ কল করে প্রাথমিক আইনি পরামর্শ নিন।
                    </li>
                    <li>
                      প্রতিটি জেলা জজ আদালত ভবনে অবস্থিত <strong>&lsquo;জেলা লিগ্যাল এইড অফিসে&rsquo;</strong> NID সহ আবেদন করলে সরকারি খরচে উকিল নিয়োগ দেওয়া হয়।
                    </li>
                    <li>
                      যেকোনো সরকারি অফিসে ঘুষ দাবি বা দুর্নীতির শিকার হলে দুর্নীতি দমন কমিশনের (দুদক) টোল-ফ্রি হটলাইন <strong>১০৬</strong>-এ কল করুন।
                    </li>
                    <li>
                      নারী ও শিশু নির্যাতন প্রতিরোধে ২৪ ঘণ্টা সরকারি সহায়তা পেতে কল করুন <strong>১০৯</strong> নম্বরে।
                    </li>
                  </ol>
                  <div className="flex items-center justify-between pt-3 border-t border-zinc-200 dark:border-zinc-700">
                    <span>
                      টোল-ফ্রি হেল্পলাইন: <strong>১৬৪৩০ / ১০৬ / ১০৯</strong>
                    </span>
                    <a
                      href="https://legalaid.gov.bd"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
                    >
                      <span>লিগ্যাল এইড ওয়েবসাইট</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ===================================================================== */}
          {/* MODULE 9: PROBASHI KALYAN & BMET SMART CARD (bmet)                    */}
          {/* ===================================================================== */}
          {(feeSubTab === "all" || feeSubTab === "bmet" || activeTab === "bmet") && (
            <div className="rounded-3xl border-2 border-indigo-200 dark:border-indigo-900/60 bg-white dark:bg-zinc-900 p-5 sm:p-7 shadow-xs space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-indigo-100 dark:border-zinc-800 pb-4">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[11px] font-black uppercase text-indigo-800 dark:text-indigo-300 bg-indigo-100 dark:bg-indigo-950 px-3 py-0.5 rounded-full">
                      ✈️ প্রবাসী কল্যাণ ও বৈদেশিক কর্মসংস্থান হাব
                    </span>
                    <span className="text-[10px] font-black bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 px-2.5 py-0.5 rounded-full">
                      হটলাইন ১৬১৩৫ (প্রবাসী বাতায়ন)
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-black text-zinc-900 dark:text-white mt-1.5">
                    আমি প্রবাসী অ্যাপ, BMET স্মার্ট কার্ড, পিডিও (PDO) ট্রেনিং ও প্রবাসী সুরক্ষা বীমা গাইড
                  </h3>
                  <p className="text-xs text-zinc-500 mt-0.5">
                    জনশক্তি কর্মসংস্থান ও প্রশিক্ষণ ব্যুরো (BMET) এবং ওয়েজ আর্নার্স কল্যাণ বোর্ড (WEWB) অফিসিয়াল নির্দেশিকা
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href="https://amiprobashi.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white px-3.5 py-2 text-xs font-black shadow-xs transition-all"
                  >
                    <span>আমি প্রবাসী পোর্টাল</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href="https://bmet.gov.bd"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-200 px-3.5 py-2 text-xs font-black border border-zinc-200 dark:border-zinc-700 transition-all"
                  >
                    <span>BMET অফিসিয়াল</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              {/* 3 Step-by-Step Practical Guides */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* 1. Ami Probashi & BMET Registration */}
                <div className="p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-700/80 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="h-8 w-8 rounded-xl bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 font-black text-sm flex items-center justify-center">
                        ১
                      </span>
                      <span className="text-[10px] font-black text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800">
                        ফি: ৳৩০০ (রেজিস্ট্রেশন)
                      </span>
                    </div>
                    <div>
                      <h4 className="font-black text-sm text-zinc-900 dark:text-white">
                        &lsquo;আমি প্রবাসী&rsquo; ডাটাবেজ রেজিস্ট্রেশন
                      </h4>
                      <p className="text-[11px] text-zinc-500 mt-0.5">
                        পাসপোর্ট ও NID দিয়ে অনলাইন ডাটা এন্ট্রি
                      </p>
                    </div>
                    <ul className="space-y-1.5 text-xs text-zinc-600 dark:text-zinc-300 list-disc list-inside leading-relaxed">
                      <li>গুগল প্লে স্টোর থেকে &lsquo;Ami Probashi&rsquo; অ্যাপ ডাউনলোড করুন।</li>
                      <li>মোবাইল নম্বর ও বৈধ পাসপোর্টের তথ্য স্ক্যান করে ৫ মিনিটে ভেরিফিকেশন সম্পন্ন করুন।</li>
                      <li>বিকাশ/নগদ-এ সরকারি ফি ৩শ টাকা পরিশোধ করে BMET রেজিস্ট্রেশন নম্বর সংগ্রহ করুন।</li>
                      <li>নিকটস্থ জেলা কর্মসংস্থান অফিসে ফিঙ্গারপ্রিন্ট বা বায়োমেট্রিক প্রদান করুন।</li>
                    </ul>
                  </div>
                  <div className="pt-3 border-t border-zinc-200 dark:border-zinc-700 text-[11px] text-zinc-500 font-medium">
                    প্রয়োজন: মূল পাসপোর্ট (ন্যূনতম ৬ মাস মেয়াদ) ও NID
                  </div>
                </div>

                {/* 2. PDO Training & Clearance Card */}
                <div className="p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-700/80 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="h-8 w-8 rounded-xl bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 font-black text-sm flex items-center justify-center">
                        ২
                      </span>
                      <span className="text-[10px] font-black text-blue-700 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 px-2.5 py-0.5 rounded-full border border-blue-200 dark:border-blue-800">
                        ৩ দিনের বাধ্যতামূলক কোর্স
                      </span>
                    </div>
                    <div>
                      <h4 className="font-black text-sm text-zinc-900 dark:text-white">
                        PDO ওরিয়েন্টেশন ও স্মার্ট কার্ড
                      </h4>
                      <p className="text-[11px] text-zinc-500 mt-0.5">
                        প্রাক-বহির্গমন ব্রিফিং ও ইমিগ্রেশন ক্লিয়ারেন্স
                      </p>
                    </div>
                    <ul className="space-y-1.5 text-xs text-zinc-600 dark:text-zinc-300 list-disc list-inside leading-relaxed">
                      <li>টিটিসি (TTC) সেন্টারে ৩ দিনের পিডিও (PDO) ট্রেনিংয়ের জন্য অনলাইন স্লট বুক করুন।</li>
                      <li>গন্তব্য দেশের আইনকানুন, কর্মপরিবেশ ও প্রাথমিক ভাষা শিক্ষা সম্পন্ন করে সনদ নিন।</li>
                      <li>ভিসা পাওয়ার পর BMET ইমিগ্রেশন ক্লিয়ারেন্স ও স্মার্ট কার্ড আবেদন করুন।</li>
                      <li>বিমানবন্দরে বহির্গমনের সময় ডিজিটাল কিউআর কোডযুক্ত স্মার্ট কার্ড স্ক্যান বাধ্যতামূলক।</li>
                    </ul>
                  </div>
                  <div className="pt-3 border-t border-zinc-200 dark:border-zinc-700 text-[11px] text-zinc-500 font-medium">
                    প্রয়োজন: ভিসা কপি, মেডিকেল ফিটনেস ও টিটিসি সনদ
                  </div>
                </div>

                {/* 3. WEWB Financial Assistance & Welfare */}
                <div className="p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-700/80 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="h-8 w-8 rounded-xl bg-purple-100 dark:bg-purple-950 text-purple-600 dark:text-purple-400 font-black text-sm flex items-center justify-center">
                        ৩
                      </span>
                      <span className="text-[10px] font-black text-purple-700 dark:text-purple-400 bg-purple-50 dark:bg-purple-950/60 px-2.5 py-0.5 rounded-full border border-purple-200 dark:border-purple-800">
                        ৳৪ লাখ পর্যন্ত আর্থিক সুরক্ষা
                      </span>
                    </div>
                    <div>
                      <h4 className="font-black text-sm text-zinc-900 dark:text-white">
                        ওয়েজ আর্নার্স কল্যাণ তহবিল সুবিধা
                      </h4>
                      <p className="text-[11px] text-zinc-500 mt-0.5">
                        প্রবাসী কর্মী ও পরিবারের সরকারি সহায়তা
                      </p>
                    </div>
                    <ul className="space-y-1.5 text-xs text-zinc-600 dark:text-zinc-300 list-disc list-inside leading-relaxed">
                      <li>বিদেশে কর্মরত অবস্থায় মৃত্যু হলে পরিবারকে ৪ লাখ টাকা পর্যন্ত আর্থিক অনুদান ও বীমা প্রদান।</li>
                      <li>বিমানবন্দর থেকে মরদেহ পরিবহন ও তাৎক্ষণিক দাফন খরচ বাবদ ৩৫,০০০ টাকার চেক প্রদান।</li>
                      <li>অসুস্থ ও প্রত্যাগত প্রবাসীদের জন্য প্রবাসী কল্যাণ ব্যাংক থেকে সহজ শর্তে পুনর্বাসন ঋণ।</li>
                      <li>প্রবাসীদের মেধাবী সন্তানদের জন্য এসএসসি/এইচএসসি স্তরে বাৎসরিক বিশেষ শিক্ষাবৃত্তি।</li>
                    </ul>
                  </div>
                  <div className="pt-3 border-t border-zinc-200 dark:border-zinc-700 text-[11px] text-zinc-500 font-medium">
                    প্রবাসী বাতায়ন হেল্পলাইন: ১৬১৩৫ (টোল ফ্রি) / +৮৮০ ৯৬১০১০২০৩০
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
      </div>
    </div>
  );
}

export default function GovServicesPage() {
  return (
    <Suspense fallback={<div className="min-h-screen p-8 text-center text-xs text-zinc-500">লোড হচ্ছে...</div>}>
      <GovServicesContent />
    </Suspense>
  );
}
