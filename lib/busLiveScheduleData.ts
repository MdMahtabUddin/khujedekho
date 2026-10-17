// lib/busLiveScheduleData.ts - Real-Time Intercity Express Bus Timetable & Highway Radar Engine
// Supporting both UP (Dhaka ➔ Districts) and DOWN (Districts ➔ Dhaka) bidirectional schedules

export type BusTripDirection = "UP" | "DOWN";

export type BusLiveStatus =
  | "BOARDING" // Boarding passengers at counter / ready to depart
  | "DEPARTED" // Cruising on national highway
  | "REST_STOP" // 20-30 min highway food village / rest break
  | "ARRIVED" // Safely reached destination terminal
  | "SCHEDULED"; // Upcoming scheduled departure today/tonight

export interface BusCheckpoint {
  nameBn: string;
  nameEn: string;
  kmMark: number; // km from origin
  haltMin?: number;
}

export interface BusLiveTrip {
  id: string;
  coachNumber: string; // e.g. "GL-101", "HN-204"
  operatorBn: string;
  operatorEn: string;
  operatorCode: "GL" | "HN" | "SH" | "SM" | "EN" | "ST" | "DS" | "NB" | "LX" | "TB";
  regPlateNumber: string; // e.g. "ঢাকা মেট্রো-ব ১৫-৪২৩১"
  coachTypeBn: string;
  coachTypeEn: string;
  vehicleModel: string; // e.g. "Scania Multi-Axle K410", "MAN Double Decker Sleeper"
  direction: BusTripDirection; // "UP" = Dhaka to District, "DOWN" = District to Dhaka
  directionLabelBn: string; // e.g. "আপ ট্রিপ (ঢাকা ➔ কক্সবাজার)"
  originCityBn: string;
  originCityEn: string;
  originTerminalBn: string;
  originTerminalEn: string;
  destinationCityBn: string;
  destinationCityEn: string;
  destinationTerminalBn: string;
  destinationTerminalEn: string;
  divisionBn: string;
  corridorNameBn: string;
  scheduledDepartureTime: string; // "07:30 AM", "10:15 PM"
  departureHour24: number; // 0-23
  departureMinute: number; // 0-59
  durationHours: number; // e.g. 8.5
  durationTextBn: string;
  fareBdt: number;
  fareBn: string;
  countersDhaka: string[];
  countersDestination: string[];
  hotline: string;
  driverPhone: string;
  onlineBookingUrl: string;
  amenities: string[];
  checkpoints: BusCheckpoint[];
}

export interface CalculatedBusLiveState {
  status: BusLiveStatus;
  statusBadgeBn: string;
  statusBadgeEn: string;
  statusColor: string;
  currentSpeedKmH: number;
  progressPercent: number; // 0 - 100
  currentLocationBn: string;
  currentLocationEn: string;
  nextStopBn: string;
  nextStopEn: string;
  etaNextStopBn: string;
  etaNextStopEn: string;
  passedCheckpointsCount: number;
  totalCheckpointsCount: number;
  departureTimeFormatted: string;
  estimatedArrivalTimeFormatted: string;
  trafficStatus: "clear" | "moderate" | "congested";
  isRestBreak: boolean;
  restVillageNameBn?: string;
}

// -----------------------------------------------------------------------------
// STANDARD HIGHWAY CHECKPOINT TEMPLATES
// -----------------------------------------------------------------------------
const CHK_DHAKA_TO_CXB_UP: BusCheckpoint[] = [
  { nameBn: "পান্থপথ / সায়েদাবাদ কাউন্টার", nameEn: "Origin Counter", kmMark: 0 },
  { nameBn: "যাত্রাবাড়ী ফ্লাইওভার / কাঁচপুর ব্রিজ", nameEn: "Kanchpur Bridge", kmMark: 18 },
  { nameBn: "মেঘনা ও গোমতী সেতু প্লাজা", nameEn: "Meghna-Gomti Bridge", kmMark: 45 },
  { nameBn: "দাউদকান্দি বাইপাস", nameEn: "Daudkandi Bypass", kmMark: 72 },
  { nameBn: "কুমিল্লা পদুয়ার বাজার (হাইওয়ে ইন বিরতি)", nameEn: "Highway Inn Break", kmMark: 105, haltMin: 25 },
  { nameBn: "চৌদ্দগ্রাম মহাসড়ক", nameEn: "Chauddagram Highway", kmMark: 135 },
  { nameBn: "ফেনী মহিপাল ফ্লাইওভার", nameEn: "Feni Mohipal Flyover", kmMark: 165 },
  { nameBn: "মিরসরাই অর্থনৈতিক জোন লিঙ্ক", nameEn: "Mirsarai Link", kmMark: 200 },
  { nameBn: "সীতাকুণ্ড বাইপাস", nameEn: "Sitakunda Bypass", kmMark: 228 },
  { nameBn: "চট্টগ্রাম অলংকার / দামপাড়া", nameEn: "Chattogram Dampara", kmMark: 260 },
  { nameBn: "কর্ণফুলী শাহ আমানত সেতু", nameEn: "Karnaphuli Bridge", kmMark: 275 },
  { nameBn: "লোহাগাড়া হাইওয়ে", nameEn: "Lohagara Highway", kmMark: 320 },
  { nameBn: "চকরিয়া বাসস্ট্যান্ড", nameEn: "Chakaria Station", kmMark: 355 },
  { nameBn: "রামু বাইপাস মোড়", nameEn: "Ramu Bypass", kmMark: 388 },
  { nameBn: "কক্সবাজার কলাতলী বিচ টার্মিনাল", nameEn: "Cox's Bazar Kolatoli Beach", kmMark: 405 },
];

const CHK_CXB_TO_DHAKA_DOWN: BusCheckpoint[] = [
  { nameBn: "কক্সবাজার কলাতলী / ঝাউতলা কাউন্টার", nameEn: "Cox's Bazar Counter", kmMark: 0 },
  { nameBn: "রামু বাইপাস মোড়", nameEn: "Ramu Bypass", kmMark: 17 },
  { nameBn: "চকরিয়া হাইওয়ে স্টপ", nameEn: "Chakaria Stop", kmMark: 50 },
  { nameBn: "লোহাগাড়া মহাসড়ক", nameEn: "Lohagara Highway", kmMark: 85 },
  { nameBn: "কর্ণফুলী শাহ আমানত সেতু", nameEn: "Karnaphuli Bridge", kmMark: 130 },
  { nameBn: "চট্টগ্রাম একে খান / দামপাড়া", nameEn: "Chattogram AK Khan", kmMark: 145 },
  { nameBn: "সীতাকুণ্ড বাইপাস", nameEn: "Sitakunda Bypass", kmMark: 177 },
  { nameBn: "ফেনী মহিপাল ফ্লাইওভার", nameEn: "Feni Mohipal", kmMark: 240 },
  { nameBn: "কুমিল্লা পদুয়ার বাজার (ফুড ভিলেজ বিরতি)", nameEn: "Food Village Comilla Break", kmMark: 300, haltMin: 25 },
  { nameBn: "দাউদকান্দি ও গোমতী সেতু", nameEn: "Gomti Bridge", kmMark: 333 },
  { nameBn: "মেঘনা সেতু টোল প্লাজা", nameEn: "Meghna Toll Plaza", kmMark: 360 },
  { nameBn: "কাঁচপুর ব্রিজ ও যাত্রাবাড়ী", nameEn: "Jatrabari Flyover", kmMark: 387 },
  { nameBn: "ঢাকা সায়েদাবাদ / আরামবাগ / পান্থপথ", nameEn: "Dhaka Central Terminal", kmMark: 405 },
];

const CHK_DHAKA_TO_SYLHET_UP: BusCheckpoint[] = [
  { nameBn: "সায়েদাবাদ / মহাখালী বাস টার্মিনাল", nameEn: "Dhaka Terminal", kmMark: 0 },
  { nameBn: "কাঁচপুর ও নরসিংদী পাঁচদোনা", nameEn: "Pachdona Narsingdi", kmMark: 38 },
  { nameBn: "ভৈরব মেঘনা সেতু সংযোগ", nameEn: "Bhairab Meghna Bridge", kmMark: 82 },
  { nameBn: "ব্রাহ্মণবাড়িয়া সরাইল মোড়", nameEn: "Sarail Brahmanbaria", kmMark: 110 },
  { nameBn: "মাধবপুর ও উসমানপুর বিরতি", nameEn: "Usmanpur Rest Break", kmMark: 145, haltMin: 20 },
  { nameBn: "শায়েস্তাগঞ্জ নতুন ব্রিজ", nameEn: "Shayestaganj New Bridge", kmMark: 175 },
  { nameBn: "শেরপুর কুশিয়ারা সেতু", nameEn: "Sherpur Kushiara Bridge", kmMark: 205 },
  { nameBn: "ওসমানীনগর ও তাজপুর", nameEn: "Osmaninagar", kmMark: 225 },
  { nameBn: "সিলেট কদমতলী সেন্ট্রাল বাস টার্মিনাল", nameEn: "Sylhet Kodomtoli Terminal", kmMark: 248 },
];

const CHK_SYLHET_TO_DHAKA_DOWN: BusCheckpoint[] = [
  { nameBn: "সিলেট কদমতলী বাস টার্মিনাল", nameEn: "Sylhet Kodomtoli Terminal", kmMark: 0 },
  { nameBn: "ওসমানীনগর ও শেরপুর ব্রিজ", nameEn: "Sherpur Bridge", kmMark: 43 },
  { nameBn: "শায়েস্তাগঞ্জ নতুন ব্রিজ", nameEn: "Shayestaganj", kmMark: 73 },
  { nameBn: "মাধবপুর হোটেল নূরজাহান বিরতি", nameEn: "Hotel Noorjahan Break", kmMark: 103, haltMin: 20 },
  { nameBn: "সরাইল বিশ্বরোড ব্রাহ্মণবাড়িয়া", nameEn: "Sarail Biswaroad", kmMark: 138 },
  { nameBn: "ভৈরব মেঘনা সেতু", nameEn: "Bhairab Bridge", kmMark: 166 },
  { nameBn: "নরসিংদী পাঁচদোনা ও ভুলতা ফ্লাইওভার", nameEn: "Bhulta Flyover", kmMark: 210 },
  { nameBn: "ঢাকা সায়দাবাদ / মহাখালী বাস টার্মিনাল", nameEn: "Dhaka Central Terminal", kmMark: 248 },
];

const CHK_DHAKA_TO_RAJSHAHI_UP: BusCheckpoint[] = [
  { nameBn: "ঢাকা গাবতলী / কল্যাণপুর কাউন্টার", nameEn: "Dhaka Gabtoli Counter", kmMark: 0 },
  { nameBn: "সাভার ও নবীনগর স্মৃতিসৌধ", nameEn: "Savar Memorial", kmMark: 25 },
  { nameBn: "চন্দ্রা মোড় ও কালিয়াকৈর", nameEn: "Chandra Junction", kmMark: 45 },
  { nameBn: "মির্জাপুর ও টাঙ্গাইল বাইপাস", nameEn: "Tangail Bypass", kmMark: 85 },
  { nameBn: "যমুনা সেতু পূর্ব টোল প্লাজা", nameEn: "Jamuna Toll East", kmMark: 115 },
  { nameBn: "যমুনা বঙ্গবন্ধু সেতু পশ্চিম", nameEn: "Jamuna West", kmMark: 125 },
  { nameBn: "সিরাজগঞ্জ ফুড ভিলেজ বিরতি", nameEn: "Food Village Sirajganj Break", kmMark: 140, haltMin: 25 },
  { nameBn: "হাটিকুমরুল গোলচত্বর", nameEn: "Hatikumrul Circle", kmMark: 155 },
  { nameBn: "বনপাড়া বাইপাস নাটোর", nameEn: "Bonpara Bypass", kmMark: 200 },
  { nameBn: "নাটোর হরিশপুর বাইপাস", nameEn: "Natore Harishpur", kmMark: 220 },
  { nameBn: "রাজশাহী শিরোইল বাস টার্মিনাল", nameEn: "Rajshahi Shiroil Terminal", kmMark: 260 },
];

const CHK_RAJSHAHI_TO_DHAKA_DOWN: BusCheckpoint[] = [
  { nameBn: "রাজশাহী শিরোইল / তালাইমারী কাউন্টার", nameEn: "Rajshahi Shiroil Counter", kmMark: 0 },
  { nameBn: "নাটোর হরিশপুর বাইপাস", nameEn: "Natore Harishpur", kmMark: 40 },
  { nameBn: "বনপাড়া ও হাটিকুমরুল মোড়", nameEn: "Hatikumrul Junction", kmMark: 105 },
  { nameBn: "সিরাজগঞ্জ ফুড ভিলেজ প্লাস বিরতি", nameEn: "Food Village Plus Sirajganj", kmMark: 120, haltMin: 25 },
  { nameBn: "যমুনা বঙ্গবন্ধু সেতু পশ্চিম", nameEn: "Jamuna West", kmMark: 135 },
  { nameBn: "টাঙ্গাইল এলেঙ্গা বাইপাস", nameEn: "Elenga Tangail", kmMark: 175 },
  { nameBn: "চন্দ্রা মোড় ও সাভার", nameEn: "Chandra & Savar", kmMark: 235 },
  { nameBn: "ঢাকা কল্যাণপুর / গাবতলী টার্মিনাল", nameEn: "Dhaka Gabtoli Terminal", kmMark: 260 },
];

const CHK_DHAKA_TO_KHULNA_UP: BusCheckpoint[] = [
  { nameBn: "ঢাকা সায়েদাবাদ / আরামবাগ টার্মিনাল", nameEn: "Dhaka Sayedabad Terminal", kmMark: 0 },
  { nameBn: "ধোলাইপাড় ও জাতির পিতা বঙ্গবন্ধু এক্সপ্রেসওয়ে", nameEn: "Padma Expressway", kmMark: 12 },
  { nameBn: "পদ্মা সেতু উত্তর টোল প্লাজা (মাওয়া)", nameEn: "Mawa Toll Plaza", kmMark: 35 },
  { nameBn: "পদ্মা সেতু অতিক্রম (৬.১৫ কিমি)", nameEn: "Crossing Padma Bridge", kmMark: 42 },
  { nameBn: "ভাঙ্গা এক্সপ্রেসওয়ে জংশন", nameEn: "Bhanga Junction", kmMark: 65 },
  { nameBn: "মুকসুদপুর ও গোপালগঞ্জ বাইপাস (বিরতি)", nameEn: "Gopalganj Highway Break", kmMark: 110, haltMin: 20 },
  { nameBn: "বাগেরহাট কাটাখালী মোড়", nameEn: "Bagerhat Katakhali", kmMark: 160 },
  { nameBn: "রূপসা খানজাহান আলী সেতু", nameEn: "Rupsha Bridge", kmMark: 195 },
  { nameBn: "খুলনা সোনাডাঙ্গা / রয়্যাল মোড়", nameEn: "Khulna Sonadanga Terminal", kmMark: 215 },
];

const CHK_KHULNA_TO_DHAKA_DOWN: BusCheckpoint[] = [
  { nameBn: "খুলনা সোনাডাঙ্গা / রয়্যাল মোড় কাউন্টার", nameEn: "Khulna Royal Counter", kmMark: 0 },
  { nameBn: "রূপসা খানজাহান আলী সেতু", nameEn: "Rupsha Bridge", kmMark: 20 },
  { nameBn: "বাগেরহাট কাটাখালী মোড়", nameEn: "Katakhali Bagerhat", kmMark: 55 },
  { nameBn: "গোপালগঞ্জ বাইপাস (বিরতি পয়েন্ট)", nameEn: "Gopalganj Rest Stop", kmMark: 105, haltMin: 20 },
  { nameBn: "ভাঙ্গা এক্সপ্রেসওয়ে জংশন", nameEn: "Bhanga Junction", kmMark: 150 },
  { nameBn: "পদ্মা সেতু দক্ষিণ টোল প্লাজা (জাজিরা)", nameEn: "Jajira Toll Plaza", kmMark: 173 },
  { nameBn: "পদ্মা সেতু অতিক্রম (৬.১৫ কিমি)", nameEn: "Crossing Padma Bridge", kmMark: 180 },
  { nameBn: "মাওয়া ও ধোলাইপাড় এক্সপ্রেসওয়ে", nameEn: "Mawa-Dholaipar Expressway", kmMark: 203 },
  { nameBn: "ঢাকা সায়েদাবাদ / আরামবাগ সেন্ট্রাল", nameEn: "Dhaka Central Terminal", kmMark: 215 },
];

// -----------------------------------------------------------------------------
// COMPREHENSIVE BIDIRECTIONAL BUS TRIPS DATABASE (UP & DOWN)
// -----------------------------------------------------------------------------
export const BANGLADESH_LIVE_BUS_TRIPS: BusLiveTrip[] = [
  // ==========================================
  // 1. GREEN LINE PARIBAHAN (UP & DOWN)
  // ==========================================
  {
    id: "trip-gl-101",
    coachNumber: "GL-101",
    operatorBn: "গ্রিন লাইন পরিবহন",
    operatorEn: "Green Line Paribahan",
    operatorCode: "GL",
    regPlateNumber: "ঢাকা মেট্রো-ব ১৫-৪২৩১",
    coachTypeBn: "এসি স্লিপার ক্লাস (ডাবল ডেকার)",
    coachTypeEn: "AC Sleeper Double Decker",
    vehicleModel: "MAN Double Decker Sleeper (Germany)",
    direction: "UP",
    directionLabelBn: "আপ ট্রিপ (ঢাকা ➔ চট্টগ্রাম ➔ কক্সবাজার)",
    originCityBn: "ঢাকা",
    originCityEn: "Dhaka",
    originTerminalBn: "পান্থপথ সেন্ট্রাল হেড অফিস / সায়েদাবাদ",
    originTerminalEn: "Panthapath Central / Sayedabad",
    destinationCityBn: "কক্সবাজার",
    destinationCityEn: "Cox's Bazar",
    destinationTerminalBn: "কলাতলী বিচ সার্কেল / ঝাউতলা",
    destinationTerminalEn: "Kolatoli Beach Circle / Jhawtala",
    divisionBn: "চট্টগ্রাম",
    corridorNameBn: "ঢাকা-চট্টগ্রাম চারলেন হাইওয়ে (N1)",
    scheduledDepartureTime: "08:00 AM",
    departureHour24: 8,
    departureMinute: 0,
    durationHours: 8.5,
    durationTextBn: "৮ ঘণ্টা ৩০ মিনিট",
    fareBdt: 2500,
    fareBn: "২,৫০০ ৳",
    countersDhaka: ["পান্থপথ 01730-060000", "আরামবাগ 01730-060003", "সায়েদাবাদ 01730-060007"],
    countersDestination: ["কলাতলী 01730-060022", "ঝাউতলা 01730-060021", "দামপাড়া চট্টগ্রাম 01730-060025"],
    hotline: "16301",
    driverPhone: "01730-060091",
    onlineBookingUrl: "https://www.shohoz.com/bus-tickets",
    amenities: ["এসি স্লিপার বাঙ্ক", "হাই-স্পিড ওয়াইফাই", "মিনারেল ওয়াটার", "কম্বল ও কোলবালিশ", "ইউএসবি চার্জিং"],
    checkpoints: CHK_DHAKA_TO_CXB_UP,
  },
  {
    id: "trip-gl-102",
    coachNumber: "GL-102",
    operatorBn: "গ্রিন লাইন পরিবহন",
    operatorEn: "Green Line Paribahan",
    operatorCode: "GL",
    regPlateNumber: "ঢাকা মেট্রো-ব ১৫-৪২৩৮",
    coachTypeBn: "এসি মাল্টি-অ্যাক্সেল স্ক্যানিয়া",
    coachTypeEn: "AC Multi-Axle Scania K410",
    vehicleModel: "Scania Multi-Axle K410 (Sweden)",
    direction: "DOWN",
    directionLabelBn: "ডাউন ট্রিপ (কক্সবাজার ➔ চট্টগ্রাম ➔ ঢাকা)",
    originCityBn: "কক্সবাজার",
    originCityEn: "Cox's Bazar",
    originTerminalBn: "কলাতলী বিচ সার্কেল কাউন্টার",
    originTerminalEn: "Kolatoli Beach Circle Counter",
    destinationCityBn: "ঢাকা",
    destinationCityEn: "Dhaka",
    destinationTerminalBn: "পান্থপথ সেন্ট্রাল ও সায়েদাবাদ",
    destinationTerminalEn: "Panthapath Central & Sayedabad",
    divisionBn: "চট্টগ্রাম",
    corridorNameBn: "চট্টগ্রাম-ঢাকা চারলেন হাইওয়ে (N1)",
    scheduledDepartureTime: "09:30 AM",
    departureHour24: 9,
    departureMinute: 30,
    durationHours: 8.5,
    durationTextBn: "৮ ঘণ্টা ৩০ মিনিট",
    fareBdt: 1700,
    fareBn: "১,৭০০ ৳",
    countersDhaka: ["পান্থপথ 01730-060000", "আরামবাগ 01730-060003"],
    countersDestination: ["কলাতলী 01730-060022", "ঝাউতলা 01730-060021"],
    hotline: "16301",
    driverPhone: "01730-060092",
    onlineBookingUrl: "https://www.shohoz.com/bus-tickets",
    amenities: ["এসি বিজনেস রিক্লাইনার", "ফ্রি ওয়াইফাই", "মিনারেল ওয়াটার", "ফোন চার্জিং"],
    checkpoints: CHK_CXB_TO_DHAKA_DOWN,
  },
  {
    id: "trip-gl-103",
    coachNumber: "GL-103",
    operatorBn: "গ্রিন লাইন পরিবহন",
    operatorEn: "Green Line Paribahan",
    operatorCode: "GL",
    regPlateNumber: "ঢাকা মেট্রো-ব ১৪-৯৮০৫",
    coachTypeBn: "এসি স্লিপার ডাবল ডেকার",
    coachTypeEn: "AC Sleeper Double Decker",
    vehicleModel: "MAN Double Decker Sleeper",
    direction: "UP",
    directionLabelBn: "আপ ট্রিপ (ঢাকা ➔ কক্সবাজার নাইট)",
    originCityBn: "ঢাকা",
    originCityEn: "Dhaka",
    originTerminalBn: "পান্থপথ স্কয়ার হাসপাতাল সংলগ্ন",
    originTerminalEn: "Panthapath Square Terminal",
    destinationCityBn: "কক্সবাজার",
    destinationCityEn: "Cox's Bazar",
    destinationTerminalBn: "ঝাউতলা মেইন রোড কাউন্টার",
    destinationTerminalEn: "Jhawtala Main Counter",
    divisionBn: "চট্টগ্রাম",
    corridorNameBn: "ঢাকা-চট্টগ্রাম চারলেন হাইওয়ে (N1)",
    scheduledDepartureTime: "10:15 PM",
    departureHour24: 22,
    departureMinute: 15,
    durationHours: 8.5,
    durationTextBn: "৮ ঘণ্টা ৩০ মিনিট",
    fareBdt: 2500,
    fareBn: "২,৫০০ ৳",
    countersDhaka: ["পান্থপথ 01730-060000", "রাজারবাগ 01730-060001"],
    countersDestination: ["ঝাউতলা 01730-060021", "কলাতলী 01730-060022"],
    hotline: "16301",
    driverPhone: "01730-060093",
    onlineBookingUrl: "https://www.shohoz.com/bus-tickets",
    amenities: ["প্রিমিয়াম স্লিপার বেড", "ওয়াইফাই", "মিনারেল ওয়াটার", "কম্বল"],
    checkpoints: CHK_DHAKA_TO_CXB_UP,
  },

  // ==========================================
  // 2. HANIF ENTERPRISE (UP & DOWN)
  // ==========================================
  {
    id: "trip-hn-201",
    coachNumber: "HN-201",
    operatorBn: "হানিফ এন্টারপ্রাইজ",
    operatorEn: "Hanif Enterprise",
    operatorCode: "HN",
    regPlateNumber: "ঢাকা মেট্রো-ব ১৪-৮৯০১",
    coachTypeBn: "ভলভো মাল্টি-অ্যাক্সেল এসি",
    coachTypeEn: "Volvo B11R Multi-Axle AC",
    vehicleModel: "Volvo B11R Multi-Axle (Sweden)",
    direction: "UP",
    directionLabelBn: "আপ ট্রিপ (ঢাকা ➔ চট্টগ্রাম ➔ কক্সবাজার)",
    originCityBn: "ঢাকা",
    originCityEn: "Dhaka",
    originTerminalBn: "পান্থপথ / সায়েদাবাদ জনপথ মোড়",
    originTerminalEn: "Panthapath / Sayedabad",
    destinationCityBn: "কক্সবাজার",
    destinationCityEn: "Cox's Bazar",
    destinationTerminalBn: "কলাতলী মোড় প্রধান কাউন্টার",
    destinationTerminalEn: "Kolatoli Circle Terminal",
    divisionBn: "চট্টগ্রাম",
    corridorNameBn: "ঢাকা-চট্টগ্রাম চারলেন হাইওয়ে (N1)",
    scheduledDepartureTime: "08:30 AM",
    departureHour24: 8,
    departureMinute: 30,
    durationHours: 8.5,
    durationTextBn: "৮ ঘণ্টা ৩০ মিনিট",
    fareBdt: 1800,
    fareBn: "১,৮০০ ৳",
    countersDhaka: ["পান্থপথ 01713-402633", "সায়েদাবাদ 01713-402636", "আরামবাগ 01713-402635"],
    countersDestination: ["কলাতলী 01713-402670", "দামপাড়া চট্টগ্রাম 01713-402640"],
    hotline: "01713-402633",
    driverPhone: "01713-402688",
    onlineBookingUrl: "https://www.shohoz.com/bus-tickets",
    amenities: ["ভলভো আরামদায়ক আসন", "ওয়াইফাই", "পানি", "মোবাইল চার্জার"],
    checkpoints: CHK_DHAKA_TO_CXB_UP,
  },
  {
    id: "trip-hn-202",
    coachNumber: "HN-202",
    operatorBn: "হানিফ এন্টারপ্রাইজ",
    operatorEn: "Hanif Enterprise",
    operatorCode: "HN",
    regPlateNumber: "ঢাকা মেট্রো-ব ১৪-৮৯১২",
    coachTypeBn: "হাইনো ১জে চেয়ার কোচ (নন-এসি)",
    coachTypeEn: "Hino 1J Chair Coach (Non-AC)",
    vehicleModel: "Hino 1J Plus (Japan)",
    direction: "DOWN",
    directionLabelBn: "ডাউন ট্রিপ (চট্টগ্রাম ➔ ঢাকা)",
    originCityBn: "চট্টগ্রাম",
    originCityEn: "Chattogram",
    originTerminalBn: "দামপাড়া কেন্দ্রীয় বাস কাউন্টার",
    originTerminalEn: "Dampara Central Counter",
    destinationCityBn: "ঢাকা",
    destinationCityEn: "Dhaka",
    destinationTerminalBn: "সায়েদাবাদ জনপথ ও আরামবাগ",
    destinationTerminalEn: "Sayedabad & Arambagh",
    divisionBn: "চট্টগ্রাম",
    corridorNameBn: "চট্টগ্রাম-ঢাকা মহাসড়ক (N1)",
    scheduledDepartureTime: "02:00 PM",
    departureHour24: 14,
    departureMinute: 0,
    durationHours: 5.5,
    durationTextBn: "৫ ঘণ্টা ৩০ মিনিট",
    fareBdt: 680,
    fareBn: "৬৮০ ৳",
    countersDhaka: ["সায়েদাবাদ 01713-402636"],
    countersDestination: ["দামপাড়া 01713-402640", "একে খান 01713-402642"],
    hotline: "01713-402633",
    driverPhone: "01713-402689",
    onlineBookingUrl: "https://www.shohoz.com/bus-tickets",
    amenities: ["আরামদায়ক চেয়ার", "অন-টাইম হাইওয়ে রাইড"],
    checkpoints: [
      { nameBn: "চট্টগ্রাম দামপাড়া", nameEn: "Chattogram Dampara", kmMark: 0 },
      { nameBn: "সীতাকুণ্ড বাইপাস", nameEn: "Sitakunda", kmMark: 35 },
      { nameBn: "ফেনী মহিপাল", nameEn: "Feni Mohipal", kmMark: 95 },
      { nameBn: "কুমিল্লা পদুয়ার বাজার (বিরতি)", nameEn: "Comilla Break", kmMark: 155, haltMin: 20 },
      { nameBn: "মেঘনা সেতু", nameEn: "Meghna Bridge", kmMark: 215 },
      { nameBn: "ঢাকা সায়েদাবাদ টার্মিনাল", nameEn: "Dhaka Sayedabad", kmMark: 260 },
    ],
  },
  {
    id: "trip-hn-203",
    coachNumber: "HN-203",
    operatorBn: "হানিফ এন্টারপ্রাইজ",
    operatorEn: "Hanif Enterprise",
    operatorCode: "HN",
    regPlateNumber: "ঢাকা মেট্রো-ব ১৩-৫৬২১",
    coachTypeBn: "হুন্দাই ইউনিভার্স বিজনেস এসি",
    coachTypeEn: "Hyundai Universe AC Business",
    vehicleModel: "Hyundai Universe Noble (Korea)",
    direction: "UP",
    directionLabelBn: "আপ ট্রিপ (ঢাকা ➔ রাজশাহী)",
    originCityBn: "ঢাকা",
    originCityEn: "Dhaka",
    originTerminalBn: "কল্যাণপুর সেন্ট্রাল কাউন্টার",
    originTerminalEn: "Kallyanpur Central Counter",
    destinationCityBn: "রাজশাহী",
    destinationCityEn: "Rajshahi",
    destinationTerminalBn: "শিরোইল বাস টার্মিনাল",
    destinationTerminalEn: "Shiroil Bus Terminal",
    divisionBn: "রাজশাহী",
    corridorNameBn: "যমুনা সেতু পশ্চিম মহাসড়ক (N5/N6)",
    scheduledDepartureTime: "10:00 AM",
    departureHour24: 10,
    departureMinute: 0,
    durationHours: 5.5,
    durationTextBn: "৫ ঘণ্টা ৩০ মিনিট",
    fareBdt: 1200,
    fareBn: "১,২০০ ৳",
    countersDhaka: ["কল্যাণপুর 01713-402650", "গাবতলী 01713-402652"],
    countersDestination: ["শিরোইল রাজশাহী 01713-402680", "তালাইমারী 01713-402682"],
    hotline: "01713-402633",
    driverPhone: "01713-402690",
    onlineBookingUrl: "https://www.shohoz.com/bus-tickets",
    amenities: ["বিজনেস এসি রিক্লাইনার", "ওয়াইফাই", "মিনারেল ওয়াটার", "চার্জার"],
    checkpoints: CHK_DHAKA_TO_RAJSHAHI_UP,
  },

  // ==========================================
  // 3. SHOHAGH PARIBAHAN (UP & DOWN)
  // ==========================================
  {
    id: "trip-sh-301",
    coachNumber: "SH-301",
    operatorBn: "সোহাগ পরিবহন",
    operatorEn: "Shohagh Paribahan",
    operatorCode: "SH",
    regPlateNumber: "ঢাকা মেট্রো-ব ১৪-৭৮১২",
    coachTypeBn: "স্ক্যানিয়া মাল্টি-অ্যাক্সেল এসি",
    coachTypeEn: "Scania Multi-Axle K410",
    vehicleModel: "Scania K410 Multi-Axle (Sweden)",
    direction: "UP",
    directionLabelBn: "আপ ট্রিপ (ঢাকা ➔ চট্টগ্রাম)",
    originCityBn: "ঢাকা",
    originCityEn: "Dhaka",
    originTerminalBn: "মালিবাগ কেন্দ্রীয় হেড অফিস / পান্থপথ",
    originTerminalEn: "Malibagh Central / Panthapath",
    destinationCityBn: "চট্টগ্রাম",
    destinationCityEn: "Chattogram",
    destinationTerminalBn: "দামপাড়া এম এম আলী রোড",
    destinationTerminalEn: "Dampara MM Ali Road",
    divisionBn: "চট্টগ্রাম",
    corridorNameBn: "ঢাকা-চট্টগ্রাম চারলেন হাইওয়ে (N1)",
    scheduledDepartureTime: "07:30 AM",
    departureHour24: 7,
    departureMinute: 30,
    durationHours: 5.5,
    durationTextBn: "৫ ঘণ্টা ৩০ মিনিট",
    fareBdt: 1500,
    fareBn: "১,৫০০ ৳",
    countersDhaka: ["মালিবাগ 01711-612433", "পান্থপথ 01711-612434", "আরামবাগ 01711-612435"],
    countersDestination: ["দামপাড়া 01711-612440", "একে খান 01711-612441"],
    hotline: "01711-612433",
    driverPhone: "01711-612470",
    onlineBookingUrl: "https://www.shohoz.com/bus-tickets",
    amenities: ["লাক্সারি রিক্লাইনিং আসন", "ওয়াইফাই", "মিনারেল ওয়াটার", "ইউএসবি পোর্ট"],
    checkpoints: [
      { nameBn: "ঢাকা মালিবাগ / সায়েদাবাদ", nameEn: "Dhaka Malibagh", kmMark: 0 },
      { nameBn: "কাঁচপুর ও মেঘনা সেতু", nameEn: "Meghna Bridge", kmMark: 45 },
      { nameBn: "কুমিল্লা পদুয়ার বাজার (বিরতি)", nameEn: "Comilla Break", kmMark: 105, haltMin: 20 },
      { nameBn: "ফেনী মহিপাল ফ্লাইওভার", nameEn: "Feni Mohipal", kmMark: 165 },
      { nameBn: "সীতাকুণ্ড মহাসড়ক", nameEn: "Sitakunda Highway", kmMark: 228 },
      { nameBn: "চট্টগ্রাম দামপাড়া কেন্দ্রীয় টার্মিনাল", nameEn: "Chattogram Dampara", kmMark: 260 },
    ],
  },
  {
    id: "trip-sh-302",
    coachNumber: "SH-302",
    operatorBn: "সোহাগ পরিবহন",
    operatorEn: "Shohagh Paribahan",
    operatorCode: "SH",
    regPlateNumber: "ঢাকা মেট্রো-ব ১৪-৭৮১৫",
    coachTypeBn: "স্ক্যানিয়া মাল্টি-অ্যাক্সেল এসি",
    coachTypeEn: "Scania Multi-Axle K410",
    vehicleModel: "Scania K410 Multi-Axle",
    direction: "DOWN",
    directionLabelBn: "ডাউন ট্রিপ (চট্টগ্রাম ➔ ঢাকা)",
    originCityBn: "চট্টগ্রাম",
    originCityEn: "Chattogram",
    originTerminalBn: "দামপাড়া এম এম আলী রোড",
    originTerminalEn: "Dampara MM Ali Road",
    destinationCityBn: "ঢাকা",
    destinationCityEn: "Dhaka",
    destinationTerminalBn: "মালিবাগ ও পান্থপথ",
    destinationTerminalEn: "Malibagh & Panthapath",
    divisionBn: "চট্টগ্রাম",
    corridorNameBn: "চট্টগ্রাম-ঢাকা মহাসড়ক (N1)",
    scheduledDepartureTime: "11:30 AM",
    departureHour24: 11,
    departureMinute: 30,
    durationHours: 5.5,
    durationTextBn: "৫ ঘণ্টা ৩০ মিনিট",
    fareBdt: 1500,
    fareBn: "১,৫০০ ৳",
    countersDhaka: ["মালিবাগ 01711-612433"],
    countersDestination: ["দামপাড়া 01711-612440"],
    hotline: "01711-612433",
    driverPhone: "01711-612471",
    onlineBookingUrl: "https://www.shohoz.com/bus-tickets",
    amenities: ["স্ক্যানিয়া কমফোর্ট আসন", "ওয়াইফাই", "মিনারেল ওয়াটার"],
    checkpoints: [
      { nameBn: "চট্টগ্রাম দামপাড়া", nameEn: "Chattogram Dampara", kmMark: 0 },
      { nameBn: "সীতাকুণ্ড বাইপাস", nameEn: "Sitakunda", kmMark: 32 },
      { nameBn: "ফেনী মহিপাল", nameEn: "Feni Mohipal", kmMark: 95 },
      { nameBn: "কুমিল্লা বিরতি পয়েন্ট", nameEn: "Comilla Break", kmMark: 155, haltMin: 20 },
      { nameBn: "মেঘনা সেতু টোল", nameEn: "Meghna Toll", kmMark: 215 },
      { nameBn: "ঢাকা সায়েদাবাদ ও মালিবাগ", nameEn: "Dhaka Malibagh", kmMark: 260 },
    ],
  },
  {
    id: "trip-sh-303",
    coachNumber: "SH-303",
    operatorBn: "সোহাগ পরিবহন",
    operatorEn: "Shohagh Paribahan",
    operatorCode: "SH",
    regPlateNumber: "ঢাকা মেট্রো-ব ১৩-৬৭০২",
    coachTypeBn: "হুন্দাই এসি বিজনেস ক্লাস",
    coachTypeEn: "Hyundai Universe AC",
    vehicleModel: "Hyundai Universe AC",
    direction: "UP",
    directionLabelBn: "আপ ট্রিপ (ঢাকা ➔ যশোর ➔ বেনাপোল)",
    originCityBn: "ঢাকা",
    originCityEn: "Dhaka",
    originTerminalBn: "সায়েদাবাদ / পান্থপথ",
    originTerminalEn: "Sayedabad / Panthapath",
    destinationCityBn: "বেনাপোল",
    destinationCityEn: "Benapole",
    destinationTerminalBn: "বেনাপোল আন্তর্জাতিক চেকপোস্ট",
    destinationTerminalEn: "Benapole Checkpost",
    divisionBn: "খুলনা",
    corridorNameBn: "জাতির পিতা বঙ্গবন্ধু এক্সপ্রেসওয়ে ➔ পদ্মা সেতু (N8)",
    scheduledDepartureTime: "09:00 AM",
    departureHour24: 9,
    departureMinute: 0,
    durationHours: 5.5,
    durationTextBn: "৫ ঘণ্টা ৩০ মিনিট",
    fareBdt: 1400,
    fareBn: "১,৪০০ ৳",
    countersDhaka: ["পান্থপথ 01711-612434", "সায়েদাবাদ 01711-612436"],
    countersDestination: ["বেনাপোল 01711-612460", "যশোর মনিহার 01711-612458"],
    hotline: "01711-612433",
    driverPhone: "01711-612472",
    onlineBookingUrl: "https://www.shohoz.com/bus-tickets",
    amenities: ["এসি বিজনেস রিক্লাইনার", "পদ্মা সেতু এক্সপ্রেসওয়ে রুট", "ওয়াইফাই", "পানি"],
    checkpoints: [
      { nameBn: "ঢাকা সায়েদাবাদ কাউন্টার", nameEn: "Dhaka Sayedabad", kmMark: 0 },
      { nameBn: "ধোলাইপাড় এক্সপ্রেসওয়ে", nameEn: "Dholaipar Expressway", kmMark: 12 },
      { nameBn: "পদ্মা সেতু উত্তর টোল প্লাজা (মাওয়া)", nameEn: "Mawa Toll Plaza", kmMark: 35 },
      { nameBn: "পদ্মা সেতু অতিক্রম (৬.১৫ কিমি)", nameEn: "Padma Bridge", kmMark: 42 },
      { nameBn: "ভাঙ্গা এক্সপ্রেসওয়ে জংশন", nameEn: "Bhanga Junction", kmMark: 65 },
      { nameBn: "গোপালগঞ্জ বাইপাস (বিরতি)", nameEn: "Gopalganj Break", kmMark: 110, haltMin: 20 },
      { nameBn: "নড়াইল কালনা সেতু (মধুমতি সেতু)", nameEn: "Kalna Madhumati Bridge", kmMark: 155 },
      { nameBn: "যশোর মনিহার বাসস্ট্যান্ড", nameEn: "Jashore Monihar", kmMark: 195 },
      { nameBn: "বেনাপোল আন্তর্জাতিক ল্যান্ডপোর্ট", nameEn: "Benapole Landport", kmMark: 235 },
    ],
  },

  // ==========================================
  // 4. SHYAMOLI PARIBAHAN / NR TRAVELS (UP & DOWN)
  // ==========================================
  {
    id: "trip-sm-401",
    coachNumber: "SM-401",
    operatorBn: "শ্যামলী এন আর ট্রাভেলস",
    operatorEn: "Shyamoli NR Travels",
    operatorCode: "SM",
    regPlateNumber: "ঢাকা মেট্রো-ব ১৫-৯৮০১",
    coachTypeBn: "হুন্দাই ইউনিভার্স বিজনেস এসি",
    coachTypeEn: "Hyundai Universe AC Business",
    vehicleModel: "Hyundai Universe Noble (Korea)",
    direction: "UP",
    directionLabelBn: "আপ ট্রিপ (ঢাকা ➔ সিলেট)",
    originCityBn: "ঢাকা",
    originCityEn: "Dhaka",
    originTerminalBn: "সায়েদাবাদ / আরামবাগ",
    originTerminalEn: "Sayedabad / Arambagh",
    destinationCityBn: "সিলেট",
    destinationCityEn: "Sylhet",
    destinationTerminalBn: "কদমতলী কেন্দ্রীয় বাস টার্মিনাল",
    destinationTerminalEn: "Kodomtoli Bus Terminal",
    divisionBn: "সিলেট",
    corridorNameBn: "ঢাকা-সিলেট মহাসড়ক (N2)",
    scheduledDepartureTime: "08:15 AM",
    departureHour24: 8,
    departureMinute: 15,
    durationHours: 5.5,
    durationTextBn: "৫ ঘণ্টা ৩০ মিনিট",
    fareBdt: 1100,
    fareBn: "১,১০০ ৳",
    countersDhaka: ["আরামবাগ 01716-942154", "সায়েদাবাদ 01716-942155"],
    countersDestination: ["কদমতলী সিলেট 01716-942160", "হুমায়ুন রশীদ চত্বর 01716-942161"],
    hotline: "01716-942154",
    driverPhone: "01716-942180",
    onlineBookingUrl: "https://www.shohoz.com/bus-tickets",
    amenities: ["বিজনেস এসি রিক্লাইনার", "ওয়াইফাই", "মিনারেল ওয়াটার", "চার্জিং পয়েন্ট"],
    checkpoints: CHK_DHAKA_TO_SYLHET_UP,
  },
  {
    id: "trip-sm-402",
    coachNumber: "SM-402",
    operatorBn: "শ্যামলী এন আর ট্রাভেলস",
    operatorEn: "Shyamoli NR Travels",
    operatorCode: "SM",
    regPlateNumber: "ঢাকা মেট্রো-ব ১৫-৯৮১০",
    coachTypeBn: "হুন্দাই ইউনিভার্স বিজনেস এসি",
    coachTypeEn: "Hyundai Universe AC Business",
    vehicleModel: "Hyundai Universe Noble",
    direction: "DOWN",
    directionLabelBn: "ডাউন ট্রিপ (সিলেট ➔ ঢাকা)",
    originCityBn: "সিলেট",
    originCityEn: "Sylhet",
    originTerminalBn: "কদমতলী কেন্দ্রীয় বাস টার্মিনাল",
    originTerminalEn: "Kodomtoli Bus Terminal",
    destinationCityBn: "ঢাকা",
    destinationCityEn: "Dhaka",
    destinationTerminalBn: "আরামবাগ ও সায়েদাবাদ",
    destinationTerminalEn: "Arambagh & Sayedabad",
    divisionBn: "সিলেট",
    corridorNameBn: "সিলেট-ঢাকা মহাসড়ক (N2)",
    scheduledDepartureTime: "01:30 PM",
    departureHour24: 13,
    departureMinute: 30,
    durationHours: 5.5,
    durationTextBn: "৫ ঘণ্টা ৩০ মিনিট",
    fareBdt: 1100,
    fareBn: "১,১০০ ৳",
    countersDhaka: ["আরামবাগ 01716-942154"],
    countersDestination: ["কদমতলী সিলেট 01716-942160"],
    hotline: "01716-942154",
    driverPhone: "01716-942181",
    onlineBookingUrl: "https://www.shohoz.com/bus-tickets",
    amenities: ["বিজনেস এসি রিক্লাইনার", "ওয়াইফাই", "মিনারেল ওয়াটার"],
    checkpoints: CHK_SYLHET_TO_DHAKA_DOWN,
  },

  // ==========================================
  // 5. ENA TRANSPORT (UP & DOWN)
  // ==========================================
  {
    id: "trip-en-501",
    coachNumber: "EN-501",
    operatorBn: "এনা ট্রান্সপোর্ট",
    operatorEn: "Ena Transport",
    operatorCode: "EN",
    regPlateNumber: "ঢাকা মেট্রো-ব ১৪-৩২০১",
    coachTypeBn: "হুন্দাই এসি এক্সপ্রেস",
    coachTypeEn: "Hyundai AC Express",
    vehicleModel: "Hyundai Universe Express",
    direction: "UP",
    directionLabelBn: "আপ ট্রিপ (ঢাকা ➔ সিলেট নন-স্টপ)",
    originCityBn: "ঢাকা",
    originCityEn: "Dhaka",
    originTerminalBn: "মহাখালী বাস টার্মিনাল সেন্ট্রাল",
    originTerminalEn: "Mohakhali Terminal Central",
    destinationCityBn: "সিলেট",
    destinationCityEn: "Sylhet",
    destinationTerminalBn: "কদমতলী কেন্দ্রীয় বাস টার্মিনাল",
    destinationTerminalEn: "Kodomtoli Bus Terminal",
    divisionBn: "সিলেট",
    corridorNameBn: "ঢাকা-সিলেট মহাসড়ক (N2)",
    scheduledDepartureTime: "09:00 AM",
    departureHour24: 9,
    departureMinute: 0,
    durationHours: 5.0,
    durationTextBn: "৫ ঘণ্টা",
    fareBdt: 1050,
    fareBn: "১,০৫০ ৳",
    countersDhaka: ["মহাখালী 01869-802424", "ফকিরাপুল 01869-802425"],
    countersDestination: ["কদমতলী সিলেট 01869-802430", "হুমায়ুন রশীদ 01869-802431"],
    hotline: "01869-802424",
    driverPhone: "01869-802488",
    onlineBookingUrl: "https://www.shohoz.com/bus-tickets",
    amenities: ["এসি আরামদায়ক আসন", "হাইস্পিড কানেক্টিভিটি", "মিনারেল ওয়াটার"],
    checkpoints: CHK_DHAKA_TO_SYLHET_UP,
  },
  {
    id: "trip-en-502",
    coachNumber: "EN-502",
    operatorBn: "এনা ট্রান্সপোর্ট",
    operatorEn: "Ena Transport",
    operatorCode: "EN",
    regPlateNumber: "ঢাকা মেট্রো-ব ১৪-৩২০৯",
    coachTypeBn: "হাইনো ১জে চেয়ার কোচ (নন-এসি)",
    coachTypeEn: "Hino 1J Chair Coach (Non-AC)",
    vehicleModel: "Hino 1J Plus",
    direction: "DOWN",
    directionLabelBn: "ডাউন ট্রিপ (সিলেট ➔ ঢাকা)",
    originCityBn: "সিলেট",
    originCityEn: "Sylhet",
    originTerminalBn: "কদমতলী সেন্ট্রাল বাস টার্মিনাল",
    originTerminalEn: "Kodomtoli Central Terminal",
    destinationCityBn: "ঢাকা",
    destinationCityEn: "Dhaka",
    destinationTerminalBn: "মহাখালী কেন্দ্রীয় টার্মিনাল",
    destinationTerminalEn: "Mohakhali Central Terminal",
    divisionBn: "সিলেট",
    corridorNameBn: "সিলেট-ঢাকা মহাসড়ক (N2)",
    scheduledDepartureTime: "03:00 PM",
    departureHour24: 15,
    departureMinute: 0,
    durationHours: 5.5,
    durationTextBn: "৫ ঘণ্টা ৩০ মিনিট",
    fareBdt: 650,
    fareBn: "৬৫০ ৳",
    countersDhaka: ["মহাখালী 01869-802424"],
    countersDestination: ["কদমতলী 01869-802430"],
    hotline: "01869-802424",
    driverPhone: "01869-802489",
    onlineBookingUrl: "https://www.shohoz.com/bus-tickets",
    amenities: ["নিয়মিত চেয়ার কোচ", "দ্রুততম বিরতিহীন সার্ভিস"],
    checkpoints: CHK_SYLHET_TO_DHAKA_DOWN,
  },

  // ==========================================
  // 6. SAINTMARTIN TRAVELS (UP & DOWN)
  // ==========================================
  {
    id: "trip-st-601",
    coachNumber: "ST-601",
    operatorBn: "সেন্টমার্টিন ট্রাভেলস",
    operatorEn: "Saintmartin Travels",
    operatorCode: "ST",
    regPlateNumber: "ঢাকা মেট্রো-ব ১৫-১১১২",
    coachTypeBn: "এসি স্লিপার ক্লাস (মাল্টি-অ্যাক্সেল)",
    coachTypeEn: "AC Sleeper Multi-Axle",
    vehicleModel: "Volvo B11R Sleeper Suite",
    direction: "UP",
    directionLabelBn: "আপ ট্রিপ (ঢাকা ➔ কক্সবাজার টেকনাফ)",
    originCityBn: "ঢাকা",
    originCityEn: "Dhaka",
    originTerminalBn: "পান্থপথ / আরামবাগ কাউন্টার",
    originTerminalEn: "Panthapath / Arambagh",
    destinationCityBn: "কক্সবাজার",
    destinationCityEn: "Cox's Bazar",
    destinationTerminalBn: "কলাতলী বিচ সার্কেল ও ঝাউতলা",
    destinationTerminalEn: "Kolatoli Beach Circle",
    divisionBn: "চট্টগ্রাম",
    corridorNameBn: "ঢাকা-চট্টগ্রাম চারলেন হাইওয়ে (N1)",
    scheduledDepartureTime: "10:30 PM",
    departureHour24: 22,
    departureMinute: 30,
    durationHours: 8.5,
    durationTextBn: "৮ ঘণ্টা ৩০ মিনিট",
    fareBdt: 2400,
    fareBn: "২,৪০০ ৳",
    countersDhaka: ["পান্থপথ 01762-691340", "আরামবাগ 01762-691342"],
    countersDestination: ["কলাতলী 01762-691350", "ঝাউতলা 01762-691351"],
    hotline: "01762-691340",
    driverPhone: "01762-691380",
    onlineBookingUrl: "https://www.shohoz.com/bus-tickets",
    amenities: ["সিঙ্গেল ও ডাবল স্লিপার বেড", "হাইস্পিড ওয়াইফাই", "মিনারেল ওয়াটার", "কম্বল"],
    checkpoints: CHK_DHAKA_TO_CXB_UP,
  },
  {
    id: "trip-st-602",
    coachNumber: "ST-602",
    operatorBn: "সেন্টমার্টিন ট্রাভেলস",
    operatorEn: "Saintmartin Travels",
    operatorCode: "ST",
    regPlateNumber: "ঢাকা মেট্রো-ব ১৫-১১১৫",
    coachTypeBn: "এসি স্লিপার ক্লাস (মাল্টি-অ্যাক্সেল)",
    coachTypeEn: "AC Sleeper Multi-Axle",
    vehicleModel: "Volvo B11R Sleeper Suite",
    direction: "DOWN",
    directionLabelBn: "ডাউন ট্রিপ (কক্সবাজার ➔ ঢাকা)",
    originCityBn: "কক্সবাজার",
    originCityEn: "Cox's Bazar",
    originTerminalBn: "কলাতলী বিচ সার্কেল কাউন্টার",
    originTerminalEn: "Kolatoli Beach Counter",
    destinationCityBn: "ঢাকা",
    destinationCityEn: "Dhaka",
    destinationTerminalBn: "আরামবাগ ও পান্থপথ",
    destinationTerminalEn: "Arambagh & Panthapath",
    divisionBn: "চট্টগ্রাম",
    corridorNameBn: "চট্টগ্রাম-ঢাকা মহাসড়ক (N1)",
    scheduledDepartureTime: "11:00 PM",
    departureHour24: 23,
    departureMinute: 0,
    durationHours: 8.5,
    durationTextBn: "৮ ঘণ্টা ৩০ মিনিট",
    fareBdt: 2400,
    fareBn: "২,৪০০ ৳",
    countersDhaka: ["পান্থপথ 01762-691340"],
    countersDestination: ["কলাতলী 01762-691350"],
    hotline: "01762-691340",
    driverPhone: "01762-691381",
    onlineBookingUrl: "https://www.shohoz.com/bus-tickets",
    amenities: ["স্লিপার বেড", "মিনারেল ওয়াটার", "কম্বল", "চার্জিং পয়েন্ট"],
    checkpoints: CHK_CXB_TO_DHAKA_DOWN,
  },

  // ==========================================
  // 7. DESH TRAVELS (UP & DOWN)
  // ==========================================
  {
    id: "trip-ds-701",
    coachNumber: "DS-701",
    operatorBn: "দেশ ট্রাভেলস",
    operatorEn: "Desh Travels",
    operatorCode: "DS",
    regPlateNumber: "ঢাকা মেট্রো-ব ১৪-৫০১২",
    coachTypeBn: "হুন্দাই ইউনিভার্স বিজনেস এসি",
    coachTypeEn: "Hyundai Universe AC Business",
    vehicleModel: "Hyundai Universe Noble (Korea)",
    direction: "UP",
    directionLabelBn: "আপ ট্রিপ (ঢাকা ➔ রাজশাহী ➔ চাঁপাইনবাবগঞ্জ)",
    originCityBn: "ঢাকা",
    originCityEn: "Dhaka",
    originTerminalBn: "কল্যাণপুর / গাবতলী",
    originTerminalEn: "Kallyanpur / Gabtoli",
    destinationCityBn: "রাজশাহী",
    destinationCityEn: "Rajshahi",
    destinationTerminalBn: "শিরোইল সেন্ট্রাল টার্মিনাল",
    destinationTerminalEn: "Shiroil Terminal",
    divisionBn: "রাজশাহী",
    corridorNameBn: "যমুনা সেতু পশ্চিম হাইওয়ে (N5)",
    scheduledDepartureTime: "08:45 AM",
    departureHour24: 8,
    departureMinute: 45,
    durationHours: 5.5,
    durationTextBn: "৫ ঘণ্টা ৩০ মিনিট",
    fareBdt: 1200,
    fareBn: "১,২০০ ৳",
    countersDhaka: ["কল্যাণপুর 01786-880000", "গাবতলী 01786-880001"],
    countersDestination: ["শিরোইল 01786-880020", "তালাইমারী 01786-880021"],
    hotline: "01786-880000",
    driverPhone: "01786-880090",
    onlineBookingUrl: "https://www.shohoz.com/bus-tickets",
    amenities: ["বিজনেস এসি রিক্লাইনার", "ওয়াইফাই", "মিনারেল ওয়াটার", "ইউএসবি পোর্ট"],
    checkpoints: CHK_DHAKA_TO_RAJSHAHI_UP,
  },
  {
    id: "trip-ds-702",
    coachNumber: "DS-702",
    operatorBn: "দেশ ট্রাভেলস",
    operatorEn: "Desh Travels",
    operatorCode: "DS",
    regPlateNumber: "ঢাকা মেট্রো-ব ১৪-৫০১৫",
    coachTypeBn: "হুন্দাই ইউনিভার্স বিজনেস এসি",
    coachTypeEn: "Hyundai Universe AC Business",
    vehicleModel: "Hyundai Universe Noble",
    direction: "DOWN",
    directionLabelBn: "ডাউন ট্রিপ (রাজশাহী ➔ ঢাকা)",
    originCityBn: "রাজশাহী",
    originCityEn: "Rajshahi",
    originTerminalBn: "শিরোইল সেন্ট্রাল টার্মিনাল",
    originTerminalEn: "Shiroil Terminal",
    destinationCityBn: "ঢাকা",
    destinationCityEn: "Dhaka",
    destinationTerminalBn: "কল্যাণপুর ও গাবতলী",
    destinationTerminalEn: "Kallyanpur & Gabtoli",
    divisionBn: "রাজশাহী",
    corridorNameBn: "যমুনা সেতু ➔ ঢাকা মহাসড়ক (N5)",
    scheduledDepartureTime: "02:15 PM",
    departureHour24: 14,
    departureMinute: 15,
    durationHours: 5.5,
    durationTextBn: "৫ ঘণ্টা ৩০ মিনিট",
    fareBdt: 1200,
    fareBn: "১,২০০ ৳",
    countersDhaka: ["কল্যাণপুর 01786-880000"],
    countersDestination: ["শিরোইল 01786-880020"],
    hotline: "01786-880000",
    driverPhone: "01786-880091",
    onlineBookingUrl: "https://www.shohoz.com/bus-tickets",
    amenities: ["বিজনেস এসি রিক্লাইনার", "ওয়াইফাই", "মিনারেল ওয়াটার"],
    checkpoints: CHK_RAJSHAHI_TO_DHAKA_DOWN,
  },

  // ==========================================
  // 8. NABIL PARIBAHAN (UP & DOWN)
  // ==========================================
  {
    id: "trip-nb-801",
    coachNumber: "NB-801",
    operatorBn: "নাবিল পরিবহন",
    operatorEn: "Nabil Paribahan",
    operatorCode: "NB",
    regPlateNumber: "ঢাকা মেট্রো-ব ১৫-৩৩১১",
    coachTypeBn: "এসি স্লিপার ও বিজনেস ক্লাস",
    coachTypeEn: "AC Sleeper & Business",
    vehicleModel: "Scania Multi-Axle Sleeper",
    direction: "UP",
    directionLabelBn: "আপ ট্রিপ (ঢাকা ➔ বগুড়া ➔ রংপুর ➔ কুড়িগ্রাম)",
    originCityBn: "ঢাকা",
    originCityEn: "Dhaka",
    originTerminalBn: "কল্যাণপুর / গাবতলী টার্মিনাল",
    originTerminalEn: "Kallyanpur / Gabtoli",
    destinationCityBn: "রংপুর",
    destinationCityEn: "Rangpur",
    destinationTerminalBn: "কামারপাড়া কেন্দ্রীয় বাস টার্মিনাল",
    destinationTerminalEn: "Kamarpara Central Terminal",
    divisionBn: "রংপুর",
    corridorNameBn: "ঢাকা-বগুড়া-রংপুর মহাসড়ক (N5)",
    scheduledDepartureTime: "09:30 AM",
    departureHour24: 9,
    departureMinute: 30,
    durationHours: 7.0,
    durationTextBn: "৭ ঘণ্টা",
    fareBdt: 1600,
    fareBn: "১,৬০০ ৳",
    countersDhaka: ["কল্যাণপুর 01711-450410", "গাবতলী 01711-450411"],
    countersDestination: ["কামারপাড়া রংপুর 01711-450430", "বগুড়া চারমাথা 01711-450425"],
    hotline: "01711-450410",
    driverPhone: "01711-450488",
    onlineBookingUrl: "https://www.shohoz.com/bus-tickets",
    amenities: ["স্লিপার বার্থ", "ওয়াইফাই", "মিনারেল ওয়াটার", "ফোন চার্জার"],
    checkpoints: [
      { nameBn: "ঢাকা কল্যাণপুর", nameEn: "Dhaka Kallyanpur", kmMark: 0 },
      { nameBn: "সাভার ও চন্দ্রা মোড়", nameEn: "Chandra Junction", kmMark: 45 },
      { nameBn: "যমুনা সেতু পূর্ব ও পশ্চিম", nameEn: "Jamuna Bridge", kmMark: 120 },
      { nameBn: "সিরাজগঞ্জ ফুড ভিলেজ (বিরতি)", nameEn: "Food Village Break", kmMark: 140, haltMin: 25 },
      { nameBn: "বগুড়া চারমাথা কেন্দ্রীয় বাস টার্মিনাল", nameEn: "Bogura Charmatha", kmMark: 210 },
      { nameBn: "গোবিন্দগঞ্জ হাইওয়ে", nameEn: "Gobindaganj", kmMark: 245 },
      { nameBn: "পলাশবাড়ী মোড়", nameEn: "Palashbari", kmMark: 275 },
      { nameBn: "রংপুর কামারপাড়া বাস টার্মিনাল", nameEn: "Rangpur Kamarpara Terminal", kmMark: 315 },
    ],
  },
  {
    id: "trip-nb-802",
    coachNumber: "NB-802",
    operatorBn: "নাবিল পরিবহন",
    operatorEn: "Nabil Paribahan",
    operatorCode: "NB",
    regPlateNumber: "ঢাকা মেট্রো-ব ১৫-৩৩১৬",
    coachTypeBn: "এসি স্লিপার ও বিজনেস ক্লাস",
    coachTypeEn: "AC Sleeper & Business",
    vehicleModel: "Scania Multi-Axle Sleeper",
    direction: "DOWN",
    directionLabelBn: "ডাউন ট্রিপ (রংপুর ➔ বগুড়া ➔ ঢাকা)",
    originCityBn: "রংপুর",
    originCityEn: "Rangpur",
    originTerminalBn: "কামারপাড়া কেন্দ্রীয় বাস টার্মিনাল",
    originTerminalEn: "Kamarpara Central Terminal",
    destinationCityBn: "ঢাকা",
    destinationCityEn: "Dhaka",
    destinationTerminalBn: "কল্যাণপুর ও গাবতলী",
    destinationTerminalEn: "Kallyanpur & Gabtoli",
    divisionBn: "রংপুর",
    corridorNameBn: "রংপুর-বগুড়া-ঢাকা মহাসড়ক (N5)",
    scheduledDepartureTime: "03:30 PM",
    departureHour24: 15,
    departureMinute: 30,
    durationHours: 7.0,
    durationTextBn: "৭ ঘণ্টা",
    fareBdt: 1600,
    fareBn: "১,৬০০ ৳",
    countersDhaka: ["কল্যাণপুর 01711-450410"],
    countersDestination: ["কামারপাড়া রংপুর 01711-450430"],
    hotline: "01711-450410",
    driverPhone: "01711-450489",
    onlineBookingUrl: "https://www.shohoz.com/bus-tickets",
    amenities: ["স্লিপার বার্থ", "ওয়াইফাই", "মিনারেল ওয়াটার"],
    checkpoints: [
      { nameBn: "রংপুর কামারপাড়া বাস টার্মিনাল", nameEn: "Rangpur Kamarpara Terminal", kmMark: 0 },
      { nameBn: "পলাশবাড়ী ও গোবিন্দগঞ্জ", nameEn: "Gobindaganj", kmMark: 70 },
      { nameBn: "বগুড়া চারমাথা টার্মিনাল", nameEn: "Bogura Charmatha", kmMark: 105 },
      { nameBn: "সিরাজগঞ্জ ফুড ভিলেজ (বিরতি)", nameEn: "Sirajganj Break", kmMark: 175, haltMin: 25 },
      { nameBn: "যমুনা সেতু পশ্চিম ও পূর্ব", nameEn: "Jamuna Bridge", kmMark: 195 },
      { nameBn: "চন্দ্রা মোড় ও সাভার", nameEn: "Chandra Junction", kmMark: 270 },
      { nameBn: "ঢাকা কল্যাণপুর / গাবতলী", nameEn: "Dhaka Kallyanpur", kmMark: 315 },
    ],
  },

  // ==========================================
  // 9. LONDON EXPRESS (UP & DOWN)
  // ==========================================
  {
    id: "trip-lx-901",
    coachNumber: "LX-901",
    operatorBn: "লন্ডন এক্সপ্রেস",
    operatorEn: "London Express",
    operatorCode: "LX",
    regPlateNumber: "ঢাকা মেট্রো-ব ১৬-৪০০১",
    coachTypeBn: "এমএএন লাক্সারি বিজনেস ক্লাস এসি",
    coachTypeEn: "MAN Luxury Business Class AC",
    vehicleModel: "MAN Lions Coach (Germany)",
    direction: "UP",
    directionLabelBn: "আপ ট্রিপ (ঢাকা ➔ চট্টগ্রাম ➔ কক্সবাজার)",
    originCityBn: "ঢাকা",
    originCityEn: "Dhaka",
    originTerminalBn: "পান্থপথ স্কয়ার হাসপাতাল সংলগ্ন",
    originTerminalEn: "Panthapath Square Terminal",
    destinationCityBn: "কক্সবাজার",
    destinationCityEn: "Cox's Bazar",
    destinationTerminalBn: "ঝাউতলা মেইন রোড কাউন্টার",
    destinationTerminalEn: "Jhawtala Main Road Counter",
    divisionBn: "চট্টগ্রাম",
    corridorNameBn: "ঢাকা-চট্টগ্রাম চারলেন হাইওয়ে (N1)",
    scheduledDepartureTime: "11:15 PM",
    departureHour24: 23,
    departureMinute: 15,
    durationHours: 8.5,
    durationTextBn: "৮ ঘণ্টা ৩০ মিনিট",
    fareBdt: 2200,
    fareBn: "২,২০০ ৳",
    countersDhaka: ["পান্থপথ 01711-002233", "সায়েদাবাদ 01711-002235"],
    countersDestination: ["ঝাউতলা 01711-002240", "কলাতলী 01711-002241"],
    hotline: "01711-002233",
    driverPhone: "01711-002290",
    onlineBookingUrl: "https://www.shohoz.com/bus-tickets",
    amenities: ["লাক্সারি জার্মানি কোচ", "এসি রিক্লাইনার", "হাইস্পিড ওয়াইফাই", "স্ন্যাকস ও পানি"],
    checkpoints: CHK_DHAKA_TO_CXB_UP,
  },
  {
    id: "trip-lx-902",
    coachNumber: "LX-902",
    operatorBn: "লন্ডন এক্সপ্রেস",
    operatorEn: "London Express",
    operatorCode: "LX",
    regPlateNumber: "ঢাকা মেট্রো-ব ১৬-৪০০৪",
    coachTypeBn: "এমএএন লাক্সারি বিজনেস ক্লাস এসি",
    coachTypeEn: "MAN Luxury Business Class AC",
    vehicleModel: "MAN Lions Coach",
    direction: "DOWN",
    directionLabelBn: "ডাউন ট্রিপ (কক্সবাজার ➔ চট্টগ্রাম ➔ ঢাকা)",
    originCityBn: "কক্সবাজার",
    originCityEn: "Cox's Bazar",
    originTerminalBn: "ঝাউতলা মেইন রোড কাউন্টার",
    originTerminalEn: "Jhawtala Counter",
    destinationCityBn: "ঢাকা",
    destinationCityEn: "Dhaka",
    destinationTerminalBn: "পান্থপথ ও সায়েদাবাদ",
    destinationTerminalEn: "Panthapath & Sayedabad",
    divisionBn: "চট্টগ্রাম",
    corridorNameBn: "চট্টগ্রাম-ঢাকা চারলেন হাইওয়ে (N1)",
    scheduledDepartureTime: "11:45 PM",
    departureHour24: 23,
    departureMinute: 45,
    durationHours: 8.5,
    durationTextBn: "৮ ঘণ্টা ৩০ মিনিট",
    fareBdt: 2200,
    fareBn: "২,২০০ ৳",
    countersDhaka: ["পান্থপথ 01711-002233"],
    countersDestination: ["ঝাউতলা 01711-002240"],
    hotline: "01711-002233",
    driverPhone: "01711-002291",
    onlineBookingUrl: "https://www.shohoz.com/bus-tickets",
    amenities: ["লাক্সারি সিট", "ওয়াইফাই", "মিনারেল ওয়াটার", "কম্বল"],
    checkpoints: CHK_CXB_TO_DHAKA_DOWN,
  },

  // ==========================================
  // 10. TUBA LINE (UP & DOWN)
  // ==========================================
  {
    id: "trip-tb-1001",
    coachNumber: "TB-1001",
    operatorBn: "তুবা লাইন",
    operatorEn: "Tuba Line",
    operatorCode: "TB",
    regPlateNumber: "ঢাকা মেট্রো-ব ১৫-৬৫০১",
    coachTypeBn: "হুন্দাই ইউনিভার্স এসি লাক্সারি",
    coachTypeEn: "Hyundai Universe AC Luxury",
    vehicleModel: "Hyundai Universe Luxury",
    direction: "UP",
    directionLabelBn: "আপ ট্রিপ (ঢাকা ➔ পদ্মা সেতু ➔ খুলনা)",
    originCityBn: "ঢাকা",
    originCityEn: "Dhaka",
    originTerminalBn: "সায়েদাবাদ / আরামবাগ",
    originTerminalEn: "Sayedabad / Arambagh",
    destinationCityBn: "খুলনা",
    destinationCityEn: "Khulna",
    destinationTerminalBn: "সোনাডাঙ্গা বাস টার্মিনাল ও রয়্যাল মোড়",
    destinationTerminalEn: "Sonadanga & Royal Circle",
    divisionBn: "খুলনা",
    corridorNameBn: "জাতির পিতা বঙ্গবন্ধু এক্সপ্রেসওয়ে ➔ পদ্মা সেতু (N8)",
    scheduledDepartureTime: "08:00 AM",
    departureHour24: 8,
    departureMinute: 0,
    durationHours: 4.5,
    durationTextBn: "৪ ঘণ্টা ৩০ মিনিট",
    fareBdt: 1200,
    fareBn: "১,২০০ ৳",
    countersDhaka: ["সায়েদাবাদ 01920-556677", "আরামবাগ 01920-556678"],
    countersDestination: ["রয়্যাল মোড় খুলনা 01920-556690", "সোনাডাঙ্গা 01920-556691"],
    hotline: "01920-556677",
    driverPhone: "01920-556688",
    onlineBookingUrl: "https://www.shohoz.com/bus-tickets",
    amenities: ["এসি আরামদায়ক আসন", "পদ্মা সেতু এক্সপ্রেসওয়ে রুট", "ওয়াইফাই", "মিনারেল ওয়াটার"],
    checkpoints: CHK_DHAKA_TO_KHULNA_UP,
  },
  {
    id: "trip-tb-1002",
    coachNumber: "TB-1002",
    operatorBn: "তুবা লাইন",
    operatorEn: "Tuba Line",
    operatorCode: "TB",
    regPlateNumber: "ঢাকা মেট্রো-ব ১৫-৬৫০৪",
    coachTypeBn: "হুন্দাই ইউনিভার্স এসি লাক্সারি",
    coachTypeEn: "Hyundai Universe AC Luxury",
    vehicleModel: "Hyundai Universe Luxury",
    direction: "DOWN",
    directionLabelBn: "ডাউন ট্রিপ (খুলনা ➔ পদ্মা সেতু ➔ ঢাকা)",
    originCityBn: "খুলনা",
    originCityEn: "Khulna",
    originTerminalBn: "রয়্যাল মোড় ও সোনাডাঙ্গা কাউন্টার",
    originTerminalEn: "Royal Circle & Sonadanga Counter",
    destinationCityBn: "ঢাকা",
    destinationCityEn: "Dhaka",
    destinationTerminalBn: "সায়েদাবাদ ও আরামবাগ",
    destinationTerminalEn: "Sayedabad & Arambagh",
    divisionBn: "খুলনা",
    corridorNameBn: "পদ্মা সেতু ➔ ঢাকা এক্সপ্রেসওয়ে (N8)",
    scheduledDepartureTime: "02:00 PM",
    departureHour24: 14,
    departureMinute: 0,
    durationHours: 4.5,
    durationTextBn: "৪ ঘণ্টা ৩০ মিনিট",
    fareBdt: 1200,
    fareBn: "১,২০০ ৳",
    countersDhaka: ["সায়েদাবাদ 01920-556677"],
    countersDestination: ["রয়্যাল মোড় খুলনা 01920-556690"],
    hotline: "01920-556677",
    driverPhone: "01920-556689",
    onlineBookingUrl: "https://www.shohoz.com/bus-tickets",
    amenities: ["এসি আসন", "পদ্মা সেতু রুট", "পানি", "চার্জিং পয়েন্ট"],
    checkpoints: CHK_KHULNA_TO_DHAKA_DOWN,
  },
];

// -----------------------------------------------------------------------------
// DYNAMIC LIVE STATUS CALCULATION FUNCTION (ROLLING REAL-TIME CLOCK)
// -----------------------------------------------------------------------------
export function calculateLiveBusState(
  trip: BusLiveTrip,
  referenceDate: Date = new Date()
): CalculatedBusLiveState {
  // Convert referenceDate to Bangladesh Standard Time (BST UTC+6)
  const bstOffset = 6 * 60;
  const utcMins = referenceDate.getUTCHours() * 60 + referenceDate.getUTCMinutes();
  const currentBstMins = (utcMins + bstOffset) % (24 * 60);

  const scheduledMins = trip.departureHour24 * 60 + trip.departureMinute;
  const tripDurationMins = Math.round(trip.durationHours * 60);
  const arrivalMins = (scheduledMins + tripDurationMins) % (24 * 60);

  // Time difference in minutes from scheduled departure
  let diffMins = currentBstMins - scheduledMins;

  // Handle midnight wrap-around cleanly
  if (diffMins < -12 * 60) diffMins += 24 * 60;
  if (diffMins > 12 * 60) diffMins -= 24 * 60;

  let status: BusLiveStatus = "SCHEDULED";
  let statusBadgeBn = "আসন্ন শিডিউল";
  let statusBadgeEn = "Scheduled";
  let statusColor = "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700";
  let currentSpeedKmH = 0;
  let progressPercent = 0;
  let isRestBreak = false;
  let restVillageNameBn: string | undefined = undefined;

  const checkpoints = trip.checkpoints;
  const totalCheckpoints = checkpoints.length;

  if (diffMins < -25) {
    // Bus is scheduled for later
    status = "SCHEDULED";
    statusBadgeBn = "আসন্ন শিডিউল";
    statusBadgeEn = "Scheduled";
    statusColor = "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700";
    currentSpeedKmH = 0;
    progressPercent = 0;
  } else if (diffMins >= -25 && diffMins <= 5) {
    // Boarding passengers at counter / departing now
    status = "BOARDING";
    statusBadgeBn = "বোর্ডিং চলছে (কাউন্টার)";
    statusBadgeEn = "Boarding";
    statusColor = "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 border-amber-300 dark:border-amber-800";
    currentSpeedKmH = diffMins > 0 ? 15 : 0;
    progressPercent = Math.max(2, Math.round(((diffMins + 25) / 30) * 8));
  } else if (diffMins > 5 && diffMins < tripDurationMins) {
    // Bus is en-route on the highway!
    const transitProgress = Math.min(0.98, diffMins / tripDurationMins);
    progressPercent = Math.round(transitProgress * 100);

    // Midway rest break check (usually at 40% - 55% progress)
    if (progressPercent >= 40 && progressPercent <= 55) {
      status = "REST_STOP";
      statusBadgeBn = "খাবারের বিরতি (রেস্ট স্টপ)";
      statusBadgeEn = "Food Rest Stop";
      statusColor = "bg-orange-100 text-orange-800 dark:bg-orange-950 dark:text-orange-300 border-orange-300 dark:border-orange-800";
      currentSpeedKmH = 0;
      isRestBreak = true;
      const restStopPoint = checkpoints.find((c) => c.haltMin);
      restVillageNameBn = restStopPoint?.nameBn || "হাইওয়ে ইন / ফুড ভিলেজ";
    } else {
      status = "DEPARTED";
      statusBadgeBn = "মহাসড়কে চলমান (অন-টাইম)";
      statusBadgeEn = "Cruising On-Time";
      statusColor = "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800";
      // Natural highway speed variations (68 - 85 km/h)
      const speedSeed = (trip.coachNumber.charCodeAt(0) + diffMins) % 17;
      currentSpeedKmH = 70 + speedSeed;
    }
  } else {
    // Has safely arrived at destination terminal
    status = "ARRIVED";
    statusBadgeBn = "গন্তব্যে পৌঁছেছে";
    statusBadgeEn = "Arrived";
    statusColor = "bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300 border-purple-300 dark:border-purple-800";
    currentSpeedKmH = 0;
    progressPercent = 100;
  }

  // Determine current checkpoint and next checkpoint based on progressPercent
  const targetIndex = Math.min(
    totalCheckpoints - 1,
    Math.floor((progressPercent / 100) * totalCheckpoints)
  );

  const currentLocation = checkpoints[targetIndex] || checkpoints[0];
  const nextLocation =
    targetIndex < totalCheckpoints - 1
      ? checkpoints[targetIndex + 1]
      : checkpoints[totalCheckpoints - 1];

  const minsToNext =
    status === "ARRIVED"
      ? 0
      : status === "BOARDING"
      ? 15
      : isRestBreak
      ? 15
      : Math.max(5, Math.round(((100 - progressPercent) / totalCheckpoints) * 1.5));

  const formatHoursMins = (totalMinutes: number) => {
    const h = Math.floor(totalMinutes / 60) % 24;
    const m = totalMinutes % 60;
    const ampm = h >= 12 ? "PM" : "AM";
    const h12 = h % 12 || 12;
    const pad = (n: number) => (n < 10 ? "0" + n : n);
    return `${pad(h12)}:${pad(m)} ${ampm}`;
  };

  return {
    status,
    statusBadgeBn,
    statusBadgeEn,
    statusColor,
    currentSpeedKmH,
    progressPercent,
    currentLocationBn:
      status === "SCHEDULED"
        ? `${trip.originCityBn} (${trip.originTerminalBn}) - কাউন্টারে অপেক্ষমাণ`
        : status === "ARRIVED"
        ? `${trip.destinationCityBn} (${trip.destinationTerminalBn}) - গন্তব্যে সমাপ্ত`
        : currentLocation.nameBn,
    currentLocationEn:
      status === "SCHEDULED"
        ? `${trip.originCityEn} Terminal`
        : status === "ARRIVED"
        ? `${trip.destinationCityEn} Terminal`
        : currentLocation.nameEn,
    nextStopBn: status === "ARRIVED" ? "যাত্রা সমাপ্ত" : nextLocation.nameBn,
    nextStopEn: status === "ARRIVED" ? "Trip Completed" : nextLocation.nameEn,
    etaNextStopBn:
      status === "ARRIVED"
        ? "পৌঁছেছে"
        : `${minsToNext.toString().replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[parseInt(d, 10)])} মিনিটে`,
    etaNextStopEn: status === "ARRIVED" ? "Arrived" : `In ${minsToNext}m`,
    passedCheckpointsCount: targetIndex + 1,
    totalCheckpointsCount: totalCheckpoints,
    departureTimeFormatted: trip.scheduledDepartureTime,
    estimatedArrivalTimeFormatted: formatHoursMins(arrivalMins),
    trafficStatus: currentSpeedKmH > 65 ? "clear" : currentSpeedKmH > 25 ? "moderate" : "congested",
    isRestBreak,
    restVillageNameBn,
  };
}
