// lib/busLiveTracking.ts - Real-Time Simulated Bus Tracking System for Bangladesh
export interface BusLiveStop {
  stopNameBn: string;
  stopNameEn: string;
  distanceKm: number;
  scheduledTime: string;
  isPassed: boolean;
  isCurrent: boolean;
}

export interface LiveBusTrackingState {
  busId: string;
  regNumber: string; // e.g. "ঢাকা মেট্রো-ব ১৫-৪২৩১"
  currentSpeedKmH: number;
  progressPercent: number; // 0 to 100
  statusBadgeBn: "অন-টাইম" | "স্বাভাবিক গতি" | "সামান্য ট্রাফিক জ্যাম" | "টার্মিনালে অপেক্ষমাণ";
  statusBadgeEn: "On Time" | "Cruising" | "Slow Traffic" | "At Terminal";
  currentLocationBn: string;
  currentLocationEn: string;
  nextStopBn: string;
  nextStopEn: string;
  etaNextStopBn: string;
  etaNextStopEn: string;
  trafficStatus: "clear" | "moderate" | "congested";
  driverPhone: string;
  lastUpdatedTime: string;
}

export interface DhakaCorridorTraffic {
  id: string;
  nameBn: string;
  nameEn: string;
  fromBn: string;
  toBn: string;
  averageSpeedKmH: number;
  congestionLevel: "clear" | "moderate" | "heavy";
  waitDelayMin: number;
  updateTextBn: string;
}

// 5 Key Dhaka traffic corridors monitored live
export const DHAKA_KEY_CORRIDORS: DhakaCorridorTraffic[] = [
  {
    id: "corridor-airport",
    nameBn: "বিমানবন্দর রোড করিডোর",
    nameEn: "Airport Road Corridor",
    fromBn: "কুড়িল ফ্লাইওভার",
    toBn: "আব্দুল্লাহপুর / উত্তরা",
    averageSpeedKmH: 38,
    congestionLevel: "moderate",
    waitDelayMin: 8,
    updateTextBn: "কাওলা ও বিমানবন্দর গোলচত্বরে কিছুটা ধীরগতি, উত্তরামুখী রাস্তা সচল।",
  },
  {
    id: "corridor-mirpur-farmgate",
    nameBn: "রোকেয়া সরণি করিডোর",
    nameEn: "Rokeya Sarani Corridor",
    fromBn: "মিরপুর ১০ গোলচত্বর",
    toBn: "ফার্মগেট / বিজয় সরণি",
    averageSpeedKmH: 22,
    congestionLevel: "heavy",
    waitDelayMin: 15,
    updateTextBn: "কাজীপাড়া ও শেওড়াপাড়ায় ভিড়, প্রধানমন্ত্রীর কার্যালয় মোড়ে সিগন্যাল জ্যাম।",
  },
  {
    id: "corridor-mohakhali",
    nameBn: "মহাখালী ও গুলশান লিঙ্ক",
    nameEn: "Mohakhali & Gulshan Link",
    fromBn: "মহাখালী বাস টার্মিনাল",
    toBn: "গুলশান ১ / তেজগাঁও",
    averageSpeedKmH: 16,
    congestionLevel: "heavy",
    waitDelayMin: 18,
    updateTextBn: "আমতলী ও রাওয়া ক্লাবের সামনের মোড়ে অতিরিক্ত বাসের চাপ।",
  },
  {
    id: "corridor-padma-highway",
    nameBn: "জাতির পিতা বঙ্গবন্ধু এক্সপ্রেসওয়ে",
    nameEn: "Padma Bridge Expressway",
    fromBn: "ধোলাইপাড় / যাত্রাবাড়ী",
    toBn: "পদ্মা সেতু টোল প্লাজা ➔ ভাঙ্গা",
    averageSpeedKmH: 82,
    congestionLevel: "clear",
    waitDelayMin: 0,
    updateTextBn: "সম্পূর্ণ এক্সপ্রেসওয়ে উন্মুক্ত, সর্বোচ্চ গতিতে বাস চলাচল করছে।",
  },
  {
    id: "corridor-ctg-highway",
    nameBn: "ঢাকা-চট্টগ্রাম চারলেন হাইওয়ে",
    nameEn: "Dhaka-Chattogram 4-Lane Highway",
    fromBn: "কাঁচপুর ব্রিজ",
    toBn: "কুমিল্লা ➔ ফেনী ➔ চট্টগ্রাম",
    averageSpeedKmH: 68,
    congestionLevel: "clear",
    waitDelayMin: 5,
    updateTextBn: "মেঘনা ও গোমতী সেতু স্বাভাবিক, মহাসড়কে মসৃণ যান চলাচল।",
  },
];

// Helper to calculate live progress & speed based on current Bangladesh time
export function getLiveBusStatus(busId: string, isCityBus: boolean = false): LiveBusTrackingState {
  const now = new Date();
  // Bangladesh Standard Time is UTC + 6 hours
  const bstTime = new Date(now.getTime() + 6 * 60 * 60 * 1000);
  const minutesSinceMidnight = bstTime.getUTCHours() * 60 + bstTime.getUTCMinutes();
  const seconds = bstTime.getUTCSeconds();

  // Deterministic seed based on busId and minute of day
  const idHash = busId.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0);
  const cycleTimeMinutes = isCityBus ? 80 : 360; // City buses cycle in 80 min, long route in 6 hours
  const cycleMinute = (minutesSinceMidnight + idHash * 13) % cycleTimeMinutes;
  const progressPercent = Math.min(99, Math.max(1, Math.round((cycleMinute / cycleTimeMinutes) * 100)));

  // Speed logic
  let baseSpeed = isCityBus ? 24 : 72;
  // Fluctuate speed slightly based on seconds
  const speedVar = (seconds % 15) - 7;
  const speed = Math.max(isCityBus ? 12 : 35, baseSpeed + speedVar);

  const regDigits = 1000 + (idHash * 47) % 8999;
  const regNumber = isCityBus ? `ঢাকা মেট্রো-ব ১৪-${regDigits}` : `ঢাকা মেট্রো-ব ১৫-${regDigits}`;

  if (isCityBus) {
    if (progressPercent < 25) {
      return {
        busId,
        regNumber,
        currentSpeedKmH: speed,
        progressPercent,
        statusBadgeBn: "স্বাভাবিক গতি",
        statusBadgeEn: "Cruising",
        currentLocationBn: "যাত্রা শুরুর প্রথম সেগমেন্টে চলমান",
        currentLocationEn: "Moving through opening transit segment",
        nextStopBn: "প্রধান ইন্টারসেকশন স্টপ",
        nextStopEn: "Major Intersection Stop",
        etaNextStopBn: "৪ মিনিটে",
        etaNextStopEn: "In 4 mins",
        trafficStatus: "clear",
        driverPhone: `01712-${regDigits}`,
        lastUpdatedTime: "এখনই আপডেট হয়েছে",
      };
    } else if (progressPercent < 65) {
      return {
        busId,
        regNumber,
        currentSpeedKmH: Math.max(12, speed - 8),
        progressPercent,
        statusBadgeBn: "সামান্য ট্রাফিক জ্যাম",
        statusBadgeEn: "Slow Traffic",
        currentLocationBn: "মধ্যবর্তী ব্যস্ত ট্রাফিক সিগন্যালে অবস্থান করছে",
        currentLocationEn: "Navigating busy mid-city signal corridor",
        nextStopBn: "সেন্ট্রাল মোড় স্টপেজ",
        nextStopEn: "Central Junction Stop",
        etaNextStopBn: "৭ মিনিটে",
        etaNextStopEn: "In 7 mins",
        trafficStatus: "moderate",
        driverPhone: `01712-${regDigits}`,
        lastUpdatedTime: "এখনই আপডেট হয়েছে",
      };
    } else {
      return {
        busId,
        regNumber,
        currentSpeedKmH: speed,
        progressPercent,
        statusBadgeBn: "অন-টাইম",
        statusBadgeEn: "On Time",
        currentLocationBn: "গন্তব্যের কাছাকাছি শেষ স্টপেজের দিকে অগ্রসর হচ্ছে",
        currentLocationEn: "Approaching final terminal stretch",
        nextStopBn: "চূড়ান্ত টার্মিনাল / স্ট্যান্ড",
        nextStopEn: "Final Destination Terminal",
        etaNextStopBn: "৩ মিনিটে",
        etaNextStopEn: "In 3 mins",
        trafficStatus: "clear",
        driverPhone: `01712-${regDigits}`,
        lastUpdatedTime: "এখনই আপডেট হয়েছে",
      };
    }
  }

  // Long route bus tracking
  if (progressPercent < 20) {
    return {
      busId,
      regNumber,
      currentSpeedKmH: Math.max(45, speed - 15),
      progressPercent,
      statusBadgeBn: "অন-টাইম",
      statusBadgeEn: "On Time",
      currentLocationBn: "ঢাকা টার্মিনাল ত্যাগ করে হাইওয়ে এক্সপ্রেসওয়েতে প্রবেশ করেছে",
      currentLocationEn: "Departed Dhaka, entered highway expressway",
      nextStopBn: "হাইওয়ে টোল প্লাজা",
      nextStopEn: "Highway Toll Plaza",
      etaNextStopBn: "১৫ মিনিটে",
      etaNextStopEn: "In 15 mins",
      trafficStatus: "clear",
      driverPhone: `01715-${regDigits}`,
      lastUpdatedTime: "এখনই আপডেট হয়েছে",
    };
  } else if (progressPercent < 55) {
    return {
      busId,
      regNumber,
      currentSpeedKmH: speed + 8,
      progressPercent,
      statusBadgeBn: "স্বাভাবিক গতি",
      statusBadgeEn: "Cruising",
      currentLocationBn: "মহাসড়কের প্রধান মধ্যবর্তী জেলা অতিক্রম করছে",
      currentLocationEn: "Cruising national 4-lane highway corridor",
      nextStopBn: "হাইওয়ে বিরতি পয়েন্ট (ফুড ভিলেজ)",
      nextStopEn: "Highway Food Village Break",
      etaNextStopBn: "২৫ মিনিটে",
      etaNextStopEn: "In 25 mins",
      trafficStatus: "clear",
      driverPhone: `01715-${regDigits}`,
      lastUpdatedTime: "এখনই আপডেট হয়েছে",
    };
  } else if (progressPercent < 85) {
    return {
      busId,
      regNumber,
      currentSpeedKmH: speed,
      progressPercent,
      statusBadgeBn: "স্বাভাবিক গতি",
      statusBadgeEn: "Cruising",
      currentLocationBn: "গন্তব্য বিভাগের সংযোগ বাইপাসে প্রবেশ করেছে",
      currentLocationEn: "Entered destination division bypass route",
      nextStopBn: "শহরের প্রবেশমুখ গোলচত্বর",
      nextStopEn: "City Entrance Roundabout",
      etaNextStopBn: "১৮ মিনিটে",
      etaNextStopEn: "In 18 mins",
      trafficStatus: "clear",
      driverPhone: `01715-${regDigits}`,
      lastUpdatedTime: "এখনই আপডেট হয়েছে",
    };
  } else {
    return {
      busId,
      regNumber,
      currentSpeedKmH: Math.max(25, speed - 30),
      progressPercent,
      statusBadgeBn: "অন-টাইম",
      statusBadgeEn: "On Time",
      currentLocationBn: "গন্তব্য শহরের কেন্দ্রীয় বাস টার্মিনালে প্রবেশ করছে",
      currentLocationEn: "Arriving at destination central bus terminal",
      nextStopBn: "কেন্দ্রীয় বাস টার্মিনাল",
      nextStopEn: "Central Bus Terminal",
      etaNextStopBn: "৫ মিনিটে",
      etaNextStopEn: "In 5 mins",
      trafficStatus: "clear",
      driverPhone: `01715-${regDigits}`,
      lastUpdatedTime: "এখনই আপডেট হয়েছে",
    };
  }
}
