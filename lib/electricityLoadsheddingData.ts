// lib/electricityLoadsheddingData.ts - Bangladesh Power Grid, Live Loadshedding Engine & Outage Radar

export interface AreaOutageSchedule {
  id: string;
  distributorId: "DESCO" | "DPDC" | "NESCO" | "WZPDCL" | "BREB";
  distributorNameBn: string;
  distributorNameEn: string;
  areaNameBn: string;
  areaNameEn: string;
  divisionBn: string;
  divisionEn: string;
  districtBn: string;
  substationOrFeederBn: string;
  currentLiveStatus: "স্বাভাবিক বিদ্যুৎ সরবরাহ" | "শিডিউল রক্ষণাবেক্ষণ" | "লোডশেডিং চলছে" | "জরুরি গ্রিড মেরামত";
  currentLiveStatusEn: "Normal Supply" | "Scheduled Maintenance" | "Active Loadshedding" | "Emergency Grid Repair";
  statusBadgeColor: string;
  scheduledOutageHoursBn: string;
  scheduledOutageHoursEn: string;
  outageReasonBn: string;
  outageReasonEn: string;
  estimatedRestorationTimeBn: string;
  estimatedRestorationTimeEn: string;
  voltageRatedBn: string;
  activeNoticeBn: string;
  complaintHotline: string;
  whatsappHelpline?: string;
  lastUpdatedTimeStr: string;
  isOutageNow: boolean;
}

export interface DistributorMeta {
  id: "DESCO" | "DPDC" | "NESCO" | "WZPDCL" | "BREB";
  nameBn: string;
  nameEn: string;
  coverageAreaBn: string;
  coverageAreaEn: string;
  hotlineShort: string;
  website: string;
  logoEmoji: string;
}

export interface NationalGridStatus {
  totalPeakDemandMW: number;
  totalGenerationMW: number;
  netDeficitSurplusMW: number;
  gridFrequencyHz: number;
  gridHealthBn: "স্থিতিশীল (Stable)" | "পিক আওয়ার লোড ব্যবস্থাপনামূলক বিভ্রাট" | "জরুরি ভারসাম্য রক্ষা";
  gridHealthEn: "Stable Grid" | "Peak Load Management Shedding" | "Emergency Load Balancing";
  gridHealthColor: string;
  activeOutageAreasCount: number;
  fuelSituationBn: string;
  fuelSituationEn: string;
  bstTimeStr: string;
}

export const POWER_DISTRIBUTORS: DistributorMeta[] = [
  {
    id: "DESCO",
    nameBn: "ডেসকো (ঢাকা ইলেকট্রিক সাপ্লাই কোম্পানি)",
    nameEn: "DESCO (Dhaka Electric Supply)",
    coverageAreaBn: "মিরপুর, উত্তরা, গুলশান, বনানী, বারিধারা, বাড্ডা, টঙ্গী",
    coverageAreaEn: "Mirpur, Uttara, Gulshan, Banani, Baridhara, Badda, Tongi",
    hotlineShort: "16120",
    website: "https://www.desco.org.bd",
    logoEmoji: "⚡",
  },
  {
    id: "DPDC",
    nameBn: "ডিপিডিসি (ঢাকা পাওয়ার ডিস্ট্রিবিউশন কোম্পানি)",
    nameEn: "DPDC (Dhaka Power Distribution)",
    coverageAreaBn: "ধানমন্ডি, মোহাম্মদপুর, ফার্মগেট, মতিঝিল, পুরান ঢাকা, নারায়ণগঞ্জ",
    coverageAreaEn: "Dhanmondi, Mohammadpur, Farmgate, Motijheel, Old Dhaka, Narayanganj",
    hotlineShort: "16116",
    website: "https://www.dpdc.org.bd",
    logoEmoji: "💡",
  },
  {
    id: "NESCO",
    nameBn: "নেসকো (নর্দান ইলেকট্রিসিটি সাপ্লাই কোম্পানি)",
    nameEn: "NESCO (Northern Electricity Supply)",
    coverageAreaBn: "রাজশাহী ও রংপুর বিভাগ এবং উত্তরবঙ্গের শহরসমূহ",
    coverageAreaEn: "Rajshahi & Rangpur Divisions and North Bengal urban centers",
    hotlineShort: "16616",
    website: "https://www.nesco.gov.bd",
    logoEmoji: "🔌",
  },
  {
    id: "WZPDCL",
    nameBn: "ওজোপাডিকো (ওয়েস্ট জোন পাওয়ার ডিস্ট্রিবিউশন)",
    nameEn: "WZPDCL (West Zone Power)",
    coverageAreaBn: "খুলনা, বরিশাল ও দক্ষিণ-পশ্চিমের ২১ জেলা",
    coverageAreaEn: "Khulna, Barishal & 21 South-Western Districts",
    hotlineShort: "16117",
    website: "https://www.wzpdcl.gov.bd",
    logoEmoji: "🔆",
  },
  {
    id: "BREB",
    nameBn: "বাংলাদেশ পল্লী বিদ্যুতায়ন বোর্ড (আরইবি)",
    nameEn: "BREB (Palli Bidyut Board)",
    coverageAreaBn: "সমগ্র বাংলাদেশের গ্রামীণ উপজেলা ও শিল্প এলাকা (৮০টি সমিতি)",
    coverageAreaEn: "Rural upazilas & industrial zones across all 64 districts (80 PBS)",
    hotlineShort: "16999",
    website: "https://www.reb.gov.bd",
    logoEmoji: "🌾",
  },
];

// Helper to get Bangladesh Standard Time (BST = UTC+6)
export function getBstDate(inputDate?: Date): Date {
  const d = inputDate || new Date();
  const utc = d.getTime() + d.getTimezoneOffset() * 60000;
  return new Date(utc + 6 * 3600000);
}

// -----------------------------------------------------------------------------
// NATIONAL POWER GRID LIVE STATUS ENGINE
// Simulates realistic BPDB & PGCB power generation, demand, and grid frequency
// -----------------------------------------------------------------------------
export function getNationalGridStatus(customDate?: Date): NationalGridStatus {
  const bst = getBstDate(customDate);
  const hour = bst.getHours();
  const minute = bst.getMinutes();

  // Time format
  const h12 = hour % 12 || 12;
  const ampm = hour >= 12 ? "PM" : "AM";
  const pad = (n: number) => (n < 10 ? "0" + n : String(n));
  const bstTimeStr = `${pad(h12)}:${pad(minute)} ${ampm} BST`;

  let totalDemand = 13800;
  let totalGeneration = 13900;
  let deficit = 0;
  let frequency = 50.01;
  let healthBn: NationalGridStatus["gridHealthBn"] = "স্থিতিশীল (Stable)";
  let healthEn: NationalGridStatus["gridHealthEn"] = "Stable Grid";
  let healthColor = "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-300 dark:border-emerald-800";
  let activeOutages = 2;
  let fuelSituationBn = "গ্যাসভিত্তিক ও কয়লাভিত্তিক প্রধান পাওয়ার প্ল্যান্টগুলো স্বাভাবিক উৎপাদনে রয়েছে।";
  let fuelSituationEn = "Major gas-fired and coal-fired power plants running at scheduled generation capacity.";

  // Evening Peak (17:30 - 23:00) -> Highest loadshedding probability in rural grids
  if (hour >= 18 && hour <= 22) {
    totalDemand = 15450 + (minute % 15) * 18;
    totalGeneration = 14380 + (minute % 10) * 12;
    deficit = totalDemand - totalGeneration;
    frequency = 49.92 + (minute % 7) * 0.02;
    healthBn = "পিক আওয়ার লোড ব্যবস্থাপনামূলক বিভ্রাট";
    healthEn = "Peak Load Management Shedding";
    healthColor = "bg-rose-500/15 text-rose-700 dark:text-rose-400 border-rose-300 dark:border-rose-800";
    activeOutages = 7;
    fuelSituationBn = "পিক আওয়ারের অতিরিক্ত চাহিদায় গ্রিড ফ্রিকোয়েন্সি ঠিক রাখতে পল্লী বিদ্যুৎ এলাকায় পর্যায়ক্রমিক রোস্টার লোডশেডিং চলছে।";
    fuelSituationEn = "Rotational loadshedding active in rural feeders to maintain 50Hz grid frequency during evening peak.";
  } else if (hour >= 12 && hour < 17) {
    // Afternoon Peak (Commercial & AC Cooling demand)
    totalDemand = 14100 + (minute % 20) * 15;
    totalGeneration = 13750 + (minute % 12) * 14;
    deficit = Math.max(0, totalDemand - totalGeneration);
    frequency = 49.97;
    healthBn = "পিক আওয়ার লোড ব্যবস্থাপনামূলক বিভ্রাট";
    healthEn = "Peak Load Management Shedding";
    healthColor = "bg-amber-500/15 text-amber-700 dark:text-amber-400 border-amber-300 dark:border-amber-800";
    activeOutages = 4;
    fuelSituationBn = "দিনের তীব্র গরমে কুলিং লোড বেশি থাকায় কিছু এলাকায় ৩৩ কেভি ফিডারে নিয়মিত রোস্টার চলছে।";
    fuelSituationEn = "High mid-day cooling demand; selective rotational shedding in overloaded 33kV distribution lines.";
  } else if (hour >= 23 || hour < 6) {
    // Late Night / Off Peak (Low demand)
    totalDemand = 9600;
    totalGeneration = 9850;
    deficit = 0;
    frequency = 50.04;
    healthBn = "স্থিতিশীল (Stable)";
    healthEn = "Stable Grid";
    healthColor = "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-300 dark:border-emerald-800";
    activeOutages = 1;
    fuelSituationBn = "রাত্রিকালীন জাতীয় গ্রিড লোড স্বাভাবিক। সরবরাহ ঘাটতি শূন্য মেগাওয়াট।";
    fuelSituationEn = "Night grid load low and fully balanced. Net national deficit 0 MW.";
  } else {
    // Morning Transition (06:00 - 11:59)
    totalDemand = 12400 + (minute % 25) * 20;
    totalGeneration = 12600 + (minute % 20) * 15;
    deficit = 0;
    frequency = 50.02;
    healthBn = "স্থিতিশীল (Stable)";
    healthEn = "Stable Grid";
    healthColor = "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-300 dark:border-emerald-800";
    activeOutages = 2;
    fuelSituationBn = "জাতীয় গ্রিড ফ্রিকোয়েন্সি ৫০ Hz এ স্থিতিশীল রয়েছে। কোনো জরুরি বিপর্যয় নেই।";
    fuelSituationEn = "National grid frequency stable at 50 Hz. Normal distribution flow.";
  }

  return {
    totalPeakDemandMW: totalDemand,
    totalGenerationMW: totalGeneration,
    netDeficitSurplusMW: deficit > 0 ? -deficit : totalGeneration - totalDemand,
    gridFrequencyHz: Number(frequency.toFixed(2)),
    gridHealthBn: healthBn,
    gridHealthEn: healthEn,
    gridHealthColor: healthColor,
    activeOutageAreasCount: activeOutages,
    fuelSituationBn,
    fuelSituationEn,
    bstTimeStr,
  };
}

// -----------------------------------------------------------------------------
// DYNAMIC AREA-WISE LOADSHEDDING & FEEDER OUTAGE ENGINE
// Solves: "Where loadshedding is actually happening, and where it isn't!"
// -----------------------------------------------------------------------------
interface AreaConfig {
  id: string;
  distributorId: "DESCO" | "DPDC" | "NESCO" | "WZPDCL" | "BREB";
  distributorNameBn: string;
  distributorNameEn: string;
  areaNameBn: string;
  areaNameEn: string;
  divisionBn: string;
  divisionEn: string;
  districtBn: string;
  substationOrFeederBn: string;
  voltageRatedBn: string;
  complaintHotline: string;
  whatsappHelpline?: string;
  // Outage schedule profile: [isPeakSensitive, isRuralVulnerable, scheduledMaintenanceSlot]
  isPeakSensitive: boolean;
  isRuralVulnerable: boolean;
  maintenanceNoticeSlot?: { startHour: number; endHour: number; reasonBn: string; reasonEn: string };
}

const MASTER_AREA_CONFIGS: AreaConfig[] = [
  // 1. BREB / Palli Bidyut Mymensingh (Frequently experiences loadshedding during evening peak)
  {
    id: "outage-reb-mymensingh-fulpur",
    distributorId: "BREB",
    distributorNameBn: "ময়মনসিংহ পল্লী বিদ্যুৎ সমিতি-২",
    distributorNameEn: "Mymensingh Palli Bidyut Samiti-2",
    areaNameBn: "ফুলপুর, তারাকান্দা ও হালুয়াঘাট উপজেলা",
    areaNameEn: "Phulpur, Tarakanda & Haluaghat Upazilas",
    divisionBn: "ময়মনসিংহ",
    divisionEn: "Mymensingh",
    districtBn: "ময়মনসিংহ",
    substationOrFeederBn: "ফুলপুর ৩৩/১১ কেভি সাবস্টেশন - ফিডার নং ০৩",
    voltageRatedBn: "২২০V (পিক টাইমে ১৯৫V-এ ড্রপ)",
    complaintHotline: "16999",
    whatsappHelpline: "01769-400101",
    isPeakSensitive: true,
    isRuralVulnerable: true,
  },
  // 2. BREB / Cumilla Palli Bidyut (High rural industrial & agro load)
  {
    id: "outage-reb-cumilla-chandina",
    distributorId: "BREB",
    distributorNameBn: "কুমিল্লা পল্লী বিদ্যুৎ সমিতি-১",
    distributorNameEn: "Cumilla Palli Bidyut Samiti-1",
    areaNameBn: "চান্দিনা, বুড়িচং ও দেবিদ্বার উপজেলা",
    areaNameEn: "Chandina, Burichang & Debidwar",
    divisionBn: "চট্টগ্রাম",
    divisionEn: "Chattogram",
    districtBn: "কুমিল্লা",
    substationOrFeederBn: "চান্দিনা গ্রিড ৩৩ কেভি লাইন - ফিডার নং ০২",
    voltageRatedBn: "২২০V রেটেড",
    complaintHotline: "16999",
    whatsappHelpline: "01769-400202",
    isPeakSensitive: true,
    isRuralVulnerable: true,
  },
  // 3. BREB / Sirajganj Palli Bidyut (North Bengal rural belt)
  {
    id: "outage-reb-sirajganj-shahjadpur",
    distributorId: "BREB",
    distributorNameBn: "সিরাজগঞ্জ পল্লী বিদ্যুৎ সমিতি-১",
    distributorNameEn: "Sirajganj Palli Bidyut Samiti-1",
    areaNameBn: "শাহজাদপুর, উল্লাপাড়া ও রায়গঞ্জ",
    areaNameEn: "Shahjadpur, Ullapara & Raiganj",
    divisionBn: "রাজশাহী",
    divisionEn: "Rajshahi",
    districtBn: "সিরাজগঞ্জ",
    substationOrFeederBn: "উল্লাপাড়া ৩৩/১১ কেভি সাবস্টেশন - তাঁতশিল্প ফিডার",
    voltageRatedBn: "২২০V রেটেড",
    complaintHotline: "16999",
    whatsappHelpline: "01769-400303",
    isPeakSensitive: true,
    isRuralVulnerable: true,
  },
  // 4. DESCO Mirpur 11 (Scheduled Substation Maintenance)
  {
    id: "outage-mirpur-11",
    distributorId: "DESCO",
    distributorNameBn: "ডেসকো (DESCO)",
    distributorNameEn: "DESCO",
    areaNameBn: "মিরপুর ১১ নম্বর সেক্টর সি ও বি ব্লক",
    areaNameEn: "Mirpur 11 Blocks B & C",
    divisionBn: "ঢাকা",
    divisionEn: "Dhaka",
    districtBn: "ঢাকা",
    substationOrFeederBn: "মিরপুর ৩৩/১১ কেভি সাবস্টেশন - ফিডার নং ০৪",
    voltageRatedBn: "২২০V রেটেড",
    complaintHotline: "16120",
    whatsappHelpline: "01766-675293",
    isPeakSensitive: false,
    isRuralVulnerable: false,
    maintenanceNoticeSlot: {
      startHour: 10,
      endHour: 13,
      reasonBn: "সাবস্টেশন ৩৩ কেভি বাসবার ও পাওয়ার ট্রান্সফরমার নিয়মিত শাটডাউন রক্ষণাবেক্ষণ।",
      reasonEn: "Substation 33kV busbar and power transformer periodic shutdown maintenance.",
    },
  },
  // 5. DESCO Uttara Sector 4, 6 & 8 (Normal Stable Area)
  {
    id: "outage-uttara-sector-4",
    distributorId: "DESCO",
    distributorNameBn: "ডেসকো (DESCO)",
    distributorNameEn: "DESCO",
    areaNameBn: "উত্তরা ৪, ৬ ও ৮ নম্বর সেক্টর",
    areaNameEn: "Uttara Sector 4, 6 & 8",
    divisionBn: "ঢাকা",
    divisionEn: "Dhaka",
    districtBn: "ঢাকা",
    substationOrFeederBn: "উত্তরা গ্রিড সাবস্টেশন - ট্রান্সফরমার বি",
    voltageRatedBn: "২২৫V রেটেড",
    complaintHotline: "16120",
    whatsappHelpline: "01766-675293",
    isPeakSensitive: false,
    isRuralVulnerable: false,
  },
  // 6. DPDC Dhanmondi 27 & Shukrabad (Stable VIP Feeder)
  {
    id: "outage-dhanmondi-27",
    distributorId: "DPDC",
    distributorNameBn: "ডিপিডিসি (DPDC)",
    distributorNameEn: "DPDC",
    areaNameBn: "ধানমন্ডি ২৭, শংকর ও শুক্রাবাদ",
    areaNameEn: "Dhanmondi 27 & Shukrabad",
    divisionBn: "ঢাকা",
    divisionEn: "Dhaka",
    districtBn: "ঢাকা",
    substationOrFeederBn: "ধানমন্ডি ৩৩/১১ কেভি সাবস্টেশন - ফিডার নং ০৭",
    voltageRatedBn: "২২০V রেটেড",
    complaintHotline: "16116",
    whatsappHelpline: "01766-676116",
    isPeakSensitive: false,
    isRuralVulnerable: false,
  },
  // 7. DPDC Old Dhaka / Lalbagh & Chawkbazar (Heavily loaded compact commercial feeder)
  {
    id: "outage-dpdc-lalbagh",
    distributorId: "DPDC",
    distributorNameBn: "ডিপিডিসি (DPDC)",
    distributorNameEn: "DPDC",
    areaNameBn: "লালবাগ, চকবাজার ও বাবুবাজার",
    areaNameEn: "Lalbagh, Chawkbazar & Babubazar",
    divisionBn: "ঢাকা",
    divisionEn: "Dhaka",
    districtBn: "ঢাকা",
    substationOrFeederBn: "লালবাগ ৩৩/১১ কেভি সাবস্টেশন - কমার্শিয়াল ফিডার",
    voltageRatedBn: "২১৫V রেটেড",
    complaintHotline: "16116",
    whatsappHelpline: "01766-676116",
    isPeakSensitive: true,
    isRuralVulnerable: false,
  },
  // 8. DPDC Narayanganj / Fatullah & Chasara (Industrial cluster - peak rotational outage)
  {
    id: "outage-dpdc-fatullah",
    distributorId: "DPDC",
    distributorNameBn: "ডিপিডিসি (DPDC)",
    distributorNameEn: "DPDC",
    areaNameBn: "ফতুল্লা শিল্প এলাকা ও চাষাঢ়া",
    areaNameEn: "Fatullah Industrial & Chasara",
    divisionBn: "ঢাকা",
    divisionEn: "Dhaka",
    districtBn: "নারায়ণগঞ্জ",
    substationOrFeederBn: "ফতুল্লা ৩৩/১১ কেভি সাবস্টেশন - নিটওয়্যার ফিডার",
    voltageRatedBn: "২২০V রেটেড",
    complaintHotline: "16116",
    whatsappHelpline: "01766-676116",
    isPeakSensitive: true,
    isRuralVulnerable: false,
  },
  // 9. NESCO Rajshahi City / Motihar & Kazla (Education & urban zone)
  {
    id: "outage-nesco-rajshahi",
    distributorId: "NESCO",
    distributorNameBn: "নেসকো (NESCO)",
    distributorNameEn: "NESCO",
    areaNameBn: "মতিহার, কাজলা ও রাজশাহী বিশ্ববিদ্যালয় এলাকা",
    areaNameEn: "Motihar, Kazla & RU Campus",
    divisionBn: "রাজশাহী",
    divisionEn: "Rajshahi",
    districtBn: "রাজশাহী",
    substationOrFeederBn: "কাজলা ৩৩/১১ কেভি সাবস্টেশন - ক্যাম্পাস ফিডার",
    voltageRatedBn: "২২০V রেটেড",
    complaintHotline: "16616",
    whatsappHelpline: "01713-288288",
    isPeakSensitive: false,
    isRuralVulnerable: false,
  },
  // 10. NESCO Rangpur / Mithapukur & Pirganj (Northern agricultural load)
  {
    id: "outage-nesco-rangpur-mithapukur",
    distributorId: "NESCO",
    distributorNameBn: "নেসকো (NESCO)",
    distributorNameEn: "NESCO",
    areaNameBn: "মিঠাপুকুর ও পীরগঞ্জ উপজেলা সদর",
    areaNameEn: "Mithapukur & Pirganj Upazila Sadar",
    divisionBn: "রংপুর",
    divisionEn: "Rangpur",
    districtBn: "রংপুর",
    substationOrFeederBn: "পীরগঞ্জ ৩৩/১১ কেভি সাবস্টেশন - ফিডার নং ০১",
    voltageRatedBn: "২১০V রেটেড",
    complaintHotline: "16616",
    whatsappHelpline: "01713-288288",
    isPeakSensitive: true,
    isRuralVulnerable: true,
  },
  // 11. WZPDCL Khulna / Khalishpur & Daulatpur (Industrial riverbank)
  {
    id: "outage-wzpdcl-khalishpur",
    distributorId: "WZPDCL",
    distributorNameBn: "ওজোপাডিকো (WZPDCL)",
    distributorNameEn: "WZPDCL",
    areaNameBn: "খালিশপুর, দৌলতপুর ও জুটমিল কলোনি",
    areaNameEn: "Khalishpur, Daulatpur & Mill Colony",
    divisionBn: "খুলনা",
    divisionEn: "Khulna",
    districtBn: "খুলনা",
    substationOrFeederBn: "খালিশপুর ৩৩/১১ কেভি সাবস্টেশন - ফিডার ০২",
    voltageRatedBn: "২২০V রেটেড",
    complaintHotline: "16117",
    whatsappHelpline: "01713-339900",
    isPeakSensitive: true,
    isRuralVulnerable: false,
  },
  // 12. WZPDCL Barishal / Sadar & Rupatali (Southern divisional center)
  {
    id: "outage-wzpdcl-barishal-rupatali",
    distributorId: "WZPDCL",
    distributorNameBn: "ওজোপাডিকো (WZPDCL)",
    distributorNameEn: "WZPDCL",
    areaNameBn: "রূপাতলী, কাশিপুর ও বরিশাল বিশ্ববিদ্যালয় সংযোগ",
    areaNameEn: "Rupatali, Kashipur & Barishal University Link",
    divisionBn: "বরিশাল",
    divisionEn: "Barishal",
    districtBn: "বরিশাল",
    substationOrFeederBn: "রূপাতলী গ্রিড ৩৩ কেভি সাবস্টেশন - ফিডার ০৩",
    voltageRatedBn: "২২০V রেটেড",
    complaintHotline: "16117",
    whatsappHelpline: "01713-339900",
    isPeakSensitive: false,
    isRuralVulnerable: false,
  },
  // 13. BREB Gazipur / Kaliakair & Mawna (Heavy garment factory industrial belt)
  {
    id: "outage-reb-gazipur-kaliakair",
    distributorId: "BREB",
    distributorNameBn: "ঢাকা পল্লী বিদ্যুৎ সমিতি-১ (গাজীপুর)",
    distributorNameEn: "Dhaka Palli Bidyut Samiti-1 (Gazipur)",
    areaNameBn: "কালিয়াকৈর, চন্দ্রা ও মৌচাক শিল্পাঞ্চল",
    areaNameEn: "Kaliakair, Chandra & Mouchak Industrial Area",
    divisionBn: "ঢাকা",
    divisionEn: "Dhaka",
    districtBn: "গাজীপুর",
    substationOrFeederBn: "চন্দ্রা ৩৩/১১ কেভি সাবস্টেশন - শিল্প ফিডার ০৪",
    voltageRatedBn: "২২০V রেটেড",
    complaintHotline: "16999",
    whatsappHelpline: "01769-400404",
    isPeakSensitive: true,
    isRuralVulnerable: true,
  },
  // 14. DESCO Badda & Hatirjheel Link (Urban commercial/residential)
  {
    id: "outage-desco-badda",
    distributorId: "DESCO",
    distributorNameBn: "ডেসকো (DESCO)",
    distributorNameEn: "DESCO",
    areaNameBn: "মধ্য বাড্ডা, মেরুল বাড্ডা ও আফতাবনগর",
    areaNameEn: "Madhya Badda, Merul Badda & Aftabnagar",
    divisionBn: "ঢাকা",
    divisionEn: "Dhaka",
    districtBn: "ঢাকা",
    substationOrFeederBn: "বাড্ডা ৩৩/১১ কেভি সাবস্টেশন - ফিডার নং ০৫",
    voltageRatedBn: "২২০V রেটেড",
    complaintHotline: "16120",
    whatsappHelpline: "01766-675293",
    isPeakSensitive: false,
    isRuralVulnerable: false,
  },
  // 15. BREB Sylhet / Beanibazar & Golapganj (Gas field adjacent rural zone)
  {
    id: "outage-reb-sylhet-golapganj",
    distributorId: "BREB",
    distributorNameBn: "সিলেট পল্লী বিদ্যুৎ সমিতি-১",
    distributorNameEn: "Sylhet Palli Bidyut Samiti-1",
    areaNameBn: "গোলাপগঞ্জ, বিয়ানীবাজার ও চন্দরপুর",
    areaNameEn: "Golapganj, Beanibazar & Chandarpur",
    divisionBn: "সিলেট",
    divisionEn: "Sylhet",
    districtBn: "সিলেট",
    substationOrFeederBn: "গোলাপগঞ্জ ৩৩/১১ কেভি সাবস্টেশন - ফিডার ০২",
    voltageRatedBn: "২২০V রেটেড",
    complaintHotline: "16999",
    whatsappHelpline: "01769-400505",
    isPeakSensitive: true,
    isRuralVulnerable: true,
  },
];

// -----------------------------------------------------------------------------
// DYNAMIC LIVE LOADSHEDDING CALCULATOR
// -----------------------------------------------------------------------------
export function getLiveElectricityOutages(customDate?: Date, refreshKey: number = 0): AreaOutageSchedule[] {
  const bst = getBstDate(customDate);
  const hour = bst.getHours();
  const minute = bst.getMinutes();

  // Time format
  const h12 = hour % 12 || 12;
  const ampm = hour >= 12 ? "PM" : "AM";
  const pad = (n: number) => (n < 10 ? "0" + n : String(n));
  const timeStr = `${pad(h12)}:${pad(minute)} ${ampm} BST`;

  const isEveningPeak = hour >= 18 && hour <= 22;
  const isAfternoonPeak = hour >= 12 && hour < 17;

  return MASTER_AREA_CONFIGS.map((cfg, idx) => {
    let currentLiveStatus: AreaOutageSchedule["currentLiveStatus"] = "স্বাভাবিক বিদ্যুৎ সরবরাহ";
    let currentLiveStatusEn: AreaOutageSchedule["currentLiveStatusEn"] = "Normal Supply";
    let statusBadgeColor = "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-300 dark:border-emerald-800";
    let scheduledOutageHoursBn = "আজ কোনো শিডিউল বিভ্রাট নেই";
    let scheduledOutageHoursEn = "No outage scheduled today";
    let outageReasonBn = "জাতীয় গ্রিড সরবরাহ স্বাভাবিক ও ভোল্টেজ স্থিতিশীল রয়েছে।";
    let outageReasonEn = "National grid transmission stable with rated voltage.";
    let estimatedRestorationTimeBn = "বিদ্যুৎ নিরবচ্ছিন্ন রয়েছে";
    let estimatedRestorationTimeEn = "Continuous uninterrupted supply";
    let activeNoticeBn = "গ্রিড লাইন স্থিতিশীল আছে। কোনো জরুরি শাটডাউন নেই।";
    let isOutageNow = false;

    // Check scheduled maintenance slot first
    if (cfg.maintenanceNoticeSlot) {
      const { startHour, endHour, reasonBn, reasonEn } = cfg.maintenanceNoticeSlot;
      if (hour >= startHour && hour < endHour) {
        currentLiveStatus = "শিডিউল রক্ষণাবেক্ষণ";
        currentLiveStatusEn = "Scheduled Maintenance";
        statusBadgeColor = "bg-amber-500/15 text-amber-700 dark:text-amber-400 border-amber-300 dark:border-amber-800";
        scheduledOutageHoursBn = `সকাল ${pad(startHour)}:০০ – দুপুর ${pad(endHour)}:০০`;
        scheduledOutageHoursEn = `${pad(startHour)}:00 AM – ${pad(endHour)}:00 PM`;
        outageReasonBn = reasonBn;
        outageReasonEn = reasonEn;
        const minsLeft = (endHour - hour) * 60 - minute;
        estimatedRestorationTimeBn = `আনুমানিক ${minsLeft} মিনিটে সরবরাহ শুরু হবে`;
        estimatedRestorationTimeEn = `Supply will restore in approx ${minsLeft} mins`;
        activeNoticeBn = `সাবস্টেশন টেকনিক্যাল উন্নয়ন কাজ চলছে।预计 ${pad(endHour)}:০০ টায় বিদ্যুৎ স্বাভাবিক হবে।`;
        isOutageNow = true;
      }
    }

    // If not in maintenance, check evening peak loadshedding
    if (!isOutageNow && isEveningPeak && cfg.isRuralVulnerable) {
      // Rotational shedding: alternating 45-minute slots based on idx
      const slotOffset = (idx * 23) % 60;
      const isSlotActive = (minute + slotOffset) % 60 < 45;

      if (isSlotActive) {
        currentLiveStatus = "লোডশেডিং চলছে";
        currentLiveStatusEn = "Active Loadshedding";
        statusBadgeColor = "bg-rose-500/15 text-rose-700 dark:text-rose-400 border-rose-300 dark:border-rose-800 animate-pulse";
        scheduledOutageHoursBn = `সন্ধ্যা ${pad(h12)}:০০ – ${pad(h12)}:৪৫`;
        scheduledOutageHoursEn = `${pad(h12)}:00 PM – ${pad(h12)}:45 PM`;
        outageReasonBn = "জাতীয় গ্রিডে পিক আওয়ারের বিদ্যুৎ ঘাটতি সামলাতে ৩৩ কেভি ফিডারে পর্যায়ক্রমিক রোস্টার লোডশেডিং।";
        outageReasonEn = "Rotational loadshedding on 33kV rural feeder due to national grid peak hour demand deficit.";
        const minsLeft = 45 - ((minute + slotOffset) % 60);
        estimatedRestorationTimeBn = `বিদ্যুৎ ফিরবে আনুমানিক ${minsLeft} মিনিটে`;
        estimatedRestorationTimeEn = `Expected restoration in approx ${minsLeft} mins`;
        activeNoticeBn = `পল্লী বিদ্যুৎ এলাকায় পিক আওয়ার লোড ব্যবস্থাপনামূলক শাটডাউন চলছে। রাত ১১টায় গ্রিড সম্পূর্ণ স্বাভাবিক হবে।`;
        isOutageNow = true;
      } else {
        currentLiveStatus = "স্বাভাবিক বিদ্যুৎ সরবরাহ";
        currentLiveStatusEn = "Normal Supply";
        scheduledOutageHoursBn = `পরবর্তী সম্ভাব্য রোস্টার: রাত ০৯:০০ – ০৯:৪৫`;
        scheduledOutageHoursEn = `Next potential roster: 09:00 PM – 09:45 PM`;
        outageReasonBn = "বর্তমানে সরবরাহ সচল। পরবর্তী স্লটে রোস্টার শিডিউলে যেতে পারে।";
        outageReasonEn = "Currently live. May rotate in upcoming peak hour roster slot.";
        estimatedRestorationTimeBn = "বর্তমানে চালু রয়েছে";
        estimatedRestorationTimeEn = "Currently active";
        activeNoticeBn = "গ্রিড লাইন চালু রয়েছে। পিক আওয়ারে অতিরিক্ত বৈদ্যুতিক সরঞ্জাম বন্ধ রাখার অনুরোধ।";
      }
    } else if (!isOutageNow && isAfternoonPeak && cfg.isPeakSensitive && idx % 3 === 0) {
      // Afternoon heat-wave overload on specific industrial/suburban feeders
      currentLiveStatus = "লোডশেডিং চলছে";
      currentLiveStatusEn = "Active Loadshedding";
      statusBadgeColor = "bg-rose-500/15 text-rose-700 dark:text-rose-400 border-rose-300 dark:border-rose-800 animate-pulse";
      scheduledOutageHoursBn = `দুপুর ০২:০০ – ০২:৪৫`;
      scheduledOutageHoursEn = `02:00 PM – 02:45 PM`;
      outageReasonBn = "দিনের সর্বোচ্চ গরমে শিল্প ও আবাসিক এসির অতিরিক্ত চাপে ফিডার ওভারলোড প্রটেকশন ট্রিপ।";
      outageReasonEn = "Feeder overload protection trip due to high mid-day cooling demand.";
      estimatedRestorationTimeBn = `বিদ্যুৎ ফিরবে আনুমানিক ২৫–৪০ মিনিটে`;
      estimatedRestorationTimeEn = `Expected restoration in approx 25–40 mins`;
      activeNoticeBn = "লাইনম্যান ও ইঞ্জিনিয়ার দল সাবস্টেশনে ট্রিপিং রিস্টোরে কাজ করছে।";
      isOutageNow = true;
    }

    return {
      id: cfg.id,
      distributorId: cfg.distributorId,
      distributorNameBn: cfg.distributorNameBn,
      distributorNameEn: cfg.distributorNameEn,
      areaNameBn: cfg.areaNameBn,
      areaNameEn: cfg.areaNameEn,
      divisionBn: cfg.divisionBn,
      divisionEn: cfg.divisionEn,
      districtBn: cfg.districtBn,
      substationOrFeederBn: cfg.substationOrFeederBn,
      currentLiveStatus,
      currentLiveStatusEn,
      statusBadgeColor,
      scheduledOutageHoursBn,
      scheduledOutageHoursEn,
      outageReasonBn,
      outageReasonEn,
      estimatedRestorationTimeBn,
      estimatedRestorationTimeEn,
      voltageRatedBn: cfg.voltageRatedBn,
      activeNoticeBn,
      complaintHotline: cfg.complaintHotline,
      whatsappHelpline: cfg.whatsappHelpline,
      lastUpdatedTimeStr: timeStr,
      isOutageNow,
    };
  });
}

// Backward-compatible export
export const AREA_OUTAGE_SCHEDULES: AreaOutageSchedule[] = getLiveElectricityOutages();
