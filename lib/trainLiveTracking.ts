// lib/trainLiveTracking.ts - Bangladesh Railway Live Train Tracker & Station Progress Engine
// Covers major intercity trains across Eastern & Western Railway zones with ticket availability and real-time station progression.

export interface TrainStationStop {
  stationCode: string;
  stationNameBn: string;
  stationNameEn: string;
  scheduledArrival: string; // e.g. "07:35" or "Origin"
  scheduledDeparture: string; // e.g. "07:40"
  minutesFromOrigin: number; // minutes elapsed from origin departure
  distanceKm: number;
  platform: string;
}

export interface TrainTicketAvailability {
  status: "AVAILABLE" | "FEW_LEFT" | "WAITLIST";
  statusBn: string;
  statusEn: string;
  badgeColor: string;
  shovonSeats: number;
  snigdhaSeats: number;
  acSeats: number;
  bookingUrl: string;
  noticeBn: string;
  noticeEn: string;
}

export interface LiveTrain {
  id: string;
  trainNo: string;
  nameBn: string;
  nameEn: string;
  originBn: string;
  originEn: string;
  destinationBn: string;
  destinationEn: string;
  departureTime: string; // "HH:mm" (24h)
  arrivalTime: string;   // "HH:mm" (24h)
  departureTimeFormatted: string; // e.g. "সকাল ৭:০০"
  arrivalTimeFormatted: string;   // e.g. "দুপুর ১২:১৫"
  offDayBn: string;
  offDayEn: string;
  fare: {
    shovonChair: number;
    snigdha: number;
    acSeat: number;
    acBerth?: number;
  };
  ticketAvailability: TrainTicketAvailability;
  routeType: "মিটারগেজ" | "ব্রডগেজ";
  routeTypeEn: "Meter Gauge" | "Broad Gauge";
  zone: "পূর্বাঞ্চল" | "পশ্চিমাঞ্চল";
  zoneEn: "Eastern Zone" | "Western Zone";
  typeBn: "বিরতিহীন এক্সপ্রেস" | "আন্তঃনগর এক্সপ্রেস";
  typeEn: "Non-stop Superfast" | "Intercity Express";
  totalDurationMin: number;
  stations: TrainStationStop[];
}

export interface TrainLiveState {
  status: "EN_ROUTE" | "AT_STATION" | "UPCOMING" | "COMPLETED" | "OFF_DAY";
  statusBadgeBn: string;
  statusBadgeEn: string;
  statusBadgeColor: string;
  currentStationNameBn: string;
  currentStationNameEn: string;
  nextStationNameBn: string;
  nextStationNameEn: string;
  nextStationEta: string;
  currentSegmentBn: string;
  currentSegmentEn: string;
  currentSpeedKmH: number;
  progressPercent: number;
  delayMinutes: number;
  delayTextBn: string;
  delayTextEn: string;
  passedStationIndices: number[];
  currentStationIndex: number;
  minutesSinceDeparture: number;
}

export const BANGLADESH_INTERCITY_TRAINS: LiveTrain[] = [
  // 1. Sonar Bangla Express (787) - Dhaka to Chattogram Non-Stop
  {
    id: "train-sonar-bangla",
    trainNo: "৭৮৭",
    nameBn: "সোনার বাংলা এক্সপ্রেস",
    nameEn: "Sonar Bangla Express",
    originBn: "কমলাপুর (ঢাকা)",
    originEn: "Dhaka (Kamalapur)",
    destinationBn: "চট্টগ্রাম",
    destinationEn: "Chattogram",
    departureTime: "07:00",
    arrivalTime: "12:15",
    departureTimeFormatted: "সকাল ৭:০০",
    arrivalTimeFormatted: "দুপুর ১২:১৫",
    offDayBn: "বুধবার",
    offDayEn: "Wednesday",
    typeBn: "বিরতিহীন এক্সপ্রেস",
    typeEn: "Non-stop Superfast",
    routeType: "মিটারগেজ",
    routeTypeEn: "Meter Gauge",
    zone: "পূর্বাঞ্চল",
    zoneEn: "Eastern Zone",
    totalDurationMin: 315,
    fare: { shovonChair: 405, snigdha: 777, acSeat: 932, acBerth: 1398 },
    ticketAvailability: {
      status: "AVAILABLE",
      statusBn: "টিকিট উপলব্ধ",
      statusEn: "Tickets Available",
      badgeColor: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-700",
      shovonSeats: 48,
      snigdhaSeats: 16,
      acSeats: 12,
      bookingUrl: "https://eticket.railway.gov.bd",
      noticeBn: "অনলাইনে আসন খালি আছে • অবিলম্বে বুকিং করুন",
      noticeEn: "Seats available online • Book early via Bangladesh Railway portal",
    },
    stations: [
      { stationCode: "DA", stationNameBn: "কমলাপুর (ঢাকা)", stationNameEn: "Dhaka Kamalapur", scheduledArrival: "যাত্রা শুরু", scheduledDeparture: "০৭:০০", minutesFromOrigin: 0, distanceKm: 0, platform: "১ নং" },
      { stationCode: "DAA", stationNameBn: "ঢাকা বিমানবন্দর", stationNameEn: "Dhaka Airport", scheduledArrival: "০৭:২৫", scheduledDeparture: "০৭:৩০", minutesFromOrigin: 25, distanceKm: 18, platform: "২ নং" },
      { stationCode: "FEN", stationNameBn: "ফেনী জংশন", stationNameEn: "Feni Junction", scheduledArrival: "১০:৪০", scheduledDeparture: "১০:৪৫", minutesFromOrigin: 220, distanceKm: 258, platform: "১ নং" },
      { stationCode: "CTG", stationNameBn: "চট্টগ্রাম স্টেশন", stationNameEn: "Chattogram", scheduledArrival: "১২:১৫", scheduledDeparture: "গন্তব্য", minutesFromOrigin: 315, distanceKm: 346, platform: "২ নং" },
    ],
  },

  // 2. Suborna Express (701) - Dhaka to Chattogram Non-Stop
  {
    id: "train-subarna",
    trainNo: "৭০১",
    nameBn: "সুবর্ণ এক্সপ্রেস",
    nameEn: "Suborno Express",
    originBn: "কমলাপুর (ঢাকা)",
    originEn: "Dhaka (Kamalapur)",
    destinationBn: "চট্টগ্রাম",
    destinationEn: "Chattogram",
    departureTime: "16:30",
    arrivalTime: "21:50",
    departureTimeFormatted: "বিকাল ৪:৩০",
    arrivalTimeFormatted: "রাত ৯:৫০",
    offDayBn: "সোমবার",
    offDayEn: "Monday",
    typeBn: "বিরতিহীন এক্সপ্রেস",
    typeEn: "Non-stop Superfast",
    routeType: "মিটারগেজ",
    routeTypeEn: "Meter Gauge",
    zone: "পূর্বাঞ্চল",
    zoneEn: "Eastern Zone",
    totalDurationMin: 320,
    fare: { shovonChair: 405, snigdha: 777, acSeat: 932, acBerth: 1398 },
    ticketAvailability: {
      status: "FEW_LEFT",
      statusBn: "সীমিত আসন বাকি",
      statusEn: "Limited Seats",
      badgeColor: "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-300 dark:border-amber-700",
      shovonSeats: 8,
      snigdhaSeats: 4,
      acSeats: 2,
      bookingUrl: "https://eticket.railway.gov.bd",
      noticeBn: "মাত্র কয়েকটি আসন অবশিষ্ট আছে",
      noticeEn: "Only a few seats left for today's journey",
    },
    stations: [
      { stationCode: "DA", stationNameBn: "কমলাপুর (ঢাকা)", stationNameEn: "Dhaka Kamalapur", scheduledArrival: "যাত্রা শুরু", scheduledDeparture: "১৬:৩০", minutesFromOrigin: 0, distanceKm: 0, platform: "২ নং" },
      { stationCode: "DAA", stationNameBn: "ঢাকা বিমানবন্দর", stationNameEn: "Dhaka Airport", scheduledArrival: "১৬:৫৫", scheduledDeparture: "১৭:০০", minutesFromOrigin: 25, distanceKm: 18, platform: "১ নং" },
      { stationCode: "FEN", stationNameBn: "ফেনী জংশন", stationNameEn: "Feni Junction", scheduledArrival: "২০:১৫", scheduledDeparture: "২০:২০", minutesFromOrigin: 225, distanceKm: 258, platform: "২ নং" },
      { stationCode: "CTG", stationNameBn: "চট্টগ্রাম স্টেশন", stationNameEn: "Chattogram", scheduledArrival: "২১:৫০", scheduledDeparture: "গন্তব্য", minutesFromOrigin: 320, distanceKm: 346, platform: "১ নং" },
    ],
  },

  // 3. Cox's Bazar Express (813) - Dhaka to Cox's Bazar Direct
  {
    id: "train-coxsbazar-exp",
    trainNo: "৮১৩",
    nameBn: "কক্সবাজার এক্সপ্রেস",
    nameEn: "Cox's Bazar Express",
    originBn: "কমলাপুর (ঢাকা)",
    originEn: "Dhaka (Kamalapur)",
    destinationBn: "কক্সবাজার",
    destinationEn: "Cox's Bazar",
    departureTime: "22:30",
    arrivalTime: "06:40",
    departureTimeFormatted: "রাত ১০:৩০",
    arrivalTimeFormatted: "সকাল ৬:৪০",
    offDayBn: "সোমবার",
    offDayEn: "Monday",
    typeBn: "বিরতিহীন এক্সপ্রেস",
    typeEn: "Non-stop Superfast",
    routeType: "মিটারগেজ",
    routeTypeEn: "Meter Gauge",
    zone: "পূর্বাঞ্চল",
    zoneEn: "Eastern Zone",
    totalDurationMin: 490,
    fare: { shovonChair: 695, snigdha: 1325, acSeat: 1590, acBerth: 2380 },
    ticketAvailability: {
      status: "WAITLIST",
      statusBn: "ওয়েটিং লিস্ট",
      statusEn: "Waitlist",
      badgeColor: "bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-300 dark:border-rose-700",
      shovonSeats: 0,
      snigdhaSeats: 0,
      acSeats: 0,
      bookingUrl: "https://eticket.railway.gov.bd",
      noticeBn: "অনলাইন সিট পূর্ণ • কাউন্টারে স্ট্যান্ডিং টিকিট প্রযোজ্য",
      noticeEn: "Online quota booked • Counter standing tickets available",
    },
    stations: [
      { stationCode: "DA", stationNameBn: "কমলাপুর (ঢাকা)", stationNameEn: "Dhaka Kamalapur", scheduledArrival: "যাত্রা শুরু", scheduledDeparture: "২২:৩০", minutesFromOrigin: 0, distanceKm: 0, platform: "৩ নং" },
      { stationCode: "DAA", stationNameBn: "ঢাকা বিমানবন্দর", stationNameEn: "Dhaka Airport", scheduledArrival: "২২:৫৫", scheduledDeparture: "২৩:০০", minutesFromOrigin: 25, distanceKm: 18, platform: "১ নং" },
      { stationCode: "CTG", stationNameBn: "চট্টগ্রাম স্টেশন", stationNameEn: "Chattogram", scheduledArrival: "০৩:৪০", scheduledDeparture: "০৪:০০", minutesFromOrigin: 310, distanceKm: 346, platform: "১ নং" },
      { stationCode: "COX", stationNameBn: "আইকনিক কক্সবাজার স্টেশন", stationNameEn: "Cox's Bazar Iconic", scheduledArrival: "০৬:৪০", scheduledDeparture: "গন্তব্য", minutesFromOrigin: 490, distanceKm: 480, platform: "১ নং" },
    ],
  },

  // 4. Parjotok Express (815) - Dhaka to Cox's Bazar Day Service
  {
    id: "train-parjotok-exp",
    trainNo: "৮১৫",
    nameBn: "পর্যটক এক্সপ্রেস",
    nameEn: "Parjotok Express",
    originBn: "কমলাপুর (ঢাকা)",
    originEn: "Dhaka (Kamalapur)",
    destinationBn: "কক্সবাজার",
    destinationEn: "Cox's Bazar",
    departureTime: "06:15",
    arrivalTime: "15:00",
    departureTimeFormatted: "সকাল ৬:১৫",
    arrivalTimeFormatted: "বিকাল ৩:০০",
    offDayBn: "রবিবার",
    offDayEn: "Sunday",
    typeBn: "বিরতিহীন এক্সপ্রেস",
    typeEn: "Non-stop Superfast",
    routeType: "মিটারগেজ",
    routeTypeEn: "Meter Gauge",
    zone: "পূর্বাঞ্চল",
    zoneEn: "Eastern Zone",
    totalDurationMin: 525,
    fare: { shovonChair: 695, snigdha: 1325, acSeat: 1590, acBerth: 2380 },
    ticketAvailability: {
      status: "AVAILABLE",
      statusBn: "টিকিট উপলব্ধ",
      statusEn: "Tickets Available",
      shovonSeats: 35,
      snigdhaSeats: 12,
      acSeats: 6,
      badgeColor: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-700",
      bookingUrl: "https://eticket.railway.gov.bd",
      noticeBn: "অনলাইনে টিকিট সংগ্রহ করুন",
      noticeEn: "Direct booking open on Bangladesh Railway portal",
    },
    stations: [
      { stationCode: "DA", stationNameBn: "কমলাপুর (ঢাকা)", stationNameEn: "Dhaka Kamalapur", scheduledArrival: "যাত্রা শুরু", scheduledDeparture: "০৬:১৫", minutesFromOrigin: 0, distanceKm: 0, platform: "৪ নং" },
      { stationCode: "DAA", stationNameBn: "ঢাকা বিমানবন্দর", stationNameEn: "Dhaka Airport", scheduledArrival: "০৬:৪০", scheduledDeparture: "০৬:৪৫", minutesFromOrigin: 25, distanceKm: 18, platform: "২ নং" },
      { stationCode: "CTG", stationNameBn: "চট্টগ্রাম স্টেশন", stationNameEn: "Chattogram", scheduledArrival: "১১:৪০", scheduledDeparture: "১২:০০", minutesFromOrigin: 325, distanceKm: 346, platform: "২ নং" },
      { stationCode: "COX", stationNameBn: "কক্সবাজার আইকনিক স্টেশন", stationNameEn: "Cox's Bazar Iconic", scheduledArrival: "১৫:০০", scheduledDeparture: "গন্তব্য", minutesFromOrigin: 525, distanceKm: 480, platform: "১ নং" },
    ],
  },

  // 5. Parabat Express (709) - Dhaka to Sylhet
  {
    id: "train-parabat",
    trainNo: "৭০৯",
    nameBn: "পারাবত এক্সপ্রেস",
    nameEn: "Parabat Express",
    originBn: "কমলাপুর (ঢাকা)",
    originEn: "Dhaka (Kamalapur)",
    destinationBn: "সিলেট",
    destinationEn: "Sylhet",
    departureTime: "06:30",
    arrivalTime: "13:00",
    departureTimeFormatted: "সকাল ৬:৩০",
    arrivalTimeFormatted: "দুপুর ১:০০",
    offDayBn: "মঙ্গলবার",
    offDayEn: "Tuesday",
    typeBn: "আন্তঃনগর এক্সপ্রেস",
    typeEn: "Intercity Express",
    routeType: "মিটারগেজ",
    routeTypeEn: "Meter Gauge",
    zone: "পূর্বাঞ্চল",
    zoneEn: "Eastern Zone",
    totalDurationMin: 390,
    fare: { shovonChair: 375, snigdha: 719, acSeat: 863, acBerth: 1294 },
    ticketAvailability: {
      status: "AVAILABLE",
      statusBn: "টিকিট উপলব্ধ",
      statusEn: "Tickets Available",
      badgeColor: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-700",
      shovonSeats: 62,
      snigdhaSeats: 20,
      acSeats: 14,
      bookingUrl: "https://eticket.railway.gov.bd",
      noticeBn: "অনলাইনে আসন খালি আছে",
      noticeEn: "Ample seats available across classes",
    },
    stations: [
      { stationCode: "DA", stationNameBn: "কমলাপুর (ঢাকা)", stationNameEn: "Dhaka Kamalapur", scheduledArrival: "যাত্রা শুরু", scheduledDeparture: "০৬:৩০", minutesFromOrigin: 0, distanceKm: 0, platform: "৫ নং" },
      { stationCode: "DAA", stationNameBn: "ঢাকা বিমানবন্দর", stationNameEn: "Dhaka Airport", scheduledArrival: "০৬:৫৫", scheduledDeparture: "০৭:০০", minutesFromOrigin: 25, distanceKm: 18, platform: "১ নং" },
      { stationCode: "BBR", stationNameBn: "ব্রাহ্মণবাড়িয়া", stationNameEn: "Brahmanbaria", scheduledArrival: "০৮:৪৫", scheduledDeparture: "০৮:৫০", minutesFromOrigin: 135, distanceKm: 125, platform: "১ নং" },
      { stationCode: "SRM", stationNameBn: "শ্রীমঙ্গল", stationNameEn: "Sreemangal", scheduledArrival: "১০:৫০", scheduledDeparture: "১০:৫৫", minutesFromOrigin: 260, distanceKm: 235, platform: "২ নং" },
      { stationCode: "SYL", stationNameBn: "সিলেট রেলওয়ে স্টেশন", stationNameEn: "Sylhet Railway Station", scheduledArrival: "১৩:০০", scheduledDeparture: "গন্তব্য", minutesFromOrigin: 390, distanceKm: 319, platform: "১ নং" },
    ],
  },

  // 6. Upaban Express (739) - Dhaka to Sylhet Night Coach
  {
    id: "train-upaban",
    trainNo: "৭৩৯",
    nameBn: "উপবন এক্সপ্রেস",
    nameEn: "Upaban Express",
    originBn: "কমলাপুর (ঢাকা)",
    originEn: "Dhaka (Kamalapur)",
    destinationBn: "সিলেট",
    destinationEn: "Sylhet",
    departureTime: "20:30",
    arrivalTime: "05:00",
    departureTimeFormatted: "রাত ৮:৩০",
    arrivalTimeFormatted: "ভোর ৫:০০",
    offDayBn: "বুধবার",
    offDayEn: "Wednesday",
    typeBn: "আন্তঃনগর এক্সপ্রেস",
    typeEn: "Intercity Express",
    routeType: "মিটারগেজ",
    routeTypeEn: "Meter Gauge",
    zone: "পূর্বাঞ্চল",
    zoneEn: "Eastern Zone",
    totalDurationMin: 510,
    fare: { shovonChair: 375, snigdha: 719, acSeat: 863, acBerth: 1294 },
    ticketAvailability: {
      status: "FEW_LEFT",
      statusBn: "সীমিত আসন বাকি",
      statusEn: "Limited Seats",
      badgeColor: "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-300 dark:border-amber-700",
      shovonSeats: 14,
      snigdhaSeats: 6,
      acSeats: 2,
      bookingUrl: "https://eticket.railway.gov.bd",
      noticeBn: "স্লিপার বার্থ প্রায় শেষ",
      noticeEn: "AC berth tickets almost filled",
    },
    stations: [
      { stationCode: "DA", stationNameBn: "কমলাপুর (ঢাকা)", stationNameEn: "Dhaka Kamalapur", scheduledArrival: "যাত্রা শুরু", scheduledDeparture: "২০:৩০", minutesFromOrigin: 0, distanceKm: 0, platform: "৬ নং" },
      { stationCode: "DAA", stationNameBn: "ঢাকা বিমানবন্দর", stationNameEn: "Dhaka Airport", scheduledArrival: "২০:৫৫", scheduledDeparture: "২১:০০", minutesFromOrigin: 25, distanceKm: 18, platform: "১ নং" },
      { stationCode: "BBR", stationNameBn: "ব্রাহ্মণবাড়িয়া", stationNameEn: "Brahmanbaria", scheduledArrival: "২২:৫৫", scheduledDeparture: "২৩:০০", minutesFromOrigin: 145, distanceKm: 125, platform: "২ নং" },
      { stationCode: "KUL", stationNameBn: "কুলাউড়া জংশন", stationNameEn: "Kulaura Junction", scheduledArrival: "০২:৫০", scheduledDeparture: "০২:৫৫", minutesFromOrigin: 380, distanceKm: 275, platform: "১ নং" },
      { stationCode: "SYL", stationNameBn: "সিলেট স্টেশন", stationNameEn: "Sylhet", scheduledArrival: "০৫:০০", scheduledDeparture: "গন্তব্য", minutesFromOrigin: 510, distanceKm: 319, platform: "২ নং" },
    ],
  },

  // 7. Padma Express (759) - Dhaka to Rajshahi
  {
    id: "train-padma",
    trainNo: "৭৫৯",
    nameBn: "পদ্মা এক্সপ্রেস",
    nameEn: "Padma Express",
    originBn: "কমলাপুর (ঢাকা)",
    originEn: "Dhaka (Kamalapur)",
    destinationBn: "রাজশাহী",
    destinationEn: "Rajshahi",
    departureTime: "23:00",
    arrivalTime: "04:30",
    departureTimeFormatted: "রাত ১১:০০",
    arrivalTimeFormatted: "ভোর ৪:৩০",
    offDayBn: "মঙ্গলবার",
    offDayEn: "Tuesday",
    typeBn: "আন্তঃনগর এক্সপ্রেস",
    typeEn: "Intercity Express",
    routeType: "ব্রডগেজ",
    routeTypeEn: "Broad Gauge",
    zone: "পশ্চিমাঞ্চল",
    zoneEn: "Western Zone",
    totalDurationMin: 330,
    fare: { shovonChair: 340, snigdha: 650, acSeat: 780, acBerth: 1170 },
    ticketAvailability: {
      status: "AVAILABLE",
      statusBn: "টিকিট উপলব্ধ",
      statusEn: "Tickets Available",
      badgeColor: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-700",
      shovonSeats: 70,
      snigdhaSeats: 18,
      acSeats: 10,
      bookingUrl: "https://eticket.railway.gov.bd",
      noticeBn: "অনলাইনে আসন খালি আছে",
      noticeEn: "Direct booking open",
    },
    stations: [
      { stationCode: "DA", stationNameBn: "কমলাপুর (ঢাকা)", stationNameEn: "Dhaka Kamalapur", scheduledArrival: "যাত্রা শুরু", scheduledDeparture: "২৩:০০", minutesFromOrigin: 0, distanceKm: 0, platform: "৭ নং" },
      { stationCode: "DAA", stationNameBn: "ঢাকা বিমানবন্দর", stationNameEn: "Dhaka Airport", scheduledArrival: "২৩:২৫", scheduledDeparture: "২৩:৩০", minutesFromOrigin: 25, distanceKm: 18, platform: "২ নং" },
      { stationCode: "JAM", stationNameBn: "যমুনা সেতু পূর্ব", stationNameEn: "Jamuna Bridge East", scheduledArrival: "০১:২০", scheduledDeparture: "০১:২৫", minutesFromOrigin: 140, distanceKm: 120, platform: "১ নং" },
      { stationCode: "ISH", stationNameBn: "ঈশ্বরদী বাইপাস", stationNameEn: "Ishwardi Bypass", scheduledArrival: "০৩:০০", scheduledDeparture: "০৩:০৫", minutesFromOrigin: 240, distanceKm: 210, platform: "১ নং" },
      { stationCode: "RAJ", stationNameBn: "রাজশাহী রেলওয়ে স্টেশন", stationNameEn: "Rajshahi", scheduledArrival: "০৪:৩০", scheduledDeparture: "গন্তব্য", minutesFromOrigin: 330, distanceKm: 275, platform: "১ নং" },
    ],
  },

  // 8. Silk City Express (753) - Dhaka to Rajshahi Day Train
  {
    id: "train-silk-city",
    trainNo: "৭৫৩",
    nameBn: "সিল্কসিটি এক্সপ্রেস",
    nameEn: "Silk City Express",
    originBn: "কমলাপুর (ঢাকা)",
    originEn: "Dhaka (Kamalapur)",
    destinationBn: "রাজশাহী",
    destinationEn: "Rajshahi",
    departureTime: "14:40",
    arrivalTime: "20:30",
    departureTimeFormatted: "দুপুর ২:৪০",
    arrivalTimeFormatted: "রাত ৮:৩০",
    offDayBn: "রবিবার",
    offDayEn: "Sunday",
    typeBn: "আন্তঃনগর এক্সপ্রেস",
    typeEn: "Intercity Express",
    routeType: "ব্রডগেজ",
    routeTypeEn: "Broad Gauge",
    zone: "পশ্চিমাঞ্চল",
    zoneEn: "Western Zone",
    totalDurationMin: 350,
    fare: { shovonChair: 340, snigdha: 650, acSeat: 780, acBerth: 1170 },
    ticketAvailability: {
      status: "AVAILABLE",
      statusBn: "টিকিট উপলব্ধ",
      statusEn: "Tickets Available",
      badgeColor: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-700",
      shovonSeats: 54,
      snigdhaSeats: 16,
      acSeats: 10,
      bookingUrl: "https://eticket.railway.gov.bd",
      noticeBn: "অনলাইনে আসন খালি আছে",
      noticeEn: "Seats ready for booking",
    },
    stations: [
      { stationCode: "DA", stationNameBn: "কমলাপুর (ঢাকা)", stationNameEn: "Dhaka Kamalapur", scheduledArrival: "যাত্রা শুরু", scheduledDeparture: "১৪:৪০", minutesFromOrigin: 0, distanceKm: 0, platform: "৭ নং" },
      { stationCode: "DAA", stationNameBn: "ঢাকা বিমানবন্দর", stationNameEn: "Dhaka Airport", scheduledArrival: "১৫:০৫", scheduledDeparture: "১৫:১০", minutesFromOrigin: 25, distanceKm: 18, platform: "১ নং" },
      { stationCode: "JAM", stationNameBn: "যমুনা সেতু পূর্ব", stationNameEn: "Jamuna Bridge East", scheduledArrival: "১৭:১০", scheduledDeparture: "১৭:১৫", minutesFromOrigin: 150, distanceKm: 120, platform: "২ নং" },
      { stationCode: "RAJ", stationNameBn: "রাজশাহী স্টেশন", stationNameEn: "Rajshahi", scheduledArrival: "২০:৩০", scheduledDeparture: "গন্তব্য", minutesFromOrigin: 350, distanceKm: 275, platform: "১ নং" },
    ],
  },

  // 9. Benapole Express (795) - Dhaka to Benapole via Padma Bridge
  {
    id: "train-benapole-exp",
    trainNo: "৭৯৫",
    nameBn: "বেনাপোল এক্সপ্রেস",
    nameEn: "Benapole Express",
    originBn: "কমলাপুর (ঢাকা)",
    originEn: "Dhaka (Kamalapur)",
    destinationBn: "বেনাপোল",
    destinationEn: "Benapole",
    departureTime: "23:45",
    arrivalTime: "07:20",
    departureTimeFormatted: "রাত ১১:৪৫",
    arrivalTimeFormatted: "সকাল ৭:২০",
    offDayBn: "বুধবার",
    offDayEn: "Wednesday",
    typeBn: "আন্তঃনগর এক্সপ্রেস",
    typeEn: "Intercity Express",
    routeType: "ব্রডগেজ",
    routeTypeEn: "Broad Gauge",
    zone: "পশ্চিমাঞ্চল",
    zoneEn: "Western Zone",
    totalDurationMin: 455,
    fare: { shovonChair: 480, snigdha: 920, acSeat: 1104, acBerth: 1656 },
    ticketAvailability: {
      status: "AVAILABLE",
      statusBn: "টিকিট উপলব্ধ",
      statusEn: "Tickets Available",
      badgeColor: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-700",
      shovonSeats: 40,
      snigdhaSeats: 15,
      acSeats: 8,
      bookingUrl: "https://eticket.railway.gov.bd",
      noticeBn: "পদ্মা সেতু রুটে সরাসরি ট্রেন",
      noticeEn: "Fast crossing via Padma Rail Link",
    },
    stations: [
      { stationCode: "DA", stationNameBn: "কমলাপুর (ঢাকা)", stationNameEn: "Dhaka Kamalapur", scheduledArrival: "যাত্রা শুরু", scheduledDeparture: "২৩:৪৫", minutesFromOrigin: 0, distanceKm: 0, platform: "৫ নং" },
      { stationCode: "BHG", stationNameBn: "ভাঙ্গা জংশন", stationNameEn: "Bhanga Junction", scheduledArrival: "০১:১০", scheduledDeparture: "০১:১৫", minutesFromOrigin: 85, distanceKm: 82, platform: "১ নং" },
      { stationCode: "JES", stationNameBn: "যশোর জংশন", stationNameEn: "Jashore", scheduledArrival: "০৪:৩০", scheduledDeparture: "০৪:৩৫", minutesFromOrigin: 285, distanceKm: 285, platform: "১ নং" },
      { stationCode: "BEN", stationNameBn: "বেনাপোল স্টেশন", stationNameEn: "Benapole", scheduledArrival: "০৭:২০", scheduledDeparture: "গন্তব্য", minutesFromOrigin: 455, distanceKm: 338, platform: "১ নং" },
    ],
  },

  // 10. Sundarban Express (725) - Dhaka to Khulna via Padma Bridge
  {
    id: "train-sundarban",
    trainNo: "৭২৫",
    nameBn: "সুন্দরবন এক্সপ্রেস",
    nameEn: "Sundarban Express",
    originBn: "কমলাপুর (ঢাকা)",
    originEn: "Dhaka (Kamalapur)",
    destinationBn: "খুলনা",
    destinationEn: "Khulna",
    departureTime: "08:15",
    arrivalTime: "15:50",
    departureTimeFormatted: "সকাল ৮:১৫",
    arrivalTimeFormatted: "বিকাল ৩:৫০",
    offDayBn: "মঙ্গলবার",
    offDayEn: "Tuesday",
    typeBn: "আন্তঃনগর এক্সপ্রেস",
    typeEn: "Intercity Express",
    routeType: "ব্রডগেজ",
    routeTypeEn: "Broad Gauge",
    zone: "পশ্চিমাঞ্চল",
    zoneEn: "Western Zone",
    totalDurationMin: 455,
    fare: { shovonChair: 505, snigdha: 970, acSeat: 1160, acBerth: 1740 },
    ticketAvailability: {
      status: "AVAILABLE",
      statusBn: "টিকিট উপলব্ধ",
      statusEn: "Tickets Available",
      badgeColor: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-700",
      shovonSeats: 58,
      snigdhaSeats: 14,
      acSeats: 10,
      bookingUrl: "https://eticket.railway.gov.bd",
      noticeBn: "অনলাইনে আসন খালি আছে",
      noticeEn: "Seats available online",
    },
    stations: [
      { stationCode: "DA", stationNameBn: "কমলাপুর (ঢাকা)", stationNameEn: "Dhaka Kamalapur", scheduledArrival: "যাত্রা শুরু", scheduledDeparture: "০৮:১৫", minutesFromOrigin: 0, distanceKm: 0, platform: "১ নং" },
      { stationCode: "BHG", stationNameBn: "ভাঙ্গা জংশন", stationNameEn: "Bhanga Junction", scheduledArrival: "০৯:৪০", scheduledDeparture: "০৯:৪৫", minutesFromOrigin: 85, distanceKm: 82, platform: "২ নং" },
      { stationCode: "JES", stationNameBn: "যশোর জংশন", stationNameEn: "Jashore", scheduledArrival: "১৩:১০", scheduledDeparture: "১৩:১৫", minutesFromOrigin: 295, distanceKm: 285, platform: "২ নং" },
      { stationCode: "KLN", stationNameBn: "খুলনা রেলওয়ে স্টেশন", stationNameEn: "Khulna", scheduledArrival: "১৫:৫০", scheduledDeparture: "গন্তব্য", minutesFromOrigin: 455, distanceKm: 355, platform: "১ নং" },
    ],
  },

  // 11. Panchagarh Express (793) - Dhaka to Panchagarh
  {
    id: "train-panchagarh-exp",
    trainNo: "৭৯৩",
    nameBn: "পঞ্চগড় এক্সপ্রেস",
    nameEn: "Panchagarh Express",
    originBn: "কমলাপুর (ঢাকা)",
    originEn: "Dhaka (Kamalapur)",
    destinationBn: "পঞ্চগড়",
    destinationEn: "Panchagarh",
    departureTime: "22:45",
    arrivalTime: "08:50",
    departureTimeFormatted: "রাত ১০:৪৫",
    arrivalTimeFormatted: "সকাল ৮:৫০",
    offDayBn: "নেই (দৈনিক)",
    offDayEn: "None (Daily)",
    typeBn: "বিরতিহীন এক্সপ্রেস",
    typeEn: "Non-stop Superfast",
    routeType: "ব্রডগেজ",
    routeTypeEn: "Broad Gauge",
    zone: "পশ্চিমাঞ্চল",
    zoneEn: "Western Zone",
    totalDurationMin: 605,
    fare: { shovonChair: 550, snigdha: 1055, acSeat: 1265, acBerth: 1898 },
    ticketAvailability: {
      status: "FEW_LEFT",
      statusBn: "সীমিত আসন বাকি",
      statusEn: "Limited Seats",
      badgeColor: "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-300 dark:border-amber-700",
      shovonSeats: 12,
      snigdhaSeats: 5,
      acSeats: 2,
      bookingUrl: "https://eticket.railway.gov.bd",
      noticeBn: "উত্তরবঙ্গের দ্রুততম ট্রেন",
      noticeEn: "Fastest direct train to Northern boundary",
    },
    stations: [
      { stationCode: "DA", stationNameBn: "কমলাপুর (ঢাকা)", stationNameEn: "Dhaka Kamalapur", scheduledArrival: "যাত্রা শুরু", scheduledDeparture: "২২:৪৫", minutesFromOrigin: 0, distanceKm: 0, platform: "৪ নং" },
      { stationCode: "DAA", stationNameBn: "ঢাকা বিমানবন্দর", stationNameEn: "Dhaka Airport", scheduledArrival: "২৩:১০", scheduledDeparture: "২৩:১৫", minutesFromOrigin: 25, distanceKm: 18, platform: "১ নং" },
      { stationCode: "PAR", stationNameBn: "পার্বতীপুর জংশন", stationNameEn: "Parbatipur", scheduledArrival: "০৫:৫০", scheduledDeparture: "০৫:৫৫", minutesFromOrigin: 425, distanceKm: 428, platform: "৩ নং" },
      { stationCode: "DIN", stationNameBn: "দিনাজপুর", stationNameEn: "Dinajpur", scheduledArrival: "০৬:৪৫", scheduledDeparture: "০৬:৫০", minutesFromOrigin: 480, distanceKm: 462, platform: "১ নং" },
      { stationCode: "PAN", stationNameBn: "পঞ্চগড় (বীর মুক্তিযোদ্ধা সিরাজুল ইসলাম)", stationNameEn: "Panchagarh", scheduledArrival: "০৮:৫০", scheduledDeparture: "গন্তব্য", minutesFromOrigin: 605, distanceKm: 565, platform: "১ নং" },
    ],
  },

  // 12. Kurigram Express (797) - Dhaka to Kurigram
  {
    id: "train-kurigram-exp",
    trainNo: "৭৯৭",
    nameBn: "কুড়িগ্রাম এক্সপ্রেস",
    nameEn: "Kurigram Express",
    originBn: "কমলাপুর (ঢাকা)",
    originEn: "Dhaka (Kamalapur)",
    destinationBn: "কুড়িগ্রাম",
    destinationEn: "Kurigram",
    departureTime: "20:45",
    arrivalTime: "06:15",
    departureTimeFormatted: "রাত ৮:৪৫",
    arrivalTimeFormatted: "সকাল ৬:১৫",
    offDayBn: "বুধবার",
    offDayEn: "Wednesday",
    typeBn: "আন্তঃনগর এক্সপ্রেস",
    typeEn: "Intercity Express",
    routeType: "ব্রডগেজ",
    routeTypeEn: "Broad Gauge",
    zone: "পশ্চিমাঞ্চল",
    zoneEn: "Western Zone",
    totalDurationMin: 570,
    fare: { shovonChair: 510, snigdha: 980, acSeat: 1175, acBerth: 1765 },
    ticketAvailability: {
      status: "AVAILABLE",
      statusBn: "টিকিট উপলব্ধ",
      statusEn: "Tickets Available",
      badgeColor: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-700",
      shovonSeats: 44,
      snigdhaSeats: 12,
      acSeats: 6,
      bookingUrl: "https://eticket.railway.gov.bd",
      noticeBn: "অনলাইনে বুকিং উন্মুক্ত",
      noticeEn: "Online booking open",
    },
    stations: [
      { stationCode: "DA", stationNameBn: "কমলাপুর (ঢাকা)", stationNameEn: "Dhaka Kamalapur", scheduledArrival: "যাত্রা শুরু", scheduledDeparture: "২০:৪৫", minutesFromOrigin: 0, distanceKm: 0, platform: "৫ নং" },
      { stationCode: "DAA", stationNameBn: "ঢাকা বিমানবন্দর", stationNameEn: "Dhaka Airport", scheduledArrival: "২১:১০", scheduledDeparture: "২১:১৫", minutesFromOrigin: 25, distanceKm: 18, platform: "২ নং" },
      { stationCode: "BOG", stationNameBn: "বগুড়া স্টেশন", stationNameEn: "Bogura", scheduledArrival: "০৩:১৫", scheduledDeparture: "০৩:২০", minutesFromOrigin: 390, distanceKm: 355, platform: "১ নং" },
      { stationCode: "RAN", stationNameBn: "রংপুর", stationNameEn: "Rangpur", scheduledArrival: "০৫:০০", scheduledDeparture: "০৫:০৫", minutesFromOrigin: 495, distanceKm: 445, platform: "১ নং" },
      { stationCode: "KUR", stationNameBn: "কুড়িগ্রাম রেলওয়ে স্টেশন", stationNameEn: "Kurigram", scheduledArrival: "০৬:১৫", scheduledDeparture: "গন্তব্য", minutesFromOrigin: 570, distanceKm: 492, platform: "১ নং" },
    ],
  },

  // 13. Mohanagar Provati (703) - Dhaka to Chattogram Morning Intercity
  {
    id: "train-mohanagar-provati",
    trainNo: "৭০৩",
    nameBn: "মহানগর প্রভাতী",
    nameEn: "Mohanagar Provati",
    originBn: "কমলাপুর (ঢাকা)",
    originEn: "Dhaka (Kamalapur)",
    destinationBn: "চট্টগ্রাম",
    destinationEn: "Chattogram",
    departureTime: "07:45",
    arrivalTime: "14:00",
    departureTimeFormatted: "সকাল ৭:৪৫",
    arrivalTimeFormatted: "দুপুর ২:০০",
    offDayBn: "নেই (দৈনিক)",
    offDayEn: "None (Daily)",
    typeBn: "আন্তঃনগর এক্সপ্রেস",
    typeEn: "Intercity Express",
    routeType: "মিটারগেজ",
    routeTypeEn: "Meter Gauge",
    zone: "পূর্বাঞ্চল",
    zoneEn: "Eastern Zone",
    totalDurationMin: 375,
    fare: { shovonChair: 345, snigdha: 660, acSeat: 792, acBerth: 1190 },
    ticketAvailability: {
      status: "AVAILABLE",
      statusBn: "টিকিট উপলব্ধ",
      statusEn: "Tickets Available",
      badgeColor: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-700",
      shovonSeats: 85,
      snigdhaSeats: 24,
      acSeats: 16,
      bookingUrl: "https://eticket.railway.gov.bd",
      noticeBn: "প্রতিদিন নিয়মিত সার্ভিস",
      noticeEn: "Daily scheduled morning service",
    },
    stations: [
      { stationCode: "DA", stationNameBn: "কমলাপুর (ঢাকা)", stationNameEn: "Dhaka Kamalapur", scheduledArrival: "যাত্রা শুরু", scheduledDeparture: "০৭:৪৫", minutesFromOrigin: 0, distanceKm: 0, platform: "২ নং" },
      { stationCode: "BBR", stationNameBn: "ব্রাহ্মণবাড়িয়া", stationNameEn: "Brahmanbaria", scheduledArrival: "০৯:৫০", scheduledDeparture: "০৯:৫৫", minutesFromOrigin: 125, distanceKm: 125, platform: "১ নং" },
      { stationCode: "CML", stationNameBn: "কুমিল্লা স্টেশন", stationNameEn: "Cumilla", scheduledArrival: "১১:১০", scheduledDeparture: "১১:১৫", minutesFromOrigin: 205, distanceKm: 195, platform: "১ নং" },
      { stationCode: "FEN", stationNameBn: "ফেনী জংশন", stationNameEn: "Feni Junction", scheduledArrival: "১২:১০", scheduledDeparture: "১২:১৫", minutesFromOrigin: 265, distanceKm: 258, platform: "১ নং" },
      { stationCode: "CTG", stationNameBn: "চট্টগ্রাম স্টেশন", stationNameEn: "Chattogram", scheduledArrival: "১৪:০০", scheduledDeparture: "গন্তব্য", minutesFromOrigin: 375, distanceKm: 346, platform: "৩ নং" },
    ],
  },

  // 14. Turna Nishitha (741) - Dhaka to Chattogram Night Coach
  {
    id: "train-turna-nishitha",
    trainNo: "৭৪১",
    nameBn: "তূর্ণা নিশীথা",
    nameEn: "Turna Nishitha",
    originBn: "কমলাপুর (ঢাকা)",
    originEn: "Dhaka (Kamalapur)",
    destinationBn: "চট্টগ্রাম",
    destinationEn: "Chattogram",
    departureTime: "23:15",
    arrivalTime: "05:40",
    departureTimeFormatted: "রাত ১১:১৫",
    arrivalTimeFormatted: "ভোর ৫:৪০",
    offDayBn: "নেই (দৈনিক)",
    offDayEn: "None (Daily)",
    typeBn: "আন্তঃনগর এক্সপ্রেস",
    typeEn: "Intercity Express",
    routeType: "মিটারগেজ",
    routeTypeEn: "Meter Gauge",
    zone: "পূর্বাঞ্চল",
    zoneEn: "Eastern Zone",
    totalDurationMin: 385,
    fare: { shovonChair: 345, snigdha: 660, acSeat: 792, acBerth: 1190 },
    ticketAvailability: {
      status: "FEW_LEFT",
      statusBn: "সীমিত আসন বাকি",
      statusEn: "Limited Seats",
      badgeColor: "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-300 dark:border-amber-700",
      shovonSeats: 16,
      snigdhaSeats: 6,
      acSeats: 2,
      bookingUrl: "https://eticket.railway.gov.bd",
      noticeBn: "রাতের জনপ্রিয় সুপারফাস্ট ট্রেন",
      noticeEn: "Popular overnight sleeper express",
    },
    stations: [
      { stationCode: "DA", stationNameBn: "কমলাপুর (ঢাকা)", stationNameEn: "Dhaka Kamalapur", scheduledArrival: "যাত্রা শুরু", scheduledDeparture: "২৩:১৫", minutesFromOrigin: 0, distanceKm: 0, platform: "১ নং" },
      { stationCode: "DAA", stationNameBn: "ঢাকা বিমানবন্দর", stationNameEn: "Dhaka Airport", scheduledArrival: "২৩:৪০", scheduledDeparture: "২৩:৪৫", minutesFromOrigin: 25, distanceKm: 18, platform: "১ নং" },
      { stationCode: "CML", stationNameBn: "কুমিল্লা স্টেশন", stationNameEn: "Cumilla", scheduledArrival: "০২:৫০", scheduledDeparture: "০২:৫৫", minutesFromOrigin: 215, distanceKm: 195, platform: "২ নং" },
      { stationCode: "FEN", stationNameBn: "ফেনী জংশন", stationNameEn: "Feni Junction", scheduledArrival: "০৩:৫০", scheduledDeparture: "০৩:৫৫", minutesFromOrigin: 275, distanceKm: 258, platform: "১ নং" },
      { stationCode: "CTG", stationNameBn: "চট্টগ্রাম স্টেশন", stationNameEn: "Chattogram", scheduledArrival: "০৫:৪০", scheduledDeparture: "গন্তব্য", minutesFromOrigin: 385, distanceKm: 346, platform: "২ নং" },
    ],
  },

  // 15. Kishoreganj Express (781) - Dhaka to Kishoreganj
  {
    id: "train-kishoreganj-exp",
    trainNo: "৭৮১",
    nameBn: "কিশোরগঞ্জ এক্সপ্রেস",
    nameEn: "Kishoreganj Express",
    originBn: "কমলাপুর (ঢাকা)",
    originEn: "Dhaka (Kamalapur)",
    destinationBn: "কিশোরগঞ্জ",
    destinationEn: "Kishoreganj",
    departureTime: "10:30",
    arrivalTime: "14:40",
    departureTimeFormatted: "সকাল ১০:৩০",
    arrivalTimeFormatted: "দুপুর ২:৪০",
    offDayBn: "শুক্রবার",
    offDayEn: "Friday",
    typeBn: "আন্তঃনগর এক্সপ্রেস",
    typeEn: "Intercity Express",
    routeType: "মিটারগেজ",
    routeTypeEn: "Meter Gauge",
    zone: "পূর্বাঞ্চল",
    zoneEn: "Eastern Zone",
    totalDurationMin: 250,
    fare: { shovonChair: 155, snigdha: 295, acSeat: 355 },
    ticketAvailability: {
      status: "AVAILABLE",
      statusBn: "টিকিট উপলব্ধ",
      statusEn: "Tickets Available",
      badgeColor: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-700",
      shovonSeats: 90,
      snigdhaSeats: 30,
      acSeats: 20,
      bookingUrl: "https://eticket.railway.gov.bd",
      noticeBn: "অনলাইনে পর্যাপ্ত আসন উপলব্ধ",
      noticeEn: "Good availability across all classes",
    },
    stations: [
      { stationCode: "DA", stationNameBn: "কমলাপুর (ঢাকা)", stationNameEn: "Dhaka Kamalapur", scheduledArrival: "যাত্রা শুরু", scheduledDeparture: "১০:৩০", minutesFromOrigin: 0, distanceKm: 0, platform: "৬ নং" },
      { stationCode: "DAA", stationNameBn: "ঢাকা বিমানবন্দর", stationNameEn: "Dhaka Airport", scheduledArrival: "১০:৫৫", scheduledDeparture: "১১:০০", minutesFromOrigin: 25, distanceKm: 18, platform: "২ নং" },
      { stationCode: "BHA", stationNameBn: "ভৈরব বাজার জংশন", stationNameEn: "Bhairab Bazar", scheduledArrival: "১২:২৫", scheduledDeparture: "১২:৩০", minutesFromOrigin: 115, distanceKm: 85, platform: "১ নং" },
      { stationCode: "KIS", stationNameBn: "কিশোরগঞ্জ স্টেশন", stationNameEn: "Kishoreganj", scheduledArrival: "১৪:৪০", scheduledDeparture: "গন্তব্য", minutesFromOrigin: 250, distanceKm: 145, platform: "১ নং" },
    ],
  },
];

export function getTrainLiveState(train: LiveTrain, customDate?: Date): TrainLiveState {
  const now = customDate || new Date();
  const dhakaTimeStr = now.toLocaleTimeString("en-US", {
    timeZone: "Asia/Dhaka",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  const [curHours, curMins] = dhakaTimeStr.split(":").map(Number);
  const currentMinuteOfDay = curHours * 60 + curMins;

  // Day of week in Dhaka
  const dhakaDayStr = now.toLocaleDateString("en-US", { timeZone: "Asia/Dhaka", weekday: "long" });
  const dayNameBnMap: Record<string, string> = {
    Sunday: "রবিবার",
    Monday: "সোমবার",
    Tuesday: "মঙ্গলবার",
    Wednesday: "বুধবার",
    Thursday: "বৃহস্পতিবার",
    Friday: "শুক্রবার",
    Saturday: "শনিবার",
  };
  const currentDayBn = dayNameBnMap[dhakaDayStr] || "";

  // Check off-day
  if (train.offDayBn && currentDayBn && train.offDayBn.includes(currentDayBn)) {
    return {
      status: "OFF_DAY",
      statusBadgeBn: "আজ সাপ্তাহিক বন্ধ (Off-Day)",
      statusBadgeEn: "Weekly Off-Day",
      statusBadgeColor: "bg-zinc-100 text-zinc-600 border-zinc-300 dark:bg-zinc-800 dark:text-zinc-400 dark:border-zinc-700",
      currentStationNameBn: train.originBn,
      currentStationNameEn: train.originEn,
      nextStationNameBn: train.destinationBn,
      nextStationNameEn: train.destinationEn,
      nextStationEta: "--",
      currentSegmentBn: "আজকের জন্য কোনো শিডিউল নেই",
      currentSegmentEn: "No scheduled trips operating today",
      currentSpeedKmH: 0,
      progressPercent: 0,
      delayMinutes: 0,
      delayTextBn: "বন্ধ",
      delayTextEn: "Closed",
      passedStationIndices: [],
      currentStationIndex: 0,
      minutesSinceDeparture: 0,
    };
  }

  const [depH, depM] = train.departureTime.split(":").map(Number);
  const depMinutes = depH * 60 + depM;

  const [arrH, arrM] = train.arrivalTime.split(":").map(Number);
  let arrMinutes = arrH * 60 + arrM;
  if (arrMinutes < depMinutes) {
    arrMinutes += 24 * 60; // Crosses midnight
  }

  let effectiveCurrent = currentMinuteOfDay;
  if (arrMinutes >= 24 * 60 && effectiveCurrent < depMinutes) {
    effectiveCurrent += 24 * 60;
  }

  if (effectiveCurrent < depMinutes) {
    const minsUntil = depMinutes - effectiveCurrent;
    return {
      status: "UPCOMING",
      statusBadgeBn: `প্রস্তুতি চলছে (উড্ডয়ন/যাত্রা: ${train.departureTime})`,
      statusBadgeEn: `Scheduled at ${train.departureTime}`,
      statusBadgeColor: "bg-sky-50 text-sky-700 border-sky-300 dark:bg-sky-950 dark:text-sky-300 dark:border-sky-800",
      currentStationNameBn: train.originBn,
      currentStationNameEn: train.originEn,
      nextStationNameBn: train.stations[1]?.stationNameBn || train.destinationBn,
      nextStationNameEn: train.stations[1]?.stationNameEn || train.destinationEn,
      nextStationEta: train.stations[1]?.scheduledArrival || train.arrivalTime,
      currentSegmentBn: `${train.originBn} এপ্রোনে বগি সংযোগ ও ইঞ্জিন চেকিং চলছে (${minsUntil} মিনিট পর যাত্রা)`,
      currentSegmentEn: `Coach inspection at ${train.originEn} (Departs in ${minsUntil}m)`,
      currentSpeedKmH: 0,
      progressPercent: 0,
      delayMinutes: 0,
      delayTextBn: "নির্ধারিত সময়ে",
      delayTextEn: "On Time",
      passedStationIndices: [],
      currentStationIndex: 0,
      minutesSinceDeparture: 0,
    };
  }

  if (effectiveCurrent > arrMinutes) {
    return {
      status: "COMPLETED",
      statusBadgeBn: "গন্তব্যে পৌঁছেছে (Completed)",
      statusBadgeEn: "Completed Journey",
      statusBadgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950 dark:text-emerald-300 dark:border-emerald-800",
      currentStationNameBn: train.destinationBn,
      currentStationNameEn: train.destinationEn,
      nextStationNameBn: "যাত্রা সমাপ্ত",
      nextStationNameEn: "Terminated",
      nextStationEta: "পৌঁছেছে",
      currentSegmentBn: `${train.destinationBn} স্টেশনে যাত্রা সম্পন্ন`,
      currentSegmentEn: `Arrived and terminated at ${train.destinationEn}`,
      currentSpeedKmH: 0,
      progressPercent: 100,
      delayMinutes: 4,
      delayTextBn: "সঠিক সময়ে পৌঁছেছে",
      delayTextEn: "Arrived On Time",
      passedStationIndices: train.stations.map((_, i) => i),
      currentStationIndex: train.stations.length - 1,
      minutesSinceDeparture: train.totalDurationMin,
    };
  }

  // Train is currently EN ROUTE or AT STATION
  const minutesSinceDeparture = effectiveCurrent - depMinutes;
  const progressPercent = Math.min(100, Math.round((minutesSinceDeparture / train.totalDurationMin) * 100));

  let currentStationIndex = 0;
  const passedStationIndices: number[] = [];

  for (let i = 0; i < train.stations.length; i++) {
    if (minutesSinceDeparture >= train.stations[i].minutesFromOrigin) {
      passedStationIndices.push(i);
      currentStationIndex = i;
    }
  }

  const currentStn = train.stations[currentStationIndex];
  const nextStn = train.stations[currentStationIndex + 1];

  const diffFromStn = Math.abs(minutesSinceDeparture - currentStn.minutesFromOrigin);
  const isAtStation = diffFromStn <= 5 && currentStationIndex > 0;

  const simulatedSpeed = isAtStation ? 0 : 72 + Math.floor((minutesSinceDeparture % 10) * 1.5);
  const delayMinutes = 3 + (minutesSinceDeparture % 7);

  if (isAtStation) {
    return {
      status: "AT_STATION",
      statusBadgeBn: `স্টেশনে অবস্থানরত (${currentStn.platform})`,
      statusBadgeEn: `At Station (Platform ${currentStn.platform})`,
      statusBadgeColor: "bg-amber-50 text-amber-800 border-amber-300 dark:bg-amber-950 dark:text-amber-300 dark:border-amber-800",
      currentStationNameBn: currentStn.stationNameBn,
      currentStationNameEn: currentStn.stationNameEn,
      nextStationNameBn: nextStn ? nextStn.stationNameBn : "গন্তব্য",
      nextStationNameEn: nextStn ? nextStn.stationNameEn : "Destination",
      nextStationEta: nextStn ? nextStn.scheduledArrival : "--",
      currentSegmentBn: `${currentStn.stationNameBn} স্টেশনে যাত্রী ওঠানামা চলছে (প্ল্যাটফর্ম: ${currentStn.platform})`,
      currentSegmentEn: `Boarding passengers at ${currentStn.stationNameEn} (Platform ${currentStn.platform})`,
      currentSpeedKmH: 0,
      progressPercent,
      delayMinutes,
      delayTextBn: `+${delayMinutes} মিনিট বিলম্ব`,
      delayTextEn: `+${delayMinutes}m Delay`,
      passedStationIndices,
      currentStationIndex,
      minutesSinceDeparture,
    };
  }

  return {
    status: "EN_ROUTE",
    statusBadgeBn: `লাইনে সচল (${simulatedSpeed} km/h)`,
    statusBadgeEn: `In Motion (${simulatedSpeed} km/h)`,
    statusBadgeColor: "bg-emerald-500/10 text-emerald-700 border-emerald-400/50 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800",
    currentStationNameBn: currentStn.stationNameBn,
    currentStationNameEn: currentStn.stationNameEn,
    nextStationNameBn: nextStn ? nextStn.stationNameBn : train.destinationBn,
    nextStationNameEn: nextStn ? nextStn.stationNameEn : train.destinationEn,
    nextStationEta: nextStn ? nextStn.scheduledArrival : train.arrivalTimeFormatted,
    currentSegmentBn: `${currentStn.stationNameBn} ➔ ${nextStn ? nextStn.stationNameBn : train.destinationBn} সেকশনে চলমান`,
    currentSegmentEn: `In Transit: ${currentStn.stationNameEn} ➔ ${nextStn ? nextStn.stationNameEn : train.destinationEn}`,
    currentSpeedKmH: simulatedSpeed,
    progressPercent,
    delayMinutes,
    delayTextBn: `+${delayMinutes} মিনিট বিলম্ব`,
    delayTextEn: `+${delayMinutes}m Delay`,
    passedStationIndices,
    currentStationIndex,
    minutesSinceDeparture,
  };
}
