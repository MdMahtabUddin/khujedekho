// lib/metroLiveTracking.ts - Dhaka Metro Rail (MRT Line-6) Real-time Tracking & Next Train Engine
import { METRO_STATIONS, MetroStation } from "./extraCivicData";

export interface MetroLiveTrain {
  id: string;
  trainNumber: string;
  direction: "UP" | "DOWN"; // UP: Motijheel -> Uttara North, DOWN: Uttara North -> Motijheel
  currentStationId: string;
  nextStationId: string;
  status: "AT_STATION" | "BETWEEN_STATIONS";
  etaNextStationMins: number;
  coachCount: number; // usually 6 coaches
  isAirConditioned: boolean;
  occupancyPercent: number; // live crowd inside coaches
}

export interface NextTrainArrival {
  destinationBn: string;
  destinationEn: string;
  direction: "UP" | "DOWN";
  minutesUntilArrival: number;
  secondsUntilArrival: number;
  scheduledTimeStr: string;
  headwayMinutes: number;
  platform: string;
  crowdLevel: "স্বাভাবিক (Low)" | "মাঝারি (Medium)" | "অতিরিক্ত ভিড় (High)";
}

export interface MetroSystemLiveStatus {
  isOpen: boolean;
  statusMessageBn: string;
  statusMessageEn: string;
  currentMode: "PEAK" | "OFF_PEAK" | "NIGHT" | "CLOSED";
  headwayMinutes: number;
  currentBstTimeStr: string;
  activeTrainsCount: number;
  activeTrains: MetroLiveTrain[];
  operatingHoursNoticeBn: string;
}

// Convert UTC time to BST (UTC+6)
export function getBstDate(): Date {
  const now = new Date();
  const utc = now.getTime() + now.getTimezoneOffset() * 60000;
  return new Date(utc + 6 * 3600000);
}

// Check Metro Rail operational status & headway
export function getMetroSystemStatus(bstDate: Date = getBstDate()): MetroSystemLiveStatus {
  const day = bstDate.getDay(); // 0 = Sun, 5 = Fri, 6 = Sat
  const hour = bstDate.getHours();
  const minute = bstDate.getMinutes();
  const totalMins = hour * 60 + minute;

  const bstTimeStr = `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;

  // Operating Rules:
  // Friday: 15:00 (3 PM = 900 mins) to 21:40 (9:40 PM = 1300 mins)
  // Saturday - Thursday: 07:10 (430 mins) to 21:40 (1300 mins)
  const isFriday = day === 5;
  const startMins = isFriday ? 15 * 60 : 7 * 60 + 10;
  const endMins = 21 * 60 + 40;

  const isOpen = totalMins >= startMins && totalMins <= endMins;

  if (!isOpen) {
    return {
      isOpen: false,
      statusMessageBn: isFriday && totalMins < startMins
        ? "শুক্রবার সকালে মেট্রোরেল চলাচল বন্ধ থাকে। বিকাল ৩:০০ টা থেকে রাত ৯:৪০ পর্যন্ত চলবে।"
        : "মেট্রোরেল সেবা এই মুহূর্তে বন্ধ রয়েছে। আগামীকাল সকাল ৭:১০ টায় পুনরায় চালু হবে।",
      statusMessageEn: "Metro Rail service is currently closed for the night.",
      currentMode: "CLOSED",
      headwayMinutes: 0,
      currentBstTimeStr: bstTimeStr,
      activeTrainsCount: 0,
      activeTrains: [],
      operatingHoursNoticeBn: isFriday
        ? "শুক্রবার বিশেষ সময়সূচি: বিকাল ৩:০০ টা – রাত ৯:৪০ টা"
        : "নিয়মিত সময়সূচি (শনি-বৃহস্পতি): সকাল ৭:১০ টা – রাত ৯:৪০ টা",
    };
  }

  // Determine Peak vs Off-peak
  // Peak: 08:00 - 11:00 (480-660), 16:00 - 20:00 (960-1200) -> 8 mins headway
  // Off-peak: 11:00 - 16:00 -> 10 mins headway
  // Early morning / late night: 12 mins headway
  let currentMode: "PEAK" | "OFF_PEAK" | "NIGHT" = "OFF_PEAK";
  let headwayMinutes = 10;

  if ((totalMins >= 480 && totalMins <= 660) || (totalMins >= 960 && totalMins <= 1200)) {
    currentMode = "PEAK";
    headwayMinutes = 8;
  } else if (totalMins < 480 || totalMins > 1200) {
    currentMode = "NIGHT";
    headwayMinutes = 12;
  }

  // Schedule-based ESTIMATE of train positions along the 16 stations (there
  // is no real MRT-6 position feed). Consumers label this as an estimate.
  // Occupancy is not estimated — no real crowding data exists (was previously
  // fabricated as 85%+/45%+ by formula; now reported as 0 = unknown).
  const activeTrains: MetroLiveTrain[] = [];
  const stations = METRO_STATIONS;
  const activeInterval = headwayMinutes * 2; // mins cycle

  // Southbound (উত্তরা উত্তর -> মতিঝিল, DOWN)
  for (let i = 0; i < 4; i++) {
    const offset = (totalMins + i * headwayMinutes * 2) % 32;
    const stationIndex = Math.min(15, Math.floor((offset / 32) * 16));
    const nextIndex = Math.min(15, stationIndex + 1);
    const isAtStation = (offset % 2) < 0.6;

    activeTrains.push({
      id: `MRT-DOWN-0${i + 1}`,
      trainNumber: `MRT-6-D0${i + 1}`,
      direction: "DOWN",
      currentStationId: stations[stationIndex].id,
      nextStationId: stations[nextIndex].id,
      status: isAtStation ? "AT_STATION" : "BETWEEN_STATIONS",
      etaNextStationMins: isAtStation ? 0 : 1,
      coachCount: 6,
      isAirConditioned: true,
      occupancyPercent: 0,
    });
  }

  // Northbound (মতিঝিল -> উত্তরা উত্তর, UP)
  for (let i = 0; i < 4; i++) {
    const offset = (totalMins + 7 + i * headwayMinutes * 2) % 32;
    const stationIndex = Math.max(0, 15 - Math.floor((offset / 32) * 16));
    const nextIndex = Math.max(0, stationIndex - 1);
    const isAtStation = (offset % 2) < 0.6;

    activeTrains.push({
      id: `MRT-UP-0${i + 1}`,
      trainNumber: `MRT-6-U0${i + 1}`,
      direction: "UP",
      currentStationId: stations[stationIndex].id,
      nextStationId: stations[nextIndex].id,
      status: isAtStation ? "AT_STATION" : "BETWEEN_STATIONS",
      etaNextStationMins: isAtStation ? 0 : 1,
      coachCount: 6,
      isAirConditioned: true,
      occupancyPercent: 0,
    });
  }

  return {
    isOpen: true,
    statusMessageBn:
      currentMode === "PEAK"
        ? "🟢 পিক আওয়ার চলছে — প্রতি ৮ মিনিট পর পর ট্রেন চলাচল করছে।"
        : "🟢 নিয়মিত সেবা চালু আছে — প্রতি ১০-১২ মিনিট পর পর ট্রেন চলাচল করছে।",
    statusMessageEn: `Metro is operating smoothly in ${currentMode} mode with ${headwayMinutes} min headway.`,
    currentMode,
    headwayMinutes,
    currentBstTimeStr: bstTimeStr,
    activeTrainsCount: activeTrains.length,
    activeTrains,
    operatingHoursNoticeBn: isFriday
      ? "শুক্রবার বিশেষ সময়সূচি: বিকাল ৩:০০ টা – রাত ৯:৪০ টা"
      : "নিয়মিত সময়সূচি (শনি-বৃহস্পতি): সকাল ৭:১০ টা – রাত ৯:৪০ টা",
  };
}

// Calculate countdown to next train arrival at any specific station
export function getNextTrainArrivals(
  stationId: string,
  bstDate: Date = getBstDate()
): { downTrain: NextTrainArrival | null; upTrain: NextTrainArrival | null } {
  const sys = getMetroSystemStatus(bstDate);
  const station = METRO_STATIONS.find((s) => s.id === stationId) || METRO_STATIONS[0];

  if (!sys.isOpen) {
    return { downTrain: null, upTrain: null };
  }

  const hour = bstDate.getHours();
  const minute = bstDate.getMinutes();
  const second = bstDate.getSeconds();
  const headway = sys.headwayMinutes;

  // Station transit offset: ~2 minutes per station
  const stationOrder = station.order; // 1 (Uttara North) to 16 (Motijheel)

  // 1. Down train (Heading to Motijheel, from Uttara)
  // Reaches station at roughly (stationOrder * 2 mins) offset from train departure
  const downMinsPassed = (minute + stationOrder * 2) % headway;
  const downMinsLeft = headway - downMinsPassed === headway ? 0 : headway - downMinsPassed;
  const downSecsLeft = (60 - second) % 60;

  const downSchedHour = (hour + Math.floor((minute + downMinsLeft) / 60)) % 24;
  const downSchedMin = (minute + downMinsLeft) % 60;
  const downTimeStr = `${String(downSchedHour).padStart(2, "0")}:${String(downSchedMin).padStart(2, "0")}`;

  // 2. Up train (Heading to Uttara North, from Motijheel)
  // Reaches station at roughly ((17 - stationOrder) * 2 mins) offset
  const upMinsPassed = (minute + (17 - stationOrder) * 2) % headway;
  const upMinsLeft = headway - upMinsPassed === headway ? 0 : headway - upMinsPassed;
  const upSecsLeft = (60 - second) % 60;

  const upSchedHour = (hour + Math.floor((minute + upMinsLeft) / 60)) % 24;
  const upSchedMin = (minute + upMinsLeft) % 60;
  const upTimeStr = `${String(upSchedHour).padStart(2, "0")}:${String(upSchedMin).padStart(2, "0")}`;

  // Crowd calculation based on prominent hub stations
  const isBusyHub = ["mirpur-10", "farmgate", "motijheel", "uttara-north", "dhaka-uni"].includes(
    stationId
  );
  let crowdLevel: "স্বাভাবিক (Low)" | "মাঝারি (Medium)" | "অতিরিক্ত ভিড় (High)" = "স্বাভাবিক (Low)";
  if (sys.currentMode === "PEAK") {
    crowdLevel = isBusyHub ? "অতিরিক্ত ভিড় (High)" : "মাঝারি (Medium)";
  } else if (isBusyHub) {
    crowdLevel = "মাঝারি (Medium)";
  }

  const downTrain: NextTrainArrival | null =
    stationOrder < 16
      ? {
          destinationBn: "মতিঝিল",
          destinationEn: "Motijheel",
          direction: "DOWN",
          minutesUntilArrival: downMinsLeft,
          secondsUntilArrival: downSecsLeft,
          scheduledTimeStr: downTimeStr,
          headwayMinutes: headway,
          platform: "প্ল্যাটফর্ম ২ (মতিঝিল অভিমুখী)",
          crowdLevel,
        }
      : null;

  const upTrain: NextTrainArrival | null =
    stationOrder > 1
      ? {
          destinationBn: "উত্তরা উত্তর (দিয়াবাড়ী)",
          destinationEn: "Uttara North",
          direction: "UP",
          minutesUntilArrival: upMinsLeft,
          secondsUntilArrival: upSecsLeft,
          scheduledTimeStr: upTimeStr,
          headwayMinutes: headway,
          platform: "প্ল্যাটফর্ম ১ (উত্তরা অভিমুখী)",
          crowdLevel,
        }
      : null;

  return { downTrain, upTrain };
}

// Direction styling helpers:
// Direction UP: Towards Uttara North (RED / লাল)
// Direction DOWN: Towards Motijheel (GREEN / সবুজ)
export function getMetroDirectionTheme(direction: "UP" | "DOWN") {
  if (direction === "UP") {
    return {
      direction: "UP",
      destinationBn: "উত্তরা উত্তর (দিয়াবাড়ী)",
      destinationEn: "Uttara North",
      colorName: "red",
      badgeColor: "bg-red-500/20 text-red-200 border-red-500/50",
      cardBg: "from-red-950/40 to-zinc-900 border-red-500/40",
      textAccent: "text-red-400",
      pillBg: "bg-red-600",
      dotBg: "bg-red-500",
      ringColor: "ring-red-500",
      borderActive: "border-red-500",
      iconEmoji: "🔴",
      trainBadge: "🔴 উত্তরা অভিমুখী (লাল)",
    };
  } else {
    return {
      direction: "DOWN",
      destinationBn: "মতিঝিল",
      destinationEn: "Motijheel",
      colorName: "green",
      badgeColor: "bg-emerald-500/20 text-emerald-200 border-emerald-500/50",
      cardBg: "from-emerald-950/40 to-zinc-900 border-emerald-500/40",
      textAccent: "text-emerald-400",
      pillBg: "bg-emerald-600",
      dotBg: "bg-emerald-500",
      ringColor: "ring-emerald-500",
      borderActive: "border-emerald-500",
      iconEmoji: "🟢",
      trainBadge: "🟢 মতিঝিল অভিমুখী (সবুজ)",
    };
  }
}

