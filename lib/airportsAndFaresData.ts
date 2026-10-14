// lib/airportsAndFaresData.ts - Comprehensive Bangladesh Airports & Airline Ticket Prices
// Covers:
// 1. All 14 Airports in Bangladesh (International, Domestic & Special)
// 2. Domestic & International Airlines operating in Bangladesh
// 3. Airline-by-Airline Flight Ticket Price Matrix (Promo, Regular, Business)
// 4. Baggage Allowances & Direct Booking Links

export interface AirportDetail {
  id: string;
  nameBn: string;
  nameEn: string;
  iata: string;
  icao: string;
  type: "international" | "domestic" | "stolport_special";
  typeBn: string;
  divisionBn: string;
  cityBn: string;
  addressBn: string;
  lat: number;
  lng: number;
  runwayLength: string;
  terminalsCount: string;
  operatingAirlinesBn: string[];
  helpline: string;
  facilitiesBn: string[];
  transitToCityBn: {
    distanceFromCityCenter: string;
    taxiCngFare: string;
    busTransit: string;
  };
  highlightBn: string;
  status: "ACTIVE" | "UPGRADING" | "INACTIVE";
}

export interface AirlineDetail {
  id: string;
  nameBn: string;
  nameEn: string;
  code: string;
  logoEmoji: string;
  hotline: string;
  website: string;
  cabinBaggage: string;
  checkInBaggage: string;
  taglineBn: string;
}

export interface AirlineFareOption {
  airlineId: string;
  airlineNameBn: string;
  code: string;
  promoFare: number; // in BDT
  regularFare: number; // in BDT
  businessFare?: number; // in BDT
  baggageAllowanceBn: string;
  frequencyBn: string; // e.g. "প্রতিদিন ৪টি ফ্লাইট"
  bookingUrl: string;
}

export interface FlightRouteFare {
  id: string;
  fromCode: string;
  fromCityBn: string;
  fromAirportBn: string;
  toCode: string;
  toCityBn: string;
  toAirportBn: string;
  flightDuration: string; // e.g. "৫৫ মিনিট"
  category: "domestic" | "international";
  isTopRoute: boolean;
  airlines: AirlineFareOption[];
}

// 1. ALL AIRPORTS IN BANGLADESH
export const BANGLADESH_AIRPORTS: AirportDetail[] = [
  // INTERNATIONAL
  {
    id: "apt-dac",
    nameBn: "হযরত শাহজালাল আন্তর্জাতিক বিমানবন্দর",
    nameEn: "Hazrat Shahjalal International Airport",
    iata: "DAC",
    icao: "VGHS",
    type: "international",
    typeBn: "প্রধান আন্তর্জাতিক বিমানবন্দর",
    divisionBn: "ঢাকা",
    cityBn: "ঢাকা",
    addressBn: "কুর্মিটোলা, বিমানবন্দর গোলচত্বর, ঢাকা-১২২৯",
    lat: 23.8433,
    lng: 90.4031,
    runwayLength: "৩,২০০ মিটার (১০,৫০০ ফুট)",
    terminalsCount: "৩টি (টার্মিনাল ১, টার্মিনাল ২ এবং নতুন মেগা টার্মিনাল ৩)",
    operatingAirlinesBn: [
      "বিমান বাংলাদেশ", "ইউএস-বাংলা", "নভোএয়ার", "এয়ার অ্যাস্ট্রা",
      "এমিরেটস", "কাতার এয়ারওয়েজ", "সৌদিয়া", "সিঙ্গাপুর এয়ারলাইন্স",
      "ইন্ডিগো", "কুয়েত এয়ারওয়েজ", "এয়ার এরাবিয়া", "টার্কিশ এয়ারলাইন্স", "থাই এয়ারওয়েজ"
    ],
    helpline: "13600 / +880 2-8901449",
    facilitiesBn: [
      "ফ্রি ওয়াই-ফাই", "এক্সিকিউটিভ ও ভিআইপি লাউঞ্জ (বলাকা, সিটি ব্যাংক)",
      "২৪ ঘণ্টা মডেল ফার্মেসি", "মানি এক্সচেঞ্জ ও এটিএম", "ডিউটি-ফ্রি শপ",
      "লাগিজ র‍্যাপিং", "শিশু পরিচর্যা কেন্দ্র", "প্রেয়ার রুম"
    ],
    transitToCityBn: {
      distanceFromCityCenter: "মতিঝিল থেকে ১৭ কিমি, গুলশান থেকে ৮ কিমি",
      taxiCngFare: "গুলশান ২৫০-৩০০ ৳, ধানমন্ডি/মিরপুর ৩৫০-৪৫০ ৳, মতিঝিল ৪০০-৫৫০ ৳",
      busTransit: "রাইদা, অনাবিল, বিকাশ, বিআরটিসি এসি বিমানবন্দর স্পেশাল। এক্সপ্রেসওয়ে দিয়ে ফার্মগেট মাত্র ১৫ মিনিটে।"
    },
    highlightBn: "দেশের সর্ববৃহৎ ও প্রধান গেটওয়ে। নতুন টার্মিনাল-৩ চালু হলে বছরে ১ কোটি ২০ লাখ যাত্রী সেবা পাবে।",
    status: "ACTIVE",
  },
  {
    id: "apt-cgp",
    nameBn: "শাহ আমানত আন্তর্জাতিক বিমানবন্দর",
    nameEn: "Shah Amanat International Airport",
    iata: "CGP",
    icao: "VGEG",
    type: "international",
    typeBn: "আন্তর্জাতিক বিমানবন্দর",
    divisionBn: "চট্টগ্রাম",
    cityBn: "চট্টগ্রাম",
    addressBn: "পতেঙ্গা, চট্টগ্রাম-৪২১২",
    lat: 22.2496,
    lng: 91.8133,
    runwayLength: "২,৯৪০ মিটার (৯,৬৪৫ ফুট)",
    terminalsCount: "১টি আন্তর্জাতিক ও অভ্যন্তরীণ সমন্বিত টার্মিনাল",
    operatingAirlinesBn: [
      "বিমান বাংলাদেশ", "ইউএস-বাংলা", "নভোএয়ার", "এয়ার অ্যাস্ট্রা",
      "এয়ার এরাবিয়া", "ফ্লাইদুবাই", "সালাম এয়ার", "জাজিরা এয়ারওয়েজ"
    ],
    helpline: "+880 31-2500999 / +880 31-500171",
    facilitiesBn: [
      "ভিআইপি লাউঞ্জ", "কার পার্কিং", "মানি এক্সচেঞ্জ বুথ", "ডিউটি-ফ্রি শপ",
      "ব্যাগেজ ট্রলি সার্ভিস", "ফার্স্ট এইড মেডিকেল সেন্টার"
    ],
    transitToCityBn: {
      distanceFromCityCenter: "চট্টগ্রাম শহর (জিইসি/আগ্রাবাদ) থেকে ২০ কিমি",
      taxiCngFare: "আগ্রাবাদ/জিইসি মোড়ে সিএনজি ভাড়া ২৫০-৩৫০ ৳, উবার ও প্রাইভেট কার ৫০০-৭০০ ৳",
      busTransit: "পতেঙ্গা ও কাঠগড় হয়ে ১০ ও ১১ নম্বর লোকাল বাস চলাচল করে।"
    },
    highlightBn: "বাণিজ্যিক রাজধানী চট্টগ্রামের প্রধান বিমানবন্দর এবং মধ্যপ্রাচ্যের সাথে সরাসরি ফ্লাইট হাব।",
    status: "ACTIVE",
  },
  {
    id: "apt-zyl",
    nameBn: "ওসমানী আন্তর্জাতিক বিমানবন্দর",
    nameEn: "Osmani International Airport",
    iata: "ZYL",
    icao: "VGSY",
    type: "international",
    typeBn: "আন্তর্জাতিক বিমানবন্দর",
    divisionBn: "সিলেট",
    cityBn: "সিলেট",
    addressBn: "বিমানবন্দর রোড, সিলেট-৩১০০",
    lat: 24.9632,
    lng: 91.8668,
    runwayLength: "৩,০৪৮ মিটার (১০,০০০ ফুট)",
    terminalsCount: "১টি টার্মিনাল (নতুন আন্তর্জাতিক টার্মিনাল নির্মাণাধীন)",
    operatingAirlinesBn: [
      "বিমান বাংলাদেশ", "ইউএস-বাংলা", "নভোএয়ার",
      "লন্ডন হিথ্রো ও ম্যানচেস্টার ডিরেক্ট ফ্লাইট (বিমান ড্রিমলাইনার)"
    ],
    helpline: "+880 821-714243 / +880 821-717006",
    facilitiesBn: [
      "সিলেট প্রবাসী স্পেশাল ডেস্ক", "আন্তর্জাতিক লাউঞ্জ", "কারেন্সি এক্সচেঞ্জ",
      "রেস্টুরেন্ট ও প্রেয়ার রুম", "সুলভ ট্যাক্সি ক্যাব ডেস্ক"
    ],
    transitToCityBn: {
      distanceFromCityCenter: "সিলেট জিন্দাবাজার / আম্বরখানা থেকে ৮ কিমি",
      taxiCngFare: "আম্বরখানা বা জিন্দাবাজার সিএনজি ভাড়া ১৫০-২০০ ৳, মাইক্রোবাস ৫০০-৭০০ ৳",
      busTransit: "বিমানবন্দর রোড দিয়ে নিয়মিত অটোরিকশা ও লোকাল মিনিবাস চলাচল করে।"
    },
    highlightBn: "যুক্তরাজ্য প্রবাসীদের অন্যতম প্রধান গেটওয়ে; এখান থেকে লন্ডন ও ম্যানচেস্টারে সরাসরি ফ্লাইট পরিচালিত হয়।",
    status: "ACTIVE",
  },

  // OPERATIONAL DOMESTIC AIRPORTS
  {
    id: "apt-cxb",
    nameBn: "কক্সবাজার বিমানবন্দর",
    nameEn: "Cox's Bazar Airport",
    iata: "CXB",
    icao: "VGCB",
    type: "domestic",
    typeBn: "আন্তর্জাতিক মানে উন্নীত অভ্যন্তরীণ বিমানবন্দর",
    divisionBn: "চট্টগ্রাম",
    cityBn: "কক্সবাজার",
    addressBn: "বিমানবন্দর সড়ক, নুনিয়ারছড়া, কক্সবাজার-৪৭০০",
    lat: 21.4522,
    lng: 91.9639,
    runwayLength: "৩,২০০ মিটার (সমুদ্রের বুক চিরে সম্প্রসারিত রানওয়ে)",
    terminalsCount: "১টি আধুনিকায়িত আন্তর্জাতিক প্যাসেঞ্জার টার্মিনাল",
    operatingAirlinesBn: ["বিমান বাংলাদেশ", "ইউএস-বাংলা", "নভোএয়ার", "এয়ার অ্যাস্ট্রা"],
    helpline: "+880 341-64210",
    facilitiesBn: [
      "ট্যুরিস্ট হেল্প ডেস্ক", "বীচ ড্রপ-অফ ট্যাক্সি কাউন্টার", "ভিআইপি ওয়েটিং রুম",
      "স্ন্যাকস বার ও কফি শপ", "হুইলচেয়ার সাপোর্ট"
    ],
    transitToCityBn: {
      distanceFromCityCenter: "কলাতলী হোটেল মোটেল জোন থেকে ৫ কিমি, লাবণী পয়েন্ট থেকে ৩ কিমি",
      taxiCngFare: "লাবণী পয়েন্ট অটোরিকশা/টমটম ৫০-৮০ ৳, কলাতলী মোড় ১০০-১৫০ ৳",
      busTransit: "সহজেই ইজি-বাইক ও রিকশায় ৫-১০ মিনিটে সৈকতের হোটেলে পৌঁছানো যায়।"
    },
    highlightBn: "বিশ্বের দীর্ঘতম সমুদ্র সৈকতের পাশে অবস্থিত। সমুদ্রের জলরাশির ওপর রানওয়ে নির্মিত হওয়ায় অসাধারণ ল্যান্ডিং অভিজ্ঞতা!",
    status: "ACTIVE",
  },
  {
    id: "apt-spd",
    nameBn: "সৈয়দপুর বিমানবন্দর",
    nameEn: "Saidpur Airport",
    iata: "SPD",
    icao: "VGSD",
    type: "domestic",
    typeBn: "উত্তরবঙ্গের প্রধান বাণিজ্যিক বিমানবন্দর",
    divisionBn: "রংপুর",
    cityBn: "নীলফামারী / সৈয়দপুর",
    addressBn: "বিমানবন্দর সড়ক, সৈয়দপুর, নীলফামারী-৫৩১০",
    lat: 25.7592,
    lng: 88.9086,
    runwayLength: "২,০৭৩ মিটার (৬,৮০০ ফুট)",
    terminalsCount: "১টি অভ্যন্তরীণ প্যাসেঞ্জার টার্মিনাল",
    operatingAirlinesBn: ["বিমান বাংলাদেশ", "ইউএস-বাংলা", "নভোএয়ার", "এয়ার অ্যাস্ট্রা"],
    helpline: "+880 5526-72350",
    facilitiesBn: [
      "রংপুর ও দিনাজপুর ইন্টার-সিটি কার রেন্টাল", "এয়ার-কন্ডিশন্ড লাউঞ্জ",
      "ফার্স্ট এইড", "স্ন্যাকস কাউন্টার", "ফ্রি ব্যাগেজ ট্রলি"
    ],
    transitToCityBn: {
      distanceFromCityCenter: "রংপুর শহর থেকে ৪০ কিমি, দিনাজপুর থেকে ৩৮ কিমি, সৈয়দপুর শহর থেকে ২ কিমি",
      taxiCngFare: "রংপুর শহরে প্রাইভেট কার/মাইক্রোবাস ১,২০০-১,৫০০ ৳, সিএনজি ৪০০-৫০০ ৳",
      busTransit: "সৈয়দপুর কেন্দ্রীয় বাস টার্মিনাল থেকে উত্তরবঙ্গের সব জেলায় নিয়মিত বাস রয়েছে।"
    },
    highlightBn: "রংপুর, দিনাজপুর, নীলফামারী, ঠাকুরগাঁও ও পঞ্চগড় জেলার প্রধান আকাশপথ সংযোগ। প্রতিদিন প্রায় ২০টি ফ্লাইট পরিচালিত হয়।",
    status: "ACTIVE",
  },
  {
    id: "apt-jsr",
    nameBn: "যশোর বিমানবন্দর",
    nameEn: "Jashore Airport",
    iata: "JSR",
    icao: "VGJR",
    type: "domestic",
    typeBn: "দক্ষিণ-পশ্চিমাঞ্চলের বিমানবন্দর",
    divisionBn: "খুলনা",
    cityBn: "যশোর",
    addressBn: "বিমানঘাঁটি মতিউর রহমান এলাকা, যশোর-৭৪০০",
    lat: 23.1838,
    lng: 89.1608,
    runwayLength: "২,৪৩৮ মিটার (৮,০০০ ফুট)",
    terminalsCount: "১টি সংস্কারকৃত আধুনিক টার্মিনাল",
    operatingAirlinesBn: ["বিমান বাংলাদেশ", "ইউএস-বাংলা", "নভোএয়ার"],
    helpline: "+880 421-68555",
    facilitiesBn: [
      "খুলনা সিটি শাটল ও কার রেন্টাল ডেস্ক", "ওয়েটিং লাউঞ্জ",
      "স্ন্যাকস কর্নার", "পার্কিং সুবিধা"
    ],
    transitToCityBn: {
      distanceFromCityCenter: "যশোর শহর থেকে ৪ কিমি, খুলনা শহর থেকে ৫৫ কিমি, বেনাপোল থেকে ৩৫ কিমি",
      taxiCngFare: "যশোর শহরে ইজিবাইক/রিকশা ৫০-৮০ ৳, খুলনা শহরে প্রাইভেট কার ১,৫০০-১,৮০০ ৳",
      busTransit: "যশোর বাস টার্মিনাল থেকে খুলনা ও বেনাপোল বর্ডারে ঘন ঘন বাস রয়েছে।"
    },
    highlightBn: "খুলনা শিল্পাঞ্চল, মোংলা বন্দর, সুন্দরবন ও বেনাপোল স্থলবন্দরের যাত্রীদের প্রধান বিমানবন্দর।",
    status: "ACTIVE",
  },
  {
    id: "apt-bzl",
    nameBn: "বরিশাল বিমানবন্দর",
    nameEn: "Barishal Airport",
    iata: "BZL",
    icao: "VGBR",
    type: "domestic",
    typeBn: "দক্ষিণাঞ্চলের অভ্যন্তরীণ বিমানবন্দর",
    divisionBn: "বরিশাল",
    cityBn: "বরিশাল",
    addressBn: "রহমতপুর, বাবুগঞ্জ, বরিশাল-৮২১১",
    lat: 22.8010,
    lng: 90.3012,
    runwayLength: "১,৮২৮ মিটার (৬,০০০ ফুট)",
    terminalsCount: "১টি প্যাসেঞ্জার টার্মিনাল",
    operatingAirlinesBn: ["বিমান বাংলাদেশ", "ইউএস-বাংলা"],
    helpline: "+880 431-71216",
    facilitiesBn: [
      "ভিআইপি লাউঞ্জ", "কুয়াকাটা ট্যুরিস্ট কার রেন্টাল", "কার পার্কিং", "জরুরি ফার্স্ট এইড"
    ],
    transitToCityBn: {
      distanceFromCityCenter: "বরিশাল সদর (নথুল্লাবাদ) থেকে ১২ কিমি",
      taxiCngFare: "বরিশাল শহরে সিএনজি ভাড়া ২০০-২৫০ ৳, কুয়াকাটা সরাসরি কার ৩,৫০০-৪,৫০০ ৳",
      busTransit: "ঢাকা-বরিশাল মহাসড়ক হয়ে রহমতপুর মোড়ে নিয়মিত বাস ও মাহিন্দ্রা পাওয়া যায়।"
    },
    highlightBn: "বরিশাল ও কুয়াকাটা সমুদ্র সৈকতে পর্যটকদের দ্রুত যাতায়াতের জন্য কার্যকর এয়ার হাব।",
    status: "ACTIVE",
  },
  {
    id: "apt-rjh",
    nameBn: "শাহ মখদুম বিমানবন্দর",
    nameEn: "Shah Makhdum Airport",
    iata: "RJH",
    icao: "VGRJ",
    type: "domestic",
    typeBn: "বরেন্দ্র অঞ্চলের বিমানবন্দর",
    divisionBn: "রাজশাহী",
    cityBn: "রাজশাহী",
    addressBn: "নওহাটা, পবা, রাজশাহী-৬২০২",
    lat: 24.4372,
    lng: 88.6165,
    runwayLength: "১,৮২৯ মিটার (৬,০০০ ফুট)",
    terminalsCount: "১টি প্যাসেঞ্জার টার্মিনাল",
    operatingAirlinesBn: ["বিমান বাংলাদেশ", "ইউএস-বাংলা", "নভোএয়ার"],
    helpline: "+880 721-761400",
    facilitiesBn: [
      "ফ্লাইং একাডেমি প্রশিক্ষণ হাব", "প্যাসেঞ্জার লাউঞ্জ",
      "পাবলিক পার্কিং", "স্ন্যাকস জোন"
    ],
    transitToCityBn: {
      distanceFromCityCenter: "রাজশাহী রেল স্টেশন ও জিরো পয়েন্ট থেকে ৯ কিমি",
      taxiCngFare: "রাজশাহী শহরে সিএনজি বা অটো ভাড়া ১৫০-২০০ ৳",
      busTransit: "নওদাপাড়া ও নওহাটা মোড়ে প্রচুর অটোরিকশা ও বাস পাওয়া যায়।"
    },
    highlightBn: "শিক্ষা নগরী রাজশাহী ও বরেন্দ্র অঞ্চলের প্রধান বিমানবন্দর; একই সাথে দেশের প্রধান বেসামরিক পাইলট প্রশিক্ষণ কেন্দ্র।",
    status: "ACTIVE",
  },

  // STOLPORTS & OTHER AIRPORTS
  {
    id: "apt-ird",
    nameBn: "ঈশ্বরদী বিমানবন্দর",
    nameEn: "Ishwardi Airport",
    iata: "IRD",
    icao: "VGIS",
    type: "stolport_special",
    typeBn: "স্টলপোর্ট (পুনরায় চালুর প্রক্রিয়াধীন)",
    divisionBn: "রাজশাহী",
    cityBn: "পাবনা / ঈশ্বরদী",
    addressBn: "ঈশ্বরদী, পাবনা-৬৬২০",
    lat: 24.1539,
    lng: 89.0494,
    runwayLength: "১,৪৩২ মিটার",
    terminalsCount: "১টি টার্মিনাল ভবন",
    operatingAirlinesBn: ["রূপপুর পারমাণবিক বিদ্যুৎ কেন্দ্র ও বিশেষ ভিআইপি ফ্লাইট"],
    helpline: "+880 732-63200",
    facilitiesBn: ["ভিআইপি বিশ্রামাগার", "নিরাপত্তা পোস্ট"],
    transitToCityBn: {
      distanceFromCityCenter: "ঈশ্বরদী জংশন থেকে ৬ কিমি, পাবনা সদর থেকে ২৬ কিমি",
      taxiCngFare: "ঈশ্বরদী সদরে অটো ভাড়া ৮০-১০০ ৳",
      busTransit: "পাবনা-ঈশ্বরদী মহাসড়ক সংলগ্ন।"
    },
    highlightBn: "রূপপুর পারমাণবিক বিদ্যুৎ কেন্দ্র ও ইপিজেডের জন্য পুনরায় বাণিজ্যিক ফ্লাইট চালুর উদ্যোগ নেওয়া হচ্ছে।",
    status: "UPGRADING",
  },
  {
    id: "apt-zhm",
    nameBn: "শমশেরনগর বিমানবন্দর",
    nameEn: "Shamshernagar Airport",
    iata: "ZHM",
    icao: "VGSH",
    type: "stolport_special",
    typeBn: "বিমানবাহিনী প্রশিক্ষণ ও বিশেষ এয়ারস্ট্রিপ",
    divisionBn: "সিলেট",
    cityBn: "মৌলভীবাজার / কমলগঞ্জ",
    addressBn: "শমশেরনগর, কমলগঞ্জ, মৌলভীবাজার-৩২২৩",
    lat: 24.3965,
    lng: 91.9169,
    runwayLength: "১,৮২৯ মিটার",
    terminalsCount: "এয়ারস্ট্রিপ রানওয়ে",
    operatingAirlinesBn: ["বাংলাদেশ বিমানবাহিনী ও বিশেষ এয়ার চার্টার"],
    helpline: "+880 862-77100",
    facilitiesBn: ["এয়ার বেস সাপোর্ট"],
    transitToCityBn: {
      distanceFromCityCenter: "শ্রীমঙ্গল চা বাগান থেকে ১৮ কিমি",
      taxiCngFare: "শ্রীমঙ্গলে সিএনজি ভাড়া ২৫০-৩০০ ৳",
      busTransit: "কমলগঞ্জ ও শমশেরনগর লোকাল বাস।"
    },
    highlightBn: "চা কন্যা শ্রীমঙ্গল ও লাউয়াছড়া জাতীয় উদ্যানের নিকটবর্তী ঐতিহ্যবাহী দ্বিতীয় বিশ্বযুদ্ধের এয়ারস্ট্রিপ।",
    status: "UPGRADING",
  },
  {
    id: "apt-tkr",
    nameBn: "ঠাকুরগাঁও বিমানবন্দর",
    nameEn: "Thakurgaon Airport",
    iata: "TKR",
    icao: "VGSG",
    type: "stolport_special",
    typeBn: "স্টলপোর্ট এয়ারস্ট্রিপ",
    divisionBn: "রংপুর",
    cityBn: "ঠাকুরগাঁও",
    addressBn: "শিবগঞ্জ, ঠাকুরগাঁও-৫১০০",
    lat: 26.0157,
    lng: 88.4069,
    runwayLength: "১,২১৯ মিটার",
    terminalsCount: "১টি রানওয়ে",
    operatingAirlinesBn: ["প্রতিরক্ষা ও চার্টার"],
    helpline: "+880 561-52400",
    facilitiesBn: ["রানওয়ে ও কন্ট্রোল রুম"],
    transitToCityBn: {
      distanceFromCityCenter: "ঠাকুরগাঁও শহর থেকে ৭ কিমি",
      taxiCngFare: "শহরে অটো ভাড়া ৬০-৮০ ৳",
      busTransit: "শিবগঞ্জ মোড়।"
    },
    highlightBn: "উত্তরাঞ্চলের পঞ্চগড় ও ঠাকুরগাঁও সীমান্ত সংযোগের বিশেষ বিমানবন্দর।",
    status: "UPGRADING",
  },
  {
    id: "apt-bgr",
    nameBn: "বগুড়া বিমানবন্দর",
    nameEn: "Bogura Airport",
    iata: "—",
    icao: "VGBG",
    type: "stolport_special",
    typeBn: "বিমানবাহিনী ঘাঁটি ও বেসামরিক চালুর অপেক্ষায়",
    divisionBn: "রাজশাহী",
    cityBn: "বগুড়া",
    addressBn: "এরুলিয়া, বগুড়া-৫৮০০",
    lat: 24.8624,
    lng: 89.3175,
    runwayLength: "১,৮২৯ মিটার",
    terminalsCount: "বিমানবাহিনী রানওয়ে ও নতুন টার্মিনাল প্রস্তাব",
    operatingAirlinesBn: ["বিমানবাহিনী রাডার ও প্রশিক্ষণ ঘাঁটি"],
    helpline: "+880 51-65400",
    facilitiesBn: ["উন্নত রানওয়ে", "এয়ার ট্রাফিক কন্ট্রোল"],
    transitToCityBn: {
      distanceFromCityCenter: "বগুড়া চারমাথা থেকে ৭ কিমি",
      taxiCngFare: "শহরে সিএনজি ভাড়া ১০০-১৩০ ৳",
      busTransit: "বগুড়া-নওগাঁ মহাসড়ক।"
    },
    highlightBn: "উত্তরবঙ্গের বাণিজ্যিক প্রাণকেন্দ্র বগুড়ায় দ্রুত বাণিজ্যিক ফ্লাইট শুরুর অবকাঠামো প্রস্তুত রয়েছে।",
    status: "UPGRADING",
  },
];

// 2. AIRLINES IN BANGLADESH
export const BANGLADESH_AIRLINES: AirlineDetail[] = [
  {
    id: "al-biman",
    nameBn: "বিমান বাংলাদেশ এয়ারলাইন্স",
    nameEn: "Biman Bangladesh Airlines",
    code: "BG",
    logoEmoji: "🟢",
    hotline: "13636 / +880 2-8901600",
    website: "https://www.biman-airlines.com",
    cabinBaggage: "৭ কেজি (১টি হ্যান্ডব্যাগ)",
    checkInBaggage: "অভ্যন্তরীণ: ২০ কেজি | আন্তর্জাতিক: ৩০ কেজি",
    taglineBn: "জাতীয় পতাকাবাহী এয়ারলাইন্স — বোয়িং ৭৮৭ ড্রিমলাইনার সমৃদ্ধ বহর",
  },
  {
    id: "al-usbangla",
    nameBn: "ইউএস-বাংলা এয়ারলাইন্স",
    nameEn: "US-Bangla Airlines",
    code: "BS",
    logoEmoji: "✈️",
    hotline: "13605 / +880 1777-777800",
    website: "https://usbair.com",
    cabinBaggage: "৭ কেজি হ্যান্ডব্যাগ",
    checkInBaggage: "অভ্যন্তরীণ: ২০ কেজি | আন্তর্জাতিক: ৩০ কেজি (প্যাসেঞ্জার ক্লাস অনুযায়ী)",
    taglineBn: "দেশের শীর্ষ বেসরকারি এয়ারলাইন্স — প্রতিদিন সর্বোচ্চ অভ্যন্তরীণ ফ্লাইট",
  },
  {
    id: "al-novoair",
    nameBn: "নভোএয়ার",
    nameEn: "Novoair",
    code: "VQ",
    logoEmoji: "🔵",
    hotline: "13603 / +880 9638-013603",
    website: "https://flynovoair.com",
    cabinBaggage: "৭ কেজি",
    checkInBaggage: "অভ্যন্তরীণ: ২০ কেজি",
    taglineBn: "নির্ভরযোগ্য সময় সচেতন এটিআর ৭২-৫০০ বহর ও চমৎকার অন-টাইম পারফরম্যান্স",
  },
  {
    id: "al-airastra",
    nameBn: "এয়ার অ্যাস্ট্রা",
    nameEn: "Air Astra",
    code: "2A",
    logoEmoji: "🟡",
    hotline: "13607 / +880 9666-713607",
    website: "https://airastra.com",
    cabinBaggage: "৭ কেজি",
    checkInBaggage: "অভ্যন্তরীণ: ২০ কেজি",
    taglineBn: "নতুন প্রজন্মের আধুনিক এটিআর ৭২-৬০০ ফ্লাইট ও নিরাপদ সেবা",
  },
];

// 3. FLIGHT TICKET PRICES MATRIX (DOMESTIC & INTERNATIONAL)
export const ALL_ROUTE_FARES: FlightRouteFare[] = [
  // --- DOMESTIC ROUTES ---
  {
    id: "rt-dac-cxb",
    fromCode: "DAC",
    fromCityBn: "ঢাকা",
    fromAirportBn: "হযরত শাহজালাল আন্তর্জাতিক বিমানবন্দর",
    toCode: "CXB",
    toCityBn: "কক্সবাজার",
    toAirportBn: "কক্সবাজার বিমানবন্দর",
    flightDuration: "৫৫ মিনিট",
    category: "domestic",
    isTopRoute: true,
    airlines: [
      {
        airlineId: "al-biman",
        airlineNameBn: "বিমান বাংলাদেশ",
        code: "BG",
        promoFare: 4500,
        regularFare: 7200,
        businessFare: 11500,
        baggageAllowanceBn: "২০ কেজি চেক-ইন + ৭ কেজি কেবিন",
        frequencyBn: "প্রতিদিন ৪-৫টি ফ্লাইট (বোয়িং ৭৩৭ ও ড্রিমলাইনার)",
        bookingUrl: "https://www.biman-airlines.com",
      },
      {
        airlineId: "al-usbangla",
        airlineNameBn: "ইউএস-বাংলা",
        code: "BS",
        promoFare: 4800,
        regularFare: 7800,
        businessFare: 12500,
        baggageAllowanceBn: "২০ কেজি চেক-ইন + ৭ কেজি কেবিন",
        frequencyBn: "প্রতিদিন ৭-৮টি ফ্লাইট (বোয়িং ও এটিআর)",
        bookingUrl: "https://usbair.com",
      },
      {
        airlineId: "al-novoair",
        airlineNameBn: "নভোএয়ার",
        code: "VQ",
        promoFare: 5000,
        regularFare: 8200,
        baggageAllowanceBn: "২০ কেজি চেক-ইন + ৭ কেজি কেবিন",
        frequencyBn: "প্রতিদিন ৫-৬টি ফ্লাইট",
        bookingUrl: "https://flynovoair.com",
      },
      {
        airlineId: "al-airastra",
        airlineNameBn: "এয়ার অ্যাস্ট্রা",
        code: "2A",
        promoFare: 4600,
        regularFare: 7500,
        baggageAllowanceBn: "২০ কেজি চেক-ইন + ৭ কেজি কেবিন",
        frequencyBn: "প্রতিদিন ৩-৪টি ফ্লাইট",
        bookingUrl: "https://airastra.com",
      },
    ],
  },
  {
    id: "rt-dac-cgp",
    fromCode: "DAC",
    fromCityBn: "ঢাকা",
    fromAirportBn: "হযরত শাহজালাল আন্তর্জাতিক বিমানবন্দর",
    toCode: "CGP",
    toCityBn: "চট্টগ্রাম",
    toAirportBn: "শাহ আমানত আন্তর্জাতিক বিমানবন্দর",
    flightDuration: "৪৫ মিনিট",
    category: "domestic",
    isTopRoute: true,
    airlines: [
      {
        airlineId: "al-biman",
        airlineNameBn: "বিমান বাংলাদেশ",
        code: "BG",
        promoFare: 3500,
        regularFare: 5800,
        businessFare: 9500,
        baggageAllowanceBn: "২০ কেজি + ৭ কেজি",
        frequencyBn: "প্রতিদিন ৪টি ফ্লাইট",
        bookingUrl: "https://www.biman-airlines.com",
      },
      {
        airlineId: "al-usbangla",
        airlineNameBn: "ইউএস-বাংলা",
        code: "BS",
        promoFare: 3800,
        regularFare: 6200,
        businessFare: 10200,
        baggageAllowanceBn: "২০ কেজি + ৭ কেজি",
        frequencyBn: "প্রতিদিন ৬টি ফ্লাইট",
        bookingUrl: "https://usbair.com",
      },
      {
        airlineId: "al-novoair",
        airlineNameBn: "নভোএয়ার",
        code: "VQ",
        promoFare: 3900,
        regularFare: 6400,
        baggageAllowanceBn: "২০ কেজি + ৭ কেজি",
        frequencyBn: "প্রতিদিন ৪টি ফ্লাইট",
        bookingUrl: "https://flynovoair.com",
      },
      {
        airlineId: "al-airastra",
        airlineNameBn: "এয়ার অ্যাস্ট্রা",
        code: "2A",
        promoFare: 3700,
        regularFare: 6000,
        baggageAllowanceBn: "২০ কেজি + ৭ কেজি",
        frequencyBn: "প্রতিদিন ২টি ফ্লাইট",
        bookingUrl: "https://airastra.com",
      },
    ],
  },
  {
    id: "rt-dac-spd",
    fromCode: "DAC",
    fromCityBn: "ঢাকা",
    fromAirportBn: "হযরত শাহজালাল আন্তর্জাতিক বিমানবন্দর",
    toCode: "SPD",
    toCityBn: "সৈয়দপুর (রংপুর)",
    toAirportBn: "সৈয়দপুর বিমানবন্দর",
    flightDuration: "৫০ মিনিট",
    category: "domestic",
    isTopRoute: true,
    airlines: [
      {
        airlineId: "al-biman",
        airlineNameBn: "বিমান বাংলাদেশ",
        code: "BG",
        promoFare: 3600,
        regularFare: 6200,
        baggageAllowanceBn: "২০ কেজি + ৭ কেজি",
        frequencyBn: "প্রতিদিন ৩টি ফ্লাইট",
        bookingUrl: "https://www.biman-airlines.com",
      },
      {
        airlineId: "al-usbangla",
        airlineNameBn: "ইউএস-বাংলা",
        code: "BS",
        promoFare: 3900,
        regularFare: 6800,
        baggageAllowanceBn: "২০ কেজি + ৭ কেজি",
        frequencyBn: "প্রতিদিন ৬-৮টি ফ্লাইট",
        bookingUrl: "https://usbair.com",
      },
      {
        airlineId: "al-novoair",
        airlineNameBn: "নভোএয়ার",
        code: "VQ",
        promoFare: 4000,
        regularFare: 7000,
        baggageAllowanceBn: "২০ কেজি + ৭ কেজি",
        frequencyBn: "প্রতিদিন ৪টি ফ্লাইট",
        bookingUrl: "https://flynovoair.com",
      },
      {
        airlineId: "al-airastra",
        airlineNameBn: "এয়ার অ্যাস্ট্রা",
        code: "2A",
        promoFare: 3800,
        regularFare: 6500,
        baggageAllowanceBn: "২০ কেজি + ৭ কেজি",
        frequencyBn: "প্রতিদিন ২টি ফ্লাইট",
        bookingUrl: "https://airastra.com",
      },
    ],
  },
  {
    id: "rt-dac-zyl",
    fromCode: "DAC",
    fromCityBn: "ঢাকা",
    fromAirportBn: "হযরত শাহজালাল আন্তর্জাতিক বিমানবন্দর",
    toCode: "ZYL",
    toCityBn: "সিলেট",
    toAirportBn: "ওসমানী আন্তর্জাতিক বিমানবন্দর",
    flightDuration: "৪০ মিনিট",
    category: "domestic",
    isTopRoute: true,
    airlines: [
      {
        airlineId: "al-biman",
        airlineNameBn: "বিমান বাংলাদেশ",
        code: "BG",
        promoFare: 3200,
        regularFare: 5500,
        businessFare: 8800,
        baggageAllowanceBn: "২০ কেজি + ৭ কেজি",
        frequencyBn: "প্রতিদিন ৩-৪টি ফ্লাইট",
        bookingUrl: "https://www.biman-airlines.com",
      },
      {
        airlineId: "al-usbangla",
        airlineNameBn: "ইউএস-বাংলা",
        code: "BS",
        promoFare: 3500,
        regularFare: 5900,
        baggageAllowanceBn: "২০ কেজি + ৭ কেজি",
        frequencyBn: "প্রতিদিন ৪টি ফ্লাইট",
        bookingUrl: "https://usbair.com",
      },
      {
        airlineId: "al-novoair",
        airlineNameBn: "নভোএয়ার",
        code: "VQ",
        promoFare: 3600,
        regularFare: 6100,
        baggageAllowanceBn: "২০ কেজি + ৭ কেজি",
        frequencyBn: "প্রতিদিন ২টি ফ্লাইট",
        bookingUrl: "https://flynovoair.com",
      },
    ],
  },
  {
    id: "rt-dac-jsr",
    fromCode: "DAC",
    fromCityBn: "ঢাকা",
    fromAirportBn: "হযরত শাহজালাল আন্তর্জাতিক বিমানবন্দর",
    toCode: "JSR",
    toCityBn: "যশোর (খুলনা)",
    toAirportBn: "যশোর বিমানবন্দর",
    flightDuration: "৪০ মিনিট",
    category: "domestic",
    isTopRoute: false,
    airlines: [
      {
        airlineId: "al-biman",
        airlineNameBn: "বিমান বাংলাদেশ",
        code: "BG",
        promoFare: 3200,
        regularFare: 5400,
        baggageAllowanceBn: "২০ কেজি + ৭ কেজি",
        frequencyBn: "প্রতিদিন ২টি ফ্লাইট",
        bookingUrl: "https://www.biman-airlines.com",
      },
      {
        airlineId: "al-usbangla",
        airlineNameBn: "ইউএস-বাংলা",
        code: "BS",
        promoFare: 3500,
        regularFare: 5800,
        baggageAllowanceBn: "২০ কেজি + ৭ কেজি",
        frequencyBn: "প্রতিদিন ৫টি ফ্লাইট",
        bookingUrl: "https://usbair.com",
      },
      {
        airlineId: "al-novoair",
        airlineNameBn: "নভোএয়ার",
        code: "VQ",
        promoFare: 3600,
        regularFare: 6000,
        baggageAllowanceBn: "২০ কেজি + ৭ কেজি",
        frequencyBn: "প্রতিদিন ৩টি ফ্লাইট",
        bookingUrl: "https://flynovoair.com",
      },
    ],
  },
  {
    id: "rt-dac-rjh",
    fromCode: "DAC",
    fromCityBn: "ঢাকা",
    fromAirportBn: "হযরত শাহজালাল আন্তর্জাতিক বিমানবন্দর",
    toCode: "RJH",
    toCityBn: "রাজশাহী",
    toAirportBn: "শাহ মখদুম বিমানবন্দর",
    flightDuration: "৪৫ মিনিট",
    category: "domestic",
    isTopRoute: false,
    airlines: [
      {
        airlineId: "al-biman",
        airlineNameBn: "বিমান বাংলাদেশ",
        code: "BG",
        promoFare: 3300,
        regularFare: 5600,
        baggageAllowanceBn: "২০ কেজি + ৭ কেজি",
        frequencyBn: "প্রতিদিন ১-২টি ফ্লাইট",
        bookingUrl: "https://www.biman-airlines.com",
      },
      {
        airlineId: "al-usbangla",
        airlineNameBn: "ইউএস-বাংলা",
        code: "BS",
        promoFare: 3600,
        regularFare: 6100,
        baggageAllowanceBn: "২০ কেজি + ৭ কেজি",
        frequencyBn: "প্রতিদিন ৩টি ফ্লাইট",
        bookingUrl: "https://usbair.com",
      },
      {
        airlineId: "al-novoair",
        airlineNameBn: "নভোএয়ার",
        code: "VQ",
        promoFare: 3700,
        regularFare: 6300,
        baggageAllowanceBn: "২০ কেজি + ৭ কেজি",
        frequencyBn: "প্রতিদিন ২টি ফ্লাইট",
        bookingUrl: "https://flynovoair.com",
      },
    ],
  },
  {
    id: "rt-dac-bzl",
    fromCode: "DAC",
    fromCityBn: "ঢাকা",
    fromAirportBn: "হযরত শাহজালাল আন্তর্জাতিক বিমানবন্দর",
    toCode: "BZL",
    toCityBn: "বরিশাল",
    toAirportBn: "বরিশাল বিমানবন্দর",
    flightDuration: "৩৫ মিনিট",
    category: "domestic",
    isTopRoute: false,
    airlines: [
      {
        airlineId: "al-biman",
        airlineNameBn: "বিমান বাংলাদেশ",
        code: "BG",
        promoFare: 3000,
        regularFare: 5200,
        baggageAllowanceBn: "২০ কেজি + ৭ কেজি",
        frequencyBn: "সপ্তাহে ৩ দিন",
        bookingUrl: "https://www.biman-airlines.com",
      },
      {
        airlineId: "al-usbangla",
        airlineNameBn: "ইউএস-বাংলা",
        code: "BS",
        promoFare: 3200,
        regularFare: 5500,
        baggageAllowanceBn: "২০ কেজি + ৭ কেজি",
        frequencyBn: "প্রতিদিন ১টি ফ্লাইট",
        bookingUrl: "https://usbair.com",
      },
    ],
  },
  {
    id: "rt-cgp-cxb",
    fromCode: "CGP",
    fromCityBn: "চট্টগ্রাম",
    fromAirportBn: "শাহ আমানত আন্তর্জাতিক বিমানবন্দর",
    toCode: "CXB",
    toCityBn: "কক্সবাজার",
    toAirportBn: "কক্সবাজার বিমানবন্দর",
    flightDuration: "২৫ মিনিট",
    category: "domestic",
    isTopRoute: false,
    airlines: [
      {
        airlineId: "al-biman",
        airlineNameBn: "বিমান বাংলাদেশ",
        code: "BG",
        promoFare: 2500,
        regularFare: 4200,
        baggageAllowanceBn: "২০ কেজি + ৭ কেজি",
        frequencyBn: "সপ্তাহে ২-৩ দিন",
        bookingUrl: "https://www.biman-airlines.com",
      },
    ],
  },

  // --- POPULAR INTERNATIONAL ROUTES ---
  {
    id: "rt-dac-ccu",
    fromCode: "DAC",
    fromCityBn: "ঢাকা",
    fromAirportBn: "হযরত শাহজালাল আন্তর্জাতিক বিমানবন্দর",
    toCode: "CCU",
    toCityBn: "কলকাতা (ভারত)",
    toAirportBn: "নেতাজি সুভাষচন্দ্র বসু আন্তর্জাতিক বিমানবন্দর",
    flightDuration: "৪৫ মিনিট",
    category: "international",
    isTopRoute: true,
    airlines: [
      {
        airlineId: "al-biman",
        airlineNameBn: "বিমান বাংলাদেশ",
        code: "BG",
        promoFare: 5500,
        regularFare: 8800,
        businessFare: 14500,
        baggageAllowanceBn: "৩০ কেজি + ৭ কেজি",
        frequencyBn: "প্রতিদিন ২টি ফ্লাইট",
        bookingUrl: "https://www.biman-airlines.com",
      },
      {
        airlineId: "al-usbangla",
        airlineNameBn: "ইউএস-বাংলা",
        code: "BS",
        promoFare: 5800,
        regularFare: 9200,
        businessFare: 15200,
        baggageAllowanceBn: "৩০ কেজি + ৭ কেজি",
        frequencyBn: "প্রতিদিন ৩টি ফ্লাইট",
        bookingUrl: "https://usbair.com",
      },
      {
        airlineId: "al-novoair",
        airlineNameBn: "নভোএয়ার",
        code: "VQ",
        promoFare: 6000,
        regularFare: 9500,
        baggageAllowanceBn: "২০ কেজি + ৭ কেজি",
        frequencyBn: "প্রতিদিন ১টি ফ্লাইট",
        bookingUrl: "https://flynovoair.com",
      },
    ],
  },
  {
    id: "rt-dac-kul",
    fromCode: "DAC",
    fromCityBn: "ঢাকা",
    fromAirportBn: "হযরত শাহজালাল আন্তর্জাতিক বিমানবন্দর",
    toCode: "KUL",
    toCityBn: "কুয়ালালামপুর (মালয়েশিয়া)",
    toAirportBn: "কুয়ালালামপুর আন্তর্জাতিক বিমানবন্দর",
    flightDuration: "৩ ঘণ্টা ৪৫ মিনিট",
    category: "international",
    isTopRoute: true,
    airlines: [
      {
        airlineId: "al-biman",
        airlineNameBn: "বিমান বাংলাদেশ",
        code: "BG",
        promoFare: 22500,
        regularFare: 32000,
        businessFare: 52000,
        baggageAllowanceBn: "৩৫ কেজি + ৭ কেজি",
        frequencyBn: "প্রতিদিন ফ্লাইট (ড্রিমলাইনার)",
        bookingUrl: "https://www.biman-airlines.com",
      },
      {
        airlineId: "al-usbangla",
        airlineNameBn: "ইউএস-বাংলা",
        code: "BS",
        promoFare: 23000,
        regularFare: 33500,
        businessFare: 54000,
        baggageAllowanceBn: "৩০ কেজি + ৭ কেজি",
        frequencyBn: "প্রতিদিন ২টি ফ্লাইট (বোয়িং ৭৩৭)",
        bookingUrl: "https://usbair.com",
      },
    ],
  },
  {
    id: "rt-dac-bkk",
    fromCode: "DAC",
    fromCityBn: "ঢাকা",
    fromAirportBn: "হযরত শাহজালাল আন্তর্জাতিক বিমানবন্দর",
    toCode: "BKK",
    toCityBn: "ব্যাংকক (থাইল্যান্ড)",
    toAirportBn: "সুবর্ণভূমি বিমানবন্দর",
    flightDuration: "২ ঘণ্টা ৩৫ মিনিট",
    category: "international",
    isTopRoute: true,
    airlines: [
      {
        airlineId: "al-biman",
        airlineNameBn: "বিমান বাংলাদেশ",
        code: "BG",
        promoFare: 18500,
        regularFare: 26000,
        businessFare: 44000,
        baggageAllowanceBn: "৩০ কেজি + ৭ কেজি",
        frequencyBn: "প্রতিদিন ১টি ফ্লাইট",
        bookingUrl: "https://www.biman-airlines.com",
      },
      {
        airlineId: "al-usbangla",
        airlineNameBn: "ইউএস-বাংলা",
        code: "BS",
        promoFare: 19000,
        regularFare: 27500,
        businessFare: 46000,
        baggageAllowanceBn: "৩০ কেজি + ৭ কেজি",
        frequencyBn: "প্রতিদিন ১টি ফ্লাইট",
        bookingUrl: "https://usbair.com",
      },
    ],
  },
  {
    id: "rt-dac-dxb",
    fromCode: "DAC",
    fromCityBn: "ঢাকা",
    fromAirportBn: "হযরত শাহজালাল আন্তর্জাতিক বিমানবন্দর",
    toCode: "DXB",
    toCityBn: "দুবাই (ইউএই)",
    toAirportBn: "দুবাই আন্তর্জাতিক বিমানবন্দর",
    flightDuration: "৪ ঘণ্টা ৫০ মিনিট",
    category: "international",
    isTopRoute: true,
    airlines: [
      {
        airlineId: "al-biman",
        airlineNameBn: "বিমান বাংলাদেশ",
        code: "BG",
        promoFare: 35000,
        regularFare: 48000,
        businessFare: 82000,
        baggageAllowanceBn: "৪০ কেজি + ৭ কেজি",
        frequencyBn: "প্রতিদিন বোয়িং ৭৮৭ ড্রিমলাইনার",
        bookingUrl: "https://www.biman-airlines.com",
      },
      {
        airlineId: "al-usbangla",
        airlineNameBn: "ইউএস-বাংলা",
        code: "BS",
        promoFare: 36000,
        regularFare: 49500,
        businessFare: 84000,
        baggageAllowanceBn: "৪০ কেজি + ৭ কেজি",
        frequencyBn: "প্রতিদিন ফ্লাইট",
        bookingUrl: "https://usbair.com",
      },
    ],
  },
  {
    id: "rt-dac-sin",
    fromCode: "DAC",
    fromCityBn: "ঢাকা",
    fromAirportBn: "হযরত শাহজালাল আন্তর্জাতিক বিমানবন্দর",
    toCode: "SIN",
    toCityBn: "সিঙ্গাপুর",
    toAirportBn: "সিঙ্গাপুর চাঙ্গি বিমানবন্দর",
    flightDuration: "৩ ঘণ্টা ৫৫ মিনিট",
    category: "international",
    isTopRoute: true,
    airlines: [
      {
        airlineId: "al-biman",
        airlineNameBn: "বিমান বাংলাদেশ",
        code: "BG",
        promoFare: 28000,
        regularFare: 39000,
        businessFare: 65000,
        baggageAllowanceBn: "৩৫ কেজি + ৭ কেজি",
        frequencyBn: "প্রতিদিন ১টি ফ্লাইট",
        bookingUrl: "https://www.biman-airlines.com",
      },
      {
        airlineId: "al-usbangla",
        airlineNameBn: "ইউএস-বাংলা",
        code: "BS",
        promoFare: 29000,
        regularFare: 41000,
        businessFare: 68000,
        baggageAllowanceBn: "৩৫ কেজি + ৭ কেজি",
        frequencyBn: "প্রতিদিন ১টি ফ্লাইট",
        bookingUrl: "https://usbair.com",
      },
    ],
  },
  {
    id: "rt-dac-jed",
    fromCode: "DAC",
    fromCityBn: "ঢাকা",
    fromAirportBn: "হযরত শাহজালাল আন্তর্জাতিক বিমানবন্দর",
    toCode: "JED",
    toCityBn: "জেদ্দা (সৌদি আরব / ওমরাহ)",
    toAirportBn: "কিং আব্দুল আজিজ আন্তর্জাতিক বিমানবন্দর",
    flightDuration: "৬ ঘণ্টা ২০ মিনিট",
    category: "international",
    isTopRoute: true,
    airlines: [
      {
        airlineId: "al-biman",
        airlineNameBn: "বিমান বাংলাদেশ",
        code: "BG",
        promoFare: 48000,
        regularFare: 64000,
        businessFare: 110000,
        baggageAllowanceBn: "৪৫ কেজি (২ পিস) + ৫ লিটার জমজম পানি",
        frequencyBn: "প্রতিদিন ২টি ফ্লাইট (ড্রিমলাইনার ও বোয়িং ৭৭৭)",
        bookingUrl: "https://www.biman-airlines.com",
      },
    ],
  },
];
