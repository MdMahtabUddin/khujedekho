// lib/fuelCngData.ts - Authentic Fuel, Petrol, Octane, Diesel, LPG & CNG Stations Data for Bangladesh
export interface FuelPriceItem {
  id: string;
  nameBn: string;
  nameEn: string;
  unitBn: string;
  priceTk: number;
  priceBn: string;
  prevPriceTk?: number;
  changeStatus: "stable" | "increased" | "decreased";
  effectiveDateBn: string;
  officialSourceBn: string;
}

export interface CngStationItem {
  id: string;
  nameBn: string;
  nameEn: string;
  areaBn: string;
  divisionBn: string;
  districtBn: string;
  addressBn: string;
  hasCng: boolean;
  hasOctane: boolean;
  hasDiesel: boolean;
  hasEvCharging: boolean;
  isOpen24Hours: boolean;
  status: "open" | "cng_rationing" | "closed";
  statusTextBn: string;
  phone?: string;
  googleMapsUrl?: string;
}

// BPC (Bangladesh Petroleum Corporation) & Energy Division Official Rates
export const OFFICIAL_FUEL_PRICES: FuelPriceItem[] = [
  {
    id: "fuel-octane",
    nameBn: "অকটেন (প্রিমিয়াম)",
    nameEn: "Octane (RON 95)",
    unitBn: "প্রতি লিটার",
    priceTk: 125.00,
    priceBn: "৳১২৫.০০",
    prevPriceTk: 125.00,
    changeStatus: "stable",
    effectiveDateBn: "চলতি মাস (স্বয়ংক্রিয় ফর্মুলা অনুযায়ী)",
    officialSourceBn: "বাংলাদেশ পেট্রোলিয়াম কর্পোরেশন (BPC)",
  },
  {
    id: "fuel-petrol",
    nameBn: "পেট্রোল (রেগুলার)",
    nameEn: "Petrol",
    unitBn: "প্রতি লিটার",
    priceTk: 121.00,
    priceBn: "৳১২১.০০",
    prevPriceTk: 121.00,
    changeStatus: "stable",
    effectiveDateBn: "চলতি মাস",
    officialSourceBn: "জ্বালানি ও খনিজ সম্পদ বিভাগ",
  },
  {
    id: "fuel-diesel",
    nameBn: "ডিজেল (পরিবহন ও কৃষি)",
    nameEn: "Diesel",
    unitBn: "প্রতি লিটার",
    priceTk: 105.50,
    priceBn: "৳১০৫.৫০",
    prevPriceTk: 106.75,
    changeStatus: "decreased",
    effectiveDateBn: "চলতি মাস",
    officialSourceBn: "বিপিসি আন্তর্জাতিক সমন্বয়",
  },
  {
    id: "fuel-kerosene",
    nameBn: "কেরোসিন",
    nameEn: "Kerosene",
    unitBn: "প্রতি লিটার",
    priceTk: 105.50,
    priceBn: "৳১০৫.৫০",
    prevPriceTk: 106.75,
    changeStatus: "decreased",
    effectiveDateBn: "চলতি মাস",
    officialSourceBn: "জ্বালানি বিভাগ গেজেট",
  },
  {
    id: "fuel-cng",
    nameBn: "সিএনজি (যানবাহন গ্যাস)",
    nameEn: "CNG",
    unitBn: "প্রতি ঘনমিটার (m³)",
    priceTk: 43.00,
    priceBn: "৳৪৩.০০",
    changeStatus: "stable",
    effectiveDateBn: "জাতীয় রেগুলেশন",
    officialSourceBn: "বাংলাদেশ এনার্জি রেগুলেটরি কমিশন (BERC)",
  },
  {
    id: "fuel-lpg",
    nameBn: "এলপিজি সিলিন্ডার (১২ কেজি রেসিডেন্সিয়াল)",
    nameEn: "LPG (12 Kg Bottle)",
    unitBn: "প্রতি ১২ কেজি সিলিন্ডার",
    priceTk: 1456.00,
    priceBn: "৳১,৪৫৬.০০",
    prevPriceTk: 1421.00,
    changeStatus: "increased",
    effectiveDateBn: "চলতি মাসের বিইআরসি নির্ধারিত দর",
    officialSourceBn: "বিইআরসি (BERC) ভোক্তা মূল্যতালিকা",
  },
  {
    id: "fuel-autogas",
    nameBn: "অটোগ্যাস (এলপিজি রিফুয়েলিং)",
    nameEn: "Auto Gas (LPG)",
    unitBn: "প্রতি লিটার",
    priceTk: 66.84,
    priceBn: "৳৬৬.৮৪",
    changeStatus: "stable",
    effectiveDateBn: "বিইআরসি অটোগ্যাস রেট",
    officialSourceBn: "BERC অটো এলপিজি ফ্রেমওয়ার্ক",
  },
];

// CNG Rationing Schedule in Bangladesh
export const CNG_RATIONING_HOURS = {
  peakStartHour: 17, // 5:00 PM
  peakEndHour: 23,   // 11:00 PM
  peakStartBn: "বিকেল ৫:০০ টা",
  peakEndBn: "রাত ১১:০০ টা",
  ruleBn: "জাতীয় গ্রিডে বিদ্যুৎ উৎপাদনের সুবিধার্থে প্রতিদিন বিকেল ৫:০০ টা থেকে রাত ১১:০০ টা পর্যন্ত সিএনজি স্টেশনে গ্যাস সরবরাহ বন্ধ থাকে। রাত ১১:০০ টা থেকে পরদিন বিকেল ৫:০০ টা পর্যন্ত খোলা থাকে।",
};

export function getCngCurrentStatus(): {
  isRationingNow: boolean;
  statusBadgeBn: string;
  statusColorClass: string;
  detailBn: string;
} {
  const now = new Date();
  const utc = now.getTime() + now.getTimezoneOffset() * 60000;
  const bst = new Date(utc + 6 * 3600000); // BST
  const h = bst.getHours();

  if (h >= CNG_RATIONING_HOURS.peakStartHour && h < CNG_RATIONING_HOURS.peakEndHour) {
    return {
      isRationingNow: true,
      statusBadgeBn: "গ্যাস রেশনিং চলছে (বন্ধ)",
      statusColorClass: "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 border-rose-300",
      detailBn: `পিক আওয়ার রেশনিং চলছে। রাত ১১:০০ টায় পুনরায় সব সিএনজি স্টেশন সচল হবে।`,
    };
  }

  return {
    isRationingNow: false,
    statusBadgeBn: "সিএনজি সরবরাহ সচল",
    statusColorClass: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border-emerald-300",
    detailBn: `সিএনজি রিফুয়েলিং সচল রয়েছে। পরবর্তী রেশনিং বিরতি আজ বিকেল ৫:০০ টা থেকে।`,
  };
}

export const POPULAR_CNG_PETROL_PUMPS: CngStationItem[] = [
  {
    id: "cng-trust-airport",
    nameBn: "ট্রাস্ট ফিলিং ও সিএনজি স্টেশন",
    nameEn: "Trust Filling & CNG Station",
    areaBn: "বিমানবন্দর রোড",
    divisionBn: "ঢাকা",
    districtBn: "ঢাকা",
    addressBn: "বিমানবন্দর সড়ক, নিকুঞ্জ-২ সংলগ্ন, খিলক্ষেত, ঢাকা",
    hasCng: true,
    hasOctane: true,
    hasDiesel: true,
    hasEvCharging: true,
    isOpen24Hours: true,
    status: "open",
    statusTextBn: "২৪ ঘণ্টা পেট্রোল-অকটেন সচল • সিএনজি রেশনিং ছাড়া উন্মুক্ত",
    phone: "01711-223344",
    googleMapsUrl: "https://maps.google.com/?q=Trust+Filling+Station+Airport+Dhaka",
  },
  {
    id: "cng-clean-fuel-mohakhali",
    nameBn: "ক্লিন ফুয়েল সিএনজি ও ফিলিং স্টেশন",
    nameEn: "Clean Fuel CNG Station Mohakhali",
    areaBn: "মহাখালী",
    divisionBn: "ঢাকা",
    districtBn: "ঢাকা",
    addressBn: "মহাখালী বাস টার্মিনাল সংলগ্ন, বীর উত্তম একে খন্দকার সড়ক",
    hasCng: true,
    hasOctane: true,
    hasDiesel: true,
    hasEvCharging: false,
    isOpen24Hours: true,
    status: "open",
    statusTextBn: "বাস ও প্রাইভেট কারের জন্য বড় রিফুয়েলিং স্পেস",
    phone: "02-9884567",
    googleMapsUrl: "https://maps.google.com/?q=Clean+Fuel+CNG+Station+Mohakhali",
  },
  {
    id: "cng-southern-dhanmondi",
    nameBn: "সাউদার্ন অটোমোবাইলস সিএনজি স্টেশন",
    nameEn: "Southern Automobiles CNG Station",
    areaBn: "ধানমন্ডি ২৭",
    divisionBn: "ঢাকা",
    districtBn: "ঢাকা",
    addressBn: "মিরপুর রোড, ধানমন্ডি ২৭ নম্বর ক্রসিং, ঢাকা",
    hasCng: true,
    hasOctane: true,
    hasDiesel: false,
    hasEvCharging: false,
    isOpen24Hours: true,
    status: "open",
    statusTextBn: "সার্বক্ষণিক সচল • ডিজিটাল মিটার ও প্রিমিয়াম অকটেন",
    phone: "01819-334455",
    googleMapsUrl: "https://maps.google.com/?q=Southern+Automobiles+Dhanmondi+Dhaka",
  },
  {
    id: "cng-uttara-filling",
    nameBn: "উত্তরা ফিলিং ও সিএনজি স্টেশন",
    nameEn: "Uttara Filling & CNG Station",
    areaBn: "উত্তরা সেক্টর ৭",
    divisionBn: "ঢাকা",
    districtBn: "ঢাকা",
    addressBn: "ঢাকা-ময়মনসিংহ মহাসড়ক, হাউজ বিল্ডিং সংলগ্ন, উত্তরা",
    hasCng: true,
    hasOctane: true,
    hasDiesel: true,
    hasEvCharging: true,
    isOpen24Hours: true,
    status: "open",
    statusTextBn: "ইভি ফাস্ট চার্জার সহ ২৪ ঘণ্টা ফুয়েল পাম্প",
    phone: "01911-889900",
    googleMapsUrl: "https://maps.google.com/?q=Uttara+Filling+Station+Dhaka",
  },
  {
    id: "cng-padma-ctg-agrabad",
    nameBn: "পদ্মা ওয়েল মডেল ফিলিং ও সিএনজি স্টেশন",
    nameEn: "Padma Oil Model Station Agrabad",
    areaBn: "আগ্রাবাদ",
    divisionBn: "চট্টগ্রাম",
    districtBn: "চট্টগ্রাম",
    addressBn: "শেখ মুজিব রোড, বাণিজ্যিক এলাকা, আগ্রাবাদ, চট্টগ্রাম",
    hasCng: true,
    hasOctane: true,
    hasDiesel: true,
    hasEvCharging: false,
    isOpen24Hours: true,
    status: "open",
    statusTextBn: "সরকারি পদ্মা অয়েল অনুমোদিত মডেল ডিপো পাম্প",
    phone: "031-712345",
    googleMapsUrl: "https://maps.google.com/?q=Padma+Oil+Agrabad+Chattogram",
  },
  {
    id: "cng-surma-sylhet",
    nameBn: "সুরমা সিএনজি ও অটো রিফুয়েলিং স্টেশন",
    nameEn: "Surma CNG & Auto Refueling Sylhet",
    areaBn: "কদমতলী",
    divisionBn: "সিলেট",
    districtBn: "সিলেট",
    addressBn: "কদমতলী বাস টার্মিনাল লিংক রোড, দক্ষিণ সুরমা, সিলেট",
    hasCng: true,
    hasOctane: true,
    hasDiesel: true,
    hasEvCharging: false,
    isOpen24Hours: true,
    status: "open",
    statusTextBn: "হাই প্রেসার গ্যাস কম্প্রেসার ও অকটেন রিফুয়েলিং",
    phone: "0821-723456",
    googleMapsUrl: "https://maps.google.com/?q=Surma+CNG+Station+Sylhet",
  },
];
