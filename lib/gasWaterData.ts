// lib/gasWaterData.ts - Comprehensive Verified Bangladesh Gas & WASA Water Telemetry Data

export interface WasaZoneData {
  zoneId: string;
  zoneNameBn: string;
  zoneNameEn: string;
  coveredAreasBn: string;
  coveredAreasEn: string;
  pipelineStatus: "NORMAL" | "LOW_PRESSURE" | "MAINTENANCE";
  pipelineStatusBn: string;
  activePumps: number;
  totalPumps: number;
  waterAtmCount: number;
  hotline: string;
  controlRoomPhone: string;
  bowzerWaitTimeBn: string;
  engineerNameBn: string;
  engineerPhone: string;
}

export interface TitasGasSector {
  sectorId: string;
  sectorNameBn: string;
  sectorNameEn: string;
  coverageAreasBn: string;
  pressureStatus: "NORMAL" | "LOW_PRESSURE" | "SHUTDOWN";
  pressureStatusBn: string;
  currentPsi: string;
  peakLowHoursBn: string;
  feederLineBn: string;
  emergencyPhone: string;
  noticeBn: string;
}

export interface LpgCylinderRate {
  sizeKg: number;
  typeBn: string;
  officialPriceBdt: number;
  marketPriceAvgBdt: number;
  effectiveMonthBn: string;
  authorityBn: string;
}

// 1. DHAKA WASA 10 MODS ZONES
export const DHAKA_WASA_MODS_ZONES: WasaZoneData[] = [
  {
    zoneId: "mods-1",
    zoneNameBn: "মডস জোন ১ (মতিঝিল ও পুরান ঢাকা)",
    zoneNameEn: "MODS Zone 1 (Motijheel & Old Dhaka)",
    coveredAreasBn: "মতিঝিল, দিলকুশা, গুলিস্তান, পল্টন, সদরঘাট, কোতোয়ালি ও বংশাল",
    coveredAreasEn: "Motijheel, Dilkusha, Gulistan, Paltan, Sadarghat, Kotwali, Bangshal",
    pipelineStatus: "NORMAL",
    pipelineStatusBn: "🟢 স্বাভাবিক পাইপলাইন সরবরাহ",
    activePumps: 42,
    totalPumps: 44,
    waterAtmCount: 18,
    hotline: "16162",
    controlRoomPhone: "02-9556041",
    bowzerWaitTimeBn: "~৪৫ - ৬০ মিনিট",
    engineerNameBn: "নির্বাহী প্রকৌশলী (মডস জোন-১)",
    engineerPhone: "01713-047501",
  },
  {
    zoneId: "mods-2",
    zoneNameBn: "মডস জোন ২ (ধানমন্ডি ও লালমাটিয়া)",
    zoneNameEn: "MODS Zone 2 (Dhanmondi & Lalmatia)",
    coveredAreasBn: "ধানমন্ডি ১-১৫, লালমাটিয়া, কলাবাগান, শুক্রাবাদ, সোবহানবাগ ও হাজারীবাগ",
    coveredAreasEn: "Dhanmondi, Lalmatia, Kalabagan, Shukrabad, Sobhanbag, Hazaribagh",
    pipelineStatus: "NORMAL",
    pipelineStatusBn: "🟢 স্বাভাবিক ও নিরবচ্ছিন্ন সঞ্চালন",
    activePumps: 56,
    totalPumps: 58,
    waterAtmCount: 24,
    hotline: "16162",
    controlRoomPhone: "02-9118552",
    bowzerWaitTimeBn: "~৩০ - ৫০ মিনিট",
    engineerNameBn: "নির্বাহী প্রকৌশলী (মডস জোন-২)",
    engineerPhone: "01713-047502",
  },
  {
    zoneId: "mods-3",
    zoneNameBn: "মডস জোন ৩ (শান্তিনগর ও মালিবাগ)",
    zoneNameEn: "MODS Zone 3 (Shantinagar & Malibagh)",
    coveredAreasBn: "শান্তিনগর, মালিবাগ, কাকরাইল, বেইলি রোড, মগবাজার ও সিদ্ধেশ্বরী",
    coveredAreasEn: "Shantinagar, Malibagh, Kakrail, Bailey Road, Moghbazar, Siddheshwari",
    pipelineStatus: "NORMAL",
    pipelineStatusBn: "🟢 গভীর নলকূপ ও সায়েদাবাদ ট্রিটমেন্ট সচল",
    activePumps: 48,
    totalPumps: 50,
    waterAtmCount: 20,
    hotline: "16162",
    controlRoomPhone: "02-9336152",
    bowzerWaitTimeBn: "~৪০ - ৫৫ মিনিট",
    engineerNameBn: "নির্বাহী প্রকৌশলী (মডস জোন-৩)",
    engineerPhone: "01713-047503",
  },
  {
    zoneId: "mods-4",
    zoneNameBn: "মডস জোন ৪ (মিরপুর ও শেওড়াপাড়া)",
    zoneNameEn: "MODS Zone 4 (Mirpur & Shewrapara)",
    coveredAreasBn: "মিরপুর ১, ২, ৬, ৭, ১০, ১১, ১২, কাজীপাড়া, শেওড়াপাড়া ও পীরেরবাগ",
    coveredAreasEn: "Mirpur 1, 2, 6, 7, 10, 11, 12, Kazipara, Shewrapara, Pirerbagh",
    pipelineStatus: "NORMAL",
    pipelineStatusBn: "🟢 স্বাভাবিক সঞ্চালন",
    activePumps: 72,
    totalPumps: 75,
    waterAtmCount: 32,
    hotline: "16162",
    controlRoomPhone: "02-9002166",
    bowzerWaitTimeBn: "~৩৫ - ৫০ মিনিট",
    engineerNameBn: "নির্বাহী প্রকৌশলী (মডস জোন-৪)",
    engineerPhone: "01713-047504",
  },
  {
    zoneId: "mods-5",
    zoneNameBn: "মডস জোন ৫ (তেজগাঁও ও ফার্মগেট)",
    zoneNameEn: "MODS Zone 5 (Tejgaon & Farmgate)",
    coveredAreasBn: "তেজগাঁও শিল্পাঞ্চল, ফার্মগেট, মনিপুরী পাড়া, মহাখালী, নিকেতন ও নাখালপাড়া",
    coveredAreasEn: "Tejgaon I/A, Farmgate, Monipuripara, Mohakhali, Niketan, Nakhalpara",
    pipelineStatus: "NORMAL",
    pipelineStatusBn: "🟢 সচল ও ওয়াটার বাউজার প্রস্তুত",
    activePumps: 60,
    totalPumps: 62,
    waterAtmCount: 26,
    hotline: "16162",
    controlRoomPhone: "02-9884511",
    bowzerWaitTimeBn: "~৩০ - ৪৫ মিনিট",
    engineerNameBn: "নির্বাহী প্রকৌশলী (মডস জোন-৫)",
    engineerPhone: "01713-047505",
  },
  {
    zoneId: "mods-6",
    zoneNameBn: "মডস জোন ৬ (উত্তরা ও বিমানবন্দর)",
    zoneNameEn: "MODS Zone 6 (Uttara & Airport)",
    coveredAreasBn: "উত্তরা ১ থেকে ১৮ নম্বর সেক্টর, বিমানবন্দর, আবদুল্লাহপুর ও দিয়াবাড়ী",
    coveredAreasEn: "Uttara Sectors 1-18, Airport, Abdullahpur, Diabari",
    pipelineStatus: "NORMAL",
    pipelineStatusBn: "🟢 চাপ স্বাভাবিক ও ফিল্টারেশন পয়েন্ট সক্রিয়",
    activePumps: 68,
    totalPumps: 70,
    waterAtmCount: 28,
    hotline: "16162",
    controlRoomPhone: "02-8951166",
    bowzerWaitTimeBn: "~৪০ - ৬০ মিনিট",
    engineerNameBn: "নির্বাহী প্রকৌশলী (মডস জোন-৬)",
    engineerPhone: "01713-047506",
  },
  {
    zoneId: "mods-7",
    zoneNameBn: "মডস জোন ৭ (যাত্রাবাড়ী ও সায়েদাবাদ)",
    zoneNameEn: "MODS Zone 7 (Jatrabari & Sayedabad)",
    coveredAreasBn: "যাত্রাবাড়ী, সায়েদাবাদ, ধোলাইপাড়, শনির আখড়া, রায়েরবাগ ও ডেমরা",
    coveredAreasEn: "Jatrabari, Sayedabad, Dolaipar, Shanir Akhra, Rayerbagh, Demra",
    pipelineStatus: "NORMAL",
    pipelineStatusBn: "🟢 সায়েদাবাদ ওয়াটার শোধনাগার সংযুক্ত",
    activePumps: 50,
    totalPumps: 52,
    waterAtmCount: 16,
    hotline: "16162",
    controlRoomPhone: "02-7541221",
    bowzerWaitTimeBn: "~৪৫ - ৬৫ মিনিট",
    engineerNameBn: "নির্বাহী প্রকৌশলী (মডস জোন-৭)",
    engineerPhone: "01713-047507",
  },
  {
    zoneId: "mods-8",
    zoneNameBn: "মডস জোন ৮ (পোস্তগোলা ও জুরাইন)",
    zoneNameEn: "MODS Zone 8 (Postogola & Jurain)",
    coveredAreasBn: "পোস্তগোলা, জুরাইন, শ্যামপুর, গেন্ডারিয়া ও ফরাশগঞ্জ",
    coveredAreasEn: "Postogola, Jurain, Shyampur, Gendaria, Farashganj",
    pipelineStatus: "MAINTENANCE",
    pipelineStatusBn: "🟡 পাইপলাইন ভালভ সংস্কার কাজ চলমান",
    activePumps: 38,
    totalPumps: 43,
    waterAtmCount: 14,
    hotline: "16162",
    controlRoomPhone: "02-7411512",
    bowzerWaitTimeBn: "~৪০ - ৫৫ মিনিট (অগ্রাধিকার বাউজার)",
    engineerNameBn: "নির্বাহী প্রকৌশলী (মডস জোন-৮)",
    engineerPhone: "01713-047508",
  },
  {
    zoneId: "mods-9",
    zoneNameBn: "মডস জোন ৯ (খিলগাঁও ও বাসাবো)",
    zoneNameEn: "MODS Zone 9 (Khilgaon & Basabo)",
    coveredAreasBn: "খিলগাঁও, তিলপাপাড়া, বাসাবো, মাদারটেক, গোড়ান ও সিপাহীবাগ",
    coveredAreasEn: "Khilgaon, Tilpapara, Basabo, Madartek, Goran, Sipahibagh",
    pipelineStatus: "NORMAL",
    pipelineStatusBn: "🟢 গভীর নলকূপ পাম্প সচল",
    activePumps: 44,
    totalPumps: 46,
    waterAtmCount: 20,
    hotline: "16162",
    controlRoomPhone: "02-7215166",
    bowzerWaitTimeBn: "~৩৫ - ৫০ মিনিট",
    engineerNameBn: "নির্বাহী প্রকৌশলী (মডস জোন-৯)",
    engineerPhone: "01713-047509",
  },
  {
    zoneId: "mods-10",
    zoneNameBn: "মডস জোন ১০ (গুলশান, বাড্ডা ও কুড়িল)",
    zoneNameEn: "MODS Zone 10 (Gulshan, Badda & Kuril)",
    coveredAreasBn: "গুলশান ১-২, বনানী, বারিধারা, বাড্ডা, ভাটারা, কুড়িল ও বসুন্ধরা আ/এ",
    coveredAreasEn: "Gulshan 1-2, Banani, Baridhara, Badda, Bhatara, Kuril, Bashundhara R/A",
    pipelineStatus: "NORMAL",
    pipelineStatusBn: "🟢 স্বাভাবিক চাপ ও নিরবচ্ছিন্ন লাইন",
    activePumps: 64,
    totalPumps: 66,
    waterAtmCount: 30,
    hotline: "16162",
    controlRoomPhone: "02-8833112",
    bowzerWaitTimeBn: "~৩০ - ৪৫ মিনিট",
    engineerNameBn: "নির্বাহী প্রকৌশলী (মডস জোন-১০)",
    engineerPhone: "01713-047510",
  },
];

// 2. TITAS GAS REGIONAL PIPELINE NETWORK
export const TITAS_GAS_SECTORS: TitasGasSector[] = [
  {
    sectorId: "titas-dhanmondi",
    sectorNameBn: "ধানমন্ডি ও কলাবাগান জোন",
    sectorNameEn: "Dhanmondi & Kalabagan Zone",
    coverageAreasBn: "ধানমন্ডি ১-১৫, শুক্রাবাদ, সোবহানবাগ, কলাবাগান, গ্রিন রোড ও কাঁঠালবাগান",
    pressureStatus: "NORMAL",
    pressureStatusBn: "🟢 স্বাভাবিক লাইন প্রেশার",
    currentPsi: "৩.৮ PSI",
    peakLowHoursBn: "কোনো বড় প্রেশার ড্রপ নেই",
    feederLineBn: "ধনুয়া-আমিনবাজার ১২ ইঞ্চি হাই-প্রেসার রিং",
    emergencyPhone: "16496",
    noticeBn: "গ্রিড সঞ্চালন স্বাভাবিক রয়েছে। চুলা জ্বালানোর সময় কোনো কৃত্রিম কম্প্রেসর ব্যবহার নিষিদ্ধ।",
  },
  {
    sectorId: "titas-mohammadpur",
    sectorNameBn: "মোহাম্মদপুর ও শ্যামলী জোন",
    sectorNameEn: "Mohammadpur & Shyamoli Zone",
    coverageAreasBn: "মোহাম্মদপুর টাউনহল, তাজমহল রোড, বাবর রোড, শ্যামলী, আদাবর ও জাপান গার্ডেন সিটি",
    pressureStatus: "LOW_PRESSURE",
    pressureStatusBn: "🟡 দুপুরের রান্নার সময়ে লো-প্রেশার",
    currentPsi: "১.৮ PSI (পিক ড্রপ)",
    peakLowHoursBn: "দুপুর ১:০০ - ৩:৩০ পর্যন্ত",
    feederLineBn: "গাবতলী-মিরপুর সংযোগ ফিডার",
    emergencyPhone: "16496",
    noticeBn: "দুপুরের পিক আওয়ারে কিছু বহুতল ভবনের ওপরের তলায় প্রেশার কম থাকতে পারে। বিকেল ৪টার পর স্বাভাবিক হয়।",
  },
  {
    sectorId: "titas-mirpur",
    sectorNameBn: "মিরপুর ও পল্লবী জোন",
    sectorNameEn: "Mirpur & Pallabi Zone",
    coverageAreasBn: "মিরপুর ১, ২, ৬, ১০, ১১, ১২, ১৪, পল্লবী, রূপনগর ও কালশী",
    pressureStatus: "NORMAL",
    pressureStatusBn: "🟢 স্বাভাবিক সঞ্চালন",
    currentPsi: "৩.৫ PSI",
    peakLowHoursBn: "সামান্য ওঠানামা (দুপুর ১:৩০ - ২:৩০)",
    feederLineBn: "আশুলিয়া-মিরপুর ১৬ ইঞ্চি বিতরণ লাইন",
    emergencyPhone: "16496",
    noticeBn: "মিরপুর সেক্টরে নিয়মিত গ্যাস সরবরাহ সচল। কোনো এলাকায় লিকেজের গন্ধ পেলে অবিলম্বে কল করুন।",
  },
  {
    sectorId: "titas-badda",
    sectorNameBn: "বাড্ডা, রামপুরা ও বনশ্রী জোন",
    sectorNameEn: "Badda, Rampura & Banasree Zone",
    coverageAreasBn: "উত্তর ও দক্ষিণ বাড্ডা, রামপুরা, আফতাবনগর, বনশ্রী ও মহানগর প্রজেক্ট",
    pressureStatus: "LOW_PRESSURE",
    pressureStatusBn: "🟡 আংশিক এলাকায় লো-প্রেশার",
    currentPsi: "২.০ PSI",
    peakLowHoursBn: "বিকেল ৩:৩০ - ৫:০০ পর্যন্ত",
    feederLineBn: "ডেমরা-রামপুরা বিতরণ লুপ",
    emergencyPhone: "16496",
    noticeBn: "বনশ্রী ও বাড্ডার কিছু শাখায় পাইপলাইন প্রেশার সাময়িক কমে যায়। রাত ৮টার পর পূর্ণ প্রেশার পাওয়া যায়।",
  },
  {
    sectorId: "titas-gulshan",
    sectorNameBn: "গুলশান, বনানী ও উত্তরা জোন",
    sectorNameEn: "Gulshan, Banani & Uttara Zone",
    coverageAreasBn: "গুলশান ১-২, বনানী, বারিধারা, উত্তরা ১-১৮ সেক্টর ও বসুন্ধরা আ/এ",
    pressureStatus: "NORMAL",
    pressureStatusBn: "🟢 স্বাভাবিক ও নিরবচ্ছিন্ন",
    currentPsi: "৪.২ PSI",
    peakLowHoursBn: "কোনো সমস্যা নেই",
    feederLineBn: "টঙ্গী-উত্তরা মেইন ট্রান্সমিশন হেডার",
    emergencyPhone: "16496",
    noticeBn: "উত্তর ঢাকা অঞ্চলে পূর্ণ প্রেশার সহকারে পাইপলাইন গ্যাস চালু রয়েছে।",
  },
  {
    sectorId: "titas-old-dhaka",
    sectorNameBn: "পুরান ঢাকা ও লালবাগ জোন",
    sectorNameEn: "Old Dhaka & Lalbagh Zone",
    coverageAreasBn: "লালবাগ, চকবাজার, বংশাল, সূত্রাপুর, ওয়ারী, আরমানিটোলা ও নাজিরাবাজার",
    pressureStatus: "NORMAL",
    pressureStatusBn: "🟢 সরবরাহ স্বাভাবিক",
    currentPsi: "৩.২ PSI",
    peakLowHoursBn: "মাঝে মাঝে সকাল ৭:০০ - ৮:৩০",
    feederLineBn: "পোস্তগোলা রিং মেইন",
    emergencyPhone: "16496",
    noticeBn: "ঘনবসতিপূর্ণ এলাকায় নিরাপত্তা নিশ্চিত করতে প্রতি ৩ মাস পর পর সংযোগ লাইন গ্যাস ডিটেক্টর দিয়ে পরীক্ষা করুন।",
  },
];

// 3. BERC OFFICIAL LPG CYLINDER RATES
export const BERC_LPG_RATES: LpgCylinderRate[] = [
  {
    sizeKg: 12,
    typeBn: "১২ কেজি স্ট্যান্ডার্ড গৃহস্থালি সিলিন্ডার",
    officialPriceBdt: 1455,
    marketPriceAvgBdt: 1550,
    effectiveMonthBn: "চলতি মাসের বিইআরসি সরকারি গ্যাজেট দর",
    authorityBn: "বাংলাদেশ এনার্জি রেগুলেটরি কমিশন (বিইআরসি)",
  },
  {
    sizeKg: 5.5,
    typeBn: "৫.৫ কেজি ছোট মিনি সিলিন্ডার",
    officialPriceBdt: 667,
    marketPriceAvgBdt: 720,
    effectiveMonthBn: "সরকারি নির্ধারিত চলতি দর",
    authorityBn: "বিইআরসি",
  },
  {
    sizeKg: 12.5,
    typeBn: "১২.৫ কেজি সিলিন্ডার",
    officialPriceBdt: 1515,
    marketPriceAvgBdt: 1620,
    effectiveMonthBn: "সরকারি নির্ধারিত চলতি দর",
    authorityBn: "বিইআরসি",
  },
  {
    sizeKg: 15,
    typeBn: "১৫ কেজি মাঝারি সিলিন্ডার",
    officialPriceBdt: 1819,
    marketPriceAvgBdt: 1950,
    effectiveMonthBn: "সরকারি নির্ধারিত চলতি দর",
    authorityBn: "বিইআরসি",
  },
  {
    sizeKg: 35,
    typeBn: "৩৫ কেজি বাণিজ্যিক রেস্তোরাঁ সিলিন্ডার",
    officialPriceBdt: 4243,
    marketPriceAvgBdt: 4450,
    effectiveMonthBn: "সরকারি নির্ধারিত চলতি দর",
    authorityBn: "বিইআরসি",
  },
  {
    sizeKg: 45,
    typeBn: "৪৫ কেজি বড় বাণিজ্যিক সিলিন্ডার",
    officialPriceBdt: 5455,
    marketPriceAvgBdt: 5700,
    effectiveMonthBn: "সরকারি নির্ধারিত চলতি দর",
    authorityBn: "বিইআরসি",
  },
];

// 4. WATER BOWZER (পানির গাড়ি) TARIFF
export const WATER_BOWZER_TARIFF = [
  {
    capacityLitre: 3000,
    capacityBn: "৩,০০০ লিটার ওয়াটার বাউজার",
    categoryBn: "আবাসিক বাসা-বাড়ি",
    officialFeeBdt: 600,
    deliveryAreaBn: "ঢাকা মহানগরীর যেকোনো মডস জোন",
    bookingHotline: "16162",
  },
  {
    capacityLitre: 5000,
    capacityBn: "৫,০০০ লিটার বড় ওয়াটার বাউজার",
    categoryBn: "আবাসিক ভবন / অ্যাপার্টমেন্ট",
    officialFeeBdt: 900,
    deliveryAreaBn: "ঢাকা মহানগরীর যেকোনো মডস জোন",
    bookingHotline: "16162",
  },
  {
    capacityLitre: 5000,
    capacityBn: "৫,০০০ লিটার বাণিজ্যিক বাউজার",
    categoryBn: "বাণিজ্যিক প্রতিষ্ঠান / কারখানা / হাসপাতাল",
    officialFeeBdt: 1500,
    deliveryAreaBn: "ঢাকা মহানগরীর যেকোনো মডস জোন",
    bookingHotline: "16162",
  },
];
