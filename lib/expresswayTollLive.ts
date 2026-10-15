// lib/expresswayTollLive.ts - Real-Time Dhaka Elevated Expressway Ramps & Bridge Toll Plaza Queues

export interface ExpresswayRampLive {
  rampId: string;
  nameBn: string;
  type: "ENTRY" | "EXIT";
  locationBn: string;
  trafficState: "ক্লিয়ার (Smooth)" | "মাঝারি চাপ (Moderate)" | "ধীরগতি (Slow)" | "ভারী যানজট (Congested)";
  trafficColorClass: string;
  avgSpeedKmph: number;
  estDelayMins: number;
  tollBoothLanesOpen: number;
  fastTagLaneStatus: "সচল (RFID FastPass Active)" | "রক্ষণাবেক্ষণ";
  commuterTipBn: string;
}

export interface TollPlazaLiveQueue {
  facilityId: string;
  facilityNameBn: string;
  tollPlazaSideBn: string;
  queueLengthVehicles: number;
  cashWaitMinutes: number;
  etcRfidWaitMinutes: number;
  openLanesCount: number;
  totalLanesCount: number;
  trafficConditionBn: string;
  controlRoomHelpline: string;
}

// 1. Dhaka Elevated Expressway Ramps Live Status
export const ELEVATED_EXPRESSWAY_RAMPS: ExpresswayRampLive[] = [
  {
    rampId: "kawla-entry",
    nameBn: "কাওলা (এয়ারপোর্ট) প্রবেশ র‍্যাম্প",
    type: "ENTRY",
    locationBn: "হযরত শাহজালাল আন্তর্জাতিক বিমানবন্দর কাওলা গোলচত্বর",
    trafficState: "ক্লিয়ার (Smooth)",
    trafficColorClass: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800",
    avgSpeedKmph: 60,
    estDelayMins: 0,
    tollBoothLanesOpen: 6,
    fastTagLaneStatus: "সচল (RFID FastPass Active)",
    commuterTipBn: "এয়ারপোর্ট ও উত্তরা থেকে তেজগাঁও বা ফার্মগেটের সবচেয়ে দ্রুততম প্রবেশ পয়েন্ট। নগদ টোল ৮০ টাকা প্রস্তুত রাখুন।",
  },
  {
    rampId: "kuril-entry",
    nameBn: "কুড়িল বিশ্বরোড প্রবেশ র‍্যাম্প",
    type: "ENTRY",
    locationBn: "কুড়িল ইন্টারচেঞ্জ ও পূর্বাচল এক্সপ্রেসওয়ে সংযোগ",
    trafficState: "ক্লিয়ার (Smooth)",
    trafficColorClass: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800",
    avgSpeedKmph: 60,
    estDelayMins: 0,
    tollBoothLanesOpen: 4,
    fastTagLaneStatus: "সচল (RFID FastPass Active)",
    commuterTipBn: "পূর্বাচল ৩০০ ফিট ও বসুন্ধরা থেকে সাউথবাউন্ড যাওয়ার সরাসরি র‍্যাম্প।",
  },
  {
    rampId: "banani-exit",
    nameBn: "বনানী রেলগেট এক্সিট র‍্যাম্প",
    type: "EXIT",
    locationBn: "বনানী সৈনিক ক্লাব সংলগ্ন এয়ারপোর্ট রোড",
    trafficState: "মাঝারি চাপ (Moderate)",
    trafficColorClass: "bg-amber-500/15 text-amber-700 dark:text-amber-400 border-amber-300 dark:border-amber-800",
    avgSpeedKmph: 45,
    estDelayMins: 3,
    tollBoothLanesOpen: 3,
    fastTagLaneStatus: "সচল (RFID FastPass Active)",
    commuterTipBn: "গুলশান-২ ও কামাল আতাতুর্ক এভিনিউতে নামার সুবিধাজনক এক্সিট।",
  },
  {
    rampId: "farmgate-exit",
    nameBn: "ফার্মগেট (ইন্দিরা রোড) এক্সিট র‍্যাম্প",
    type: "EXIT",
    locationBn: "ইন্দিরা রোড ও খামারবাড়ি মোড় সংলগ্ন",
    trafficState: "মাঝারি চাপ (Moderate)",
    trafficColorClass: "bg-amber-500/15 text-amber-700 dark:text-amber-400 border-amber-300 dark:border-amber-800",
    avgSpeedKmph: 40,
    estDelayMins: 4,
    tollBoothLanesOpen: 4,
    fastTagLaneStatus: "সচল (RFID FastPass Active)",
    commuterTipBn: "ফার্মগেট মোড় ও বিজয় সরণিতে যানজট থাকলে বিকল্প হিসেবে তেজগাঁও রেলক্রসিং সংলগ্ন র‍্যাম্প ব্যবহার করা যায়।",
  },
  {
    rampId: "tejgaon-entry",
    nameBn: "বিজয় সরণি / তেজগাঁও লিঙ্ক রোড প্রবেশ র‍্যাম্প",
    type: "ENTRY",
    locationBn: "পুরাতন বিমানবন্দর ও বিজয় সরণি ফ্লাইওভার গোড়া",
    trafficState: "ক্লিয়ার (Smooth)",
    trafficColorClass: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800",
    avgSpeedKmph: 60,
    estDelayMins: 0,
    tollBoothLanesOpen: 4,
    fastTagLaneStatus: "সচল (RFID FastPass Active)",
    commuterTipBn: "মিরপুর, ধানমন্ডি বা সংসদ ভবন এলাকা থেকে কাওলা/এয়ারপোর্ট যাওয়ার সরাসরি উত্তরমুখী র‍্যাম্প।",
  },
];

// 2. Padma & Jamuna Bridge Toll Plazas Live Status
export const TOLL_PLAZAS_LIVE: TollPlazaLiveQueue[] = [
  {
    facilityId: "padma-bridge",
    facilityNameBn: "পদ্মা সেতু মাওয়া টোল প্লাজা (উত্তর প্রান্ত)",
    tollPlazaSideBn: "মুন্সীগঞ্জ মাওয়া প্রান্ত (দক্ষিণগামী)",
    queueLengthVehicles: 25,
    cashWaitMinutes: 4,
    etcRfidWaitMinutes: 0,
    openLanesCount: 8,
    totalLanesCount: 10,
    trafficConditionBn: "স্বাভাবিক চলাচল, কোনো দীর্ঘ কিউ নেই। মোটরসাইকেল নির্ধারিত পৃথক লেন দিয়ে চলছে।",
    controlRoomHelpline: "01730-349880",
  },
  {
    facilityId: "padma-bridge-zajira",
    facilityNameBn: "পদ্মা সেতু জাজিরা টোল প্লাজা (দক্ষিণ প্রান্ত)",
    tollPlazaSideBn: "শরীয়তপুর জাজিরা প্রান্ত (ঢাকামুখী)",
    queueLengthVehicles: 30,
    cashWaitMinutes: 5,
    etcRfidWaitMinutes: 0,
    openLanesCount: 8,
    totalLanesCount: 10,
    trafficConditionBn: "স্বাভাবিক গতি। পণ্যবাহী ট্রাক ও যাত্রীবাহী বাসের আলাদা লেন সচল।",
    controlRoomHelpline: "01730-349881",
  },
  {
    facilityId: "jamuna-bridge-east",
    facilityNameBn: "বঙ্গবন্ধু যমুনা সেতু পূর্ব টোল প্লাজা",
    tollPlazaSideBn: "টাঙ্গাইল এলেঙ্গা প্রান্ত (উত্তরবঙ্গমুখী)",
    queueLengthVehicles: 70,
    cashWaitMinutes: 12,
    etcRfidWaitMinutes: 2,
    openLanesCount: 7,
    totalLanesCount: 8,
    trafficConditionBn: "পণ্যবাহী ট্রাকের মাঝারি চাপ। দূরপাল্লার বাস লেন সচল রাখা হয়েছে।",
    controlRoomHelpline: "01713-339300",
  },
  {
    facilityId: "karnaphuli-tunnel",
    facilityNameBn: "বঙ্গবন্ধু শেখ মুজিবুর রহমান কর্ণফুলী টানেল",
    tollPlazaSideBn: "পতেঙ্গা ও আনোয়ারা উভয় প্রান্ত",
    queueLengthVehicles: 10,
    cashWaitMinutes: 2,
    etcRfidWaitMinutes: 0,
    openLanesCount: 6,
    totalLanesCount: 6,
    trafficConditionBn: "সম্পূর্ণ জ্যামমুক্ত ও গতি স্বাভাবিক। সিএনজি ও মোটরসাইকেল প্রবেশ নিষিদ্ধ।",
    controlRoomHelpline: "01711-409922",
  },
];
