// lib/citizenGovPulseData.ts - Comprehensive Bangladesh Citizen Pulse, Govt Jobs, Education, Vaccines, Tax & Share Market
export interface GovtJobCircular {
  id: string;
  organizationBn: string;
  organizationEn: string;
  postTitleBn: string;
  category: "bcs" | "bank" | "railway" | "primary" | "ministry" | "defense";
  categoryBn: string;
  totalVacancies: number;
  educationQualificationBn: string;
  ageLimitBn: string;
  salaryGradeBn: string;
  startDate: string; // YYYY-MM-DD
  deadlineDate: string; // ISO string with time
  applicationFeeTk: number;
  applyUrl: string;
  circularPdfUrl?: string;
  statusTextBn?: string;
}

export interface EducationBoardUpdate {
  id: string;
  examType: "SSC" | "HSC" | "Dakhil" | "Alim";
  titleBn: string;
  year: number;
  statusBadgeBn: string;
  statusType: "ongoing" | "upcoming" | "result_out" | "re_scrutiny";
  announcementDateBn: string;
  timeline: {
    eventBn: string;
    dateBn: string;
    isCompleted: boolean;
  }[];
  smsRuleBn: string;
  reScrutinyFeePerSubject: number;
  resultPortalUrl: string;
  helplinePhone: string;
}

export interface VaccinationScheduleItem {
  id: string;
  vaccineNameBn: string;
  vaccineNameEn: string;
  targetAgeBn: string;
  preventsDiseaseBn: string;
  doseNumberBn: string;
  costBn: string;
  centerCategoryBn: string;
  importantNotesBn: string;
}

export interface IncomeTaxSlab {
  tierBn: string;
  taxRatePercent: number;
  descriptionBn: string;
}

export interface UtilityBillGuideline {
  id: string;
  serviceCategoryBn: string;
  organizationBn: string;
  supportedMethods: string[];
  stepsBn: string[];
  helpline: string;
  officialPortalUrl: string;
  prepaidCardRechargeInfoBn?: string;
}

export interface ShareMarketStock {
  ticker: string;
  nameBn: string;
  category: string;
  closePrice: number;
  changePrice: number;
  changePercent: number;
  volumeShares: string;
  turnoverCrore: number;
  status: "up" | "down" | "neutral";
}

export interface ShareMarketOverview {
  dsex: { index: number; change: number; changePercent: number };
  dse30: { index: number; change: number; changePercent: number };
  dses: { index: number; change: number; changePercent: number };
  caspi: { index: number; change: number; changePercent: number };
  dailyTurnoverCrore: number;
  totalIssuesTraded: number;
  advancedCount: number;
  declinedCount: number;
  unchangedCount: number;
  tradingHoursBn: string;
  topGainers: ShareMarketStock[];
  topLosers: ShareMarketStock[];
  mostActive: ShareMarketStock[];
}

// 1. GOVERNMENT JOB CIRCULARS & DEADLINE TRACKING
export const GOVT_JOB_CIRCULARS: GovtJobCircular[] = [
  {
    id: "job-bcs-47",
    organizationBn: "বাংলাদেশ সরকারি কর্ম কমিশন (BPSC)",
    organizationEn: "Bangladesh Public Service Commission",
    postTitleBn: "৪৭তম বিসিএস ক্যাডার পদসমূহ (প্রশাসন, পুলিশ, স্বাস্থ্য, পররাষ্ট্র ও শিক্ষা)",
    category: "bcs",
    categoryBn: "বিসিএস ক্যাডার",
    totalVacancies: 3460,
    educationQualificationBn: "যেকোনো স্বীকৃত বিশ্ববিদ্যালয় থেকে ৪ বছর মেয়াদী স্নাতক/স্নাতকোত্তর বা সমমানের ডিগ্রি",
    ageLimitBn: "২১ থেকে ৩২ বছর (কোটা ও সাধারণ সবার জন্য প্রযোজ্য)",
    salaryGradeBn: "জাতীয় বেতন স্কেল ২০১৫ অনুযায়ী ৯ম গ্রেড (২২,০০০ - ৫৩,০৬০/-)",
    startDate: "2026-10-01",
    deadlineDate: "2026-11-20T18:00:00",
    applicationFeeTk: 700,
    applyUrl: "http://bpsc.teletalk.com.bd",
    circularPdfUrl: "http://www.bpsc.gov.bd",
    statusTextBn: "আবেদন গ্রহণ চলছে",
  },
  {
    id: "job-primary-teacher",
    organizationBn: "প্রাথমিক শিক্ষা অধিদপ্তর (DPE)",
    organizationEn: "Directorate of Primary Education",
    postTitleBn: "সরকারি প্রাথমিক বিদ্যালয় সহকারী শিক্ষক নিয়োগ ২০২৬",
    category: "primary",
    categoryBn: "প্রাথমিক শিক্ষক",
    totalVacancies: 13500,
    educationQualificationBn: "ন্যূনতম ২য় শ্রেণি বা সমমানের সিজিপিএসহ স্নাতক বা সমমানের ডিগ্রি",
    ageLimitBn: "২১ থেকে ৩০ বছর (বীর মুক্তিযোদ্ধা ও বিশেষ ক্ষেত্রে ৩২ বছর)",
    salaryGradeBn: "জাতীয় বেতন স্কেল ১৩তম গ্রেড (১১,০০০ - ২৬,৫৯০/-)",
    startDate: "2026-09-15",
    deadlineDate: "2026-10-31T23:59:00",
    applicationFeeTk: 220,
    applyUrl: "http://dpe.teletalk.com.bd",
    statusTextBn: "ডেডলাইন সন্নিকটে",
  },
  {
    id: "job-railway-station-master",
    organizationBn: "বাংলাদেশ রেলওয়ে (পূর্ব ও পশ্চিমাঞ্চল)",
    organizationEn: "Bangladesh Railway",
    postTitleBn: "সহকারী স্টেশন মাস্টার ও গার্ড গ্রেড-২ পদ",
    category: "railway",
    categoryBn: "রেলওয়ে পরিবহন",
    totalVacancies: 480,
    educationQualificationBn: "যেকোনো বিভাগ হতে ন্যূনতম স্নাতক পাস",
    ageLimitBn: "১৮ থেকে ৩০ বছর",
    salaryGradeBn: "গ্রেড-১২ (১১,৩০০ - ২৭,৩০০/-) ও সংশ্লিষ্ট সুযোগ-সুবিধা",
    startDate: "2026-10-05",
    deadlineDate: "2026-11-15T17:00:00",
    applicationFeeTk: 300,
    applyUrl: "http://br.teletalk.com.bd",
    statusTextBn: "নতুন সার্কুলার",
  },
  {
    id: "job-combined-bank-ad",
    organizationBn: "ব্যাংকার্স সিলেকশন কমিটি সচিবালয় (বাংলাদেশ ব্যাংক)",
    organizationEn: "Bankers Selection Committee (BBS)",
    postTitleBn: "১০টি সরকারি ব্যাংক ও আর্থিক প্রতিষ্ঠানে সিনিয়র অফিসার / অফিসার (সাধারণ)",
    category: "bank",
    categoryBn: "সরকারি ব্যাংক",
    totalVacancies: 2850,
    educationQualificationBn: "স্নাতক/স্নাতকোত্তর বা ৪ বছর মেয়াদী ডিগ্রি (ন্যূনতম ১টিতে প্রথম বিভাগ)",
    ageLimitBn: "২১ থেকে ৩০ বছর (কোটাধারীদের জন্য ৩২ বছর)",
    salaryGradeBn: "৯ম ও ১০ম গ্রেড (২২,০০০ - ৫৩,০৬০/- ও ১৬,০০০ - ৩৮,৬৪০/-)",
    startDate: "2026-09-20",
    deadlineDate: "2026-11-05T23:59:00",
    applicationFeeTk: 200,
    applyUrl: "https://erecruitment.bb.org.bd",
    statusTextBn: "আবেদন চলমান",
  },
  {
    id: "job-tax-commissioner",
    organizationBn: "জাতীয় রাজস্ব বোর্ড (কর অঞ্চল ঢাকা ও বিভাগীয় কর কমিশনার কার্যালয়)",
    organizationEn: "National Board of Revenue (NBR)",
    postTitleBn: "উচ্চমান সহকারী, কম্পিউটার অপারেটর ও অফিস সহকারী কাম কম্পিউটার মুদ্রাক্ষরিক",
    category: "ministry",
    categoryBn: "মন্ত্রণালয় ও রাজস্ব",
    totalVacancies: 312,
    educationQualificationBn: "উচ্চ মাধ্যমিক (HSC) অথবা স্নাতক ডিগ্রি এবং কম্পিউটার টাইপিং গতি",
    ageLimitBn: "১৮ থেকে ৩০ বছর",
    salaryGradeBn: "১৩তম থেকে ১৬তম গ্রেড",
    startDate: "2026-10-10",
    deadlineDate: "2026-11-10T17:00:00",
    applicationFeeTk: 223,
    applyUrl: "http://tax.teletalk.com.bd",
    statusTextBn: "আবেদন গ্রহণ চলছে",
  },
  {
    id: "job-police-si",
    organizationBn: "বাংলাদেশ পুলিশ হেডকোয়ার্টার্স",
    organizationEn: "Bangladesh Police",
    postTitleBn: "নিরস্ত্র সাব-ইন্সপেক্টর (এসআই) ক্যাডেট ২০২৬",
    category: "defense",
    categoryBn: "পুলিশ ও প্রতিরক্ষা",
    totalVacancies: 950,
    educationQualificationBn: "ন্যূনতম স্নাতক বা সমমানের ডিগ্রি এবং কম্পিউটার ব্যবহারে দক্ষতা",
    ageLimitBn: "১৯ থেকে ২৭ বছর (অবিবাহিত)",
    salaryGradeBn: "১০ম গ্রেড (১৬,০০০ - ৩৮,৬৪০/-)",
    startDate: "2026-10-12",
    deadlineDate: "2026-11-25T23:59:00",
    applicationFeeTk: 550,
    applyUrl: "http://police.teletalk.com.bd",
    statusTextBn: "শারীরিক পরীক্ষা ও আবেদন",
  },
];

// Helper to calculate job deadline remaining time
export function getJobDeadlineCountdown(deadlineDate: string) {
  const target = new Date(deadlineDate).getTime();
  const now = Date.now();
  const diff = target - now;

  if (diff <= 0) {
    return { isExpired: true, textBn: "সময় শেষ (Closed)", days: 0, hours: 0 };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

  let textBn = "";
  if (days > 0) {
    textBn = `${days} দিন ${hours} ঘণ্টা বাকি`;
  } else {
    textBn = `আজই শেষ দিন (${hours} ঘণ্টা বাকি)`;
  }

  return { isExpired: false, textBn, days, hours };
}

// 2. SSC & HSC EDUCATION BOARD LIVE UPDATES
export const EDUCATION_BOARD_UPDATES: EducationBoardUpdate[] = [
  {
    id: "edu-hsc-2026",
    examType: "HSC",
    titleBn: "এইচএসসি ও সমমান পরীক্ষা ২০২৬ (ঢাকা, চট্টগ্রাম, রাজশাহী সহ ৯টি সাধারণ, মাদ্রাসা ও কারিগরি শিক্ষা বোর্ড)",
    year: 2026,
    statusBadgeBn: "ফলাফল প্রকাশের প্রস্তুতি",
    statusType: "upcoming",
    announcementDateBn: "অক্টোবর ২০২৬",
    timeline: [
      { eventBn: "লিখিত ও তত্ত্বীয় পরীক্ষা সম্পন্ন", dateBn: "জুলাই - আগস্ট ২০২৬", isCompleted: true },
      { eventBn: "ব্যবহারিক পরীক্ষা সম্পন্ন", dateBn: "সেপ্টেম্বর ২০২৬", isCompleted: true },
      { eventBn: "উত্তরপত্র মূল্যায়ন ও ওএমআর প্রক্রিয়াকরণ", dateBn: "অক্টোবর ১ম সপ্তাহ", isCompleted: true },
      { eventBn: "সরকারি আনুষ্ঠানিক ফলাফল ঘোষণা ও অনলাইন মার্কশিট", dateBn: "অক্টোবর শেষ সপ্তাহ (সম্ভাব্য)", isCompleted: false },
      { eventBn: "টেলিটক এসএমএসে খাতা পুনর্নিরীক্ষণ আবেদন গ্রহণ", dateBn: "ফলাফল প্রকাশের পরদিন থেকে ৭ দিন", isCompleted: false },
    ],
    smsRuleBn: "HSC <space> DHA <space> 123456 <space> 2026 পাঠিয়ে দিন 16222 নম্বরে (টেলিটক, গ্রামীণফোন, রবি, বাংলালিংক)",
    reScrutinyFeePerSubject: 150,
    resultPortalUrl: "https://eboardresults.com/v2/home",
    helplinePhone: "02-9669740 (ঢাকা শিক্ষা বোর্ড কন্ট্রোল রুম)",
  },
  {
    id: "edu-ssc-2027",
    examType: "SSC",
    titleBn: "এসএসসি ও দাখিল পরীক্ষা ২০২৭ ফরম পূরণ ও পরীক্ষার সময়সূচি",
    year: 2027,
    statusBadgeBn: "ফরম পূরণ ও রুটিন বিজ্ঞপ্তি",
    statusType: "upcoming",
    announcementDateBn: "নভেম্বর ২০২৬",
    timeline: [
      { eventBn: "নির্বাচনী (টেস্ট) পরীক্ষা গ্রহণ", dateBn: "নভেম্বর ২০২৬", isCompleted: false },
      { eventBn: "অনলাইন ফরম পূরণ (e-Form Fill-up)", dateBn: "ডিসেম্বর ২০২৬", isCompleted: false },
      { eventBn: "চূড়ান্ত পরীক্ষার রুটিন প্রকাশ", dateBn: "ডিসেম্বর ২০২৬", isCompleted: false },
      { eventBn: "তত্ত্বীয় পরীক্ষা শুরু", dateBn: "ফেব্রুয়ারি ২০২৭ ১ম সপ্তাহ", isCompleted: false },
    ],
    smsRuleBn: "SSC <space> DHA <space> Roll <space> Year পাঠিয়ে দিন 16222 নম্বরে",
    reScrutinyFeePerSubject: 125,
    resultPortalUrl: "http://www.educationboardresults.gov.bd",
    helplinePhone: "16222",
  },
];

// 3. HEALTH, HOSPITAL & CHILD VACCINATION (EPI) TIMETABLE
export const VACCINATION_SCHEDULE: VaccinationScheduleItem[] = [
  {
    id: "vax-bcg",
    vaccineNameBn: "বিসিজি (BCG)",
    vaccineNameEn: "Bacille Calmette-Guérin",
    targetAgeBn: "শিশুর জন্মের পরপরই (যত দ্রুত সম্ভব)",
    preventsDiseaseBn: "মারাত্মক যক্ষ্মা (Tuberculosis)",
    doseNumberBn: "১টি ডোজ (বাম বাহুর উপরিভাগে ত্বকের ভেতর)",
    costBn: "সম্পূর্ণ বিনামূল্যে (সরকারি ইপিআই কর্মসূচি)",
    centerCategoryBn: "যেকোনো সরকারি হাসপাতাল, ইপিআই কেন্দ্র বা মাতৃসদন",
    importantNotesBn: "টিকা দেওয়ার ৩-৪ সপ্তাহ পর টিকাদানের স্থানে ছোট ফুসকুড়ি বা ঘা হতে পারে, এটি স্বাভাবিক দাগ তৈরি করবে।",
  },
  {
    id: "vax-penta-1",
    vaccineNameBn: "পেন্টাভ্যালেন্ট-১, পোলিও (OPV-1) ও পিসিভি-১",
    vaccineNameEn: "Pentavalent-1 + OPV-1 + PCV-1",
    targetAgeBn: "শিশুর বয়স ৬ সপ্তাহ (দেড় মাস)",
    preventsDiseaseBn: "ডিপথেরিয়া, হুপিং কাশি, ধনুষ্টংকার, হেপাটাইটিস-বি, হিমোফাইলাস ইনফ্লুয়েঞ্জা-বি, পোলিও ও নিউমোনিয়া",
    doseNumberBn: "১ম ডোজ (ইনজেকশন ও মুখে খাওয়ার পোলিও ড্রপ)",
    costBn: "সম্পূর্ণ বিনামূল্যে",
    centerCategoryBn: "উপজেলা স্বাস্থ্য কমপ্লেক্স, সিটি কর্পোরেশন স্বাস্থ্য কেন্দ্র ও ইপিআই ক্লিনিক",
    importantNotesBn: "টিকা দেওয়ার পর সামান্য জ্বর বা পা ফোলা হতে পারে। চিকিৎসকের পরামর্শ অনুযায়ী প্যারাসিটামল ড্রপ খাওয়ানো যায়।",
  },
  {
    id: "vax-penta-2",
    vaccineNameBn: "পেন্টাভ্যালেন্ট-২, পোলিও (OPV-2) ও পিসিভি-২",
    vaccineNameEn: "Pentavalent-2 + OPV-2 + PCV-2",
    targetAgeBn: "শিশুর বয়স ১০ সপ্তাহ (আড়াই মাস)",
    preventsDiseaseBn: "ডিপথেরিয়া, হেপাটাইটিস-বি, পোলিও ও নিউমোনিয়া প্রতিরোধ",
    doseNumberBn: "২য় ডোজ",
    costBn: "সম্পূর্ণ বিনামূল্যে",
    centerCategoryBn: "সকল সরকারি ইপিআই বুথ ও টিকাদান কেন্দ্র",
    importantNotesBn: "১ম ডোজের কমপক্ষে ৪ সপ্তাহ পর ২য় ডোজ দিতে হবে।",
  },
  {
    id: "vax-penta-3",
    vaccineNameBn: "পেন্টাভ্যালেন্ট-৩, ওপিভি-৩, আইপিভি ও পিসিভি-৩",
    vaccineNameEn: "Pentavalent-3 + OPV-3 + IPV + PCV-3",
    targetAgeBn: "শিশুর বয়স ১৪ সপ্তাহ (সাড়ে তিন মাস)",
    preventsDiseaseBn: "ডিপথেরিয়া, পোলিও (ইনজেকশন ও ড্রপ উভয়ই) এবং মারাত্মক নিউমোনিয়া",
    doseNumberBn: "৩য় ডোজ ও ফ্র্যাকশনাল আইপিভি",
    costBn: "সম্পূর্ণ বিনামূল্যে",
    centerCategoryBn: "সকল সরকারি টিকাদান ক্লিনিক",
    importantNotesBn: "প্রাথমিক ডোজ সম্পন্ন হলে শিশুমৃত্যুর বড় কারণগুলো থেকে দীর্ঘস্থায়ী সুরক্ষা পাওয়া যায়।",
  },
  {
    id: "vax-mr-1",
    vaccineNameBn: "এমআর-১ (হাম ও রুবেলা ১ম ডোজ)",
    vaccineNameEn: "Measles & Rubella (MR-1)",
    targetAgeBn: "শিশুর বয়স ৯ মাস পূর্ণ হলে",
    preventsDiseaseBn: "হাম ও জন্মগত রুবেলা সিন্ড্রোম",
    doseNumberBn: "১ম ডোজ (ডান উরুর উপরিভাগে)",
    costBn: "সম্পূর্ণ বিনামূল্যে",
    centerCategoryBn: "সকল সরকারি হাসপাতাল ও ইপিআই কেন্দ্র",
    importantNotesBn: "৯ মাস পূর্ণ হওয়ার সাথে সাথেই এই টিকা দেওয়া বাধ্যতামূলক।",
  },
  {
    id: "vax-mr-2",
    vaccineNameBn: "এমআর-২ (হাম ও রুবেলা বুস্টার ডোজ)",
    vaccineNameEn: "Measles & Rubella (MR-2)",
    targetAgeBn: "শিশুর বয়স ১৫ মাস পূর্ণ হলে",
    preventsDiseaseBn: "হাম ও রুবেলা রোগ থেকে আজীবন পূর্ণাঙ্গ প্রতিরোধ",
    doseNumberBn: "২য় ডোজ (বুস্টার)",
    costBn: "সম্পূর্ণ বিনামূল্যে",
    centerCategoryBn: "সকল সরকারি টিকাদান কেন্দ্র",
    importantNotesBn: "শিশুর টিকা কার্ডটি সবসময় যত্নসহকারে সংরক্ষণ করুন। স্কুল ভর্তি ও পাসপোর্টে প্রয়োজন হয়।",
  },
  {
    id: "vax-hpv",
    vaccineNameBn: "এইচপিভি (HPV) জরায়ুমুখ ক্যানসার প্রতিরোধী টিকা",
    vaccineNameEn: "Human Papillomavirus Vaccine (HPV)",
    targetAgeBn: "১০ থেকে ১৪ বছর বয়সী কিশোরী (৫ম থেকে ৯ম শ্রেণি)",
    preventsDiseaseBn: "নারীদের জরায়ুমুখের ক্যানসার (Cervical Cancer)",
    doseNumberBn: "১টি মাত্র ডোজ",
    costBn: "সম্পূর্ণ বিনামূল্যে (জাতীয় টিকাদান ক্যাম্পেইন)",
    centerCategoryBn: "বিদ্যালয় টিকাদান টিম ও নিকটস্থ সরকারি স্বাস্থ্য কমপ্লেক্স",
    importantNotesBn: "অনলাইন পোর্টাল vaxepi.gov.bd তে ১৭ ডিজিটের জন্মনিবন্ধন দিয়ে রেজিস্ট্রেশন করতে হবে।",
  },
];

// 4. INCOME TAX (আয়কর রিটার্ন ২০২৬) & UTILITY BILLS GUIDELINES
export const INCOME_TAX_SLABS: IncomeTaxSlab[] = [
  {
    tierBn: "প্রথম ৩,৫০,০০০ টাকা পর্যন্ত (নারী ও ৬৫+ বয়স্কদের ক্ষেত্রে ৪,০০,০০০ টাকা)",
    taxRatePercent: 0,
    descriptionBn: "সম্পূর্ণ করমুক্ত আয়সীমা। কোনো কর দেওয়া লাগবে না।",
  },
  {
    tierBn: "পরবর্তী ১,০০,০০০ টাকা পর্যন্ত",
    taxRatePercent: 5,
    descriptionBn: "ন্যূনতম করের হার প্রযোজ্য।",
  },
  {
    tierBn: "পরবর্তী ৪,০০,০০০ টাকা পর্যন্ত",
    taxRatePercent: 10,
    descriptionBn: "মাঝারি আয়ের সাধারণ কর হার।",
  },
  {
    tierBn: "পরবর্তী ৫,০০,০০০ টাকা পর্যন্ত",
    taxRatePercent: 15,
    descriptionBn: "উচ্চ মধ্যবিত্ত করদাতাদের জন্য।",
  },
  {
    tierBn: "পরবর্তী ৫,০০,০০০ টাকা পর্যন্ত",
    taxRatePercent: 20,
    descriptionBn: "উচ্চ আয়সীমা কর স্তর।",
  },
  {
    tierBn: "অবশিষ্ট মোট আয়ের ওপর",
    taxRatePercent: 25,
    descriptionBn: "সর্বোচ্চ স্ল্যাব কর প্রযোজ্য।",
  },
];

export const UTILITY_BILL_GUIDELINES: UtilityBillGuideline[] = [
  {
    id: "util-electricity",
    serviceCategoryBn: "বিদ্যুৎ বিল (ডিপিডিসি, ডেসকো, পল্লী বিদ্যুৎ ও নেসকো)",
    organizationBn: "DPDC, DESCO, BREB (পল্লী বিদ্যুৎ) ও NESCO",
    supportedMethods: ["বিকাশ (bKash)", "নগদ (Nagad)", "রকেট (Rocket)", "উপায় (Upay)", "ব্যাংক অনলাইন / কার্ড"],
    stepsBn: [
      "বিকাশ/নগদ অ্যাপে ঢুকে 'Pay Bill' (পে বিল) অপশনে যান এবং 'Electricity' সিলেক্ট করুন।",
      "আপনার বিতরণ কোম্পানি (যেমন ডিপিডিসি পোস্টপেইড বা ডেসকো প্রিপেইড) বেছে নিন।",
      "বিদ্যুৎ বিলের কাগজে থাকা 'Customer Account No.' অথবা 'Meter No.' প্রবেশ করান।",
      "মাস ও বিলের পরিমাণ স্বয়ংক্রিয়ভাবে ভেসে উঠবে, যাচাই করে পিন দিয়ে কনফার্ম করুন।",
      "প্রিপেইড মিটারের ক্ষেত্রে এসএমএস ও অ্যাপে ২০ ডিজিটের টোকেন কোড পাবেন, যা মিটারে টাইপ করে এন্টার চাপতে হবে।",
    ],
    helpline: "ডেসকো: ১৬১২০, ডিপিডিসি: ১৬১১৬, পল্লী বিদ্যুৎ: ১৬৬১৬",
    officialPortalUrl: "https://dpdc.org.bd",
    prepaidCardRechargeInfoBn: "যেকোনো ব্যাংক বা এমএফএস থেকে টোকেন নিয়ে সরাসরি কীপ্যাড মিটারে ডায়াল করতে পারবেন।",
  },
  {
    id: "util-wasa",
    serviceCategoryBn: "ঢাকা ওয়াসা পানির বিল ও পানির গাড়ি বুকিং",
    organizationBn: "ঢাকা পানি সরবরাহ ও পয়ঃনিষ্কাশন কর্তৃপক্ষ (DWASA)",
    supportedMethods: ["বিকাশ", "নগদ", "রকেট", "সোনালী ই-সেবা", "ব্র্যাক ও সাউথইস্ট ব্যাংক"],
    stepsBn: [
      "বিকাশ অ্যাপে Pay Bill > Water > 'Dhaka WASA' নির্বাচন করুন।",
      "পানির বিলের কাগজে থাকা ১২ ডিজিটের 'WASA Account Number' টাইপ করুন।",
      "বিলের বকেয়া ব্যালেন্স দেখে কনফার্ম করে পিন দিন। সাথে সাথে ডিজিটাল রসিদ ডাউনলোড করতে পারবেন।",
      "জরুরি পানির গাড়ি (Bowser) পেতে ১৬১৬২ নম্বরে কল করে মোডস জোনে অর্ডার করুন।",
    ],
    helpline: "১৬১৬২ (ঢাকা ওয়াসা হটলাইন ২৪/৭)",
    officialPortalUrl: "https://dwasa.org.bd",
  },
  {
    id: "util-titas-gas",
    serviceCategoryBn: "তিতাস গ্যাস প্রিপেইড কার্ড রিচার্জ ও পোস্টপেইড বিল",
    organizationBn: "তিতাস গ্যাস ট্রান্সমিশন অ্যান্ড ডিস্ট্রিবিউশন কোম্পানি লিমিটেড",
    supportedMethods: ["এনএফসি মোবাইল রিচার্জ (NFC App)", "ইউসিবি ব্যাংক", "সোনালী ব্যাংক", "বিকাশ পয়েন্ট"],
    stepsBn: [
      "পোস্টপেইড (বাসাবাড়ির চুলার বিল): বিকাশ/নগদ অ্যাপ থেকে Titas Gas সিলেক্ট করে গ্রাহক কোড দিয়ে এক ক্লিকে পরিশোধ করুন।",
      "প্রিপেইড স্মার্ট কার্ড রিচার্জ: মোবাইলে NFC অন করে 'Titas Gas Prepaid' অ্যাপে কার্ডটি মোবাইলের পেছনে ঠেকিয়ে রিচার্জ করুন।",
      "কার্ডে টাকা লোড হওয়ার পর প্রিপেইড মিটারের 'A' বাটন চেপে কার্ডটি মিটারের সেন্সরে ৫ সেকেন্ড ধরে রাখুন।",
      "জরুরি গ্যাস লিকেজ বা কোনো সমস্যায় তিতাস হেল্পলাইন ১৬৪৯৬ নম্বরে অবিলম্বে কল করুন।",
    ],
    helpline: "১৬৪৯৬ (তিতাস গ্যাস জরুরি অভিযোগ কল সেন্টার)",
    officialPortalUrl: "https://titasgas.org.bd",
    prepaidCardRechargeInfoBn: "কার্ডে ব্যালেন্স শেষ হওয়ার আগে জরুরি ব্যালেন্স নিতে মিটারের 'B' বাটন চেপে ধরে রাখুন।",
  },
  {
    id: "util-tax-return",
    serviceCategoryBn: "অনলাইনে আয়কর রিটার্ন দাখিল (e-Return) ও ই-ট্যাক্স চালান",
    organizationBn: "জাতীয় রাজস্ব বোর্ড (NBR - National Board of Revenue)",
    supportedMethods: ["ডেবিট/ক্রেডিট কার্ড", "বিকাশ", "নগদ", "রকেট", "এ-চালান (A-Challan)"],
    stepsBn: [
      "অফিসিয়াল পোর্টাল etaxnbr.gov.bd-তে প্রবেশ করে আপনার জাতীয় পরিচয়পত্র (NID) ও নিজের নামের বায়োমেট্রিক সিম দিয়ে সাইন ইন করুন।",
      "আপনার আয় (বেতন, বাড়িভাড়া, ব্যবসা বা ব্যাংকের মুনাফা) এবং সম্পদের পরিমাণ ঘরে ঘরে বসান।",
      "সিস্টেম স্বয়ংক্রিয়ভাবে আপনার প্রদেয় কর হিসাব করে দেবে। প্রযোজ্য হলে অনলাইনে চালানের মাধ্যমে কর পরিশোধ করুন।",
      "রিটার্ন সাবমিট করার সাথে সাথে ট্যাক্স একনলেজমেন্ট স্লিপ ও কর প্রশংসাপত্র (Tax Certificate) তাৎক্ষণিক ডাউনলোড করুন।",
    ],
    helpline: "০৯৬১২৭১৭১৭১ (এনবিআর ই-রিটার্ন হেল্পলাইন)",
    officialPortalUrl: "https://etaxnbr.gov.bd",
  },
];

// 5. SHARE MARKET (DSE & CSE) LIVE INFORMATION
export const SHARE_MARKET_DATA: ShareMarketOverview = {
  dsex: { index: 5364.82, change: 28.45, changePercent: 0.53 },
  dse30: { index: 1948.15, change: 11.20, changePercent: 0.58 },
  dses: { index: 1192.60, change: 5.75, changePercent: 0.49 },
  caspi: { index: 14932.10, change: 62.40, changePercent: 0.42 },
  dailyTurnoverCrore: 584.62,
  totalIssuesTraded: 396,
  advancedCount: 224,
  declinedCount: 112,
  unchangedCount: 60,
  tradingHoursBn: "সকাল ১০:০০ টা থেকে দুপুর ২:২০ টা পর্যন্ত (রবিবার থেকে বৃহস্পতিবার)",
  topGainers: [
    {
      ticker: "SQURPHARMA",
      nameBn: "স্কয়ার ফার্মাসিউটিক্যালস",
      category: "A",
      closePrice: 224.50,
      changePrice: 6.80,
      changePercent: 3.12,
      volumeShares: "১৮.৫ লাখ",
      turnoverCrore: 41.5,
      status: "up",
    },
    {
      ticker: "BRACBANK",
      nameBn: "ব্র্যাক ব্যাংক পিএলসি",
      category: "A",
      closePrice: 61.20,
      changePrice: 2.10,
      changePercent: 3.55,
      volumeShares: "৩২.১ লাখ",
      turnoverCrore: 19.6,
      status: "up",
    },
    {
      ticker: "GP",
      nameBn: "গ্রামীণফোন লিমিটেড",
      category: "A",
      closePrice: 318.40,
      changePrice: 8.60,
      changePercent: 2.78,
      volumeShares: "৯.২ লাখ",
      turnoverCrore: 29.3,
      status: "up",
    },
    {
      ticker: "LHBL",
      nameBn: "লাফার্জহোলসিম বাংলাদেশ",
      category: "A",
      closePrice: 68.90,
      changePrice: 2.40,
      changePercent: 3.61,
      volumeShares: "১৪.৩ লাখ",
      turnoverCrore: 9.8,
      status: "up",
    },
  ],
  topLosers: [
    {
      ticker: "BEXIMCO",
      nameBn: "বেক্সিমকো লিমিটেড",
      category: "A",
      closePrice: 112.40,
      changePrice: -2.80,
      changePercent: -2.43,
      volumeShares: "৭.৮ লাখ",
      turnoverCrore: 8.7,
      status: "down",
    },
    {
      ticker: "BATBC",
      nameBn: "ব্রিটিশ আমেরিকান টোব্যাকো বিডি",
      category: "A",
      closePrice: 382.10,
      changePrice: -6.50,
      changePercent: -1.67,
      volumeShares: "৩.১ লাখ",
      turnoverCrore: 11.8,
      status: "down",
    },
    {
      ticker: "ORIONPHARM",
      nameBn: "ওরিয়ন ফার্মা লিমিটেড",
      category: "A",
      closePrice: 74.30,
      changePrice: -1.90,
      changePercent: -2.49,
      volumeShares: "৬.৫ লাখ",
      turnoverCrore: 4.8,
      status: "down",
    },
  ],
  mostActive: [
    {
      ticker: "SQURPHARMA",
      nameBn: "স্কয়ার ফার্মাসিউটিক্যালস",
      category: "A",
      closePrice: 224.50,
      changePrice: 6.80,
      changePercent: 3.12,
      volumeShares: "১৮.৫ লাখ",
      turnoverCrore: 41.5,
      status: "up",
    },
    {
      ticker: "GP",
      nameBn: "গ্রামীণফোন লিমিটেড",
      category: "A",
      closePrice: 318.40,
      changePrice: 8.60,
      changePercent: 2.78,
      volumeShares: "৯.২ লাখ",
      turnoverCrore: 29.3,
      status: "up",
    },
    {
      ticker: "CITYBANK",
      nameBn: "দি সিটি ব্যাংক পিএলসি",
      category: "A",
      closePrice: 26.80,
      changePrice: 0.60,
      changePercent: 2.29,
      volumeShares: "৮৪.৫ লাখ",
      turnoverCrore: 22.6,
      status: "up",
    },
  ],
};

// Function to check if Dhaka Stock Exchange is currently open
export function getDseMarketStatus(): { isOpen: boolean; statusTextBn: string; colorClass: string } {
  const now = new Date();
  const utc = now.getTime() + now.getTimezoneOffset() * 60000;
  const bstDate = new Date(utc + 6 * 3600000); // UTC+6 Bangladesh Time
  const day = bstDate.getDay(); // 0=Sun, 1=Mon, 2=Tue, 3=Wed, 4=Thu, 5=Fri, 6=Sat
  const hours = bstDate.getHours();
  const mins = bstDate.getMinutes();
  const totalMins = hours * 60 + mins;

  // Trading days: Sunday (0) through Thursday (4). Friday (5) & Saturday (6) closed.
  if (day === 5 || day === 6) {
    return {
      isOpen: false,
      statusTextBn: "🔴 বাজার বন্ধ (সাপ্তাহিক ছুটি)",
      colorClass: "bg-rose-100 text-rose-800 dark:bg-rose-950/80 dark:text-rose-300 border-rose-200 dark:border-rose-800",
    };
  }

  // Trading Hours: 10:00 AM (600 mins) to 02:20 PM (860 mins)
  if (totalMins >= 600 && totalMins <= 860) {
    return {
      isOpen: true,
      statusTextBn: "🟢 লেনদেন চলছে (Market Open)",
      colorClass: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800 animate-pulse",
    };
  }

  if (totalMins >= 570 && totalMins < 600) {
    return {
      isOpen: false,
      statusTextBn: "🟡 প্রাক-উদ্বোধন (Pre-Opening Session)",
      colorClass: "bg-amber-100 text-amber-800 dark:bg-amber-950/80 dark:text-amber-300 border-amber-200 dark:border-amber-800",
    };
  }

  return {
    isOpen: false,
    statusTextBn: "⚪ লেনদেন বন্ধ (Market Closed)",
    colorClass: "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700",
  };
}
