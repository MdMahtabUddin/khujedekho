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
    pricePerGramTk: 18845,
    previousPricePerGramTk: 18600,
    pricePerBhoriTk: 219809, // ৳219,809 per bhori (BAJUS Official Live Rate)
    previousPricePerBhoriTk: 216950, // ৳216,950 per bhori
    changeTkPerBhori: 2859,
    changeTkPerGram: 245,
    trend: "up",
    descriptionBn: "বাংলাদেশ জুয়েলার্স অ্যাসোসিয়েশন (BAJUS) নির্ধারিত লাইভ ২২ ক্যারেট হলমার্ক স্বর্ণের দাম।",
  },
  {
    id: "gold-21k",
    metalType: "gold",
    caratBn: "২১ ক্যারেট হলমার্ক স্বর্ণ",
    caratEn: "21 Karat Gold (87.5% Pure)",
    purityBadgeBn: "৮৭.৫% বিশুদ্ধ অলংকার",
    pricePerGramTk: 17988,
    previousPricePerGramTk: 17750,
    pricePerBhoriTk: 209818, // ৳209,818 per bhori (BAJUS Official Live Rate)
    previousPricePerBhoriTk: 207035, // ৳207,035 per bhori
    changeTkPerBhori: 2783,
    changeTkPerGram: 238,
    trend: "up",
    descriptionBn: "বাংলাদেশ জুয়েলার্স অ্যাসোসিয়েশন (BAJUS) নির্ধারিত লাইভ ২১ ক্যারেট হলমার্ক স্বর্ণের দাম।",
  },
  {
    id: "gold-18k",
    metalType: "gold",
    caratBn: "১৮ ক্যারেট হলমার্ক স্বর্ণ",
    caratEn: "18 Karat Gold (75.0% Pure)",
    purityBadgeBn: "৭৫.০% বিশুদ্ধ হালকা গহনা",
    pricePerGramTk: 15418,
    previousPricePerGramTk: 15215,
    pricePerBhoriTk: 179844, // ৳179,844 per bhori (BAJUS Official Live Rate)
    previousPricePerBhoriTk: 177467, // ৳177,467 per bhori
    changeTkPerBhori: 2377,
    changeTkPerGram: 203,
    trend: "up",
    descriptionBn: "বাংলাদেশ জুয়েলার্স অ্যাসোসিয়েশন (BAJUS) নির্ধারিত লাইভ ১৮ ক্যারেট হলমার্ক স্বর্ণের দাম।",
  },
  {
    id: "gold-traditional",
    metalType: "gold",
    caratBn: "সনাতন পদ্ধতির স্বর্ণ",
    caratEn: "Traditional Gold",
    purityBadgeBn: "পুরাতন গহনা ও সনাতন মান",
    pricePerGramTk: 12849,
    previousPricePerGramTk: 12680,
    pricePerBhoriTk: 149870, // ৳149,870 per bhori (BAJUS Official Live Rate)
    previousPricePerBhoriTk: 147899, // ৳147,899 per bhori
    changeTkPerBhori: 1971,
    changeTkPerGram: 169,
    trend: "up",
    descriptionBn: "বাংলাদেশ জুয়েলার্স অ্যাসোসিয়েশন (BAJUS) নির্ধারিত সনাতন পদ্ধতির স্বর্ণের অফিসিয়াল বাজারদর।",
  },
  {
    id: "silver-22k",
    metalType: "silver",
    caratBn: "২২ ক্যারেট হলমার্ক রূপা",
    caratEn: "22 Karat Silver",
    purityBadgeBn: "৯১.৬% বিশুদ্ধ রৌপ্য",
    pricePerGramTk: 300,
    previousPricePerGramTk: 295,
    pricePerBhoriTk: 3500, // ৳3,500 per bhori (BAJUS Official Live Rate)
    previousPricePerBhoriTk: 3441,
    changeTkPerBhori: 59,
    changeTkPerGram: 5,
    trend: "up",
    descriptionBn: "বাজুস নির্ধারিত ২২ ক্যারেট খাঁটি রূপার অলংকার ও অনুমোদিত সর্বশেষ দাম।",
  },
  {
    id: "silver-21k",
    metalType: "silver",
    caratBn: "২১ ক্যারেট হলমার্ক রূপা",
    caratEn: "21 Karat Silver",
    purityBadgeBn: "৮৭.৫% বিশুদ্ধ রৌপ্য",
    pricePerGramTk: 286,
    previousPricePerGramTk: 282,
    pricePerBhoriTk: 3340, // ৳3,340 per bhori
    previousPricePerBhoriTk: 3290,
    changeTkPerBhori: 50,
    changeTkPerGram: 4,
    trend: "up",
    descriptionBn: "বাজুস নির্ধারিত ২১ ক্যারেট হলমার্ক রূপার অনুমোদিত বাজারদর।",
  },
  {
    id: "silver-18k",
    metalType: "silver",
    caratBn: "১৮ ক্যারেট হলমার্ক রূপা",
    caratEn: "18 Karat Silver",
    purityBadgeBn: "৭৫.০% বিশুদ্ধ রৌপ্য",
    pricePerGramTk: 245,
    previousPricePerGramTk: 241,
    pricePerBhoriTk: 2860, // ৳2,860 per bhori
    previousPricePerBhoriTk: 2815,
    changeTkPerBhori: 45,
    changeTkPerGram: 4,
    trend: "up",
    descriptionBn: "বাজুস নির্ধারিত ১৮ ক্যারেট হলমার্ক রূপার অনুমোদিত বাজারদর।",
  },
  {
    id: "silver-traditional",
    metalType: "silver",
    caratBn: "সনাতন পদ্ধতির রূপা",
    caratEn: "Traditional Silver",
    purityBadgeBn: "পুরাতন রূপা ও সনাতন মান",
    pricePerGramTk: 165,
    previousPricePerGramTk: 165,
    pricePerBhoriTk: 1925, // ৳1,925 per bhori
    previousPricePerBhoriTk: 1925,
    changeTkPerBhori: 0,
    changeTkPerGram: 0,
    trend: "stable",
    descriptionBn: "বাজুস নির্ধারিত সনাতন পদ্ধতির রূপার প্রতি ভরি ও প্রতি গ্রামের অফিশিয়াল দর।",
  },
];
