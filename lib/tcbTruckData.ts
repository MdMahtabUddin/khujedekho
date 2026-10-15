// lib/tcbTruckData.ts - Daily TCB Subsidized Truck Sale Spots & OMS Foodgrain Directory

export interface TcbCommodityPrice {
  nameBn: string;
  tcbPriceTk: number;
  marketPriceTk: number;
  savingsTk: number;
  quotaPerPersonBn: string;
  unitBn: string;
}

export interface TcbTruckSpot {
  spotId: string;
  locationNameBn: string;
  areaBn: string;
  cityCorporationBn: "ঢাকা উত্তর" | "ঢাকা দক্ষিণ" | "চট্টগ্রাম" | "অন্যান্য জেলা";
  landmarkBn: string;
  saleStatus: "🟢 বিক্রয় চলছে (Selling Now)" | "🟡 স্টক সীমিত (Limited Stock)" | "🔴 আজকের স্টক শেষ (Stock Out)" | "⏰ অপেক্ষমাণ (Starts 9:30 AM)";
  statusBadgeColor: string;
  arrivedTimeBn: string;
  queueLengthPeople: number;
  dealerNameBn: string;
  dealerPhone: string;
  assignedItems: string[];
}

export const TCB_SUBSIDIZED_COMMODITIES: TcbCommodityPrice[] = [
  {
    nameBn: "সয়াবিন তেল (বোতলজাত)",
    tcbPriceTk: 100,
    marketPriceTk: 170,
    savingsTk: 70,
    quotaPerPersonBn: "সর্বোচ্চ ২ লিটার",
    unitBn: "লিটার",
  },
  {
    nameBn: "মসুর ডাল (আমদানিকৃত)",
    tcbPriceTk: 60,
    marketPriceTk: 130,
    savingsTk: 70,
    quotaPerPersonBn: "সর্বোচ্চ ২ কেজি",
    unitBn: "কেজি",
  },
  {
    nameBn: "চিনি (প্যাকেটজাত)",
    tcbPriceTk: 70,
    marketPriceTk: 135,
    savingsTk: 65,
    quotaPerPersonBn: "সর্বোচ্চ ১ কেজি",
    unitBn: "কেজি",
  },
  {
    nameBn: "চাল (ওএমএস / খাদ্যবান্ধব)",
    tcbPriceTk: 30,
    marketPriceTk: 65,
    savingsTk: 35,
    quotaPerPersonBn: "সর্বোচ্চ ৫ কেজি",
    unitBn: "কেজি",
  },
  {
    nameBn: "পেঁয়াজ (আমদানি সাপেক্ষে)",
    tcbPriceTk: 40,
    marketPriceTk: 80,
    savingsTk: 40,
    quotaPerPersonBn: "সর্বোচ্চ ২ কেজি",
    unitBn: "কেজি",
  },
];

export const TCB_TRUCK_SPOTS: TcbTruckSpot[] = [
  {
    spotId: "tcb-press-club",
    locationNameBn: "জাতীয় প্রেসক্লাব ও তোপখানা রোড",
    areaBn: "পল্টন / সচিবালয়",
    cityCorporationBn: "ঢাকা দক্ষিণ",
    landmarkBn: "প্রেসক্লাব প্রধান ফটক সংলগ্ন ফুটপাথ",
    saleStatus: "🟢 বিক্রয় চলছে (Selling Now)",
    statusBadgeColor: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-300 dark:border-emerald-800 animate-pulse",
    arrivedTimeBn: "সকাল ০৯:৩০ AM",
    queueLengthPeople: 45,
    dealerNameBn: "মেসার্স আল-আমিন ট্রেডার্স (ডিলার নং ১২)",
    dealerPhone: "01711-234901",
    assignedItems: ["তেল", "ডাল", "চিনি", "চাল"],
  },
  {
    spotId: "tcb-farmgate",
    locationNameBn: "ফার্মগেট আনন্দ সিনেমা হল মোড়",
    areaBn: "ফার্মগেট",
    cityCorporationBn: "ঢাকা উত্তর",
    landmarkBn: "ফার্মভিউ সুপার মার্কেটের বিপরীতে",
    saleStatus: "🟢 বিক্রয় চলছে (Selling Now)",
    statusBadgeColor: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-300 dark:border-emerald-800 animate-pulse",
    arrivedTimeBn: "সকাল ০৯:৪৫ AM",
    queueLengthPeople: 60,
    dealerNameBn: "মেসার্স কাসেম এন্টারপ্রাইজ (ডিলার নং ০৭)",
    dealerPhone: "01713-998811",
    assignedItems: ["তেল", "ডাল", "চিনি", "চাল"],
  },
  {
    spotId: "tcb-motijheel-shapla",
    locationNameBn: "মতিঝিল শাপলা চত্বর ও সোনালী ব্যাংক চত্বর",
    areaBn: "মতিঝিল",
    cityCorporationBn: "ঢাকা দক্ষিণ",
    landmarkBn: "সোনালী ব্যাংক প্রধান কার্যালয়ের সামনে",
    saleStatus: "🟢 বিক্রয় চলছে (Selling Now)",
    statusBadgeColor: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-300 dark:border-emerald-800 animate-pulse",
    arrivedTimeBn: "সকাল ০৯:৩০ AM",
    queueLengthPeople: 50,
    dealerNameBn: "মেসার্স জনতা স্টোর",
    dealerPhone: "01819-334455",
    assignedItems: ["তেল", "ডাল", "চিনি", "চাল"],
  },
  {
    spotId: "tcb-mirpur-1-roundabout",
    locationNameBn: "মিরপুর ১ নম্বর গোলচত্বর ও মুক্তবাংলা মার্কেট",
    areaBn: "মিরপুর ১",
    cityCorporationBn: "ঢাকা উত্তর",
    landmarkBn: "মুক্তবাংলা শপিং কমপ্লেক্সের পশ্চিম পাশে",
    saleStatus: "🟡 স্টক সীমিত (Limited Stock)",
    statusBadgeColor: "bg-amber-500/15 text-amber-700 dark:text-amber-400 border-amber-300 dark:border-amber-800",
    arrivedTimeBn: "সকাল ০৯:৩০ AM",
    queueLengthPeople: 75,
    dealerNameBn: "মেসার্স বিসমিল্লাহ ট্রেডার্স",
    dealerPhone: "01712-556677",
    assignedItems: ["তেল", "ডাল", "চিনি", "চাল"],
  },
  {
    spotId: "tcb-uttara-sector-4",
    locationNameBn: "উত্তরা ৪ নম্বর সেক্টর পার্ক সংলগ্ন",
    areaBn: "উত্তরা",
    cityCorporationBn: "ঢাকা উত্তর",
    landmarkBn: "কল্যাণ সমিতি অফিস ও পার্কের মোড়",
    saleStatus: "🟢 বিক্রয় চলছে (Selling Now)",
    statusBadgeColor: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-300 dark:border-emerald-800 animate-pulse",
    arrivedTimeBn: "সকাল ১০:০০ AM",
    queueLengthPeople: 35,
    dealerNameBn: "মেসার্স উত্তরা সাপ্লাই",
    dealerPhone: "01911-889900",
    assignedItems: ["তেল", "ডাল", "চিনি", "চাল"],
  },
  {
    spotId: "tcb-rampura-bazar",
    locationNameBn: "রামপুরা বাজার ও ব্রিজ সংলগ্ন",
    areaBn: "রামপুরা / বনশ্রী",
    cityCorporationBn: "ঢাকা দক্ষিণ",
    landmarkBn: "রামপুরা ব্রিজের দক্ষিণ গোড়া",
    saleStatus: "🟢 বিক্রয় চলছে (Selling Now)",
    statusBadgeColor: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-300 dark:border-emerald-800 animate-pulse",
    arrivedTimeBn: "সকাল ০৯:৪৫ AM",
    queueLengthPeople: 55,
    dealerNameBn: "মেসার্স ফ্রেন্ডস ট্রেডার্স",
    dealerPhone: "01715-667788",
    assignedItems: ["তেল", "ডাল", "চিনি", "চাল"],
  },
];
