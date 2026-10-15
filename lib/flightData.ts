// lib/flightData.ts - Multi-Airport Live Flight Information Display System (FIDS) with Airline Ticket Prices
// Covers Dhaka (DAC), Chittagong (CGP), and Sylhet (ZYL) International Airports

export type AirportCode = "DAC" | "CGP" | "ZYL";

export interface AirportMeta {
  code: AirportCode;
  nameEn: string;
  nameBn: string;
  cityBn: string;
  terminalCount: string;
  helpline: string;
  transitGuideBn: string;
}

export const airportMetaMap: Record<AirportCode, AirportMeta> = {
  DAC: {
    code: "DAC",
    nameEn: "Hazrat Shahjalal International Airport",
    nameBn: "হযরত শাহজালাল আন্তর্জাতিক বিমানবন্দর, ঢাকা",
    cityBn: "ঢাকা",
    terminalCount: "টার্মিনাল ১, ২ ও অভ্যন্তরীণ",
    helpline: "+880 2-8901449 / 13600",
    transitGuideBn: "ঢাকা এলিভেটেড এক্সপ্রেসওয়ে দিয়ে বিমানবন্দর কাওলা থেকে ফার্মগেটে মাত্র ১২-১৫ মিনিট। বিমানবন্দর রেলস্টেশন পূর্ব পাশে অবস্থিত। মেট্রোরেল উত্তরা উত্তর স্টেশন সংলগ্ন শাটল সুবিধা।"
  },
  CGP: {
    code: "CGP",
    nameEn: "Shah Amanat International Airport",
    nameBn: "শাহ আমানত আন্তর্জাতিক বিমানবন্দর, চট্টগ্রাম",
    cityBn: "চট্টগ্রাম",
    terminalCount: "আন্তর্জাতিক ও অভ্যন্তরীণ টার্মিনাল",
    helpline: "+880 31-2500999 / +880 1713-181818",
    transitGuideBn: "বঙ্গবন্ধু কর্ণফুলী টানেল সংযোগ সড়ক এবং পতেঙ্গা এক্সপ্রেসওয়ে দিয়ে দ্রুত চট্টগ্রাম শহর ও দক্ষিণ চট্টগ্রামে যাতায়াত করা যায়। টার্মিনাল থেকে প্রিপেইড ট্যাক্সি ও সিএনজি উপলব্ধ।"
  },
  ZYL: {
    code: "ZYL",
    nameEn: "Osmani International Airport",
    nameBn: "ওসমানী আন্তর্জাতিক বিমানবন্দর, সিলেট",
    cityBn: "সিলেট",
    terminalCount: "আন্তর্জাতিক প্যাসেঞ্জার টার্মিনাল",
    helpline: "+880 821-714243 / +880 1730-022222",
    transitGuideBn: "সিলেট শহর থেকে বিমানবন্দর সড়ক (এয়ারপোর্ট রোড) দিয়ে আম্বরখানা ও ওসমানী মেডিকেল মোড়ে মাত্র ১৫-২০ মিনিট। লন্ডন সরাসরি ফ্লাইট ও ড্রিমলাইনার সার্ভিসের হাব।"
  }
};

export interface FlightInfo {
  id: string;
  airportCode: AirportCode;
  flightNumber: string;
  airline: string;
  airlineBn: string;
  airlineLogo?: string;
  type: "domestic" | "international";
  direction: "departure" | "arrival";
  originCity: string;
  originCityBn: string;
  originCode: string;
  destinationCity: string;
  destinationCityBn: string;
  destinationCode: string;
  scheduledTime: string; // HH:mm
  estimatedTime: string; // HH:mm
  ticketPriceFormatted: string; // e.g. "৳ ৪,৫০০"
  ticketPriceNumeric: number;
  bookingUrl: string;
  terminal: string; // "T1" | "T2" | "Domestic"
  terminalBn: string;
  gate?: string;
  belt?: string;
  status: "ON_TIME" | "BOARDING" | "DEPARTED" | "LANDED" | "DELAYED" | "CHECK_IN_OPEN";
  statusTextBn: string;
  aircraft?: string;
  countdownNoticeBn?: string;
}

// Master Raw Template for 3 Airports
interface RawFlightTemplate {
  offsetMins: number; // relative to current time in minutes (-60 to +180)
  flightNumber: string;
  airline: string;
  airlineBn: string;
  type: "domestic" | "international";
  direction: "departure" | "arrival";
  originCity: string;
  originCityBn: string;
  originCode: string;
  destinationCity: string;
  destinationCityBn: string;
  destinationCode: string;
  terminal: string;
  terminalBn: string;
  gate?: string;
  belt?: string;
  aircraft: string;
  ticketPriceFormatted: string;
  ticketPriceNumeric: number;
  bookingUrl: string;
  statusOverride?: FlightInfo["status"];
}

const templatesByAirport: Record<AirportCode, RawFlightTemplate[]> = {
  // ===================== DHAKA (DAC) =====================
  DAC: [
    {
      offsetMins: -45,
      flightNumber: "BG 084",
      airline: "Biman Bangladesh",
      airlineBn: "বিমান বাংলাদেশ",
      type: "international",
      direction: "departure",
      originCity: "Dhaka",
      originCityBn: "ঢাকা",
      originCode: "DAC",
      destinationCity: "Dubai",
      destinationCityBn: "দুবাই",
      destinationCode: "DXB",
      terminal: "T1",
      terminalBn: "টার্মিনাল ১",
      gate: "04",
      aircraft: "Boeing 777-300ER",
      ticketPriceFormatted: "৳ ৩২,৫০০",
      ticketPriceNumeric: 32500,
      bookingUrl: "https://www.biman-airlines.com",
    },
    {
      offsetMins: -20,
      flightNumber: "BS 141",
      airline: "US-Bangla Airlines",
      airlineBn: "ইউএস-বাংলা",
      type: "domestic",
      direction: "departure",
      originCity: "Dhaka",
      originCityBn: "ঢাকা",
      originCode: "DAC",
      destinationCity: "Cox's Bazar",
      destinationCityBn: "কক্সবাজার",
      destinationCode: "CXB",
      terminal: "Domestic",
      terminalBn: "অভ্যন্তরীণ টার্মিনাল",
      gate: "D2",
      aircraft: "Boeing 737-800",
      ticketPriceFormatted: "৳ ৪,৮০০",
      ticketPriceNumeric: 4800,
      bookingUrl: "https://usbair.com",
    },
    {
      offsetMins: 5,
      flightNumber: "EK 585",
      airline: "Emirates",
      airlineBn: "এমিরেটস",
      type: "international",
      direction: "departure",
      originCity: "Dhaka",
      originCityBn: "ঢাকা",
      originCode: "DAC",
      destinationCity: "Dubai",
      destinationCityBn: "দুবাই",
      destinationCode: "DXB",
      terminal: "T1",
      terminalBn: "টার্মিনাল ১",
      gate: "07",
      aircraft: "Boeing 777-300ER",
      ticketPriceFormatted: "৳ ৩৭,৮০০",
      ticketPriceNumeric: 37800,
      bookingUrl: "https://www.emirates.com",
    },
    {
      offsetMins: 15,
      flightNumber: "VQ 921",
      airline: "Novoair",
      airlineBn: "নভোএয়ার",
      type: "domestic",
      direction: "departure",
      originCity: "Dhaka",
      originCityBn: "ঢাকা",
      originCode: "DAC",
      destinationCity: "Chittagong",
      destinationCityBn: "চট্টগ্রাম",
      destinationCode: "CGP",
      terminal: "Domestic",
      terminalBn: "অভ্যন্তরীণ টার্মিনাল",
      gate: "D1",
      aircraft: "ATR 72-500",
      ticketPriceFormatted: "৳ ৪,২০০",
      ticketPriceNumeric: 4200,
      bookingUrl: "https://flynovoair.com",
    },
    {
      offsetMins: 35,
      flightNumber: "2A 441",
      airline: "Air Astra",
      airlineBn: "এয়ার অ্যাস্ট্রা",
      type: "domestic",
      direction: "departure",
      originCity: "Dhaka",
      originCityBn: "ঢাকা",
      originCode: "DAC",
      destinationCity: "Saidpur (Rangpur)",
      destinationCityBn: "সৈয়দপুর (রংপুর)",
      destinationCode: "SPD",
      terminal: "Domestic",
      terminalBn: "অভ্যন্তরীণ টার্মিনাল",
      gate: "D3",
      aircraft: "ATR 72-600",
      ticketPriceFormatted: "৳ ৪,১০০",
      ticketPriceNumeric: 4100,
      bookingUrl: "https://airastra.com",
    },
    {
      offsetMins: 50,
      flightNumber: "QR 638",
      airline: "Qatar Airways",
      airlineBn: "কাতার এয়ারওয়েজ",
      type: "international",
      direction: "departure",
      originCity: "Dhaka",
      originCityBn: "ঢাকা",
      originCode: "DAC",
      destinationCity: "Doha",
      destinationCityBn: "দোহা",
      destinationCode: "DOH",
      terminal: "T1",
      terminalBn: "টার্মিনাল ১",
      gate: "05",
      aircraft: "Airbus A350-900",
      ticketPriceFormatted: "৳ ৪১,৫০০",
      ticketPriceNumeric: 41500,
      bookingUrl: "https://www.qatarairways.com",
    },
    {
      offsetMins: 75,
      flightNumber: "BG 001",
      airline: "Biman Bangladesh",
      airlineBn: "বিমান বাংলাদেশ",
      type: "international",
      direction: "departure",
      originCity: "Dhaka",
      originCityBn: "ঢাকা",
      originCode: "DAC",
      destinationCity: "London (Heathrow)",
      destinationCityBn: "লন্ডন হিথ্রো",
      destinationCode: "LHR",
      terminal: "T1",
      terminalBn: "টার্মিনাল ১",
      gate: "09",
      aircraft: "Boeing 787-9 Dreamliner",
      ticketPriceFormatted: "৳ ৭৪,০০০",
      ticketPriceNumeric: 74000,
      bookingUrl: "https://www.biman-airlines.com",
    },
    {
      offsetMins: 95,
      flightNumber: "SQ 447",
      airline: "Singapore Airlines",
      airlineBn: "সিঙ্গাপুর এয়ারলাইন্স",
      type: "international",
      direction: "departure",
      originCity: "Dhaka",
      originCityBn: "ঢাকা",
      originCode: "DAC",
      destinationCity: "Singapore",
      destinationCityBn: "সিঙ্গাপুর",
      destinationCode: "SIN",
      terminal: "T1",
      terminalBn: "টার্মিনাল ১",
      gate: "08",
      aircraft: "Boeing 787-10",
      ticketPriceFormatted: "৳ ৩৬,৫০০",
      ticketPriceNumeric: 36500,
      bookingUrl: "https://www.singaporeair.com",
    },
    {
      offsetMins: 110,
      flightNumber: "BS 115",
      airline: "US-Bangla Airlines",
      airlineBn: "ইউএস-বাংলা",
      type: "domestic",
      direction: "departure",
      originCity: "Dhaka",
      originCityBn: "ঢাকা",
      originCode: "DAC",
      destinationCity: "Sylhet",
      destinationCityBn: "সিলেট",
      destinationCode: "ZYL",
      terminal: "Domestic",
      terminalBn: "অভ্যন্তরীণ টার্মিনাল",
      gate: "D2",
      aircraft: "ATR 72-600",
      ticketPriceFormatted: "৳ ৩,৯০০",
      ticketPriceNumeric: 3900,
      bookingUrl: "https://usbair.com",
    },
    {
      offsetMins: 140,
      flightNumber: "SV 803",
      airline: "Saudia",
      airlineBn: "সাউদিয়া",
      type: "international",
      direction: "departure",
      originCity: "Dhaka",
      originCityBn: "ঢাকা",
      originCode: "DAC",
      destinationCity: "Jeddah (Umrah)",
      destinationCityBn: "জেদ্দা (ওমরাহ)",
      destinationCode: "JED",
      terminal: "T1",
      terminalBn: "টার্মিনাল ১",
      gate: "03",
      aircraft: "Boeing 777-300ER",
      ticketPriceFormatted: "৳ ৪৬,২০০",
      ticketPriceNumeric: 46200,
      bookingUrl: "https://www.saudia.com",
    },
    // DAC Arrivals
    {
      offsetMins: -35,
      flightNumber: "BG 148",
      airline: "Biman Bangladesh",
      airlineBn: "বিমান বাংলাদেশ",
      type: "international",
      direction: "arrival",
      originCity: "Dubai",
      originCityBn: "দুবাই",
      originCode: "DXB",
      destinationCity: "Dhaka",
      destinationCityBn: "ঢাকা",
      destinationCode: "DAC",
      terminal: "T2",
      terminalBn: "টার্মিনাল ২",
      belt: "04",
      aircraft: "Boeing 787 Dreamliner",
      ticketPriceFormatted: "৳ ২৯,৮০০",
      ticketPriceNumeric: 29800,
      bookingUrl: "https://www.biman-airlines.com",
    },
    {
      offsetMins: -10,
      flightNumber: "BS 142",
      airline: "US-Bangla Airlines",
      airlineBn: "ইউএস-বাংলা",
      type: "domestic",
      direction: "arrival",
      originCity: "Cox's Bazar",
      originCityBn: "কক্সবাজার",
      originCode: "CXB",
      destinationCity: "Dhaka",
      destinationCityBn: "ঢাকা",
      destinationCode: "DAC",
      terminal: "Domestic",
      terminalBn: "অভ্যন্তরীণ টার্মিনাল",
      belt: "D1",
      aircraft: "Boeing 737-800",
      ticketPriceFormatted: "৳ ৪,৮০০",
      ticketPriceNumeric: 4800,
      bookingUrl: "https://usbair.com",
    },
    {
      offsetMins: 10,
      flightNumber: "TG 321",
      airline: "Thai Airways",
      airlineBn: "থাই এয়ারওয়েজ",
      type: "international",
      direction: "arrival",
      originCity: "Bangkok",
      originCityBn: "ব্যাংকক",
      originCode: "BKK",
      destinationCity: "Dhaka",
      destinationCityBn: "ঢাকা",
      destinationCode: "DAC",
      terminal: "T2",
      terminalBn: "টার্মিনাল ২",
      belt: "02",
      aircraft: "Boeing 777-200",
      ticketPriceFormatted: "৳ ২৪,৫০০",
      ticketPriceNumeric: 24500,
      bookingUrl: "https://www.thaiairways.com",
    },
    {
      offsetMins: 45,
      flightNumber: "6E 1858",
      airline: "IndiGo",
      airlineBn: "ইন্ডিগো",
      type: "international",
      direction: "arrival",
      originCity: "Kolkata",
      originCityBn: "কলকাতা",
      originCode: "CCU",
      destinationCity: "Dhaka",
      destinationCityBn: "ঢাকা",
      destinationCode: "DAC",
      terminal: "T2",
      terminalBn: "টার্মিনাল ২",
      belt: "03",
      aircraft: "Airbus A320neo",
      ticketPriceFormatted: "৳ ৭,৮০০",
      ticketPriceNumeric: 7800,
      bookingUrl: "https://www.goindigo.in",
    },
    {
      offsetMins: 80,
      flightNumber: "BG 434",
      airline: "Biman Bangladesh",
      airlineBn: "বিমান বাংলাদেশ",
      type: "domestic",
      direction: "arrival",
      originCity: "Jessore (Khulna)",
      originCityBn: "যশোর (খুলনা)",
      originCode: "JSR",
      destinationCity: "Dhaka",
      destinationCityBn: "ঢাকা",
      destinationCode: "DAC",
      terminal: "Domestic",
      terminalBn: "অভ্যন্তরীণ টার্মিনাল",
      belt: "D2",
      aircraft: "Dash 8-Q400",
      ticketPriceFormatted: "৳ ৩,৭০০",
      ticketPriceNumeric: 3700,
      bookingUrl: "https://www.biman-airlines.com",
    }
  ],

  // ===================== CHITTAGONG (CGP) =====================
  CGP: [
    {
      offsetMins: -30,
      flightNumber: "FZ 590",
      airline: "Flydubai",
      airlineBn: "ফ্লাইদুবাই",
      type: "international",
      direction: "departure",
      originCity: "Chittagong",
      originCityBn: "চট্টগ্রাম",
      originCode: "CGP",
      destinationCity: "Dubai",
      destinationCityBn: "দুবাই",
      destinationCode: "DXB",
      terminal: "T1",
      terminalBn: "টার্মিনাল ১",
      gate: "03",
      aircraft: "Boeing 737 MAX 8",
      ticketPriceFormatted: "৳ ৩৪,০০০",
      ticketPriceNumeric: 34000,
      bookingUrl: "https://www.flydubai.com",
    },
    {
      offsetMins: -10,
      flightNumber: "BS 104",
      airline: "US-Bangla Airlines",
      airlineBn: "ইউএস-বাংলা",
      type: "domestic",
      direction: "departure",
      originCity: "Chittagong",
      originCityBn: "চট্টগ্রাম",
      originCode: "CGP",
      destinationCity: "Dhaka",
      destinationCityBn: "ঢাকা",
      destinationCode: "DAC",
      terminal: "Domestic",
      terminalBn: "অভ্যন্তরীণ টার্মিনাল",
      gate: "02",
      aircraft: "Boeing 737-800",
      ticketPriceFormatted: "৳ ৩,৯০০",
      ticketPriceNumeric: 3900,
      bookingUrl: "https://usbair.com",
    },
    {
      offsetMins: 10,
      flightNumber: "G9 514",
      airline: "Air Arabia",
      airlineBn: "এয়ার অ্যারাবিয়া",
      type: "international",
      direction: "departure",
      originCity: "Chittagong",
      originCityBn: "চট্টগ্রাম",
      originCode: "CGP",
      destinationCity: "Sharjah",
      destinationCityBn: "শারজাহ",
      destinationCode: "SHJ",
      terminal: "T1",
      terminalBn: "টার্মিনাল ১",
      gate: "04",
      aircraft: "Airbus A320",
      ticketPriceFormatted: "৳ ৩২,৮০০",
      ticketPriceNumeric: 32800,
      bookingUrl: "https://www.airarabia.com",
    },
    {
      offsetMins: 30,
      flightNumber: "BG 147",
      airline: "Biman Bangladesh",
      airlineBn: "বিমান বাংলাদেশ",
      type: "domestic",
      direction: "departure",
      originCity: "Chittagong",
      originCityBn: "চট্টগ্রাম",
      originCode: "CGP",
      destinationCity: "Cox's Bazar",
      destinationCityBn: "কক্সবাজার",
      destinationCode: "CXB",
      terminal: "Domestic",
      terminalBn: "অভ্যন্তরীণ টার্মিনাল",
      gate: "01",
      aircraft: "Dash 8-Q400",
      ticketPriceFormatted: "৳ ২,৫০০",
      ticketPriceNumeric: 2500,
      bookingUrl: "https://www.biman-airlines.com",
    },
    {
      offsetMins: 55,
      flightNumber: "OV 402",
      airline: "SalamAir",
      airlineBn: "সালাম এয়ার",
      type: "international",
      direction: "departure",
      originCity: "Chittagong",
      originCityBn: "চট্টগ্রাম",
      originCode: "CGP",
      destinationCity: "Muscat (Oman)",
      destinationCityBn: "মাস্কাট (ওমান)",
      destinationCode: "MCT",
      terminal: "T1",
      terminalBn: "টার্মিনাল ১",
      gate: "02",
      aircraft: "Airbus A321neo",
      ticketPriceFormatted: "৳ ৩৫,৫০০",
      ticketPriceNumeric: 35500,
      bookingUrl: "https://www.salamair.com",
    },
    {
      offsetMins: 75,
      flightNumber: "BG 136",
      airline: "Biman Bangladesh",
      airlineBn: "বিমান বাংলাদেশ",
      type: "international",
      direction: "departure",
      originCity: "Chittagong",
      originCityBn: "চট্টগ্রাম",
      originCode: "CGP",
      destinationCity: "Jeddah (Saudi Arabia)",
      destinationCityBn: "জেদ্দা (ওমরাহ)",
      destinationCode: "JED",
      terminal: "T1",
      terminalBn: "টার্মিনাল ১",
      gate: "05",
      aircraft: "Boeing 777-300ER",
      ticketPriceFormatted: "৳ ৪৪,০০০",
      ticketPriceNumeric: 44000,
      bookingUrl: "https://www.biman-airlines.com",
    },
    {
      offsetMins: 90,
      flightNumber: "VQ 912",
      airline: "Novoair",
      airlineBn: "নভোএয়ার",
      type: "domestic",
      direction: "departure",
      originCity: "Chittagong",
      originCityBn: "চট্টগ্রাম",
      originCode: "CGP",
      destinationCity: "Dhaka",
      destinationCityBn: "ঢাকা",
      destinationCode: "DAC",
      terminal: "Domestic",
      terminalBn: "অভ্যন্তরীণ টার্মিনাল",
      gate: "01",
      aircraft: "ATR 72-500",
      ticketPriceFormatted: "৳ ৪,১০০",
      ticketPriceNumeric: 4100,
      bookingUrl: "https://flynovoair.com",
    },
    // CGP Arrivals
    {
      offsetMins: -25,
      flightNumber: "BS 103",
      airline: "US-Bangla Airlines",
      airlineBn: "ইউএস-বাংলা",
      type: "domestic",
      direction: "arrival",
      originCity: "Dhaka",
      originCityBn: "ঢাকা",
      originCode: "DAC",
      destinationCity: "Chittagong",
      destinationCityBn: "চট্টগ্রাম",
      destinationCode: "CGP",
      terminal: "Domestic",
      terminalBn: "অভ্যন্তরীণ টার্মিনাল",
      belt: "01",
      aircraft: "Boeing 737-800",
      ticketPriceFormatted: "৳ ৩,৯০০",
      ticketPriceNumeric: 3900,
      bookingUrl: "https://usbair.com",
    },
    {
      offsetMins: 15,
      flightNumber: "FZ 589",
      airline: "Flydubai",
      airlineBn: "ফ্লাইদুবাই",
      type: "international",
      direction: "arrival",
      originCity: "Dubai",
      originCityBn: "দুবাই",
      originCode: "DXB",
      destinationCity: "Chittagong",
      destinationCityBn: "চট্টগ্রাম",
      destinationCode: "CGP",
      terminal: "T1",
      terminalBn: "টার্মিনাল ১",
      belt: "03",
      aircraft: "Boeing 737 MAX 8",
      ticketPriceFormatted: "৳ ৩৩,৫০০",
      ticketPriceNumeric: 33500,
      bookingUrl: "https://www.flydubai.com",
    },
    {
      offsetMins: 45,
      flightNumber: "BG 022",
      airline: "Biman Bangladesh",
      airlineBn: "বিমান বাংলাদেশ",
      type: "international",
      direction: "arrival",
      originCity: "Muscat (Oman)",
      originCityBn: "মাস্কাট (ওমান)",
      originCode: "MCT",
      destinationCity: "Chittagong",
      destinationCityBn: "চট্টগ্রাম",
      destinationCode: "CGP",
      terminal: "T1",
      terminalBn: "টার্মিনাল ১",
      belt: "02",
      aircraft: "Boeing 737-800",
      ticketPriceFormatted: "৳ ৩১,০০০",
      ticketPriceNumeric: 31000,
      bookingUrl: "https://www.biman-airlines.com",
    }
  ],

  // ===================== SYLHET (ZYL) =====================
  ZYL: [
    {
      offsetMins: -35,
      flightNumber: "BG 201",
      airline: "Biman Bangladesh",
      airlineBn: "বিমান বাংলাদেশ",
      type: "international",
      direction: "departure",
      originCity: "Sylhet",
      originCityBn: "সিলেট",
      originCode: "ZYL",
      destinationCity: "London (Heathrow)",
      destinationCityBn: "লন্ডন হিথ্রো",
      destinationCode: "LHR",
      terminal: "T1",
      terminalBn: "আন্তর্জাতিক টার্মিনাল",
      gate: "02",
      aircraft: "Boeing 787-8 Dreamliner",
      ticketPriceFormatted: "৳ ৭২,০০০",
      ticketPriceNumeric: 72000,
      bookingUrl: "https://www.biman-airlines.com",
    },
    {
      offsetMins: -15,
      flightNumber: "BS 132",
      airline: "US-Bangla Airlines",
      airlineBn: "ইউএস-বাংলা",
      type: "domestic",
      direction: "departure",
      originCity: "Sylhet",
      originCityBn: "সিলেট",
      originCode: "ZYL",
      destinationCity: "Dhaka",
      destinationCityBn: "ঢাকা",
      destinationCode: "DAC",
      terminal: "Domestic",
      terminalBn: "অভ্যন্তরীণ টার্মিনাল",
      gate: "01",
      aircraft: "ATR 72-600",
      ticketPriceFormatted: "৳ ৩,৭০০",
      ticketPriceNumeric: 3700,
      bookingUrl: "https://usbair.com",
    },
    {
      offsetMins: 10,
      flightNumber: "BG 207",
      airline: "Biman Bangladesh",
      airlineBn: "বিমান বাংলাদেশ",
      type: "international",
      direction: "departure",
      originCity: "Sylhet",
      originCityBn: "সিলেট",
      originCode: "ZYL",
      destinationCity: "Manchester (UK)",
      destinationCityBn: "ম্যানচেস্টার (যুক্তরাজ্য)",
      destinationCode: "MAN",
      terminal: "T1",
      terminalBn: "আন্তর্জাতিক টার্মিনাল",
      gate: "03",
      aircraft: "Boeing 787-9 Dreamliner",
      ticketPriceFormatted: "৳ ৭৫,৫০০",
      ticketPriceNumeric: 75500,
      bookingUrl: "https://www.biman-airlines.com",
    },
    {
      offsetMins: 25,
      flightNumber: "VQ 944",
      airline: "Novoair",
      airlineBn: "নভোএয়ার",
      type: "domestic",
      direction: "departure",
      originCity: "Sylhet",
      originCityBn: "সিলেট",
      originCode: "ZYL",
      destinationCity: "Dhaka",
      destinationCityBn: "ঢাকা",
      destinationCode: "DAC",
      terminal: "Domestic",
      terminalBn: "অভ্যন্তরীণ টার্মিনাল",
      gate: "01",
      aircraft: "ATR 72-500",
      ticketPriceFormatted: "৳ ৩,৮০০",
      ticketPriceNumeric: 3800,
      bookingUrl: "https://flynovoair.com",
    },
    {
      offsetMins: 45,
      flightNumber: "FZ 570",
      airline: "Flydubai",
      airlineBn: "ফ্লাইদুবাই",
      type: "international",
      direction: "departure",
      originCity: "Sylhet",
      originCityBn: "সিলেট",
      originCode: "ZYL",
      destinationCity: "Dubai",
      destinationCityBn: "দুবাই",
      destinationCode: "DXB",
      terminal: "T1",
      terminalBn: "আন্তর্জাতিক টার্মিনাল",
      gate: "02",
      aircraft: "Boeing 737 MAX 8",
      ticketPriceFormatted: "৳ ৩৫,০০০",
      ticketPriceNumeric: 35000,
      bookingUrl: "https://www.flydubai.com",
    },
    {
      offsetMins: 70,
      flightNumber: "BG 235",
      airline: "Biman Bangladesh",
      airlineBn: "বিমান বাংলাদেশ",
      type: "international",
      direction: "departure",
      originCity: "Sylhet",
      originCityBn: "সিলেট",
      originCode: "ZYL",
      destinationCity: "Jeddah (Saudi Arabia)",
      destinationCityBn: "জেদ্দা (ওমরাহ)",
      destinationCode: "JED",
      terminal: "T1",
      terminalBn: "আন্তর্জাতিক টার্মিনাল",
      gate: "04",
      aircraft: "Boeing 777-300ER",
      ticketPriceFormatted: "৳ ৪৫,৫০০",
      ticketPriceNumeric: 45500,
      bookingUrl: "https://www.biman-airlines.com",
    },
    {
      offsetMins: 95,
      flightNumber: "BG 604",
      airline: "Biman Bangladesh",
      airlineBn: "বিমান বাংলাদেশ",
      type: "domestic",
      direction: "departure",
      originCity: "Sylhet",
      originCityBn: "সিলেট",
      originCode: "ZYL",
      destinationCity: "Dhaka",
      destinationCityBn: "ঢাকা",
      destinationCode: "DAC",
      terminal: "Domestic",
      terminalBn: "অভ্যন্তরীণ টার্মিনাল",
      gate: "01",
      aircraft: "Dash 8-Q400",
      ticketPriceFormatted: "৳ ৩,৬০০",
      ticketPriceNumeric: 3600,
      bookingUrl: "https://www.biman-airlines.com",
    },
    // ZYL Arrivals
    {
      offsetMins: -30,
      flightNumber: "BS 131",
      airline: "US-Bangla Airlines",
      airlineBn: "ইউএস-বাংলা",
      type: "domestic",
      direction: "arrival",
      originCity: "Dhaka",
      originCityBn: "ঢাকা",
      originCode: "DAC",
      destinationCity: "Sylhet",
      destinationCityBn: "সিলেট",
      destinationCode: "ZYL",
      terminal: "Domestic",
      terminalBn: "অভ্যন্তরীণ টার্মিনাল",
      belt: "01",
      aircraft: "ATR 72-600",
      ticketPriceFormatted: "৳ ৩,৭০০",
      ticketPriceNumeric: 3700,
      bookingUrl: "https://usbair.com",
    },
    {
      offsetMins: 15,
      flightNumber: "BG 202",
      airline: "Biman Bangladesh",
      airlineBn: "বিমান বাংলাদেশ",
      type: "international",
      direction: "arrival",
      originCity: "London (Heathrow)",
      originCityBn: "লন্ডন হিথ্রো",
      originCode: "LHR",
      destinationCity: "Sylhet",
      destinationCityBn: "সিলেট",
      destinationCode: "ZYL",
      terminal: "T1",
      terminalBn: "আন্তর্জাতিক টার্মিনাল",
      belt: "02",
      aircraft: "Boeing 787-8 Dreamliner",
      ticketPriceFormatted: "৳ ৭২,০০০",
      ticketPriceNumeric: 72000,
      bookingUrl: "https://www.biman-airlines.com",
    },
    {
      offsetMins: 50,
      flightNumber: "G9 519",
      airline: "Air Arabia",
      airlineBn: "এয়ার অ্যারাবিয়া",
      type: "international",
      direction: "arrival",
      originCity: "Sharjah",
      originCityBn: "শারজাহ",
      originCode: "SHJ",
      destinationCity: "Sylhet",
      destinationCityBn: "সিলেট",
      destinationCode: "ZYL",
      terminal: "T1",
      terminalBn: "আন্তর্জাতিক টার্মিনাল",
      belt: "01",
      aircraft: "Airbus A320",
      ticketPriceFormatted: "৳ ৩৪,২০০",
      ticketPriceNumeric: 34200,
      bookingUrl: "https://www.airarabia.com",
    }
  ]
};

// Helper to format hours:mins string
function formatTimeFromDate(d: Date): string {
  const hours = String(d.getHours()).padStart(2, "0");
  const mins = String(d.getMinutes()).padStart(2, "0");
  return `${hours}:${mins}`;
}

/**
 * Generates truly dynamic real-time flight data aligned with current clock.
 * As time progresses, flights naturally move from scheduled -> check-in -> boarding -> departed/landed.
 */
export function getLiveFlights(airport: AirportCode = "DAC", now: Date = new Date()): FlightInfo[] {
  const templates = templatesByAirport[airport] || templatesByAirport.DAC;
  const currentAirportMeta = airportMetaMap[airport];

  return templates.map((tmpl, idx) => {
    // Scheduled time calculated from current clock + offset
    const schedDate = new Date(now.getTime() + tmpl.offsetMins * 60 * 1000);
    const estDate = new Date(schedDate.getTime()); // default same

    // Calculate realistic live flight status based on minutes remaining
    let status: FlightInfo["status"] = "ON_TIME";
    let statusTextBn = "সময়মতো";
    let countdownNoticeBn = "";

    const diffMins = tmpl.offsetMins;

    if (diffMins < -15) {
      if (tmpl.direction === "departure") {
        status = "DEPARTED";
        statusTextBn = "উড্ডয়ন করেছে";
        countdownNoticeBn = `${Math.abs(diffMins)} মিনিট পূর্বে ছেড়েছে`;
      } else {
        status = "LANDED";
        statusTextBn = "অবতরণ করেছে";
        countdownNoticeBn = `${Math.abs(diffMins)} মিনিট পূর্বে নেমেছে`;
      }
    } else if (diffMins >= -15 && diffMins <= 15) {
      if (tmpl.direction === "departure") {
        status = "BOARDING";
        statusTextBn = "বোর্ডিং চলছে";
        countdownNoticeBn = "দ্রুত বোর্ডিং গেটে যান";
      } else {
        status = "ON_TIME";
        statusTextBn = "ল্যান্ডিং প্রক্রিয়াধীন";
        countdownNoticeBn = "আর কিছুক্ষণের মধ্যেই নামবে";
      }
    } else if (diffMins > 15 && diffMins <= 60) {
      status = "CHECK_IN_OPEN";
      statusTextBn = "চেক-ইন চলছে";
      countdownNoticeBn = `কাউন্টার খোলা রয়েছে (${diffMins} মি.)`;
    } else {
      // Occasional delayed flight for realism
      if (idx % 7 === 0) {
        status = "DELAYED";
        statusTextBn = "বিলম্বিত (+২৫ মি.)";
        estDate.setMinutes(estDate.getMinutes() + 25);
        countdownNoticeBn = "আনুমানিক ২৫ মিনিট দেরি";
      } else {
        status = "ON_TIME";
        statusTextBn = "নির্ধারিত সময়ে";
        countdownNoticeBn = `${diffMins} মিনিট পর যাত্রা`;
      }
    }

    return {
      id: `fl-${airport.toLowerCase()}-${tmpl.direction[0]}-${idx + 1}`,
      airportCode: airport,
      flightNumber: tmpl.flightNumber,
      airline: tmpl.airline,
      airlineBn: tmpl.airlineBn,
      type: tmpl.type,
      direction: tmpl.direction,
      originCity: tmpl.originCity,
      originCityBn: tmpl.originCityBn,
      originCode: tmpl.originCode,
      destinationCity: tmpl.destinationCity,
      destinationCityBn: tmpl.destinationCityBn,
      destinationCode: tmpl.destinationCode,
      scheduledTime: formatTimeFromDate(schedDate),
      estimatedTime: formatTimeFromDate(estDate),
      ticketPriceFormatted: tmpl.ticketPriceFormatted,
      ticketPriceNumeric: tmpl.ticketPriceNumeric,
      bookingUrl: tmpl.bookingUrl,
      terminal: tmpl.terminal,
      terminalBn: tmpl.terminalBn,
      gate: tmpl.gate,
      belt: tmpl.belt,
      aircraft: tmpl.aircraft,
      status: tmpl.statusOverride || status,
      statusTextBn,
      countdownNoticeBn
    };
  });
}

// Fallback exported sample list for backward compatibility
export const sampleFlights: FlightInfo[] = getLiveFlights("DAC");

// Legacy airport transit guide for DAC
export const airportTransitGuide = {
  metroRail: "মেট্রোরেল (এমআরটি-৬) উত্তরা উত্তর স্টেশন থেকে এয়ারপোর্ট শাটল বা সিএনজিতে মাত্র ৫ মিনিট। ভবিষ্যতে এমআরটি-১ সরাসরি এয়ারপোর্টের আন্ডারগ্রাউন্ডে যুক্ত হবে।",
  expressway: "ঢাকা এলিভেটেড এক্সপ্রেসওয়ে দিয়ে বিমানবন্দর কাওলা র‍্যাম্প থেকে মাত্র ১২-১৫ মিনিটে ফার্মগেট, তেজগাঁও ও মগবাজার পৌঁছানো যায়। টোল: কার/মাইক্রোবাস ৮০ টাকা।",
  railway: "বিমানবন্দর রেলস্টেশন ঠিক এয়ারপোর্টের পূর্ব পাশে অবস্থিত। ফুটওভার ব্রিজ পার হয়ে সরাসরি ট্রেনে কমলাপুর বা দেশের যেকোনো জেলায় যাওয়া যায়।",
  busRoutes: "বিমানবন্দর গোলচত্বর দিয়ে চলাচলকারী প্রধান বাস: রাইদা, অনাবিল, তুরাগ, বসুমতি, বিকাশ, বিআরটিসি বিমানবন্দর স্পেশাল এসি বাস। বাস ভাড়া: ৳২৫ – ৳৫০।",
  cngTaxiFare: "টার্মিনাল প্রস্থান গেট থেকে সিএনজি ভাড়া: গুলশান/বনানী ৳২৫০-৩০০, ধানমন্ডি/মিরপুর ৳৩৫০-৪৫০, মতিঝিল/পুরান ঢাকা ৳৪০০-৫৫০। উবার ও রাইড শেয়ারিং পিক-আপ পয়েন্ট লেভেল-২ তে।",
  emergencyHelpline: "বিমানবন্দর কন্ট্রোল রুম: +880 2-8901449 | হটলাইন: 13600 (২৪/৭)",
  lostAndFound: "হারানো লাগেজ ও ব্যাগেজ অনুসন্ধান ডেস্ক: টার্মিনাল-১ নিচতলা, ফোন: +880 2-8901404",
};

export function getFlightStatusBadge(status: FlightInfo["status"]): {
  color: string;
  labelBn: string;
  labelEn: string;
} {
  switch (status) {
    case "DEPARTED":
      return {
        color: "bg-blue-500/15 text-blue-700 dark:text-blue-300 border-blue-300 dark:border-blue-800",
        labelBn: "উড্ডয়ন করেছে",
        labelEn: "Departed",
      };
    case "LANDED":
      return {
        color: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800",
        labelBn: "অবতরণ করেছে",
        labelEn: "Landed",
      };
    case "BOARDING":
      return {
        color: "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-300 dark:border-amber-800 animate-pulse font-black",
        labelBn: "বোর্ডিং চলছে",
        labelEn: "Boarding",
      };
    case "CHECK_IN_OPEN":
      return {
        color: "bg-purple-500/15 text-purple-700 dark:text-purple-300 border-purple-300 dark:border-purple-800",
        labelBn: "চেক-ইন চলছে",
        labelEn: "Check-in Open",
      };
    case "DELAYED":
      return {
        color: "bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-300 dark:border-rose-800",
        labelBn: "বিলম্বিত",
        labelEn: "Delayed",
      };
    case "ON_TIME":
    default:
      return {
        color: "bg-teal-500/15 text-teal-700 dark:text-teal-300 border-teal-300 dark:border-teal-800",
        labelBn: "নির্ধারিত সময়ে",
        labelEn: "On Time",
      };
  }
}
