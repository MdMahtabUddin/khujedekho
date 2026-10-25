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

// Master Government Holidays List (2026 & 2027 Official Gazette)
export const BANGLADESH_GOVT_HOLIDAYS = [
  {
    date: "2026-02-21",
    nameBn: "শহীদ দিবস ও আন্তর্জাতিক মাতৃভাষা দিবস",
    nameEn: "Shaheed Day & International Mother Language Day",
    typeBn: "সাধারণ ছুটি",
    affectedServices: "সকল সরকারি অফিস, ব্যাংক ও শিক্ষা প্রতিষ্ঠান সাধারণ ছুটি",
  },
  {
    date: "2026-03-17",
    nameBn: "জাতির পিতার জন্মবার্ষিকী ও জাতীয় শিশু দিবস",
    nameEn: "Bangabandhu's Birthday & Children's Day",
    typeBn: "সাধারণ ছুটি",
    affectedServices: "সকল সরকারি-বেসরকারি অফিস ও ব্যাংক ছুটি",
  },
  {
    date: "2026-03-19",
    nameBn: "পবিত্র শবে কদর",
    nameEn: "Shab-e-Qadr",
    typeBn: "সরকারি ছুটি",
    affectedServices: "ব্যাংক ও সরকারি অফিস ছুটি",
  },
  {
    date: "2026-03-20",
    nameBn: "পবিত্র ঈদুল ফিতর (১ম দিন)",
    nameEn: "Eid-ul-Fitr (Day 1)",
    typeBn: "সাধারণ ছুটি",
    affectedServices: "টানা সরকারি ও ব্যাংক ছুটি, বাজার সীমিত",
  },
  {
    date: "2026-03-21",
    nameBn: "পবিত্র ঈদুল ফিতর (২য় দিন)",
    nameEn: "Eid-ul-Fitr (Day 2)",
    typeBn: "সাধারণ ছুটি",
    affectedServices: "টানা সরকারি ও ব্যাংক ছুটি",
  },
  {
    date: "2026-03-22",
    nameBn: "পবিত্র ঈদুল ফিতর (৩য় দিন)",
    nameEn: "Eid-ul-Fitr (Day 3)",
    typeBn: "সাধারণ ছুটি",
    affectedServices: "টানা সরকারি ও ব্যাংক ছুটি",
  },
  {
    date: "2026-03-26",
    nameBn: "স্বাধীনতা ও জাতীয় দিবস",
    nameEn: "Independence and National Day",
    typeBn: "সাধারণ ছুটি",
    affectedServices: "জাতীয় সাধারণ ছুটি, ব্যাংক ও সরকারি সেবা বন্ধ",
  },
  {
    date: "2026-04-14",
    nameBn: "পহেলা বৈশাখ (বাংলা নববর্ষ)",
    nameEn: "Bengali New Year",
    typeBn: "সাধারণ ছুটি",
    affectedServices: "সার্বজনীন উৎসব ও সরকারি ছুটি",
  },
  {
    date: "2026-05-01",
    nameBn: "মে দিবস (আন্তর্জাতিক শ্রমিক দিবস)",
    nameEn: "May Day",
    typeBn: "সাধারণ ছুটি",
    affectedServices: "সাধারণ ছুটি, কারখানা ও ব্যাংক বন্ধ",
  },
  {
    date: "2026-05-31",
    nameBn: "বুদ্ধ পূর্ণিমা (বৈশাখী পূর্ণিমা)",
    nameEn: "Buddha Purnima",
    typeBn: "সাধারণ ছুটি",
    affectedServices: "সাধারণ ছুটি",
  },
  {
    date: "2026-05-27",
    nameBn: "পবিত্র ঈদুল আজহা (১ম দিন)",
    nameEn: "Eid-ul-Adha (Day 1)",
    typeBn: "সাধারণ ছুটি",
    affectedServices: "কোরবানি ঈদ, ব্যাংক ও অফিস টানা ছুটি",
  },
  {
    date: "2026-05-28",
    nameBn: "পবিত্র ঈদুল আজহা (২য় দিন)",
    nameEn: "Eid-ul-Adha (Day 2)",
    typeBn: "সাধারণ ছুটি",
    affectedServices: "টানা সরকারি ছুটি",
  },
  {
    date: "2026-05-29",
    nameBn: "পবিত্র ঈদুল আজহা (৩য় দিন)",
    nameEn: "Eid-ul-Adha (Day 3)",
    typeBn: "সাধারণ ছুটি",
    affectedServices: "টানা সরকারি ছুটি",
  },
  {
    date: "2026-06-26",
    nameBn: "পবিত্র আশুরা (১০ মহররম)",
    nameEn: "Ashura",
    typeBn: "সরকারি ছুটি",
    affectedServices: "সরকারি ছুটি ও ব্যাংক লেনদেন বন্ধ",
  },
  {
    date: "2026-08-15",
    nameBn: "জাতীয় শোক দিবস",
    nameEn: "National Mourning Day",
    typeBn: "সাধারণ ছুটি",
    affectedServices: "সাধারণ ছুটি",
  },
  {
    date: "2026-09-04",
    nameBn: "শুভ জন্মাষ্টমী",
    nameEn: "Janmashtami",
    typeBn: "সাধারণ ছুটি",
    affectedServices: "সাধারণ ছুটি",
  },
  {
    date: "2026-09-05",
    nameBn: "পবিত্র ঈদে মিলাদুন্নবী (সা.)",
    nameEn: "Eid-e-Miladunnabi",
    typeBn: "সাধারণ ছুটি",
    affectedServices: "সাধারণ ছুটি",
  },
  {
    date: "2026-10-20",
    nameBn: "দুর্গাপূজা (বিজয়া দশমী)",
    nameEn: "Durga Puja (Bijoya Dashami)",
    typeBn: "সাধারণ ছুটি",
    affectedServices: "সাধারণ ছুটি, পূজা মণ্ডপ ও ব্যাংক বন্ধ",
  },
  {
    date: "2026-12-16",
    nameBn: "মহান বিজয় দিবস",
    nameEn: "Victory Day",
    typeBn: "জাতীয় দিবস ও সাধারণ ছুটি",
    affectedServices: "জাতীয় সাধারণ ছুটি, সকল সরকারি-বেসরকারি প্রতিষ্ঠান বন্ধ",
  },
  {
    date: "2026-12-25",
    nameBn: "শুভ বড়দিন (ক্রিসমাস ডে)",
    nameEn: "Christmas Day",
    typeBn: "সাধারণ ছুটি",
    affectedServices: "সাধারণ ছুটি, ব্যাংক ও আর্থিক প্রতিষ্ঠান ছুটি",
  },
  // 2027 Holidays Rollover
  {
    date: "2027-02-21",
    nameBn: "শহীদ দিবস ও আন্তর্জাতিক মাতৃভাষা দিবস",
    nameEn: "Shaheed Day & International Mother Language Day",
    typeBn: "সাধারণ ছুটি",
    affectedServices: "সকল সরকারি অফিস, ব্যাংক ও শিক্ষা প্রতিষ্ঠান ছুটি",
  },
  {
    date: "2027-03-10",
    nameBn: "পবিত্র ঈদুল ফিতর (সম্ভাব্য)",
    nameEn: "Eid-ul-Fitr (Tentative)",
    typeBn: "সাধারণ ছুটি",
    affectedServices: "টানা সাধারণ ছুটি",
  },
  {
    date: "2027-03-26",
    nameBn: "স্বাধীনতা ও জাতীয় দিবস",
    nameEn: "Independence and National Day",
    typeBn: "সাধারণ ছুটি",
    affectedServices: "জাতীয় সাধারণ ছুটি",
  },
  {
    date: "2027-04-14",
    nameBn: "পহেলা বৈশাখ (বাংলা নববর্ষ)",
    nameEn: "Bengali New Year",
    typeBn: "সাধারণ ছুটি",
    affectedServices: "সার্বজনীন উৎসব ও সাধারণ ছুটি",
  },
  {
    date: "2027-05-17",
    nameBn: "পবিত্র ঈদুল আজহা (সম্ভাব্য)",
    nameEn: "Eid-ul-Adha (Tentative)",
    typeBn: "সাধারণ ছুটি",
    affectedServices: "টানা সাধারণ ছুটি ও কোরবানি ঈদ",
  },
  {
    date: "2027-12-16",
    nameBn: "মহান বিজয় দিবস",
    nameEn: "Victory Day",
    typeBn: "জাতীয় দিবস ও সাধারণ ছুটি",
    affectedServices: "জাতীয় সাধারণ ছুটি",
  },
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
  isClosedToday: boolean;
  isHalfDayToday: boolean;
  statusBadge: string;
  statusColor: string;
}

export const DHAKA_MARKETS_MASTER: Array<{
  nameBn: string;
  nameEn: string;
  areaBn: string;
  offDayBn: string;
  halfDayOffBn?: string;
}> = [
  { nameBn: "নিউ মার্কেট", nameEn: "New Market", areaBn: "নিউমার্কেট / মিরপুর রোড", offDayBn: "মঙ্গলবার", halfDayOffBn: "সোমবার" },
  { nameBn: "বসুন্ধরা সিটি শপিং মল", nameEn: "Bashundhara City", areaBn: "পান্থপথ", offDayBn: "বুধবার", halfDayOffBn: "মঙ্গলবার" },
  { nameBn: "যমুনা ফিউচার পার্ক", nameEn: "Jamuna Future Park", areaBn: "কুড়িল / প্রগতি সরণি", offDayBn: "বুধবার", halfDayOffBn: "মঙ্গলবার" },
  { nameBn: "মৌচাক মার্কেট", nameEn: "Mouchak Market", areaBn: "মৌচাক / মালিবাগ", offDayBn: "বৃহস্পতিবার", halfDayOffBn: "বুধবার" },
  { nameBn: "চাঁদনী চক মার্কেট", nameEn: "Chandni Chowk", areaBn: "নিউমার্কেট এলাকা", offDayBn: "মঙ্গলবার", halfDayOffBn: "সোমবার" },
  { nameBn: "গাউসিয়া মার্কেট", nameEn: "Gausia Market", areaBn: "মিরপুর রোড", offDayBn: "মঙ্গলবার", halfDayOffBn: "সোমবার" },
  { nameBn: "ইস্টার্ন প্লাজা", nameEn: "Eastern Plaza", areaBn: "হাতিরপুল", offDayBn: "মঙ্গলবার", halfDayOffBn: "সোমবার" },
  { nameBn: "ফার্মগেট সুপার মার্কেট", nameEn: "Farmgate Super Market", areaBn: "ফার্মগেট", offDayBn: "রবিবার", halfDayOffBn: "সোমবার" },
  { nameBn: "পল্লবী শপিং কমপ্লেক্স", nameEn: "Pallabi Shopping Complex", areaBn: "মিরপুর-১১", offDayBn: "রবিবার", halfDayOffBn: "সোমবার" },
  { nameBn: "মিরপুর-১ মুক্তবাংলা শপিং কমপ্লেক্স", nameEn: "Muktobangla Shopping", areaBn: "মিরপুর-১", offDayBn: "রবিবার", halfDayOffBn: "সোমবার" },
  { nameBn: "উত্তরা রাজলক্ষ্মী কমপ্লেক্স", nameEn: "Rajlakshmi Complex", areaBn: "উত্তরা সেক্টর ৩", offDayBn: "শুক্রবার", halfDayOffBn: "বৃহস্পতিবার" },
  { nameBn: "উত্তরা নর্থ টাওয়ার", nameEn: "North Tower", areaBn: "উত্তরা সেক্টর ৭", offDayBn: "শুক্রবার", halfDayOffBn: "বৃহস্পতিবার" },
  { nameBn: "গুলশান ডিসিসি ১ ও ২ মার্কেট", nameEn: "Gulshan DCC Market", areaBn: "গুলশান", offDayBn: "রবিবার", halfDayOffBn: "সোমবার" },
  { nameBn: "চকবাজার ঐতিহ্যবাহী পাইকারি বাজার", nameEn: "Chawkbazar", areaBn: "পুরান ঢাকা", offDayBn: "রবিবার", halfDayOffBn: "শনিবার" },
  { nameBn: "ইসলামপুর কাপড়ের পাইকারি মার্কেট", nameEn: "Islampur Cloth Market", areaBn: "সদরঘাট / কোতোয়ালি", offDayBn: "শুক্রবার", halfDayOffBn: "বৃহস্পতিবার" },
  { nameBn: "বায়তুল মোকাররম মার্কেট ও জুয়েলারি", nameEn: "Baitul Mukarram Market", areaBn: "পল্টন", offDayBn: "শুক্রবার", halfDayOffBn: "বৃহস্পতিবার" },
  { nameBn: "স্টেডিয়াম মার্কেট ও ইলেকট্রনিক্স", nameEn: "Stadium Market", areaBn: "মতিঝিল / পল্টন", offDayBn: "শুক্রবার", halfDayOffBn: "বৃহস্পতিবার" },
  { nameBn: "আনারকলি সুপার মার্কেট", nameEn: "Anarkali Super Market", areaBn: "সিদ্ধেশ্বরী / মৌচাক", offDayBn: "বৃহস্পতিবার", halfDayOffBn: "বুধবার" },
  { nameBn: "ফরচুন শপিং মল", nameEn: "Fortune Shopping Mall", areaBn: "মৌচাক", offDayBn: "বৃহস্পতিবার", halfDayOffBn: "বুধবার" },
  { nameBn: "রাপা প্লাজা", nameEn: "Rapa Plaza", areaBn: "ধানমন্ডি ২৭", offDayBn: "মঙ্গলবার", halfDayOffBn: "সোমবার" },
  { nameBn: "সীমান্ত সম্ভার (রাইফেলস স্কয়ার)", nameEn: "Shimanto Shambhar", areaBn: "ধানমন্ডি বিজিবি গেট", offDayBn: "মঙ্গলবার", halfDayOffBn: "সোমবার" },
];

/**
 * Returns dynamic market open/closed status for today
 */
export function getDhakaMarketsToday(customDayBn?: string): {
  closedMarkets: MarketStatusSummary[];
  halfDayMarkets: MarketStatusSummary[];
  openMarkets: MarketStatusSummary[];
  todayDayBn: string;
} {
  const dayInfo = getDhakaDayInfo();
  const todayDayBn = customDayBn || dayInfo.dayBn;

  const closedMarkets: MarketStatusSummary[] = [];
  const halfDayMarkets: MarketStatusSummary[] = [];
  const openMarkets: MarketStatusSummary[] = [];

  for (const m of DHAKA_MARKETS_MASTER) {
    const isClosed = m.offDayBn === todayDayBn;
    const isHalfDay = m.halfDayOffBn === todayDayBn;

    let statusBadge = "🟢 খোলা আছে";
    let statusColor = "bg-emerald-100 text-emerald-800 border-emerald-300";

    if (isClosed) {
      statusBadge = "🔴 আজ সাপ্তাহিক বন্ধ";
      statusColor = "bg-rose-100 text-rose-800 border-rose-300";
      closedMarkets.push({
        ...m,
        isClosedToday: true,
        isHalfDayToday: false,
        statusBadge,
        statusColor,
      });
    } else if (isHalfDay) {
      statusBadge = "🟡 দুপুর ২টা পর্যন্ত খোলা";
      statusColor = "bg-amber-100 text-amber-800 border-amber-300";
      halfDayMarkets.push({
        ...m,
        isClosedToday: false,
        isHalfDayToday: true,
        statusBadge,
        statusColor,
      });
    } else {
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
  };
}
