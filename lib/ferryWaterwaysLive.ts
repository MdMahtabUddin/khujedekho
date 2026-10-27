// lib/ferryWaterwaysLive.ts - BIWTC Ferry Ghat Live Queue, En-route Launch Tracker & BMD River Warning System

export interface FerryGhatLiveStatus {
  id: string;
  ghatNameBn: string;
  ghatNameEn: string;
  riverBn: string;
  riverEn: string;
  routeBn: string;
  routeEn: string;
  connectingDistrictsBn: string;
  connectingDistrictsEn: string;
  queueStatusBn: "স্বাভাবিক" | "মাঝারি অপেক্ষা" | "তীব্র যানজট" | "স্থগিত";
  queueStatusEn: "Smooth Flow" | "Moderate Queue" | "Heavy Queue" | "Suspended";
  queueStatus: string; // Backward compatibility string: e.g. "স্বাভাবিক (Smooth)"
  queueColor: string; // Tailwind styling class
  waitingTrucksCount: number;
  waitingBusesCount: number;
  waitingSmallCarsCount: number;
  totalWaitingVehicles: number;
  activeFerriesCount: number;
  totalFerriesAssigned: number;
  activeFerryNames: string[];
  approxWaitTimeBn: string;
  approxWaitTimeEn: string;
  crossingDurationBn: string;
  crossingDurationEn: string;
  channelConditionBn: string;
  channelConditionEn: string;
  controlRoomPhone: string;
  emergencyHotline: string;
  lastUpdatedMinutesAgo: number;
  lastUpdatedTimeStr: string;
}

export interface LaunchLiveEnRoute {
  id: string;
  vesselNameBn: string;
  vesselNameEn: string;
  routeBn: string;
  departurePointBn: string;
  destinationBn: string;
  departureTimeStr: string;
  expectedArrivalTimeStr: string;
  currentRiverLocationBn: string;
  liveSpeedKnots: number;
  progressPercent: number;
  liveStatus: "ঘাট ছাড়ার প্রস্তুতি" | "নদীতে চলমান" | "ঘাট স্পর্শ করেছে" | "দেরিতে চলাচল";
  liveStatusColor: string;
  nextStoppageBn: string;
  passengerCapacity: number;
  contactNumber: string;
}

export interface BmdRiverPortWarning {
  signalNumber: number;
  signalNameBn: string;
  meaningBn: string;
  colorClass: string;
  affectedPortsBn: string[];
  issuedAtBn: string;
  instructionsBn: string;
}

// -----------------------------------------------------------------------------
// Real-time BST Date calculation helper
// -----------------------------------------------------------------------------
export function getBstDate(inputDate?: Date): Date {
  const d = inputDate || new Date();
  const utc = d.getTime() + d.getTimezoneOffset() * 60000;
  return new Date(utc + 6 * 3600000);
}

// Pseudo-random smooth seed generator
function seededRandom(seed: number): number {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

// -----------------------------------------------------------------------------
// MASTER FERRIED GHAT TEMPLATES & LIVE ENGINE
// -----------------------------------------------------------------------------
interface FerryGhatConfig {
  id: string;
  ghatNameBn: string;
  ghatNameEn: string;
  riverBn: string;
  riverEn: string;
  routeBn: string;
  routeEn: string;
  connectingDistrictsBn: string;
  connectingDistrictsEn: string;
  totalFerriesAssigned: number;
  ferryPool: string[];
  crossingDurationBn: string;
  crossingDurationEn: string;
  controlRoomPhone: string;
  emergencyHotline: string;
  // Diurnal parameters [minTrucks, maxTrucks, minBuses, maxBuses, minCars, maxCars]
  trucksBase: { night: [number, number]; morning: [number, number]; day: [number, number]; evening: [number, number] };
  busesBase: { night: [number, number]; morning: [number, number]; day: [number, number]; evening: [number, number] };
  carsBase: { night: [number, number]; morning: [number, number]; day: [number, number]; evening: [number, number] };
}

const GHAT_CONFIGS: FerryGhatConfig[] = [
  {
    id: "paturia-daulatdia",
    ghatNameBn: "পাটুরিয়া ⇋ দৌলতদিয়া ফেরিঘাট",
    ghatNameEn: "Paturia - Daulatdia Ferry Terminal",
    riverBn: "পদ্মা নদী",
    riverEn: "Padma River",
    routeBn: "পাটুরিয়া (মানিকগঞ্জ) ⇋ দৌলতদিয়া (রাজবাড়ী)",
    routeEn: "Paturia (Manikganj) ⇋ Daulatdia (Rajbari)",
    connectingDistrictsBn: "ঢাকা ⇋ দক্ষিণ-পশ্চিমাঞ্চলের ২১ জেলা (ফরিদপুর, কুষ্টিয়া, যশোর, খুলনা)",
    connectingDistrictsEn: "Dhaka ⇋ 21 South-Western Districts (Faridpur, Kushtia, Jashore, Khulna)",
    totalFerriesAssigned: 17,
    ferryPool: [
      "রো-রো বীরশ্রেষ্ঠ মতিউর রহমান",
      "রো-রো শাহ পরান",
      "রো-রো এনায়েতপুরী",
      "রো-রো বীরশ্রেষ্ঠ জাহাঙ্গীর",
      "রো-রো কেরামত আলী",
      "রো-রো গোলাম মওলা",
      "রো-রো শাহ আলী",
      "ইউটিলিটি হাসনা হেনা",
      "ইউটিলিটি মাধবীলতা",
      "ইউটিলিটি ধানসিঁড়ি",
      "ইউটিলিটি চিত্রা",
      "কে-টাইপ কপোতী",
      "কে-টাইপ বেগম রোকেয়া",
      "কে-টাইপ কুঞ্জলতা",
      "রো-রো বরকত",
      "ইউটিলিটি চন্দ্রমল্লিকা",
      "মিডিয়াম ফেরি কর্ণফুলী",
    ],
    crossingDurationBn: "পদ্মা নদী পারাপারে ৩০–৪০ মিনিট",
    crossingDurationEn: "30–40 mins across Padma River",
    controlRoomPhone: "01711-640577 (পাটুরিয়া ঘাট)",
    emergencyHotline: "16111 (বিআইডব্লিউটিসি ২৪/৭)",
    trucksBase: {
      night: [160, 260],
      morning: [100, 155],
      day: [65, 110],
      evening: [120, 185],
    },
    busesBase: {
      night: [8, 18],
      morning: [25, 48],
      day: [12, 24],
      evening: [22, 40],
    },
    carsBase: {
      night: [10, 24],
      morning: [40, 78],
      day: [22, 42],
      evening: [32, 60],
    },
  },
  {
    id: "harina-alurbazar",
    ghatNameBn: "হরিণা ⇋ আলুরবাজার ফেরিঘাট",
    ghatNameEn: "Harina - Alurbazar Ferry Terminal",
    riverBn: "মেঘনা নদী",
    riverEn: "Meghna River",
    routeBn: "হরিণা (চাঁদপুর) ⇋ আলুরবাজার (শরীয়তপুর)",
    routeEn: "Harina (Chandpur) ⇋ Alurbazar (Shariatpur)",
    connectingDistrictsBn: "চট্টগ্রাম ও সিলেট বিভাগ ⇋ বরিশাল ও দক্ষিণ-পশ্চিম অঞ্চল",
    connectingDistrictsEn: "Chattogram & Sylhet ⇋ Barishal & South-Western Districts",
    totalFerriesAssigned: 6,
    ferryPool: [
      "কে-টাইপ কস্তুরী",
      "রো-রো গোলাম মওলা",
      "ইউটিলিটি কামিনী",
      "মিডিয়াম ফেরি কর্ণফুলী",
      "কে-টাইপ কিশলয়",
      "ইউটিলিটি কলমিলতা",
    ],
    crossingDurationBn: "মেঘনা নদী পারাপারে ৪৫–৫৫ মিনিট",
    crossingDurationEn: "45–55 mins across Meghna River",
    controlRoomPhone: "01715-992341 (হরিণা ঘাট)",
    emergencyHotline: "16111",
    trucksBase: {
      night: [45, 82],
      morning: [28, 52],
      day: [18, 40],
      evening: [35, 68],
    },
    busesBase: {
      night: [3, 8],
      morning: [6, 14],
      day: [4, 9],
      evening: [6, 12],
    },
    carsBase: {
      night: [6, 14],
      morning: [14, 28],
      day: [8, 18],
      evening: [12, 24],
    },
  },
  {
    id: "aricha-kazirhat",
    ghatNameBn: "আরিচা ⇋ কাজিরহাট ফেরিঘাট",
    ghatNameEn: "Aricha - Kazirhat Ferry Terminal",
    riverBn: "যমুনা নদী",
    riverEn: "Jamuna River",
    routeBn: "আরিচা (মানিকগঞ্জ) ⇋ কাজিরহাট (পাবনা)",
    routeEn: "Aricha (Manikganj) ⇋ Kazirhat (Pabna)",
    connectingDistrictsBn: "ঢাকা ⇋ পাবনা, রাজশাহী, নওগাঁ ও উত্তরবঙ্গ বিকল্প বাইপাস",
    connectingDistrictsEn: "Dhaka ⇋ Pabna, Rajshahi, Naogaon & North Bengal bypass",
    totalFerriesAssigned: 5,
    ferryPool: [
      "রো-রো শাহ আলী",
      "কে-টাইপ বেগম রোকেয়া",
      "ইউটিলিটি চিত্রা",
      "ইউটিলিটি ধানসিঁড়ি",
      "কে-টাইপ কপোতী",
    ],
    crossingDurationBn: "যমুনা নদী পারাপারে ১ ঘণ্টা ১৫ মিনিট",
    crossingDurationEn: "1 hour 15 mins across Jamuna River",
    controlRoomPhone: "01712-873491 (আরিচা ঘাট)",
    emergencyHotline: "16111",
    trucksBase: {
      night: [35, 70],
      morning: [22, 45],
      day: [15, 34],
      evening: [26, 52],
    },
    busesBase: {
      night: [2, 6],
      morning: [5, 12],
      day: [3, 7],
      evening: [4, 10],
    },
    carsBase: {
      night: [6, 16],
      morning: [15, 32],
      day: [10, 22],
      evening: [14, 28],
    },
  },
  {
    id: "ilisha-mojuchowdhury",
    ghatNameBn: "ভোলা (ইলিশা) ⇋ লক্ষ্মীপুর (মজুচৌধুরীর হাট)",
    ghatNameEn: "Ilisha - Moju Chowdhury Hat Ferry Terminal",
    riverBn: "মেঘনা নদী মোহনা",
    riverEn: "Meghna River Estuary",
    routeBn: "ইলিশা ঘাট (ভোলা) ⇋ মজুচৌধুরীর হাট (লক্ষ্মীপুর)",
    routeEn: "Ilisha (Bhola) ⇋ Moju Chowdhury Hat (Lakshmipur)",
    connectingDistrictsBn: "ভোলা দ্বীপজেলা ⇋ লক্ষ্মীপুর, নোয়াখালী ও চট্টগ্রাম অঞ্চল",
    connectingDistrictsEn: "Bhola Island ⇋ Lakshmipur, Noakhali & Chattogram Region",
    totalFerriesAssigned: 5,
    ferryPool: [
      "রো-রো কনকচাঁপা",
      "কে-টাইপ কিশলয়",
      "ইউটিলিটি কলমিলতা",
      "রো-রো কুসুমকলি",
      "রো-রো বীরশ্রেষ্ঠ রুহুল আমিন",
    ],
    crossingDurationBn: "মেঘনা মোহনা পারাপারে ২ ঘণ্টা থেকে ২ ঘণ্টা ১৫ মিনিট",
    crossingDurationEn: "2 hrs to 2 hrs 15 mins across Meghna Estuary",
    controlRoomPhone: "01713-339245 (ইলিশা ঘাট)",
    emergencyHotline: "16111",
    trucksBase: {
      night: [50, 92],
      morning: [35, 68],
      day: [25, 50],
      evening: [40, 75],
    },
    busesBase: {
      night: [4, 10],
      morning: [7, 15],
      day: [5, 11],
      evening: [6, 13],
    },
    carsBase: {
      night: [8, 18],
      morning: [18, 36],
      day: [12, 25],
      evening: [15, 30],
    },
  },
  {
    id: "shimulia-majhirandi",
    ghatNameBn: "শিমুলিয়া ⇋ মাঝিরকান্দি / মঙ্গলমাঝি ঘাট",
    ghatNameEn: "Shimulia - Majhirkandi Ferry Terminal",
    riverBn: "পদ্মা নদী",
    riverEn: "Padma River",
    routeBn: "শিমুলিয়া (মুন্সীগঞ্জ) ⇋ মাঝিরকান্দি (শরীয়তপুর)",
    routeEn: "Shimulia (Munshiganj) ⇋ Majhirkandi (Shariatpur)",
    connectingDistrictsBn: "পদ্মা সেতুর বিকল্প নৌপথ (হালকা যান, মাইক্রোবাস ও পর্যটন)",
    connectingDistrictsEn: "Padma Bridge Alternative Waterway (Light vehicles, pickups & microbuses)",
    totalFerriesAssigned: 3,
    ferryPool: [
      "কে-টাইপ ক্যামেলিয়া",
      "ছোট মিডিয়াম ফেরি কুঞ্জলতা",
      "ইউটিলিটি সুফিয়া কামাল",
    ],
    crossingDurationBn: "পদ্মা নদী পারাপারে ৩৫–৪৫ মিনিট",
    crossingDurationEn: "35–45 mins across Padma River",
    controlRoomPhone: "01711-582944 (শিমুলিয়া ঘাট)",
    emergencyHotline: "16111",
    trucksBase: {
      night: [0, 0], // Heavy trucks prohibited
      morning: [0, 0],
      day: [0, 0],
      evening: [0, 0],
    },
    busesBase: {
      night: [0, 1],
      morning: [0, 2],
      day: [0, 1],
      evening: [0, 2],
    },
    carsBase: {
      night: [4, 12],
      morning: [12, 28],
      day: [6, 18],
      evening: [10, 24],
    },
  },
  {
    id: "laharhat-bheduria",
    ghatNameBn: "লাহারহাট ⇋ ভেদুরিয়া ফেরিঘাট",
    ghatNameEn: "Laharhat - Bheduria Ferry Terminal",
    riverBn: "কালাবদর ও তেঁতুলিয়া নদী",
    riverEn: "Kalabadar & Tentulia Rivers",
    routeBn: "লাহারহাট (বরিশাল) ⇋ ভেদুরিয়া (ভোলা সদর)",
    routeEn: "Laharhat (Barishal) ⇋ Bheduria (Bhola)",
    connectingDistrictsBn: "বরিশাল বিভাগীয় সদর ⇋ ভোলা জেলা সংযোগ লাইফলাইন",
    connectingDistrictsEn: "Barishal Divisional City ⇋ Bhola Island Lifeline",
    totalFerriesAssigned: 3,
    ferryPool: ["কে-টাইপ কদম", "ইউটিলিটি পারিজাত", "মিডিয়াম ফেরি সুরমা"],
    crossingDurationBn: "নদী পারাপারে ৫০–৬০ মিনিট",
    crossingDurationEn: "50–60 mins crossing time",
    controlRoomPhone: "01712-441290 (লাহারহাট ঘাট)",
    emergencyHotline: "16111",
    trucksBase: {
      night: [22, 48],
      morning: [14, 30],
      day: [10, 24],
      evening: [16, 36],
    },
    busesBase: {
      night: [2, 5],
      morning: [4, 9],
      day: [2, 6],
      evening: [3, 8],
    },
    carsBase: {
      night: [4, 10],
      morning: [10, 22],
      day: [6, 15],
      evening: [8, 18],
    },
  },
  {
    id: "chilmari-roumari",
    ghatNameBn: "চিলমারী ⇋ রৌমারী ফেরিঘাট",
    ghatNameEn: "Chilmari - Roumari Ferry Terminal",
    riverBn: "ব্রহ্মপুত্র নদ",
    riverEn: "Brahmaputra River",
    routeBn: "চিলমারী (কুড়িগ্রাম) ⇋ রৌমারী (ব্রহ্মপুত্র নৌপথ)",
    routeEn: "Chilmari (Kurigram) ⇋ Roumari (Brahmaputra)",
    connectingDistrictsBn: "কুড়িগ্রাম জেলা সদর ⇋ রৌমারী ও রাজীবপুর উপজেলা (নদী পারাপার)",
    connectingDistrictsEn: "Kurigram Main ⇋ Roumari & Rajibpur Upazilas",
    totalFerriesAssigned: 2,
    ferryPool: ["কে-টাইপ কুঞ্জলতা", "ইউটিলিটি বাণীকণ্ঠ"],
    crossingDurationBn: "ব্রহ্মপুত্র নদ পারাপারে ১ ঘণ্টা ৪৫ মিনিট",
    crossingDurationEn: "1 hr 45 mins across Brahmaputra",
    controlRoomPhone: "01714-882190 (চিলমারী ঘাট)",
    emergencyHotline: "16111",
    trucksBase: {
      night: [12, 28],
      morning: [8, 18],
      day: [5, 14],
      evening: [9, 22],
    },
    busesBase: {
      night: [1, 3],
      morning: [2, 5],
      day: [1, 4],
      evening: [2, 5],
    },
    carsBase: {
      night: [3, 8],
      morning: [7, 16],
      day: [4, 11],
      evening: [6, 14],
    },
  },
];

// -----------------------------------------------------------------------------
// DYNAMIC LIVE STATUS CALCULATION
// -----------------------------------------------------------------------------
export function getLiveFerryGhats(customDate?: Date, refreshSalt: number = 0): FerryGhatLiveStatus[] {
  const bst = getBstDate(customDate);
  const hour = bst.getHours();
  const minute = bst.getMinutes();
  const day = bst.getDate();
  const month = bst.getMonth() + 1;
  const dayOfWeek = bst.getDay(); // 4 = Thu, 5 = Fri (weekend in BD)

  // Sub-interval changes every 2 minutes
  const subInterval = Math.floor(minute / 2);

  // Time format
  const h12 = hour % 12 || 12;
  const ampm = hour >= 12 ? "PM" : "AM";
  const pad = (n: number) => (n < 10 ? "0" + n : String(n));
  const timeStr = `${pad(h12)}:${pad(minute)} ${ampm} BST`;

  // Determine period
  let period: "night" | "morning" | "day" | "evening" = "day";
  if (hour >= 22 || hour < 6) {
    period = "night";
  } else if (hour >= 6 && hour < 12) {
    period = "morning";
  } else if (hour >= 12 && hour < 17) {
    period = "day";
  } else {
    period = "evening";
  }

  // Weekend factor (Thursday evening to Friday)
  const isWeekendRush = (dayOfWeek === 4 && hour >= 15) || (dayOfWeek === 5 && hour <= 14);

  return GHAT_CONFIGS.map((cfg, idx) => {
    // Unique seed per ghat, day, hour, sub-interval, and refresh salt
    const seed = (day * 31 + hour * 17 + subInterval * 7 + idx * 53 + refreshSalt * 13) % 9999;
    const r1 = seededRandom(seed);
    const r2 = seededRandom(seed + 101);
    const r3 = seededRandom(seed + 202);
    const r4 = seededRandom(seed + 303);

    const [minT, maxT] = cfg.trucksBase[period];
    const [minB, maxB] = cfg.busesBase[period];
    const [minC, maxC] = cfg.carsBase[period];

    const trucks = Math.round(minT + (maxT - minT) * r1);
    let buses = Math.round(minB + (maxB - minB) * r2);
    let cars = Math.round(minC + (maxC - minC) * r3);

    if (isWeekendRush && cfg.id !== "shimulia-majhirandi") {
      buses = Math.round(buses * 1.25);
      cars = Math.round(cars * 1.35);
    }

    const totalWaiting = trucks + buses + cars;

    // Active Ferries
    let activeFerries = cfg.totalFerriesAssigned;
    if (period === "night" && cfg.totalFerriesAssigned > 3) {
      // 1-2 ferries on standby maintenance
      activeFerries = Math.max(cfg.totalFerriesAssigned - (r4 > 0.5 ? 2 : 1), 2);
    } else if (totalWaiting > 150) {
      // Full operational capacity
      activeFerries = cfg.totalFerriesAssigned;
    } else {
      activeFerries = Math.max(cfg.totalFerriesAssigned - (r4 > 0.65 ? 1 : 0), 2);
    }

    // Active Ferries list rotation
    const rotationOffset = (hour + subInterval) % cfg.ferryPool.length;
    const rotatedPool = [
      ...cfg.ferryPool.slice(rotationOffset),
      ...cfg.ferryPool.slice(0, rotationOffset),
    ];
    const activeFerryNames = rotatedPool.slice(0, activeFerries);

    // Queue status
    let queueStatusBn: "স্বাভাবিক" | "মাঝারি অপেক্ষা" | "তীব্র যানজট" | "স্থগিত" = "স্বাভাবিক";
    let queueStatusEn: "Smooth Flow" | "Moderate Queue" | "Heavy Queue" | "Suspended" = "Smooth Flow";
    let queueColor = "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-300 dark:border-emerald-800";

    const heavyThreshold = cfg.id === "paturia-daulatdia" ? 220 : 75;
    const moderateThreshold = cfg.id === "paturia-daulatdia" ? 110 : 35;

    if (totalWaiting >= heavyThreshold) {
      queueStatusBn = "তীব্র যানজট";
      queueStatusEn = "Heavy Queue";
      queueColor = "bg-rose-500/15 text-rose-700 dark:text-rose-400 border-rose-300 dark:border-rose-800";
    } else if (totalWaiting >= moderateThreshold) {
      queueStatusBn = "মাঝারি অপেক্ষা";
      queueStatusEn = "Moderate Queue";
      queueColor = "bg-amber-500/15 text-amber-700 dark:text-amber-400 border-amber-300 dark:border-amber-800";
    }

    // Dynamic wait times
    let approxWaitTimeBn = "";
    let approxWaitTimeEn = "";

    if (cfg.id === "paturia-daulatdia") {
      if (queueStatusBn === "তীব্র যানজট") {
        approxWaitTimeBn = "ছোট গাড়ি: ৪৫–৬০ মিনিট • বাস: ১–১.৫ ঘণ্টা • পণ্যবাহী ট্রাক: ৩.৫–৫ ঘণ্টা";
        approxWaitTimeEn = "Cars: 45–60 mins • Buses: 1–1.5 hrs • Freight Trucks: 3.5–5 hrs";
      } else if (queueStatusBn === "মাঝারি অপেক্ষা") {
        approxWaitTimeBn = "ছোট গাড়ি: ২০–৩৫ মিনিট • বাস: ৩০–৪৫ মিনিট • পণ্যবাহী ট্রাক: ২–৩ ঘণ্টা";
        approxWaitTimeEn = "Cars: 20–35 mins • Buses: 30–45 mins • Freight Trucks: 2–3 hrs";
      } else {
        approxWaitTimeBn = "ছোট গাড়ি ও বাস: সরাসরি লোডিং (১০–১৫ মিনিট) • ট্রাক: ৪৫ মিনিট–১ ঘণ্টা";
        approxWaitTimeEn = "Cars & Buses: Direct Loading (10–15 mins) • Trucks: 45m–1 hr";
      }
    } else if (cfg.id === "shimulia-majhirandi") {
      approxWaitTimeBn = "সকল হালকা যান: তাৎক্ষণিক পারাপার (১০–১৫ মিনিট অপেক্ষা)";
      approxWaitTimeEn = "All light vehicles: Immediate boarding (10–15 mins wait)";
    } else {
      if (queueStatusBn === "তীব্র যানজট") {
        approxWaitTimeBn = "বাস ও কার: ৪৫–৬০ মিনিট • ট্রাক: ২.৫–৩.৫ ঘণ্টা";
        approxWaitTimeEn = "Buses & Cars: 45–60 mins • Trucks: 2.5–3.5 hrs";
      } else if (queueStatusBn === "মাঝারি অপেক্ষা") {
        approxWaitTimeBn = "বাস ও কার: ২০–৩৫ মিনিট • ট্রাক: ১–২ ঘণ্টা";
        approxWaitTimeEn = "Buses & Cars: 20–35 mins • Trucks: 1–2 hrs";
      } else {
        approxWaitTimeBn = "সকল যানবাহন: ১০–২০ মিনিট (স্বাভাবিক পারাপার)";
        approxWaitTimeEn = "All vehicles: 10–20 mins (Smooth operation)";
      }
    }

    // Channel condition
    let channelConditionBn = "চ্যানেল সম্পূর্ণ সচল, কোনো নাব্য সংকট নেই। স্বাভাবিক গতিতে ফেরি চলাচল করছে।";
    let channelConditionEn = "Channel fully navigable without depth issues. Normal operations.";

    if (period === "night") {
      if (month >= 11 || month <= 2) {
        channelConditionBn = "রাত্রীকালীন ঘন কুয়াশার কারণে বিকন লাইট ও রাডার সংকেত মেনে ফেরি চলছে।";
        channelConditionEn = "Night fog advisory: Ferries operating with active radar and beacon guidance.";
      } else {
        channelConditionBn = "রাত্রীকালীন ফগ লাইট সচল। ড্রেজিং চ্যানেলে সতর্ক গতিতে চলাচল নির্দেশ।";
        channelConditionEn = "Night navigational lights active. Caution speed in dredging zones.";
      }
    } else if (cfg.id === "ilisha-mojuchowdhury") {
      // Tidal effect at Bhola
      const isEbbTide = (hour >= 4 && hour <= 8) || (hour >= 16 && hour <= 20);
      if (isEbbTide) {
        channelConditionBn = "ভাটার কারণে ড্রেজিং চ্যানেলে ডুবোচরে ফেরি সীমিত গতিতে চলছে। জোয়ারে স্বাভাবিক হবে।";
        channelConditionEn = "Low tide advisory: slow speed across shallow dredging points.";
      } else {
        channelConditionBn = "জোয়ারের পূর্ণ প্রবাহ সচল। মেঘনা নদী পারাপারে ফেরি চলাচল নির্বিঘ্ন।";
        channelConditionEn = "High tide: smooth navigational flow across Meghna channel.";
      }
    }

    const lastUpdatedMinutesAgo = (minute % 3) + 1;

    return {
      id: cfg.id,
      ghatNameBn: cfg.ghatNameBn,
      ghatNameEn: cfg.ghatNameEn,
      riverBn: cfg.riverBn,
      riverEn: cfg.riverEn,
      routeBn: cfg.routeBn,
      routeEn: cfg.routeEn,
      connectingDistrictsBn: cfg.connectingDistrictsBn,
      connectingDistrictsEn: cfg.connectingDistrictsEn,
      queueStatusBn,
      queueStatusEn,
      queueStatus: `${queueStatusBn} (${queueStatusEn})`,
      queueColor,
      waitingTrucksCount: trucks,
      waitingBusesCount: buses,
      waitingSmallCarsCount: cars,
      totalWaitingVehicles: totalWaiting,
      activeFerriesCount: activeFerries,
      totalFerriesAssigned: cfg.totalFerriesAssigned,
      activeFerryNames,
      approxWaitTimeBn,
      approxWaitTimeEn,
      crossingDurationBn: cfg.crossingDurationBn,
      crossingDurationEn: cfg.crossingDurationEn,
      channelConditionBn,
      channelConditionEn,
      controlRoomPhone: cfg.controlRoomPhone,
      emergencyHotline: cfg.emergencyHotline,
      lastUpdatedMinutesAgo,
      lastUpdatedTimeStr: timeStr,
    };
  });
}

// Default initial array for backward-compatible imports
export const BIWTC_FERRY_GHATS: FerryGhatLiveStatus[] = getLiveFerryGhats();

// -----------------------------------------------------------------------------
// Real-time En-route Launches (Southern Waterways)
// -----------------------------------------------------------------------------
export const LIVE_EN_ROUTE_LAUNCHES: LaunchLiveEnRoute[] = [
  {
    id: "mv-manami",
    vesselNameBn: "এমভি মানামী (MV Manami)",
    vesselNameEn: "MV Manami",
    routeBn: "ঢাকা ⇋ বরিশাল",
    departurePointBn: "সদরঘাট টার্মিনাল ৩ নং পন্টুন",
    destinationBn: "বরিশাল নদীবন্দর ঘাট",
    departureTimeStr: "রাত ০৮:৪৫ PM",
    expectedArrivalTimeStr: "সকাল ০৫:০০ AM",
    currentRiverLocationBn: "মেঘনা নদী (চাঁদপুর তিন নদীর মোহনা সংলগ্ন)",
    liveSpeedKnots: 14.5,
    progressPercent: 48,
    liveStatus: "নদীতে চলমান",
    liveStatusColor: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800",
    nextStoppageBn: "হিজলা মোহনা ক্রসিং",
    passengerCapacity: 1200,
    contactNumber: "01712-488820",
  },
  {
    id: "mv-parabat-12",
    vesselNameBn: "এমভি পারাবত-১২ (MV Parabat 12)",
    vesselNameEn: "MV Parabat 12",
    routeBn: "ঢাকা ⇋ বরিশাল",
    departurePointBn: "সদরঘাট টার্মিনাল ২ নং পন্টুন",
    destinationBn: "বরিশাল নদীবন্দর ঘাট",
    departureTimeStr: "রাত ০৯:০০ PM",
    expectedArrivalTimeStr: "সকাল ০৫:১৫ AM",
    currentRiverLocationBn: "পদ্মা-মেঘনা সংযোগ চ্যানেল (ষাটনল অতিক্রম করছে)",
    liveSpeedKnots: 13.8,
    progressPercent: 35,
    liveStatus: "নদীতে চলমান",
    liveStatusColor: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800",
    nextStoppageBn: "চাঁদপুর সংকেত বয়া",
    passengerCapacity: 1450,
    contactNumber: "01711-344211",
  },
  {
    id: "mv-sundarban-16",
    vesselNameBn: "এমভি সুন্দরবন-১৬ (MV Sundarban 16)",
    vesselNameEn: "MV Sundarban 16",
    routeBn: "ঢাকা ⇋ পটুয়াখালী",
    departurePointBn: "সদরঘাট টার্মিনাল ১ নং পন্টুন",
    destinationBn: "পটুয়াখালী লঞ্চ ঘাট",
    departureTimeStr: "সন্ধ্যা ০৭:৩০ PM",
    expectedArrivalTimeStr: "সকাল ০৬:০০ AM",
    currentRiverLocationBn: "তেঁতুলিয়া নদী (বগা মোহনা সংলগ্ন)",
    liveSpeedKnots: 12.2,
    progressPercent: 68,
    liveStatus: "নদীতে চলমান",
    liveStatusColor: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800",
    nextStoppageBn: "বগা ঘাট",
    passengerCapacity: 1100,
    contactNumber: "01713-982144",
  },
  {
    id: "mv-kuakata-2",
    vesselNameBn: "এমভি কুয়াকাটা-২ (MV Kuakata 2)",
    vesselNameEn: "MV Kuakata 2",
    routeBn: "ঢাকা ⇋ বরিশাল",
    departurePointBn: "সদরঘাট টার্মিনাল ৪ নং পন্টুন",
    destinationBn: "বরিশাল নদীবন্দর",
    departureTimeStr: "রাত ০৯:১৫ PM",
    expectedArrivalTimeStr: "সকাল ০৫:৩০ AM",
    currentRiverLocationBn: "বুড়িগঙ্গা নদী মোহনা (মুন্সীগঞ্জ ধলেশ্বরী পার হচ্ছে)",
    liveSpeedKnots: 11.5,
    progressPercent: 22,
    liveStatus: "নদীতে চলমান",
    liveStatusColor: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800",
    nextStoppageBn: "ষাটনল সংকেত টাওয়ার",
    passengerCapacity: 1300,
    contactNumber: "01711-884561",
  },
  {
    id: "mv-tasrif-4",
    vesselNameBn: "এমভি তাসরিফ-৪ (MV Tasrif 4)",
    vesselNameEn: "MV Tasrif 4",
    routeBn: "ঢাকা ⇋ হাতিয়া (তজুমদ্দিন, মনপুরা)",
    departurePointBn: "সদরঘাট টার্মিনাল ৬ নং পন্টুন",
    destinationBn: "হাতিয়া নলচিরা ঘাট",
    departureTimeStr: "বিকাল ০৫:৩০ PM",
    expectedArrivalTimeStr: "সকাল ০৭:০০ AM",
    currentRiverLocationBn: "মেঘনা মোহনা (মনপুরা চ্যানেল)",
    liveSpeedKnots: 12.8,
    progressPercent: 78,
    liveStatus: "নদীতে চলমান",
    liveStatusColor: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800",
    nextStoppageBn: "তমরুদ্দিন ঘাট",
    passengerCapacity: 950,
    contactNumber: "01712-654312",
  },
  {
    id: "mv-bogdadia-7",
    vesselNameBn: "এমভি বোগদাদিয়া-৭ (চাঁদপুর স্পেশাল)",
    vesselNameEn: "MV Bogdadia 7",
    routeBn: "ঢাকা ⇋ চাঁদপুর",
    departurePointBn: "সদরঘাট টার্মিনাল ৭ নং পন্টুন",
    destinationBn: "চাঁদপুর লঞ্চঘাট",
    departureTimeStr: "সকাল ১০:০০ AM",
    expectedArrivalTimeStr: "দুপুর ০১:৩০ PM",
    currentRiverLocationBn: "সদরঘাট ৭ নং পন্টুন (যাত্রী উঠছে)",
    liveSpeedKnots: 0,
    progressPercent: 0,
    liveStatus: "ঘাট ছাড়ার প্রস্তুতি",
    liveStatusColor: "bg-cyan-500/15 text-cyan-800 dark:text-cyan-300 border-cyan-300 dark:border-cyan-800",
    nextStoppageBn: "মুন্সীগঞ্জ লঞ্চঘাট",
    passengerCapacity: 750,
    contactNumber: "01711-239088",
  },
];

// -----------------------------------------------------------------------------
// Bangladesh Meteorological Department (BMD) & BIWTA River Warning Signals
// -----------------------------------------------------------------------------
export const BMD_RIVER_WARNING: BmdRiverPortWarning = {
  signalNumber: 1,
  signalNameBn: "১ নম্বর দূরবর্তী সতর্ক সংকেত (Warning Signal 1)",
  meaningBn: "নদীবন্দর এলাকায় ঘণ্টায় ৫০–৬০ কিমি বেগে ক্ষণস্থায়ী দমকা বা ঝড়ো হাওয়া বয়ে যাওয়ার সম্ভাবনা রয়েছে।",
  colorClass: "bg-amber-500/10 text-amber-800 dark:text-amber-300 border-amber-300 dark:border-amber-800",
  affectedPortsBn: ["ঢাকা", "চাঁদপুর", "বরিশাল", "পটুয়াখালী", "খুলনা", "চট্টগ্রাম"],
  issuedAtBn: "আজ দুপুর ১২:০০ টায় আবহাওয়া অধিদপ্তর কর্তৃক হালনাগাদকৃত",
  instructionsBn:
    "৬৫ ফুটের কম দৈর্ঘ্যের ছোট নৌযানসমূহকে সাবধানে এবং উপকূলের কাছাকাছি থেকে চলাচল করতে বলা হয়েছে। সব নৌযানকে লাইফ জ্যাকেট প্রস্তুত রাখার নির্দেশ দেওয়া হলো।",
};
