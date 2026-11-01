// lib/forexRatesData.ts - Bangladesh Bank & Open Market Daily Foreign Currency / Remittance Rates

export interface CurrencyRate {
  code: string;
  nameBn: string;
  countryBn: string;
  flagEmoji: string;
  bankBuyingTk: number;
  bankSellingTk: number;
  kerbMarketCashTk: number;
  remittanceIncentiveRateTk: number; // Includes government 2.5% incentive
  trend: "up" | "down" | "stable";
  popularCountry: boolean;
}

export const BANGLADESH_FOREX_RATES: CurrencyRate[] = [
  {
    code: "USD",
    nameBn: "মার্কিন ডলার",
    countryBn: "যুক্তরাষ্ট্র",
    flagEmoji: "🇺🇸",
    bankBuyingTk: 120.5,
    bankSellingTk: 122.0,
    kerbMarketCashTk: 124.5,
    remittanceIncentiveRateTk: 123.51,
    trend: "up",
    popularCountry: true,
  },
  {
    code: "SAR",
    nameBn: "সৌদি রিয়াল",
    countryBn: "সৌদি আরব",
    flagEmoji: "🇸🇦",
    bankBuyingTk: 32.12,
    bankSellingTk: 32.55,
    kerbMarketCashTk: 33.2,
    remittanceIncentiveRateTk: 32.92,
    trend: "stable",
    popularCountry: true,
  },
  {
    code: "AED",
    nameBn: "ইউএই দিরহাম",
    countryBn: "সংযুক্ত আরব আমিরাত (দুবাই)",
    flagEmoji: "🇦🇪",
    bankBuyingTk: 32.8,
    bankSellingTk: 33.25,
    kerbMarketCashTk: 33.9,
    remittanceIncentiveRateTk: 33.62,
    trend: "stable",
    popularCountry: true,
  },
  {
    code: "MYR",
    nameBn: "মালয়েশিয়ান রিঙ্গিত",
    countryBn: "মালয়েশিয়া",
    flagEmoji: "🇲🇾",
    bankBuyingTk: 28.15,
    bankSellingTk: 28.65,
    kerbMarketCashTk: 29.2,
    remittanceIncentiveRateTk: 28.85,
    trend: "up",
    popularCountry: true,
  },
  {
    code: "EUR",
    nameBn: "ইউরো",
    countryBn: "ইউরোপীয় ইউনিয়ন",
    flagEmoji: "🇪🇺",
    bankBuyingTk: 131.2,
    bankSellingTk: 133.5,
    kerbMarketCashTk: 135.8,
    remittanceIncentiveRateTk: 134.48,
    trend: "up",
    popularCountry: true,
  },
  {
    code: "GBP",
    nameBn: "ব্রিটিশ পাউন্ড",
    countryBn: "যুক্তরাজ্য (লন্ডন)",
    flagEmoji: "🇬🇧",
    bankBuyingTk: 156.4,
    bankSellingTk: 159.2,
    kerbMarketCashTk: 162.0,
    remittanceIncentiveRateTk: 160.31,
    trend: "up",
    popularCountry: true,
  },
  {
    code: "KWD",
    nameBn: "কুয়েতি দিনার",
    countryBn: "কুয়েত",
    flagEmoji: "🇰🇼",
    bankBuyingTk: 393.2,
    bankSellingTk: 398.5,
    kerbMarketCashTk: 405.0,
    remittanceIncentiveRateTk: 403.03,
    trend: "stable",
    popularCountry: true,
  },
  {
    code: "QAR",
    nameBn: "কাতারি রিয়াল",
    countryBn: "কাতার",
    flagEmoji: "🇶🇦",
    bankBuyingTk: 33.05,
    bankSellingTk: 33.5,
    kerbMarketCashTk: 34.2,
    remittanceIncentiveRateTk: 33.87,
    trend: "stable",
    popularCountry: true,
  },
  {
    code: "OMR",
    nameBn: "ওমানি রিয়াল",
    countryBn: "ওমান",
    flagEmoji: "🇴🇲",
    bankBuyingTk: 313.1,
    bankSellingTk: 317.0,
    kerbMarketCashTk: 322.0,
    remittanceIncentiveRateTk: 320.92,
    trend: "stable",
    popularCountry: true,
  },
  {
    code: "SGD",
    nameBn: "সিঙ্গাপুর ডলার",
    countryBn: "সিঙ্গাপুর",
    flagEmoji: "🇸🇬",
    bankBuyingTk: 92.4,
    bankSellingTk: 94.1,
    kerbMarketCashTk: 96.0,
    remittanceIncentiveRateTk: 94.71,
    trend: "stable",
    popularCountry: true,
  },
  {
    code: "INR",
    nameBn: "ভারতীয় রুপি",
    countryBn: "ভারত",
    flagEmoji: "🇮🇳",
    bankBuyingTk: 1.43,
    bankSellingTk: 1.46,
    kerbMarketCashTk: 1.49,
    remittanceIncentiveRateTk: 1.46,
    trend: "stable",
    popularCountry: false,
  },
];

export interface BajusMetalRate {
  id: string;
  metalType: "gold" | "silver";
  caratBn: string;
  caratEn: string;
  purityBadgeBn: string;
  pricePerGramTk: number;
  pricePerBhoriTk: number; // 1 Bhori = 11.664 Grams
  changeTkPerBhori: number;
  trend: "up" | "down" | "stable";
  descriptionBn: string;
}

export const BHORI_IN_GRAMS = 11.664;

export const BAJUS_GOLD_SILVER_RATES: BajusMetalRate[] = [
  {
    id: "gold-22k",
    metalType: "gold",
    caratBn: "২২ ক্যারেট হলমার্ক স্বর্ণ",
    caratEn: "22 Karat Gold (91.6% Pure)",
    purityBadgeBn: "৯১.৬% বিশুদ্ধ (সবচেয়ে জনপ্রিয় অলংকার)",
    pricePerGramTk: 11985,
    pricePerBhoriTk: Math.round(11985 * BHORI_IN_GRAMS), // 1,39,793 Tk
    changeTkPerBhori: 1750,
    trend: "up",
    descriptionBn: "বাজুস নির্ধারিত সবচেয়ে সেরা মানের হলমার্ককৃত ২২ ক্যারেট স্বর্ণের গহনার বাজারদর।",
  },
  {
    id: "gold-21k",
    metalType: "gold",
    caratBn: "২১ ক্যারেট হলমার্ক স্বর্ণ",
    caratEn: "21 Karat Gold (87.5% Pure)",
    purityBadgeBn: "৮৭.৫% বিশুদ্ধ অলংকার",
    pricePerGramTk: 11440,
    pricePerBhoriTk: Math.round(11440 * BHORI_IN_GRAMS), // 1,33,436 Tk
    changeTkPerBhori: 1630,
    trend: "up",
    descriptionBn: "পাথর ও ডায়মন্ড সেটিং বা মজবুত গহনা তৈরিতে ব্যবহৃত ২১ ক্যারেট স্বর্ণ।",
  },
  {
    id: "gold-18k",
    metalType: "gold",
    caratBn: "১৮ ক্যারেট হলমার্ক স্বর্ণ",
    caratEn: "18 Karat Gold (75.0% Pure)",
    purityBadgeBn: "৭৫.০% বিশুদ্ধ হালকা গহনা",
    pricePerGramTk: 9805,
    pricePerBhoriTk: Math.round(9805 * BHORI_IN_GRAMS), // 1,14,366 Tk
    changeTkPerBhori: 1400,
    trend: "up",
    descriptionBn: "আধুনিক ফ্যাশন জুয়েলারি ও ডায়মন্ড রিং তৈরিতে ব্যবহৃত ১৮ ক্যারেট স্বর্ণ।",
  },
  {
    id: "gold-traditional",
    metalType: "gold",
    caratBn: "সনাতন পদ্ধতির স্বর্ণ",
    caratEn: "Traditional Gold",
    purityBadgeBn: "পুরাতন গহনা ও সনাতন মান",
    pricePerGramTk: 8060,
    pricePerBhoriTk: Math.round(8060 * BHORI_IN_GRAMS), // 94,012 Tk
    changeTkPerBhori: 1160,
    trend: "stable",
    descriptionBn: "হলমার্কবিহীন পুরাতন গহনা গলিয়ে তৈরি সনাতন পদ্ধতির স্বর্ণের বাজারদর।",
  },
  {
    id: "silver-22k",
    metalType: "silver",
    caratBn: "২২ ক্যারেট হলমার্ক রুপা",
    caratEn: "22 Karat Silver",
    purityBadgeBn: "৯১.৬% বিশুদ্ধ রৌপ্য",
    pricePerGramTk: 180,
    pricePerBhoriTk: Math.round(180 * BHORI_IN_GRAMS), // 2,100 Tk
    changeTkPerBhori: 0,
    trend: "stable",
    descriptionBn: "বাজুস নির্ধারিত ২২ ক্যারেট খাঁটি রুপার অলংকার ও যাকাত নিসাবের ভিত্তি দর।",
  },
  {
    id: "silver-21k",
    metalType: "silver",
    caratBn: "২১ ক্যারেট হলমার্ক রুপা",
    caratEn: "21 Karat Silver",
    purityBadgeBn: "৮৭.৫% বিশুদ্ধ রৌপ্য",
    pricePerGramTk: 172,
    pricePerBhoriTk: Math.round(172 * BHORI_IN_GRAMS), // 2,006 Tk
    changeTkPerBhori: 0,
    trend: "stable",
    descriptionBn: "বাজুস নির্ধারিত ২১ ক্যারেট রুপার প্রতি ভরি ও প্রতি গ্রামের অফিশিয়াল দর।",
  },
];

