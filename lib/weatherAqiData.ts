// lib/weatherAqiData.ts - Bangladesh City Air Quality Index (AQI), Weather & Waterlogging Alerts

export interface CityAqiWeather {
  cityId: string;
  cityNameBn: string;
  cityNameEn: string;
  aqiScore: number;
  aqiStatusBn: "ভালো (Good)" | "মাঝারি (Moderate)" | "সংবেদনশীলদের জন্য অস্বাস্থ্যকর (Unhealthy for Sensitive)" | "অস্বাস্থ্যকর (Unhealthy)" | "খুব অস্বাস্থ্যকর (Very Unhealthy)" | "বিপজ্জনক (Hazardous)";
  aqiColorClass: string;
  pm25Concentration: string; // e.g. "124 µg/m³"
  temperatureCelsius: number;
  feelsLikeCelsius: number;
  weatherConditionBn: string;
  humidityPercent: number;
  windSpeedKmph: number;
  uvIndex: number;
  healthAdvisoryBn: string;
  maskRecommended: boolean;
  outdoorExerciseSafe: boolean;
}

export interface WaterloggingHotspot {
  spotId: string;
  locationBn: string;
  areaBn: string;
  cityBn: string;
  waterLevelState: "স্বাভাবিক (ক্লিয়ার)" | "হালকা পানি জমেছে (Slow Traffic)" | "ভারী জলাবদ্ধতা (Submerged)";
  waterLevelColor: string;
  estimatedDrainageHoursBn: string;
  alternateBypassRouteBn: string;
}

export const BANGLADESH_CITIES_AQI: CityAqiWeather[] = [
  {
    cityId: "dhaka",
    cityNameBn: "ঢাকা",
    cityNameEn: "Dhaka",
    aqiScore: 218,
    aqiStatusBn: "খুব অস্বাস্থ্যকর (Very Unhealthy)",
    aqiColorClass: "bg-purple-500/15 text-purple-700 dark:text-purple-300 border-purple-300 dark:border-purple-800",
    pm25Concentration: "168.4 µg/m³",
    temperatureCelsius: 31,
    feelsLikeCelsius: 36,
    weatherConditionBn: "আংশিক মেঘলা ও আর্দ্র আবহাওয়া",
    humidityPercent: 74,
    windSpeedKmph: 8,
    uvIndex: 7,
    healthAdvisoryBn: "শিশু, বয়োবৃদ্ধ ও অ্যাজমা রোগীদের বাইরে যাওয়া পরিহার করার পরামর্শ। বাইরে বের হলে N95 বা সার্জিক্যাল মাস্ক পরিধান করুন।",
    maskRecommended: true,
    outdoorExerciseSafe: false,
  },
  {
    cityId: "chattogram",
    cityNameBn: "চট্টগ্রাম",
    cityNameEn: "Chattogram",
    aqiScore: 135,
    aqiStatusBn: "সংবেদনশীলদের জন্য অস্বাস্থ্যকর (Unhealthy for Sensitive)",
    aqiColorClass: "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-300 dark:border-amber-800",
    pm25Concentration: "49.2 µg/m³",
    temperatureCelsius: 30,
    feelsLikeCelsius: 34,
    weatherConditionBn: "সমুদ্র উপকূলীয় মিষ্টি বাতাস",
    humidityPercent: 80,
    windSpeedKmph: 14,
    uvIndex: 6,
    healthAdvisoryBn: "শ্বাসকষ্টে আক্রান্ত ব্যক্তিদের বাইরে দীর্ঘ সময় থাকা এড়িয়ে চলার পরামর্শ।",
    maskRecommended: true,
    outdoorExerciseSafe: true,
  },
  {
    cityId: "sylhet",
    cityNameBn: "সিলেট",
    cityNameEn: "Sylhet",
    aqiScore: 62,
    aqiStatusBn: "মাঝারি (Moderate)",
    aqiColorClass: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800",
    pm25Concentration: "17.5 µg/m³",
    temperatureCelsius: 28,
    feelsLikeCelsius: 31,
    weatherConditionBn: "হালকা শীতল বাতাস ও নির্মল আকাশ",
    humidityPercent: 82,
    windSpeedKmph: 10,
    uvIndex: 5,
    healthAdvisoryBn: "বাতাস তুলনামূলক বিশুদ্ধ। বাইরে স্বাভাবিক চলাফেরা ও ব্যায়ামের জন্য উপযোগী।",
    maskRecommended: false,
    outdoorExerciseSafe: true,
  },
  {
    cityId: "rajshahi",
    cityNameBn: "রাজশাহী",
    cityNameEn: "Rajshahi",
    aqiScore: 168,
    aqiStatusBn: "অস্বাস্থ্যকর (Unhealthy)",
    aqiColorClass: "bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-300 dark:border-rose-800",
    pm25Concentration: "88.6 µg/m³",
    temperatureCelsius: 33,
    feelsLikeCelsius: 37,
    weatherConditionBn: "শুষ্ক ও তীব্র রোদ",
    humidityPercent: 55,
    windSpeedKmph: 7,
    uvIndex: 8,
    healthAdvisoryBn: "ধুলোবালির কারণে মাস্ক ব্যবহার করুন। প্রচুর পানি পান করুন।",
    maskRecommended: true,
    outdoorExerciseSafe: false,
  },
  {
    cityId: "khulna",
    cityNameBn: "খুলনা",
    cityNameEn: "Khulna",
    aqiScore: 115,
    aqiStatusBn: "সংবেদনশীলদের জন্য অস্বাস্থ্যকর (Unhealthy for Sensitive)",
    aqiColorClass: "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-300 dark:border-amber-800",
    pm25Concentration: "41.0 µg/m³",
    temperatureCelsius: 31,
    feelsLikeCelsius: 35,
    weatherConditionBn: "আংশিক মেঘলা",
    humidityPercent: 78,
    windSpeedKmph: 11,
    uvIndex: 6,
    healthAdvisoryBn: "সংবেদনশীল ব্যক্তিরা দীর্ঘ সময় বাইরে শারীরিক পরিশ্রম সীমিত রাখুন।",
    maskRecommended: false,
    outdoorExerciseSafe: true,
  },
];

export const DHAKA_WATERLOGGING_HOTSPOTS: WaterloggingHotspot[] = [
  {
    spotId: "mirpur-10-kazipara",
    locationBn: "মিরপুর ১০ গোলচত্বর ও কাজীপাড়া রোকেয়া সরণি",
    areaBn: "মিরপুর",
    cityBn: "ঢাকা",
    waterLevelState: "স্বাভাবিক (ক্লিয়ার)",
    waterLevelColor: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
    estimatedDrainageHoursBn: "বর্তমানে কোনো পানি নেই, ড্রেনেজ স্বাভাবিক",
    alternateBypassRouteBn: "ভারী বৃষ্টির সময় বিকল্প: মিরপুর ১৪ বা শেওড়াপাড়া ভেতরের বাইপাস লেন।",
  },
  {
    spotId: "green-road-panthapath",
    locationBn: "গ্রীন রোড ও পান্থপথ সিগন্যাল",
    areaBn: "পান্থপথ",
    cityBn: "ঢাকা",
    waterLevelState: "স্বাভাবিক (ক্লিয়ার)",
    waterLevelColor: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
    estimatedDrainageHoursBn: "স্বাভাবিক অবস্থা",
    alternateBypassRouteBn: "বিকল্প: ধানমন্ডি মিরপুর রোড বা সোনারগাঁও সার্ক ফোয়ারা বাইপাস।",
  },
  {
    spotId: "shantinagar-mouchak",
    locationBn: "শান্তিনগর মোড় ও মালিবাগ-মৌচাক ক্রসিং",
    areaBn: "শান্তিনগর / মালিবাগ",
    cityBn: "ঢাকা",
    waterLevelState: "স্বাভাবিক (ক্লিয়ার)",
    waterLevelColor: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
    estimatedDrainageHoursBn: "মৌচাক ফ্লাইওভারের নিচ পরিষ্কার",
    alternateBypassRouteBn: "বিকল্প: মগবাজার-মৌচাক ফ্লাইওভারের ওপর দিয়ে যানজট এড়িয়ে চলুন।",
  },
  {
    spotId: "chittagong-agrabad-cda",
    locationBn: "আগ্রাবাদ সিডিএ আবাসিক এলাকা ও এক্সেস রোড",
    areaBn: "আগ্রাবাদ",
    cityBn: "চট্টগ্রাম",
    waterLevelState: "স্বাভাবিক (ক্লিয়ার)",
    waterLevelColor: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
    estimatedDrainageHoursBn: "জোয়ারের পানি নামার পর ড্রেনেজ সচল",
    alternateBypassRouteBn: "বিকল্প: আগ্রাবাদ বাণিজ্যিক পোর্ট কানেক্টিং রোড।",
  },
];
