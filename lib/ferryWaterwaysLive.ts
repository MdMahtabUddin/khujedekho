// lib/ferryWaterwaysLive.ts - BIWTC Ferry Ghat Live Queue, En-route Launch Tracker & BMD River Warning System

export interface FerryGhatLiveStatus {
  id: string;
  ghatNameBn: string;
  ghatNameEn: string;
  routeBn: string;
  connectingDistrictsBn: string;
  queueStatus: "স্বাভাবিক (Smooth)" | "মাঝারি অপেক্ষা (Moderate)" | "তীব্র যানজট (Heavy Queue)" | "স্থগিত (Suspended)";
  queueColor: string; // Tailwind color class
  waitingTrucksCount: number;
  waitingBusesCount: number;
  waitingSmallCarsCount: number;
  activeFerriesCount: number;
  totalFerriesAssigned: number;
  activeFerryNames: string[];
  approxWaitTimeBn: string;
  crossingDurationBn: string;
  channelConditionBn: string; // e.g. "নাব্যতা সংকট নেই, স্বাভাবিক চলাচল" or "রাতে ঘন কুয়াশার ঝুঁকি"
  controlRoomPhone: string;
  emergencyHotline: string;
  lastUpdatedMinutesAgo: number;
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
  currentRiverLocationBn: string; // e.g. "মেঘনা নদী (চাঁদপুর মোহনা সংলগ্ন)"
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

// 1. BIWTC Major Ferry Ghats Live Data
export const BIWTC_FERRY_GHATS: FerryGhatLiveStatus[] = [
  {
    id: "paturia-daulatdia",
    ghatNameBn: "পাটুরিয়া ⇋ দৌলতদিয়া ফেরিঘাট",
    ghatNameEn: "Paturia - Daulatdia Ferry Terminal",
    routeBn: "পাটুরিয়া (মানিকগঞ্জ) ⇋ দৌলতদিয়া (রাজবাড়ী)",
    connectingDistrictsBn: "ঢাকা ⇋ দক্ষিণ-পশ্চিমাঞ্চলের ২১ জেলা (ফরিদপুর, কুষ্টিয়া, যশোর, খুলনা)",
    queueStatus: "মাঝারি অপেক্ষা (Moderate)",
    queueColor: "bg-amber-500/15 text-amber-700 dark:text-amber-400 border-amber-300 dark:border-amber-800",
    waitingTrucksCount: 145,
    waitingBusesCount: 18,
    waitingSmallCarsCount: 35,
    activeFerriesCount: 14,
    totalFerriesAssigned: 17,
    activeFerryNames: [
      "রো-রো বীরশ্রেষ্ঠ মতিউর রহমান",
      "রো-রো শাহ পরান",
      "রো-রো এনায়েতপুরী",
      "ইউটিলিটি হাসনা হেনা",
      "কে-টাইপ কপোতী",
      "ইউটিলিটি মাধবীলতা",
      "রো-রো কেরামত আলী",
    ],
    approxWaitTimeBn: "ছোট গাড়ি: ২০–৩৫ মিনিট • পণ্যবাহী ট্রাক: ২–৩ ঘণ্টা",
    crossingDurationBn: "পদ্মা নদী পারাপারে ৩০–৪০ মিনিট",
    channelConditionBn: "চ্যানেল সচল রয়েছে। ড্রেজিং পয়েন্ট অতিক্রমকালে গতি সীমিত রাখার নির্দেশনা।",
    controlRoomPhone: "01711-640577 (পাটুরিয়া ঘাট)",
    emergencyHotline: "16111 (বিআইডব্লিউটিসি ২৪/৭)",
    lastUpdatedMinutesAgo: 4,
  },
  {
    id: "harina-alurbazar",
    ghatNameBn: "হরিণা ⇋ আলুরবাজার ফেরিঘাট",
    ghatNameEn: "Harina - Alurbazar Ferry Terminal",
    routeBn: "হরিণা (চাঁদপুর) ⇋ আলুরবাজার (শরীয়তপুর)",
    connectingDistrictsBn: "চট্টগ্রাম ও সিলেট বিভাগ ⇋ বরিশাল ও দক্ষিণ-পশ্চিম অঞ্চল",
    queueStatus: "স্বাভাবিক (Smooth)",
    queueColor: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-300 dark:border-emerald-800",
    waitingTrucksCount: 42,
    waitingBusesCount: 6,
    waitingSmallCarsCount: 12,
    activeFerriesCount: 5,
    totalFerriesAssigned: 6,
    activeFerryNames: [
      "কে-টাইপ কস্তুরী",
      "রো-রো গোলাম মওলা",
      "ইউটিলিটি কামিনী",
      "মিডিয়াম ফেরি কর্ণফুলী",
    ],
    approxWaitTimeBn: "ছোট গাড়ি ও বাস: সরাসরি টিকিট পেলেই লোড • ট্রাক: ১ ঘণ্টা",
    crossingDurationBn: "মেঘনা নদী পারাপারে ৪৫–৫৫ মিনিট",
    channelConditionBn: "মেঘনা চ্যানেলে স্রোত স্বাভাবিক, কোনো নাব্য সংকট নেই।",
    controlRoomPhone: "01715-992341 (হরিণা ঘাট)",
    emergencyHotline: "16111",
    lastUpdatedMinutesAgo: 6,
  },
  {
    id: "aricha-kazirhat",
    ghatNameBn: "আরিচা ⇋ কাজিরহাট ফেরিঘাট",
    ghatNameEn: "Aricha - Kazirhat Ferry Terminal",
    routeBn: "আরিচা (মানিকগঞ্জ) ⇋ কাজিরহাট (পাবনা)",
    connectingDistrictsBn: "ঢাকা ⇋ পাবনা, রাজশাহী, নওগাঁ ও উত্তরবঙ্গ বিকল্প বাইপাস",
    queueStatus: "স্বাভাবিক (Smooth)",
    queueColor: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-300 dark:border-emerald-800",
    waitingTrucksCount: 38,
    waitingBusesCount: 5,
    waitingSmallCarsCount: 15,
    activeFerriesCount: 4,
    totalFerriesAssigned: 5,
    activeFerryNames: [
      "রো-রো শাহ আলী",
      "কে-টাইপ বেগম রোকেয়া",
      "ইউটিলিটি চিত্রা",
      "ইউটিলিটি ধানসিঁড়ি",
    ],
    approxWaitTimeBn: "সকল যানবাহন: ১৫–২৫ মিনিট",
    crossingDurationBn: "যমুনা নদী পারাপারে ১ ঘণ্টা ১৫ মিনিট",
    channelConditionBn: "যমুনা নদীর চ্যানেল মার্কিং লাইট সচল রয়েছে।",
    controlRoomPhone: "01712-873491 (আরিচা ঘাট)",
    emergencyHotline: "16111",
    lastUpdatedMinutesAgo: 8,
  },
  {
    id: "ilisha-mojuchowdhury",
    ghatNameBn: "ভোলা (ইলিশা) ⇋ লক্ষ্মীপুর (মজুচৌধুরীর হাট)",
    ghatNameEn: "Ilisha - Moju Chowdhury Hat Ferry Terminal",
    routeBn: "ইলিশা ঘাট (ভোলা) ⇋ মজুচৌধুরীর হাট (লক্ষ্মীপুর)",
    connectingDistrictsBn: "ভোলা দ্বীপজেলা ⇋ লক্ষ্মীপুর, নোয়াখালী ও চট্টগ্রাম অঞ্চল",
    queueStatus: "মাঝারি অপেক্ষা (Moderate)",
    queueColor: "bg-amber-500/15 text-amber-700 dark:text-amber-400 border-amber-300 dark:border-amber-800",
    waitingTrucksCount: 65,
    waitingBusesCount: 8,
    waitingSmallCarsCount: 22,
    activeFerriesCount: 4,
    totalFerriesAssigned: 5,
    activeFerryNames: ["রো-রো কনকচাঁপা", "কে-টাইপ কিশলয়", "ইউটিলিটি কলমিলতা", "রো-রো কুসুমকলি"],
    approxWaitTimeBn: "বাস ও কার: ৩০–৪৫ মিনিট • পণ্যবাহী ট্রাক: ২ ঘণ্টা",
    crossingDurationBn: "মেঘনা মোহনা পারাপারে ২ ঘণ্টা থেকে ২ ঘণ্টা ১৫ মিনিট",
    channelConditionBn: "ভাটার সময় ডুবোচরে সতর্ক গতিতে চলার নির্দেশ।",
    controlRoomPhone: "01713-339245 (ইলিশা ঘাট)",
    emergencyHotline: "16111",
    lastUpdatedMinutesAgo: 10,
  },
  {
    id: "shimulia-majhirandi",
    ghatNameBn: "শিমুলিয়া ⇋ মাঝিরকান্দি / মঙ্গলমাঝি ঘাট",
    ghatNameEn: "Shimulia - Majhirkandi Ferry Terminal",
    routeBn: "শিমুলিয়া (মুন্সীগঞ্জ) ⇋ মাঝিরকান্দি (শরীয়তপুর)",
    connectingDistrictsBn: "পদ্মা সেতুর বিকল্প নৌপথ (হালকা যান ও পর্যটন)",
    queueStatus: "স্বাভাবিক (Smooth)",
    queueColor: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-300 dark:border-emerald-800",
    waitingTrucksCount: 0,
    waitingBusesCount: 0,
    waitingSmallCarsCount: 8,
    activeFerriesCount: 2,
    totalFerriesAssigned: 3,
    activeFerryNames: ["কে-টাইপ ক্যামেলিয়া", "ছোট মিডিয়াম ফেরি কুঞ্জলতা"],
    approxWaitTimeBn: "তাৎক্ষণিক পারাপার (অপেক্ষা নেই)",
    crossingDurationBn: "পদ্মা নদী পারাপারে ৩৫–৪৫ মিনিট",
    channelConditionBn: "পদ্মা সেতুর পিলারের নির্ধারিত চ্যানেলে সীমিত চলাচল।",
    controlRoomPhone: "01711-582944 (শিমুলিয়া)",
    emergencyHotline: "16111",
    lastUpdatedMinutesAgo: 12,
  },
];

// 2. Real-time En-route Launches (Southern Waterways)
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

// 3. Bangladesh Meteorological Department (BMD) & BIWTA River Warning Signals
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
