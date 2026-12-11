// lib/bangladeshDateHelper.ts - Dynamic Date, Market Open/Close & Holiday Calculator (Asia/Dhaka)

export interface DhakaDayInfo {
  dateObj: Date;
  dayIndex: number; // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
  dayBn: string;
  dayEn: string;
  dayNumberBn: string;
  monthBn: string;
  monthEn: string;
  yearBn: string;
  year: number;
  formattedDateBn: string; // "আজ রবিবার, ২৫ অক্টোবর ২০২৬"
  isFriday: boolean;
  isSaturday: boolean;
  isWeekend: boolean;
}

export interface NextHolidayResult {
  date: string;
  nameBn: string;
  nameEn: string;
  typeBn: string;
  dayOfWeekBn: string;
  daysRemaining: number;
  statusTextBn: string; // "আজকে ছুটি!" | "আগামীকাল ছুটি!" | "N দিন বাকি"
  affectedServices: string;
  isLongWeekend: boolean;
  year: number;
}

export const BANGLA_DAYS = [
  "রবিবার",
  "সোমবার",
  "মঙ্গলবার",
  "বুধবার",
  "বৃহস্পতিবার",
  "শুক্রবার",
  "শনিবার",
];

export const ENGLISH_DAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

export const BANGLA_MONTHS = [
  "জানুয়ারি",
  "ফেব্রুয়ারি",
  "মার্চ",
  "এপ্রিল",
  "মে",
  "জুন",
  "জুলাই",
  "আগস্ট",
  "সেপ্টেম্বর",
  "অক্টোবর",
  "নভেম্বর",
  "ডিসেম্বর",
];

export function toBnDigit(num: number | string): string {
  const bnDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
  return String(num).replace(/[0-9]/g, (d) => bnDigits[parseInt(d, 10)]);
}

/**
 * Returns current Date in Asia/Dhaka timezone (UTC+6)
 */
export function getDhakaNow(): Date {
  const now = new Date();
  try {
    const formatter = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Dhaka",
      year: "numeric",
      month: "numeric",
      day: "numeric",
      hour: "numeric",
      minute: "numeric",
      second: "numeric",
      hour12: false,
    });
    const parts = formatter.formatToParts(now);
    const p: Record<string, string> = {};
    for (const part of parts) {
      p[part.type] = part.value;
    }
    return new Date(
      parseInt(p.year, 10),
      parseInt(p.month, 10) - 1,
      parseInt(p.day, 10),
      parseInt(p.hour, 10),
      parseInt(p.minute, 10),
      parseInt(p.second, 10)
    );
  } catch {
    // Fallback: UTC + 6 hours
    const utc = now.getTime() + now.getTimezoneOffset() * 60000;
    return new Date(utc + 6 * 3600000);
  }
}

/**
 * Returns comprehensive day & date information in Asia/Dhaka
 */
export function getDhakaDayInfo(customDate?: Date): DhakaDayInfo {
  const d = customDate || getDhakaNow();
  const dayIndex = d.getDay();
  const dayBn = BANGLA_DAYS[dayIndex];
  const dayEn = ENGLISH_DAYS[dayIndex];
  const dayNum = d.getDate();
  const monthIdx = d.getMonth();
  const year = d.getFullYear();

  const dayNumberBn = toBnDigit(dayNum);
  const monthBn = BANGLA_MONTHS[monthIdx];
  const yearBn = toBnDigit(year);

  const isFriday = dayIndex === 5;
  const isSaturday = dayIndex === 6;
  const isWeekend = isFriday || isSaturday;

  return {
    dateObj: d,
    dayIndex,
    dayBn,
    dayEn,
    dayNumberBn,
    monthBn,
    monthEn: d.toLocaleString("en-US", { month: "short" }),
    yearBn,
    year,
    formattedDateBn: `আজ ${dayBn}, ${dayNumberBn} ${monthBn} ${yearBn}`,
    isFriday,
    isSaturday,
    isWeekend,
  };
}

// Master Government Holidays List. 2026: Ministry of Public Administration
// gazette dated 9 Nov 2025 (abolished 17 Mar / 15 Aug holidays removed).
// 2027: fixed Gregorian dates exact; moon/Hindu-calendar dates are estimates
// and labelled সম্ভাব্য/প্রাক্কলিত until the 2027 gazette is published.
export const BANGLADESH_GOVT_HOLIDAYS = [
{ date: "2026-02-04", nameBn: "পবিত্র শবে বরাত", nameEn: "Shab-e-Barat", typeBn: "সরকারি ছুটি", affectedServices: "ব্যাংক ও সরকারি অফিস ছুটি" },
  { date: "2026-02-21", nameBn: "শহীদ দিবস ও আন্তর্জাতিক মাতৃভাষা দিবস", nameEn: "Shaheed Day & International Mother Language Day", typeBn: "সাধারণ ছুটি", affectedServices: "সকল সরকারি অফিস, ব্যাংক ও শিক্ষা প্রতিষ্ঠান সাধারণ ছুটি" },
  { date: "2026-03-17", nameBn: "পবিত্র শবে কদর", nameEn: "Shab-e-Qadr", typeBn: "সরকারি ছুটি", affectedServices: "ব্যাংক ও সরকারি অফিস ছুটি" },
  { date: "2026-03-19", nameBn: "পবিত্র ঈদুল ফিতর (1ম দিন)", nameEn: "Eid-ul-Fitr holiday (day 1 of 5)", typeBn: "সাধারণ ছুটি", affectedServices: "টানা সরকারি ও ব্যাংক ছুটি (১৯-২৩ মার্চ)" },
  { date: "2026-03-20", nameBn: "পবিত্র ঈদুল ফিতর (ছুটির 2ম দিন)", nameEn: "Eid-ul-Fitr holiday (day 2 of 5)", typeBn: "সাধারণ ছুটি", affectedServices: "টানা সরকারি ও ব্যাংক ছুটি (১৯-২৩ মার্চ)" },
  { date: "2026-03-20", nameBn: "জুমাতুল বিদা", nameEn: "Jumatul Bida", typeBn: "সরকারি ছুটি", affectedServices: "ব্যাংক ও সরকারি অফিস ছুটি" },
  { date: "2026-03-21", nameBn: "পবিত্র ঈদুল ফিতর (ছুটির 3ম দিন)", nameEn: "Eid-ul-Fitr holiday (day 3 of 5)", typeBn: "সাধারণ ছুটি", affectedServices: "টানা সরকারি ও ব্যাংক ছুটি (১৯-২৩ মার্চ)" },
  { date: "2026-03-22", nameBn: "পবিত্র ঈদুল ফিতর (ছুটির 4ম দিন)", nameEn: "Eid-ul-Fitr holiday (day 4 of 5)", typeBn: "সাধারণ ছুটি", affectedServices: "টানা সরকারি ও ব্যাংক ছুটি (১৯-২৩ মার্চ)" },
  { date: "2026-03-23", nameBn: "পবিত্র ঈদুল ফিতর (ছুটির 5ম দিন)", nameEn: "Eid-ul-Fitr holiday (day 5 of 5)", typeBn: "সাধারণ ছুটি", affectedServices: "টানা সরকারি ও ব্যাংক ছুটি (১৯-২৩ মার্চ)" },
  { date: "2026-03-26", nameBn: "স্বাধীনতা ও জাতীয় দিবস", nameEn: "Independence and National Day", typeBn: "সাধারণ ছুটি", affectedServices: "জাতীয় সাধারণ ছুটি, ব্যাংক ও সরকারি সেবা বন্ধ" },
  { date: "2026-04-14", nameBn: "পহেলা বৈশাখ (বাংলা নববর্ষ)", nameEn: "Bengali New Year", typeBn: "সাধারণ ছুটি", affectedServices: "সার্বজনীন উৎসব ও সরকারি ছুটি" },
  { date: "2026-05-01", nameBn: "মে দিবস (আন্তর্জাতিক শ্রমিক দিবস)", nameEn: "May Day", typeBn: "সাধারণ ছুটি", affectedServices: "সাধারণ ছুটি, কারখানা ও ব্যাংক বন্ধ" },
  { date: "2026-05-26", nameBn: "পবিত্র ঈদুল আজহা (ছুটির 1ম দিন)", nameEn: "Eid-ul-Adha holiday (day 1 of 6)", typeBn: "সাধারণ ছুটি", affectedServices: "টানা সরকারি ও ব্যাংক ছুটি (২৬-৩১ মে)" },
  { date: "2026-05-27", nameBn: "পবিত্র ঈদুল আজহা (ছুটির 2ম দিন)", nameEn: "Eid-ul-Adha holiday (day 2 of 6)", typeBn: "সাধারণ ছুটি", affectedServices: "টানা সরকারি ও ব্যাংক ছুটি (২৬-৩১ মে)" },
  { date: "2026-05-28", nameBn: "পবিত্র ঈদুল আজহা (ছুটির 3ম দিন)", nameEn: "Eid-ul-Adha holiday (day 3 of 6)", typeBn: "সাধারণ ছুটি", affectedServices: "টানা সরকারি ও ব্যাংক ছুটি (২৬-৩১ মে)" },
  { date: "2026-05-29", nameBn: "পবিত্র ঈদুল আজহা (ছুটির 4ম দিন)", nameEn: "Eid-ul-Adha holiday (day 4 of 6)", typeBn: "সাধারণ ছুটি", affectedServices: "টানা সরকারি ও ব্যাংক ছুটি (২৬-৩১ মে)" },
  { date: "2026-05-30", nameBn: "পবিত্র ঈদুল আজহা (ছুটির 5ম দিন)", nameEn: "Eid-ul-Adha holiday (day 5 of 6)", typeBn: "সাধারণ ছুটি", affectedServices: "টানা সরকারি ও ব্যাংক ছুটি (২৬-৩১ মে)" },
  { date: "2026-05-31", nameBn: "পবিত্র ঈদুল আজহা (ছুটির 6ম দিন)", nameEn: "Eid-ul-Adha holiday (day 6 of 6)", typeBn: "সাধারণ ছুটি", affectedServices: "টানা সরকারি ও ব্যাংক ছুটি (২৬-৩১ মে)" },
  { date: "2026-05-31", nameBn: "বুদ্ধ পূর্ণিমা (বৈশাখী পূর্ণিমা)", nameEn: "Buddha Purnima", typeBn: "সাধারণ ছুটি", affectedServices: "সকল সরকারি অফিস, ব্যাংক ও শিক্ষা প্রতিষ্ঠান সাধারণ ছুটি" },
  { date: "2026-06-26", nameBn: "পবিত্র আশুরা (১০ মহররম)", nameEn: "Ashura", typeBn: "সরকারি ছুটি", affectedServices: "সরকারি ছুটি ও ব্যাংক লেনদেন বন্ধ" },
  { date: "2026-08-05", nameBn: "জুলাই গণঅভ্যুত্থান দিবস", nameEn: "July Mass Uprising Day", typeBn: "সাধারণ ছুটি", affectedServices: "সকল সরকারি অফিস, ব্যাংক ও শিক্ষা প্রতিষ্ঠান সাধারণ ছুটি" },
  { date: "2026-08-26", nameBn: "পবিত্র ঈদে মিলাদুন্নবী (সা.)", nameEn: "Eid-e-Miladunnabi", typeBn: "সাধারণ ছুটি", affectedServices: "সকল সরকারি অফিস, ব্যাংক ও শিক্ষা প্রতিষ্ঠান সাধারণ ছুটি" },
  { date: "2026-09-04", nameBn: "শুভ জন্মাষ্টমী", nameEn: "Janmashtami", typeBn: "সাধারণ ছুটি", affectedServices: "সকল সরকারি অফিস, ব্যাংক ও শিক্ষা প্রতিষ্ঠান সাধারণ ছুটি" },
  { date: "2026-10-20", nameBn: "দুর্গাপূজা (মহানবমী)", nameEn: "Durga Puja (Maha Nabami)", typeBn: "সাধারণ ছুটি", affectedServices: "সাধারণ ছুটি, পূজা মণ্ডপ ও ব্যাংক বন্ধ" },
  { date: "2026-10-21", nameBn: "দুর্গাপূজা (বিজয়া দশমী)", nameEn: "Durga Puja (Bijoya Dashami)", typeBn: "সাধারণ ছুটি", affectedServices: "সাধারণ ছুটি, পূজা মণ্ডপ ও ব্যাংক বন্ধ" },
  { date: "2026-12-16", nameBn: "মহান বিজয় দিবস", nameEn: "Victory Day", typeBn: "জাতীয় দিবস ও সাধারণ ছুটি", affectedServices: "জাতীয় সাধারণ ছুটি, সকল সরকারি-বেসরকারি প্রতিষ্ঠান বন্ধ" },
  { date: "2026-12-25", nameBn: "শুভ বড়দিন (ক্রিসমাস ডে)", nameEn: "Christmas Day", typeBn: "সাধারণ ছুটি", affectedServices: "সাধারণ ছুটি, ব্যাংক ও আর্থিক প্রতিষ্ঠান ছুটি" },
  { date: "2027-02-21", nameBn: "শহীদ দিবস ও আন্তর্জাতিক মাতৃভাষা দিবস", nameEn: "Shaheed Day & International Mother Language Day", typeBn: "সাধারণ ছুটি", affectedServices: "সকল সরকারি অফিস, ব্যাংক ও শিক্ষা প্রতিষ্ঠান সাধারণ ছুটি" },
  { date: "2027-03-10", nameBn: "পবিত্র ঈদুল ফিতর (সম্ভাব্য/প্রাক্কলিত)", nameEn: "Eid-ul-Fitr (estimated)", typeBn: "সাধারণ ছুটি (সম্ভাব্য/প্রাক্কলিত)", affectedServices: "টানা সাধারণ ছুটি (চাঁদ দেখা সাপেক্ষে)" },
  { date: "2027-03-26", nameBn: "স্বাধীনতা ও জাতীয় দিবস", nameEn: "Independence and National Day", typeBn: "সাধারণ ছুটি", affectedServices: "সকল সরকারি অফিস, ব্যাংক ও শিক্ষা প্রতিষ্ঠান সাধারণ ছুটি" },
  { date: "2027-04-14", nameBn: "পহেলা বৈশাখ (বাংলা নববর্ষ)", nameEn: "Bengali New Year", typeBn: "সাধারণ ছুটি", affectedServices: "সকল সরকারি অফিস, ব্যাংক ও শিক্ষা প্রতিষ্ঠান সাধারণ ছুটি" },
  { date: "2027-05-01", nameBn: "মে দিবস (আন্তর্জাতিক শ্রমিক দিবস)", nameEn: "May Day", typeBn: "সাধারণ ছুটি", affectedServices: "সকল সরকারি অফিস, ব্যাংক ও শিক্ষা প্রতিষ্ঠান সাধারণ ছুটি" },
  { date: "2027-05-17", nameBn: "পবিত্র ঈদুল আজহা (সম্ভাব্য/প্রাক্কলিত)", nameEn: "Eid-ul-Adha (estimated)", typeBn: "সাধারণ ছুটি (সম্ভাব্য/প্রাক্কলিত)", affectedServices: "টানা সাধারণ ছুটি (চাঁদ দেখা সাপেক্ষে)" },
  { date: "2027-06-16", nameBn: "পবিত্র আশুরা (১০ মহররম, সম্ভাব্য/প্রাক্কলিত)", nameEn: "Ashura (estimated)", typeBn: "সাধারণ ছুটি (সম্ভাব্য/প্রাক্কলিত)", affectedServices: "সরকারি ছুটি (চাঁদ দেখা সাপেক্ষে)" },
  { date: "2027-08-15", nameBn: "পবিত্র ঈদে মিলাদুন্নবী (সা.) (সম্ভাব্য/প্রাক্কলিত)", nameEn: "Eid-e-Miladunnabi (estimated)", typeBn: "সাধারণ ছুটি (সম্ভাব্য/প্রাক্কলিত)", affectedServices: "সকল সরকারি অফিস, ব্যাংক ও শিক্ষা প্রতিষ্ঠান সাধারণ ছুটি" },
  { date: "2027-08-24", nameBn: "শুভ জন্মাষ্টমী (সম্ভাব্য/প্রাক্কলিত)", nameEn: "Janmashtami (estimated)", typeBn: "সাধারণ ছুটি (সম্ভাব্য/প্রাক্কলিত)", affectedServices: "সকল সরকারি অফিস, ব্যাংক ও শিক্ষা প্রতিষ্ঠান সাধারণ ছুটি" },
  { date: "2027-10-10", nameBn: "দুর্গাপূজা (বিজয়া দশমী, সম্ভাব্য/প্রাক্কলিত)", nameEn: "Durga Puja (Bijoya Dashami, estimated)", typeBn: "সাধারণ ছুটি (সম্ভাব্য/প্রাক্কলিত)", affectedServices: "সকল সরকারি অফিস, ব্যাংক ও শিক্ষা প্রতিষ্ঠান সাধারণ ছুটি" },
  { date: "2027-12-16", nameBn: "মহান বিজয় দিবস", nameEn: "Victory Day", typeBn: "জাতীয় দিবস ও সাধারণ ছুটি", affectedServices: "সকল সরকারি অফিস, ব্যাংক ও শিক্ষা প্রতিষ্ঠান সাধারণ ছুটি" },
  { date: "2027-12-25", nameBn: "শুভ বড়দিন (ক্রিসমাস ডে)", nameEn: "Christmas Day", typeBn: "সাধারণ ছুটি", affectedServices: "সকল সরকারি অফিস, ব্যাংক ও শিক্ষা প্রতিষ্ঠান সাধারণ ছুটি" },
];

/**
 * Calculates countdown to the exact next Bangladesh government holiday
 */
export function getNextBangladeshHoliday(referenceDate?: Date): NextHolidayResult | null {
  const dhakaNow = referenceDate || getDhakaNow();
  const todayStart = new Date(dhakaNow.getFullYear(), dhakaNow.getMonth(), dhakaNow.getDate()).getTime();

  for (const h of BANGLADESH_GOVT_HOLIDAYS) {
    const hDate = new Date(h.date + "T00:00:00");
    const hStartTime = new Date(hDate.getFullYear(), hDate.getMonth(), hDate.getDate()).getTime();
    const diffMs = hStartTime - todayStart;

    if (diffMs >= 0) {
      const daysRemaining = Math.round(diffMs / 86400000);
      const dayIdx = hDate.getDay();
      const dayOfWeekBn = BANGLA_DAYS[dayIdx];
      const isLongWeekend = dayIdx === 4 || dayIdx === 0 || h.nameBn.includes("ঈদ");

      let statusTextBn = `${toBnDigit(daysRemaining)} দিন বাকি`;
      if (daysRemaining === 0) statusTextBn = "আজকে ছুটি!";
      else if (daysRemaining === 1) statusTextBn = "আগামীকাল ছুটি!";

      return {
        ...h,
        dayOfWeekBn,
        daysRemaining,
        statusTextBn,
        isLongWeekend,
        year: hDate.getFullYear(),
      };
    }
  }

  return null;
}

// Dhaka Major Markets Weekly Off-Day Map
export interface MarketStatusSummary {
  nameBn: string;
  nameEn: string;
  areaBn: string;
  offDayBn: string;
  halfDayOffBn?: string;
  famousForBn?: string;
  specialtyBn?: string;
  popularReasonBn?: string;
  categoryTagBn?: string;
  parkingInfoBn: string;
  rickshawFareBn: string;
  smartAlternativeBn: string;
  openTimeBn?: string;
  closeTimeBn?: string;
  isClosedToday: boolean;
  isHalfDayToday: boolean;
  statusBadge: string;
  statusColor: string;
  googleMapsQuery?: string;
}

import { DHAKA_MARKET_HOLIDAYS } from "./bangladeshTransitData";

export function isFridayJummahBreakNow(): boolean {
  const dhakaNow = getDhakaNow();
  if (dhakaNow.getDay() !== 5) return false;
  const hour = dhakaNow.getHours();
  const min = dhakaNow.getMinutes();
  const totalMin = hour * 60 + min;
  return totalMin >= 12 * 60 + 30 && totalMin <= 14 * 60 + 30; // 12:30 PM to 2:30 PM
}

export const DHAKA_MARKETS_MASTER: Array<{
  nameBn: string;
  nameEn: string;
  areaBn: string;
  offDayBn: string;
  halfDayOffBn?: string;
  famousForBn?: string;
  specialtyBn?: string;
  popularReasonBn?: string;
  categoryTagBn?: string;
  parkingInfoBn: string;
  rickshawFareBn: string;
  smartAlternativeBn: string;
  openTimeBn: string;
  closeTimeBn: string;
  googleMapsQuery: string;
}> = DHAKA_MARKET_HOLIDAYS.map((m) => {
  const isMall = m.marketNameBn.includes("বসুন্ধরা") || m.marketNameBn.includes("যমুনা") || m.marketNameBn.includes("সীমান্ত");
  const hasParking = isMall || m.marketNameBn.includes("মাল্টিপ্ল্যান") || m.marketNameBn.includes("ইস্টার্ন");

  const parkingInfoBn = hasParking
    ? "🅿️ আন্ডারগ্রাউন্ড কার ও বাইক পার্কিং আছে"
    : "⚠️ পার্কিং সুবিধা সীমিত / রাস্তায় পে-পার্কিং";

  let rickshawFareBn = "রিকশা ভাড়া: নিকটস্থ মোড় থেকে ১৫ – ২৫ ৳";
  if (m.areaBn.includes("পান্থপথ")) rickshawFareBn = "রিকশা ভাড়া: কারওয়ান বাজার মেট্রো থেকে ২০-২৫ ৳";
  else if (m.areaBn.includes("কুড়িল")) rickshawFareBn = "রিকশা ভাড়া: কুড়িল বিশ্বরোড বাসস্ট্যান্ড থেকে ২০-৩০ ৳";
  else if (m.areaBn.includes("নিউমার্কেট") || m.areaBn.includes("এলিফ্যান্ট")) rickshawFareBn = "রিকশা ভাড়া: সায়েন্সল্যাব মোড় থেকে ১৫-২০ ৳";
  else if (m.areaBn.includes("ধানমন্ডি")) rickshawFareBn = "রিকশা ভাড়া: জিগাতলা বা ২৭ নম্বর থেকে ২০ ৳";
  else if (m.areaBn.includes("মিরপুর")) rickshawFareBn = "রিকশা ভাড়া: মিরপুর ১০ মেট্রো স্টেশন থেকে ২০-২৫ ৳";
  else if (m.areaBn.includes("উত্তরা")) rickshawFareBn = "রিকশা ভাড়া: উত্তরা সেন্টার মেট্রো থেকে ২০-৩০ ৳";

  const smartAlternativeBn = m.marketNameBn.includes("বসুন্ধরা")
    ? "💡 বিকল্প: আজ এটি বন্ধ থাকলে যমুনা ফিউচার পার্ক অথবা সীমান্ত সম্ভার খোলা আছে।"
    : "💡 বিকল্প: আজ এটি বন্ধ থাকলেও এখন বসুন্ধরা সিটি / যমুনা ফিউচার পার্ক খোলা আছে।";

  return {
    nameBn: m.marketNameBn,
    nameEn: m.marketNameEn,
    areaBn: m.areaBn,
    offDayBn: m.offDayBn,
    halfDayOffBn: m.halfDayBn || "",
    famousForBn: m.famousForBn,
    specialtyBn: m.specialtyBn || "",
    popularReasonBn: m.popularReasonBn || "",
    categoryTagBn: m.categoryTagBn || "",
    parkingInfoBn,
    rickshawFareBn,
    smartAlternativeBn,
    openTimeBn: m.openTimeBn || "সকাল ১০:০০",
    closeTimeBn: m.closeTimeBn || "রাত ৮:৩০",
    googleMapsQuery: m.googleMapsQuery || m.marketNameBn,
  };
});

/**
 * Returns dynamic market open/closed status for today (Reliable substring day matching)
 */
export function getDhakaMarketsToday(customDayBn?: string): {
  closedMarkets: MarketStatusSummary[];
  halfDayMarkets: MarketStatusSummary[];
  openMarkets: MarketStatusSummary[];
  todayDayBn: string;
  isJummahBreak: boolean;
} {
  const dayInfo = getDhakaDayInfo();
  const dhakaNow = getDhakaNow();
  const totalMins = dhakaNow.getHours() * 60 + dhakaNow.getMinutes();
  const todayDayBn = customDayBn || dayInfo.dayBn;
  const isTodaySelected = !customDayBn || customDayBn === dayInfo.dayBn;
  const isJummahBreak = isTodaySelected && isFridayJummahBreakNow();

  const closedMarkets: MarketStatusSummary[] = [];
  const halfDayMarkets: MarketStatusSummary[] = [];
  const openMarkets: MarketStatusSummary[] = [];

  for (const m of DHAKA_MARKETS_MASTER) {
    // Robust substring match for days so "রবিবার" matches "রবিবার (পূর্ণদিবস)" or "রবিবার ও সোমবার"
    const isClosed = m.offDayBn.includes(todayDayBn);
    const isHalfDay = !!(m.halfDayOffBn && m.halfDayOffBn.includes(todayDayBn));

    let statusBadge = "🟢 আজ খোলা";
    let statusColor = "bg-emerald-100 text-emerald-800 border-emerald-300 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800";

    if (isClosed) {
      statusBadge = "🔴 আজ পূর্ণদিবস বন্ধ";
      statusColor = "bg-rose-100 text-rose-800 border-rose-300 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800";
      closedMarkets.push({
        ...m,
        isClosedToday: true,
        isHalfDayToday: false,
        statusBadge,
        statusColor,
      });
    } else if (isHalfDay) {
      if (isTodaySelected) {
        if (totalMins < 840) {
          statusBadge = "🟡 অর্ধদিবস বন্ধ (দুপুর ২টায় খুলবে)";
          statusColor = "bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800";
        } else if (totalMins <= 1230) {
          statusBadge = "🟢 এখন খোলা আছে (দুপুর ২টা থেকে চালু)";
          statusColor = "bg-emerald-100 text-emerald-800 border-emerald-300 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800";
        } else {
          statusBadge = "🌙 আজকের মতো বন্ধ (অর্ধদিবস)";
          statusColor = "bg-zinc-200 text-zinc-800 border-zinc-300 dark:bg-zinc-800 dark:text-zinc-300 dark:border-zinc-700";
        }
      } else {
        statusBadge = "🟡 অর্ধদিবস খোলা (দুপুর ২টা থেকে)";
        statusColor = "bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800";
      }
      halfDayMarkets.push({
        ...m,
        isClosedToday: false,
        isHalfDayToday: true,
        statusBadge,
        statusColor,
      });
    } else {
      if (isTodaySelected) {
        if (isJummahBreak) {
          statusBadge = "🕌 জুমার বিরতি (দুপুর ২:১৫-তে খুলবে)";
          statusColor = "bg-purple-100 text-purple-800 border-purple-300 dark:bg-purple-950/60 dark:text-purple-300 dark:border-purple-800";
        } else if (totalMins < 600) {
          statusBadge = "🕒 আজ খোলা (সকাল ১০টায় খুলবে)";
          statusColor = "bg-sky-100 text-sky-800 border-sky-300 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800";
        } else if (totalMins <= 1230) {
          statusBadge = "🟢 এখন খোলা আছে (রাত ৮:৩০ পর্যন্ত)";
          statusColor = "bg-emerald-100 text-emerald-800 border-emerald-300 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800";
        } else {
          statusBadge = "🌙 আজকের মতো বন্ধ (সকাল ১০টায় খুলবে)";
          statusColor = "bg-zinc-200 text-zinc-800 border-zinc-300 dark:bg-zinc-800 dark:text-zinc-300 dark:border-zinc-700";
        }
      }
      openMarkets.push({
        ...m,
        isClosedToday: false,
        isHalfDayToday: false,
        statusBadge,
        statusColor,
      });
    }
  }

  return {
    closedMarkets,
    halfDayMarkets,
    openMarkets,
    todayDayBn,
    isJummahBreak,
  };
}
