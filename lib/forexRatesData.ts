// lib/forexRatesData.ts - Bangladesh Bank, Open Market Foreign Currency / Remittance & BAJUS Live Gold/Silver Rates

export interface CurrencyRate {
  code: string;
  nameBn: string;
  countryBn: string;
  flagEmoji: string;
  bankBuyingTk: number;
  bankSellingTk: number;
  kerbMarketCashTk: number;
  remittanceIncentiveRateTk: number; // Includes government 2.5% incentive
  previousRemittanceRateTk: number;
  changeTk: number; // Absolute change in BDT
  changePercent?: string;
  changeLabelBn?: string;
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
    previousRemittanceRateTk: 123.06,
    changeTk: 0.45,
    changePercent: "+0.37%",
    changeLabelBn: "+৳০.৪৫ বাড়লো",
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
    previousRemittanceRateTk: 32.78,
    changeTk: 0.14,
    changePercent: "+0.43%",
    changeLabelBn: "+৳০.১৪ বাড়লো",
    trend: "up",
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
    previousRemittanceRateTk: 33.49,
    changeTk: 0.13,
    changePercent: "+0.39%",
    changeLabelBn: "+৳০.১৩ বাড়লো",
    trend: "up",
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
    previousRemittanceRateTk: 28.63,
    changeTk: 0.22,
    changePercent: "+0.77%",
    changeLabelBn: "+৳০.২২ বাড়লো",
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
    previousRemittanceRateTk: 135.12,
    changeTk: 0.64,
    changePercent: "-0.47%",
    changeLabelBn: "-৳০.৬৪ কমলো",
    trend: "down",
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
    previousRemittanceRateTk: 159.46,
    changeTk: 0.85,
    changePercent: "+0.53%",
    changeLabelBn: "+৳০.৮৫ বাড়লো",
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
    previousRemittanceRateTk: 401.85,
    changeTk: 1.18,
    changePercent: "+0.29%",
    changeLabelBn: "+৳১.১৮ বাড়লো",
    trend: "up",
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
    previousRemittanceRateTk: 33.75,
    changeTk: 0.12,
    changePercent: "+0.36%",
    changeLabelBn: "+৳০.১২ বাড়লো",
    trend: "up",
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
    previousRemittanceRateTk: 321.45,
    changeTk: 0.53,
    changePercent: "-0.16%",
    changeLabelBn: "-৳০.৫৩ কমলো",
    trend: "down",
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
    previousRemittanceRateTk: 94.36,
    changeTk: 0.35,
    changePercent: "+0.37%",
    changeLabelBn: "+৳০.৩৫ বাড়লো",
    trend: "up",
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
    previousRemittanceRateTk: 1.45,
    changeTk: 0.01,
    changePercent: "+0.69%",
    changeLabelBn: "+৳০.০১ বাড়লো",
    trend: "up",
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
  previousPricePerGramTk: number;
  pricePerBhoriTk: number; // 1 Bhori = 11.664 Grams
  previousPricePerBhoriTk: number;
  changeTkPerBhori: number;
  changeTkPerGram: number;
  trend: "up" | "down" | "stable";
  descriptionBn: string;
  lastUpdatedSessionBn?: string;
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
    previousPricePerGramTk: 11835,
    pricePerBhoriTk: Math.round(11985 * BHORI_IN_GRAMS), // 1,39,793 Tk
    previousPricePerBhoriTk: Math.round(11835 * BHORI_IN_GRAMS), // 1,38,043 Tk
    changeTkPerBhori: 1750,
    changeTkPerGram: 150,
    trend: "up",
    descriptionBn: "বাজুস ও আন্তর্জাতিক স্পট গোল্ড অনুযায়ী ঘণ্টাভিত্তিক হালনাগাদ ২২ ক্যারেট হলমার্ককৃত স্বর্ণের বাজারদর।",
  },
  {
    id: "gold-21k",
    metalType: "gold",
    caratBn: "২১ ক্যারেট হলমার্ক স্বর্ণ",
    caratEn: "21 Karat Gold (87.5% Pure)",
    purityBadgeBn: "৮৭.৫% বিশুদ্ধ অলংকার",
    pricePerGramTk: 11440,
    previousPricePerGramTk: 11300,
    pricePerBhoriTk: Math.round(11440 * BHORI_IN_GRAMS), // 1,33,436 Tk
    previousPricePerBhoriTk: Math.round(11300 * BHORI_IN_GRAMS), // 1,31,803 Tk
    changeTkPerBhori: 1633,
    changeTkPerGram: 140,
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
    previousPricePerGramTk: 9685,
    pricePerBhoriTk: Math.round(9805 * BHORI_IN_GRAMS), // 1,14,366 Tk
    previousPricePerBhoriTk: Math.round(9685 * BHORI_IN_GRAMS), // 1,12,966 Tk
    changeTkPerBhori: 1400,
    changeTkPerGram: 120,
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
    previousPricePerGramTk: 7960,
    pricePerBhoriTk: Math.round(8060 * BHORI_IN_GRAMS), // 94,012 Tk
    previousPricePerBhoriTk: Math.round(7960 * BHORI_IN_GRAMS), // 92,845 Tk
    changeTkPerBhori: 1167,
    changeTkPerGram: 100,
    trend: "up",
    descriptionBn: "হলমার্কবিহীন পুরাতন গহনা গলিয়ে তৈরি সনাতন পদ্ধতির স্বর্ণের বাজারদর।",
  },
  {
    id: "silver-22k",
    metalType: "silver",
    caratBn: "২২ ক্যারেট হলমার্ক রুপা",
    caratEn: "22 Karat Silver",
    purityBadgeBn: "৯১.৬% বিশুদ্ধ রৌপ্য",
    pricePerGramTk: 185,
    previousPricePerGramTk: 180,
    pricePerBhoriTk: Math.round(185 * BHORI_IN_GRAMS), // 2,158 Tk
    previousPricePerBhoriTk: Math.round(180 * BHORI_IN_GRAMS), // 2,100 Tk
    changeTkPerBhori: 58,
    changeTkPerGram: 5,
    trend: "up",
    descriptionBn: "বাজুস নির্ধারিত ২২ ক্যারেট খাঁটি রুপার অলংকার ও যাকাত নিসাবের ভিত্তি দর।",
  },
  {
    id: "silver-21k",
    metalType: "silver",
    caratBn: "২১ ক্যারেট হলমার্ক রুপা",
    caratEn: "21 Karat Silver",
    purityBadgeBn: "৮৭.৫% বিশুদ্ধ রৌপ্য",
    pricePerGramTk: 176,
    previousPricePerGramTk: 172,
    pricePerBhoriTk: Math.round(176 * BHORI_IN_GRAMS), // 2,053 Tk
    previousPricePerBhoriTk: Math.round(172 * BHORI_IN_GRAMS), // 2,006 Tk
    changeTkPerBhori: 47,
    changeTkPerGram: 4,
    trend: "up",
    descriptionBn: "বাজুস নির্ধারিত ২১ ক্যারেট রুপার প্রতি ভরি ও প্রতি গ্রামের অফিশিয়াল দর।",
  },
];
