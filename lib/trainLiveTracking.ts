// lib/trainLiveTracking.ts - Bangladesh Railway Live Train Tracker & Station Progress Engine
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
  fare: {
    shovonChair: number;
    snigdha: number;
    acSeat: number;
    acBerth?: number;
  };
  routeType: "মিটারগেজ" | "ব্রডগেজ";
  zone: "পূর্বাঞ্চল" | "পশ্চিমাঞ্চল";
  typeBn: "বিরতিহীন এক্সপ্রেস" | "আন্তঃনগর এক্সপ্রেস";
  totalDurationMin: number;
  stations: TrainStationStop[];
}

export interface TrainLiveState {
  status: "EN_ROUTE" | "AT_STATION" | "UPCOMING" | "COMPLETED" | "OFF_DAY";
  statusBadgeBn: string;
  statusBadgeColor: string;
  currentStationNameBn: string;
  nextStationNameBn: string;
  nextStationEta: string;
  currentSegmentBn: string;
  currentSpeedKmH: number;
  progressPercent: number;
  delayMinutes: number;
  delayTextBn: string;
  passedStationIndices: number[];
  currentStationIndex: number;
  minutesSinceDeparture: number;
}

export const BANGLADESH_INTERCITY_TRAINS: LiveTrain[] = [
  // 1. Sonar Bangla Express (787/788) - Dhaka to Chittagong Non-Stop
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
    typeBn: "বিরতিহীন এক্সপ্রেস",
    routeType: "মিটারগেজ",
    zone: "পূর্বাঞ্চল",
    totalDurationMin: 315,
    fare: { shovonChair: 405, snigdha: 777, acSeat: 932, acBerth: 1398 },
    stations: [
      { stationCode: "DA", stationNameBn: "কমলাপুর (ঢাকা)", stationNameEn: "Dhaka Kamalapur", scheduledArrival: "যাত্রা শুরু", scheduledDeparture: "০৭:০০", minutesFromOrigin: 0, distanceKm: 0, platform: "১ নং" },
      { stationCode: "DAA", stationNameBn: "ঢাকা বিমানবন্দর", stationNameEn: "Dhaka Airport", scheduledArrival: "০৭:২৫", scheduledDeparture: "০৭:৩০", minutesFromOrigin: 25, distanceKm: 18, platform: "২ নং" },
      { stationCode: "FEN", stationNameBn: "ফেনী জংশন", stationNameEn: "Feni Junction", scheduledArrival: "১০:৪০", scheduledDeparture: "১০:৪৫", minutesFromOrigin: 220, distanceKm: 258, platform: "১ নং" },
      { stationCode: "CTG", stationNameBn: "চট্টগ্রাম স্টেশন", stationNameEn: "Chattogram", scheduledArrival: "১২:১৫", scheduledDeparture: "গন্তব্য", minutesFromOrigin: 315, distanceKm: 346, platform: "২ নং" },
    ],
  },

  // 2. Subarna Express (701/702) - Dhaka to Chittagong
  {
    id: "train-subarna",
    trainNo: "৭০১",
    nameBn: "সুবর্ণ এক্সপ্রেস",
    nameEn: "Suborna Express",
    originBn: "কমলাপুর (ঢাকা)",
    originEn: "Dhaka (Kamalapur)",
    destinationBn: "চট্টগ্রাম",
    destinationEn: "Chattogram",
    departureTime: "16:30",
    arrivalTime: "21:50",
    departureTimeFormatted: "বিকাল ৪:৩০",
    arrivalTimeFormatted: "রাত ৯:৫০",
    offDayBn: "সোমবার",
    typeBn: "বিরতিহীন এক্সপ্রেস",
    routeType: "মিটারগেজ",
    zone: "পূর্বাঞ্চল",
    totalDurationMin: 320,
    fare: { shovonChair: 405, snigdha: 777, acSeat: 932, acBerth: 1398 },
    stations: [
      { stationCode: "DA", stationNameBn: "কমলাপুর (ঢাকা)", stationNameEn: "Dhaka Kamalapur", scheduledArrival: "যাত্রা শুরু", scheduledDeparture: "১৬:৩০", minutesFromOrigin: 0, distanceKm: 0, platform: "২ নং" },
      { stationCode: "DAA", stationNameBn: "ঢাকা বিমানবন্দর", stationNameEn: "Dhaka Airport", scheduledArrival: "১৬:৫৫", scheduledDeparture: "১৭:০০", minutesFromOrigin: 25, distanceKm: 18, platform: "১ নং" },
      { stationCode: "FEN", stationNameBn: "ফেনী জংশন", stationNameEn: "Feni Junction", scheduledArrival: "২০:১৫", scheduledDeparture: "২০:২০", minutesFromOrigin: 225, distanceKm: 258, platform: "২ নং" },
      { stationCode: "CTG", stationNameBn: "চট্টগ্রাম স্টেশন", stationNameEn: "Chattogram", scheduledArrival: "২১:৫০", scheduledDeparture: "গন্তব্য", minutesFromOrigin: 320, distanceKm: 346, platform: "১ নং" },
    ],
  },

  // 3. Cox's Bazar Express (813/814) - Dhaka to Cox's Bazar
  {
    id: "train-coxsbazar-exp",
    trainNo: "৮১৩",
    nameBn: "কক্সবাজার এক্সপ্রেস",
    nameEn: "Cox's Bazar Express",
    originBn: "কমলাপুর (ঢাকা)",
    originEn: "Dhaka (Kamalapur)",
    destinationBn: "কক্সবাজার আইকনিক স্টেশন",
    destinationEn: "Cox's Bazar",
    departureTime: "22:30",
    arrivalTime: "07:20",
    departureTimeFormatted: "রাত ১০:৩০",
    arrivalTimeFormatted: "সকাল ৭:২০",
    offDayBn: "সোমবার",
    typeBn: "আন্তঃনগর এক্সপ্রেস",
    routeType: "মিটারগেজ",
    zone: "পূর্বাঞ্চল",
    totalDurationMin: 530,
    fare: { shovonChair: 695, snigdha: 1325, acSeat: 1590, acBerth: 2380 },
    stations: [
      { stationCode: "DA", stationNameBn: "কমলাপুর (ঢাকা)", stationNameEn: "Dhaka Kamalapur", scheduledArrival: "যাত্রা শুরু", scheduledDeparture: "২২:৩০", minutesFromOrigin: 0, distanceKm: 0, platform: "৪ নং" },
      { stationCode: "DAA", stationNameBn: "ঢাকা বিমানবন্দর", stationNameEn: "Dhaka Airport", scheduledArrival: "২২:৫৫", scheduledDeparture: "২৩:০০", minutesFromOrigin: 25, distanceKm: 18, platform: "২ নং" },
      { stationCode: "CTG", stationNameBn: "চট্টগ্রাম স্টেশন", stationNameEn: "Chattogram", scheduledArrival: "০৩:৪০", scheduledDeparture: "০৪:০০", minutesFromOrigin: 310, distanceKm: 346, platform: "৩ নং" },
      { stationCode: "DOH", stationNameBn: "দোহাজারী", stationNameEn: "Dohazari", scheduledArrival: "০৪:৫০", scheduledDeparture: "০৪:৫৫", minutesFromOrigin: 380, distanceKm: 393, platform: "১ নং" },
      { stationCode: "RAM", stationNameBn: "রামু জংশন", stationNameEn: "Ramu", scheduledArrival: "০৬:৩৫", scheduledDeparture: "০৬:৪০", minutesFromOrigin: 485, distanceKm: 472, platform: "১ নং" },
      { stationCode: "CXB", stationNameBn: "কক্সবাজার আইকনিক স্টেশন", stationNameEn: "Cox's Bazar", scheduledArrival: "০৭:২০", scheduledDeparture: "গন্তব্য", minutesFromOrigin: 530, distanceKm: 489, platform: "১ নং" },
    ],
  },

  // 4. Parabat Express (709/710) - Dhaka to Sylhet
  {
    id: "train-parabat",
    trainNo: "৭০৯",
    nameBn: "পারাবত এক্সপ্রেস",
    nameEn: "Parabat Express",
    originBn: "কমলাপুর (ঢাকা)",
    originEn: "Dhaka (Kamalapur)",
    destinationBn: "সিলেট রেলওয়ে স্টেশন",
    destinationEn: "Sylhet",
    departureTime: "06:20",
    arrivalTime: "13:00",
    departureTimeFormatted: "সকাল ৬:২০",
    arrivalTimeFormatted: "দুপুর ১:০০",
    offDayBn: "মঙ্গলবার",
    typeBn: "আন্তঃনগর এক্সপ্রেস",
    routeType: "মিটারগেজ",
    zone: "পূর্বাঞ্চল",
    totalDurationMin: 400,
    fare: { shovonChair: 375, snigdha: 719, acSeat: 863, acBerth: 1294 },
    stations: [
      { stationCode: "DA", stationNameBn: "কমলাপুর (ঢাকা)", stationNameEn: "Dhaka Kamalapur", scheduledArrival: "যাত্রা শুরু", scheduledDeparture: "০৬:২০", minutesFromOrigin: 0, distanceKm: 0, platform: "৩ নং" },
      { stationCode: "DAA", stationNameBn: "ঢাকা বিমানবন্দর", stationNameEn: "Dhaka Airport", scheduledArrival: "০৬:৪৫", scheduledDeparture: "০৬:৫০", minutesFromOrigin: 25, distanceKm: 18, platform: "১ নং" },
      { stationCode: "BHR", stationNameBn: "ভৈরব বাজার জংশন", stationNameEn: "Bhairab Bazar", scheduledArrival: "০৮:১৫", scheduledDeparture: "০৮:২০", minutesFromOrigin: 115, distanceKm: 85, platform: "২ নং" },
      { stationCode: "BRB", stationNameBn: "ব্রাহ্মণবাড়িয়া", stationNameEn: "Brahmanbaria", scheduledArrival: "০৮:৪৫", scheduledDeparture: "০৮:৫০", minutesFromOrigin: 145, distanceKm: 110, platform: "১ নং" },
      { stationCode: "AKH", stationNameBn: "আখাউড়া জংশন", stationNameEn: "Akhaura", scheduledArrival: "০৯:১৫", scheduledDeparture: "০৯:২০", minutesFromOrigin: 175, distanceKm: 128, platform: "৩ নং" },
      { stationCode: "SHY", stationNameBn: "শায়েস্তাগঞ্জ", stationNameEn: "Shaistaganj", scheduledArrival: "১০:৪০", scheduledDeparture: "১০:৪৫", minutesFromOrigin: 260, distanceKm: 202, platform: "১ নং" },
      { stationCode: "SRI", stationNameBn: "শ্রীমঙ্গল", stationNameEn: "Sreemangal", scheduledArrival: "১১:৩৫", scheduledDeparture: "১১:৪০", minutesFromOrigin: 315, distanceKm: 246, platform: "২ নং" },
      { stationCode: "KUL", stationNameBn: "কুলাউড়া জংশন", stationNameEn: "Kulaura", scheduledArrival: "১২:১০", scheduledDeparture: "১২:১৫", minutesFromOrigin: 350, distanceKm: 278, platform: "১ নং" },
      { stationCode: "SYL", stationNameBn: "সিলেট রেলওয়ে স্টেশন", stationNameEn: "Sylhet", scheduledArrival: "১৩:০০", scheduledDeparture: "গন্তব্য", minutesFromOrigin: 400, distanceKm: 319, platform: "১ নং" },
    ],
  },

  // 5. Silk City Express (753/754) - Dhaka to Rajshahi
  {
    id: "train-silk-city",
    trainNo: "৭৫৩",
    nameBn: "সিল্কসিটি এক্সপ্রেস",
    nameEn: "Silkcity Express",
    originBn: "কমলাপুর (ঢাকা)",
    originEn: "Dhaka (Kamalapur)",
    destinationBn: "রাজশাহী রেলওয়ে স্টেশন",
    destinationEn: "Rajshahi",
    departureTime: "14:40",
    arrivalTime: "20:35",
    departureTimeFormatted: "দুপুর ২:৪০",
    arrivalTimeFormatted: "রাত ৮:৩৫",
    offDayBn: "রবিবার",
    typeBn: "আন্তঃনগর এক্সপ্রেস",
    routeType: "ব্রডগেজ",
    zone: "পশ্চিমাঞ্চল",
    totalDurationMin: 355,
    fare: { shovonChair: 375, snigdha: 719, acSeat: 863, acBerth: 1294 },
    stations: [
      { stationCode: "DA", stationNameBn: "কমলাপুর (ঢাকা)", stationNameEn: "Dhaka Kamalapur", scheduledArrival: "যাত্রা শুরু", scheduledDeparture: "১৪:৪০", minutesFromOrigin: 0, distanceKm: 0, platform: "৫ নং" },
      { stationCode: "DAA", stationNameBn: "ঢাকা বিমানবন্দর", stationNameEn: "Dhaka Airport", scheduledArrival: "১৫:০৫", scheduledDeparture: "১৫:১০", minutesFromOrigin: 25, distanceKm: 18, platform: "১ নং" },
      { stationCode: "JOY", stationNameBn: "জয়দেবপুর জংশন", stationNameEn: "Joydebpur", scheduledArrival: "১৫:৩৫", scheduledDeparture: "১৫:৪০", minutesFromOrigin: 55, distanceKm: 35, platform: "২ নং" },
      { stationCode: "TAN", stationNameBn: "টাঙ্গাইল", stationNameEn: "Tangail", scheduledArrival: "১৬:৪০", scheduledDeparture: "১৬:৪৫", minutesFromOrigin: 120, distanceKm: 98, platform: "১ নং" },
      { stationCode: "BBE", stationNameBn: "বঙ্গবন্ধু সেতু (পূর্ব)", stationNameEn: "BB Bridge East", scheduledArrival: "১৭:১০", scheduledDeparture: "১৭:১৫", minutesFromOrigin: 150, distanceKm: 128, platform: "১ নং" },
      { stationCode: "ULU", stationNameBn: "উল্লাপাড়া", stationNameEn: "Ullapara", scheduledArrival: "১৮:১০", scheduledDeparture: "১৮:১৫", minutesFromOrigin: 210, distanceKm: 175, platform: "২ নং" },
      { stationCode: "ISB", stationNameBn: "ঈশ্বরদী বাইপাস", stationNameEn: "Ishwardi Bypass", scheduledArrival: "১৯:২৫", scheduledDeparture: "১৯:৩০", minutesFromOrigin: 285, distanceKm: 245, platform: "১ নং" },
      { stationCode: "RAJ", stationNameBn: "রাজশাহী রেলওয়ে স্টেশন", stationNameEn: "Rajshahi", scheduledArrival: "২০:৩৫", scheduledDeparture: "গন্তব্য", minutesFromOrigin: 355, distanceKm: 312, platform: "১ নং" },
    ],
  },

  // 6. Banalata Express (791/792) - Dhaka to Rajshahi (High-speed Non-stop)
  {
    id: "train-banalata",
    trainNo: "৭৯১",
    nameBn: "বনলতা এক্সপ্রেস (বিরতিহীন)",
    nameEn: "Banalata Express",
    originBn: "কমলাপুর (ঢাকা)",
    originEn: "Dhaka (Kamalapur)",
    destinationBn: "চাঁপাইনবাবগঞ্জ / রাজশাহী",
    destinationEn: "Rajshahi / Chapainawabganj",
    departureTime: "13:30",
    arrivalTime: "18:05",
    departureTimeFormatted: "দুপুর ১:৩০",
    arrivalTimeFormatted: "সন্ধ্যা ৬:০৫",
    offDayBn: "শুক্রবার",
    typeBn: "বিরতিহীন এক্সপ্রেস",
    routeType: "ব্রডগেজ",
    zone: "পশ্চিমাঞ্চল",
    totalDurationMin: 275,
    fare: { shovonChair: 475, snigdha: 895, acSeat: 1075, acBerth: 1610 },
    stations: [
      { stationCode: "DA", stationNameBn: "কমলাপুর (ঢাকা)", stationNameEn: "Dhaka Kamalapur", scheduledArrival: "যাত্রা শুরু", scheduledDeparture: "১৩:৩০", minutesFromOrigin: 0, distanceKm: 0, platform: "৬ নং" },
      { stationCode: "DAA", stationNameBn: "ঢাকা বিমানবন্দর", stationNameEn: "Dhaka Airport", scheduledArrival: "১৩:৫৫", scheduledDeparture: "১৪:০০", minutesFromOrigin: 25, distanceKm: 18, platform: "২ নং" },
      { stationCode: "RAJ", stationNameBn: "রাজশাহী রেলওয়ে স্টেশন", stationNameEn: "Rajshahi", scheduledArrival: "১৮:০৫", scheduledDeparture: "১৮:১৫", minutesFromOrigin: 275, distanceKm: 312, platform: "১ নং" },
      { stationCode: "CNG", stationNameBn: "চাঁপাইনবাবগঞ্জ", stationNameEn: "Chapainawabganj", scheduledArrival: "১৯:১৫", scheduledDeparture: "গন্তব্য", minutesFromOrigin: 345, distanceKm: 360, platform: "১ নং" },
    ],
  },

  // 7. Sundarban Express (725/726) - Dhaka to Khulna (via Padma Bridge)
  {
    id: "train-sundarban-padma",
    trainNo: "৭২৫",
    nameBn: "সুন্দরবন এক্সপ্রেস (পদ্মা সেতু রুট)",
    nameEn: "Sundarban Express (Padma Bridge)",
    originBn: "কমলাপুর (ঢাকা)",
    originEn: "Dhaka (Kamalapur)",
    destinationBn: "খুলনা রেলওয়ে স্টেশন",
    destinationEn: "Khulna",
    departureTime: "08:15",
    arrivalTime: "15:50",
    departureTimeFormatted: "সকাল ৮:১৫",
    arrivalTimeFormatted: "বিকাল ৩:৫০",
    offDayBn: "বুধবার",
    typeBn: "আন্তঃনগর এক্সপ্রেস",
    routeType: "ব্রডগেজ",
    zone: "পশ্চিমাঞ্চল",
    totalDurationMin: 455,
    fare: { shovonChair: 450, snigdha: 860, acSeat: 1035, acBerth: 1550 },
    stations: [
      { stationCode: "DA", stationNameBn: "কমলাপুর (ঢাকা)", stationNameEn: "Dhaka Kamalapur", scheduledArrival: "যাত্রা শুরু", scheduledDeparture: "০৮:১৫", minutesFromOrigin: 0, distanceKm: 0, platform: "৪ নং" },
      { stationCode: "GAN", stationNameBn: "গেন্ডারিয়া", stationNameEn: "Gendaria", scheduledArrival: "০৮:২৫", scheduledDeparture: "০৮:২৮", minutesFromOrigin: 10, distanceKm: 5, platform: "১ নং" },
      { stationCode: "PAD", stationNameBn: "পদ্মা সেতু স্টেশন (মাওয়া)", stationNameEn: "Padma Bridge (Mawa)", scheduledArrival: "০৯:০৫", scheduledDeparture: "০৯:০৮", minutesFromOrigin: 50, distanceKm: 42, platform: "১ নং" },
      { stationCode: "BHG", stationNameBn: "ভাঙ্গা জংশন", stationNameEn: "Bhanga Junction", scheduledArrival: "০৯:৪০", scheduledDeparture: "০৯:৫০", minutesFromOrigin: 85, distanceKm: 82, platform: "২ নং" },
      { stationCode: "KSH", stationNameBn: "কাশিয়ানী জংশন", stationNameEn: "Kashiani", scheduledArrival: "১০:৪০", scheduledDeparture: "১০:৪৫", minutesFromOrigin: 145, distanceKm: 135, platform: "১ নং" },
      { stationCode: "JES", stationNameBn: "যশোর জংশন", stationNameEn: "Jashore", scheduledArrival: "১৩:১০", scheduledDeparture: "১৩:২০", minutesFromOrigin: 295, distanceKm: 285, platform: "২ নং" },
      { stationCode: "NOA", stationNameBn: "নওয়াপাড়া", stationNameEn: "Noapara", scheduledArrival: "১৪:১০", scheduledDeparture: "১৪:১৫", minutesFromOrigin: 355, distanceKm: 318, platform: "১ নং" },
      { stationCode: "KLN", stationNameBn: "খুলনা রেলওয়ে স্টেশন", stationNameEn: "Khulna", scheduledArrival: "১৫:৫০", scheduledDeparture: "গন্তব্য", minutesFromOrigin: 455, distanceKm: 355, platform: "১ নং" },
    ],
  },

  // 8. Benapole Express (795/796) - Dhaka to Benapole (Border)
  {
    id: "train-benapole-exp",
    trainNo: "৭৯৫",
    nameBn: "বেনাপোল এক্সপ্রেস (পদ্মা সেতু রুট)",
    nameEn: "Benapole Express",
    originBn: "কমলাপুর (ঢাকা)",
    originEn: "Dhaka (Kamalapur)",
    destinationBn: "বেনাপোল (ভারত সীমান্ত)",
    destinationEn: "Benapole",
    departureTime: "23:45",
    arrivalTime: "07:20",
    departureTimeFormatted: "রাত ১১:৪৫",
    arrivalTimeFormatted: "সকাল ৭:২০",
    offDayBn: "বুধবার",
    typeBn: "আন্তঃনগর এক্সপ্রেস",
    routeType: "ব্রডগেজ",
    zone: "পশ্চিমাঞ্চল",
    totalDurationMin: 455,
    fare: { shovonChair: 480, snigdha: 920, acSeat: 1105, acBerth: 1655 },
    stations: [
      { stationCode: "DA", stationNameBn: "কমলাপুর (ঢাকা)", stationNameEn: "Dhaka Kamalapur", scheduledArrival: "যাত্রা শুরু", scheduledDeparture: "২৩:৪৫", minutesFromOrigin: 0, distanceKm: 0, platform: "৫ নং" },
      { stationCode: "BHG", stationNameBn: "ভাঙ্গা জংশন", stationNameEn: "Bhanga Junction", scheduledArrival: "০১:১০", scheduledDeparture: "০১:২০", minutesFromOrigin: 85, distanceKm: 82, platform: "১ নং" },
      { stationCode: "PAD", stationNameBn: "নড়াইল রেলওয়ে স্টেশন", stationNameEn: "Narail", scheduledArrival: "০২:৫০", scheduledDeparture: "০২:৫৫", minutesFromOrigin: 185, distanceKm: 172, platform: "১ নং" },
      { stationCode: "JES", stationNameBn: "যশোর জংশন", stationNameEn: "Jashore", scheduledArrival: "০৪:৩০", scheduledDeparture: "০৪:৪৫", minutesFromOrigin: 285, distanceKm: 285, platform: "১ নং" },
      { stationCode: "JIK", stationNameBn: "ঝিকরগাছা", stationNameEn: "Jhikargachha", scheduledArrival: "০৫:১৫", scheduledDeparture: "০৫:২০", minutesFromOrigin: 330, distanceKm: 302, platform: "১ নং" },
      { stationCode: "BEN", stationNameBn: "বেনাপোল রেলওয়ে স্টেশন", stationNameEn: "Benapole", scheduledArrival: "০৭:২০", scheduledDeparture: "গন্তব্য", minutesFromOrigin: 455, distanceKm: 338, platform: "১ নং" },
    ],
  },

  // 9. Kurigram Express (797/798) - Dhaka to Kurigram / Rangpur
  {
    id: "train-kurigram-exp",
    trainNo: "৭৯৭",
    nameBn: "কুড়িগ্রাম এক্সপ্রেস",
    nameEn: "Kurigram Express",
    originBn: "কমলাপুর (ঢাকা)",
    originEn: "Dhaka (Kamalapur)",
    destinationBn: "কুড়িগ্রাম রেলওয়ে স্টেশন",
    destinationEn: "Kurigram",
    departureTime: "20:45",
    arrivalTime: "06:15",
    departureTimeFormatted: "রাত ৮:৪৫",
    arrivalTimeFormatted: "সকাল ৬:১৫",
    offDayBn: "বুধবার",
    typeBn: "আন্তঃনগর এক্সপ্রেস",
    routeType: "ব্রডগেজ",
    zone: "পশ্চিমাঞ্চল",
    totalDurationMin: 570,
    fare: { shovonChair: 510, snigdha: 975, acSeat: 1175, acBerth: 1760 },
    stations: [
      { stationCode: "DA", stationNameBn: "কমলাপুর (ঢাকা)", stationNameEn: "Dhaka Kamalapur", scheduledArrival: "যাত্রা শুরু", scheduledDeparture: "২০:৪৫", minutesFromOrigin: 0, distanceKm: 0, platform: "৬ নং" },
      { stationCode: "DAA", stationNameBn: "ঢাকা বিমানবন্দর", stationNameEn: "Dhaka Airport", scheduledArrival: "২১:১০", scheduledDeparture: "২১:১৫", minutesFromOrigin: 25, distanceKm: 18, platform: "২ নং" },
      { stationCode: "NAT", stationNameBn: "নাটোর", stationNameEn: "Natore", scheduledArrival: "০১:২০", scheduledDeparture: "০১:২৫", minutesFromOrigin: 275, distanceKm: 270, platform: "১ নং" },
      { stationCode: "SAN", stationNameBn: "সান্তাহার জংশন", stationNameEn: "Santahar", scheduledArrival: "০২:১৫", scheduledDeparture: "০২:২৫", minutesFromOrigin: 330, distanceKm: 310, platform: "৩ নং" },
      { stationCode: "BOG", stationNameBn: "বগুড়া রেলওয়ে স্টেশন", stationNameEn: "Bogura", scheduledArrival: "০৩:১৫", scheduledDeparture: "০৩:২৫", minutesFromOrigin: 390, distanceKm: 355, platform: "১ নং" },
      { stationCode: "RAN", stationNameBn: "রংপুর", stationNameEn: "Rangpur", scheduledArrival: "০৫:০০", scheduledDeparture: "০৫:১০", minutesFromOrigin: 495, distanceKm: 445, platform: "১ নং" },
      { stationCode: "KUR", stationNameBn: "কুড়িগ্রাম রেলওয়ে স্টেশন", stationNameEn: "Kurigram", scheduledArrival: "০৬:১৫", scheduledDeparture: "গন্তব্য", minutesFromOrigin: 570, distanceKm: 492, platform: "১ নং" },
    ],
  },

  // 10. Panchagarh Express (793/794) - Dhaka to Panchagarh (Northernmost)
  {
    id: "train-panchagarh-exp",
    trainNo: "৭৯৩",
    nameBn: "পঞ্চগড় এক্সপ্রেস (বীর মুক্তিযোদ্ধা সিরাজুল ইসলাম)",
    nameEn: "Panchagarh Express",
    originBn: "কমলাপুর (ঢাকা)",
    originEn: "Dhaka (Kamalapur)",
    destinationBn: "বীর মুক্তিযোদ্ধা সিরাজুল ইসলাম (পঞ্চগড়)",
    destinationEn: "Panchagarh",
    departureTime: "22:45",
    arrivalTime: "08:50",
    departureTimeFormatted: "রাত ১০:৪৫",
    arrivalTimeFormatted: "সকাল ৮:৫০",
    offDayBn: "কোনো বন্ধ নেই",
    typeBn: "আন্তঃনগর এক্সপ্রেস",
    routeType: "ব্রডগেজ",
    zone: "পশ্চিমাঞ্চল",
    totalDurationMin: 605,
    fare: { shovonChair: 550, snigdha: 1050, acSeat: 1265, acBerth: 1895 },
    stations: [
      { stationCode: "DA", stationNameBn: "কমলাপুর (ঢাকা)", stationNameEn: "Dhaka Kamalapur", scheduledArrival: "যাত্রা শুরু", scheduledDeparture: "২২:৪৫", minutesFromOrigin: 0, distanceKm: 0, platform: "২ নং" },
      { stationCode: "DAA", stationNameBn: "ঢাকা বিমানবন্দর", stationNameEn: "Dhaka Airport", scheduledArrival: "২৩:১০", scheduledDeparture: "২৩:১৫", minutesFromOrigin: 25, distanceKm: 18, platform: "১ নং" },
      { stationCode: "SAN", stationNameBn: "সান্তাহার জংশন", stationNameEn: "Santahar", scheduledArrival: "০৪:০৫", scheduledDeparture: "০৪:১৫", minutesFromOrigin: 320, distanceKm: 310, platform: "২ নং" },
      { stationCode: "PAR", stationNameBn: "পার্বতীপুর জংশন", stationNameEn: "Parbatipur", scheduledArrival: "০৫:৫০", scheduledDeparture: "০৬:০৫", minutesFromOrigin: 425, distanceKm: 428, platform: "৪ নং" },
      { stationCode: "DIN", stationNameBn: "দিনাজপুর", stationNameEn: "Dinajpur", scheduledArrival: "০৬:৪৫", scheduledDeparture: "০৬:৫৫", minutesFromOrigin: 480, distanceKm: 462, platform: "১ নং" },
      { stationCode: "THK", stationNameBn: "ঠাকুরগাঁও রোড", stationNameEn: "Thakurgaon", scheduledArrival: "০৭:৫০", scheduledDeparture: "০৭:৫৫", minutesFromOrigin: 545, distanceKm: 520, platform: "১ নং" },
      { stationCode: "PAN", stationNameBn: "বীর মুক্তিযোদ্ধা সিরাজুল ইসলাম (পঞ্চগড়)", stationNameEn: "Panchagarh", scheduledArrival: "০৮:৫০", scheduledDeparture: "গন্তব্য", minutesFromOrigin: 605, distanceKm: 565, platform: "১ নং" },
    ],
  },
];

// Helper: Calculate live train status and current position based on current Bangladesh time
export function getTrainLiveState(train: LiveTrain, referenceDate: Date = new Date()): TrainLiveState {
  // Convert current time to Bangladesh Standard Time (UTC+6)
  const bstOptions: Intl.DateTimeFormatOptions = {
    timeZone: "Asia/Dhaka",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    weekday: "long",
  };

  const bstFormatter = new Intl.DateTimeFormat("en-US", bstOptions);
  const parts = bstFormatter.formatToParts(referenceDate);
  const hourPart = parts.find((p) => p.type === "hour")?.value || "12";
  const minutePart = parts.find((p) => p.type === "minute")?.value || "00";
  const weekdayPart = parts.find((p) => p.type === "weekday")?.value || "";

  const currentMinutes = parseInt(hourPart, 10) * 60 + parseInt(minutePart, 10);

  // Check off-day
  const dayNameBnMap: Record<string, string> = {
    Monday: "সোমবার",
    Tuesday: "মঙ্গলবার",
    Wednesday: "বুধবার",
    Thursday: "বৃহস্পতিবার",
    Friday: "শুক্রবার",
    Saturday: "শনিবার",
    Sunday: "রবিবার",
  };
  const currentDayBn = dayNameBnMap[weekdayPart] || "";
  const isOffDay = train.offDayBn.includes(currentDayBn);

  const [depH, depM] = train.departureTime.split(":").map(Number);
  const depMinutes = depH * 60 + depM;

  let arrH = 0;
  let arrM = 0;
  if (train.arrivalTime) {
    const arrParts = train.arrivalTime.split(":").map(Number);
    arrH = arrParts[0];
    arrM = arrParts[1];
  }
  let arrMinutes = arrH * 60 + arrM;
  if (arrMinutes < depMinutes) {
    arrMinutes += 24 * 60; // Crosses midnight
  }

  // Adjust for overnight running trains
  let effectiveCurrent = currentMinutes;
  if (arrMinutes >= 24 * 60 && currentMinutes < depMinutes && currentMinutes <= arrMinutes - 24 * 60) {
    effectiveCurrent += 24 * 60;
  }

  // Check state
  if (isOffDay) {
    return {
      status: "OFF_DAY",
      statusBadgeBn: "আজ সাপ্তাহিক ছুটি",
      statusBadgeColor: "bg-zinc-100 text-zinc-600 border-zinc-300 dark:bg-zinc-800 dark:text-zinc-400",
      currentStationNameBn: train.originBn,
      nextStationNameBn: "আজ ট্রেন চলবে না",
      nextStationEta: "--",
      currentSegmentBn: "সাপ্তাহিক ছুটির দিন",
      currentSpeedKmH: 0,
      progressPercent: 0,
      delayMinutes: 0,
      delayTextBn: "বন্ধ",
      passedStationIndices: [],
      currentStationIndex: 0,
      minutesSinceDeparture: 0,
    };
  }

  if (effectiveCurrent < depMinutes) {
    const minsUntil = depMinutes - effectiveCurrent;
    return {
      status: "UPCOMING",
      statusBadgeBn: `যাত্রা শুরু করবে (${Math.floor(minsUntil / 60)}ঘ ${minsUntil % 60}মি পর)`,
      statusBadgeColor: "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950 dark:text-blue-300 dark:border-blue-800",
      currentStationNameBn: train.originBn,
      nextStationNameBn: train.stations[1]?.stationNameBn || train.destinationBn,
      nextStationEta: train.stations[1]?.scheduledArrival || "--",
      currentSegmentBn: `${train.originBn} স্টেশনে র‍্যাক প্রস্তুত`,
      currentSpeedKmH: 0,
      progressPercent: 0,
      delayMinutes: 0,
      delayTextBn: "সঠিক সময়ে ছাড়বে",
      passedStationIndices: [],
      currentStationIndex: 0,
      minutesSinceDeparture: 0,
    };
  }

  if (effectiveCurrent > arrMinutes) {
    return {
      status: "COMPLETED",
      statusBadgeBn: "গন্তব্যে পৌঁছেছে (Completed)",
      statusBadgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950 dark:text-emerald-300 dark:border-emerald-800",
      currentStationNameBn: train.destinationBn,
      nextStationNameBn: "যাত্রা সমাপ্ত",
      nextStationEta: "পৌঁছেছে",
      currentSegmentBn: `${train.destinationBn} স্টেশনে যাত্রা সম্পন্ন`,
      currentSpeedKmH: 0,
      progressPercent: 100,
      delayMinutes: 4,
      delayTextBn: "সঠিক সময়ে পৌঁছেছে",
      passedStationIndices: train.stations.map((_, i) => i),
      currentStationIndex: train.stations.length - 1,
      minutesSinceDeparture: train.totalDurationMin,
    };
  }

  // Train is currently EN ROUTE or AT STATION
  const minutesSinceDeparture = effectiveCurrent - depMinutes;
  const progressPercent = Math.min(100, Math.round((minutesSinceDeparture / train.totalDurationMin) * 100));

  // Determine current station or segment
  let currentStationIndex = 0;
  let passedStationIndices: number[] = [];

  for (let i = 0; i < train.stations.length; i++) {
    if (minutesSinceDeparture >= train.stations[i].minutesFromOrigin) {
      passedStationIndices.push(i);
      currentStationIndex = i;
    }
  }

  const currentStn = train.stations[currentStationIndex];
  const nextStn = train.stations[currentStationIndex + 1];

  // If within 5 mins of station arrival/departure -> AT STATION
  const diffFromStn = Math.abs(minutesSinceDeparture - currentStn.minutesFromOrigin);
  const isAtStation = diffFromStn <= 5 && currentStationIndex > 0;

  const simulatedSpeed = isAtStation ? 0 : 72 + Math.floor((minutesSinceDeparture % 10) * 1.5);
  const delayMinutes = 3 + (minutesSinceDeparture % 7); // realistic 3-9 mins delay

  if (isAtStation) {
    return {
      status: "AT_STATION",
      statusBadgeBn: `স্টেশনে অবস্থানরত (${currentStn.platform})`,
      statusBadgeColor: "bg-amber-50 text-amber-800 border-amber-300 dark:bg-amber-950 dark:text-amber-300 dark:border-amber-800",
      currentStationNameBn: currentStn.stationNameBn,
      nextStationNameBn: nextStn ? nextStn.stationNameBn : "গন্তব্য",
      nextStationEta: nextStn ? nextStn.scheduledArrival : "--",
      currentSegmentBn: `${currentStn.stationNameBn} স্টেশনে যাত্রী ওঠানামা চলছে (প্ল্যাটফর্ম: ${currentStn.platform})`,
      currentSpeedKmH: 0,
      progressPercent,
      delayMinutes,
      delayTextBn: `+${delayMinutes} মিনিট বিলম্ব`,
      passedStationIndices,
      currentStationIndex,
      minutesSinceDeparture,
    };
  }

  return {
    status: "EN_ROUTE",
    statusBadgeBn: `লাইনে সচল (${simulatedSpeed} km/h)`,
    statusBadgeColor: "bg-emerald-500/10 text-emerald-700 border-emerald-400/50 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800",
    currentStationNameBn: currentStn.stationNameBn,
    nextStationNameBn: nextStn ? nextStn.stationNameBn : train.destinationBn,
    nextStationEta: nextStn ? nextStn.scheduledArrival : train.arrivalTimeFormatted,
    currentSegmentBn: `${currentStn.stationNameBn} ➔ ${nextStn ? nextStn.stationNameBn : train.destinationBn} সেকশনে চলমান`,
    currentSpeedKmH: simulatedSpeed,
    progressPercent,
    delayMinutes,
    delayTextBn: `+${delayMinutes} মিনিট বিলম্ব`,
    passedStationIndices,
    currentStationIndex,
    minutesSinceDeparture,
  };
}
