// lib/extraCivicData.ts - Civic Utilities for Bangladesh:
// 1. Dhaka Metro Rail (MRT Line-6) Stations, Fare Matrix & Timetable
// 2. Daily Kitchen Market / কাঁচাবাজার দরদাম (TCB & Local Market Prices)
// 3. Emergency Blood Banks & Voluntary Donor Networks
// 4. Bangladesh Railway Intercity Train Schedules from Dhaka

export interface MetroStation {
  id: string;
  nameBn: string;
  nameEn: string;
  areaBn: string;
  order: number;
}

export interface MetroFareResult {
  fromStation: MetroStation;
  toStation: MetroStation;
  singleFare: number;
  rapidPassFare: number; // 10% discount on MRT Pass
  approxMinutes: number;
  stationCount: number;
}

export interface KitchenMarketItem {
  id: string;
  categoryBn: string;
  nameBn: string;
  nameEn: string;
  unitBn: string;
  retailPrice: string; // e.g. "৫৫ – ৬০ ৳"
  wholesalePrice: string;
  trend: "up" | "down" | "stable";
  trendNoteBn: string;
  lastUpdated: string;
}

export interface BloodBank {
  id: string;
  nameBn: string;
  nameEn: string;
  areaBn: string;
  addressBn: string;
  phone: string;
  mobile: string;
  hours: string;
  availableGroups: string[];
  isVoluntary: boolean;
  notesBn: string;
}

export interface IntercityTrain {
  trainNo: string;
  nameBn: string;
  nameEn: string;
  destinationBn: string;
  destinationEn: string;
  departureDhaka: string;
  arrivalDestination: string;
  offDayBn: string;
  routeViaBn: string;
}

// 1. MRT Line-6 Stations
export const METRO_STATIONS: MetroStation[] = [
  { id: "uttara-north", nameBn: "উত্তরা উত্তর (দিয়াবাড়ী)", nameEn: "Uttara North", areaBn: "দিয়াবাড়ী, সেক্টর ১২", order: 1 },
  { id: "uttara-center", nameBn: "উত্তরা সেন্টার", nameEn: "Uttara Center", areaBn: "সেক্টর ১১ ও ১২ সংযোগ", order: 2 },
  { id: "uttara-south", nameBn: "উত্তরা দক্ষিণ", nameEn: "Uttara South", areaBn: "সেক্টর ১০ ও খালপাড়", order: 3 },
  { id: "pallabi", nameBn: "পল্লবী", nameEn: "Pallabi", areaBn: "পল্লবী ও মিরপুর ১২", order: 4 },
  { id: "mirpur-11", nameBn: "মিরপুর ১১", nameEn: "Mirpur 11", areaBn: "মিরপুর বেনারসি পল্লী মোড়", order: 5 },
  { id: "mirpur-10", nameBn: "মিরপুর ১০", nameEn: "Mirpur 10", areaBn: "মিরপুর ১০ গোলচত্বর", order: 6 },
  { id: "kazipara", nameBn: "কাজীপাড়া", nameEn: "Kazipara", areaBn: "রোকেয়া সরণি, কাজীপাড়া", order: 7 },
  { id: "shewrapara", nameBn: "শেওড়াপাড়া", nameEn: "Shewrapara", areaBn: "পশ্চিম শেওড়াপাড়া মোড়", order: 8 },
  { id: "agargaon", nameBn: "আগারগাঁও", nameEn: "Agargaon", areaBn: "পাসপোর্ট ও বিজ্ঞান জাদুঘর মোড়", order: 9 },
  { id: "bijoy-sarani", nameBn: "বিজয় সরণি", nameEn: "Bijoy Sarani", areaBn: "সামরিক জাদুঘর ও নভোথিয়েটার", order: 10 },
  { id: "farmgate", nameBn: "ফার্মগেট", nameEn: "Farmgate", areaBn: "ফার্মগেট ও আনন্দ সিনেমা হল মোড়", order: 11 },
  { id: "karwan-bazar", nameBn: "কারওয়ান বাজার", nameEn: "Karwan Bazar", areaBn: "সার্ক ফোয়ারা ও টিসিবি মোড়", order: 12 },
  { id: "shahbagh", nameBn: "শাহবাগ", nameEn: "Shahbagh", areaBn: "পিজি হাসপাতাল ও জাদুঘর চত্বর", order: 13 },
  { id: "dhaka-uni", nameBn: "ঢাকা বিশ্ববিদ্যালয়", nameEn: "Dhaka University", areaBn: "টিএসসি ও দোয়েল চত্বর", order: 14 },
  { id: "secretariat", nameBn: "বাংলাদেশ সচিবালয়", nameEn: "Bangladesh Secretariat", areaBn: "প্রেস ক্লাব ও সচিবালয় গেট", order: 15 },
  { id: "motijheel", nameBn: "মতিঝিল", nameEn: "Motijheel", areaBn: "শাপলা চত্বর ও সোনালী ব্যাংক মোড়", order: 16 },
];

export function calculateMetroFare(fromId: string, toId: string): MetroFareResult {
  const from = METRO_STATIONS.find((s) => s.id === fromId) || METRO_STATIONS[0];
  const to = METRO_STATIONS.find((s) => s.id === toId) || METRO_STATIONS[15];

  const diff = Math.abs(from.order - to.order);
  if (diff === 0) {
    return {
      fromStation: from,
      toStation: to,
      singleFare: 20,
      rapidPassFare: 18,
      approxMinutes: 0,
      stationCount: 0,
    };
  }

  // DMTCL Official Fare Structure: Minimum 20 Tk (up to 2 stations), roughly 5 Tk per km/station, max 100 Tk
  let singleFare = 20;
  if (diff <= 2) singleFare = 20;
  else if (diff <= 4) singleFare = 30;
  else if (diff <= 6) singleFare = 40;
  else if (diff <= 8) singleFare = 50;
  else if (diff <= 10) singleFare = 60;
  else if (diff <= 12) singleFare = 70;
  else if (diff <= 14) singleFare = 80;
  else singleFare = 100;

  const rapidPassFare = Math.round(singleFare * 0.9); // 10% discount
  const approxMinutes = Math.round(diff * 2.3); // ~2.3 mins per station gap

  return {
    fromStation: from,
    toStation: to,
    singleFare,
    rapidPassFare,
    approxMinutes,
    stationCount: diff,
  };
}

// 2. Daily Kitchen Market / কাঁচাবাজার দরদাম (TCB & Dhaka City Markets)
export const DAILY_KITCHEN_MARKET: KitchenMarketItem[] = [
  {
    id: "item-onion",
    categoryBn: "মসলা ও কন্দ",
    nameBn: "দেশি পেঁয়াজ",
    nameEn: "Local Onion",
    unitBn: "১ কেজি",
    retailPrice: "৮৫ – ৯০ ৳",
    wholesalePrice: "৭৮ – ৮২ ৳",
    trend: "down",
    trendNoteBn: "নতুন দেশি পেঁয়াজ বাজারে আসায় দর কিছুটা কমেছে",
    lastUpdated: "আজ সকাল ৮:০০",
  },
  {
    id: "item-potato",
    categoryBn: "সবজি",
    nameBn: "আলু (হল্যান্ড ও ডায়মন্ড)",
    nameEn: "Potato",
    unitBn: "১ কেজি",
    retailPrice: "৫৫ – ৬০ ৳",
    wholesalePrice: "৪৮ – ৫২ ৳",
    trend: "stable",
    trendNoteBn: "সরবরাহ স্বাভাবিক রয়েছে",
    lastUpdated: "আজ সকাল ৮:০০",
  },
  {
    id: "item-egg",
    categoryBn: "পোল্ট্রি ও ডিম",
    nameBn: "ফার্মের মুরগির লাল ডিম",
    nameEn: "Farm Chicken Eggs",
    unitBn: "১ ডজন (১২টি)",
    retailPrice: "১৪৫ – ১৫০ ৳",
    wholesalePrice: "১৩৫ – ১৪০ ৳",
    trend: "stable",
    trendNoteBn: "হালিতে ৫০ টাকা হিসেবে বিক্রি হচ্ছে",
    lastUpdated: "আজ সকাল ৮:০০",
  },
  {
    id: "item-chicken-broiler",
    categoryBn: "মাংস ও পোল্ট্রি",
    nameBn: "ব্রয়লার মুরগি",
    nameEn: "Broiler Chicken",
    unitBn: "১ কেজি",
    retailPrice: "১৮৫ – ১৯৫ ৳",
    wholesalePrice: "১৭০ – ১৭৫ ৳",
    trend: "up",
    trendNoteBn: "পোল্ট্রি ফিডের দামের কারণে কেজিতে ৫-১০ টাকা বৃদ্ধি",
    lastUpdated: "আজ সকাল ৮:০০",
  },
  {
    id: "item-beef",
    categoryBn: "মাংস ও পোল্ট্রি",
    nameBn: "গরুর মাংস (হাড়সহ খাঁটি)",
    nameEn: "Beef (with bone)",
    unitBn: "১ কেজি",
    retailPrice: "৭৫০ – ৭৮০ ৳",
    wholesalePrice: "৭২০ – ৭৪০ ৳",
    trend: "stable",
    trendNoteBn: "বেশিরভাগ এলাকায় ৭৫০ টাকায় বিক্রি হচ্ছে",
    lastUpdated: "আজ সকাল ৮:০০",
  },
  {
    id: "item-soybean-oil",
    categoryBn: "ভোজ্যতেল",
    nameBn: "বোতলজাত সয়াবিন তেল",
    nameEn: "Soybean Oil (Bottled)",
    unitBn: "১ লিটার",
    retailPrice: "১৬৭ – ১৭০ ৳",
    wholesalePrice: "১৬২ – ১৬৫ ৳",
    trend: "stable",
    trendNoteBn: "সরকারি নির্ধারিত দরে বিক্রি হচ্ছে",
    lastUpdated: "আজ সকাল ৮:০০",
  },
  {
    id: "item-rice-miniket",
    categoryBn: "চাল ও খাদ্যশস্য",
    nameBn: "মিনিকেট চাল (উন্নত)",
    nameEn: "Miniket Rice",
    unitBn: "১ কেজি",
    retailPrice: "৬৮ – ৭২ ৳",
    wholesalePrice: "৬৪ – ৬৬ ৳",
    trend: "stable",
    trendNoteBn: "৫০ কেজির বস্তা ৩,৩৫০ – ৩,৪৫০ টাকা",
    lastUpdated: "আজ সকাল ৮:০০",
  },
  {
    id: "item-rice-nazir",
    categoryBn: "চাল ও খাদ্যশস্য",
    nameBn: "নাজিরশাইল চাল (প্রিমিয়াম)",
    nameEn: "Nazirshail Rice",
    unitBn: "১ কেজি",
    retailPrice: "৭৮ – ৮৫ ৳",
    wholesalePrice: "৭৪ – ৭৮ ৳",
    trend: "stable",
    trendNoteBn: "পুরান ঢাকা ও কারওয়ান বাজার দর",
    lastUpdated: "আজ সকাল ৮:০০",
  },
  {
    id: "item-lentil-deshi",
    categoryBn: "ডাল",
    nameBn: "দেশি মসুর ডাল (চিকন)",
    nameEn: "Deshi Red Lentils",
    unitBn: "১ কেজি",
    retailPrice: "১৩০ – ১৪০ ৳",
    wholesalePrice: "১২০ – ১২৫ ৳",
    trend: "stable",
    trendNoteBn: "মোটা মসুর ডাল ১১০ টাকা কেজি",
    lastUpdated: "আজ সকাল ৮:০০",
  },
  {
    id: "item-fish-rui",
    categoryBn: "মাছ",
    nameBn: "রুই মাছ (২-৩ কেজি সাইজ)",
    nameEn: "Rui Fish",
    unitBn: "১ কেজি",
    retailPrice: "৩২০ – ৩৬০ ৳",
    wholesalePrice: "২৮০ – ৩০০ ৳",
    trend: "stable",
    trendNoteBn: "টাটকা দেশি কার্প জাতীয় মাছ",
    lastUpdated: "আজ সকাল ৮:০০",
  },
  {
    id: "item-fish-hilsha",
    categoryBn: "মাছ",
    nameBn: "পদ্মার ইলিশ (১ কেজি সাইজ)",
    nameEn: "Padma Hilsha Fish (1kg)",
    unitBn: "১ কেজি",
    retailPrice: "১,৫০০ – ১,৭০০ ৳",
    wholesalePrice: "১,৩৫০ – ১,৪৫০ ৳",
    trend: "down",
    trendNoteBn: "চাঁদপুর ও মাওয়া ঘাটের সরবরাহ ভালো",
    lastUpdated: "আজ সকাল ৮:০০",
  },
  {
    id: "item-green-chilli",
    categoryBn: "সবজি",
    nameBn: "কাঁচামরিচ",
    nameEn: "Green Chilli",
    unitBn: "১ কেজি",
    retailPrice: "১২০ – ১৪০ ৳",
    wholesalePrice: "১০০ – ১১০ ৳",
    trend: "down",
    trendNoteBn: "শীতকালীন ফলন বাড়ায় দাম বেশ কমেছে",
    lastUpdated: "আজ সকাল ৮:০০",
  },
];

// 3. Emergency Blood Banks & Voluntary Donor Networks
export const EMERGENCY_BLOOD_BANKS: BloodBank[] = [
  {
    id: "bb-quantum",
    nameBn: "কোয়ান্টাম ল্যাব ও ব্লাড ব্যাংক",
    nameEn: "Quantum Foundation Blood Bank",
    areaBn: "শান্তিনগর, ঢাকা",
    addressBn: "৩১/১ শান্তিনগর চৌরাস্তা, ঢাকা-১২১৭",
    phone: "+880 2-9351450",
    mobile: "01714-010869",
    hours: "২৪ ঘণ্টা / ৩৬৫ দিন খোলা",
    availableGroups: ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"],
    isVoluntary: true,
    notesBn: "সর্বাধুনিক প্রযুক্তিতে রক্ত স্ক্রিনিং ও রক্তকণিকা (প্লাটিলেট, পিআরবিসি, প্লাজমা) পৃথকীকরণ সুবিধা।",
  },
  {
    id: "bb-redcrescent",
    nameBn: "বাংলাদেশ রেড ক্রিসেন্ট সোসাইটি ব্লাড ব্যাংক",
    nameEn: "Bangladesh Red Crescent Blood Bank",
    areaBn: "মগবাজার, ঢাকা",
    addressBn: "৭/৫ আওরঙ্গজেব রোড, মোহাম্মদপুর ও কেন্দ্রীয় অফিস মগবাজার, ঢাকা",
    phone: "+880 2-9116563",
    mobile: "01811-458524",
    hours: "২৪ ঘণ্টা খোলা",
    availableGroups: ["A+", "B+", "O+", "AB+", "নেগেটিভ গ্রুপ"],
    isVoluntary: true,
    notesBn: "আন্তর্জাতিক রেড ক্রস অনুমোদিত জাতীয় রক্ত পরিসঞ্চালন কেন্দ্র।",
  },
  {
    id: "bb-sandhani",
    nameBn: "সন্ধানী কেন্দ্রীয় রক্তদান কেন্দ্র",
    nameEn: "Sandhani Central Blood Bank",
    areaBn: "ঢাকা মেডিকেল কলেজ, বকশীবাজার",
    addressBn: "ঢাকা মেডিকেল কলেজ হাসপাতাল ক্যাম্পাস, ঢাকা-১০০০",
    phone: "+880 2-9668690",
    mobile: "01819-284851",
    hours: "২৪ ঘণ্টা খোলা",
    availableGroups: ["A+", "B+", "O+", "AB+"],
    isVoluntary: true,
    notesBn: "মেডিকেল শিক্ষার্থীদের দ্বারা পরিচালিত দেশের অন্যতম প্রাচীন স্বেচ্ছাসেবী রক্তদান সংস্থা।",
  },
  {
    id: "bb-badhan",
    nameBn: "বাঁধন (স্বেচ্ছায় রক্তদাতাদের সংগঠন)",
    nameEn: "Badhan Blood Donation Network",
    areaBn: "টিএসসি, ঢাকা বিশ্ববিদ্যালয়",
    addressBn: "নিচতলা, টিএসসি, ঢাকা বিশ্ববিদ্যালয় ক্যাম্পাস, ঢাকা-১০০০",
    phone: "+880 2-9667788",
    mobile: "01534-982674",
    hours: "সকাল ৯:০০ – রাত ৯:০০ (জরুরিতে ২৪ ঘণ্টা)",
    availableGroups: ["জরুরি ডোনার অন-কল"],
    isVoluntary: true,
    notesBn: "ঢাকা বিশ্ববিদ্যালয় ও বিভিন্ন বিশ্ববিদ্যালয় ক্যাম্পাসে তাৎক্ষণিক রক্তদাতা খুঁজে দেয়।",
  },
  {
    id: "bb-police",
    nameBn: "বাংলাদেশ পুলিশ ব্লাড ব্যাংক",
    nameEn: "Police Blood Bank",
    areaBn: "রাজারবাগ পুলিশ লাইন, ঢাকা",
    addressBn: "কেন্দ্রীয় পুলিশ হাসপাতাল, রাজারবাগ, ঢাকা",
    phone: "+880 2-9362573",
    mobile: "01713-398386",
    hours: "২৪ ঘণ্টা খোলা",
    availableGroups: ["A+", "B+", "O+", "AB+", "রেয়ার গ্রুপ"],
    isVoluntary: true,
    notesBn: "সাধারণ নাগরিক ও পুলিশ পরিবারের জন্য সুলভ ও নিরাপদ রক্তের নির্ভরযোগ্য কেন্দ্র।",
  },
  {
    id: "bb-transfusion",
    nameBn: "জাতীয় রক্ত পরিসঞ্চালন কেন্দ্র (বিএসএমএমইউ)",
    nameEn: "National Blood Transfusion Centre (BSMMU)",
    areaBn: "শাহবাগ, ঢাকা",
    addressBn: "কেবিন ব্লক নিচতলা, পিজি হাসপাতাল (BSMMU), শাহবাগ, ঢাকা",
    phone: "+880 2-9661051",
    mobile: "10616",
    hours: "২৪ ঘণ্টা খোলা",
    availableGroups: ["A+", "B+", "O+", "AB+", "নেগেটিভ গ্রুপ"],
    isVoluntary: true,
    notesBn: "থ্যালাসেমিয়া ও ক্যান্সার রোগীদের জন্য বিশ্বমানের রক্তের উপাদান সরবরাহ করে।",
  },
  {
    id: "bb-sandhani-cmch",
    nameBn: "সন্ধানী চট্টগ্রাম মেডিকেল কলেজ ইউনিট",
    nameEn: "Sandhani CMCH Unit",
    areaBn: "চকবাজার ও প্রবর্তক মোড়, চট্টগ্রাম",
    addressBn: "চট্টগ্রাম মেডিকেল কলেজ হাসপাতাল ক্যাম্পাস, চকবাজার, চট্টগ্রাম",
    phone: "+880 31-619400",
    mobile: "01819-223388",
    hours: "২৪ ঘণ্টা সার্বক্ষণিক খোলা",
    availableGroups: ["A+", "B+", "O+", "AB+", "নেগেটিভ গ্রুপ"],
    isVoluntary: true,
    notesBn: "চট্টগ্রাম বিভাগের সর্ববৃহৎ স্বেচ্ছাসেবী রক্তদান সংস্থা ও দ্রুততম ডোনার নেটওয়ার্ক।",
  },
  {
    id: "bb-redcrescent-ctg",
    nameBn: "রেড ক্রিসেন্ট চট্টগ্রাম জেলা রক্ত কেন্দ্র",
    nameEn: "Red Crescent Chattogram Blood Centre",
    areaBn: "আন্দরকিল্লা, চট্টগ্রাম",
    addressBn: "রেড ক্রিসেন্ট ভবন, আন্দরকিল্লা মোড়, চট্টগ্রাম",
    phone: "+880 31-615600",
    mobile: "01713-100200",
    hours: "২৪ ঘণ্টা খোলা",
    availableGroups: ["A+", "B+", "O+", "AB+"],
    isVoluntary: true,
    notesBn: "আন্তর্জাতিক মানসম্পন্ন স্ক্রিনিং ও প্লাটিলেট সরবরাহ সুবিধা।",
  },
  {
    id: "bb-sandhani-somch",
    nameBn: "সন্ধানী সিলেট ওসমানী মেডিকেল কলেজ ইউনিট",
    nameEn: "Sandhani SOMCH Unit",
    areaBn: "কাজলশাহ, মেডিকেল রোড, সিলেট",
    addressBn: "ওসমানী মেডিকেল কলেজ ক্যাম্পাস, কাজলশাহ, সিলেট",
    phone: "+880 821-713487",
    mobile: "01713-300400",
    hours: "২৪ ঘণ্টা খোলা",
    availableGroups: ["A+", "B+", "O+", "AB+", "নেগেটিভ গ্রুপ"],
    isVoluntary: true,
    notesBn: "সিলেট বিভাগের প্রধান স্বেচ্ছাসেবী রক্ত পরিসঞ্চালন ও জরুরি ডোনার সেল।",
  },
  {
    id: "bb-redcrescent-sylhet",
    nameBn: "রেড ক্রিসেন্ট সোসাইটি সিলেট ব্লাড সেন্টার",
    nameEn: "Red Crescent Sylhet Blood Centre",
    areaBn: "চৌহাট্টা, সিলেট সদর",
    addressBn: "রেড ক্রিসেন্ট মাতৃমঙ্গল হাসপাতাল সংলগ্ন, চৌহাট্টা, সিলেট",
    phone: "+880 821-714900",
    mobile: "01711-445588",
    hours: "২৪ ঘণ্টা খোলা",
    availableGroups: ["A+", "B+", "O+", "AB+"],
    isVoluntary: true,
    notesBn: "থ্যালাসেমিয়া ও ডায়ালিসিস রোগীদের জন্য নিরাপদ রক্তের কেন্দ্র।",
  },
  {
    id: "bb-sandhani-cumilla",
    nameBn: "সন্ধানী কুমিল্লা মেডিকেল কলেজ ইউনিট",
    nameEn: "Sandhani Cumilla Medical Unit",
    areaBn: "কুচাইতলী, কুমিল্লা",
    addressBn: "কুমিল্লা মেডিকেল কলেজ হাসপাতাল ক্যাম্পাস, কুমিল্লা",
    phone: "+880 81-76850",
    mobile: "01711-667788",
    hours: "২৪ ঘণ্টা খোলা",
    availableGroups: ["A+", "B+", "O+", "AB+"],
    isVoluntary: true,
    notesBn: "কুমিল্লা ও ব্রাহ্মণবাড়িয়া রুটের জরুরি রক্তের চাহিদা পূরণ করে।",
  },
];

// 4. Bangladesh Railway Intercity Train Schedules from Dhaka
export const DHAKA_INTERCITY_TRAINS: IntercityTrain[] = [
  {
    trainNo: "৭০১/৭০২",
    nameBn: "সুবর্ণ এক্সপ্রেস (বিরতিহীন)",
    nameEn: "Suborno Express",
    destinationBn: "চট্টগ্রাম",
    destinationEn: "Chattogram",
    departureDhaka: "বিকাল ৪:৩০",
    arrivalDestination: "রাত ৯:৫০",
    offDayBn: "সোমবার",
    routeViaBn: "বিমানবন্দর, ফেনী হয়ে চট্টগ্রাম",
  },
  {
    trainNo: "৭৮৭/৭৮৮",
    nameBn: "সোনার বাংলা এক্সপ্রেস (বিরতিহীন)",
    nameEn: "Sonar Bangla Express",
    destinationBn: "চট্টগ্রাম",
    destinationEn: "Chattogram",
    departureDhaka: "সকাল ৭:০০",
    arrivalDestination: "দুপুর ১২:১৫",
    offDayBn: "বুধবার",
    routeViaBn: "ঢাকা ⇋ চট্টগ্রাম বিরতিহীন এক্সপ্রেস",
  },
  {
    trainNo: "৭০৭/৭০৮",
    nameBn: "তিস্তা এক্সপ্রেস",
    nameEn: "Tista Express",
    destinationBn: "দেওয়ানগঞ্জ বাজার (জামালপুর)",
    destinationEn: "Dewanganj Bazar",
    departureDhaka: "সকাল ৭:৩০",
    arrivalDestination: "দুপুর ১২:৫০",
    offDayBn: "সোমবার",
    routeViaBn: "বিমানবন্দর, জয়দেবপুর, ময়মনসিংহ, জামালপুর",
  },
  {
    trainNo: "৭৭৩/৭৭৪",
    nameBn: "কালনী এক্সপ্রেস",
    nameEn: "Kalni Express",
    destinationBn: "সিলেট",
    destinationEn: "Sylhet",
    departureDhaka: "দুপুর ২:৫৫",
    arrivalDestination: "রাত ৯:৩০",
    offDayBn: "শুক্রবার",
    routeViaBn: "ভৈরব বাজার, শায়েস্তাগঞ্জ, শ্রীমঙ্গল",
  },
  {
    trainNo: "৭০৯/৭১০",
    nameBn: "পারাবত এক্সপ্রেস",
    nameEn: "Parabat Express",
    destinationBn: "সিলেট",
    destinationEn: "Sylhet",
    departureDhaka: "সকাল ৬:২০",
    arrivalDestination: "দুপুর ১:০০",
    offDayBn: "মঙ্গলবার",
    routeViaBn: "বিমানবন্দর, ভৈরব বাজার, শ্রীমঙ্গল",
  },
  {
    trainNo: "৭৫৩/৭৫৪",
    nameBn: "সিল্কসিটি এক্সপ্রেস",
    nameEn: "Silkcity Express",
    destinationBn: "রাজশাহী",
    destinationEn: "Rajshahi",
    departureDhaka: "দুপুর ২:৪০",
    arrivalDestination: "রাত ৮:৩৫",
    offDayBn: "রবিবার",
    routeViaBn: "জয়দেবপুর, বঙ্গবন্ধু সেতু পূর্ব, ঈশ্বরদী বাইপাস",
  },
  {
    trainNo: "৭২৫/৭২৬",
    nameBn: "সুন্দরবন এক্সপ্রেস (পদ্মা সেতু রুট)",
    nameEn: "Sundarban Express",
    destinationBn: "খুলনা",
    destinationEn: "Khulna",
    departureDhaka: "সকাল ৮:১৫",
    arrivalDestination: "দুপুর ৩:৫০",
    offDayBn: "বুধবার",
    routeViaBn: "পদ্মা সেতু, ভাঙ্গা, কাশিয়ানী, যশোর",
  },
  {
    trainNo: "৭৯১/৭৯২",
    nameBn: "বেনাপোল এক্সপ্রেস (পদ্মা সেতু রুট)",
    nameEn: "Benapole Express",
    destinationBn: "বেনাপোল (ভারত সীমান্ত)",
    destinationEn: "Benapole",
    departureDhaka: "রাত ১১:৪৫",
    arrivalDestination: "সকাল ৭:২০",
    offDayBn: "বুধবার",
    routeViaBn: "পদ্মা সেতু, ভাঙ্গা, নড়াইল, যশোর হয়ে বেনাপোল",
  },
];
