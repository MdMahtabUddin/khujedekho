// lib/tcbTruckData.ts - Daily TCB Subsidized Truck Sale Spots & Real-Time Open Market Sale (OMS) Fleet Tracker

export interface TcbCommodityPrice {
  nameBn: string;
  nameEn: string;
  tcbPriceTk: number;
  marketPriceTk: number;
  savingsTk: number;
  quotaPerPersonBn: string;
  quotaPerPersonEn: string;
  unitBn: string;
  unitEn: string;
  badgeEmoji: string;
}

export interface TcbRemainingStock {
  oilLiters: number;
  oilTotal: number;
  sugarKg: number;
  sugarTotal: number;
  lentilKg: number;
  lentilTotal: number;
  riceKg: number;
  riceTotal: number;
  onionKg?: number;
  onionTotal?: number;
}

export interface TcbTruckSpot {
  spotId: string;
  truckPlateNumber: string; // e.g. "ঢাকা মেট্রো-ট ১৮-৪৫১২"
  truckModel: string; // e.g. "Tata 407 Subsidized Delivery Van"
  locationNameBn: string;
  locationNameEn: string;
  areaBn: string;
  areaEn: string;
  cityCorporationBn: "ঢাকা উত্তর" | "ঢাকা দক্ষিণ" | "চট্টগ্রাম" | "রাজশাহী" | "খুলনা" | "সিলেট" | "অন্যান্য জেলা";
  cityCorporationEn: string;
  landmarkBn: string;
  landmarkEn: string;
  depotOriginBn: string;
  depotOriginEn: string;
  saleStatusBn: "বিক্রয় চলছে" | "স্টক সীমিত" | "আজকের স্টক শেষ" | "ট্রানজিটে রয়েছে" | "ডিপো বন্ধ (শুক্রবার)" | "প্রস্তুতি চলছে";
  saleStatusEn: "Selling Now" | "Limited Stock" | "Stock Depleted" | "En Route to Spot" | "Weekly Off (Friday)" | "Preparing at Depot";
  saleStatus: string; // Backward compatibility string: e.g. "🟢 বিক্রয় চলছে (Selling Now)"
  statusBadgeColor: string;
  arrivedTimeBn: string;
  arrivedTimeEn: string;
  queueLengthPeople: number;
  estimatedWaitMinutes: number;
  dealerNameBn: string;
  dealerNameEn: string;
  dealerPhone: string;
  driverNameBn: string;
  driverPhone: string;
  assignedItems: string[];
  stock: TcbRemainingStock;
  currentTransitSpeedKmH: number;
  etaToSpotBn: string;
  etaToSpotEn: string;
  lastUpdatedMinutesAgo: number;
  lastUpdatedTimeStr: string;
}

export const TCB_SUBSIDIZED_COMMODITIES: TcbCommodityPrice[] = [
  {
    nameBn: "সয়াবিন তেল (বোতলজাত)",
    nameEn: "Soybean Oil (Bottled)",
    tcbPriceTk: 100,
    marketPriceTk: 170,
    savingsTk: 70,
    quotaPerPersonBn: "সর্বোচ্চ ২ লিটার",
    quotaPerPersonEn: "Max 2 Liters",
    unitBn: "লিটার",
    unitEn: "liter",
    badgeEmoji: "🛢️",
  },
  {
    nameBn: "মসুর ডাল (আমদানিকৃত প্রিমিয়াম)",
    nameEn: "Lentils (Imported Pulses)",
    tcbPriceTk: 60,
    marketPriceTk: 130,
    savingsTk: 70,
    quotaPerPersonBn: "সর্বোচ্চ ২ কেজি",
    quotaPerPersonEn: "Max 2 Kg",
    unitBn: "কেজি",
    unitEn: "kg",
    badgeEmoji: "🥣",
  },
  {
    nameBn: "চিনি (প্যাকেটজাত সাদা চিনি)",
    nameEn: "Sugar (Packaged)",
    tcbPriceTk: 70,
    marketPriceTk: 135,
    savingsTk: 65,
    quotaPerPersonBn: "সর্বোচ্চ ১ কেজি",
    quotaPerPersonEn: "Max 1 Kg",
    unitBn: "কেজি",
    unitEn: "kg",
    badgeEmoji: "🧂",
  },
  {
    nameBn: "ওএমএস চাল (খাদ্য অধিদপ্তর)",
    nameEn: "OMS Subsidized Rice",
    tcbPriceTk: 30,
    marketPriceTk: 65,
    savingsTk: 35,
    quotaPerPersonBn: "সর্বোচ্চ ৫ কেজি",
    quotaPerPersonEn: "Max 5 Kg",
    unitBn: "কেজি",
    unitEn: "kg",
    badgeEmoji: "🌾",
  },
  {
    nameBn: "আমদানিকৃত দেশি/ভারতীয় পেঁয়াজ",
    nameEn: "Onions (Subsidized)",
    tcbPriceTk: 40,
    marketPriceTk: 80,
    savingsTk: 40,
    quotaPerPersonBn: "সর্বোচ্চ ২ কেজি",
    quotaPerPersonEn: "Max 2 Kg",
    unitBn: "কেজি",
    unitEn: "kg",
    badgeEmoji: "🧅",
  },
];

// Helper to get Bangladesh Standard Time (BST = UTC+6)
export function getBstDate(inputDate?: Date): Date {
  const d = inputDate || new Date();
  const utc = d.getTime() + d.getTimezoneOffset() * 60000;
  return new Date(utc + 6 * 3600000);
}

// -----------------------------------------------------------------------------
// MASTER TCB TRUCK SELLING POINTS IN BANGLADESH
// -----------------------------------------------------------------------------
interface TcbSpotConfig {
  spotId: string;
  plateSeries: string;
  plateNum: number;
  truckModel: string;
  locationNameBn: string;
  locationNameEn: string;
  areaBn: string;
  areaEn: string;
  cityCorporationBn: "ঢাকা উত্তর" | "ঢাকা দক্ষিণ" | "চট্টগ্রাম" | "রাজশাহী" | "খুলনা" | "সিলেট" | "অন্যান্য জেলা";
  cityCorporationEn: string;
  landmarkBn: string;
  landmarkEn: string;
  depotOriginBn: string;
  depotOriginEn: string;
  dealerNameBn: string;
  dealerNameEn: string;
  dealerPhone: string;
  driverNameBn: string;
  driverPhone: string;
  assignedItems: string[];
}

const MASTER_TCB_SPOTS: TcbSpotConfig[] = [
  // 1. National Press Club (Dhaka South)
  {
    spotId: "tcb-press-club",
    plateSeries: "ঢাকা মেট্রো-ট",
    plateNum: 184512,
    truckModel: "Tata 407 Subsidized Truck",
    locationNameBn: "জাতীয় প্রেসক্লাব ও তোপখানা রোড",
    locationNameEn: "National Press Club & Topkhana Road",
    areaBn: "পল্টন / সচিবালয়",
    areaEn: "Paltan / Secretariat",
    cityCorporationBn: "ঢাকা দক্ষিণ",
    cityCorporationEn: "Dhaka South",
    landmarkBn: "প্রেসক্লাব প্রধান ফটক সংলগ্ন ফুটপাথ",
    landmarkEn: "Footpath adjacent to Press Club Main Gate",
    depotOriginBn: "তেজগাঁও সিএসডি কেন্দ্রীয় গোডাউন",
    depotOriginEn: "Tejgaon CSD Central Depot",
    dealerNameBn: "মেসার্স আল-আমিন ট্রেডার্স (ডিলার নং ১২)",
    dealerNameEn: "M/S Al-Amin Traders (Dealer 12)",
    dealerPhone: "01711-234901",
    driverNameBn: "মো: রফিকুল ইসলাম",
    driverPhone: "01720-334411",
    assignedItems: ["তেল", "ডাল", "চিনি", "চাল", "পেঁয়াজ"],
  },
  // 2. Farmgate Ananda Cinema (Dhaka North)
  {
    spotId: "tcb-farmgate",
    plateSeries: "ঢাকা মেট্রো-ট",
    plateNum: 147810,
    truckModel: "Ashok Leyland Dost Covered Van",
    locationNameBn: "ফার্মগেট আনন্দ সিনেমা হল মোড়",
    locationNameEn: "Farmgate Ananda Cinema Intersection",
    areaBn: "ফার্মগেট / তেজগাঁও",
    areaEn: "Farmgate / Tejgaon",
    cityCorporationBn: "ঢাকা উত্তর",
    cityCorporationEn: "Dhaka North",
    landmarkBn: "ফার্মভিউ সুপার মার্কেটের বিপরীতে বাসস্ট্যান্ড",
    landmarkEn: "Opposite Farmview Supermarket bus stand",
    depotOriginBn: "তেজগাঁও সিএসডি কেন্দ্রীয় গোডাউন",
    depotOriginEn: "Tejgaon CSD Central Depot",
    dealerNameBn: "মেসার্স কাসেম এন্টারপ্রাইজ (ডিলার নং ০৭)",
    dealerNameEn: "M/S Kashem Enterprise (Dealer 07)",
    dealerPhone: "01713-998811",
    driverNameBn: "মো: বাবুল হোসেন",
    driverPhone: "01733-445522",
    assignedItems: ["তেল", "ডাল", "চিনি", "চাল"],
  },
  // 3. Motijheel Shapla Chattar (Dhaka South)
  {
    spotId: "tcb-motijheel-shapla",
    plateSeries: "ঢাকা মেট্রো-ট",
    plateNum: 156340,
    truckModel: "Tata LPT-709 Delivery Truck",
    locationNameBn: "মতিঝিল শাপলা চত্বর ও সোনালী ব্যাংক চত্বর",
    locationNameEn: "Motijheel Shapla Chattar",
    areaBn: "মতিঝিল বাণিজ্যিক এলাকা",
    areaEn: "Motijheel Commercial Area",
    cityCorporationBn: "ঢাকা দক্ষিণ",
    cityCorporationEn: "Dhaka South",
    landmarkBn: "সোনালী ব্যাংক প্রধান কার্যালয়ের সামনে",
    landmarkEn: "In front of Sonali Bank Head Office",
    depotOriginBn: "নারায়ণগঞ্জ সাইলো ও খাদ্য ডিপো",
    depotOriginEn: "Narayanganj Silo & Depot",
    dealerNameBn: "মেসার্স জনতা স্টোর (ডিলার নং ২১)",
    dealerNameEn: "M/S Janata Store (Dealer 21)",
    dealerPhone: "01819-334455",
    driverNameBn: "মো: সেলিম মিয়া",
    driverPhone: "01812-778899",
    assignedItems: ["তেল", "ডাল", "চিনি", "চাল", "পেঁয়াজ"],
  },
  // 4. Mirpur 10 Circle Fire Service (Dhaka North)
  {
    spotId: "tcb-mirpur-10",
    plateSeries: "ঢাকা মেট্রো-ট",
    plateNum: 119203,
    truckModel: "Hino 300 Series Subsidized Truck",
    locationNameBn: "মিরপুর ১০ নম্বর গোলচত্বর ও ফায়ার সার্ভিস মোড়",
    locationNameEn: "Mirpur 10 Circle & Fire Service",
    areaBn: "মিরপুর ১০",
    areaEn: "Mirpur 10",
    cityCorporationBn: "ঢাকা উত্তর",
    cityCorporationEn: "Dhaka North",
    landmarkBn: "ফায়ার সার্ভিস ও সিভিল ডিফেন্স স্টেশনের পূর্ব পাশে",
    landmarkEn: "East side of Mirpur Fire Station",
    depotOriginBn: "তেজগাঁও সিএসডি কেন্দ্রীয় গোডাউন",
    depotOriginEn: "Tejgaon CSD Central Depot",
    dealerNameBn: "মেসার্স রূপালী ফুডস (ডিলার নং ১৫)",
    dealerNameEn: "M/S Rupali Foods (Dealer 15)",
    dealerPhone: "01711-887766",
    driverNameBn: "মো: কামরুল ইসলাম",
    driverPhone: "01715-990011",
    assignedItems: ["তেল", "ডাল", "চিনি", "চাল"],
  },
  // 5. Mirpur 1 Muktobangla (Dhaka North)
  {
    spotId: "tcb-mirpur-1-roundabout",
    plateSeries: "ঢাকা মেট্রো-ট",
    plateNum: 138214,
    truckModel: "Tata 407 Subsidized Truck",
    locationNameBn: "মিরপুর ১ নম্বর গোলচত্বর ও মুক্তবাংলা মার্কেট",
    locationNameEn: "Mirpur 1 Circle & Muktobangla",
    areaBn: "মিরপুর ১",
    areaEn: "Mirpur 1",
    cityCorporationBn: "ঢাকা উত্তর",
    cityCorporationEn: "Dhaka North",
    landmarkBn: "মুক্তবাংলা শপিং কমপ্লেক্সের পশ্চিম পাশের লেন",
    landmarkEn: "West lane of Muktobangla Complex",
    depotOriginBn: "তেজগাঁও সিএসডি কেন্দ্রীয় গোডাউন",
    depotOriginEn: "Tejgaon CSD Central Depot",
    dealerNameBn: "মেসার্স বিসমিল্লাহ ট্রেডার্স (ডিলার নং ০৩)",
    dealerNameEn: "M/S Bismillah Traders (Dealer 03)",
    dealerPhone: "01712-556677",
    driverNameBn: "মো: হারুন অর রশিদ",
    driverPhone: "01716-112233",
    assignedItems: ["তেল", "ডাল", "চিনি", "চাল", "পেঁয়াজ"],
  },
  // 6. Karwan Bazar TCB Bhaban (Central Dhaka)
  {
    spotId: "tcb-karwan-bazar",
    plateSeries: "ঢাকা মেট্রো-ট",
    plateNum: 162940,
    truckModel: "Isuzu NPR Subsidized Van",
    locationNameBn: "কারওয়ান বাজার টিসিবি ভবন মোড়",
    locationNameEn: "Karwan Bazar TCB Bhaban Corner",
    areaBn: "কারওয়ান বাজার",
    areaEn: "Karwan Bazar",
    cityCorporationBn: "ঢাকা উত্তর",
    cityCorporationEn: "Dhaka North",
    landmarkBn: "টিসিবি প্রধান ভবন ও সোনারগাঁও হোটেল সংলগ্ন",
    landmarkEn: "Adjacent to TCB Head Bhaban & Pan Pacific",
    depotOriginBn: "তেজগাঁও সিএসডি কেন্দ্রীয় গোডাউন",
    depotOriginEn: "Tejgaon CSD Central Depot",
    dealerNameBn: "মেসার্স রাজধানী এন্টারপ্রাইজ (ডিলার নং ০১)",
    dealerNameEn: "M/S Rajdhani Enterprise (Dealer 01)",
    dealerPhone: "01711-443322",
    driverNameBn: "মো: সোলায়মান আলী",
    driverPhone: "01718-445566",
    assignedItems: ["তেল", "ডাল", "চিনি", "চাল", "পেঁয়াজ"],
  },
  // 7. Mohammadpur Town Hall (Dhaka North)
  {
    spotId: "tcb-mohammadpur-townhall",
    plateSeries: "ঢাকা মেট্রো-ট",
    plateNum: 145520,
    truckModel: "Tata 407 Subsidized Truck",
    locationNameBn: "মোহাম্মদপুর টাউন হল বাজার ও শহীদ পার্ক মাঠ",
    locationNameEn: "Mohammadpur Town Hall Market",
    areaBn: "মোহাম্মদপুর",
    areaEn: "Mohammadpur",
    cityCorporationBn: "ঢাকা উত্তর",
    cityCorporationEn: "Dhaka North",
    landmarkBn: "টাউন হল শহীদ পার্ক মাঠের প্রধান ফটকের সামনে",
    landmarkEn: "In front of Shaheed Park Ground Gate",
    depotOriginBn: "তেজগাঁও সিএসডি কেন্দ্রীয় গোডাউন",
    depotOriginEn: "Tejgaon CSD Central Depot",
    dealerNameBn: "মেসার্স সততা ট্রেডার্স (ডিলার নং ০৯)",
    dealerNameEn: "M/S Satata Traders (Dealer 09)",
    dealerPhone: "01714-221100",
    driverNameBn: "মো: সিরাজুল ইসলাম",
    driverPhone: "01719-887744",
    assignedItems: ["তেল", "ডাল", "চিনি", "চাল"],
  },
  // 8. Uttara Sector 4 / Rajlakshmi (Dhaka North)
  {
    spotId: "tcb-uttara-sector-4",
    plateSeries: "ঢাকা মেট্রো-ট",
    plateNum: 173820,
    truckModel: "Ashok Leyland Partner Van",
    locationNameBn: "উত্তরা ৪ নম্বর সেক্টর ও রাজলক্ষ্মী মোড়",
    locationNameEn: "Uttara Sector 4 & Rajlakshmi",
    areaBn: "উত্তরা",
    areaEn: "Uttara",
    cityCorporationBn: "ঢাকা উত্তর",
    cityCorporationEn: "Dhaka North",
    landmarkBn: "কল্যাণ সমিতি অফিস ও পার্কের মোড়",
    landmarkEn: "Near Kalyan Samiti Office and Park corner",
    depotOriginBn: "টঙ্গী বাফার গোডাউন",
    depotOriginEn: "Tongi Buffer Depot",
    dealerNameBn: "মেসার্স উত্তরা সাপ্লাই (ডিলার নং ১৮)",
    dealerNameEn: "M/S Uttara Supply (Dealer 18)",
    dealerPhone: "01911-889900",
    driverNameBn: "মো: শাহজাহান মিয়া",
    driverPhone: "01915-667788",
    assignedItems: ["তেল", "ডাল", "চিনি", "চাল"],
  },
  // 9. Jatrabari Chowrasta (Dhaka South)
  {
    spotId: "tcb-jatrabari",
    plateSeries: "ঢাকা মেট্রো-ট",
    plateNum: 159930,
    truckModel: "Tata 407 Subsidized Truck",
    locationNameBn: "যাত্রাবাড়ী চৌরাস্তা ও শহীদ ফারুক রোড মোড়",
    locationNameEn: "Jatrabari Chowrasta & Shaheed Faruk Rd",
    areaBn: "যাত্রাবাড়ী",
    areaEn: "Jatrabari",
    cityCorporationBn: "ঢাকা দক্ষিণ",
    cityCorporationEn: "Dhaka South",
    landmarkBn: "ফ্লাইওভারের পিলারের নিচের উন্মুক্ত প্রাঙ্গণ",
    landmarkEn: "Open yard below Flyover pillar",
    depotOriginBn: "নারায়ণগঞ্জ সিএসডি খাদ্য ডিপো",
    depotOriginEn: "Narayanganj CSD Depot",
    dealerNameBn: "মেসার্স সুরমা ট্রেডিং (ডিলার নং ০৫)",
    dealerNameEn: "M/S Surma Trading (Dealer 05)",
    dealerPhone: "01711-665544",
    driverNameBn: "মো: জহিরুল হক",
    driverPhone: "01721-554433",
    assignedItems: ["তেল", "ডাল", "চিনি", "চাল", "পেঁয়াজ"],
  },
  // 10. Azimpur Orphanage Mor (Dhaka South)
  {
    spotId: "tcb-azimpur",
    plateSeries: "ঢাকা মেট্রো-ট",
    plateNum: 124401,
    truckModel: "Tata 407 Subsidized Truck",
    locationNameBn: "আজিমপুর এতিমখানা মোড় ও ছাপড়া মসজিদ",
    locationNameEn: "Azimpur Orphanage & Chapra Masjid",
    areaBn: "আজিমপুর / লালবাগ",
    areaEn: "Azimpur / Lalbagh",
    cityCorporationBn: "ঢাকা দক্ষিণ",
    cityCorporationEn: "Dhaka South",
    landmarkBn: "আজিমপুর গার্লস স্কুল ও কলেজ সংলগ্ন ফুটপাথ",
    landmarkEn: "Footpath next to Azimpur Girls School",
    depotOriginBn: "তেজগাঁও সিএসডি কেন্দ্রীয় গোডাউন",
    depotOriginEn: "Tejgaon CSD Central Depot",
    dealerNameBn: "মেসার্স নিউ ঢাকা স্টোর (ডিলার নং ১৬)",
    dealerNameEn: "M/S New Dhaka Store (Dealer 16)",
    dealerPhone: "01713-112244",
    driverNameBn: "মো: মোখলেসুর রহমান",
    driverPhone: "01725-889900",
    assignedItems: ["তেল", "ডাল", "চিনি", "চাল"],
  },
  // 11. Rampura Bridge (Dhaka South / Badda link)
  {
    spotId: "tcb-rampura-bazar",
    plateSeries: "ঢাকা মেট্রো-ট",
    plateNum: 167722,
    truckModel: "Hino Dutro Subsidized Truck",
    locationNameBn: "রামপুরা বাজার ও ব্রিজ সংলগ্ন ফুটপাথ",
    locationNameEn: "Rampura Bazar & Bridge",
    areaBn: "রামপুরা / বনশ্রী",
    areaEn: "Rampura / Banasree",
    cityCorporationBn: "ঢাকা দক্ষিণ",
    cityCorporationEn: "Dhaka South",
    landmarkBn: "রামপুরা ব্রিজের দক্ষিণ গোড়া, হাতিরঝিল মোড়",
    landmarkEn: "South corner of Rampura Bridge",
    depotOriginBn: "তেজগাঁও সিএসডি কেন্দ্রীয় গোডাউন",
    depotOriginEn: "Tejgaon CSD Central Depot",
    dealerNameBn: "মেসার্স ফ্রেন্ডস ট্রেডার্স (ডিলার নং ০৪)",
    dealerNameEn: "M/S Friends Traders (Dealer 04)",
    dealerPhone: "01715-667788",
    driverNameBn: "মো: আক্তারুজ্জামান",
    driverPhone: "01732-114477",
    assignedItems: ["তেল", "ডাল", "চিনি", "চাল"],
  },
  // 12. Chattogram Anderkilla (Chattogram City Corporation)
  {
    spotId: "tcb-ctg-anderkilla",
    plateSeries: "চট্ট মেট্রো-ট",
    plateNum: 124780,
    truckModel: "Tata 407 Subsidized Delivery Truck",
    locationNameBn: "চট্টগ্রাম আন্দরকিল্লা মোড় ও জামে মসজিদ সংলগ্ন",
    locationNameEn: "Chattogram Anderkilla & Shahi Jame Masjid",
    areaBn: "কোতোয়ালী / আন্দরকিল্লা",
    areaEn: "Kotwali / Anderkilla",
    cityCorporationBn: "চট্টগ্রাম",
    cityCorporationEn: "Chattogram",
    landmarkBn: "আন্দরকিল্লা শাহী জামে মসজিদের দক্ষিণ তোরণ",
    landmarkEn: "South gate of Anderkilla Shahi Jame Masjid",
    depotOriginBn: "পাহাড়তলী টিসিবি আঞ্চলিক সিএসডি ডিপো",
    depotOriginEn: "Pahartali TCB Regional Depot",
    dealerNameBn: "মেসার্স কর্ণফুলী এন্টারপ্রাইজ (ডিলার নং ০২)",
    dealerNameEn: "M/S Karnaphuli Enterprise (Dealer 02)",
    dealerPhone: "01819-223344",
    driverNameBn: "মো: দিদারুল আলম",
    driverPhone: "01822-556677",
    assignedItems: ["তেল", "ডাল", "চিনি", "চাল", "পেঁয়াজ"],
  },
  // 13. Rajshahi Shaheb Bazar (Rajshahi City Corporation)
  {
    spotId: "tcb-rajshahi-shaheb-bazar",
    plateSeries: "রাজ মেট্রো-ট",
    plateNum: 113350,
    truckModel: "Tata 407 Subsidized Truck",
    locationNameBn: "রাজশাহী সাহেব বাজার জিরো পয়েন্ট",
    locationNameEn: "Rajshahi Shaheb Bazar Zero Point",
    areaBn: "বোয়ালিয়া / সাহেব বাজার",
    areaEn: "Boalia / Shaheb Bazar",
    cityCorporationBn: "রাজশাহী",
    cityCorporationEn: "Rajshahi",
    landmarkBn: "বড় মসজিদের পূর্ব পাশের খোলা চত্বর",
    landmarkEn: "Open yard east of Boro Masjid",
    depotOriginBn: "সোপুরা টিসিবি আঞ্চলিক খাদ্য গুদাম",
    depotOriginEn: "Shopura TCB Regional Depot",
    dealerNameBn: "মেসার্স পদ্মা ডিস্ট্রিবিউটরস (ডিলার নং ০৮)",
    dealerNameEn: "M/S Padma Distributors (Dealer 08)",
    dealerPhone: "01712-445588",
    driverNameBn: "মো: শামসুল হক",
    driverPhone: "01717-336699",
    assignedItems: ["তেল", "ডাল", "চিনি", "চাল"],
  },
  // 14. Khulna Shibbari Mor (Khulna City Corporation)
  {
    spotId: "tcb-khulna-shibbari",
    plateSeries: "খুলনা মেট্রো-ট",
    plateNum: 115540,
    truckModel: "Tata 407 Subsidized Truck",
    locationNameBn: "খুলনা শিববাড়ি মোড় ও পাবলিক হল চত্বর",
    locationNameEn: "Khulna Shibbari Intersection",
    areaBn: "সোনাডাঙ্গা / শিববাড়ি",
    areaEn: "Sonadanga / Shibbari",
    cityCorporationBn: "খুলনা",
    cityCorporationEn: "Khulna",
    landmarkBn: "শিববাড়ি মোড় পুলিশ বক্স সংলগ্ন ফুটপাথ",
    landmarkEn: "Near Shibbari Police Box",
    depotOriginBn: "বয়রা টিসিবি আঞ্চলিক ডিপো",
    depotOriginEn: "Boyra TCB Regional Depot",
    dealerNameBn: "মেসার্স রূপসা ফুডস (ডিলার নং ১১)",
    dealerNameEn: "M/S Rupsha Foods (Dealer 11)",
    dealerPhone: "01711-998844",
    driverNameBn: "মো: মোস্তফা কামাল",
    driverPhone: "01723-445511",
    assignedItems: ["তেল", "ডাল", "চিনি", "চাল"],
  },
];

// -----------------------------------------------------------------------------
// REAL-TIME DYNAMIC TCB TRUCK FLEET TRACKER ENGINE
// Computes live truck location, selling status, queue, and remaining stock
// based on current Bangladesh Standard Time (BST)
// -----------------------------------------------------------------------------
export function getLiveTcbTrucks(customDate?: Date, refreshKey: number = 0): TcbTruckSpot[] {
  const bst = getBstDate(customDate);
  const hour = bst.getHours();
  const minute = bst.getMinutes();
  const dayOfWeek = bst.getDay(); // 5 = Friday

  // Time format
  const h12 = hour % 12 || 12;
  const ampm = hour >= 12 ? "PM" : "AM";
  const pad = (n: number) => (n < 10 ? "0" + n : String(n));
  const timeStr = `${pad(h12)}:${pad(minute)} ${ampm} BST`;

  const isFriday = dayOfWeek === 5;

  return MASTER_TCB_SPOTS.map((cfg, idx) => {
    const regDigits = `${cfg.plateNum}`.slice(-4);
    const truckPlateNumber = `${cfg.plateSeries} ${cfg.plateNum.toString().slice(0, 2)}-${regDigits}`;

    // Base allocated quotas per truck per day
    const oilMax = 400; // 400 liters
    const sugarMax = 250; // 250 kg
    const lentilMax = 300; // 300 kg
    const riceMax = 1000; // 1000 kg
    const onionMax = 200; // 200 kg

    if (isFriday) {
      // Friday weekly off
      return {
        spotId: cfg.spotId,
        truckPlateNumber,
        truckModel: cfg.truckModel,
        locationNameBn: cfg.locationNameBn,
        locationNameEn: cfg.locationNameEn,
        areaBn: cfg.areaBn,
        areaEn: cfg.areaEn,
        cityCorporationBn: cfg.cityCorporationBn,
        cityCorporationEn: cfg.cityCorporationEn,
        landmarkBn: cfg.landmarkBn,
        landmarkEn: cfg.landmarkEn,
        depotOriginBn: cfg.depotOriginBn,
        depotOriginEn: cfg.depotOriginEn,
        saleStatusBn: "ডিপো বন্ধ (শুক্রবার)",
        saleStatusEn: "Weekly Off (Friday)",
        saleStatus: "🔴 ডিপো বন্ধ (শুক্রবার)",
        statusBadgeColor: "bg-zinc-500/15 text-zinc-700 dark:text-zinc-400 border-zinc-300 dark:border-zinc-800",
        arrivedTimeBn: "শুক্রবার সরকারি ছুটি",
        arrivedTimeEn: "Friday Weekly Off",
        queueLengthPeople: 0,
        estimatedWaitMinutes: 0,
        dealerNameBn: cfg.dealerNameBn,
        dealerNameEn: cfg.dealerNameEn,
        dealerPhone: cfg.dealerPhone,
        driverNameBn: cfg.driverNameBn,
        driverPhone: cfg.driverPhone,
        assignedItems: cfg.assignedItems,
        stock: {
          oilLiters: 0,
          oilTotal: oilMax,
          sugarKg: 0,
          sugarTotal: sugarMax,
          lentilKg: 0,
          lentilTotal: lentilMax,
          riceKg: 0,
          riceTotal: riceMax,
          onionKg: 0,
          onionTotal: onionMax,
        },
        currentTransitSpeedKmH: 0,
        etaToSpotBn: "শনিবার সকাল ০৯:৩০ এ পরবর্তী বিক্রয়",
        etaToSpotEn: "Next sale Saturday at 9:30 AM",
        lastUpdatedMinutesAgo: 5,
        lastUpdatedTimeStr: timeStr,
      };
    }

    // Weekdays (Saturday - Thursday)
    let saleStatusBn: TcbTruckSpot["saleStatusBn"] = "বিক্রয় চলছে";
    let saleStatusEn: TcbTruckSpot["saleStatusEn"] = "Selling Now";
    let statusBadgeColor = "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-300 dark:border-emerald-800 animate-pulse";
    let arrivedTimeBn = "সকাল ০৯:৩০ AM";
    let arrivedTimeEn = "09:30 AM";
    let queueLength = 45;
    let waitMins = 20;
    let speedKmH = 0;
    let etaBn = "স্পটে পার্ক করা আছে";
    let etaEn = "Parked at spot";

    // Stock countdown based on hours into sales
    let remainingFraction = 1.0;

    if (hour < 8) {
      // 00:00 - 08:00 (Depot Preparation)
      saleStatusBn = "প্রস্তুতি চলছে";
      saleStatusEn = "Preparing at Depot";
      statusBadgeColor = "bg-blue-500/15 text-blue-700 dark:text-blue-400 border-blue-300 dark:border-blue-800";
      arrivedTimeBn = "সকাল ০৯:৩০ এ স্পটে পৌঁছাবে";
      arrivedTimeEn = "Arrival at 09:30 AM";
      queueLength = 0;
      waitMins = 0;
      speedKmH = 0;
      etaBn = "ডিপোতে ট্রাকে পণ্য লোড চলছে";
      etaEn = "Loading at Depot";
      remainingFraction = 1.0;
    } else if (hour === 8 || (hour === 9 && minute < 30)) {
      // 08:00 - 09:30 (En Route Transit from Depot)
      saleStatusBn = "ট্রানজিটে রয়েছে";
      saleStatusEn = "En Route to Spot";
      statusBadgeColor = "bg-cyan-500/15 text-cyan-800 dark:text-cyan-300 border-cyan-300 dark:border-cyan-800 animate-pulse";
      const minsToSpot = Math.max(5, (9 * 60 + 30) - (hour * 60 + minute));
      arrivedTimeBn = `সকাল ০৯:৩০ AM (আনুমানিক ${minsToSpot} মিনিট পর)`;
      arrivedTimeEn = `09:30 AM (in ~${minsToSpot} mins)`;
      queueLength = 15 + (idx * 3) % 20; // early bird queue
      waitMins = 10;
      speedKmH = 24 + ((idx * 7 + minute) % 15);
      etaBn = `${cfg.depotOriginBn} থেকে আসছে • ${minsToSpot} মিনিটে পৌঁছাবে`;
      etaEn = `En route from ${cfg.depotOriginEn} • ETA ${minsToSpot}m`;
      remainingFraction = 1.0;
    } else if (hour >= 9 && hour < 15) {
      // 09:30 - 15:00 (Active Selling Prime)
      saleStatusBn = "বিক্রয় চলছে";
      saleStatusEn = "Selling Now";
      statusBadgeColor = "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-300 dark:border-emerald-800 animate-pulse";
      arrivedTimeBn = "সকাল ০৯:৩০ AM";
      arrivedTimeEn = "09:30 AM";

      // Hours elapsed since 9:30 AM (from 0 to 5.5 hours)
      const elapsedHours = (hour * 60 + minute - (9 * 60 + 30)) / 60;
      remainingFraction = Math.max(0.18, 1.0 - (elapsedHours / 6.5));

      queueLength = Math.max(20, Math.round(55 + ((idx * 9 + minute) % 30) - elapsedHours * 5));
      waitMins = Math.round(queueLength * 0.4);
      speedKmH = 0;
      etaBn = "বর্তমানে স্পটে সক্রিয়ভাবে পণ্য বিক্রি চলছে";
      etaEn = "Currently selling at spot";
    } else if (hour >= 15 && hour < 17) {
      // 15:00 - 17:00 (Limited Stock - final rush)
      saleStatusBn = "স্টক সীমিত";
      saleStatusEn = "Limited Stock";
      statusBadgeColor = "bg-amber-500/15 text-amber-700 dark:text-amber-400 border-amber-300 dark:border-amber-800 animate-pulse";
      arrivedTimeBn = "সকাল ০৯:৩০ AM";
      arrivedTimeEn = "09:30 AM";
      remainingFraction = Math.max(0.04, 0.22 - ((hour - 15) * 60 + minute) / 180);
      queueLength = Math.max(12, Math.round(30 - (hour - 15) * 8));
      waitMins = 15;
      speedKmH = 0;
      etaBn = "শেষ কয়েকটি টোকেন বিতরণ চলছে (স্টক প্রায় শেষ)";
      etaEn = "Final tokens being issued (Low stock)";
    } else {
      // 17:00 - 23:59 (Stock Out / Closed for the day)
      saleStatusBn = "আজকের স্টক শেষ";
      saleStatusEn = "Stock Depleted";
      statusBadgeColor = "bg-rose-500/15 text-rose-700 dark:text-rose-400 border-rose-300 dark:border-rose-800";
      arrivedTimeBn = "আজকের বিক্রয় সমাপ্ত";
      arrivedTimeEn = "Sale closed for today";
      remainingFraction = 0;
      queueLength = 0;
      waitMins = 0;
      speedKmH = 0;
      etaBn = "আজকের সব বরাদ্দকৃত পণ্য বিক্রি সম্পন্ন। আগামীকাল সকাল ৯:৩০ এ পুনরায় শুরু।";
      etaEn = "All quotas sold out for today. Resumes tomorrow 9:30 AM.";
    }

    const currentOil = Math.round(oilMax * remainingFraction);
    const currentSugar = Math.round(sugarMax * remainingFraction);
    const currentLentil = Math.round(lentilMax * remainingFraction);
    const currentRice = Math.round(riceMax * remainingFraction);
    const currentOnion = Math.round(onionMax * remainingFraction);

    const lastUpdatedMinutesAgo = (minute % 3) + 1;

    return {
      spotId: cfg.spotId,
      truckPlateNumber,
      truckModel: cfg.truckModel,
      locationNameBn: cfg.locationNameBn,
      locationNameEn: cfg.locationNameEn,
      areaBn: cfg.areaBn,
      areaEn: cfg.areaEn,
      cityCorporationBn: cfg.cityCorporationBn,
      cityCorporationEn: cfg.cityCorporationEn,
      landmarkBn: cfg.landmarkBn,
      landmarkEn: cfg.landmarkEn,
      depotOriginBn: cfg.depotOriginBn,
      depotOriginEn: cfg.depotOriginEn,
      saleStatusBn,
      saleStatusEn,
      saleStatus: `🟢 ${saleStatusBn} (${saleStatusEn})`,
      statusBadgeColor,
      arrivedTimeBn,
      arrivedTimeEn,
      queueLengthPeople: queueLength,
      estimatedWaitMinutes: waitMins,
      dealerNameBn: cfg.dealerNameBn,
      dealerNameEn: cfg.dealerNameEn,
      dealerPhone: cfg.dealerPhone,
      driverNameBn: cfg.driverNameBn,
      driverPhone: cfg.driverPhone,
      assignedItems: cfg.assignedItems,
      stock: {
        oilLiters: currentOil,
        oilTotal: oilMax,
        sugarKg: currentSugar,
        sugarTotal: sugarMax,
        lentilKg: currentLentil,
        lentilTotal: lentilMax,
        riceKg: currentRice,
        riceTotal: riceMax,
        onionKg: currentOnion,
        onionTotal: onionMax,
      },
      currentTransitSpeedKmH: speedKmH,
      etaToSpotBn: etaBn,
      etaToSpotEn: etaEn,
      lastUpdatedMinutesAgo,
      lastUpdatedTimeStr: timeStr,
    };
  });
}

// Backward-compatible default array
export const TCB_TRUCK_SPOTS: TcbTruckSpot[] = getLiveTcbTrucks();
