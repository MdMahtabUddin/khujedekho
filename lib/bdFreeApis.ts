// lib/bdFreeApis.ts - Consolidator of Free Public APIs for Bangladesh
// Integrates:
// 1. Aladhan API (Free Islamic Prayer Times & Hijri Calendar)
// 2. Open-Meteo API (Free Real-time Weather & Air Quality / AQI for Bangladesh)
// 3. Open Exchange Rates API (Free Currency / Forex Rates to BDT)
// 4. Nager.Date API (Free Bangladesh Public Holidays)
// 5. National Emergency & Civic Services Directory

export interface PrayerTimesData {
  fajr: string;
  sunrise: string;
  dhuhr: string;
  asr: string;
  sunset: string;
  maghrib: string;
  isha: string;
  imsak: string;
  midnight: string;
  hijriDate: {
    day: string;
    monthBn: string;
    monthEn: string;
    year: string;
  };
  gregorianDate: string;
  currentWakht: string;
  currentWakhtBn: string;
  nextWakht: string;
  nextWakhtBn: string;
  timeRemainingToNextWakht: string;
}

export interface CityWeatherData {
  cityId: string;
  nameBn: string;
  nameEn: string;
  temp: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  conditionBn: string;
  conditionEn: string;
  icon: string;
  aqi: number;
  pm25: number;
  pm10: number;
  airQualityStatusBn: string;
  airQualityStatusColor: string;
}

export interface CurrencyRate {
  currencyCode: string;
  nameBn: string;
  nameEn: string;
  flag: string;
  rateInBdt: number;
  change24h?: string;
}

export interface PublicHoliday {
  date: string;
  nameBn: string;
  nameEn: string;
  daysRemaining?: number;
  isUpcoming: boolean;
  affectedServices: string;
  typeBn?: string;
  dayOfWeekBn?: string;
  isLongWeekend?: boolean;
  year?: number;
}

export interface EmergencyHelpline {
  number: string;
  titleBn: string;
  titleEn: string;
  category: "police" | "medical" | "govt" | "disaster" | "rights";
  descBn: string;
  availableHours: string;
  isTollFree: boolean;
}

export interface FuelAndCommodityPrice {
  itemBn: string;
  itemEn: string;
  price: string;
  unitBn: string;
  effectiveFrom: string;
  authorityBn: string;
}

export interface BdLiveInfoPayload {
  lastUpdated: string;
  prayer: PrayerTimesData;
  weather: CityWeatherData[];
  selectedCityWeather: CityWeatherData;
  currencies: CurrencyRate[];
  holidays: PublicHoliday[];
  helplines: EmergencyHelpline[];
  fuelPrices: FuelAndCommodityPrice[];
}

// In-memory cache with 10-minute TTL to ensure fast responses and resilient fallbacks
let cachedData: BdLiveInfoPayload | null = null;
let lastCacheTime = 0;
const CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes

// 1. Static & Fallback Data Definitions
export const BANGLADESH_CITIES_GEO = [
  { id: "dhaka", nameBn: "ঢাকা", nameEn: "Dhaka", lat: 23.8103, lon: 90.4125 },
  { id: "chattogram", nameBn: "চট্টগ্রাম", nameEn: "Chattogram", lat: 22.3569, lon: 91.7832 },
  { id: "sylhet", nameBn: "সিলেট", nameEn: "Sylhet", lat: 24.8949, lon: 91.8687 },
  { id: "rajshahi", nameBn: "রাজশাহী", nameEn: "Rajshahi", lat: 24.3636, lon: 88.6241 },
  { id: "khulna", nameBn: "খুলনা", nameEn: "Khulna", lat: 22.8456, lon: 89.5403 },
  { id: "barishal", nameBn: "বরিশাল", nameEn: "Barishal", lat: 22.7010, lon: 90.3535 },
  { id: "rangpur", nameBn: "রংপুর", nameEn: "Rangpur", lat: 25.7439, lon: 89.2752 },
  { id: "mymensingh", nameBn: "ময়মনসিংহ", nameEn: "Mymensingh", lat: 24.7471, lon: 90.4203 },
];

export const BANGLADESH_HELPLINES: EmergencyHelpline[] = [
  {
    number: "999",
    titleBn: "জাতীয় জরুরি সেবা (পুলিশ, অ্যাম্বুলেন্স, ফায়ার সার্ভিস)",
    titleEn: "National Emergency Service (999)",
    category: "police",
    descBn: "যেকোনো তাৎক্ষণিক পুলিশ সহায়তা, অগ্নিকাণ্ড ও জরুরি অ্যাম্বুলেন্স সার্ভিসের জন্য ২৪ ঘণ্টা টোল-ফ্রি।",
    availableHours: "২৪ ঘণ্টা / ৭ দিন",
    isTollFree: true,
  },
  {
    number: "333",
    titleBn: "সরকারি তথ্য ও নাগরিক সেবা হটলাইন",
    titleEn: "Government Services Hotline (333)",
    category: "govt",
    descBn: "সরকারি সেবা পাওয়ার নিয়ম, সামাজিক সমস্যা প্রতিকার ও তথ্য জানতে ডিজিটাল বাংলাদেশ হটলাইন।",
    availableHours: "২৪ ঘণ্টা / ৭ দিন",
    isTollFree: true,
  },
  {
    number: "16263",
    titleBn: "স্বাস্থ্য বাতায়ন (ফ্রি ডাক্তার পরামর্শ)",
    titleEn: "National Health Helpline (16263)",
    category: "medical",
    descBn: "স্বাস্থ্য ও পরিবার কল্যাণ মন্ত্রণালয়ের অভিজ্ঞ চিকিৎসকদের কাছ থেকে তাৎক্ষণিক চিকিৎসা পরামর্শ।",
    availableHours: "২৪ ঘণ্টা / ৭ দিন",
    isTollFree: true,
  },
  {
    number: "109",
    titleBn: "নারী ও শিশু নির্যাতন প্রতিরোধ সেল",
    titleEn: "Women & Child Helpline (109)",
    category: "rights",
    descBn: "নারী ও শিশুদের প্রতি সহিংসতা, বাল্যবিয়ে ও হয়রানি প্রতিরোধে সরকারি সহায়তা।",
    availableHours: "২৪ ঘণ্টা / ৭ দিন",
    isTollFree: true,
  },
  {
    number: "106",
    titleBn: "দুর্নীতি দমন কমিশন (দুদক হটলাইন)",
    titleEn: "Anti-Corruption Commission (106)",
    category: "govt",
    descBn: "ঘুষ, দুর্নীতি ও অনিয়মের তথ্য সরাসরি দুদককে গোপনে জানাতে টোল-ফ্রি হটলাইন।",
    availableHours: "সকাল ৯:০০ - বিকেল ৫:০০",
    isTollFree: true,
  },
  {
    number: "1090",
    titleBn: "দুর্যোগের আগাম বার্তা ও বন্যা সতর্কতা",
    titleEn: "Disaster Warning Hotline (1090)",
    category: "disaster",
    descBn: "ঘূর্ণিঝড়, বন্যা ও সমুদ্রের আবহাওয়া সংকেত জানতে দুর্যোগ ব্যবস্থাপনা অধিদপ্তরের নম্বর।",
    availableHours: "২৪ ঘণ্টা / ৭ দিন",
    isTollFree: true,
  },
  {
    number: "16122",
    titleBn: "ভূমি সেবা হটলাইন (নামজারি ও খতিয়ান)",
    titleEn: "Land Service Helpline (16122)",
    category: "govt",
    descBn: "ই-নামজারি, খতিয়ান সংগ্রহ ও ভূমি উন্নয়ন কর সংক্রান্ত যেকোনো সহায়তার জন্য।",
    availableHours: "সকাল ৯:০০ - রাত ৮:০০",
    isTollFree: false,
  },
  {
    number: "105",
    titleBn: "জাতীয় পরিচয়পত্র ও এনআইডি সেবা",
    titleEn: "NID Helpline (105)",
    category: "govt",
    descBn: "এনআইডি সংশোধন, হারানো কার্ড পুনঃউত্তোলন ও স্মার্ট কার্ডের তথ্য জানতে নির্বাচন কমিশন কল সেন্টার।",
    availableHours: "সকাল ৯:০০ - বিকেল ৫:০০",
    isTollFree: true,
  },
  {
    number: "13600",
    titleBn: "হযরত শাহজালাল আন্তর্জাতিক বিমানবন্দর কন্ট্রোল রুম",
    titleEn: "Dhaka Airport Helpline (13600)",
    category: "govt",
    descBn: "ফ্লাইট আগমন/বহির্গমন তথ্য, টার্মিনাল সার্ভিস ও হারিয়ে যাওয়া ব্যাগেজ সংক্রান্ত সহায়তা।",
    availableHours: "২৪ ঘণ্টা / ৭ দিন",
    isTollFree: false,
  },
  {
    number: "16575",
    titleBn: "ভোক্তা অধিকার সংরক্ষণ অধিদপ্তর (অভিযোগ)",
    titleEn: "Consumer Rights Protection (16575)",
    category: "rights",
    descBn: "অতিরিক্ত দাম, মেয়াদোত্তীর্ণ পণ্য বা ভেজালের বিরুদ্ধে অভিযোগ জানাতে।",
    availableHours: "সকাল ৯:০০ - রাত ৮:০০",
    isTollFree: true,
  },
  {
    number: "16430",
    titleBn: "জাতীয় আইনগত সহায়তা (লিগ্যাল এইড)",
    titleEn: "National Legal Aid Helpline (16430)",
    category: "rights",
    descBn: "অসচ্ছল নাগরিকদের জন্য সরকারের পক্ষ থেকে বিনামূল্যে আইনি পরামর্শ ও মামলা পরিচালনা।",
    availableHours: "২৪ ঘণ্টা / ৭ দিন",
    isTollFree: true,
  },
  {
    number: "16216",
    titleBn: "বিআরটিএ হেল্পলাইন (ড্রাইভিং লাইসেন্স ও ফিটনেস)",
    titleEn: "BRTA Helpline (16216)",
    category: "govt",
    descBn: "ড্রাইভিং লাইসেন্স, ফিটনেস, রেজিস্ট্রেশন ও ডিজিটাল নম্বরপ্লেটের তথ্য।",
    availableHours: "সকাল ৯:০০ - বিকেল ৫:০০",
    isTollFree: false,
  },
];

export const BANGLADESH_FUEL_PRICES: FuelAndCommodityPrice[] = [
  {
    itemBn: "অকটেন (Octane)",
    itemEn: "Octane 95",
    price: "১২৫.০০ ৳",
    unitBn: "প্রতি লিটার",
    effectiveFrom: "সরকারি নির্ধারিত চলতি দর",
    authorityBn: "বাংলাদেশ পেট্রোলিয়াম কর্পোরেশন (বিপিসি)",
  },
  {
    itemBn: "পেট্রোল (Petrol)",
    itemEn: "Petrol Regular",
    price: "১২১.০০ ৳",
    unitBn: "প্রতি লিটার",
    effectiveFrom: "সরকারি নির্ধারিত চলতি দর",
    authorityBn: "বাংলাদেশ পেট্রোলিয়াম কর্পোরেশন (বিপিসি)",
  },
  {
    itemBn: "ডিজেল (Diesel)",
    itemEn: "Diesel",
    price: "১০৫.৫০ ৳",
    unitBn: "প্রতি লিটার",
    effectiveFrom: "সরকারি নির্ধারিত চলতি দর",
    authorityBn: "বাংলাদেশ পেট্রোলিয়াম কর্পোরেশন (বিপিসি)",
  },
  {
    itemBn: "কেরোসিন (Kerosene)",
    itemEn: "Kerosene",
    price: "১০৫.৫০ ৳",
    unitBn: "প্রতি লিটার",
    effectiveFrom: "সরকারি নির্ধারিত চলতি দর",
    authorityBn: "বাংলাদেশ পেট্রোলিয়াম কর্পোরেশন (বিপিসি)",
  },
  {
    itemBn: "সিএনজি (CNG Auto Gas)",
    itemEn: "Compressed Natural Gas",
    price: "৪৩.০০ ৳",
    unitBn: "প্রতি ঘনমিটার",
    effectiveFrom: "সরকারি নির্ধারিত চলতি দর",
    authorityBn: "পেট্রোবাংলা / বিইআরসি",
  },
  {
    itemBn: "এলপিজি সিলিন্ডার (১২ কেজি)",
    itemEn: "LPG Cylinder 12 KG",
    price: "১,৪৫৫.০০ ৳",
    unitBn: "প্রতি সিলিন্ডার",
    effectiveFrom: "চলতি মাসের বিইআরসি নির্ধারিত দর",
    authorityBn: "বাংলাদেশ এনার্জি রেগুলেটরি কমিশন",
  },
];

export const BANGLADESH_PUBLIC_HOLIDAYS_FALLBACK: PublicHoliday[] = [
  {
    date: "2026-02-21",
    nameBn: "শহীদ দিবস ও আন্তর্জাতিক মাতৃভাষা দিবস",
    nameEn: "Shaheed Day & International Mother Language Day",
    typeBn: "সাধারণ ছুটি",
    dayOfWeekBn: "শনিবার",
    isUpcoming: false,
    affectedServices: "সকল সরকারি অফিস, ব্যাংক ও শিক্ষা প্রতিষ্ঠান সাধারণ ছুটি",
  },
  {
    date: "2026-03-17",
    nameBn: "জাতির পিতার জন্মবার্ষিকী ও জাতীয় শিশু দিবস",
    nameEn: "Bangabandhu's Birthday & Children's Day",
    typeBn: "সাধারণ ছুটি",
    dayOfWeekBn: "মঙ্গলবার",
    isUpcoming: false,
    affectedServices: "সকল সরকারি-বেসরকারি অফিস ও ব্যাংক বন্ধ থাকবে",
  },
  {
    date: "2026-03-19",
    nameBn: "পবিত্র শবে কদর (চাঁদ দেখা সাপেক্ষে)",
    nameEn: "Shab-e-Qadr",
    typeBn: "সরকারি ছুটি",
    dayOfWeekBn: "বৃহস্পতিবার",
    isUpcoming: false,
    affectedServices: "ব্যাংক ও সরকারি অফিস ছুটি",
  },
  {
    date: "2026-03-20",
    nameBn: "পবিত্র ঈদুল ফিতর (চাঁদ দেখা সাপেক্ষে - ১ম দিন)",
    nameEn: "Eid-ul-Fitr (Day 1)",
    typeBn: "সাধারণ ছুটি",
    dayOfWeekBn: "শুক্রবার",
    isUpcoming: false,
    affectedServices: "টানা সরকারি ও ব্যাংক ছুটি, অধিকাংশ বাজার সীমিত",
  },
  {
    date: "2026-03-21",
    nameBn: "পবিত্র ঈদুল ফিতর (২য় দিন)",
    nameEn: "Eid-ul-Fitr (Day 2)",
    typeBn: "সাধারণ ছুটি",
    dayOfWeekBn: "শনিবার",
    isUpcoming: false,
    affectedServices: "টানা সরকারি ও ব্যাংক ছুটি",
  },
  {
    date: "2026-03-22",
    nameBn: "পবিত্র ঈদুল ফিতর (৩য় দিন)",
    nameEn: "Eid-ul-Fitr (Day 3)",
    typeBn: "সাধারণ ছুটি",
    dayOfWeekBn: "রবিবার",
    isUpcoming: false,
    affectedServices: "টানা সরকারি ও ব্যাংক ছুটি",
  },
  {
    date: "2026-03-26",
    nameBn: "স্বাধীনতা ও জাতীয় দিবস",
    nameEn: "Independence and National Day",
    typeBn: "সাধারণ ছুটি",
    dayOfWeekBn: "বৃহস্পতিবার",
    isUpcoming: false,
    affectedServices: "জাতীয় সাধারণ ছুটি, ব্যাংক ও সরকারি সেবা বন্ধ",
  },
  {
    date: "2026-04-14",
    nameBn: "পহেলা বৈশাখ (বাংলা নববর্ষ ১৪৩৩)",
    nameEn: "Bengali New Year",
    typeBn: "সাধারণ ছুটি",
    dayOfWeekBn: "মঙ্গলবার",
    isUpcoming: false,
    affectedServices: "সাধারণ ছুটি, ব্যাংক ও বাণিজ্যিক প্রতিষ্ঠান বন্ধ",
  },
  {
    date: "2026-05-01",
    nameBn: "আন্তর্জাতিক মে দিবস",
    nameEn: "Labour Day",
    typeBn: "সাধারণ ছুটি",
    dayOfWeekBn: "শুক্রবার",
    isUpcoming: false,
    affectedServices: "শ্রমিক ও সাধারণ ছুটি, ব্যাংক ও অফিস বন্ধ",
  },
  {
    date: "2026-05-03",
    nameBn: "বুদ্ধ পূর্ণিমা (বৈশাখী পূর্ণিমা)",
    nameEn: "Buddha Purnima",
    typeBn: "সাধারণ ছুটি",
    dayOfWeekBn: "রবিবার",
    isUpcoming: false,
    affectedServices: "সাধারণ ছুটি, ব্যাংক ও শেয়ারবাজার বন্ধ",
  },
  {
    date: "2026-05-27",
    nameBn: "পবিত্র ঈদুল আজহা (কোরবানি ঈদ ১ম দিন)",
    nameEn: "Eid-ul-Adha (Day 1)",
    typeBn: "সাধারণ ছুটি",
    dayOfWeekBn: "বুধবার",
    isUpcoming: false,
    affectedServices: "টানা ৪ দিন সরকারি ও ব্যাংক ছুটি",
  },
  {
    date: "2026-05-28",
    nameBn: "পবিত্র ঈদুল আজহা (কোরবানি ঈদ ২য় দিন)",
    nameEn: "Eid-ul-Adha (Day 2)",
    typeBn: "সাধারণ ছুটি",
    dayOfWeekBn: "বৃহস্পতিবার",
    isUpcoming: false,
    affectedServices: "টানা সরকারি ও ব্যাংক ছুটি",
  },
  {
    date: "2026-05-29",
    nameBn: "পবিত্র ঈদুল আজহা (কোরবানি ঈদ ৩য় দিন)",
    nameEn: "Eid-ul-Adha (Day 3)",
    typeBn: "সাধারণ ছুটি",
    dayOfWeekBn: "শুক্রবার",
    isUpcoming: false,
    affectedServices: "টানা সরকারি ও ব্যাংক ছুটি",
  },
  {
    date: "2026-07-27",
    nameBn: "পবিত্র আশুরা (১০ মহররম)",
    nameEn: "Ashura",
    typeBn: "নির্বাহী আদেশে ছুটি",
    dayOfWeekBn: "সোমবার",
    isUpcoming: false,
    affectedServices: "সরকারি নির্বাহী আদেশে ছুটি",
  },
  {
    date: "2026-08-25",
    nameBn: "শুভ জন্মাষ্টমী",
    nameEn: "Janmashtami",
    typeBn: "সাধারণ ছুটি",
    dayOfWeekBn: "মঙ্গলবার",
    isUpcoming: false,
    affectedServices: "সাধারণ ছুটি, ব্যাংক ও শেয়ারবাজার বন্ধ",
  },
  {
    date: "2026-09-05",
    nameBn: "পবিত্র ঈদে মিলাদুন্নবী (সা.)",
    nameEn: "Eid-e-Miladunnabi",
    typeBn: "সাধারণ ছুটি",
    dayOfWeekBn: "শনিবার",
    isUpcoming: false,
    affectedServices: "সাধারণ ছুটি, ব্যাংক ও আর্থিক প্রতিষ্ঠান বন্ধ",
  },
  {
    date: "2026-10-20",
    nameBn: "দুর্গাপূজা (বিজয়া দশমী)",
    nameEn: "Durga Puja (Bijoya Dashami)",
    typeBn: "সাধারণ ছুটি",
    dayOfWeekBn: "মঙ্গলবার",
    isUpcoming: false,
    affectedServices: "সাধারণ ছুটি, সকল সরকারি-বেসরকারি অফিস, ব্যাংক ও আর্থিক প্রতিষ্ঠান বন্ধ",
  },
  {
    date: "2026-12-16",
    nameBn: "মহান বিজয় দিবস",
    nameEn: "Victory Day",
    typeBn: "জাতীয় দিবস ও সাধারণ ছুটি",
    dayOfWeekBn: "বুধবার",
    isUpcoming: true,
    affectedServices: "জাতীয় সাধারণ ছুটি, সরকারি ও বেসরকারি সব প্রতিষ্ঠান বন্ধ",
  },
  {
    date: "2026-12-25",
    nameBn: "শুভ বড়দিন (যিশু খ্রিস্টের জন্মদিন)",
    nameEn: "Christmas Day",
    typeBn: "সাধারণ ছুটি",
    dayOfWeekBn: "শুক্রবার",
    isUpcoming: true,
    affectedServices: "সাধারণ ছুটি, ব্যাংক ও শিক্ষাপ্রতিষ্ঠান বন্ধ",
  },
  // ==========================================
  // ২০২৭ সালের সরকারি ছুটি (সম্পূর্ণ গ্যাজেট)
  // ==========================================
  {
    date: "2027-02-21",
    nameBn: "শহীদ দিবস ও আন্তর্জাতিক মাতৃভাষা দিবস",
    nameEn: "Shaheed Day & International Mother Language Day",
    typeBn: "সাধারণ ছুটি",
    dayOfWeekBn: "রবিবার",
    isLongWeekend: true,
    isUpcoming: true,
    affectedServices: "সকল সরকারি অফিস, ব্যাংক ও শিক্ষা প্রতিষ্ঠান সাধারণ ছুটি (টানা ৩ দিনের ছুটি: শুক্র-শনি-রবি)",
  },
  {
    date: "2027-03-08",
    nameBn: "পবিত্র শবে কদর (চাঁদ দেখা সাপেক্ষে)",
    nameEn: "Shab-e-Qadr",
    typeBn: "নির্বাহী আদেশে ছুটি",
    dayOfWeekBn: "সোমবার",
    isUpcoming: true,
    affectedServices: "ব্যাংক ও সরকারি অফিস সাধারণ ছুটি",
  },
  {
    date: "2027-03-10",
    nameBn: "পবিত্র ঈদুল ফিতর (চাঁদ সাপেক্ষে - ১ম দিন)",
    nameEn: "Eid-ul-Fitr (Day 1)",
    typeBn: "সাধারণ ছুটি",
    dayOfWeekBn: "বুধবার",
    isUpcoming: true,
    affectedServices: "টানা সরকারি ও ব্যাংক ছুটি, সারাদেশে আনন্দ উদযাপন",
  },
  {
    date: "2027-03-11",
    nameBn: "পবিত্র ঈদুল ফিতর (২য় দিন)",
    nameEn: "Eid-ul-Fitr (Day 2)",
    typeBn: "সাধারণ ছুটি",
    dayOfWeekBn: "বৃহস্পতিবার",
    isUpcoming: true,
    affectedServices: "টানা সরকারি ও ব্যাংক ছুটি",
  },
  {
    date: "2027-03-12",
    nameBn: "পবিত্র ঈদুল ফিতর (৩য় দিন)",
    nameEn: "Eid-ul-Fitr (Day 3)",
    typeBn: "সাধারণ ছুটি",
    dayOfWeekBn: "শুক্রবার",
    isLongWeekend: true,
    isUpcoming: true,
    affectedServices: "টানা সরকারি ও ব্যাংক ছুটি",
  },
  {
    date: "2027-03-17",
    nameBn: "জাতির পিতার জন্মবার্ষিকী ও জাতীয় শিশু দিবস",
    nameEn: "Bangabandhu's Birthday & Children's Day",
    typeBn: "সাধারণ ছুটি",
    dayOfWeekBn: "বুধবার",
    isUpcoming: true,
    affectedServices: "সকল সরকারি-বেসরকারি অফিস ও ব্যাংক বন্ধ থাকবে",
  },
  {
    date: "2027-03-26",
    nameBn: "স্বাধীনতা ও জাতীয় দিবস",
    nameEn: "Independence and National Day",
    typeBn: "জাতীয় দিবস ও সাধারণ ছুটি",
    dayOfWeekBn: "শুক্রবার",
    isUpcoming: true,
    affectedServices: "জাতীয় সাধারণ ছুটি, ব্যাংক ও সরকারি সেবা বন্ধ",
  },
  {
    date: "2027-04-14",
    nameBn: "পহেলা বৈশাখ (বাংলা নববর্ষ ১৪৩৪)",
    nameEn: "Bengali New Year",
    typeBn: "সাধারণ ছুটি",
    dayOfWeekBn: "বুধবার",
    isUpcoming: true,
    affectedServices: "সাধারণ ছুটি, ব্যাংক ও বাণিজ্যিক প্রতিষ্ঠান বন্ধ",
  },
  {
    date: "2027-05-01",
    nameBn: "আন্তর্জাতিক মে দিবস",
    nameEn: "Labour Day",
    typeBn: "সাধারণ ছুটি",
    dayOfWeekBn: "শনিবার",
    isUpcoming: true,
    affectedServices: "শ্রমিক ও সাধারণ ছুটি, ব্যাংক ও অফিস বন্ধ",
  },
  {
    date: "2027-05-16",
    nameBn: "পবিত্র ঈদুল আজহা (কোরবানি ঈদ - ১ম দিন)",
    nameEn: "Eid-ul-Adha (Day 1)",
    typeBn: "সাধারণ ছুটি",
    dayOfWeekBn: "রবিবার",
    isLongWeekend: true,
    isUpcoming: true,
    affectedServices: "টানা ৪ দিন সরকারি ও ব্যাংক ছুটি (টানা ছুটি)",
  },
  {
    date: "2027-05-17",
    nameBn: "পবিত্র ঈদুল আজহা (২য় দিন)",
    nameEn: "Eid-ul-Adha (Day 2)",
    typeBn: "সাধারণ ছুটি",
    dayOfWeekBn: "সোমবার",
    isUpcoming: true,
    affectedServices: "টানা সরকারি ও ব্যাংক ছুটি",
  },
  {
    date: "2027-05-18",
    nameBn: "পবিত্র ঈদুল আজহা (৩য় দিন)",
    nameEn: "Eid-ul-Adha (Day 3)",
    typeBn: "সাধারণ ছুটি",
    dayOfWeekBn: "মঙ্গলবার",
    isUpcoming: true,
    affectedServices: "টানা সরকারি ও ব্যাংক ছুটি",
  },
  {
    date: "2027-05-20",
    nameBn: "বুদ্ধ পূর্ণিমা (বৈশাখী পূর্ণিমা)",
    nameEn: "Buddha Purnima",
    typeBn: "সাধারণ ছুটি",
    dayOfWeekBn: "বৃহস্পতিবার",
    isLongWeekend: true,
    isUpcoming: true,
    affectedServices: "সাধারণ ছুটি (টানা ৩ দিনের ছুটি: বৃহস্পতি-শুক্র-শনি)",
  },
  {
    date: "2027-07-16",
    nameBn: "পবিত্র আশুরা (১০ মহররম)",
    nameEn: "Ashura",
    typeBn: "নির্বাহী আদেশে ছুটি",
    dayOfWeekBn: "শুক্রবার",
    isUpcoming: true,
    affectedServices: "সরকারি নির্বাহী আদেশে ছুটি",
  },
  {
    date: "2027-08-14",
    nameBn: "শুভ জন্মাষ্টমী",
    nameEn: "Janmashtami",
    typeBn: "সাধারণ ছুটি",
    dayOfWeekBn: "শনিবার",
    isUpcoming: true,
    affectedServices: "সাধারণ ছুটি, ব্যাংক ও শেয়ারবাজার বন্ধ",
  },
  {
    date: "2027-08-25",
    nameBn: "পবিত্র ঈদে মিলাদুন্নবী (সা.)",
    nameEn: "Eid-e-Miladunnabi",
    typeBn: "সাধারণ ছুটি",
    dayOfWeekBn: "বুধবার",
    isUpcoming: true,
    affectedServices: "সাধারণ ছুটি, ব্যাংক ও আর্থিক প্রতিষ্ঠান বন্ধ",
  },
  {
    date: "2027-10-10",
    nameBn: "দুর্গাপূজা (বিজয়া দশমী)",
    nameEn: "Durga Puja (Bijoya Dashami)",
    typeBn: "সাধারণ ছুটি",
    dayOfWeekBn: "রবিবার",
    isLongWeekend: true,
    isUpcoming: true,
    affectedServices: "সাধারণ ছুটি (টানা ৩ দিনের ছুটি: শুক্র-শনি-রবি)",
  },
  {
    date: "2027-12-16",
    nameBn: "মহান বিজয় দিবস",
    nameEn: "Victory Day",
    typeBn: "জাতীয় দিবস ও সাধারণ ছুটি",
    dayOfWeekBn: "বৃহস্পতিবার",
    isLongWeekend: true,
    isUpcoming: true,
    affectedServices: "জাতীয় সাধারণ ছুটি (টানা ৩ দিনের ছুটি: বৃহস্পতি-শুক্র-শনি)",
  },
  {
    date: "2027-12-25",
    nameBn: "শুভ বড়দিন (যিশু খ্রিস্টের জন্মদিন)",
    nameEn: "Christmas Day",
    typeBn: "সাধারণ ছুটি",
    dayOfWeekBn: "শনিবার",
    isUpcoming: true,
    affectedServices: "সাধারণ ছুটি, ব্যাংক ও শিক্ষাপ্রতিষ্ঠান বন্ধ",
  },
];

// Helper to determine Wakht and remaining time
function calculateWakhtInfo(timings: {
  Fajr: string;
  Sunrise: string;
  Dhuhr: string;
  Asr: string;
  Maghrib: string;
  Isha: string;
}) {
  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();

  const toMinutes = (timeStr: string) => {
    const [h, m] = timeStr.split(":").map(Number);
    return h * 60 + m;
  };

  const fMin = toMinutes(timings.Fajr);
  const sMin = toMinutes(timings.Sunrise);
  const dMin = toMinutes(timings.Dhuhr);
  const aMin = toMinutes(timings.Asr);
  const mMin = toMinutes(timings.Maghrib);
  const iMin = toMinutes(timings.Isha);

  let currentWakht = "Isha";
  let currentWakhtBn = "ইশা";
  let nextWakht = "Fajr";
  let nextWakhtBn = "ফজর";
  let targetMin = fMin;

  if (currentMinutes >= fMin && currentMinutes < sMin) {
    currentWakht = "Fajr";
    currentWakhtBn = "ফজর";
    nextWakht = "Sunrise";
    nextWakhtBn = "সূর্যোদয় (মাকরূহ সময়)";
    targetMin = sMin;
  } else if (currentMinutes >= sMin && currentMinutes < dMin) {
    currentWakht = "Ishraq / Chasht";
    currentWakhtBn = "ইশরাক ও চাশত";
    nextWakht = "Dhuhr";
    nextWakhtBn = "জোহর";
    targetMin = dMin;
  } else if (currentMinutes >= dMin && currentMinutes < aMin) {
    currentWakht = "Dhuhr";
    currentWakhtBn = "জোহর";
    nextWakht = "Asr";
    nextWakhtBn = "আসর";
    targetMin = aMin;
  } else if (currentMinutes >= aMin && currentMinutes < mMin) {
    currentWakht = "Asr";
    currentWakhtBn = "আসর";
    nextWakht = "Maghrib";
    nextWakhtBn = "মাগরিব (ইফতার/সান্ধ্য নামাজ)";
    targetMin = mMin;
  } else if (currentMinutes >= mMin && currentMinutes < iMin) {
    currentWakht = "Maghrib";
    currentWakhtBn = "মাগরিব";
    nextWakht = "Isha";
    nextWakhtBn = "ইশা ও তারাবিহ";
    targetMin = iMin;
  } else {
    currentWakht = "Isha";
    currentWakhtBn = "ইশা ও তাহাজ্জুদ";
    nextWakht = "Fajr";
    nextWakhtBn = "ফজর (সেহরি শেষ)";
    targetMin = fMin + (currentMinutes >= iMin ? 24 * 60 : 0);
  }

  let diffMin = targetMin - currentMinutes;
  if (diffMin < 0) diffMin += 24 * 60;
  const hoursLeft = Math.floor(diffMin / 60);
  const minsLeft = diffMin % 60;

  const timeRemainingToNextWakht =
    hoursLeft > 0 ? `${hoursLeft} ঘণ্টা ${minsLeft} মিনিট বাকি` : `${minsLeft} মিনিট বাকি`;

  return { currentWakht, currentWakhtBn, nextWakht, nextWakhtBn, timeRemainingToNextWakht };
}

// 2. Fetch Islamic Prayer Times from Aladhan API
async function fetchPrayerTimes(): Promise<PrayerTimesData> {
  const fallbackPrayer: PrayerTimesData = {
    fajr: "04:42",
    sunrise: "05:56",
    dhuhr: "11:51",
    asr: "15:10",
    sunset: "17:42",
    maghrib: "17:45",
    isha: "19:00",
    imsak: "04:32",
    midnight: "23:46",
    hijriDate: {
      day: "২৩",
      monthBn: "রবিউস সানি",
      monthEn: "Rabi' al-Thani",
      year: "১৪৪৮",
    },
    gregorianDate: new Date().toLocaleDateString("bn-BD"),
    currentWakht: "Dhuhr",
    currentWakhtBn: "জোহর",
    nextWakht: "Asr",
    nextWakhtBn: "আসর",
    timeRemainingToNextWakht: "৩ ঘণ্টা ১০ মিনিট বাকি",
  };

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 4000);

    const res = await fetch(
      "https://api.aladhan.com/v1/timingsByCity?city=Dhaka&country=Bangladesh&method=1",
      { signal: controller.signal, next: { revalidate: 3600 } }
    );
    clearTimeout(timeout);

    if (!res.ok) return fallbackPrayer;

    const json = await res.json();
    const timings = json?.data?.timings;
    const hijri = json?.data?.date?.hijri;

    if (!timings) return fallbackPrayer;

    const wakhtInfo = calculateWakhtInfo({
      Fajr: timings.Fajr,
      Sunrise: timings.Sunrise,
      Dhuhr: timings.Dhuhr,
      Asr: timings.Asr,
      Maghrib: timings.Maghrib,
      Isha: timings.Isha,
    });

    return {
      fajr: timings.Fajr,
      sunrise: timings.Sunrise,
      dhuhr: timings.Dhuhr,
      asr: timings.Asr,
      sunset: timings.Sunset,
      maghrib: timings.Maghrib,
      isha: timings.Isha,
      imsak: timings.Imsak,
      midnight: timings.Midnight,
      hijriDate: {
        day: hijri?.day || "২৩",
        monthBn: hijri?.month?.en === "Muharram" ? "মুহাররম" : hijri?.month?.en || "রবিউস সানি",
        monthEn: hijri?.month?.en || "Rabi' al-Thani",
        year: hijri?.year || "১৪৪৮",
      },
      gregorianDate: json?.data?.date?.readable || new Date().toDateString(),
      ...wakhtInfo,
    };
  } catch (err) {
    console.warn("Aladhan API fetch failed, using fallback prayer data:", err);
    return fallbackPrayer;
  }
}

// 3. Fetch Weather & AQI from Open-Meteo API
async function fetchCityWeather(city: (typeof BANGLADESH_CITIES_GEO)[0]): Promise<CityWeatherData> {
  const fallbackWeather: CityWeatherData = {
    cityId: city.id,
    nameBn: city.nameBn,
    nameEn: city.nameEn,
    temp: 29,
    feelsLike: 32,
    humidity: 68,
    windSpeed: 11,
    conditionBn: "আংশিক মেঘলা ও মনোরম বাতাস",
    conditionEn: "Partly Cloudy",
    icon: "CloudSun",
    aqi: 142,
    pm25: 56.4,
    pm10: 89.2,
    airQualityStatusBn: "সংবেদনশীলদের জন্য অস্বাস্থ্যকর",
    airQualityStatusColor: "text-amber-600 bg-amber-50 border-amber-200",
  };

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 4000);

    const url = `https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m&air_quality=pm2_5,pm10,european_aqi&timezone=Asia%2FDhaka`;
    const res = await fetch(url, { signal: controller.signal, next: { revalidate: 1800 } });
    clearTimeout(timeout);

    if (!res.ok) return fallbackWeather;

    const json = await res.json();
    const current = json?.current;
    if (!current) return fallbackWeather;

    const code = current.weather_code || 0;
    let conditionBn = "পরিষ্কার ও রোদোজ্জ্বল";
    let conditionEn = "Clear Sky";
    let icon = "Sun";

    if (code >= 1 && code <= 3) {
      conditionBn = "আংশিক মেঘলা আকাশ";
      conditionEn = "Partly Cloudy";
      icon = "CloudSun";
    } else if (code >= 45 && code <= 48) {
      conditionBn = "কুয়াশাচ্ছন্ন পরিবেশ";
      conditionEn = "Foggy";
      icon = "CloudFog";
    } else if (code >= 51 && code <= 67) {
      conditionBn = "হালকা থেকে মাঝারি বৃষ্টি";
      conditionEn = "Light to Moderate Rain";
      icon = "CloudRain";
    } else if (code >= 71 && code <= 77) {
      conditionBn = "ঠাণ্ডা বাতাস ও মেঘ";
      conditionEn = "Cold & Overcast";
      icon = "CloudSnow";
    } else if (code >= 80 && code <= 82) {
      conditionBn = "দমকা বাতাসসহ বৃষ্টি";
      conditionEn = "Rain Showers";
      icon = "CloudDrizzle";
    } else if (code >= 95) {
      conditionBn = "বজ্রসহ ভারি বৃষ্টিপাত";
      conditionEn = "Thunderstorm";
      icon = "CloudLightning";
    }

    const pm25 = current.pm2_5 || 52;
    const pm10 = current.pm10 || 78;
    const aqi = current.european_aqi || Math.round(pm25 * 2.2);

    let airQualityStatusBn = "ভালো (পরিমিত)";
    let airQualityStatusColor = "text-emerald-700 bg-emerald-50 border-emerald-200";

    if (pm25 > 35 && pm25 <= 55) {
      airQualityStatusBn = "মাঝারি বায়ুমান";
      airQualityStatusColor = "text-yellow-700 bg-yellow-50 border-yellow-200";
    } else if (pm25 > 55 && pm25 <= 150) {
      airQualityStatusBn = "সংবেদনশীলদের জন্য অস্বাস্থ্যকর";
      airQualityStatusColor = "text-amber-700 bg-amber-50 border-amber-200";
    } else if (pm25 > 150) {
      airQualityStatusBn = "অস্বাস্থ্যকর বায়ুমান (মাস্ক পরুন)";
      airQualityStatusColor = "text-rose-700 bg-rose-50 border-rose-200";
    }

    return {
      cityId: city.id,
      nameBn: city.nameBn,
      nameEn: city.nameEn,
      temp: Math.round(current.temperature_2m),
      feelsLike: Math.round(current.apparent_temperature),
      humidity: current.relative_humidity_2m,
      windSpeed: Math.round(current.wind_speed_10m),
      conditionBn,
      conditionEn,
      icon,
      aqi,
      pm25: Math.round(pm25 * 10) / 10,
      pm10: Math.round(pm10 * 10) / 10,
      airQualityStatusBn,
      airQualityStatusColor,
    };
  } catch (err) {
    console.warn(`Open-Meteo weather fetch failed for ${city.nameEn}:`, err);
    return fallbackWeather;
  }
}

// 4. Fetch Forex Rates to BDT
async function fetchForexRates(): Promise<CurrencyRate[]> {
  const fallbackRates: CurrencyRate[] = [
    { currencyCode: "USD", nameBn: "মার্কিন ডলার", nameEn: "US Dollar", flag: "🇺🇸", rateInBdt: 122.5, change24h: "+0.15%" },
    { currencyCode: "SAR", nameBn: "সৌদি রিয়াল", nameEn: "Saudi Riyal", flag: "🇸🇦", rateInBdt: 32.65, change24h: "+0.05%" },
    { currencyCode: "AED", nameBn: "ইউএই দিরহাম", nameEn: "UAE Dirham", flag: "🇦🇪", rateInBdt: 33.35, change24h: "+0.02%" },
    { currencyCode: "MYR", nameBn: "মালয়েশিয়ান রিঙ্গিত", nameEn: "Malaysian Ringgit", flag: "🇲🇾", rateInBdt: 28.3, change24h: "+0.40%" },
    { currencyCode: "EUR", nameBn: "ইউরো", nameEn: "Euro", flag: "🇪🇺", rateInBdt: 132.8, change24h: "-0.20%" },
    { currencyCode: "GBP", nameBn: "ব্রিটিশ পাউন্ড", nameEn: "British Pound", flag: "🇬🇧", rateInBdt: 156.4, change24h: "+0.35%" },
    { currencyCode: "SGD", nameBn: "সিঙ্গাপুর ডলার", nameEn: "Singapore Dollar", flag: "🇸🇬", rateInBdt: 92.15, change24h: "+0.10%" },
    { currencyCode: "KWD", nameBn: "কুয়েতি দিনার", nameEn: "Kuwaiti Dinar", flag: "🇰🇼", rateInBdt: 398.5, change24h: "+0.08%" },
    { currencyCode: "QAR", nameBn: "কাতারি রিয়াল", nameEn: "Qatari Riyal", flag: "🇶🇦", rateInBdt: 33.6, change24h: "+0.01%" },
    { currencyCode: "INR", nameBn: "ভারতীয় রুপি", nameEn: "Indian Rupee", flag: "🇮🇳", rateInBdt: 1.44, change24h: "-0.05%" },
  ];

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 4000);

    const res = await fetch("https://open.er-api.com/v6/latest/USD", {
      signal: controller.signal,
      next: { revalidate: 3600 },
    });
    clearTimeout(timeout);

    if (!res.ok) return fallbackRates;

    const json = await res.json();
    const rates = json?.rates;
    if (!rates || !rates.BDT) return fallbackRates;

    const usdToBdt = rates.BDT;

    const calcBdt = (code: string, fallback: number) => {
      if (rates[code]) {
        return Math.round((usdToBdt / rates[code]) * 100) / 100;
      }
      return fallback;
    };

    return [
      { currencyCode: "USD", nameBn: "মার্কিন ডলার", nameEn: "US Dollar", flag: "🇺🇸", rateInBdt: Math.round(usdToBdt * 100) / 100, change24h: "+0.12%" },
      { currencyCode: "SAR", nameBn: "সৌদি রিয়াল", nameEn: "Saudi Riyal", flag: "🇸🇦", rateInBdt: calcBdt("SAR", 32.65), change24h: "+0.05%" },
      { currencyCode: "AED", nameBn: "ইউএই দিরহাম", nameEn: "UAE Dirham", flag: "🇦🇪", rateInBdt: calcBdt("AED", 33.35), change24h: "+0.02%" },
      { currencyCode: "MYR", nameBn: "মালয়েশিয়ান রিঙ্গিত", nameEn: "Malaysian Ringgit", flag: "🇲🇾", rateInBdt: calcBdt("MYR", 28.3), change24h: "+0.40%" },
      { currencyCode: "EUR", nameBn: "ইউরো", nameEn: "Euro", flag: "🇪🇺", rateInBdt: calcBdt("EUR", 132.8), change24h: "-0.18%" },
      { currencyCode: "GBP", nameBn: "ব্রিটিশ পাউন্ড", nameEn: "British Pound", flag: "🇬🇧", rateInBdt: calcBdt("GBP", 156.4), change24h: "+0.32%" },
      { currencyCode: "SGD", nameBn: "সিঙ্গাপুর ডলার", nameEn: "Singapore Dollar", flag: "🇸🇬", rateInBdt: calcBdt("SGD", 92.15), change24h: "+0.10%" },
      { currencyCode: "KWD", nameBn: "কুয়েতি দিনার", nameEn: "Kuwaiti Dinar", flag: "🇰🇼", rateInBdt: calcBdt("KWD", 398.5), change24h: "+0.08%" },
      { currencyCode: "QAR", nameBn: "কাতারি রিয়াল", nameEn: "Qatari Riyal", flag: "🇶🇦", rateInBdt: calcBdt("QAR", 33.6), change24h: "+0.01%" },
      { currencyCode: "INR", nameBn: "ভারতীয় রুপি", nameEn: "Indian Rupee", flag: "🇮🇳", rateInBdt: calcBdt("INR", 1.44), change24h: "-0.05%" },
    ];
  } catch (err) {
    console.warn("Forex API fetch failed, using fallback exchange rates:", err);
    return fallbackRates;
  }
}

// 5. Fetch Public Holidays
async function fetchPublicHolidays(): Promise<PublicHoliday[]> {
  const currentYear = new Date().getFullYear();
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 4000);

    const res = await fetch(`https://date.nager.at/api/v3/PublicHolidays/${currentYear}/BD`, {
      signal: controller.signal,
      next: { revalidate: 86400 },
    });
    clearTimeout(timeout);

    if (!res.ok) return calculateDaysRemaining(BANGLADESH_PUBLIC_HOLIDAYS_FALLBACK);

    const apiHolidays = await res.json();
    if (!Array.isArray(apiHolidays) || apiHolidays.length === 0) {
      return calculateDaysRemaining(BANGLADESH_PUBLIC_HOLIDAYS_FALLBACK);
    }

    const merged = BANGLADESH_PUBLIC_HOLIDAYS_FALLBACK.map((fb) => {
      const match = apiHolidays.find((ah: { date: string }) => ah.date === fb.date);
      if (match) {
        return {
          ...fb,
          nameEn: match.name || fb.nameEn,
        };
      }
      return fb;
    });

    return calculateDaysRemaining(merged);
  } catch (err) {
    console.warn("Public holidays API fetch failed, using fallback list:", err);
    return calculateDaysRemaining(BANGLADESH_PUBLIC_HOLIDAYS_FALLBACK);
  }
}

function calculateDaysRemaining(holidays: PublicHoliday[]): PublicHoliday[] {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const daysOfWeek = ["রবিবার", "সোমবার", "মঙ্গলবার", "বুধবার", "বৃহস্পতিবার", "শুক্রবার", "শনিবার"];

  const enriched = holidays.map((h) => {
    const holidayDate = new Date(h.date + "T00:00:00");
    const diffMs = holidayDate.getTime() - today.getTime();
    const days = Math.round(diffMs / (1000 * 60 * 60 * 24));
    const dayOfWeekBn = daysOfWeek[holidayDate.getDay()];
    const year = holidayDate.getFullYear();
    const dayIdx = holidayDate.getDay();
    const isLongWeekend =
      h.isLongWeekend !== undefined
        ? h.isLongWeekend
        : dayIdx === 4 || dayIdx === 0 || h.nameBn.includes("ঈদুল");

    return {
      ...h,
      year: h.year || year,
      dayOfWeekBn: h.dayOfWeekBn || dayOfWeekBn,
      daysRemaining: days >= 0 ? days : undefined,
      isUpcoming: days >= 0,
      isLongWeekend,
    };
  });

  const upcoming = enriched
    .filter((h) => h.isUpcoming)
    .sort((a, b) => (a.daysRemaining ?? 0) - (b.daysRemaining ?? 0));
  const past = enriched
    .filter((h) => !h.isUpcoming)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return [...upcoming, ...past];
}

// Main Aggregator function
export async function getBangladeshLiveInfo(): Promise<BdLiveInfoPayload> {
  const now = Date.now();
  if (cachedData && now - lastCacheTime < CACHE_TTL_MS) {
    return cachedData;
  }

  // Fetch all in parallel
  const [prayer, forex, holidays, ...cityWeathers] = await Promise.all([
    fetchPrayerTimes(),
    fetchForexRates(),
    fetchPublicHolidays(),
    ...BANGLADESH_CITIES_GEO.map((city) => fetchCityWeather(city)),
  ]);

  const dhakaWeather = cityWeathers.find((w) => w.cityId === "dhaka") || cityWeathers[0];

  cachedData = {
    lastUpdated: new Date().toISOString(),
    prayer,
    weather: cityWeathers,
    selectedCityWeather: dhakaWeather,
    currencies: forex,
    holidays,
    helplines: BANGLADESH_HELPLINES,
    fuelPrices: BANGLADESH_FUEL_PRICES,
  };
  lastCacheTime = now;

  return cachedData;
}
