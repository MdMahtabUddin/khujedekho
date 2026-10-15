// lib/electricityLoadsheddingData.ts - Bangladesh Power Distributors & Live Loadshedding / Outage Guide

export interface AreaOutageSchedule {
  id: string;
  distributorId: "DESCO" | "DPDC" | "NESCO" | "WZPDCL" | "BREB";
  distributorNameBn: string;
  distributorNameEn: string;
  areaNameBn: string;
  areaNameEn: string;
  divisionBn: string;
  substationOrFeederBn: string;
  currentLiveStatus: "স্বাভাবিক বিদ্যুৎ সরবরাহ" | "শিডিউল রক্ষণাবেক্ষণ" | "লোডশেডিং চলছে" | "জরুরি গ্রিড মেরামত";
  statusBadgeColor: string;
  scheduledOutageHoursBn: string; // e.g. "আজ কোনো শিডিউল নেই" or "সকাল ১০:০০ – ১১:০০"
  activeNoticeBn: string;
  complaintHotline: string;
  whatsappHelpline?: string;
  lastUpdated: string;
}

export interface DistributorMeta {
  id: "DESCO" | "DPDC" | "NESCO" | "WZPDCL" | "BREB";
  nameBn: string;
  nameEn: string;
  coverageAreaBn: string;
  hotlineShort: string;
  website: string;
  logoEmoji: string;
}

export const POWER_DISTRIBUTORS: DistributorMeta[] = [
  {
    id: "DESCO",
    nameBn: "ডেসকো (ঢাকা ইলেকট্রিক সাপ্লাই কোম্পানি)",
    nameEn: "DESCO",
    coverageAreaBn: "মিরপুর, উত্তরা, গুলশান, বনানী, বারিধারা, বাড্ডা, টঙ্গী",
    hotlineShort: "16120",
    website: "https://www.desco.org.bd",
    logoEmoji: "⚡",
  },
  {
    id: "DPDC",
    nameBn: "ডিপিডিসি (ঢাকা পাওয়ার ডিস্ট্রিবিউশন কোম্পানি)",
    nameEn: "DPDC",
    coverageAreaBn: "ধানমন্ডি, মোহাম্মদপুর, ফার্মগেট, মতিঝিল, পুরান ঢাকা, নারায়ণগঞ্জ",
    hotlineShort: "16116",
    website: "https://www.dpdc.org.bd",
    logoEmoji: "💡",
  },
  {
    id: "NESCO",
    nameBn: "নেসকো (নর্দান ইলেকট্রিসিটি সাপ্লাই কোম্পানি)",
    nameEn: "NESCO",
    coverageAreaBn: "রাজশাহী ও রংপুর বিভাগ এবং উত্তরবঙ্গের শহরসমূহ",
    hotlineShort: "16616",
    website: "https://www.nesco.gov.bd",
    logoEmoji: "🔌",
  },
  {
    id: "WZPDCL",
    nameBn: "ওজোপাডিকো (ওয়েস্ট জোন পাওয়ার ডিস্ট্রিবিউশন)",
    nameEn: "WZPDCL",
    coverageAreaBn: "খুলনা, বরিশাল ও দক্ষিণ-পশ্চিমের ২১ জেলা",
    hotlineShort: "16117",
    website: "https://www.wzpdcl.gov.bd",
    logoEmoji: "🔆",
  },
  {
    id: "BREB",
    nameBn: "বাংলাদেশ পল্লী বিদ্যুতায়ন বোর্ড (আরইবি)",
    nameEn: "BREB (Palli Bidyut)",
    coverageAreaBn: "সমগ্র বাংলাদেশের গ্রামীণ উপজেলা ও শিল্প এলাকা (৮০টি সমিতি)",
    hotlineShort: "17677",
    website: "https://www.reb.gov.bd",
    logoEmoji: "🌾",
  },
];

export const AREA_OUTAGE_SCHEDULES: AreaOutageSchedule[] = [
  {
    id: "outage-mirpur-10",
    distributorId: "DESCO",
    distributorNameBn: "ডেসকো (DESCO)",
    distributorNameEn: "DESCO",
    areaNameBn: "মিরপুর ১০, ১১ ও ১২ নম্বর সেক্টর",
    areaNameEn: "Mirpur 10, 11 & 12",
    divisionBn: "ঢাকা",
    substationOrFeederBn: "মিরপুর গ্রিড সাবস্টেশন - ফিডার নং ০৪",
    currentLiveStatus: "স্বাভাবিক বিদ্যুৎ সরবরাহ",
    statusBadgeColor: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-300 dark:border-emerald-800",
    scheduledOutageHoursBn: "আজ কোনো শিডিউল লোডশেডিং নেই",
    activeNoticeBn: "গ্রিড লাইন স্থিতিশীল আছে। কোনো জরুরি শাটডাউন নেই।",
    complaintHotline: "16120",
    whatsappHelpline: "01766-675293",
    lastUpdated: "আজ দুপুর ০১:৩০",
  },
  {
    id: "outage-uttara-sector-4",
    distributorId: "DESCO",
    distributorNameBn: "ডেসকো (DESCO)",
    distributorNameEn: "DESCO",
    areaNameBn: "উত্তরা ৪, ৬ ও ৮ নম্বর সেক্টর",
    areaNameEn: "Uttara Sector 4, 6 & 8",
    divisionBn: "ঢাকা",
    substationOrFeederBn: "উত্তরা গ্রিড সাবস্টেশন - ট্রান্সফরমার বি",
    currentLiveStatus: "স্বাভাবিক বিদ্যুৎ সরবরাহ",
    statusBadgeColor: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-300 dark:border-emerald-800",
    scheduledOutageHoursBn: "আজ কোনো শিডিউল লোডশেডিং নেই",
    activeNoticeBn: "বিদ্যুৎ সরবরাহ স্বাভাবিক। ভোল্টেজ ২২০V রেটেড।",
    complaintHotline: "16120",
    whatsappHelpline: "01766-675293",
    lastUpdated: "আজ দুপুর ০২:০০",
  },
  {
    id: "outage-dhanmondi-27",
    distributorId: "DPDC",
    distributorNameBn: "ডিপিডিসি (DPDC)",
    distributorNameEn: "DPDC",
    areaNameBn: "ধানমন্ডি ২৭, শংকুর ও শুক্রাবাদ",
    areaNameEn: "Dhanmondi 27 & Shukrabad",
    divisionBn: "ঢাকা",
    substationOrFeederBn: "ধানমন্ডি ১৩২/৩৩ কেভি সাবস্টেশন",
    currentLiveStatus: "স্বাভাবিক বিদ্যুৎ সরবরাহ",
    statusBadgeColor: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-300 dark:border-emerald-800",
    scheduledOutageHoursBn: "আজ কোনো লোডশেডিং নেই",
    activeNoticeBn: "সান্ধ্যকালীন পিক আওয়ারে বিদ্যুৎ সাশ্রয়ী ব্যবহারের অনুরোধ।",
    complaintHotline: "16116",
    whatsappHelpline: "01730-320340",
    lastUpdated: "আজ দুপুর ০১:৪৫",
  },
  {
    id: "outage-gulshan-banani",
    distributorId: "DESCO",
    distributorNameBn: "ডেসকো (DESCO)",
    distributorNameEn: "DESCO",
    areaNameBn: "গুলশান-১, ২ ও বনানী বাণিজ্যিক এলাকা",
    areaNameEn: "Gulshan 1, 2 & Banani",
    divisionBn: "ঢাকা",
    substationOrFeederBn: "গুলশান জিআইএস সাবস্টেশন",
    currentLiveStatus: "স্বাভাবিক বিদ্যুৎ সরবরাহ",
    statusBadgeColor: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-300 dark:border-emerald-800",
    scheduledOutageHoursBn: "আজ কোনো লোডশেডিং নেই",
    activeNoticeBn: "আন্ডারগ্রাউন্ড ক্যাবল নেটওয়ার্ক পুরোপুরি সচল রয়েছে।",
    complaintHotline: "16120",
    whatsappHelpline: "01766-675293",
    lastUpdated: "আজ দুপুর ০২:১৫",
  },
  {
    id: "outage-motijheel-wari",
    distributorId: "DPDC",
    distributorNameBn: "ডিপিডিসি (DPDC)",
    distributorNameEn: "DPDC",
    areaNameBn: "মতিঝিল শাপলা চত্বর, দিলকুশা ও ওয়ারী",
    areaNameEn: "Motijheel, Dilkusha & Wari",
    divisionBn: "ঢাকা",
    substationOrFeederBn: "মতিঝিল সুইচিং স্টেশন",
    currentLiveStatus: "স্বাভাবিক বিদ্যুৎ সরবরাহ",
    statusBadgeColor: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-300 dark:border-emerald-800",
    scheduledOutageHoursBn: "আজ কোনো লোডশেডিং নেই",
    activeNoticeBn: "ব্যাংক ও আর্থিক প্রতিষ্ঠানে নিরবচ্ছিন্ন বিদ্যুৎ নিশ্চিত রয়েছে।",
    complaintHotline: "16116",
    whatsappHelpline: "01730-320340",
    lastUpdated: "আজ দুপুর ০১:১৫",
  },
  {
    id: "outage-rajshahi-city",
    distributorId: "NESCO",
    distributorNameBn: "নেসকো (NESCO)",
    distributorNameEn: "NESCO",
    areaNameBn: "রাজশাহী সাহেব বাজার ও আলুপট্টি",
    areaNameEn: "Rajshahi Shaheb Bazar",
    divisionBn: "রাজশাহী",
    substationOrFeederBn: "রাজশাহী সেন্ট্রাল ৩৩/১১ কেভি সাবস্টেশন",
    currentLiveStatus: "স্বাভাবিক বিদ্যুৎ সরবরাহ",
    statusBadgeColor: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-300 dark:border-emerald-800",
    scheduledOutageHoursBn: "আজ কোনো লোডশেডিং নেই",
    activeNoticeBn: "তাপমাত্রা বৃদ্ধির কারণে পিক আওয়ারে ফ্যান/লাইট সীমিত ব্যবহারের পরামর্শ।",
    complaintHotline: "16616",
    lastUpdated: "আজ দুপুর ১২:৪৫",
  },
  {
    id: "outage-chattogram-agrabad",
    distributorId: "DPDC", // PDB under DPDC/PDB management
    distributorNameBn: "বিপিডিবি (BPDB চট্টগ্রাম)",
    distributorNameEn: "BPDB Chittagong",
    areaNameBn: "চট্টগ্রাম আগ্রাবাদ বাণিজ্যিক এলাকা ও জিইসি",
    areaNameEn: "Agrabad & GEC, Chittagong",
    divisionBn: "চট্টগ্রাম",
    substationOrFeederBn: "আগ্রাবাদ গ্রিড সাবস্টেশন",
    currentLiveStatus: "স্বাভাবিক বিদ্যুৎ সরবরাহ",
    statusBadgeColor: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-300 dark:border-emerald-800",
    scheduledOutageHoursBn: "আজ কোনো লোডশেডিং নেই",
    activeNoticeBn: "বন্দর সংযোগ লাইনে সার্বক্ষণিক নজরদারি রয়েছে।",
    complaintHotline: "16200",
    lastUpdated: "আজ দুপুর ০১:০০",
  },
];
