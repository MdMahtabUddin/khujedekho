// lib/bangladeshPrayerTimes.ts - Islamic Foundation Bangladesh Prayer Times, Division Offsets & Bengali San Calendar
import { toBnDigit } from "./bangladeshDateHelper";

export interface PrayerTimeItem {
  id: "fajr" | "sunrise" | "dhuhr" | "asr" | "maghrib" | "isha" | "tahajjud";
  nameBn: string;
  nameEn: string;
  timeEn: string; // "04:55 AM"
  timeBn: string; // "০৪:৫৫ AM"
  rawMinutes: number; // minutes from midnight
  isCurrent: boolean;
  isNext: boolean;
  statusBadgeBn: string;
}

export interface DivisionPrayerOffset {
  id: string;
  nameBn: string;
  nameEn: string;
  fajrOffset: number; // minutes to add/subtract relative to Dhaka
  sunriseOffset: number;
  dhuhrOffset: number;
  asrOffset: number;
  maghribOffset: number;
  ishaOffset: number;
}

export const BD_DIVISIONS_PRAYER_OFFSETS: DivisionPrayerOffset[] = [
  {
    id: "dhaka",
    nameBn: "ঢাকা বিভাগ",
    nameEn: "Dhaka",
    fajrOffset: 0,
    sunriseOffset: 0,
    dhuhrOffset: 0,
    asrOffset: 0,
    maghribOffset: 0,
    ishaOffset: 0,
  },
  {
    id: "chattogram",
    nameBn: "চট্টগ্রাম বিভাগ",
    nameEn: "Chattogram",
    fajrOffset: -5,
    sunriseOffset: -5,
    dhuhrOffset: -5,
    asrOffset: -4,
    maghribOffset: -5,
    ishaOffset: -5,
  },
  {
    id: "sylhet",
    nameBn: "সিলেট বিভাগ",
    nameEn: "Sylhet",
    fajrOffset: -6,
    sunriseOffset: -6,
    dhuhrOffset: -6,
    asrOffset: -5,
    maghribOffset: -6,
    ishaOffset: -6,
  },
  {
    id: "mymensingh",
    nameBn: "ময়মনসিংহ বিভাগ",
    nameEn: "Mymensingh",
    fajrOffset: -1,
    sunriseOffset: -1,
    dhuhrOffset: -1,
    asrOffset: 0,
    maghribOffset: 0,
    ishaOffset: 0,
  },
  {
    id: "rajshahi",
    nameBn: "রাজশাহী বিভাগ",
    nameEn: "Rajshahi",
    fajrOffset: 7,
    sunriseOffset: 7,
    dhuhrOffset: 7,
    asrOffset: 6,
    maghribOffset: 6,
    ishaOffset: 7,
  },
  {
    id: "khulna",
    nameBn: "খুলনা বিভাগ",
    nameEn: "Khulna",
    fajrOffset: 5,
    sunriseOffset: 5,
    dhuhrOffset: 5,
    asrOffset: 4,
    maghribOffset: 4,
    ishaOffset: 5,
  },
  {
    id: "barishal",
    nameBn: "বরিশাল বিভাগ",
    nameEn: "Barishal",
    fajrOffset: 1,
    sunriseOffset: 1,
    dhuhrOffset: 1,
    asrOffset: 1,
    maghribOffset: 1,
    ishaOffset: 1,
  },
  {
    id: "rangpur",
    nameBn: "রংপুর বিভাগ",
    nameEn: "Rangpur",
    fajrOffset: 4,
    sunriseOffset: 4,
    dhuhrOffset: 4,
    asrOffset: 3,
    maghribOffset: 3,
    ishaOffset: 4,
  },
];

// Month-by-Month Base Dhaka Prayer Schedule (Islamic Foundation Bangladesh Timetable standards)
interface MonthBaseSchedule {
  fajr: [number, number]; // [hour, min] 24h
  sunrise: [number, number];
  dhuhr: [number, number];
  asr: [number, number];
  maghrib: [number, number];
  isha: [number, number];
}

const DHAKA_MONTHLY_PRAYER_BASE: Record<number, MonthBaseSchedule> = {
  0: { fajr: [5, 18], sunrise: [6, 44], dhuhr: [12, 9], asr: [15, 50], maghrib: [17, 34], isha: [18, 55] }, // Jan
  1: { fajr: [5, 12], sunrise: [6, 33], dhuhr: [12, 13], asr: [16, 12], maghrib: [17, 54], isha: [19, 10] }, // Feb
  2: { fajr: [4, 52], sunrise: [6, 9], dhuhr: [12, 9], asr: [16, 25], maghrib: [18, 10], isha: [19, 23] }, // Mar
  3: { fajr: [4, 23], sunrise: [5, 38], dhuhr: [12, 1], asr: [16, 32], maghrib: [18, 24], isha: [19, 40] }, // Apr
  4: { fajr: [3, 58], sunrise: [5, 16], dhuhr: [11, 58], asr: [16, 40], maghrib: [18, 39], isha: [20, 1] }, // May
  5: { fajr: [3, 48], sunrise: [5, 11], dhuhr: [12, 2], asr: [16, 49], maghrib: [18, 51], isha: [20, 17] }, // Jun
  6: { fajr: [3, 56], sunrise: [5, 19], dhuhr: [12, 6], asr: [16, 49], maghrib: [18, 52], isha: [20, 17] }, // Jul
  7: { fajr: [4, 15], sunrise: [5, 33], dhuhr: [12, 5], asr: [16, 38], maghrib: [18, 33], isha: [19, 52] }, // Aug
  8: { fajr: [4, 28], sunrise: [5, 45], dhuhr: [11, 57], asr: [16, 17], maghrib: [18, 3], isha: [19, 18] }, // Sep
  9: { fajr: [4, 40], sunrise: [5, 57], dhuhr: [11, 47], asr: [15, 52], maghrib: [17, 33], isha: [18, 49] }, // Oct
  10: { fajr: [4, 56], sunrise: [6, 14], dhuhr: [11, 46], asr: [15, 36], maghrib: [17, 13], isha: [18, 32] }, // Nov
  11: { fajr: [5, 14], sunrise: [6, 36], dhuhr: [11, 56], asr: [15, 39], maghrib: [17, 14], isha: [18, 35] }, // Dec
};

function formatTime12h(totalMinutes: number): { timeEn: string; timeBn: string } {
  let m = totalMinutes % (24 * 60);
  if (m < 0) m += 24 * 60;
  const h24 = Math.floor(m / 60);
  const min = m % 60;
  const ampm = h24 >= 12 ? "PM" : "AM";
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  const minPad = min < 10 ? `0${min}` : `${min}`;
  const hPad = h12 < 10 ? `0${h12}` : `${h12}`;
  const timeEn = `${hPad}:${minPad} ${ampm}`;
  const timeBn = `${toBnDigit(hPad)}:${toBnDigit(minPad)} ${ampm}`;
  return { timeEn, timeBn };
}

export interface LivePrayerTimesResult {
  division: DivisionPrayerOffset;
  currentPrayer: PrayerTimeItem | null;
  nextPrayer: PrayerTimeItem;
  minutesUntilNextPrayer: number;
  countdownBn: string; // "১ ঘণ্টা ১৫ মিনিট বাকি"
  progressPercent: number; // 0 to 100 for visual progress bar
  prayers: PrayerTimeItem[];
  sahriEndTimeBn: string;
  iftarTimeBn: string;
  bengaliCalendar: BengaliCalendarInfo;
  isFridayJummah: boolean;
}

export interface BengaliCalendarInfo {
  dayBn: string;
  dayNumberBn: string;
  bengaliMonthBn: string;
  bengaliYearBn: string;
  rituSeasonBn: string; // "হেমন্তকাল", "শীতকাল", ইত্যাদি
  fullTextBn: string; // "২৭ কার্তিক ১৪৩১ বঙ্গাব্দ • হেমন্তকাল"
}

// Convert Gregorian date to accurate official Bengali Calendar (Bongabdo)
export function getBengaliCalendarInfo(date: Date): BengaliCalendarInfo {
  const gYear = date.getFullYear();
  const gMonth = date.getMonth(); // 0-11
  const gDay = date.getDate();

  // Official Bangladesh Revised Bengali Calendar rules (Ministry of Cultural Affairs 2019 revision):
  // Boishakh to Ashvin (first 6 months) = 31 days
  // Kartik to Magh (next 4 months) = 30 days
  // Falgun = 29 days (30 in leap year)
  // Chaitra = 30 days
  // New Year starts on April 14 = 1 Boishakh

  const BENGALI_MONTHS = [
    "বৈশাখ",
    "জ্যৈষ্ঠ",
    "আষাঢ়",
    "শ্রাবণ",
    "ভাদ্র",
    "আশ্বিন",
    "কার্তিক",
    "অগ্রহায়ণ",
    "পৌষ",
    "মাঘ",
    "ফাল্গুন",
    "চৈত্র",
  ];

  const BENGALI_SEASONS = [
    "গ্রীষ্মকাল", // Boishakh - Joishtho
    "বর্ষাকাল",  // Asharh - Srabon
    "শরৎকাল",    // Bhadro - Ashwin
    "হেমন্তকাল",  // Kartik - Agrahayan
    "শীতকাল",    // Poush - Magh
    "বসন্তকাল",  // Falgun - Chaitra
  ];

  // Bengali Year: Gregorian Year - 593 (before April 14) or - 593 (on/after April 14)
  const isLeapYear = (gYear % 4 === 0 && gYear % 100 !== 0) || gYear % 400 === 0;
  let bYear = gYear - 593;

  // Day of year calculation from April 14
  // We determine month and day based on Gregorian date ranges
  let bMonthIdx = 0;
  let bDay = 1;

  if (gMonth === 3 && gDay >= 14) {
    // April 14 - April 30
    bMonthIdx = 0; // Boishakh
    bDay = gDay - 13;
  } else if (gMonth === 4 && gDay <= 14) {
    // May 1 - May 14
    bMonthIdx = 0; // Boishakh
    bDay = gDay + 17;
  } else if (gMonth === 4 && gDay >= 15) {
    // May 15 - May 31
    bMonthIdx = 1; // Joishtho
    bDay = gDay - 14;
  } else if (gMonth === 5 && gDay <= 14) {
    // June 1 - June 14
    bMonthIdx = 1; // Joishtho
    bDay = gDay + 17;
  } else if (gMonth === 5 && gDay >= 15) {
    // June 15 - June 30
    bMonthIdx = 2; // Asharh
    bDay = gDay - 14;
  } else if (gMonth === 6 && gDay <= 15) {
    // July 1 - July 15
    bMonthIdx = 2; // Asharh
    bDay = gDay + 16;
  } else if (gMonth === 6 && gDay >= 16) {
    // July 16 - July 31
    bMonthIdx = 3; // Srabon
    bDay = gDay - 15;
  } else if (gMonth === 7 && gDay <= 15) {
    // August 1 - August 15
    bMonthIdx = 3; // Srabon
    bDay = gDay + 16;
  } else if (gMonth === 7 && gDay >= 16) {
    // August 16 - August 31
    bMonthIdx = 4; // Bhadro
    bDay = gDay - 15;
  } else if (gMonth === 8 && gDay <= 15) {
    // September 1 - September 15
    bMonthIdx = 4; // Bhadro
    bDay = gDay + 16;
  } else if (gMonth === 8 && gDay >= 16) {
    // September 16 - September 30
    bMonthIdx = 5; // Ashwin
    bDay = gDay - 15;
  } else if (gMonth === 9 && gDay <= 15) {
    // October 1 - October 15
    bMonthIdx = 5; // Ashwin
    bDay = gDay + 15;
  } else if (gMonth === 9 && gDay >= 16) {
    // October 16 - October 31
    bMonthIdx = 6; // Kartik
    bDay = gDay - 15;
  } else if (gMonth === 10 && gDay <= 14) {
    // November 1 - November 14
    bMonthIdx = 6; // Kartik
    bDay = gDay + 16;
  } else if (gMonth === 10 && gDay >= 15) {
    // November 15 - November 30
    bMonthIdx = 7; // Agrahayan
    bDay = gDay - 14;
  } else if (gMonth === 11 && gDay <= 14) {
    // December 1 - December 14
    bMonthIdx = 7; // Agrahayan
    bDay = gDay + 16;
  } else if (gMonth === 11 && gDay >= 15) {
    // December 15 - December 31
    bMonthIdx = 8; // Poush
    bDay = gDay - 14;
  } else if (gMonth === 0 && gDay <= 13) {
    // January 1 - January 13
    bYear = gYear - 594;
    bMonthIdx = 8; // Poush
    bDay = gDay + 17;
  } else if (gMonth === 0 && gDay >= 14) {
    // January 14 - January 31
    bYear = gYear - 594;
    bMonthIdx = 9; // Magh
    bDay = gDay - 13;
  } else if (gMonth === 1 && gDay <= 12) {
    // February 1 - February 12
    bYear = gYear - 594;
    bMonthIdx = 9; // Magh
    bDay = gDay + 18;
  } else if (gMonth === 1 && gDay >= 13) {
    // February 13 - February 28/29
    bYear = gYear - 594;
    bMonthIdx = 10; // Falgun
    bDay = gDay - 12;
  } else if (gMonth === 2 && gDay <= 14) {
    // March 1 - March 14
    bYear = gYear - 594;
    bMonthIdx = 10; // Falgun
    bDay = gDay + (isLeapYear ? 17 : 16);
  } else if (gMonth === 2 && gDay >= 15) {
    // March 15 - March 31
    bYear = gYear - 594;
    bMonthIdx = 11; // Chaitra
    bDay = gDay - 14;
  } else {
    // April 1 - April 13
    bYear = gYear - 594;
    bMonthIdx = 11; // Chaitra
    bDay = gDay + 17;
  }

  const seasonIdx = Math.floor(bMonthIdx / 2) % 6;
  const bengaliMonthBn = BENGALI_MONTHS[bMonthIdx];
  const rituSeasonBn = BENGALI_SEASONS[seasonIdx];
  const dayNumberBn = toBnDigit(bDay);
  const bengaliYearBn = toBnDigit(bYear);

  const DAYS_BN = ["রবিবার", "সোমবার", "মঙ্গলবার", "বুধবার", "বৃহস্পতিবার", "শুক্রবার", "শনিবার"];
  const dayBn = DAYS_BN[date.getDay()];

  return {
    dayBn,
    dayNumberBn,
    bengaliMonthBn,
    bengaliYearBn,
    rituSeasonBn,
    fullTextBn: `${dayNumberBn} ${bengaliMonthBn} ${bengaliYearBn} বঙ্গাব্দ • ${rituSeasonBn}`,
  };
}

export function getLivePrayerTimes(divisionId: string = "dhaka", customDate?: Date): LivePrayerTimesResult {
  const now = customDate || new Date();
  const div = BD_DIVISIONS_PRAYER_OFFSETS.find((d) => d.id === divisionId) || BD_DIVISIONS_PRAYER_OFFSETS[0];

  const mIdx = now.getMonth();
  const base = DHAKA_MONTHLY_PRAYER_BASE[mIdx] || DHAKA_MONTHLY_PRAYER_BASE[10];

  const toMins = (h: number, m: number, offset: number) => h * 60 + m + offset;

  const fajrMin = toMins(base.fajr[0], base.fajr[1], div.fajrOffset);
  const sunriseMin = toMins(base.sunrise[0], base.sunrise[1], div.sunriseOffset);
  const dhuhrMin = toMins(base.dhuhr[0], base.dhuhr[1], div.dhuhrOffset);
  const asrMin = toMins(base.asr[0], base.asr[1], div.asrOffset);
  const maghribMin = toMins(base.maghrib[0], base.maghrib[1], div.maghribOffset);
  const ishaMin = toMins(base.isha[0], base.isha[1], div.ishaOffset);

  // Sahri end is generally 5 minutes before Fajr start
  const sahriEndMin = fajrMin - 5;
  const sahriEndTimeBn = formatTime12h(sahriEndMin).timeBn;
  // Iftar time is exactly at Maghrib
  const iftarTimeBn = formatTime12h(maghribMin).timeBn;

  const currentMinutes = now.getHours() * 60 + now.getMinutes();

  // Prayer list in order
  const rawPrayers: { id: PrayerTimeItem["id"]; nameBn: string; nameEn: string; rawMinutes: number }[] = [
    { id: "fajr", nameBn: "ফজর", nameEn: "Fajr", rawMinutes: fajrMin },
    { id: "sunrise", nameBn: "সূর্যোদয়", nameEn: "Sunrise", rawMinutes: sunriseMin },
    { id: "dhuhr", nameBn: now.getDay() === 5 ? "জুমা / যোহর" : "যোহর", nameEn: now.getDay() === 5 ? "Jummah" : "Dhuhr", rawMinutes: dhuhrMin },
    { id: "asr", nameBn: "আসর", nameEn: "Asr", rawMinutes: asrMin },
    { id: "maghrib", nameBn: "মাগরিব ও ইফতার", nameEn: "Maghrib & Iftar", rawMinutes: maghribMin },
    { id: "isha", nameBn: "এশা", nameEn: "Isha", rawMinutes: ishaMin },
  ];

  // Determine active and next prayer
  let currentPrayerItem: PrayerTimeItem | null = null;
  let nextPrayerItem: { id: PrayerTimeItem["id"]; nameBn: string; nameEn: string; rawMinutes: number } = rawPrayers[0];
  let minutesUntilNext = 0;

  if (currentMinutes < fajrMin) {
    nextPrayerItem = rawPrayers[0]; // Fajr
    minutesUntilNext = fajrMin - currentMinutes;
  } else if (currentMinutes < sunriseMin) {
    currentPrayerItem = {
      id: "fajr",
      nameBn: "ফজর",
      nameEn: "Fajr",
      ...formatTime12h(fajrMin),
      rawMinutes: fajrMin,
      isCurrent: true,
      isNext: false,
      statusBadgeBn: "ওয়াক্ত চলছে",
    };
    nextPrayerItem = rawPrayers[1]; // Sunrise
    minutesUntilNext = sunriseMin - currentMinutes;
  } else if (currentMinutes < dhuhrMin) {
    nextPrayerItem = rawPrayers[2]; // Dhuhr
    minutesUntilNext = dhuhrMin - currentMinutes;
  } else if (currentMinutes < asrMin) {
    currentPrayerItem = {
      id: "dhuhr",
      nameBn: now.getDay() === 5 ? "জুমা / যোহর" : "যোহর",
      nameEn: "Dhuhr",
      ...formatTime12h(dhuhrMin),
      rawMinutes: dhuhrMin,
      isCurrent: true,
      isNext: false,
      statusBadgeBn: "ওয়াক্ত চলছে",
    };
    nextPrayerItem = rawPrayers[3]; // Asr
    minutesUntilNext = asrMin - currentMinutes;
  } else if (currentMinutes < maghribMin) {
    currentPrayerItem = {
      id: "asr",
      nameBn: "আসর",
      nameEn: "Asr",
      ...formatTime12h(asrMin),
      rawMinutes: asrMin,
      isCurrent: true,
      isNext: false,
      statusBadgeBn: "ওয়াক্ত চলছে",
    };
    nextPrayerItem = rawPrayers[4]; // Maghrib
    minutesUntilNext = maghribMin - currentMinutes;
  } else if (currentMinutes < ishaMin) {
    currentPrayerItem = {
      id: "maghrib",
      nameBn: "মাগরিব ও ইফতার",
      nameEn: "Maghrib",
      ...formatTime12h(maghribMin),
      rawMinutes: maghribMin,
      isCurrent: true,
      isNext: false,
      statusBadgeBn: "ওয়াক্ত চলছে",
    };
    nextPrayerItem = rawPrayers[5]; // Isha
    minutesUntilNext = ishaMin - currentMinutes;
  } else {
    currentPrayerItem = {
      id: "isha",
      nameBn: "এশা",
      nameEn: "Isha",
      ...formatTime12h(ishaMin),
      rawMinutes: ishaMin,
      isCurrent: true,
      isNext: false,
      statusBadgeBn: "ওয়াক্ত চলছে",
    };
    nextPrayerItem = rawPrayers[0]; // Tomorrow Fajr
    minutesUntilNext = 24 * 60 - currentMinutes + fajrMin;
  }

  const hoursRemaining = Math.floor(minutesUntilNext / 60);
  const minsRemaining = minutesUntilNext % 60;
  let countdownBn = "";
  if (hoursRemaining > 0) {
    countdownBn = `${toBnDigit(hoursRemaining)} ঘণ্টা ${toBnDigit(minsRemaining)} মিনিট বাকি`;
  } else {
    countdownBn = `${toBnDigit(minsRemaining)} মিনিট বাকি`;
  }

  // Format the full array of prayer cards
  const prayerCards: PrayerTimeItem[] = rawPrayers.map((p) => {
    const isCurrent = currentPrayerItem?.id === p.id;
    const isNext = nextPrayerItem.id === p.id;
    const fTime = formatTime12h(p.rawMinutes);
    let statusBadgeBn = "";
    if (isCurrent) statusBadgeBn = "🟢 ওয়াক্ত চলছে";
    else if (isNext) statusBadgeBn = `⏳ আর ${countdownBn}`;
    else if (p.rawMinutes < currentMinutes) statusBadgeBn = "সমাপ্ত";
    else statusBadgeBn = "আসন্ন";

    return {
      id: p.id,
      nameBn: p.nameBn,
      nameEn: p.nameEn,
      timeEn: fTime.timeEn,
      timeBn: fTime.timeBn,
      rawMinutes: p.rawMinutes,
      isCurrent,
      isNext,
      statusBadgeBn,
    };
  });

  const nextPrayerFull: PrayerTimeItem =
    prayerCards.find((p) => p.id === nextPrayerItem.id) || prayerCards[0];

  // Progress percent to next prayer (approximated)
  const progressPercent = Math.max(5, Math.min(95, 100 - Math.round((minutesUntilNext / 240) * 100)));

  return {
    division: div,
    currentPrayer: currentPrayerItem,
    nextPrayer: nextPrayerFull,
    minutesUntilNextPrayer: minutesUntilNext,
    countdownBn,
    progressPercent,
    prayers: prayerCards,
    sahriEndTimeBn,
    iftarTimeBn,
    bengaliCalendar: getBengaliCalendarInfo(now),
    isFridayJummah: now.getDay() === 5,
  };
}
