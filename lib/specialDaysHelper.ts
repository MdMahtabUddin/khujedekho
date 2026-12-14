// lib/specialDaysHelper.ts - Bangladesh National, Memorial, Cultural & Religious Special Days Engine (Light + Dark Adaptive)
import {
  BANGLADESH_GOVT_HOLIDAYS,
  BANGLA_DAYS,
  BANGLA_MONTHS,
  getDhakaNow,
  toBnDigit,
} from "@/lib/bangladeshDateHelper";

export type SpecialDayMood = "memorial" | "patriotic" | "festive" | "civic";
export type SpecialDayArtworkId =
  | "intellectuals"
  | "victory"
  | "shaheed-minar"
  | "independence"
  | "boishakh"
  | "crescent"
  | "festive"
  | "civic";

export interface SpecialDayTheme {
  id: string;
  mmdd: string; // "12-14", "12-16", etc.
  mood: SpecialDayMood;
  artwork: SpecialDayArtworkId;
  dateLabelBn: string;
  dateLabelEn: string;
  nameBn: string;
  nameEn: string;
  eyebrowBn: string;
  eyebrowEn: string;
  headlineTopBn: string;
  headlineAccentBn: string;
  headlineTopEn: string;
  headlineAccentEn: string;
  tributeBn: string;
  tributeEn: string;
  civicStatusBn: string;
  civicStatusEn: string;
  isPublicHoliday: boolean;
  // Light + Dark adaptive theme classes
  heroSectionClass: string;
  washTopRightClass: string;
  washBottomLeftClass: string;
  eyebrowClass: string;
  eyebrowDotClass: string;
  headlineAccentClass: string;
  modeActiveClass: string;
  searchRingFocusClass: string;
  searchSubmitClass: string;
  bentoBannerClass: string;
  bentoBadgeClass: string;
}

const FIXED_SPECIAL_DAYS: Record<string, SpecialDayTheme> = {
  "12-14": {
    id: "martyred-intellectuals-day",
    mmdd: "12-14",
    mood: "memorial",
    artwork: "intellectuals",
    dateLabelBn: "১৪ ডিসেম্বর",
    dateLabelEn: "14 December",
    nameBn: "শহীদ বুদ্ধিজীবী দিবস",
    nameEn: "Martyred Intellectuals Day",
    eyebrowBn: "১৪ ডিসেম্বর • শহীদ বুদ্ধিজীবী দিবস",
    eyebrowEn: "14 December • Martyred Intellectuals Day",
    headlineTopBn: "শহীদ বুদ্ধিজীবীদের প্রতি",
    headlineAccentBn: "বিনম্র শ্রদ্ধা ও স্মরণ",
    headlineTopEn: "Honoring Our Martyred",
    headlineAccentEn: "Intellectuals of 1971",
    tributeBn:
      "১৪ ডিসেম্বর ১৯৭১-এ জাতির শ্রেষ্ঠ সন্তান শহীদ বুদ্ধিজীবীদের আত্মত্যাগের প্রতি গভীর শ্রদ্ধাঞ্জলি। রায়েরবাজার ও মিরপুর বধ্যভূমি স্মৃতিসৌধসহ সারাদেশে শ্রদ্ধা নিবেদন চলছে।",
    tributeEn:
      "Remembering the supreme sacrifice of Bangladesh's martyred intellectuals on 14 December 1971 with deep solemnity and respect.",
    civicStatusBn: "অফিস, ব্যাংক ও ২৪/৭ জরুরি নাগরিক সেবা সাধারণ নিয়মে খোলা",
    civicStatusEn: "Offices, banks & 24/7 civic services remain open normally",
    isPublicHoliday: false,
    heroSectionClass:
      "bg-[#faf6f7] dark:bg-[#130b0e] border-b border-rose-200/70 dark:border-rose-900/50",
    washTopRightClass: "bg-rose-200/50 dark:bg-rose-600/15",
    washBottomLeftClass: "bg-amber-100/50 dark:bg-amber-500/10",
    eyebrowClass:
      "bg-white dark:bg-zinc-900 border-rose-200 dark:border-rose-500/35 text-rose-700 dark:text-rose-200",
    eyebrowDotClass: "bg-rose-600 dark:bg-rose-400",
    headlineAccentClass: "text-rose-700 dark:text-rose-400",
    modeActiveClass: "bg-rose-700 text-white shadow-sm",
    searchRingFocusClass: "border-rose-500 ring-4 ring-rose-500/15",
    searchSubmitClass: "bg-rose-700 hover:bg-rose-800 text-white",
    bentoBannerClass:
      "bg-rose-50/90 dark:bg-rose-950/35 border-rose-200/80 dark:border-rose-900/60",
    bentoBadgeClass:
      "bg-rose-100 dark:bg-rose-500/20 text-rose-800 dark:text-rose-200 border-rose-200 dark:border-rose-400/30",
  },
  "12-16": {
    id: "victory-day",
    mmdd: "12-16",
    mood: "patriotic",
    artwork: "victory",
    dateLabelBn: "১৬ ডিসেম্বর",
    dateLabelEn: "16 December",
    nameBn: "মহান বিজয় দিবস",
    nameEn: "Victory Day of Bangladesh",
    eyebrowBn: "১৬ ডিসেম্বর • মহান বিজয় দিবস",
    eyebrowEn: "16 December • Victory Day",
    headlineTopBn: "মহান বিজয় দিবসের",
    headlineAccentBn: "রক্তিম শুভেচ্ছা ও গৌরব",
    headlineTopEn: "Happy Victory Day",
    headlineAccentEn: "Pride of Bangladesh",
    tributeBn:
      "ত্রিশ লক্ষ শহীদের রক্তে অর্জিত স্বাধীনতার গৌরবময় ৫৫তম বিজয় দিবস। সাভার জাতীয় স্মৃতিসৌধ থেকে সারাদেশে শ্রদ্ধা ও বিজয়ের আনন্দ—লাল-সবুজে বাংলাদেশ।",
    tributeEn:
      "Celebrating Bangladesh's Victory Day in red and green—honoring the brave heroes of 1971 across the nation.",
    civicStatusBn: "আজ জাতীয় সরকারি ছুটি • অফিস ও ব্যাংক বন্ধ • হাসপাতাল, মেট্রো ও জরুরি সেবা সচল",
    civicStatusEn: "Public Holiday • Banks & offices closed • Hospitals, Metro & 999 active 24/7",
    isPublicHoliday: true,
    heroSectionClass:
      "bg-[#f3fbf6] dark:bg-[#021d14] border-b border-emerald-200/80 dark:border-emerald-800/60",
    washTopRightClass: "bg-rose-200/45 dark:bg-rose-500/15",
    washBottomLeftClass: "bg-emerald-200/50 dark:bg-emerald-500/15",
    eyebrowClass:
      "bg-white dark:bg-zinc-900 border-emerald-200 dark:border-emerald-500/35 text-emerald-800 dark:text-emerald-200",
    eyebrowDotClass: "bg-rose-600 dark:bg-rose-500",
    headlineAccentClass:
      "bg-gradient-to-r from-emerald-700 via-teal-600 to-rose-600 dark:from-emerald-300 dark:via-teal-200 dark:to-rose-400 bg-clip-text text-transparent",
    modeActiveClass: "bg-emerald-700 text-white shadow-sm",
    searchRingFocusClass: "border-emerald-500 ring-4 ring-emerald-500/15",
    searchSubmitClass: "bg-emerald-700 hover:bg-emerald-800 text-white",
    bentoBannerClass:
      "bg-gradient-to-r from-emerald-50 to-rose-50/70 dark:from-emerald-950/50 dark:to-rose-950/30 border-emerald-200 dark:border-emerald-800/60",
    bentoBadgeClass:
      "bg-rose-100 dark:bg-rose-500/20 text-rose-800 dark:text-rose-200 border-rose-200 dark:border-rose-400/30",
  },
  "02-21": {
    id: "shaheed-day",
    mmdd: "02-21",
    mood: "memorial",
    artwork: "shaheed-minar",
    dateLabelBn: "২১ ফেব্রুয়ারি",
    dateLabelEn: "21 February",
    nameBn: "শহীদ দিবস ও আন্তর্জাতিক মাতৃভাষা দিবস",
    nameEn: "Shaheed Day & International Mother Language Day",
    eyebrowBn: "২১ ফেব্রুয়ারি • অমর একুশে ও মাতৃভাষা দিবস",
    eyebrowEn: "21 February • International Mother Language Day",
    headlineTopBn: "আমার ভাইয়ের রক্তে রাঙানো",
    headlineAccentBn: "একুশে ফেব্রুয়ারি — বিনম্র শ্রদ্ধা",
    headlineTopEn: "Honoring Ekushey February",
    headlineAccentEn: "Mother Language Martyrs",
    tributeBn:
      "১৯৫২ সালের ভাষা আন্দোলনের অমর শহীদ সালাম, রফিক, জব্বার, বরকত ও শফিউরের প্রতি বিনম্র শ্রদ্ধাঞ্জলি। বাংলা ভাষা আমাদের অহংকার।",
    tributeEn:
      "Paying solemn tribute to the 1952 Language Movement martyrs on International Mother Language Day.",
    civicStatusBn: "আজ সরকারি সাধারণ ছুটি • অফিস ও ব্যাংক বন্ধ • জরুরি স্বাস্থ্য ও ট্রানজিট সেবা চালু",
    civicStatusEn: "Public Holiday • Banks & offices closed • Emergency & transit services active",
    isPublicHoliday: true,
    heroSectionClass:
      "bg-[#f6f6f8] dark:bg-[#0d0f15] border-b border-zinc-200 dark:border-zinc-800",
    washTopRightClass: "bg-rose-200/45 dark:bg-rose-600/15",
    washBottomLeftClass: "bg-zinc-200/60 dark:bg-zinc-700/15",
    eyebrowClass:
      "bg-white dark:bg-zinc-900 border-zinc-300 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200",
    eyebrowDotClass: "bg-rose-600",
    headlineAccentClass: "text-rose-700 dark:text-rose-400",
    modeActiveClass: "bg-zinc-900 dark:bg-rose-600 text-white shadow-sm",
    searchRingFocusClass: "border-rose-500 ring-4 ring-rose-500/15",
    searchSubmitClass: "bg-zinc-900 hover:bg-rose-700 dark:bg-rose-700 dark:hover:bg-rose-600 text-white",
    bentoBannerClass:
      "bg-zinc-100/90 dark:bg-zinc-800/70 border-zinc-200 dark:border-zinc-700",
    bentoBadgeClass:
      "bg-rose-100 dark:bg-rose-500/20 text-rose-800 dark:text-rose-200 border-rose-200 dark:border-rose-400/30",
  },
  "03-26": {
    id: "independence-day",
    mmdd: "03-26",
    mood: "patriotic",
    artwork: "independence",
    dateLabelBn: "২৬ মার্চ",
    dateLabelEn: "26 March",
    nameBn: "মহান স্বাধীনতা ও জাতীয় দিবস",
    nameEn: "Independence & National Day",
    eyebrowBn: "২৬ মার্চ • মহান স্বাধীনতা ও জাতীয় দিবস",
    eyebrowEn: "26 March • Independence Day",
    headlineTopBn: "মহান স্বাধীনতা ও জাতীয় দিবসের",
    headlineAccentBn: "আন্তরিক শুভেচ্ছা",
    headlineTopEn: "Independence Day",
    headlineAccentEn: "Spirit of 26 March",
    tributeBn:
      "২৬ মার্চ — বাংলাদেশের স্বাধীনতা ও সার্বভৌমত্বের গৌরবোজ্জ্বল দিন। সকল বীর মুক্তিযোদ্ধা ও শহীদদের প্রতি গভীর শ্রদ্ধা।",
    tributeEn:
      "Celebrating Bangladesh's Independence and National Day with pride and gratitude for our freedom fighters.",
    civicStatusBn: "আজ জাতীয় সরকারি ছুটি • অফিস ও ব্যাংক বন্ধ • হাসপাতাল ও জরুরি হেল্পলাইন সচল",
    civicStatusEn: "National Public Holiday • Banks closed • 24/7 emergency & transit active",
    isPublicHoliday: true,
    heroSectionClass:
      "bg-[#f3fbf6] dark:bg-[#021d14] border-b border-emerald-200/80 dark:border-emerald-800/60",
    washTopRightClass: "bg-rose-200/45 dark:bg-rose-500/15",
    washBottomLeftClass: "bg-emerald-200/50 dark:bg-emerald-500/15",
    eyebrowClass:
      "bg-white dark:bg-zinc-900 border-emerald-200 dark:border-emerald-500/35 text-emerald-800 dark:text-emerald-200",
    eyebrowDotClass: "bg-rose-600",
    headlineAccentClass:
      "bg-gradient-to-r from-emerald-700 via-teal-600 to-rose-600 dark:from-emerald-300 dark:via-teal-200 dark:to-rose-400 bg-clip-text text-transparent",
    modeActiveClass: "bg-emerald-700 text-white shadow-sm",
    searchRingFocusClass: "border-emerald-500 ring-4 ring-emerald-500/15",
    searchSubmitClass: "bg-emerald-700 hover:bg-emerald-800 text-white",
    bentoBannerClass:
      "bg-gradient-to-r from-emerald-50 to-rose-50/70 dark:from-emerald-950/50 dark:to-rose-950/30 border-emerald-200 dark:border-emerald-800/60",
    bentoBadgeClass:
      "bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-200 border-emerald-200 dark:border-emerald-400/30",
  },
  "04-14": {
    id: "pohela-boishakh",
    mmdd: "04-14",
    mood: "festive",
    artwork: "boishakh",
    dateLabelBn: "১৪ এপ্রিল",
    dateLabelEn: "14 April",
    nameBn: "পহেলা বৈশাখ (বাংলা নববর্ষ)",
    nameEn: "Pohela Boishakh (Bengali New Year)",
    eyebrowBn: "১৪ এপ্রিল • পহেলা বৈশাখ (বাংলা নববর্ষ)",
    eyebrowEn: "14 April • Pohela Boishakh",
    headlineTopBn: "এসো হে বৈশাখ —",
    headlineAccentBn: "শুভ বাংলা নববর্ষ",
    headlineTopEn: "Shubho Noboborsho",
    headlineAccentEn: "Happy Pohela Boishakh",
    tributeBn:
      "বাংলা নববর্ষের আনন্দ ও ঐতিহ্যে ভরে উঠুক সবার জীবন। পহেলা বৈশাখের সার্বজনীন উৎসব ও সরকারি ছুটি।",
    tributeEn:
      "Wishing peace, joy, and prosperity to everyone on Pohela Boishakh, the Bengali New Year.",
    civicStatusBn: "আজ সরকারি সাধারণ ছুটি • অফিস ও ব্যাংক বন্ধ • উৎসব ও জরুরি সেবা সচল",
    civicStatusEn: "Public Holiday • Banks & offices closed • Festival & emergency services live",
    isPublicHoliday: true,
    heroSectionClass:
      "bg-[#fdf8f3] dark:bg-[#1c100a] border-b border-amber-200/80 dark:border-amber-900/50",
    washTopRightClass: "bg-orange-200/50 dark:bg-orange-500/15",
    washBottomLeftClass: "bg-rose-200/40 dark:bg-rose-500/10",
    eyebrowClass:
      "bg-white dark:bg-zinc-900 border-amber-200 dark:border-amber-500/35 text-amber-800 dark:text-amber-200",
    eyebrowDotClass: "bg-orange-500",
    headlineAccentClass:
      "bg-gradient-to-r from-orange-600 via-amber-600 to-rose-600 dark:from-amber-300 dark:via-orange-300 dark:to-rose-300 bg-clip-text text-transparent",
    modeActiveClass: "bg-orange-600 text-white shadow-sm",
    searchRingFocusClass: "border-orange-500 ring-4 ring-orange-500/15",
    searchSubmitClass: "bg-orange-600 hover:bg-orange-700 text-white",
    bentoBannerClass:
      "bg-amber-50/90 dark:bg-amber-950/35 border-amber-200/80 dark:border-amber-800/60",
    bentoBadgeClass:
      "bg-amber-100 dark:bg-amber-500/20 text-amber-900 dark:text-amber-200 border-amber-200 dark:border-amber-400/30",
  },
  "05-01": {
    id: "may-day",
    mmdd: "05-01",
    mood: "civic",
    artwork: "civic",
    dateLabelBn: "১ মে",
    dateLabelEn: "1 May",
    nameBn: "মহান মে দিবস",
    nameEn: "International Workers' Day",
    eyebrowBn: "১ মে • মহান মে দিবস (আন্তর্জাতিক শ্রমিক দিবস)",
    eyebrowEn: "1 May • International Workers' Day",
    headlineTopBn: "মহান মে দিবসে",
    headlineAccentBn: "শ্রমজীবী মানুষের প্রতি সম্মান",
    headlineTopEn: "International Workers' Day",
    headlineAccentEn: "Salute to Every Worker",
    tributeBn:
      "দেশের অর্থনীতি ও উন্নয়নের কারিগর সকল শ্রমজীবী মানুষের অধিকার, নিরাপত্তা ও মর্যাদার প্রতি শ্রদ্ধাঞ্জলি।",
    tributeEn:
      "Honoring the dedication and rights of working people across Bangladesh and around the world.",
    civicStatusBn: "আজ সরকারি ছুটি • কলকারখানা ও ব্যাংক ছুটি • জরুরি সেবা ও ট্রানজিট সচল",
    civicStatusEn: "Public Holiday • Banks & industries closed • Emergency services active",
    isPublicHoliday: true,
    heroSectionClass:
      "bg-[#faf8f4] dark:bg-[#15120c] border-b border-amber-200/70 dark:border-amber-900/40",
    washTopRightClass: "bg-amber-200/45 dark:bg-amber-500/15",
    washBottomLeftClass: "bg-emerald-100/50 dark:bg-emerald-500/10",
    eyebrowClass:
      "bg-white dark:bg-zinc-900 border-amber-200 dark:border-amber-500/30 text-amber-800 dark:text-amber-200",
    eyebrowDotClass: "bg-amber-500",
    headlineAccentClass: "text-amber-700 dark:text-amber-300",
    modeActiveClass: "bg-amber-600 text-white shadow-sm",
    searchRingFocusClass: "border-amber-500 ring-4 ring-amber-500/15",
    searchSubmitClass: "bg-amber-600 hover:bg-amber-700 text-white",
    bentoBannerClass:
      "bg-amber-50/80 dark:bg-amber-950/30 border-amber-200/80 dark:border-amber-800/50",
    bentoBadgeClass:
      "bg-amber-100 dark:bg-amber-500/20 text-amber-900 dark:text-amber-200 border-amber-200 dark:border-amber-400/30",
  },
  "12-25": {
    id: "christmas-day",
    mmdd: "12-25",
    mood: "festive",
    artwork: "festive",
    dateLabelBn: "২৫ ডিসেম্বর",
    dateLabelEn: "25 December",
    nameBn: "শুভ বড়দিন (ক্রিসমাস ডে)",
    nameEn: "Christmas Day",
    eyebrowBn: "২৫ ডিসেম্বর • শুভ বড়দিন",
    eyebrowEn: "25 December • Merry Christmas",
    headlineTopBn: "শুভ বড়দিনের",
    headlineAccentBn: "শান্তি ও সম্প্রীতির শুভেচ্ছা",
    headlineTopEn: "Season's Greetings",
    headlineAccentEn: "Happy Christmas Day",
    tributeBn:
      "খ্রিস্টান ধর্মাবলম্বীসহ সকলের জন্য ভালোবাসা, শান্তি ও সৌহার্দ্যের বড়দিনের আন্তরিক শুভেচ্ছা।",
    tributeEn:
      "Wishing peace, warmth, and joy to everyone celebrating Christmas across Bangladesh.",
    civicStatusBn: "আজ সরকারি সাধারণ ছুটি • ব্যাংক ও অফিস বন্ধ • জরুরি সেবা ও ট্রানজিট চালু",
    civicStatusEn: "Public Holiday • Banks & offices closed • Emergency & transit open",
    isPublicHoliday: true,
    heroSectionClass:
      "bg-[#f5faf7] dark:bg-[#051b13] border-b border-emerald-200/80 dark:border-emerald-900/50",
    washTopRightClass: "bg-amber-200/45 dark:bg-amber-500/15",
    washBottomLeftClass: "bg-emerald-200/45 dark:bg-emerald-500/15",
    eyebrowClass:
      "bg-white dark:bg-zinc-900 border-emerald-200 dark:border-emerald-500/30 text-emerald-800 dark:text-emerald-200",
    eyebrowDotClass: "bg-amber-500",
    headlineAccentClass: "text-emerald-700 dark:text-emerald-300",
    modeActiveClass: "bg-emerald-600 text-white shadow-sm",
    searchRingFocusClass: "border-emerald-500 ring-4 ring-emerald-500/15",
    searchSubmitClass: "bg-emerald-600 hover:bg-emerald-700 text-white",
    bentoBannerClass:
      "bg-emerald-50/80 dark:bg-emerald-950/35 border-emerald-200 dark:border-emerald-800/60",
    bentoBadgeClass:
      "bg-amber-100 dark:bg-amber-500/20 text-amber-900 dark:text-amber-200 border-amber-200 dark:border-amber-400/30",
  },
};

function buildHolidaySpecialDay(
  h: (typeof BANGLADESH_GOVT_HOLIDAYS)[number],
  mmdd: string,
  dateLabelBn: string,
  dateLabelEn: string
): SpecialDayTheme {
  const isIslamic =
    h.nameBn.includes("ঈদ") ||
    h.nameBn.includes("শবে") ||
    h.nameBn.includes("আশুরা");

  if (h.nameBn.includes("ঈদুল ফিতর") || h.nameBn.includes("ঈদুল আজহা")) {
    return {
      id: `holiday-${h.date}`,
      mmdd,
      mood: "festive",
      artwork: "crescent",
      dateLabelBn,
      dateLabelEn,
      nameBn: h.nameBn,
      nameEn: h.nameEn,
      eyebrowBn: `${dateLabelBn} • ${h.nameBn}`,
      eyebrowEn: `${dateLabelEn} • ${h.nameEn}`,
      headlineTopBn: "ঈদ মোবারক —",
      headlineAccentBn: `${h.nameBn.replace(/\s*\(.*?\)/, "")} শুভেচ্ছা`,
      headlineTopEn: "Eid Mubarak",
      headlineAccentEn: h.nameEn,
      tributeBn: `${h.nameBn} উপলক্ষে দেশের সকল নাগরিক ও প্রবাসীদের জানাই পবিত্র ঈদের আনন্দময় শুভেচ্ছা।`,
      tributeEn: `Wishing everyone joy, peace, and blessings on ${h.nameEn}.`,
      civicStatusBn: h.affectedServices,
      civicStatusEn: "Public Holiday • Banks & offices closed • Hospitals, trains & emergency active",
      isPublicHoliday: true,
      heroSectionClass:
        "bg-[#f3faf9] dark:bg-[#03191d] border-b border-teal-200/80 dark:border-teal-900/50",
      washTopRightClass: "bg-amber-200/45 dark:bg-amber-500/15",
      washBottomLeftClass: "bg-teal-200/45 dark:bg-teal-500/15",
      eyebrowClass:
        "bg-white dark:bg-zinc-900 border-teal-200 dark:border-teal-500/30 text-teal-800 dark:text-teal-200",
      eyebrowDotClass: "bg-amber-500",
      headlineAccentClass:
        "bg-gradient-to-r from-teal-700 to-amber-600 dark:from-teal-300 dark:to-amber-300 bg-clip-text text-transparent",
      modeActiveClass: "bg-teal-600 text-white shadow-sm",
      searchRingFocusClass: "border-teal-500 ring-4 ring-teal-500/15",
      searchSubmitClass: "bg-teal-600 hover:bg-teal-700 text-white",
      bentoBannerClass:
        "bg-teal-50/90 dark:bg-teal-950/35 border-teal-200 dark:border-teal-800/60",
      bentoBadgeClass:
        "bg-amber-100 dark:bg-amber-500/20 text-amber-900 dark:text-amber-200 border-amber-200 dark:border-amber-400/30",
    };
  }

  return {
    id: `holiday-${h.date}`,
    mmdd,
    mood: h.nameBn.includes("আশুরা") || h.nameBn.includes("শহীদ") ? "memorial" : "festive",
    artwork: isIslamic ? "crescent" : "festive",
    dateLabelBn,
    dateLabelEn,
    nameBn: h.nameBn,
    nameEn: h.nameEn,
    eyebrowBn: `${dateLabelBn} • ${h.nameBn}`,
    eyebrowEn: `${dateLabelEn} • ${h.nameEn}`,
    headlineTopBn: `${h.nameBn}`,
    headlineAccentBn: "শুভেচ্ছা ও সরকারি ছুটি",
    headlineTopEn: h.nameEn,
    headlineAccentEn: "Public Holiday in Bangladesh",
    tributeBn: `${h.nameBn} — ${h.affectedServices}।`,
    tributeEn: `Observing ${h.nameEn} across Bangladesh.`,
    civicStatusBn: h.affectedServices,
    civicStatusEn: "Public Holiday • Emergency & transit services remain active",
    isPublicHoliday: true,
    heroSectionClass:
      "bg-[#f5faf7] dark:bg-[#041a15] border-b border-emerald-200/80 dark:border-emerald-900/50",
    washTopRightClass: "bg-emerald-200/50 dark:bg-emerald-500/15",
    washBottomLeftClass: "bg-amber-100/50 dark:bg-amber-500/10",
    eyebrowClass:
      "bg-white dark:bg-zinc-900 border-emerald-200 dark:border-emerald-500/30 text-emerald-800 dark:text-emerald-200",
    eyebrowDotClass: "bg-emerald-500",
    headlineAccentClass: "text-emerald-700 dark:text-emerald-300",
    modeActiveClass: "bg-emerald-600 text-white shadow-sm",
    searchRingFocusClass: "border-emerald-500 ring-4 ring-emerald-500/15",
    searchSubmitClass: "bg-emerald-600 hover:bg-emerald-700 text-white",
    bentoBannerClass:
      "bg-emerald-50/85 dark:bg-emerald-950/35 border-emerald-200 dark:border-emerald-800/60",
    bentoBadgeClass:
      "bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-200 border-emerald-200 dark:border-emerald-400/30",
  };
}

/**
 * Resolves today's special day theme in Asia/Dhaka time (or an explicit MM-DD / YYYY-MM-DD preview key).
 */
export function getSpecialDayForDate(overrideKey?: string | null): SpecialDayTheme | null {
  const dhakaNow = getDhakaNow();
  const y = dhakaNow.getFullYear();
  const m = String(dhakaNow.getMonth() + 1).padStart(2, "0");
  const d = String(dhakaNow.getDate()).padStart(2, "0");

  let targetYmd = `${y}-${m}-${d}`;
  let targetMmdd = `${m}-${d}`;

  if (overrideKey) {
    const clean = overrideKey.trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(clean)) {
      targetYmd = clean;
      targetMmdd = clean.slice(5);
    } else if (/^\d{2}-\d{2}$/.test(clean)) {
      targetMmdd = clean;
      targetYmd = `${y}-${clean}`;
    }
  }

  // 1. Fixed annual Bangladesh special days (14 Dec, 16 Dec, 21 Feb, 26 Mar, 14 Apr, 1 May, 25 Dec)
  if (FIXED_SPECIAL_DAYS[targetMmdd]) {
    return FIXED_SPECIAL_DAYS[targetMmdd];
  }

  // 2. Variable/lunar official Bangladesh holidays (Eid, Puja, Buddha Purnima, etc.)
  const govtHoliday = BANGLADESH_GOVT_HOLIDAYS.find((h) => h.date === targetYmd);
  if (govtHoliday) {
    const [, hm, hd] = govtHoliday.date.split("-");
    const mIdx = Math.max(0, Math.min(11, parseInt(hm, 10) - 1));
    const dateLabelBn = `${toBnDigit(parseInt(hd, 10))} ${BANGLA_MONTHS[mIdx]}`;
    const enMonths = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const dateLabelEn = `${parseInt(hd, 10)} ${enMonths[mIdx]}`;
    return buildHolidaySpecialDay(govtHoliday, targetMmdd, dateLabelBn, dateLabelEn);
  }

  return null;
}

/**
 * Returns the next upcoming special day within 30 days (for subtle awareness on normal days).
 */
export function getUpcomingSpecialDayBanner(): {
  nameBn: string;
  nameEn: string;
  dateLabelBn: string;
  daysLeft: number;
  mmdd: string;
} | null {
  const now = getDhakaNow();
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const candidates: Array<{
    dateMs: number;
    nameBn: string;
    nameEn: string;
    dateLabelBn: string;
    mmdd: string;
  }> = [];

  for (const [mmdd, item] of Object.entries(FIXED_SPECIAL_DAYS)) {
    const [mm, dd] = mmdd.split("-").map(Number);
    let cand = new Date(now.getFullYear(), mm - 1, dd).getTime();
    if (cand < todayStart) {
      cand = new Date(now.getFullYear() + 1, mm - 1, dd).getTime();
    }
    candidates.push({
      dateMs: cand,
      nameBn: item.nameBn,
      nameEn: item.nameEn,
      dateLabelBn: item.dateLabelBn,
      mmdd,
    });
  }

  for (const h of BANGLADESH_GOVT_HOLIDAYS) {
    const [hy, hm, hd] = h.date.split("-").map(Number);
    const cand = new Date(hy, hm - 1, hd).getTime();
    if (cand >= todayStart) {
      candidates.push({
        dateMs: cand,
        nameBn: h.nameBn,
        nameEn: h.nameEn,
        dateLabelBn: `${toBnDigit(hd)} ${BANGLA_MONTHS[hm - 1]}`,
        mmdd: `${String(hm).padStart(2, "0")}-${String(hd).padStart(2, "0")}`,
      });
    }
  }

  candidates.sort((a, b) => a.dateMs - b.dateMs);
  const next = candidates.find((c) => c.dateMs > todayStart);
  if (!next) return null;

  const daysLeft = Math.round((next.dateMs - todayStart) / 86400000);
  if (daysLeft > 30) return null;

  return {
    nameBn: next.nameBn,
    nameEn: next.nameEn,
    dateLabelBn: next.dateLabelBn,
    daysLeft,
    mmdd: next.mmdd,
  };
}

export function getSpecialDayFormattedToday(overrideKey?: string | null): string {
  const now = getDhakaNow();
  if (overrideKey) {
    const clean = overrideKey.trim();
    const y = now.getFullYear();
    const ymd = /^\d{4}-\d{2}-\d{2}$/.test(clean)
      ? clean
      : /^\d{2}-\d{2}$/.test(clean)
      ? `${y}-${clean}`
      : "";
    if (ymd) {
      const [yy, mm, dd] = ymd.split("-").map(Number);
      const dt = new Date(yy, mm - 1, dd);
      return `${BANGLA_DAYS[dt.getDay()]}, ${toBnDigit(dd)} ${BANGLA_MONTHS[mm - 1]} ${toBnDigit(yy)}`;
    }
  }
  return `${BANGLA_DAYS[now.getDay()]}, ${toBnDigit(now.getDate())} ${BANGLA_MONTHS[now.getMonth()]} ${toBnDigit(
    now.getFullYear()
  )}`;
}
