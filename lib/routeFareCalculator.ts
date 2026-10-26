// lib/routeFareCalculator.ts - Dynamic Dhaka City Multi-Modal Route & Fare Calculation Engine
import { DHAKA_BUS_ROUTES, LocalBus } from "@/lib/dhakaCityBusesData";
import { toBnDigit } from "@/lib/bangladeshDateHelper";

export interface CommuteOption {
  mode: "bus" | "cng" | "rideshare" | "rickshaw" | "metro";
  titleBn: string;
  titleEn: string;
  fareDisplayBn: string;
  durationMinutes: number;
  durationDisplayBn: string;
  detailsBn: string;
  breakdownBn?: { labelBn: string; valueBn: string }[];
  matchedBuses?: LocalBus[];
  iconType: string;
  highlightBadgeBn?: string;
}

export interface RouteCalculationResult {
  originArea: string;
  destinationArea: string;
  distanceKm: number;
  distanceDisplayBn: string;
  estimatedDurationMinutes: number;
  durationDisplayBn: string;
  recommendedWayBn: string;
  trafficStatusBn: string;
  options: CommuteOption[];
  nearestBusStopBn: string;
  lastMileTipBn: string;
  metroAvailable: boolean;
  metroStationNameBn?: string;
  metroGateBn?: string;
}

// 40+ Major Origin Hubs in Dhaka
export const DHAKA_ORIGIN_HUBS = [
  "মিরপুর ১০",
  "উত্তরা আজমপুর",
  "ধানমন্ডি ২৭",
  "ফার্মগেট",
  "মতিঝিল",
  "পুরান ঢাকা (সদরঘাট)",
  "যাত্রাবাড়ী",
  "মোহাম্মদপুর",
  "মহাখালী",
  "বাড্ডা",
  "কুড়িল বিশ্বরোড",
  "শ্যামলী",
  "গাবতলী",
  "খিলগাঁও",
  "শাহবাগ",
  "সাভার",
  "টঙ্গী",
  "চাষাড়া (নারায়ণগঞ্জ)",
];

// Area distance matrix (approximate road distance in KM between Dhaka zones)
const ZONE_DISTANCE_KM: Record<string, Record<string, number>> = {
  "মিরপুর": { "বনানী": 8.5, "গুলশান": 9.5, "ধানমন্ডি": 9.0, "মতিঝিল": 14.0, "উত্তরা": 11.0, "মহাখালী": 7.5, "মোহাম্মদপুর": 7.0, "যাত্রাবাড়ী": 18.0, "ফার্মগেট": 7.5, "পুরান ঢাকা": 15.0 },
  "উত্তরা": { "বনানী": 9.0, "গুলশান": 10.5, "মিরপুর": 11.0, "ধানমন্ডি": 17.0, "মতিঝিল": 21.0, "মহাখালী": 11.5, "মোহাম্মদপুর": 16.0, "যাত্রাবাড়ী": 24.0, "ফার্মগেট": 14.5, "পুরান ঢাকা": 22.0 },
  "ধানমন্ডি": { "বনানী": 8.5, "গুলশান": 8.0, "মিরপুর": 9.0, "উত্তরা": 17.0, "মতিঝিল": 7.5, "মহাখালী": 6.5, "মোহাম্মদপুর": 3.0, "যাত্রাবাড়ী": 11.0, "ফার্মগেট": 4.0, "পুরান ঢাকা": 6.0 },
  "মতিঝিল": { "বনানী": 10.5, "গুলশান": 9.5, "মিরপুর": 14.0, "উত্তরা": 21.0, "ধানমন্ডি": 7.5, "মহাখালী": 8.5, "মোহাম্মদপুর": 10.0, "যাত্রাবাড়ী": 5.0, "ফার্মগেট": 6.5, "পুরান ঢাকা": 3.0 },
  "ফার্মগেট": { "বনানী": 6.0, "গুলশান": 5.5, "মিরপুর": 7.5, "উত্তরা": 14.5, "ধানমন্ডি": 4.0, "মতিঝিল": 6.5, "মহাখালী": 3.0, "মোহাম্মদপুর": 5.0, "যাত্রাবাড়ী": 11.0, "পুরান ঢাকা": 8.5 },
  "মহাখালী": { "বনানী": 2.5, "গুলশান": 2.0, "মিরপুর": 7.5, "উত্তরা": 11.5, "ধানমন্ডি": 6.5, "মতিঝিল": 8.5, "মোহাম্মদপুর": 7.0, "যাত্রাবাড়ী": 12.0, "ফার্মগেট": 3.0, "পুরান ঢাকা": 10.5 },
  "যাত্রাবাড়ী": { "বনানী": 15.0, "গুলশান": 14.0, "মিরপুর": 18.0, "উত্তরা": 24.0, "ধানমন্ডি": 11.0, "মতিঝিল": 5.0, "মহাখালী": 12.0, "মোহাম্মদপুর": 13.0, "ফার্মগেট": 11.0, "পুরান ঢাকা": 4.5 },
  "মোহাম্মদপুর": { "বনানী": 9.5, "গুলশান": 9.0, "মিরপুর": 7.0, "উত্তরা": 16.0, "ধানমন্ডি": 3.0, "মতিঝিল": 10.0, "মহাখালী": 7.0, "যাত্রাবাড়ী": 13.0, "ফার্মগেট": 5.0, "পুরান ঢাকা": 8.0 },
};

function normalizeZone(areaName: string): string {
  const a = areaName.toLowerCase();
  if (a.includes("মিরপুর") || a.includes("mirpur")) return "মিরপুর";
  if (a.includes("উত্তরা") || a.includes("uttara") || a.includes("বিমানবন্দর") || a.includes("airport")) return "উত্তরা";
  if (a.includes("ধানমন্ডি") || a.includes("dhanmondi") || a.includes("সায়েন্সল্যাব")) return "ধানমন্ডি";
  if (a.includes("মতিঝিল") || a.includes("motijheel") || a.includes("পল্টন")) return "মতিঝিল";
  if (a.includes("ফার্মগেট") || a.includes("farmgate") || a.includes("কাওরান") || a.includes("কারওয়ান")) return "ফার্মগেট";
  if (a.includes("মহাখালী") || a.includes("mohakhali")) return "মহাখালী";
  if (a.includes("বনানী") || a.includes("banani")) return "বনানী";
  if (a.includes("গুলশান") || a.includes("gulshan")) return "গুলশান";
  if (a.includes("যাত্রাবাড়ী") || a.includes("jatrabari") || a.includes("সায়েদাবাদ")) return "যাত্রাবাড়ী";
  if (a.includes("মোহাম্মদপুর") || a.includes("mohammadpur")) return "মোহাম্মদপুর";
  if (a.includes("পুরান ঢাকা") || a.includes("সদরঘাট") || a.includes("লালবাগ") || a.includes("old dhaka")) return "পুরান ঢাকা";
  return "ধানমন্ডি"; // Default fallback
}

// Calculate distance in KM
export function getEstimatedDistanceKm(originArea: string, destArea: string): number {
  const oZone = normalizeZone(originArea);
  const dZone = normalizeZone(destArea);

  if (oZone === dZone) return 3.5;
  if (ZONE_DISTANCE_KM[oZone]?.[dZone]) return ZONE_DISTANCE_KM[oZone][dZone];
  if (ZONE_DISTANCE_KM[dZone]?.[oZone]) return ZONE_DISTANCE_KM[dZone][oZone];

  return 9.0; // Reasonable average cross-Dhaka distance
}

// Formulate recommended route direction
export function getRecommendedRouteWay(originArea: string, destArea: string): string {
  const o = normalizeZone(originArea);
  const d = normalizeZone(destArea);

  if (o === "মিরপুর" && (d === "বনানী" || d === "গুলশান")) {
    return "মিরপুর ১০ ➔ কালশী ফ্লাইওভার ➔ ইসিবি চত্বর ➔ কাকলী / বনানী (দ্রুততম উপায়)";
  }
  if (o === "উত্তরা" && (d === "বনানী" || d === "গুলশান")) {
    return "উত্তরা আজমপুর ➔ বিমানবন্দর ➔ খিলক্ষেত ➔ কাকলী / বনানী (এয়ারপোর্ট রোড ধরে সোজা)";
  }
  if (o === "ধানমন্ডি" && (d === "বনানী" || d === "গুলশান")) {
    return "ধানমন্ডি ২৭ ➔ আসাদগেট ➔ মানিক মিয়া এভিনিউ ➔ জাহাঙ্গীর গেট ➔ মহাখালী ➔ বনানী";
  }
  if (o === "মতিঝিল" && (d === "বনানী" || d === "গুলশান")) {
    return "মতিঝিল ➔ মগবাজার ফ্লাইওভার ➔ সাতরাস্তা ➔ মহাখালী ➔ বনানী / গুলশান-১";
  }
  if (o === "যাত্রাবাড়ী" && (d === "বনানী" || d === "গুলশান")) {
    return "যাত্রাবাড়ী ➔ সায়েদাবাদ ➔ রামপুরা ব্রিজ ➔ বাড্ডা লিংক রোড ➔ গুলশান-১ ➔ বনানী";
  }
  if (o === "মিরপুর" && d === "ধানমন্ডি") {
    return "মিরপুর ১০ ➔ কাজীপাড়া ➔ আগারগাঁও ➔ শ্যামলী ➔ আসাদগেট ➔ মিরপুর রোড দিয়ে ধানমন্ডি";
  }
  if (o === "মিরপুর" && d === "মতিঝিল") {
    return "মিরপুর ১০ ➔ শেওড়াপাড়া ➔ ফার্মগেট ➔ শাহবাগ ➔ পল্টন ➔ মতিঝিল (বা সরাসরি মেট্রোরেল)";
  }
  if (o === "উত্তরা" && d === "মতিঝিল") {
    return "উত্তরা উত্তর ➔ সরাসরি মেট্রোরেলে মাত্র ৩৫ মিনিটে মতিঝিল (অথবা এয়ারপোর্ট-মহাখালী রোড)";
  }

  return `${originArea} থেকে প্রধান সংযোগ সড়ক বা ফ্লাইওভার ব্যবহার করে সহজে ${destArea}-এ পৌঁছানো যায়।`;
}

// Check Metro Rail connection
export function getMetroInfo(originArea: string, destArea: string): { available: boolean; stationBn?: string; detailsBn?: string; fareBn?: string } {
  const o = normalizeZone(originArea);
  const d = normalizeZone(destArea);

  const metroCorridor = ["মিরপুর", "উত্তরা", "ফার্মগেট", "মতিঝিল"];

  // If destination is near Banani / Gulshan and origin has Metro:
  if (d === "বনানী" || d === "গুলশান") {
    if (o === "মিরপুর" || o === "উত্তরা") {
      return {
        available: true,
        stationBn: "মিরপুর বা শেওড়াপাড়া / বিজয় সরণি স্টেশন",
        detailsBn: "মেট্রোরেলে চড়ে বিজয় সরণি বা আগারগাঁও নেমে রিকশা বা সিএনজিতে বনানী যাওয়া যায়।",
        fareBn: "২০ – ৪০ ৳ (পাসে ১০% ছাড়)",
      };
    }
  }

  // Direct Metro Corridor trips (Uttara <-> Mirpur <-> Farmgate <-> Motijheel)
  if (metroCorridor.includes(o) && metroCorridor.includes(d) && o !== d) {
    return {
      available: true,
      stationBn: `${o} মেট্রো স্টেশন ➔ ${d} স্টেশন`,
      detailsBn: "সরাসরি এমআরটি লাইন-৬ (MRT 6) মেট্রোরেলে কোনো জ্যাম ছাড়াই আরামদায়ক এসি ভ্রমণ।",
      fareBn: "২০ – ১০০ ৳ (এমআরটি পাসে ১০% ছাড়)",
    };
  }

  return { available: false };
}

// Find matching buses from origin to destination area
export function findBusesForTrip(originArea: string, destArea: string, existingPopularBuses?: string): LocalBus[] {
  const oText = originArea.toLowerCase();
  const dText = destArea.toLowerCase();

  const directMatches = DHAKA_BUS_ROUTES.filter((b) => {
    const routeText = (b.routeViaBn + " " + b.stopsBn.join(" ")).toLowerCase();
    const hasFrom = b.stopsBn.some((s) => s.toLowerCase().includes(oText) || oText.includes(s.toLowerCase())) || routeText.includes(oText);
    const hasTo = b.stopsBn.some((s) => s.toLowerCase().includes(dText) || dText.includes(s.toLowerCase())) || routeText.includes(dText);
    return hasFrom && hasTo;
  });

  if (directMatches.length > 0) return directMatches.slice(0, 5);

  // Fallback: match by destination area or existing popular buses string
  if (existingPopularBuses) {
    const busNames = existingPopularBuses.split(/[,/]/).map((s) => s.trim().toLowerCase());
    const matched = DHAKA_BUS_ROUTES.filter((b) => busNames.some((n) => b.nameBn.toLowerCase().includes(n) || n.includes(b.nameBn.toLowerCase())));
    if (matched.length > 0) return matched.slice(0, 4);
  }

  return DHAKA_BUS_ROUTES.slice(0, 3);
}

// Master Multi-Modal Route Calculator
export function calculateCommuteDetails(
  originArea: string,
  destinationName: string,
  destinationArea: string,
  existingTransit?: {
    busStops?: string;
    metroStation?: string;
    popularBuses?: string;
    busFare?: string;
    cngFare?: string;
    lastMileTransit?: string;
    directionTips?: string;
  }
): RouteCalculationResult {
  const distanceKm = getEstimatedDistanceKm(originArea, destinationArea);
  const recommendedWay = getRecommendedRouteWay(originArea, destinationArea);
  const metroData = getMetroInfo(originArea, destinationArea);

  // Travel time estimation (average 15-20 km/h in Dhaka traffic + signal wait)
  const estDurationMins = Math.max(15, Math.round(distanceKm * 3.2));
  const nearestStop = existingTransit?.busStops || `${destinationArea} বাস স্ট্যান্ড / গোলচত্বর`;
  const lastMile = existingTransit?.lastMileTransit || `বাস স্ট্যান্ড থেকে নেমে হেঁটে ২-৩ মিনিট অথবা রিকশায় ২০-৩০ টাকা।`;

  // 1. Bus Option
  const matchingBuses = findBusesForTrip(originArea, destinationArea, existingTransit?.popularBuses);
  const baseBusMinFare = Math.max(10, Math.round(distanceKm * 2.15 * 0.8));
  const baseBusMaxFare = Math.max(15, Math.round(distanceKm * 2.45));
  const studentMinFare = Math.max(5, Math.round(baseBusMinFare * 0.5));
  const studentMaxFare = Math.max(10, Math.round(baseBusMaxFare * 0.5));

  const busOption: CommuteOption = {
    mode: "bus",
    titleBn: "বাস ও গণপরিবহন",
    titleEn: "Bus & Public Transit",
    fareDisplayBn: `৳${toBnDigit(baseBusMinFare)} – ৳${toBnDigit(baseBusMaxFare)}`,
    durationMinutes: estDurationMins + 10,
    durationDisplayBn: `${toBnDigit(estDurationMins + 5)} – ${toBnDigit(estDurationMins + 15)} মিনিট`,
    detailsBn: `নিকটস্থ বাস স্টপ: ${nearestStop}`,
    matchedBuses: matchingBuses,
    iconType: "bus",
    highlightBadgeBn: "সবচেয়ে সাশ্রয়ী",
    breakdownBn: [
      { labelBn: "সাধারণ বাস ভাড়া", valueBn: `৳${toBnDigit(baseBusMinFare)} - ৳${toBnDigit(baseBusMaxFare)}` },
      { labelBn: "ছাত্রছাত্রীদের হাফ পাস (৫০%)", valueBn: `৳${toBnDigit(studentMinFare)} - ৳${toBnDigit(studentMaxFare)}` },
      { labelBn: "বাসের ধরন", valueBn: "সিটিং ও লোকাল সার্ভিস" },
    ],
  };

  // 2. CNG Auto-Rickshaw Option
  const cngMinFare = Math.max(120, Math.round(80 + distanceKm * 18));
  const cngMaxFare = Math.max(180, Math.round(120 + distanceKm * 25));

  const cngOption: CommuteOption = {
    mode: "cng",
    titleBn: "সিএনজি অটোরিকশা",
    titleEn: "CNG Auto-Rickshaw",
    fareDisplayBn: `৳${toBnDigit(cngMinFare)} – ৳${toBnDigit(cngMaxFare)}`,
    durationMinutes: estDurationMins,
    durationDisplayBn: `${toBnDigit(Math.max(12, estDurationMins - 5))} – ${toBnDigit(estDurationMins + 5)} মিনিট`,
    detailsBn: "মিটার অথবা দূরত্ব ও যানজট বিবেচনায় চুক্তিভিত্তিক ভাড়া হয়ে থাকে।",
    iconType: "cng",
    breakdownBn: [
      { labelBn: "আনুমানিক মিটার ভাড়া", valueBn: `৳${toBnDigit(cngMinFare)}` },
      { labelBn: "পিক আওয়ার চুক্তিভিত্তিক", valueBn: `৳${toBnDigit(cngMaxFare)}` },
      { labelBn: "সিট ক্ষমতা", valueBn: "৪ জন যাত্রী" },
    ],
  };

  // 3. Rideshare (Bike & Car) Option
  const bikeMinFare = Math.max(60, Math.round(35 + distanceKm * 11));
  const bikeMaxFare = Math.max(90, Math.round(50 + distanceKm * 15));
  const carMinFare = Math.max(180, Math.round(120 + distanceKm * 24));
  const carMaxFare = Math.max(280, Math.round(180 + distanceKm * 32));

  const rideshareOption: CommuteOption = {
    mode: "rideshare",
    titleBn: "রাইড শেয়ারিং (উবার / পাঠাও)",
    titleEn: "Ride Sharing (Uber / Pathao)",
    fareDisplayBn: `৳${toBnDigit(bikeMinFare)} (বাইক) • ৳${toBnDigit(carMinFare)} (কার)`,
    durationMinutes: Math.max(10, estDurationMins - 8),
    durationDisplayBn: `${toBnDigit(Math.max(10, estDurationMins - 10))} – ${toBnDigit(estDurationMins)} মিনিট`,
    detailsBn: "উবার, পাঠাও বা ইনড্রাইভে সরাসরি বাইক বা এসি প্রাইভেট কার বুক করতে পারেন।",
    iconType: "rideshare",
    highlightBadgeBn: "দ্রুততম ও ডোর-টু-ডোর",
    breakdownBn: [
      { labelBn: "🏍️ বাইক শেয়ারিং (দ্রুততম)", valueBn: `৳${toBnDigit(bikeMinFare)} - ৳${toBnDigit(bikeMaxFare)}` },
      { labelBn: "🚗 প্রাইভেট কার (এসি সিডান)", valueBn: `৳${toBnDigit(carMinFare)} - ৳${toBnDigit(carMaxFare)}` },
      { labelBn: "অ্যাপস", valueBn: "Uber, Pathao, inDrive" },
    ],
  };

  // 4. Rickshaw & Last Mile Option
  const rickshawMinFare = 25;
  const rickshawMaxFare = 40;

  const rickshawOption: CommuteOption = {
    mode: "rickshaw",
    titleBn: "রিকশা ও পায়ে হাঁটা (লাস্ট-মাইল)",
    titleEn: "Rickshaw & Walking Connection",
    fareDisplayBn: `৳${toBnDigit(rickshawMinFare)} – ৳${toBnDigit(rickshawMaxFare)}`,
    durationMinutes: 5,
    durationDisplayBn: "৩ – ৭ মিনিট",
    detailsBn: lastMile,
    iconType: "rickshaw",
    breakdownBn: [
      { labelBn: "বাস/মেট্রো থেকে রিকশা", valueBn: `৳${toBnDigit(rickshawMinFare)} - ৳${toBnDigit(rickshawMaxFare)}` },
      { labelBn: "হেঁটে যাওয়ার সময়", valueBn: "৩ থেকে ৫ মিনিট (৩০০-৫০০ মি.)" },
      { labelBn: "রিকশার ধরন", valueBn: "প্যাডেল বা ব্যাটারি অটোরিকশা" },
    ],
  };

  const options: CommuteOption[] = [busOption, cngOption, rideshareOption, rickshawOption];

  // 5. Metro Option (if applicable)
  if (metroData.available) {
    const metroOption: CommuteOption = {
      mode: "metro",
      titleBn: "মেট্রোরেল (MRT Line 6)",
      titleEn: "Metro Rail",
      fareDisplayBn: metroData.fareBn || "২০ – ৬০ ৳",
      durationMinutes: 20,
      durationDisplayBn: "১৫ – ২৫ মিনিট (জ্যামমুক্ত)",
      detailsBn: metroData.detailsBn || "নিকটস্থ মেট্রো স্টেশন ব্যবহার করে নির্বিঘ্নে পৌঁছাতে পারেন।",
      iconType: "metro",
      highlightBadgeBn: "১০০% যানজটমুক্ত",
      breakdownBn: [
        { labelBn: "মেট্রো ভাড়া", valueBn: metroData.fareBn || "২০ – ৬০ ৳" },
        { labelBn: "এমআরটি পাস ছাড়", valueBn: "১০% সরকারি ছাড়" },
        { labelBn: "নিকটস্থ স্টেশন", valueBn: metroData.stationBn || "নিকটবর্তী মেট্রো স্টেশন" },
      ],
    };
    options.unshift(metroOption); // Put metro first if available!
  }

  return {
    originArea,
    destinationArea,
    distanceKm,
    distanceDisplayBn: `${toBnDigit(distanceKm)} কিমি`,
    estimatedDurationMinutes: estDurationMins,
    durationDisplayBn: `${toBnDigit(estDurationMins)} – ${toBnDigit(estDurationMins + 15)} মিনিট`,
    recommendedWayBn: recommendedWay,
    trafficStatusBn: "স্বাভাবিক ট্রাফিক • ফ্লাইওভার ব্যবহারে দ্রুত যাতায়াত সম্ভব",
    options,
    nearestBusStopBn: nearestStop,
    lastMileTipBn: lastMile,
    metroAvailable: metroData.available,
    metroStationNameBn: metroData.stationBn,
  };
}
