// lib/tcbTruckData.ts - Daily TCB Subsidized Truck Sale Spots & Real-Time Open Market Sale (OMS) Fleet Tracker with Brand Comparison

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
  cityCorporationBn: "ঢাকা উত্তর" | "ঢাকা দক্ষিণ" | "চট্টগ্রাম" | "রাজশাহী" | "খুলনা" | "সিলেট" | "বরিশাল" | "রংপুর" | "ময়মনসিংহ" | "গাজীপুর" | "নারায়ণগঞ্জ" | "অন্যান্য জেলা";
  cityCorporationEn: string;
  landmarkBn: string;
  landmarkEn: string;
  depotOriginBn: string;
  depotOriginEn: string;
  saleStatusBn: "বিক্রয় চলছে" | "স্টক সীমিত" | "আজকের স্টক শেষ" | "ট্রানজিটে রয়েছে" | "ডিপো বন্ধ (শুক্রবার)" | "সাপ্তাহিক ছুটি (শুক্রবার)" | "প্রস্তুতি চলছে";
  saleStatusEn: "Selling Now" | "Limited Stock" | "Stock Depleted" | "En Route to Spot" | "Weekly Off (Friday)" | "Preparing at Depot";
  saleStatus: string;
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

// -----------------------------------------------------------------------------
// BRAND PRODUCT COMPARISON DATA STRUCTURE
// -----------------------------------------------------------------------------
export interface BrandProductVariant {
  brandNameBn: string;
  brandNameEn: string;
  companyNameBn: string;
  packSizeBn: string;
  mrpTk: number;
  superShopPriceTk: number;
  wholesalePriceTk: number;
  isPopular?: boolean;
}

export interface TcbBrandCompareCommodity {
  id: string;
  nameBn: string;
  nameEn: string;
  categoryBn: string;
  tcbRateTk: number;
  tcbUnitBn: string;
  tcbQuotaBn: string;
  tcbPackageDetailsBn: string;
  badgeEmoji: string;
  marketAverageRateTk: number;
  perUnitSavingsTk: number;
  savingsPercentage: number;
  brandVariants: BrandProductVariant[];
  superShopComparison: {
    shwapnoPriceTk: number;
    chaldalPriceTk: number;
    meenaBazarPriceTk: number;
  };
  buyingTipsBn: string;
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
    marketPriceTk: 135,
    savingsTk: 75,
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
    marketPriceTk: 85,
    savingsTk: 45,
    quotaPerPersonBn: "সর্বোচ্চ ২ কেজি",
    quotaPerPersonEn: "Max 2 Kg",
    unitBn: "কেজি",
    unitEn: "kg",
    badgeEmoji: "🧅",
  },
  {
    nameBn: "আলু (কৃষি বিপণন ও ওএমএস)",
    nameEn: "Potato (Subsidized)",
    tcbPriceTk: 30,
    marketPriceTk: 58,
    savingsTk: 28,
    quotaPerPersonBn: "সর্বোচ্চ ৩ কেজি",
    quotaPerPersonEn: "Max 3 Kg",
    unitBn: "কেজি",
    unitEn: "kg",
    badgeEmoji: "🥔",
  },
  {
    nameBn: "প্যাকেট আটা (ওএমএস খাদ্য অধিদপ্তর)",
    nameEn: "Packaged Atta / Flour",
    tcbPriceTk: 24,
    marketPriceTk: 56,
    savingsTk: 32,
    quotaPerPersonBn: "সর্বোচ্চ ২ কেজি",
    quotaPerPersonEn: "Max 2 Kg",
    unitBn: "কেজি",
    unitEn: "kg",
    badgeEmoji: "🌾",
  },
];

// -----------------------------------------------------------------------------
// BRAND COMPARISON MATRIX: TCB VS TOP FMCG BRANDS IN BANGLADESH
// -----------------------------------------------------------------------------
export const TCB_BRAND_COMPARE_COMMODITIES: TcbBrandCompareCommodity[] = [
  {
    id: "soybean-oil",
    nameBn: "সয়াবিন তেল (Soybean Oil)",
    nameEn: "Soybean Oil",
    categoryBn: "ভোজ্যতেল",
    tcbRateTk: 100,
    tcbUnitBn: "লিটার",
    tcbQuotaBn: "সর্বোচ্চ ২ লিটার",
    tcbPackageDetailsBn: "টিসিবি সিলযুক্ত অনুমোদিত ২ লিটারের বোতলজাত ভোজ্যতেল",
    badgeEmoji: "🛢️",
    marketAverageRateTk: 170,
    perUnitSavingsTk: 70,
    savingsPercentage: 41,
    buyingTipsBn: "টিসিবি ট্রাকে ১০০ টাকায় প্রতি লিটার পাওয়া যায়। একই সময়ে ব্র্যান্ডের বোতলজাত তেলের দাম ১৭০-১৭২ টাকা। পরিবারে ২ লিটারে সরাসরি ১৪০ টাকা সাশ্রয় হয়।",
    superShopComparison: {
      shwapnoPriceTk: 170,
      chaldalPriceTk: 169,
      meenaBazarPriceTk: 172,
    },
    brandVariants: [
      {
        brandNameBn: "রূপচাঁদা (Rupchanda)",
        brandNameEn: "Rupchanda",
        companyNameBn: "বাংলাদেশ এডিবল অয়েল লিমিটেড",
        packSizeBn: "১ লিটার বোতল",
        mrpTk: 172,
        superShopPriceTk: 170,
        wholesalePriceTk: 165,
        isPopular: true,
      },
      {
        brandNameBn: "তীর (Teer)",
        brandNameEn: "Teer",
        companyNameBn: "সিটি গ্রুপ",
        packSizeBn: "১ লিটার বোতল",
        mrpTk: 170,
        superShopPriceTk: 168,
        wholesalePriceTk: 164,
        isPopular: true,
      },
      {
        brandNameBn: "ফ্রেশ (Fresh)",
        brandNameEn: "Fresh",
        companyNameBn: "মেঘনা গ্রুপ অব ইন্ডাস্ট্রিজ",
        packSizeBn: "১ লিটার বোতল",
        mrpTk: 170,
        superShopPriceTk: 168,
        wholesalePriceTk: 163,
        isPopular: true,
      },
      {
        brandNameBn: "বসুন্ধরা (Bashundhara)",
        brandNameEn: "Bashundhara",
        companyNameBn: "বসুন্ধরা মাল্টি ফুড প্রোডাক্টস",
        packSizeBn: "১ লিটার বোতল",
        mrpTk: 168,
        superShopPriceTk: 166,
        wholesalePriceTk: 162,
        isPopular: false,
      },
      {
        brandNameBn: "এসিআই পিওর (ACI Pure)",
        brandNameEn: "ACI Pure",
        companyNameBn: "এসিআই ফুডস লিমিটেড",
        packSizeBn: "১ লিটার বোতল",
        mrpTk: 170,
        superShopPriceTk: 168,
        wholesalePriceTk: 163,
        isPopular: false,
      },
      {
        brandNameBn: "পুষ্টি (Pusti)",
        brandNameEn: "Pusti",
        companyNameBn: "টিকে গ্রুপ অব ইন্ডাস্ট্রিজ",
        packSizeBn: "১ লিটার বোতল",
        mrpTk: 167,
        superShopPriceTk: 165,
        wholesalePriceTk: 161,
        isPopular: false,
      },
      {
        brandNameBn: "খোলা ড্রামের সয়াবিন তেল",
        brandNameEn: "Loose Soybean Oil",
        companyNameBn: "কারওয়ান বাজার পাইকারি",
        packSizeBn: "১ লিটার (খোলা)",
        mrpTk: 158,
        superShopPriceTk: 160,
        wholesalePriceTk: 152,
        isPopular: false,
      },
    ],
  },
  {
    id: "lentils",
    nameBn: "মসুর ডাল (Lentils / Moshur Dal)",
    nameEn: "Lentils",
    categoryBn: "ডাল ও খাদ্যশস্য",
    tcbRateTk: 60,
    tcbUnitBn: "কেজি",
    tcbQuotaBn: "সর্বোচ্চ ২ কেজি",
    tcbPackageDetailsBn: "আমদানিকৃত প্রিমিয়াম পরিষ্কার মসুর ডাল (পলি প্যাকেট)",
    badgeEmoji: "🥣",
    marketAverageRateTk: 135,
    perUnitSavingsTk: 75,
    savingsPercentage: 55,
    buyingTipsBn: "টিসিবি ট্রাকে ৬০ টাকায় প্রতি কেজি পাওয়া যায় যেখানে খোলা বাজারে দেশি মসুর ডাল ১৩৫-১৪০ টাকা এবং ব্র্যান্ডের প্যাকেট ডাল ১৪০-১৫০ টাকা। প্রতি কেজিতে ৭৫ টাকা বা ৫৫% সাশ্রয়।",
    superShopComparison: {
      shwapnoPriceTk: 138,
      chaldalPriceTk: 135,
      meenaBazarPriceTk: 142,
    },
    brandVariants: [
      {
        brandNameBn: "প্রাণ প্রিমিয়াম মসুর ডাল",
        brandNameEn: "PRAN Premium Lentil",
        companyNameBn: "প্রাণ-আরএফএল গ্রুপ",
        packSizeBn: "১ কেজি প্যাকেট",
        mrpTk: 140,
        superShopPriceTk: 138,
        wholesalePriceTk: 125,
        isPopular: true,
      },
      {
        brandNameBn: "তীর মসুর ডাল (Teer)",
        brandNameEn: "Teer Moshur Dal",
        companyNameBn: "সিটি গ্রুপ",
        packSizeBn: "১ কেজি প্যাকেট",
        mrpTk: 135,
        superShopPriceTk: 132,
        wholesalePriceTk: 122,
        isPopular: true,
      },
      {
        brandNameBn: "ফ্রেশ মসুর ডাল (Fresh)",
        brandNameEn: "Fresh Moshur Dal",
        companyNameBn: "মেঘনা গ্রুপ",
        packSizeBn: "১ কেজি প্যাকেট",
        mrpTk: 135,
        superShopPriceTk: 130,
        wholesalePriceTk: 122,
        isPopular: true,
      },
      {
        brandNameBn: "আড়ং ন্যাচারাল মসুর ডাল",
        brandNameEn: "Aarong Natural",
        companyNameBn: "ব্র্যাক এন্টারপ্রাইজ",
        packSizeBn: "১ কেজি প্যাকেট",
        mrpTk: 150,
        superShopPriceTk: 148,
        wholesalePriceTk: 135,
        isPopular: false,
      },
      {
        brandNameBn: "এসিআই পিওর মসুর ডাল",
        brandNameEn: "ACI Pure Lentil",
        companyNameBn: "এসিআই ফুডস",
        packSizeBn: "১ কেজি প্যাকেট",
        mrpTk: 138,
        superShopPriceTk: 135,
        wholesalePriceTk: 124,
        isPopular: false,
      },
      {
        brandNameBn: "খোলা বাজার দেশি ছোট দানা",
        brandNameEn: "Open Market Small Grain",
        companyNameBn: "কারওয়ান বাজার আড়ত",
        packSizeBn: "১ কেজি (খোলা)",
        mrpTk: 130,
        superShopPriceTk: 132,
        wholesalePriceTk: 118,
        isPopular: false,
      },
    ],
  },
  {
    id: "sugar",
    nameBn: "চিনি (Refined Sugar)",
    nameEn: "Sugar",
    categoryBn: "চিনি ও মিষ্টি",
    tcbRateTk: 70,
    tcbUnitBn: "কেজি",
    tcbQuotaBn: "সর্বোচ্চ ১ কেজি",
    tcbPackageDetailsBn: "প্যাকেটজাত সাদা চিনি (খাদ্য মান নিশ্চিত)",
    badgeEmoji: "🧂",
    marketAverageRateTk: 135,
    perUnitSavingsTk: 65,
    savingsPercentage: 48,
    buyingTipsBn: "টিসিবি চিনি ৭০ টাকায় ১ কেজি। সাধারণ খুচরা দোকানে প্যাকেট চিনির দাম ১৩৫ টাকা। প্রতি কেজিতে ৬৫ টাকা সাশ্রয়।",
    superShopComparison: {
      shwapnoPriceTk: 135,
      chaldalPriceTk: 135,
      meenaBazarPriceTk: 138,
    },
    brandVariants: [
      {
        brandNameBn: "ফ্রেশ পরিশোধিত সাদা চিনি",
        brandNameEn: "Fresh Refined Sugar",
        companyNameBn: "মেঘনা গ্রুপ",
        packSizeBn: "১ কেজি প্যাকেট",
        mrpTk: 135,
        superShopPriceTk: 135,
        wholesalePriceTk: 124,
        isPopular: true,
      },
      {
        brandNameBn: "তীর রিফাইনড সুগার",
        brandNameEn: "Teer Refined Sugar",
        companyNameBn: "সিটি গ্রুপ",
        packSizeBn: "১ কেজি প্যাকেট",
        mrpTk: 135,
        superShopPriceTk: 135,
        wholesalePriceTk: 124,
        isPopular: true,
      },
      {
        brandNameBn: "এসিআই পিওর চিনি",
        brandNameEn: "ACI Pure Sugar",
        companyNameBn: "এসিআই ফুডস",
        packSizeBn: "১ কেজি প্যাকেট",
        mrpTk: 138,
        superShopPriceTk: 136,
        wholesalePriceTk: 125,
        isPopular: false,
      },
      {
        brandNameBn: "কেরু অ্যান্ড কোং দেশি লাল চিনি",
        brandNameEn: "Carew & Co Deshi Red Cane Sugar",
        companyNameBn: "বাংলাদেশ চিনি ও খাদ্য শিল্প কর্পোরেশন",
        packSizeBn: "১ কেজি প্যাকেট",
        mrpTk: 150,
        superShopPriceTk: 148,
        wholesalePriceTk: 138,
        isPopular: false,
      },
      {
        brandNameBn: "খোলা সাদা চিনি",
        brandNameEn: "Loose White Sugar",
        companyNameBn: "খুচরা বাজার",
        packSizeBn: "১ কেজি (খোলা)",
        mrpTk: 128,
        superShopPriceTk: 130,
        wholesalePriceTk: 120,
        isPopular: false,
      },
    ],
  },
  {
    id: "rice",
    nameBn: "ওএমএস চাল (OMS Subsidized Rice)",
    nameEn: "Rice",
    categoryBn: "চাল ও খাদ্যশস্য",
    tcbRateTk: 30,
    tcbUnitBn: "কেজি",
    tcbQuotaBn: "সর্বোচ্চ ৫ কেজি",
    tcbPackageDetailsBn: "খাদ্য অধিদপ্তর কর্তৃক সরবরাহকৃত মাঝারি ও সরু সিদ্ধ চাল",
    badgeEmoji: "🌾",
    marketAverageRateTk: 65,
    perUnitSavingsTk: 35,
    savingsPercentage: 54,
    buyingTipsBn: "টিসিবির ওএমএস চাল প্রতি কেজি মাত্র ৩০ টাকা। বাজারে সাধারণ মিনিকেট বা নাজিরশাইল ৭০-৮৫ টাকা, বিআর-২৮ চাল ৬০ টাকা। ৫ কেজিতে পরিবার প্রতি ১৭৫ টাকা সাশ্রয় হয়।",
    superShopComparison: {
      shwapnoPriceTk: 74,
      chaldalPriceTk: 72,
      meenaBazarPriceTk: 76,
    },
    brandVariants: [
      {
        brandNameBn: "তীর প্রিমিয়াম নাজিরশাইল চাল",
        brandNameEn: "Teer Nazirshail Rice",
        companyNameBn: "সিটি গ্রুপ",
        packSizeBn: "৫ কেজি ব্যাগ",
        mrpTk: 410,
        superShopPriceTk: 395,
        wholesalePriceTk: 370,
        isPopular: true,
      },
      {
        brandNameBn: "চাষী মিনিকেট চাল (Chashi)",
        brandNameEn: "Square Chashi Miniket",
        companyNameBn: "স্কয়ার কনজ্যুমার প্রোডাক্টস",
        packSizeBn: "৫ কেজি ব্যাগ",
        mrpTk: 385,
        superShopPriceTk: 375,
        wholesalePriceTk: 350,
        isPopular: true,
      },
      {
        brandNameBn: "এসিআই পিওর মিনিকেট চাল",
        brandNameEn: "ACI Pure Miniket",
        companyNameBn: "এসিআই ফুডস",
        packSizeBn: "৫ কেজি ব্যাগ",
        mrpTk: 375,
        superShopPriceTk: 368,
        wholesalePriceTk: 345,
        isPopular: false,
      },
      {
        brandNameBn: "খোলা বিআর-২৮ / পাইজাম চাল",
        brandNameEn: "Open Market BR-28/Paijam",
        companyNameBn: "কাঁচাবাজার আড়ত",
        packSizeBn: "১ কেজি (খোলা)",
        mrpTk: 60,
        superShopPriceTk: 62,
        wholesalePriceTk: 54,
        isPopular: false,
      },
      {
        brandNameBn: "খোলা স্বর্ণা মোটা চাল",
        brandNameEn: "Open Market Swarna Coarse",
        companyNameBn: "বাবু বাজার পাইকারি",
        packSizeBn: "১ কেজি (খোলা)",
        mrpTk: 52,
        superShopPriceTk: 55,
        wholesalePriceTk: 47,
        isPopular: false,
      },
    ],
  },
  {
    id: "onion",
    nameBn: "পেঁয়াজ (Onion - দেশি ও আমদানিকৃত)",
    nameEn: "Onion",
    categoryBn: "মসলা ও কন্দ",
    tcbRateTk: 40,
    tcbUnitBn: "কেজি",
    tcbQuotaBn: "সর্বোচ্চ ২ কেজি",
    tcbPackageDetailsBn: "আমদানিকৃত মানসম্মত পরিষ্কার পেঁয়াজ",
    badgeEmoji: "🧅",
    marketAverageRateTk: 85,
    perUnitSavingsTk: 45,
    savingsPercentage: 53,
    buyingTipsBn: "টিসিবি ট্রাকে ৪০ টাকায় প্রতি কেজি পেঁয়াজ। খুচরা বাজারে দেশি পেঁয়াজ ৯০ টাকা এবং ভারতীয় পেঁয়াজ ৭৮-৮০ টাকা। প্রতি কেজিতে ৪৫ টাকা সাশ্রয়।",
    superShopComparison: {
      shwapnoPriceTk: 92,
      chaldalPriceTk: 88,
      meenaBazarPriceTk: 95,
    },
    brandVariants: [
      {
        brandNameBn: "দেশি হাইব্রিড পেঁয়াজ (কাঁচাবাজার)",
        brandNameEn: "Deshi Onion (Retail)",
        companyNameBn: "কারওয়ান বাজার পাইকারি",
        packSizeBn: "১ কেজি (খোলা)",
        mrpTk: 90,
        superShopPriceTk: 92,
        wholesalePriceTk: 78,
        isPopular: true,
      },
      {
        brandNameBn: "আমদানিকৃত ভারতীয় পেঁয়াজ",
        brandNameEn: "Imported Indian Onion",
        companyNameBn: "শ্যামবাজার আড়ত",
        packSizeBn: "১ কেজি (খোলা)",
        mrpTk: 80,
        superShopPriceTk: 82,
        wholesalePriceTk: 70,
        isPopular: true,
      },
      {
        brandNameBn: "স্বপ্ন প্রিমিয়াম ক্লিন প্যাক",
        brandNameEn: "Shwapno Clean Pack Onion",
        companyNameBn: "স্বপ্ন সুপারশপ",
        packSizeBn: "১ কেজি পলি প্যাক",
        mrpTk: 95,
        superShopPriceTk: 92,
        wholesalePriceTk: 84,
        isPopular: false,
      },
    ],
  },
  {
    id: "potato",
    nameBn: "আলু (Potato - ডায়মন্ড ও ওএমএস)",
    nameEn: "Potato",
    categoryBn: "সবজি ও কন্দ",
    tcbRateTk: 30,
    tcbUnitBn: "কেজি",
    tcbQuotaBn: "সর্বোচ্চ ৩ কেজি",
    tcbPackageDetailsBn: "কৃষি বিপণন অধিদপ্তর কর্তৃক বাছাইকৃত কোল্ড স্টোরেজ আলু",
    badgeEmoji: "🥔",
    marketAverageRateTk: 58,
    perUnitSavingsTk: 28,
    savingsPercentage: 48,
    buyingTipsBn: "টিসিবিতে সরকার নির্ধারিত ৩০ টাকা কেজি। বাজারে ডায়মন্ড আলু ৫৫-৬০ টাকা। ৩ কেজিতে ৮৪ টাকা সাশ্রয় হয়।",
    superShopComparison: {
      shwapnoPriceTk: 64,
      chaldalPriceTk: 60,
      meenaBazarPriceTk: 65,
    },
    brandVariants: [
      {
        brandNameBn: "দেশি ডায়মন্ড আলু (কাঁচাবাজার)",
        brandNameEn: "Deshi Diamond Potato",
        companyNameBn: "কাঁচাবাজার খুচরা",
        packSizeBn: "১ কেজি (খোলা)",
        mrpTk: 58,
        superShopPriceTk: 62,
        wholesalePriceTk: 48,
        isPopular: true,
      },
      {
        brandNameBn: "গ্র্যানোলা সাদা আলু",
        brandNameEn: "Granola White Potato",
        companyNameBn: "পাইকারি আড়ত",
        packSizeBn: "১ কেজি (খোলা)",
        mrpTk: 52,
        superShopPriceTk: 55,
        wholesalePriceTk: 44,
        isPopular: false,
      },
      {
        brandNameBn: "চালডাল গ্রেডেড আলু",
        brandNameEn: "Chaldal Graded Potato",
        companyNameBn: "চালডাল অনলাইন গ্রোসারি",
        packSizeBn: "১ কেজি প্যাক",
        mrpTk: 62,
        superShopPriceTk: 60,
        wholesalePriceTk: 50,
        isPopular: false,
      },
    ],
  },
  {
    id: "flour",
    nameBn: "প্যাকেট আটা (Wheat Atta)",
    nameEn: "Wheat Flour",
    categoryBn: "চাল ও খাদ্যশস্য",
    tcbRateTk: 24,
    tcbUnitBn: "কেজি",
    tcbQuotaBn: "সর্বোচ্চ ২ কেজি",
    tcbPackageDetailsBn: "খাদ্য অধিদপ্তর ওএমএস প্যাকেটজাত আটা",
    badgeEmoji: "🌾",
    marketAverageRateTk: 56,
    perUnitSavingsTk: 32,
    savingsPercentage: 57,
    buyingTipsBn: "ওএমএস আটা মাত্র ২৪ টাকা কেজিতে পাওয়া যায়। ব্র্যান্ডের ফর্টিফাইড আটার দাম ৫৫-৬০ টাকা। প্রতি কেজিতে ৩২ টাকা সাশ্রয়।",
    superShopComparison: {
      shwapnoPriceTk: 58,
      chaldalPriceTk: 56,
      meenaBazarPriceTk: 60,
    },
    brandVariants: [
      {
        brandNameBn: "তীর ফর্টিফাইড আটা (Teer)",
        brandNameEn: "Teer Fortified Atta",
        companyNameBn: "সিটি গ্রুপ",
        packSizeBn: "২ কেজি প্যাকেট",
        mrpTk: 115,
        superShopPriceTk: 112,
        wholesalePriceTk: 102,
        isPopular: true,
      },
      {
        brandNameBn: "ফ্রেশ হোল হুইট আটা (Fresh)",
        brandNameEn: "Fresh Whole Wheat Atta",
        companyNameBn: "মেঘনা গ্রুপ",
        packSizeBn: "২ কেজি প্যাকেট",
        mrpTk: 112,
        superShopPriceTk: 110,
        wholesalePriceTk: 100,
        isPopular: true,
      },
      {
        brandNameBn: "বসুন্ধরা আটা (Bashundhara)",
        brandNameEn: "Bashundhara Atta",
        companyNameBn: "বসুন্ধরা মাল্টি ফুড",
        packSizeBn: "২ কেজি প্যাকেট",
        mrpTk: 110,
        superShopPriceTk: 108,
        wholesalePriceTk: 98,
        isPopular: false,
      },
      {
        brandNameBn: "এসিআই পিওর লাল আটা",
        brandNameEn: "ACI Pure Brown Atta",
        companyNameBn: "এসিআই ফুডস",
        packSizeBn: "১ কেজি প্যাকেট",
        mrpTk: 68,
        superShopPriceTk: 65,
        wholesalePriceTk: 58,
        isPopular: false,
      },
    ],
  },
];

// Helper to get Bangladesh Standard Time (BST = UTC+6)
export function getBstDate(inputDate?: Date): Date {
  const d = inputDate || new Date();
  const utc = d.getTime() + d.getTimezoneOffset() * 60000;
  return new Date(utc + 6 * 3600000);
}

// -----------------------------------------------------------------------------
// MASTER TCB TRUCK SELLING POINTS IN BANGLADESH (NATIONWIDE 25+ SPOTS)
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
  cityCorporationBn: "ঢাকা উত্তর" | "ঢাকা দক্ষিণ" | "চট্টগ্রাম" | "রাজশাহী" | "খুলনা" | "সিলেট" | "বরিশাল" | "রংপুর" | "ময়মনসিংহ" | "গাজীপুর" | "নারায়ণগঞ্জ" | "অন্যান্য জেলা";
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
  // ==========================================
  // DHAKA SOUTH CITY CORPORATION (22 SPOTS)
  // ==========================================
  // 1. National Press Club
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
  // 2. Motijheel Shapla Chattar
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
  // 3. Dilkusha Commercial Area
  {
    spotId: "tcb-dilkusha-ca",
    plateSeries: "ঢাকা মেট্রো-ট",
    plateNum: 168920,
    truckModel: "Tata 407 Subsidized Truck",
    locationNameBn: "দিলকুশা বাণিজ্যিক এলাকা ও বিসিআইসি ভবন মোড়",
    locationNameEn: "Dilkusha Commercial Area & BCIC",
    areaBn: "মতিঝিল / দিলকুশা",
    areaEn: "Motijheel / Dilkusha",
    cityCorporationBn: "ঢাকা দক্ষিণ",
    cityCorporationEn: "Dhaka South",
    landmarkBn: "বিসিআইসি ভবনের উত্তর পাশের খোলা জায়গা",
    landmarkEn: "North open space of BCIC Bhaban",
    depotOriginBn: "নারায়ণগঞ্জ সিএসডি খাদ্য ডিপো",
    depotOriginEn: "Narayanganj CSD Depot",
    dealerNameBn: "মেসার্স সোনালী ট্রেডার্স (ডিলার নং ২৫)",
    dealerNameEn: "M/S Sonali Traders (Dealer 25)",
    dealerPhone: "01712-449900",
    driverNameBn: "মো: কামরুল হাসান",
    driverPhone: "01725-331122",
    assignedItems: ["তেল", "ডাল", "চিনি", "চাল"],
  },
  // 4. Bangladesh Bank Colony Gate
  {
    spotId: "tcb-bb-colony",
    plateSeries: "ঢাকা মেট্রো-ট",
    plateNum: 172350,
    truckModel: "Ashok Leyland Dost Van",
    locationNameBn: "মতিঝিল বাংলাদেশ ব্যাংক কলোনি প্রধান গেট",
    locationNameEn: "Bangladesh Bank Colony Gate",
    areaBn: "মতিঝিল কলোনি",
    areaEn: "Motijheel Colony",
    cityCorporationBn: "ঢাকা দক্ষিণ",
    cityCorporationEn: "Dhaka South",
    landmarkBn: "কলোনি হাই স্কুল সংলগ্ন চত্বর",
    landmarkEn: "Colony High School grounds",
    depotOriginBn: "তেজগাঁও সিএসডি কেন্দ্রীয় গোডাউন",
    depotOriginEn: "Tejgaon CSD Central Depot",
    dealerNameBn: "মেসার্স সততা এন্টারপ্রাইজ (ডিলার নং ৩৩)",
    dealerNameEn: "M/S Satata Enterprise (Dealer 33)",
    dealerPhone: "01715-882233",
    driverNameBn: "মো: শাহজাহান আলী",
    driverPhone: "01730-994411",
    assignedItems: ["তেল", "ডাল", "চিনি", "চাল"],
  },
  // 5. Jatrabari Chowrasta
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
  // 6. Jatrabari Golapbagh Math
  {
    spotId: "tcb-golapbagh",
    plateSeries: "ঢাকা মেট্রো-ট",
    plateNum: 141280,
    truckModel: "Tata 407 Subsidized Truck",
    locationNameBn: "গোলাপবাগ বিশ্বরোড মোড় ও খেলার মাঠ সংলগ্ন",
    locationNameEn: "Golapbagh Biswa Road & Playground",
    areaBn: "গোলাপবাগ / সায়েদাবাদ",
    areaEn: "Golapbagh / Sayedabad",
    cityCorporationBn: "ঢাকা দক্ষিণ",
    cityCorporationEn: "Dhaka South",
    landmarkBn: "গোলাপবাগ মাঠের উত্তর পাশের সার্ভিস লেন",
    landmarkEn: "North service lane of Golapbagh ground",
    depotOriginBn: "নারায়ণগঞ্জ সিএসডি খাদ্য ডিপো",
    depotOriginEn: "Narayanganj CSD Depot",
    dealerNameBn: "মেসার্স ডেল্টা সাপ্লাই (ডিলার নং ৩৭)",
    dealerNameEn: "M/S Delta Supply (Dealer 37)",
    dealerPhone: "01716-551122",
    driverNameBn: "মো: তোফায়েল আহমেদ",
    driverPhone: "01728-663322",
    assignedItems: ["তেল", "ডাল", "চিনি", "চাল"],
  },
  // 7. Sayedabad Janapath Mor
  {
    spotId: "tcb-sayedabad-janapath",
    plateSeries: "ঢাকা মেট্রো-ট",
    plateNum: 135890,
    truckModel: "Hino Dutro Subsidized Truck",
    locationNameBn: "সায়েদাবাদ জনপথ মোড় ও টার্মিনাল লিংক রোড",
    locationNameEn: "Sayedabad Janapath Mor & Terminal Link",
    areaBn: "সায়েদাবাদ",
    areaEn: "Sayedabad",
    cityCorporationBn: "ঢাকা দক্ষিণ",
    cityCorporationEn: "Dhaka South",
    landmarkBn: "ওয়ান্ডারল্যান্ড পার্কের বিপরীতে জনপথ ফ্লাইওভার ডাল",
    landmarkEn: "Opposite Wonderland Park, Janapath flyover ramp",
    depotOriginBn: "নারায়ণগঞ্জ সাইলো ডিপো",
    depotOriginEn: "Narayanganj Silo Depot",
    dealerNameBn: "মেসার্স মেঘনা ডিস্ট্রিবিউশন (ডিলার নং ১৪)",
    dealerNameEn: "M/S Meghna Distribution (Dealer 14)",
    dealerPhone: "01713-774411",
    driverNameBn: "মো: আনোয়ার সাদাত",
    driverPhone: "01719-225588",
    assignedItems: ["তেল", "ডাল", "চিনি", "চাল", "পেঁয়াজ"],
  },
  // 8. Azimpur Orphanage & Chapra Masjid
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
  // 9. New Market Nilkhet Mor & City College
  {
    spotId: "tcb-newmarket-nilkhet",
    plateSeries: "ঢাকা মেট্রো-ট",
    plateNum: 153890,
    truckModel: "Tata 407 Subsidized Truck",
    locationNameBn: "নিউমার্কেট নীলক্ষেত মোড় ও সিটি কলেজ ওভারব্রিজ",
    locationNameEn: "New Market Nilkhet & City College",
    areaBn: "নিউমার্কেট / নীলক্ষেত",
    areaEn: "New Market / Nilkhet",
    cityCorporationBn: "ঢাকা দক্ষিণ",
    cityCorporationEn: "Dhaka South",
    landmarkBn: "ঢাকা সিটি কলেজের বিপরীতে ওভারব্রিজের নিচে",
    landmarkEn: "Below overbridge opposite City College",
    depotOriginBn: "তেজগাঁও সিএসডি কেন্দ্রীয় গোডাউন",
    depotOriginEn: "Tejgaon CSD Central Depot",
    dealerNameBn: "মেসার্স পলাশী এন্টারপ্রাইজ (ডিলার নং ২৯)",
    dealerNameEn: "M/S Palashi Enterprise (Dealer 29)",
    dealerPhone: "01711-558833",
    driverNameBn: "মো: আবুল কাসেম",
    driverPhone: "01718-336622",
    assignedItems: ["তেল", "ডাল", "চিনি", "চাল", "পেঁয়াজ"],
  },
  // 10. Dhanmondi 32 / Russell Square
  {
    spotId: "tcb-dhanmondi-32",
    plateSeries: "ঢাকা মেট্রো-ট",
    plateNum: 183390,
    truckModel: "Tata 407 Subsidized Truck",
    locationNameBn: "ধানমন্ডি ৩২ নম্বর লেকপাড় ও রাসেল স্কয়ার",
    locationNameEn: "Dhanmondi 32 & Russell Square",
    areaBn: "ধানমন্ডি",
    areaEn: "Dhanmondi",
    cityCorporationBn: "ঢাকা দক্ষিণ",
    cityCorporationEn: "Dhaka South",
    landmarkBn: "রাসেল স্কয়ার পুলিশ বক্স সংলগ্ন ফুটপাথ",
    landmarkEn: "Near Russell Square Police Box",
    depotOriginBn: "তেজগাঁও সিএসডি কেন্দ্রীয় গোডাউন",
    depotOriginEn: "Tejgaon CSD Central Depot",
    dealerNameBn: "মেসার্স ধানমন্ডি সাপ্লাইয়ার্স (ডিলার নং ১৯)",
    dealerNameEn: "M/S Dhanmondi Suppliers (Dealer 19)",
    dealerPhone: "01712-884422",
    driverNameBn: "মো: আনোয়ার হোসেন",
    driverPhone: "01719-556633",
    assignedItems: ["তেল", "ডাল", "চিনি", "চাল", "পেঁয়াজ"],
  },
  // 11. Dhanmondi 27 / Shankar Bus Stand
  {
    spotId: "tcb-dhanmondi-27",
    plateSeries: "ঢাকা মেট্রো-ট",
    plateNum: 174620,
    truckModel: "Ashok Leyland Dost Van",
    locationNameBn: "ধানমন্ডি ২৭ নম্বর শংকর বাসস্ট্যান্ড ও সপ্তক প্লাজা",
    locationNameEn: "Dhanmondi 27 Shankar Bus Stand",
    areaBn: "ধানমন্ডি ২৭ / শংকর",
    areaEn: "Dhanmondi 27 / Shankar",
    cityCorporationBn: "ঢাকা দক্ষিণ",
    cityCorporationEn: "Dhaka South",
    landmarkBn: "শংকর প্লাজার সামনের সার্ভিস রোড",
    landmarkEn: "Service road in front of Shankar Plaza",
    depotOriginBn: "তেজগাঁও সিএসডি কেন্দ্রীয় গোডাউন",
    depotOriginEn: "Tejgaon CSD Central Depot",
    dealerNameBn: "মেসার্স প্রিয়ম ফুডস (ডিলার নং ৪২)",
    dealerNameEn: "M/S Priyom Foods (Dealer 42)",
    dealerPhone: "01714-992211",
    driverNameBn: "মো: জালাল উদ্দিন",
    driverPhone: "01723-118844",
    assignedItems: ["তেল", "ডাল", "চিনি", "চাল"],
  },
  // 12. Zigatola Post Office Mor
  {
    spotId: "tcb-zigatola",
    plateSeries: "ঢাকা মেট্রো-ট",
    plateNum: 163210,
    truckModel: "Tata 407 Subsidized Truck",
    locationNameBn: "জিগাতলা পোস্ট অফিস মোড় ও ট্যানারি মোড়",
    locationNameEn: "Zigatola Post Office & Tannery Mor",
    areaBn: "জিগাতলা / হাজারীবাগ",
    areaEn: "Zigatola / Hazaribagh",
    cityCorporationBn: "ঢাকা দক্ষিণ",
    cityCorporationEn: "Dhaka South",
    landmarkBn: "জিগাতলা বাসস্ট্যান্ড ও পোস্ট অফিসের সামনে",
    landmarkEn: "In front of Zigatola Post Office",
    depotOriginBn: "তেজগাঁও সিএসডি কেন্দ্রীয় গোডাউন",
    depotOriginEn: "Tejgaon CSD Central Depot",
    dealerNameBn: "মেসার্স হাজারীবাগ স্টোর (ডিলার নং ৪৮)",
    dealerNameEn: "M/S Hazaribagh Store (Dealer 48)",
    dealerPhone: "01711-773344",
    driverNameBn: "মো: নাসির আহমেদ",
    driverPhone: "01729-447711",
    assignedItems: ["তেল", "ডাল", "চিনি", "চাল"],
  },
  // 13. Rampura Bridge (South Bank)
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
  // 14. Banasree Block-B Farazy Hospital Mor
  {
    spotId: "tcb-banasree-farazy",
    plateSeries: "ঢাকা মেট্রো-ট",
    plateNum: 154180,
    truckModel: "Tata 407 Subsidized Truck",
    locationNameBn: "বনশ্রী ব্লক-বি ফরাজী হাসপাতাল মোড় ও মেইন রোড",
    locationNameEn: "Banasree Block-B Farazy Hospital Corner",
    areaBn: "বনশ্রী / রামপুরা",
    areaEn: "Banasree / Rampura",
    cityCorporationBn: "ঢাকা দক্ষিণ",
    cityCorporationEn: "Dhaka South",
    landmarkBn: "ফরাজী হাসপাতালের পশ্চিম পাশের খোলা ফুটপাথ",
    landmarkEn: "West footpath of Farazy Hospital",
    depotOriginBn: "তেজগাঁও সিএসডি কেন্দ্রীয় গোডাউন",
    depotOriginEn: "Tejgaon CSD Central Depot",
    dealerNameBn: "মেসার্স ইস্টার্ন ট্রেডিং (ডিলার নং ৫১)",
    dealerNameEn: "M/S Eastern Trading (Dealer 51)",
    dealerPhone: "01712-339911",
    driverNameBn: "মো: শফিকুল ইসলাম",
    driverPhone: "01735-226677",
    assignedItems: ["তেল", "ডাল", "চিনি", "চাল"],
  },
  // 15. Malibagh Railgate & Anzuman Mofidul
  {
    spotId: "tcb-malibagh-railgate",
    plateSeries: "ঢাকা মেট্রো-ট",
    plateNum: 161890,
    truckModel: "Tata 407 Subsidized Truck",
    locationNameBn: "মালিবাগ রেলগেট ও আনজুমান মুফিদুল মোড়",
    locationNameEn: "Malibagh Railgate & Anzuman Mofidul",
    areaBn: "মালিবাগ / শাহজাহানপুর",
    areaEn: "Malibagh / Shahjahanpur",
    cityCorporationBn: "ঢাকা দক্ষিণ",
    cityCorporationEn: "Dhaka South",
    landmarkBn: "রেলগেটের পশ্চিম পাশে উড়ালসেতুর গোড়ায়",
    landmarkEn: "West side of rail crossing under flyover ramp",
    depotOriginBn: "তেজগাঁও সিএসডি কেন্দ্রীয় গোডাউন",
    depotOriginEn: "Tejgaon CSD Central Depot",
    dealerNameBn: "মেসার্স মালিবাগ স্টোর (ডিলার নং ২৩)",
    dealerNameEn: "M/S Malibagh Store (Dealer 23)",
    dealerPhone: "01711-228844",
    driverNameBn: "মো: রফিকুল বারী",
    driverPhone: "01718-994433",
    assignedItems: ["তেল", "ডাল", "চিনি", "চাল", "পেঁয়াজ"],
  },
  // 16. Shantinagar Twin Tower Concord Mor
  {
    spotId: "tcb-shantinagar",
    plateSeries: "ঢাকা মেট্রো-ট",
    plateNum: 149320,
    truckModel: "Hino Dutro Subsidized Truck",
    locationNameBn: "শান্তিনগর টুইন টাওয়ার কনকর্ড মোড় ও বাজার",
    locationNameEn: "Shantinagar Twin Tower Concord",
    areaBn: "শান্তিনগর / বিজয়নগর",
    areaEn: "Shantinagar / Bijoynagar",
    cityCorporationBn: "ঢাকা দক্ষিণ",
    cityCorporationEn: "Dhaka South",
    landmarkBn: "টুইন টাওয়ারের বিপরীত ফুটপাথ সংলগ্ন",
    landmarkEn: "Opposite Twin Tower footway",
    depotOriginBn: "তেজগাঁও সিএসডি কেন্দ্রীয় গোডাউন",
    depotOriginEn: "Tejgaon CSD Central Depot",
    dealerNameBn: "মেসার্স শান্তি ট্রেডার্স (ডিলার নং ৩৫)",
    dealerNameEn: "M/S Shanti Traders (Dealer 35)",
    dealerPhone: "01715-442299",
    driverNameBn: "মো: শাহাদাত হোসেন",
    driverPhone: "01726-551133",
    assignedItems: ["তেল", "ডাল", "চিনি", "চাল"],
  },
  // 17. Kakrail Mor & Public Health Institute
  {
    spotId: "tcb-kakrail-mor",
    plateSeries: "ঢাকা মেট্রো-ট",
    plateNum: 157480,
    truckModel: "Tata 407 Subsidized Truck",
    locationNameBn: "কাকরাইল মোড় ও স্কাউট ভবন সংলগ্ন",
    locationNameEn: "Kakrail Mor & Scout Bhaban",
    areaBn: "কাকরাইল / রমনা",
    areaEn: "Kakrail / Ramna",
    cityCorporationBn: "ঢাকা দক্ষিণ",
    cityCorporationEn: "Dhaka South",
    landmarkBn: "জাতীয় স্কাউট ভবনের সামনে সার্ভিস লেন",
    landmarkEn: "Service lane in front of Scout Bhaban",
    depotOriginBn: "তেজগাঁও সিএসডি কেন্দ্রীয় গোডাউন",
    depotOriginEn: "Tejgaon CSD Central Depot",
    dealerNameBn: "মেসার্স রমনা ট্রেডার্স (ডিলার নং ৪১)",
    dealerNameEn: "M/S Ramna Traders (Dealer 41)",
    dealerPhone: "01713-339955",
    driverNameBn: "মো: রুহুল আমিন",
    driverPhone: "01724-883311",
    assignedItems: ["তেল", "ডাল", "চিনি", "চাল"],
  },
  // 18. Segunbagicha Directorate of Food Gate
  {
    spotId: "tcb-segunbagicha",
    plateSeries: "ঢাকা মেট্রো-ট",
    plateNum: 178210,
    truckModel: "Tata LPT-709 Delivery Truck",
    locationNameBn: "সেগুনবাগিচা খাদ্য অধিদপ্তর প্রধান গেট ও দুদক মোড়",
    locationNameEn: "Segunbagicha Food Directorate & ACC",
    areaBn: "সেগুনবাগিচা / তোপখানা",
    areaEn: "Segunbagicha / Topkhana",
    cityCorporationBn: "ঢাকা দক্ষিণ",
    cityCorporationEn: "Dhaka South",
    landmarkBn: "খাদ্য ভবনের পূর্ব গেটের ফুটপাথ",
    landmarkEn: "Footpath near Khaddya Bhaban East Gate",
    depotOriginBn: "তেজগাঁও সিএসডি কেন্দ্রীয় গোডাউন",
    depotOriginEn: "Tejgaon CSD Central Depot",
    dealerNameBn: "মেসার্স খাদ্যবান্ধব ট্রেডার্স (ডিলার নং ০৩)",
    dealerNameEn: "M/S Khaddya Bandhab Traders (Dealer 03)",
    dealerPhone: "01711-663322",
    driverNameBn: "মো: মিজানুর রহমান",
    driverPhone: "01716-442299",
    assignedItems: ["তেল", "ডাল", "চিনি", "চাল", "পেঁয়াজ"],
  },
  // 19. Sadarghat Bahadur Shah Park (Victoria Park)
  {
    spotId: "tcb-sadarghat-park",
    plateSeries: "ঢাকা মেট্রো-ট",
    plateNum: 146930,
    truckModel: "Tata 407 Subsidized Truck",
    locationNameBn: "সদরঘাট বাহাদুর শাহ পার্ক ও জগন্নাথ বিশ্ববিদ্যালয়",
    locationNameEn: "Sadarghat Bahadur Shah Park & JnU",
    areaBn: "সদরঘাট / কোতোয়ালী",
    areaEn: "Sadarghat / Kotwali",
    cityCorporationBn: "ঢাকা দক্ষিণ",
    cityCorporationEn: "Dhaka South",
    landmarkBn: "বাহাদুর শাহ পার্কের উত্তর তোরণ সংলগ্ন চত্বর",
    landmarkEn: "North gate of Bahadur Shah Park",
    depotOriginBn: "নারায়ণগঞ্জ সিএসডি খাদ্য ডিপো",
    depotOriginEn: "Narayanganj CSD Depot",
    dealerNameBn: "মেসার্স বুড়িগঙ্গা স্টোর (ডিলার নং ১৮)",
    dealerNameEn: "M/S Buriganga Store (Dealer 18)",
    dealerPhone: "01712-118833",
    driverNameBn: "মো: বিল্লাল হোসেন",
    driverPhone: "01720-774411",
    assignedItems: ["তেল", "ডাল", "চিনি", "চাল", "পেঁয়াজ"],
  },
  // 20. Lalbagh Fort Gate & Azimpur Mor
  {
    spotId: "tcb-lalbagh-fort",
    plateSeries: "ঢাকা মেট্রো-ট",
    plateNum: 152840,
    truckModel: "Ashok Leyland Dost Van",
    locationNameBn: "লালবাগ কেল্লা প্রধান ফটক ও কেল্লার মোড়",
    locationNameEn: "Lalbagh Fort Gate & Mor",
    areaBn: "লালবাগ",
    areaEn: "Lalbagh",
    cityCorporationBn: "ঢাকা দক্ষিণ",
    cityCorporationEn: "Dhaka South",
    landmarkBn: "লালবাগ কেল্লার টিকিট কাউন্টারের বিপরীত মোড়",
    landmarkEn: "Opposite Lalbagh Fort ticket counter",
    depotOriginBn: "তেজগাঁও সিএসডি কেন্দ্রীয় গোডাউন",
    depotOriginEn: "Tejgaon CSD Central Depot",
    dealerNameBn: "মেসার্স দুর্গ ট্রেডার্স (ডিলার নং ৪৭)",
    dealerNameEn: "M/S Durgo Traders (Dealer 47)",
    dealerPhone: "01715-992288",
    driverNameBn: "মো: মনিরুজ্জামান",
    driverPhone: "01727-336644",
    assignedItems: ["তেল", "ডাল", "চিনি", "চাল"],
  },
  // 21. Jurain Railgate & Postogola Mor
  {
    spotId: "tcb-jurain-railgate",
    plateSeries: "ঢাকা মেট্রো-ট",
    plateNum: 169420,
    truckModel: "Tata 407 Subsidized Truck",
    locationNameBn: "জুরাইন রেলগেট ও পোস্তগোলা ব্রিজ সংলগ্ন বাজার",
    locationNameEn: "Jurain Railgate & Postogola Bridge",
    areaBn: "জুরাইন / কদমতলী",
    areaEn: "Jurain / Kadamtali",
    cityCorporationBn: "ঢাকা দক্ষিণ",
    cityCorporationEn: "Dhaka South",
    landmarkBn: "জুরাইন রেলক্রসিং সংলগ্ন খোলা মাঠ",
    landmarkEn: "Open area beside Jurain rail crossing",
    depotOriginBn: "নারায়ণগঞ্জ সিএসডি খাদ্য ডিপো",
    depotOriginEn: "Narayanganj CSD Depot",
    dealerNameBn: "মেসার্স কদমতলী এন্টারপ্রাইজ (ডিলার নং ৫৩)",
    dealerNameEn: "M/S Kadamtali Enterprise (Dealer 53)",
    dealerPhone: "01711-337799",
    driverNameBn: "মো: লোকমান হাকিম",
    driverPhone: "01721-884422",
    assignedItems: ["তেল", "ডাল", "চিনি", "চাল"],
  },
  // 22. Kamrangirchar Rony Market Mor
  {
    spotId: "tcb-kamrangirchar",
    plateSeries: "ঢাকা মেট্রো-ট",
    plateNum: 148190,
    truckModel: "Tata 407 Subsidized Truck",
    locationNameBn: "কামরাঙ্গীরচর রনি মার্কেট মোড় ও বড়গ্রাম সড়ক",
    locationNameEn: "Kamrangirchar Rony Market Mor",
    areaBn: "কামরাঙ্গীরচর",
    areaEn: "Kamrangirchar",
    cityCorporationBn: "ঢাকা দক্ষিণ",
    cityCorporationEn: "Dhaka South",
    landmarkBn: "রনি মার্কেটের প্রধান গোল চত্বর সংলগ্ন",
    landmarkEn: "Adjacent to Rony Market roundabout",
    depotOriginBn: "তেজগাঁও সিএসডি কেন্দ্রীয় গোডাউন",
    depotOriginEn: "Tejgaon CSD Central Depot",
    dealerNameBn: "মেসার্স চর ট্রেডার্স (ডিলার নং ৫৭)",
    dealerNameEn: "M/S Char Traders (Dealer 57)",
    dealerPhone: "01716-224499",
    driverNameBn: "মো: সামসুল আলম",
    driverPhone: "01729-115588",
    assignedItems: ["তেল", "ডাল", "চিনি", "চাল"],
  },

  // ==========================================
  // DHAKA NORTH CITY CORPORATION (24 SPOTS)
  // ==========================================
  // 23. Farmgate Ananda Cinema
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
  // 24. Karwan Bazar TCB Bhaban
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
  // 25. Mirpur 10 Circle & Fire Service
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
  // 26. Mirpur 1 Muktobangla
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
  // 27. Mirpur 2 Stadium Gate 2
  {
    spotId: "tcb-mirpur-2",
    plateSeries: "ঢাকা মেট্রো-ট",
    plateNum: 145920,
    truckModel: "Tata 407 Subsidized Truck",
    locationNameBn: "মিরপুর ২ নম্বর শের-ই-বাংলা স্টেডিয়াম গেট ২",
    locationNameEn: "Mirpur 2 Stadium Gate 2",
    areaBn: "মিরপুর ২",
    areaEn: "Mirpur 2",
    cityCorporationBn: "ঢাকা উত্তর",
    cityCorporationEn: "Dhaka North",
    landmarkBn: "স্টেডিয়াম ২ নম্বর গেটের বিপরীতে সুইমিং কমপ্লেক্স মোড়",
    landmarkEn: "Opposite Stadium Gate 2 Swimming Complex",
    depotOriginBn: "তেজগাঁও সিএসডি কেন্দ্রীয় গোডাউন",
    depotOriginEn: "Tejgaon CSD Central Depot",
    dealerNameBn: "মেসার্স স্টেডিয়াম সাপ্লাই (ডিলার নং ২৫)",
    dealerNameEn: "M/S Stadium Supply (Dealer 25)",
    dealerPhone: "01713-881144",
    driverNameBn: "মো: আকবর হোসেন",
    driverPhone: "01719-447722",
    assignedItems: ["তেল", "ডাল", "চিনি", "চাল"],
  },
  // 28. Mirpur 11 Bus Stand & Avenue 5
  {
    spotId: "tcb-mirpur-11",
    plateSeries: "ঢাকা মেট্রো-ট",
    plateNum: 153120,
    truckModel: "Ashok Leyland Dost Van",
    locationNameBn: "মিরপুর ১১ নম্বর বাসস্ট্যান্ড ও এভিনিউ ৫ মোড়",
    locationNameEn: "Mirpur 11 Bus Stand & Avenue 5",
    areaBn: "মিরপুর ১১",
    areaEn: "Mirpur 11",
    cityCorporationBn: "ঢাকা উত্তর",
    cityCorporationEn: "Dhaka North",
    landmarkBn: "মিরপুর ১১ মেট্রো স্টেশন পিলারের নিচে সার্ভিস রোড",
    landmarkEn: "Service road under Mirpur 11 Metro Station",
    depotOriginBn: "তেজগাঁও সিএসডি কেন্দ্রীয় গোডাউন",
    depotOriginEn: "Tejgaon CSD Central Depot",
    dealerNameBn: "মেসার্স উত্তরাঞ্চল ফুডস (ডিলার নং ৩১)",
    dealerNameEn: "M/S Uttaranchal Foods (Dealer 31)",
    dealerPhone: "01714-336688",
    driverNameBn: "মো: শাহিন মিয়া",
    driverPhone: "01725-779911",
    assignedItems: ["তেল", "ডাল", "চিনি", "চাল", "পেঁয়াজ"],
  },
  // 29. Mirpur 12 Metro Station & Bus Terminal
  {
    spotId: "tcb-mirpur-12",
    plateSeries: "ঢাকা মেট্রো-ট",
    plateNum: 167340,
    truckModel: "Hino Dutro Subsidized Truck",
    locationNameBn: "মিরপুর ১২ নম্বর ডি-ব্লক মোড় ও মেট্রো টার্মিনাল",
    locationNameEn: "Mirpur 12 Metro Terminal & D-Block",
    areaBn: "মিরপুর ১২",
    areaEn: "Mirpur 12",
    cityCorporationBn: "ঢাকা উত্তর",
    cityCorporationEn: "Dhaka North",
    landmarkBn: "১২ নম্বর বাস টার্মিনালের পূর্ব পাশের খোলা জায়গা",
    landmarkEn: "East open space of 12 No Bus Terminal",
    depotOriginBn: "তেজগাঁও সিএসডি কেন্দ্রীয় গোডাউন",
    depotOriginEn: "Tejgaon CSD Central Depot",
    dealerNameBn: "মেসার্স পল্লবী ট্রেডার্স (ডিলার নং ৩৫)",
    dealerNameEn: "M/S Pallabi Traders (Dealer 35)",
    dealerPhone: "01715-224411",
    driverNameBn: "মো: আলমগীর হোসেন",
    driverPhone: "01728-336655",
    assignedItems: ["তেল", "ডাল", "চিনি", "চাল"],
  },
  // 30. Mirpur 14 Kachukhet Mor & BRTA
  {
    spotId: "tcb-mirpur-14",
    plateSeries: "ঢাকা মেট্রো-ট",
    plateNum: 148900,
    truckModel: "Tata 407 Subsidized Truck",
    locationNameBn: "মিরপুর ১৪ নম্বর কচুক্ষেত মোড় ও বিআরটিএ রোড",
    locationNameEn: "Mirpur 14 Kachukhet & BRTA Road",
    areaBn: "মিরপুর ১৪ / কচুক্ষেত",
    areaEn: "Mirpur 14 / Kachukhet",
    cityCorporationBn: "ঢাকা উত্তর",
    cityCorporationEn: "Dhaka North",
    landmarkBn: "১৪ নম্বর পুলিশ ফাঁড়ির বিপরীতে খোলা চত্বর",
    landmarkEn: "Open yard opposite 14 No Police Outpost",
    depotOriginBn: "তেজগাঁও সিএসডি কেন্দ্রীয় গোডাউন",
    depotOriginEn: "Tejgaon CSD Central Depot",
    dealerNameBn: "মেসার্স ঢাকা নর্থ ট্রেডিং (ডিলার নং ৩৯)",
    dealerNameEn: "M/S Dhaka North Trading (Dealer 39)",
    dealerPhone: "01716-993322",
    driverNameBn: "মো: রফিকুল ইসলাম",
    driverPhone: "01719-775511",
    assignedItems: ["তেল", "ডাল", "চিনি", "চাল"],
  },
  // 31. Mohammadpur Town Hall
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
  // 32. Mohammadpur Ring Road Japan Garden City
  {
    spotId: "tcb-mohammadpur-ringroad",
    plateSeries: "ঢাকা মেট্রো-ট",
    plateNum: 158730,
    truckModel: "Tata 407 Subsidized Truck",
    locationNameBn: "মোহাম্মদপুর রিং রোড ও জাপান গার্ডেন সিটি গেট",
    locationNameEn: "Mohammadpur Ring Road & Japan Garden",
    areaBn: "মোহাম্মদপুর রিং রোড",
    areaEn: "Mohammadpur Ring Road",
    cityCorporationBn: "ঢাকা উত্তর",
    cityCorporationEn: "Dhaka North",
    landmarkBn: "জাপান গার্ডেন সিটির প্রধান প্রবেশদ্বারের বিপরীতে",
    landmarkEn: "Opposite Japan Garden City main gate",
    depotOriginBn: "তেজগাঁও সিএসডি কেন্দ্রীয় গোডাউন",
    depotOriginEn: "Tejgaon CSD Central Depot",
    dealerNameBn: "মেসার্স গার্ডেন স্টোর (ডিলার নং ৪৩)",
    dealerNameEn: "M/S Garden Store (Dealer 43)",
    dealerPhone: "01711-664488",
    driverNameBn: "মো: ইউনুস আলী",
    driverPhone: "01724-558833",
    assignedItems: ["তেল", "ডাল", "চিনি", "চাল", "পেঁয়াজ"],
  },
  // 33. Mohammadpur Shia Masjid Mor
  {
    spotId: "tcb-shia-masjid",
    plateSeries: "ঢাকা মেট্রো-ট",
    plateNum: 139810,
    truckModel: "Ashok Leyland Dost Van",
    locationNameBn: "মোহাম্মদপুর শিয়া মসজিদ মোড় ও জাকির হোসেন রোড",
    locationNameEn: "Mohammadpur Shia Masjid Mor",
    areaBn: "মোহাম্মদপুর হাউজিং",
    areaEn: "Mohammadpur Housing",
    cityCorporationBn: "ঢাকা উত্তর",
    cityCorporationEn: "Dhaka North",
    landmarkBn: "শিয়া মসজিদ গোল চত্বর সংলগ্ন ফুটপাথ",
    landmarkEn: "Roundabout footpath near Shia Masjid",
    depotOriginBn: "তেজগাঁও সিএসডি কেন্দ্রীয় গোডাউন",
    depotOriginEn: "Tejgaon CSD Central Depot",
    dealerNameBn: "মেসার্স হাউজিং সাপ্লাই (ডিলার নং ৪৬)",
    dealerNameEn: "M/S Housing Supply (Dealer 46)",
    dealerPhone: "01712-995533",
    driverNameBn: "মো: দেলোয়ার হোসেন",
    driverPhone: "01731-447722",
    assignedItems: ["তেল", "ডাল", "চিনি", "চাল"],
  },
  // 34. Shyamoli Shishu Mela Mor
  {
    spotId: "tcb-shyamoli",
    plateSeries: "ঢাকা মেট্রো-ট",
    plateNum: 164280,
    truckModel: "Tata 407 Subsidized Truck",
    locationNameBn: "শ্যামলী শিশু মেলা মোড় ও ডিএনসিসি পার্ক",
    locationNameEn: "Shyamoli Shishu Mela Corner",
    areaBn: "শ্যামলী / মিরপুর রোড",
    areaEn: "Shyamoli / Mirpur Road",
    cityCorporationBn: "ঢাকা উত্তর",
    cityCorporationEn: "Dhaka North",
    landmarkBn: "শিশু মেলার প্রধান ফটকের পাশে সার্ভিস রোড",
    landmarkEn: "Service road beside Shishu Mela gate",
    depotOriginBn: "তেজগাঁও সিএসডি কেন্দ্রীয় গোডাউন",
    depotOriginEn: "Tejgaon CSD Central Depot",
    dealerNameBn: "মেসার্স শ্যামলী ফুডস (ডিলার নং ১৯)",
    dealerNameEn: "M/S Shyamoli Foods (Dealer 19)",
    dealerPhone: "01713-228866",
    driverNameBn: "মো: তারেক রহমান",
    driverPhone: "01718-552299",
    assignedItems: ["তেল", "ডাল", "চিনি", "চাল"],
  },
  // 35. Kalyanpur Bus Stand & Notun Rasta
  {
    spotId: "tcb-kalyanpur",
    plateSeries: "ঢাকা মেট্রো-ট",
    plateNum: 151240,
    truckModel: "Tata 407 Subsidized Truck",
    locationNameBn: "কল্যাণপুর বাসস্ট্যান্ড ও নতুন রাস্তা মোড়",
    locationNameEn: "Kalyanpur Bus Stand & Notun Rasta",
    areaBn: "কল্যাণপুর",
    areaEn: "Kalyanpur",
    cityCorporationBn: "ঢাকা উত্তর",
    cityCorporationEn: "Dhaka North",
    landmarkBn: "কল্যাণপুর ব্রিজ ও পেট্রোল পাম্পের বিপরীত লেন",
    landmarkEn: "Opposite lane of Kalyanpur petrol pump",
    depotOriginBn: "তেজগাঁও সিএসডি কেন্দ্রীয় গোডাউন",
    depotOriginEn: "Tejgaon CSD Central Depot",
    dealerNameBn: "মেসার্স কল্যাণ ট্রেডার্স (ডিলার নং ৫২)",
    dealerNameEn: "M/S Kalyan Traders (Dealer 52)",
    dealerPhone: "01715-773311",
    driverNameBn: "মো: শাহাদাত আলী",
    driverPhone: "01726-881144",
    assignedItems: ["তেল", "ডাল", "চিনি", "চাল"],
  },
  // 36. Gabtoli Bus Terminal & Bagbari
  {
    spotId: "tcb-gabtoli",
    plateSeries: "ঢাকা মেট্রো-ট",
    plateNum: 172940,
    truckModel: "Hino 300 Series Subsidized Truck",
    locationNameBn: "গাবতলী বাস টার্মিনাল ও বাগবাড়ী মোড়",
    locationNameEn: "Gabtoli Terminal & Bagbari",
    areaBn: "গাবতলী / মাজার রোড",
    areaEn: "Gabtoli / Mazar Road",
    cityCorporationBn: "ঢাকা উত্তর",
    cityCorporationEn: "Dhaka North",
    landmarkBn: "টার্মিনাল ১ নম্বর ভবনের সামনের খোলা চত্বর",
    landmarkEn: "Open yard in front of Terminal Building 1",
    depotOriginBn: "তেজগাঁও সিএসডি কেন্দ্রীয় গোডাউন",
    depotOriginEn: "Tejgaon CSD Central Depot",
    dealerNameBn: "মেসার্স গাবতলী এন্টারপ্রাইজ (ডিলার নং ৫৭)",
    dealerNameEn: "M/S Gabtoli Enterprise (Dealer 57)",
    dealerPhone: "01711-449933",
    driverNameBn: "মো: শফিকুল ইসলাম",
    driverPhone: "01723-662288",
    assignedItems: ["তেল", "ডাল", "চিনি", "চাল", "পেঁয়াজ"],
  },
  // 37. Agargaon Taltola Colony Mor
  {
    spotId: "tcb-agargaon-taltola",
    plateSeries: "ঢাকা মেট্রো-ট",
    plateNum: 165410,
    truckModel: "Tata 407 Subsidized Truck",
    locationNameBn: "আগারগাঁও তালতলা কলোনি বাজার ও পাসপোর্ট অফিস",
    locationNameEn: "Agargaon Taltola Colony Market",
    areaBn: "আগারগাঁও / তালতলা",
    areaEn: "Agargaon / Taltola",
    cityCorporationBn: "ঢাকা উত্তর",
    cityCorporationEn: "Dhaka North",
    landmarkBn: "তালতলা সরকারি কলোনি প্রধান গেটের সামনে",
    landmarkEn: "In front of Taltola Govt Colony gate",
    depotOriginBn: "তেজগাঁও সিএসডি কেন্দ্রীয় গোডাউন",
    depotOriginEn: "Tejgaon CSD Central Depot",
    dealerNameBn: "মেসার্স শেওড়াপাড়া ট্রেডিং (ডিলার নং ৬০)",
    dealerNameEn: "M/S Shewrapara Trading (Dealer 60)",
    dealerPhone: "01712-661144",
    driverNameBn: "মো: কামরুজ্জামান",
    driverPhone: "01730-883355",
    assignedItems: ["তেল", "ডাল", "চিনি", "চাল"],
  },
  // 38. Uttara Sector 4 / Rajlakshmi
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
  // 39. Uttara Sector 3 Jashimuddin Road
  {
    spotId: "tcb-uttara-jashimuddin",
    plateSeries: "ঢাকা মেট্রো-ট",
    plateNum: 142830,
    truckModel: "Tata 407 Subsidized Truck",
    locationNameBn: "উত্তরা ৩ নম্বর সেক্টর জসীমউদ্দীন মোড়",
    locationNameEn: "Uttara Sector 3 Jashimuddin Mor",
    areaBn: "উত্তরা ৩ নম্বর সেক্টর",
    areaEn: "Uttara Sector 3",
    cityCorporationBn: "ঢাকা উত্তর",
    cityCorporationEn: "Dhaka North",
    landmarkBn: "জসীমউদ্দীন মোড় ফ্লাইওভার ডালের পূর্ব পাশে",
    landmarkEn: "East side of Jashimuddin flyover ramp",
    depotOriginBn: "টঙ্গী বাফার গোডাউন",
    depotOriginEn: "Tongi Buffer Depot",
    dealerNameBn: "মেসার্স নর্থ বেঙ্গল ফুডস (ডিলার নং ৬৪)",
    dealerNameEn: "M/S North Bengal Foods (Dealer 64)",
    dealerPhone: "01713-441199",
    driverNameBn: "মো: রফিকুল ইসলাম",
    driverPhone: "01722-558833",
    assignedItems: ["তেল", "ডাল", "চিনি", "চাল"],
  },
  // 40. Uttara Sector 11 Kacha Bazar Mor
  {
    spotId: "tcb-uttara-sector-11",
    plateSeries: "ঢাকা মেট্রো-ট",
    plateNum: 156940,
    truckModel: "Hino Dutro Subsidized Truck",
    locationNameBn: "উত্তরা ১১ নম্বর সেক্টর কাঁচাবাজার ও মাঠ মোড়",
    locationNameEn: "Uttara Sector 11 Kacha Bazar",
    areaBn: "উত্তরা ১১ নম্বর সেক্টর",
    areaEn: "Uttara Sector 11",
    cityCorporationBn: "ঢাকা উত্তর",
    cityCorporationEn: "Dhaka North",
    landmarkBn: "১১ নম্বর সেক্টর খেলার মাঠের পশ্চিম গেটের সামনে",
    landmarkEn: "West gate of Sector 11 playground",
    depotOriginBn: "টঙ্গী বাফার গোডাউন",
    depotOriginEn: "Tongi Buffer Depot",
    dealerNameBn: "মেসার্স উত্তরা মেগা সাপ্লাই (ডিলার নং ৬৭)",
    dealerNameEn: "M/S Uttara Mega Supply (Dealer 67)",
    dealerPhone: "01711-884422",
    driverNameBn: "মো: শফিকুল হাসান",
    driverPhone: "01719-335577",
    assignedItems: ["তেল", "ডাল", "চিনি", "চাল", "পেঁয়াজ"],
  },
  // 41. Mohakhali Bus Terminal & Railgate
  {
    spotId: "tcb-mohakhali-terminal",
    plateSeries: "ঢাকা মেট্রো-ট",
    plateNum: 168320,
    truckModel: "Tata 407 Subsidized Truck",
    locationNameBn: "মহাখালী বাস টার্মিনাল ও আমতলী মোড়",
    locationNameEn: "Mohakhali Terminal & Amtoli",
    areaBn: "মহাখালী / আমতলী",
    areaEn: "Mohakhali / Amtoli",
    cityCorporationBn: "ঢাকা উত্তর",
    cityCorporationEn: "Dhaka North",
    landmarkBn: "আমতলী পুলিশ বক্স সংলগ্ন ফুটপাথ",
    landmarkEn: "Footpath next to Amtoli Police Box",
    depotOriginBn: "তেজগাঁও সিএসডি কেন্দ্রীয় গোডাউন",
    depotOriginEn: "Tejgaon CSD Central Depot",
    dealerNameBn: "মেসার্স গুলশান ফুডস (ডিলার নং ৭০)",
    dealerNameEn: "M/S Gulshan Foods (Dealer 70)",
    dealerPhone: "01714-551122",
    driverNameBn: "মো: আলমগীর মিয়া",
    driverPhone: "01725-449911",
    assignedItems: ["তেল", "ডাল", "চিনি", "চাল"],
  },
  // 42. Tejgaon Industrial Area Nabisco Mor
  {
    spotId: "tcb-tejgaon-nabisco",
    plateSeries: "ঢাকা মেট্রো-ট",
    plateNum: 149810,
    truckModel: "Ashok Leyland Dost Van",
    locationNameBn: "তেজগাঁও শিল্প এলাকা নাবিস্কো মোড় ও তিব্বত মোড়",
    locationNameEn: "Tejgaon Industrial Nabisco & Tibet",
    areaBn: "তেজগাঁও শিল্পাঞ্চল",
    areaEn: "Tejgaon Industrial Area",
    cityCorporationBn: "ঢাকা উত্তর",
    cityCorporationEn: "Dhaka North",
    landmarkBn: "নাবিস্কো বিস্কুট ফ্যাক্টরির প্রধান ফটক সংলগ্ন",
    landmarkEn: "Adjacent to Nabisco Factory main gate",
    depotOriginBn: "তেজগাঁও সিএসডি কেন্দ্রীয় গোডাউন",
    depotOriginEn: "Tejgaon CSD Central Depot",
    dealerNameBn: "মেসার্স শিল্পাঞ্চল স্টোর (ডিলার নং ৭২)",
    dealerNameEn: "M/S Shilpanchal Store (Dealer 72)",
    dealerPhone: "01712-772299",
    driverNameBn: "মো: শাহাব উদ্দিন",
    driverPhone: "01731-995544",
    assignedItems: ["তেল", "ডাল", "চিনি", "চাল"],
  },
  // 43. Banani Railgate & Chairman Bari
  {
    spotId: "tcb-banani-chairmanbari",
    plateSeries: "ঢাকা মেট্রো-ট",
    plateNum: 171420,
    truckModel: "Tata 407 Subsidized Truck",
    locationNameBn: "বনানী চেয়ারম্যান বাড়ি ও কাকলী মোড় ফুটপাথ",
    locationNameEn: "Banani Chairman Bari & Kakoli",
    areaBn: "বনানী / মহাখালী",
    areaEn: "Banani / Mohakhali",
    cityCorporationBn: "ঢাকা উত্তর",
    cityCorporationEn: "Dhaka North",
    landmarkBn: "চেয়ারম্যান বাড়ি পুলিশ ফাঁড়ির সামনে",
    landmarkEn: "In front of Chairman Bari Police Outpost",
    depotOriginBn: "তেজগাঁও সিএসডি কেন্দ্রীয় গোডাউন",
    depotOriginEn: "Tejgaon CSD Central Depot",
    dealerNameBn: "মেসার্স বনানী ডিস্ট্রিবিউটরস (ডিলার নং ৭৫)",
    dealerNameEn: "M/S Banani Distributors (Dealer 75)",
    dealerPhone: "01711-993355",
    driverNameBn: "মো: মোশাররফ হোসেন",
    driverPhone: "01720-661133",
    assignedItems: ["তেল", "ডাল", "চিনি", "চাল"],
  },
  // 44. Badda Link Road & Suvastu Nazar Valley
  {
    spotId: "tcb-badda-linkroad",
    plateSeries: "ঢাকা মেট্রো-ট",
    plateNum: 162150,
    truckModel: "Tata 407 Subsidized Truck",
    locationNameBn: "বাড্ডা লিঙ্ক রোড ও সুবাস্তু নজর ভ্যালি মোড়",
    locationNameEn: "Badda Link Road & Suvastu Valley",
    areaBn: "উত্তর বাড্ডা / গুলশান লিংক",
    areaEn: "North Badda / Gulshan Link",
    cityCorporationBn: "ঢাকা উত্তর",
    cityCorporationEn: "Dhaka North",
    landmarkBn: "সুবাস্তু নজর ভ্যালি শপিং মলের বিপরীতে ফুটপাথ",
    landmarkEn: "Footpath opposite Suvastu Nazar Valley",
    depotOriginBn: "তেজগাঁও সিএসডি কেন্দ্রীয় গোডাউন",
    depotOriginEn: "Tejgaon CSD Central Depot",
    dealerNameBn: "মেসার্স প্রগতি সরণি ট্রেডার্স (ডিলার নং ৭৭)",
    dealerNameEn: "M/S Pragati Sarani Traders (Dealer 77)",
    dealerPhone: "01715-338844",
    driverNameBn: "মো: মিজানুর রহমান",
    driverPhone: "01727-229900",
    assignedItems: ["তেল", "ডাল", "চিনি", "চাল", "পেঁয়াজ"],
  },
  // 45. Kuril Bishwa Road Flyover Point
  {
    spotId: "tcb-kuril-biswaroad",
    plateSeries: "ঢাকা মেট্রো-ট",
    plateNum: 157640,
    truckModel: "Hino Dutro Subsidized Truck",
    locationNameBn: "কুড়িল বিশ্বরোড মোড় ও ফ্লাইওভার লুপ",
    locationNameEn: "Kuril Biswa Road & Flyover Loop",
    areaBn: "কুড়িল / নিকুঞ্জ",
    areaEn: "Kuril / Nikunja",
    cityCorporationBn: "ঢাকা উত্তর",
    cityCorporationEn: "Dhaka North",
    landmarkBn: "কুড়িল ফ্লাইওভারের পূর্ব পাশের সার্ভিস মোড়",
    landmarkEn: "East service corner of Kuril flyover",
    depotOriginBn: "টঙ্গী বাফার গোডাউন",
    depotOriginEn: "Tongi Buffer Depot",
    dealerNameBn: "মেসার্স নিকুঞ্জ ফুডস (ডিলার নং ৮০)",
    dealerNameEn: "M/S Nikunja Foods (Dealer 80)",
    dealerPhone: "01716-114477",
    driverNameBn: "মো: সিরাজুল ইসলাম",
    driverPhone: "01724-993355",
    assignedItems: ["তেল", "ডাল", "চিনি", "চাল"],
  },
  // 46. Khilkhet Bus Stand
  {
    spotId: "tcb-khilkhet",
    plateSeries: "ঢাকা মেট্রো-ট",
    plateNum: 143520,
    truckModel: "Tata 407 Subsidized Truck",
    locationNameBn: "খিলক্ষেত বাসস্ট্যান্ড ও তানজিন প্লাজা মোড়",
    locationNameEn: "Khilkhet Bus Stand & Tanjin Plaza",
    areaBn: "খিলক্ষেত",
    areaEn: "Khilkhet",
    cityCorporationBn: "ঢাকা উত্তর",
    cityCorporationEn: "Dhaka North",
    landmarkBn: "খিলক্ষেত রেলগেটের পূর্ব পাশের ফুটপাথ",
    landmarkEn: "East footpath of Khilkhet railgate",
    depotOriginBn: "টঙ্গী বাফার গোডাউন",
    depotOriginEn: "Tongi Buffer Depot",
    dealerNameBn: "মেসার্স বিমানবন্দর ট্রেডার্স (ডিলার নং ৮২)",
    dealerNameEn: "M/S Airport Traders (Dealer 82)",
    dealerPhone: "01712-882266",
    driverNameBn: "মো: কামরুল ইসলাম",
    driverPhone: "01733-117744",
    assignedItems: ["তেল", "ডাল", "চিনি", "চাল"],
  },

  // ==========================================
  // DIVISIONAL & REGIONAL METROPOLIS (12 SPOTS)
  // ==========================================
  // 47. Chattogram Anderkilla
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
  // 48. Chattogram Agrabad Badamtoli
  {
    spotId: "tcb-ctg-agrabad",
    plateSeries: "চট্ট মেট্রো-ট",
    plateNum: 139940,
    truckModel: "Isuzu NPR Subsidized Van",
    locationNameBn: "চট্টগ্রাম আগ্রাবাদ বাদামতলী মোড়",
    locationNameEn: "Chattogram Agrabad Badamtoli",
    areaBn: "আগ্রাবাদ বাণিজ্যিক এলাকা",
    areaEn: "Agrabad Commercial Area",
    cityCorporationBn: "চট্টগ্রাম",
    cityCorporationEn: "Chattogram",
    landmarkBn: "আগ্রাবাদ এক্সেস রোড মোড় সংলগ্ন",
    landmarkEn: "Near Agrabad Access Road corner",
    depotOriginBn: "পাহাড়তলী টিসিবি আঞ্চলিক ডিপো",
    depotOriginEn: "Pahartali Regional Depot",
    dealerNameBn: "মেসার্স বন্দর ট্রেডার্স (ডিলার নং ০৬)",
    dealerNameEn: "M/S Bandar Traders (Dealer 06)",
    dealerPhone: "01811-445566",
    driverNameBn: "মো: নুরুল ইসলাম",
    driverPhone: "01815-778899",
    assignedItems: ["তেল", "ডাল", "চিনি", "চাল"],
  },
  // 49. Chattogram Muradpur Mor
  {
    spotId: "tcb-ctg-muradpur",
    plateSeries: "চট্ট মেট্রো-ট",
    plateNum: 147820,
    truckModel: "Tata 407 Subsidized Truck",
    locationNameBn: "চট্টগ্রাম মুরাদপুর মোড় ও অক্সিজেন রোড সংযোগ",
    locationNameEn: "Chattogram Muradpur & Oxygen Link",
    areaBn: "মুরাদপুর / পাঁচলাইশ",
    areaEn: "Muradpur / Panchlaish",
    cityCorporationBn: "চট্টগ্রাম",
    cityCorporationEn: "Chattogram",
    landmarkBn: "মুরাদপুর ফ্লাইওভার ডালের নিচে গোলচত্বর",
    landmarkEn: "Roundabout under Muradpur flyover ramp",
    depotOriginBn: "পাহাড়তলী টিসিবি আঞ্চলিক ডিপো",
    depotOriginEn: "Pahartali Regional Depot",
    dealerNameBn: "মেসার্স চট্টলা ফুডস (ডিলার নং ১০)",
    dealerNameEn: "M/S Chattala Foods (Dealer 10)",
    dealerPhone: "01817-336699",
    driverNameBn: "মো: কামরুল হাসান",
    driverPhone: "01824-772211",
    assignedItems: ["তেল", "ডাল", "চিনি", "চাল"],
  },
  // 50. Rajshahi Shaheb Bazar Zero Point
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
  // 51. Khulna Shibbari Mor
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
  // 52. Sylhet Court Point
  {
    spotId: "tcb-sylhet-court-point",
    plateSeries: "সিলেট মেট্রো-ট",
    plateNum: 112290,
    truckModel: "Tata 407 Subsidized Truck",
    locationNameBn: "সিলেট কোর্ট পয়েন্ট ও জিন্দাবাজার লিঙ্ক",
    locationNameEn: "Sylhet Court Point & Zindabazar",
    areaBn: "বন্দরবাজার / কোর্ট পয়েন্ট",
    areaEn: "Bandar Bazar / Court Point",
    cityCorporationBn: "সিলেট",
    cityCorporationEn: "Sylhet",
    landmarkBn: "জেলা কালেক্টরেট ভবনের সামনের চত্বর",
    landmarkEn: "In front of District Collectorate",
    depotOriginBn: "মেন্দিবাগ টিসিবি গুদাম",
    depotOriginEn: "Mendibagh TCB Depot",
    dealerNameBn: "মেসার্স সুরমা ফুডস (ডিলার নং ১৪)",
    dealerNameEn: "M/S Surma Foods (Dealer 14)",
    dealerPhone: "01711-332211",
    driverNameBn: "মো: আব্দুল মালিক",
    driverPhone: "01715-667744",
    assignedItems: ["তেল", "ডাল", "চিনি", "চাল", "পেঁয়াজ"],
  },
  // 53. Barishal Nathullabad
  {
    spotId: "tcb-barishal-nathullabad",
    plateSeries: "বরিশাল মেট্রো-ট",
    plateNum: 114420,
    truckModel: "Tata 407 Subsidized Truck",
    locationNameBn: "বরিশাল নথুল্লাবাদ কেন্দ্রীয় বাস টার্মিনাল মোড়",
    locationNameEn: "Barishal Nathullabad Terminal",
    areaBn: "নথুল্লাবাদ",
    areaEn: "Nathullabad",
    cityCorporationBn: "বরিশাল",
    cityCorporationEn: "Barishal",
    landmarkBn: "নথুল্লাবাদ টার্মিনালের পূর্ব পাশের খোলা মাঠ",
    landmarkEn: "East field of Nathullabad Terminal",
    depotOriginBn: "কাউনিয়া টিসিবি খাদ্য ডিপো",
    depotOriginEn: "Kaunia TCB Depot",
    dealerNameBn: "মেসার্স কীর্তনখোলা এন্টারপ্রাইজ (ডিলার নং ২০)",
    dealerNameEn: "M/S Kirtankhola Enterprise (Dealer 20)",
    dealerPhone: "01712-778855",
    driverNameBn: "মো: মতিউর রহমান",
    driverPhone: "01718-223366",
    assignedItems: ["তেল", "ডাল", "চিনি", "চাল"],
  },
  // 54. Rangpur Payra Chattar
  {
    spotId: "tcb-rangpur-payra",
    plateSeries: "রংপুর মেট্রো-ট",
    plateNum: 118830,
    truckModel: "Tata 407 Subsidized Truck",
    locationNameBn: "রংপুর পায়রা চত্বর ও সুপার মার্কেট মোড়",
    locationNameEn: "Rangpur Payra Chattar",
    areaBn: "পায়রা চত্বর",
    areaEn: "Payra Chattar",
    cityCorporationBn: "রংপুর",
    cityCorporationEn: "Rangpur",
    landmarkBn: "পৌর সুপার মার্কেটের বিপরীত মোড়",
    landmarkEn: "Opposite Poura Supermarket",
    depotOriginBn: "মাহিগঞ্জ টিসিবি আঞ্চলিক ডিপো",
    depotOriginEn: "Mahiganj Regional Depot",
    dealerNameBn: "মেসার্স তিস্তা ট্রেডার্স (ডিলার নং ২২)",
    dealerNameEn: "M/S Teesta Traders (Dealer 22)",
    dealerPhone: "01711-667799",
    driverNameBn: "মো: রফিকুল ইসলাম",
    driverPhone: "01719-334488",
    assignedItems: ["তেল", "ডাল", "চিনি", "চাল"],
  },
  // 55. Mymensingh Ganginar Par
  {
    spotId: "tcb-mymensingh-ganginar",
    plateSeries: "ময়মনসিংহ মেট্রো-ট",
    plateNum: 117760,
    truckModel: "Tata 407 Subsidized Truck",
    locationNameBn: "ময়মনসিংহ গাঙ্গিনার পাড় ও স্টেশন রোড",
    locationNameEn: "Mymensingh Ganginar Par",
    areaBn: "গাঙ্গিনার পাড়",
    areaEn: "Ganginar Par",
    cityCorporationBn: "ময়মনসিংহ",
    cityCorporationEn: "Mymensingh",
    landmarkBn: "পৌরসভা মোড়ের পশ্চিম পাশের লেন",
    landmarkEn: "West lane of Pouroshova intersection",
    depotOriginBn: "শম্ভুগঞ্জ টিসিবি খাদ্য গোডাউন",
    depotOriginEn: "Shambhuganj Depot",
    dealerNameBn: "মেসার্স ব্রহ্মপুত্র সাপ্লাই (ডিলার নং ১৩)",
    dealerNameEn: "M/S Brahmaputra Supply (Dealer 13)",
    dealerPhone: "01713-556688",
    driverNameBn: "মো: হাবিবুর রহমান",
    driverPhone: "01721-667711",
    assignedItems: ["তেল", "ডাল", "চিনি", "চাল"],
  },
  // 56. Gazipur Chowrasta Mor
  {
    spotId: "tcb-gazipur-chowrasta",
    plateSeries: "ঢাকা মেট্রো-ট",
    plateNum: 182310,
    truckModel: "Tata 407 Subsidized Truck",
    locationNameBn: "গাজীপুর চান্দনা চৌরাস্তা ও ঢাকা-ময়মনসিংহ হাইওয়ে",
    locationNameEn: "Gazipur Chandana Chowrasta",
    areaBn: "গাজীপুর চান্দনা চৌরাস্তা",
    areaEn: "Gazipur Chandana",
    cityCorporationBn: "গাজীপুর",
    cityCorporationEn: "Gazipur",
    landmarkBn: "চান্দনা চৌরাস্তা ওভারব্রিজের পশ্চিম পাশের সার্ভিস লেন",
    landmarkEn: "West service lane of Chandana Chowrasta overbridge",
    depotOriginBn: "জয়দেবপুর টিসিবি আঞ্চলিক ডিপো",
    depotOriginEn: "Joydebpur TCB Depot",
    dealerNameBn: "মেসার্স ভাওয়াল ফুডস (ডিলার নং ০৭)",
    dealerNameEn: "M/S Bhawal Foods (Dealer 07)",
    dealerPhone: "01712-334488",
    driverNameBn: "মো: আব্দুল কাইয়ুম",
    driverPhone: "01718-771144",
    assignedItems: ["তেল", "ডাল", "চিনি", "চাল"],
  },
  // 57. Narayanganj Chasara Shaheed Minar
  {
    spotId: "tcb-narayanganj-chasara",
    plateSeries: "ঢাকা মেট্রো-ট",
    plateNum: 179530,
    truckModel: "Tata 407 Subsidized Truck",
    locationNameBn: "নারায়ণগঞ্জ চাষাড়া চত্বর ও শহীদ মিনার সংলগ্ন",
    locationNameEn: "Narayanganj Chasara Shaheed Minar",
    areaBn: "চাষাড়া / নারায়ণগঞ্জ",
    areaEn: "Chasara / Narayanganj",
    cityCorporationBn: "নারায়ণগঞ্জ",
    cityCorporationEn: "Narayanganj",
    landmarkBn: "চাষাড়া কেন্দ্রীয় শহীদ মিনারের উত্তর পাশের খোলা সড়ক",
    landmarkEn: "North open road beside Chasara Shaheed Minar",
    depotOriginBn: "নারায়ণগঞ্জ সিএসডি খাদ্য ডিপো",
    depotOriginEn: "Narayanganj CSD Depot",
    dealerNameBn: "মেসার্স শীতলক্ষা ট্রেডার্স (ডিলার নং ১২)",
    dealerNameEn: "M/S Shitalakshya Traders (Dealer 12)",
    dealerPhone: "01711-554477",
    driverNameBn: "মো: রফিকুল আলম",
    driverPhone: "01729-338811",
    assignedItems: ["তেল", "ডাল", "চিনি", "চাল", "পেঁয়াজ"],
  },
];

// -----------------------------------------------------------------------------
// REAL-TIME DYNAMIC TCB TRUCK FLEET TRACKER ENGINE
// Computes live truck location, selling status, queue, and remaining stock
// -----------------------------------------------------------------------------
export function getLiveTcbTrucks(customDate?: Date, refreshKey: number = 0, forceActiveShift: boolean = false): TcbTruckSpot[] {
  const bst = getBstDate(customDate);
  const hour = bst.getHours();
  const minute = bst.getMinutes();
  const seconds = bst.getSeconds();
  const dayOfWeek = bst.getDay(); // 5 = Friday

  const h12 = hour % 12 || 12;
  const ampm = hour >= 12 ? "PM" : "AM";
  const pad = (n: number) => (n < 10 ? "0" + n : String(n));
  const timeStr = `${pad(h12)}:${pad(minute)}:${pad(seconds)} ${ampm} BST`;

  const isFriday = dayOfWeek === 5 && !forceActiveShift;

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
        saleStatusBn: "সাপ্তাহিক ছুটি (শুক্রবার)",
        saleStatusEn: "Weekly Off (Friday)",
        saleStatus: "🔴 সাপ্তাহিক ছুটি (শুক্রবার)",
        statusBadgeColor: "bg-zinc-500/15 text-zinc-700 dark:text-zinc-400 border-zinc-300 dark:border-zinc-800",
        arrivedTimeBn: "শুক্রবার সাপ্তাহিক ছুটি • শনিবার সকাল ০৯:৩০ এ শুরু",
        arrivedTimeEn: "Friday Weekly Off • Resumes Saturday 09:30 AM",
        queueLengthPeople: 0,
        estimatedWaitMinutes: 0,
        dealerNameBn: cfg.dealerNameBn,
        dealerNameEn: cfg.dealerNameEn,
        dealerPhone: cfg.dealerPhone,
        driverNameBn: cfg.driverNameBn,
        driverPhone: cfg.driverPhone,
        assignedItems: cfg.assignedItems,
        stock: {
          oilLiters: oilMax,
          oilTotal: oilMax,
          sugarKg: sugarMax,
          sugarTotal: sugarMax,
          lentilKg: lentilMax,
          lentilTotal: lentilMax,
          riceKg: riceMax,
          riceTotal: riceMax,
          onionKg: onionMax,
          onionTotal: onionMax,
        },
        currentTransitSpeedKmH: 0,
        etaToSpotBn: "আগামীকাল শনিবার সকাল ০৯:৩০ এ পরবর্তী বিক্রয় শুরু হবে",
        etaToSpotEn: "Next sale Saturday at 9:30 AM",
        lastUpdatedMinutesAgo: 1,
        lastUpdatedTimeStr: timeStr,
      };
    }

    // Determine shift
    let effectiveHour = hour;
    if (forceActiveShift) {
      // Force into peak active selling hour (11:30 AM) for full simulation
      effectiveHour = 11;
    }

    let saleStatusBn: TcbTruckSpot["saleStatusBn"] = "বিক্রয় চলছে";
    let saleStatusEn: TcbTruckSpot["saleStatusEn"] = "Selling Now";
    let statusBadgeColor = "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-300 dark:border-emerald-800 animate-pulse";
    let arrivedTimeBn = "সকাল ০৯:৩০ AM";
    let arrivedTimeEn = "09:30 AM";
    let queueLength = 45;
    let waitMins = 20;
    let speedKmH = 0;
    let etaBn = "স্পটে পার্ক করা আছে • বিক্রয় চলছে";
    let etaEn = "Parked at spot • Selling active";
    let remainingFraction = 0.65;

    if (effectiveHour < 8) {
      saleStatusBn = "প্রস্তুতি চলছে";
      saleStatusEn = "Preparing at Depot";
      statusBadgeColor = "bg-blue-500/15 text-blue-700 dark:text-blue-400 border-blue-300 dark:border-blue-800";
      arrivedTimeBn = "সকাল ০৯:৩০ এ স্পটে পৌঁছাবে";
      arrivedTimeEn = "Arrival at 09:30 AM";
      queueLength = 0;
      waitMins = 0;
      speedKmH = 0;
      etaBn = "ডিপোতে ট্রাকে পণ্য লোডিং ও প্রস্তুতি চলছে";
      etaEn = "Loading inventory at Depot";
      remainingFraction = 1.0;
    } else if (effectiveHour === 8 || (effectiveHour === 9 && minute < 30)) {
      saleStatusBn = "ট্রানজিটে রয়েছে";
      saleStatusEn = "En Route to Spot";
      statusBadgeColor = "bg-cyan-500/15 text-cyan-800 dark:text-cyan-300 border-cyan-300 dark:border-cyan-800 animate-pulse";
      const minsToSpot = Math.max(5, (9 * 60 + 30) - (effectiveHour * 60 + minute));
      arrivedTimeBn = `সকাল ০৯:৩০ AM (আনুমানিক ${minsToSpot} মিনিট পর)`;
      arrivedTimeEn = `09:30 AM (in ~${minsToSpot} mins)`;
      queueLength = 15 + ((idx * 3 + refreshKey) % 15);
      waitMins = 10;
      speedKmH = 24 + ((idx * 7 + minute) % 15);
      etaBn = `${cfg.depotOriginBn} থেকে আসছে • ${minsToSpot} মিনিটে পৌঁছাবে`;
      etaEn = `En route from ${cfg.depotOriginEn} • ETA ${minsToSpot}m`;
      remainingFraction = 1.0;
    } else if (effectiveHour >= 9 && effectiveHour < 14) {
      // Peak Selling
      saleStatusBn = "বিক্রয় চলছে";
      saleStatusEn = "Selling Now";
      statusBadgeColor = "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-300 dark:border-emerald-800 animate-pulse";
      arrivedTimeBn = "সকাল ০৯:৩০ AM";
      arrivedTimeEn = "09:30 AM";

      const elapsedHours = Math.max(0.2, (effectiveHour * 60 + minute - (9 * 60 + 30)) / 60);
      remainingFraction = Math.max(0.32, 1.0 - (elapsedHours / 5.5) - ((idx % 5) * 0.04));

      queueLength = Math.max(18, Math.round(52 + ((idx * 11 + minute + refreshKey) % 25) - elapsedHours * 5));
      waitMins = Math.round(queueLength * 0.4);
      speedKmH = 0;
      etaBn = "বর্তমানে স্পটে খোলা ট্রাকে সক্রিয়ভাবে পণ্য বিতরণ চলছে";
      etaEn = "Currently actively selling subsidized items at spot";
    } else if (effectiveHour >= 14 && effectiveHour < 16) {
      // Late Afternoon - Limited Stock
      saleStatusBn = "স্টক সীমিত";
      saleStatusEn = "Limited Stock";
      statusBadgeColor = "bg-amber-500/15 text-amber-700 dark:text-amber-400 border-amber-300 dark:border-amber-800 animate-pulse";
      arrivedTimeBn = "সকাল ০৯:৩০ AM";
      arrivedTimeEn = "09:30 AM";
      remainingFraction = Math.max(0.08, 0.28 - ((effectiveHour - 14) * 60 + minute) / 150);
      queueLength = Math.max(8, Math.round(25 - (effectiveHour - 14) * 8));
      waitMins = 12;
      speedKmH = 0;
      etaBn = "টোকেন বিতরণ শেষ পর্যায়ে (স্টক শেষের পথে)";
      etaEn = "Final tokens being issued (Low stock)";
    } else {
      // 16:00 - 23:59 (Today's Sale Concluded)
      saleStatusBn = "আজকের স্টক শেষ";
      saleStatusEn = "Stock Depleted";
      statusBadgeColor = "bg-rose-500/15 text-rose-700 dark:text-rose-400 border-rose-300 dark:border-rose-800";
      arrivedTimeBn = "আজকের বিক্রয় সমাপ্ত";
      arrivedTimeEn = "Sale closed for today";
      remainingFraction = 0.0;
      queueLength = 0;
      waitMins = 0;
      speedKmH = 0;
      etaBn = "আজকের সকল কোটার পণ্য বিক্রি সম্পন্ন। আগামীকাল সকাল ৯:৩০ এ পরবর্তী বিক্রয় শুরু হবে।";
      etaEn = "Today's quota sold out. Operations resume tomorrow at 9:30 AM.";
    }

    const currentOil = Math.round(oilMax * remainingFraction);
    const currentSugar = Math.round(sugarMax * remainingFraction);
    const currentLentil = Math.round(lentilMax * remainingFraction);
    const currentRice = Math.round(riceMax * remainingFraction);
    const currentOnion = Math.round(onionMax * remainingFraction);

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
      saleStatus: `🟢 ${saleStatusBn}`,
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
      lastUpdatedMinutesAgo: 1,
      lastUpdatedTimeStr: timeStr,
    };
  });
}

// Backward-compatible default array
export const TCB_TRUCK_SPOTS: TcbTruckSpot[] = getLiveTcbTrucks();
