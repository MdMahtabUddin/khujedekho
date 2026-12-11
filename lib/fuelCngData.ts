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

// Single source of truth for government-set fuel/LPG prices.
// Verified 2026-12-11: EMRD notification 30 Nov 2026 (effective 1 Dec 2026) for
// octane/petrol/diesel/kerosene; BERC LPG price from 3 Dec 2026 (12kg 2135,
// autogas 95.41/litre); CNG 43/m3 unchanged. Other files must import these
// values (or mirror them with the same dated label) - do not hardcode copies.
export const FUEL_PRICE_LABEL_BN = "সরকার নির্ধারিত দর (ডিসেম্বর ২০২৬)";
export const FUEL_PRICE_SOURCE_BN = "ডিসেম্বর ২০২৬ (EMRD/BERC নির্ধারিত)";

export const OFFICIAL_FUEL_PRICES: FuelPriceItem[] = [
  { id: "fuel-octane", nameBn: "অকটেন (প্রিমিয়াম)", nameEn: "Octane (RON 95)", unitBn: "প্রতি লিটার", priceTk: 165.00, priceBn: "৳১৬৫.০০", changeStatus: "stable", effectiveDateBn: FUEL_PRICE_LABEL_BN, officialSourceBn: "জ্বালানি ও খনিজ সম্পদ বিভাগ (EMRD), ১ ডিসেম্বর ২০২৬ থেকে কার্যকর" },
  { id: "fuel-petrol", nameBn: "পেট্রোল (রেগুলার)", nameEn: "Petrol", unitBn: "প্রতি লিটার", priceTk: 160.00, priceBn: "৳১৬০.০০", changeStatus: "stable", effectiveDateBn: FUEL_PRICE_LABEL_BN, officialSourceBn: "জ্বালানি ও খনিজ সম্পদ বিভাগ (EMRD), ১ ডিসেম্বর ২০২৬ থেকে কার্যকর" },
  { id: "fuel-diesel", nameBn: "ডিজেল (পরিবহন ও কৃষি)", nameEn: "Diesel", unitBn: "প্রতি লিটার", priceTk: 135.00, priceBn: "৳১৩৫.০০", changeStatus: "stable", effectiveDateBn: FUEL_PRICE_LABEL_BN, officialSourceBn: "জ্বালানি ও খনিজ সম্পদ বিভাগ (EMRD), ১ ডিসেম্বর ২০২৬ থেকে কার্যকর" },
  { id: "fuel-kerosene", nameBn: "কেরোসিন", nameEn: "Kerosene", unitBn: "প্রতি লিটার", priceTk: 155.00, priceBn: "৳১৫৫.০০", changeStatus: "stable", effectiveDateBn: FUEL_PRICE_LABEL_BN, officialSourceBn: "জ্বালানি ও খনিজ সম্পদ বিভাগ (EMRD), ১ ডিসেম্বর ২০২৬ থেকে কার্যকর" },
  { id: "fuel-cng", nameBn: "সিএনজি (যানবাহন গ্যাস)", nameEn: "CNG", unitBn: "প্রতি ঘনমিটার (m³)", priceTk: 43.00, priceBn: "৳৪৩.০০", changeStatus: "stable", effectiveDateBn: FUEL_PRICE_LABEL_BN, officialSourceBn: "বাংলাদেশ এনার্জি রেগুলেটরি কমিশন (BERC)" },
  { id: "fuel-lpg", nameBn: "এলপিজি সিলিন্ডার (১২ কেজি রেসিডেন্সিয়াল)", nameEn: "LPG (12 Kg Bottle)", unitBn: "প্রতি ১২ কেজি সিলিন্ডার", priceTk: 2135.00, priceBn: "৳২,১৩৫.০০", changeStatus: "stable", effectiveDateBn: FUEL_PRICE_LABEL_BN, officialSourceBn: "বিইআরসি (BERC), ৩ ডিসেম্বর ২০২৬ থেকে কার্যকর" },
  { id: "fuel-autogas", nameBn: "অটোগ্যাস (এলপিজি রিফুয়েলিং)", nameEn: "Auto Gas (LPG)", unitBn: "প্রতি লিটার", priceTk: 95.41, priceBn: "৳৯৫.৪১", changeStatus: "stable", effectiveDateBn: FUEL_PRICE_LABEL_BN, officialSourceBn: "বিইআরসি (BERC), ৩ ডিসেম্বর ২০২৬ থেকে কার্যকর" },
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
    phone: "",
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
    phone: "",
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
    phone: "",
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
    phone: "",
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
    phone: "",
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
    phone: "",
    googleMapsUrl: "https://maps.google.com/?q=Surma+CNG+Station+Sylhet",
  },
];
