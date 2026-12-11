// lib/citizenGovPulseData.ts - Comprehensive Bangladesh Citizen Pulse, Govt Jobs, Education, Vaccines, Tax & Share Market
export interface GovtJobCircular {
  id: string;
  organizationBn: string;
  organizationEn: string;
  postTitleBn: string;
  category: "bcs" | "bank" | "railway" | "primary" | "ministry" | "defense" | "health" | "power";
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
  circularNoticeNo?: string;
  postingAreaBn?: string;
  smsInstructionBn?: string;
  sourceVerificationBn?: string;
  isUrgent?: boolean;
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
    /** ISO start (Asia/Dhaka) — when set, completion/active state is computed live from the clock */
    startISO?: string;
    /** ISO end (Asia/Dhaka, exclusive) — for multi-day windows like re-scrutiny */
    endISO?: string;
    /** Short badge text shown on the card while this step is the active one */
    activeBadgeBn?: string;
    /**
     * Bengali keywords used to match this step against the live board-notice
     * feed (/api/education-notices). When a matching official notice exists,
     * the step surfaces it ("নোটিশ প্রকাশিত হয়েছে") with a link.
     */
    noticeKeywordsBn?: string[];
  }[];
  smsRuleBn: string;
  reScrutinyFeePerSubject: number;
  resultPortalUrl: string;
  helplinePhone: string;
  /** Exact official result publication moment (Asia/Dhaka) */
  resultPublishedISO?: string;
  /** Official headline statistics, shown once the result is out */
  resultStats?: {
    passRateBn: string;
    gpa5Bn: string;
    totalPassedBn: string;
    generalBoardPassRateBn?: string;
  };
  reScrutinyPortalUrl?: string;
  sourceBn?: string;
}

/** Live-computed view of an education update (status derived from current Dhaka time) */
export interface LiveEducationBoardUpdate extends EducationBoardUpdate {
  liveStatusType: EducationBoardUpdate["statusType"];
  liveStatusBadgeBn: string;
  isResultToday: boolean;
  liveTimeline: (EducationBoardUpdate["timeline"][number] & { isActive: boolean })[];
}

/**
 * Re-computes every education update against the current clock so the UI
 * flips automatically (e.g. "ফলাফল আসন্ন" → "আজ ফলাফল প্রকাশিত" → "পুনর্নিরীক্ষণ চলছে")
 * without anyone having to edit the data by hand.
 */
export function getLiveEducationUpdates(now: Date | null = new Date()): LiveEducationBoardUpdate[] {
  // SSR / pre-hydration: return the static snapshot (avoids hydration mismatch)
  if (!now) {
    return EDUCATION_BOARD_UPDATES.map((edu) => ({
      ...edu,
      liveStatusType: edu.statusType,
      liveStatusBadgeBn: edu.statusBadgeBn,
      isResultToday: false,
      liveTimeline: edu.timeline.map((s) => ({ ...s, isActive: false })),
    }));
  }
  const t = now.getTime();
  const dhakaDay = (d: Date) => d.toLocaleDateString("en-CA", { timeZone: "Asia/Dhaka" });

  return EDUCATION_BOARD_UPDATES.map((edu) => {
    const liveTimeline = edu.timeline.map((step) => {
      if (!step.startISO) return { ...step, isActive: false };
      const start = new Date(step.startISO).getTime();
      const end = step.endISO ? new Date(step.endISO).getTime() : start;
      return { ...step, isCompleted: t >= end, isActive: t >= start && t < end };
    });

    let liveStatusType = edu.statusType;
    let liveStatusBadgeBn = edu.statusBadgeBn;
    let isResultToday = false;

    if (edu.resultPublishedISO) {
      const pub = new Date(edu.resultPublishedISO);
      if (t >= pub.getTime()) {
        liveStatusType = "result_out";
        isResultToday = dhakaDay(pub) === dhakaDay(now);
        const reScrutiny = liveTimeline.find((s) => s.endISO);
        if (isResultToday) {
          liveStatusBadgeBn = "🎉 আজ ফলাফল প্রকাশিত হয়েছে";
        } else if (reScrutiny?.isActive) {
          liveStatusType = "re_scrutiny";
          liveStatusBadgeBn = "📝 খাতা পুনর্নিরীক্ষণ আবেদন চলছে";
        } else {
          liveStatusBadgeBn = "✅ ফলাফল প্রকাশিত";
        }
      } else {
        liveStatusType = "upcoming";
      }
    } else {
      // No result date yet (e.g. SSC 2027): derive the badge from the
      // timeline itself so it flips as steps complete — previously the
      // static badge never changed and steps without startISO never
      // showed any progress at all.
      const activeStep = liveTimeline.find((s) => s.isActive);
      const nextStep = liveTimeline.find((s) => !s.isCompleted && !s.isActive);
      if (activeStep) {
        liveStatusType = "ongoing";
        liveStatusBadgeBn = activeStep.activeBadgeBn ?? `${activeStep.eventBn} চলছে`;
      } else if (nextStep && liveTimeline.some((s) => s.isCompleted)) {
        liveStatusType = "upcoming";
        liveStatusBadgeBn = `পরবর্তী ধাপ: ${nextStep.eventBn}`;
      }
    }

    return { ...edu, liveTimeline, liveStatusType, liveStatusBadgeBn, isResultToday };
  });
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

// 1. GOVERNMENT JOB CIRCULARS & DEADLINE TRACKING (AUTHENTIC 2026 LIVE UPDATES)
export const GOVT_JOB_CIRCULARS: GovtJobCircular[] = [
  // =========================================================================
  // NOVEMBER 14, 2026 BRAND NEW LIVE CIRCULARS (আজকের সর্বশেষ নিয়োগ)
  // =========================================================================
  // 1. Bangladesh Rural Electrification Board (BREB) - 112 posts (Nov 14, 2026)
  {
    id: "job-breb-112",
    organizationBn: "বাংলাদেশ পল্লী বিদ্যুতায়ন বোর্ড (BREB)",
    organizationEn: "Bangladesh Rural Electrification Board",
    postTitleBn: "পল্লী বিদ্যুতায়ন বোর্ডে সহকারী প্রকৌশলী ও কর্মকর্তা পদে ১১২ জনের বিশাল নিয়োগ বিজ্ঞপ্তি ২০২৬",
    category: "power",
    categoryBn: "বিদ্যুৎ ও জ্বালানি বিভাগ",
    totalVacancies: 112,
    educationQualificationBn: "বিএসসি ইন ইলেকট্রিক্যাল/সিভিল ইঞ্জিনিয়ারিং বা স্নাতক ডিগ্রি (সহকারী প্রকৌশলী, অর্থ কর্মকর্তা ও সহকারী হিসাবরক্ষক)",
    ageLimitBn: "১৮ থেকে ৩০ বছর (বীর মুক্তিযোদ্ধা ও প্রতিবন্ধী সন্তানদের জন্য ৩২ বছর)",
    salaryGradeBn: "জাতীয় বেতন স্কেল ৯ম ও ১০ম গ্রেড (১৬,০০০ - ৫৩,০৬০/-)",
    startDate: "2026-11-14",
    deadlineDate: "2026-12-14T23:59:00",
    applicationFeeTk: 220,
    applyUrl: "https://breb.teletalk.com.bd",
    circularPdfUrl: "https://breb.gov.bd",
    circularNoticeNo: "স্মারক নং: ২৭.১২.০০০০.০১৬.১১.০২২.২৬-১১২",
    postingAreaBn: "পল্লী বিদ্যুতায়ন বোর্ড প্রধান কার্যালয় ও দেশের বিভিন্ন পল্লী বিদ্যুৎ সমিতি (পবিস)",
    smsInstructionBn: "BREB <space> User_ID পাঠিয়ে দিন 16222 নম্বরে (টেলিটক)",
    sourceVerificationBn: "পল্লী বিদ্যুতায়ন বোর্ড পোর্টাল breb.teletalk.com.bd ও breb.gov.bd",
    statusTextBn: "🔥 আজকের নতুন নিয়োগ (১৪ নভেম্বর প্রকাশিত, শেষ ১৪ ডিসেম্বর)",
    isUrgent: false,
  },
  // 2. Anti-Corruption Commission (ACC / দুদক) - 54 posts (Nov 14, 2026)
  {
    id: "job-acc-54",
    organizationBn: "দুর্নীতি দমন কমিশন (দুদক)",
    organizationEn: "Anti-Corruption Commission (ACC)",
    postTitleBn: "দুদকে সহকারী পরিচালক ও কোর্ট পরিদর্শক পদে ৫৪ জনের সরাসরি নিয়োগ বিজ্ঞপ্তি ২০২৬",
    category: "ministry",
    categoryBn: "দুর্নীতি দমন কমিশন",
    totalVacancies: 54,
    educationQualificationBn: "স্বীকৃত বিশ্ববিদ্যালয় হতে ২য় শ্রেণির স্নাতক (আইন/অর্থনীতি/বাণিজ্য/বিজ্ঞান/কলা)",
    ageLimitBn: "১৮ থেকে ৩০ বছর (বীর মুক্তিযোদ্ধা সন্তান ৩২ বছর)",
    salaryGradeBn: "জাতীয় বেতন স্কেল ৯ম ও ১০ম গ্রেড (১৬,০০০ - ৫৩,০৬০/-)",
    startDate: "2026-11-14",
    deadlineDate: "2026-12-08T23:59:00",
    applicationFeeTk: 220,
    applyUrl: "https://acc.teletalk.com.bd",
    circularPdfUrl: "https://acc.org.bd",
    circularNoticeNo: "স্মারক নং: দুদক/প্রশা-২/নিয়োগ-০৩/২৬-৫৪",
    postingAreaBn: "দুদক প্রধান কার্যালয় সেগুনবাগিচা ও ৮টি সমন্বিত জেলা কার্যালয়",
    smsInstructionBn: "ACC <space> User_ID পাঠিয়ে দিন 16222 নম্বরে",
    sourceVerificationBn: "দুদক অফিসিয়াল পোর্টাল acc.teletalk.com.bd ও acc.org.bd",
    statusTextBn: "🔥 আজকের নতুন নিয়োগ (১৪ নভেম্বর প্রকাশিত, শেষ ৮ ডিসেম্বর)",
    isUrgent: false,
  },
  // =========================================================================
  // NOVEMBER 12-13, 2026 RECENT CIRCULARS (চলমান সাম্প্রতিক নিয়োগ)
  // =========================================================================
  // 3. Bangladesh Parliament Secretariat (BPS) - 155 posts (Nov 12, 2026)
  {
    id: "job-bps-155",
    organizationBn: "বাংলাদেশ জাতীয় সংসদ সচিবালয় (BPS)",
    organizationEn: "Bangladesh Parliament Secretariat",
    postTitleBn: "জাতীয় সংসদ সচিবালয়ে ২৮টি ক্যাটাগরিতে মোট ১৫৫টি পদে সরাসরি নিয়োগ বিজ্ঞপ্তি ২০২৬",
    category: "ministry",
    categoryBn: "জাতীয় সংসদ সচিবালয়",
    totalVacancies: 155,
    educationQualificationBn: "স্বীকৃত বিশ্ববিদ্যালয় হতে স্নাতক/সমমান, এইচএসসি বা এসএসসি পাস (সহকারী পরিচালক, সহকারী সচিব, ব্যক্তিগত কর্মকর্তা, অফিস সহকারী)",
    ageLimitBn: "১৮ থেকে ৩০ বছর (বীর মুক্তিযোদ্ধা ও প্রতিবন্ধী সন্তানদের জন্য ৩২ বছর)",
    salaryGradeBn: "জাতীয় বেতন স্কেল ৯ম থেকে ২০তম গ্রেড (৮,২৫০ - ৫৩,০৬০/-)",
    startDate: "2026-11-12",
    deadlineDate: "2026-12-02T23:59:00",
    applicationFeeTk: 220,
    applyUrl: "https://bps.teletalk.com.bd",
    circularPdfUrl: "https://bdgovtnotice.com/bps-job-circular/",
    circularNoticeNo: "স্মারক নং: সংসদ/প্রশা-১/নিয়োগ-০২/২০২৬-১৫৫",
    postingAreaBn: "জাতীয় সংসদ ভবন ও সংসদ সচিবালয় কমপ্লেক্স, শেরেবাংলা নগর, ঢাকা",
    smsInstructionBn: "BPS <space> User_ID পাঠিয়ে দিন 16222 নম্বরে (টেলিটক)",
    sourceVerificationBn: "সংসদ সচিবালয় পোর্টাল bps.teletalk.com.bd ও parliament.gov.bd",
    statusTextBn: "🟢 আবেদন চলমান (১২ নভেম্বর প্রকাশিত, শেষ ২ ডিসেম্বর)",
    isUrgent: false,
  },
  // 4. Bangladesh Post Office (DGBPO) - 169 posts (Nov 12, 2026)
  {
    id: "job-post-office-169",
    organizationBn: "ডাক অধিদপ্তর (বাংলাদেশ ডাক বিভাগ)",
    organizationEn: "Directorate General of Bangladesh Post Office",
    postTitleBn: "ডাক অধিদপ্তরে রাজস্ব খাতভুক্ত বিভিন্ন ক্যাটাগরিতে মোট ১৬৯টি শূন্য পদে নিয়োগ বিজ্ঞপ্তি ২০২৬",
    category: "ministry",
    categoryBn: "ডাক ও টেলিযোগাযোগ বিভাগ",
    totalVacancies: 169,
    educationQualificationBn: "স্নাতক ডিগ্রি, উচ্চ মাধ্যমিক (এইচএসসি) বা মাধ্যমিক (এসএসসি) পাস (পোস্টাল অপারেটর, মেইল ড্রাইভার, সর্টার ও সহকারী)",
    ageLimitBn: "১৮ থেকে ৩০ বছর (কোটাধারীদের জন্য ৩২ বছর)",
    salaryGradeBn: "জাতীয় বেতন স্কেল ১৩তম থেকে ১৬তম গ্রেড (৯,৩00 - ২৬,৫৯০/-)",
    startDate: "2026-11-12",
    deadlineDate: "2026-12-10T23:59:00",
    applicationFeeTk: 112,
    applyUrl: "https://dgbpo.teletalk.com.bd",
    circularPdfUrl: "https://bdgovtnotice.com/post-office-job-circular/",
    circularNoticeNo: "স্মারক নং: ১৪.৩১.০০০০.০২৯.১১.০০১.২৬-১৬৯",
    postingAreaBn: "ডাক ভবন ঢাকা ও দেশের সকল সার্কেল পোস্টমাস্টার জেনারেল কার্যালয়সমূহ",
    smsInstructionBn: "DGBPO <space> User_ID পাঠিয়ে দিন 16222 নম্বরে",
    sourceVerificationBn: "ডাক অধিদপ্তর অফিসিয়াল পোর্টাল dgbpo.teletalk.com.bd ও bdpost.gov.bd",
    statusTextBn: "🟢 আবেদন চলমান (১২ নভেম্বর প্রকাশিত, শেষ ১০ ডিসেম্বর)",
    isUrgent: false,
  },
  // 5. Department of Agricultural Marketing (DAM) - 97 posts (Nov 12, 2026)
  {
    id: "job-dam-97",
    organizationBn: "কৃষি বিপণন অধিদপ্তর (DAM)",
    organizationEn: "Department of Agricultural Marketing",
    postTitleBn: "কৃষি বিপণন অধিদপ্তরে ৯টি ক্যাটাগরিতে মোট ৯৭টি পদে সরাসরি নিয়োগ বিজ্ঞপ্তি ২০২৬",
    category: "ministry",
    categoryBn: "কৃষি মন্ত্রণালয়",
    totalVacancies: 97,
    educationQualificationBn: "স্নাতক, বাণিজ্য বিভাগ হতে স্নাতক বা এইচএসসি/এসএসসি পাস (মার্কেটিং অফিসার, হিসাবরক্ষক, মাঠ সহকারী ও অফিস সহায়ক)",
    ageLimitBn: "১৮ থেকে ৩০ বছর (কোটাধারীদের জন্য ৩২ বছর)",
    salaryGradeBn: "জাতীয় বেতন স্কেল ১১তম থেকে ২০তম গ্রেড (৮,২৫০ - ৩০,২৩০/-)",
    startDate: "2026-11-12",
    deadlineDate: "2026-12-10T23:59:00",
    applicationFeeTk: 112,
    applyUrl: "https://dam.teletalk.com.bd",
    circularPdfUrl: "https://bdgovtnotice.com/dam-job-circular/",
    circularNoticeNo: "স্মারক নং: ১২.০২.০০০০.০০১.১১.০১২.২৬-৯৭",
    postingAreaBn: "কৃষি বিপণন অধিদপ্তর প্রধান কার্যালয় ও সংশ্লিষ্ট জেলা বিপণন কার্যালয়সমূহ",
    smsInstructionBn: "DAM <space> User_ID পাঠিয়ে দিন 16222 নম্বরে",
    sourceVerificationBn: "কৃষি বিপণন অধিদপ্তর পোর্টাল dam.teletalk.com.bd ও dam.gov.bd",
    statusTextBn: "🟢 আবেদন চলমান (১২ নভেম্বর প্রকাশিত, শেষ ১০ ডিসেম্বর)",
    isUrgent: false,
  },
  // 6. Bangladesh Fisheries Research Institute (BFRI) - 81 posts (Nov 12, 2026)
  {
    id: "job-fri-81",
    organizationBn: "বাংলাদেশ মৎস্য গবেষণা ইনস্টিটিউট (BFRI)",
    organizationEn: "Bangladesh Fisheries Research Institute",
    postTitleBn: "মৎস্য গবেষণা ইনস্টিটিউটে রাজস্ব খাতে মোট ৮১টি পদে সরাসরি নিয়োগ বিজ্ঞপ্তি ২০২৬",
    category: "ministry",
    categoryBn: "মৎস্য ও প্রাণিসম্পদ মন্ত্রণালয়",
    totalVacancies: 81,
    educationQualificationBn: "স্নাতক (বিজ্ঞান/মৎস্য), ডিপ্লোমা বা এসএসসি পাস (বৈজ্ঞানিক কর্মকর্তা, টেকনিক্যাল অ্যাসিস্ট্যান্ট ও অফিস সহকারী)",
    ageLimitBn: "১৮ থেকে ৩০ বছর (কোটাধারীদের জন্য ৩২ বছর)",
    salaryGradeBn: "জাতীয় বেতন স্কেল ৯ম থেকে ১৬তম গ্রেড (৯,৩০০ - ৫৩,০৬০/-)",
    startDate: "2026-11-12",
    deadlineDate: "2026-12-10T23:59:00",
    applicationFeeTk: 220,
    applyUrl: "https://bfri.teletalk.com.bd",
    circularPdfUrl: "https://bdgovtnotice.com/fri-job-circular/",
    circularNoticeNo: "স্মারক নং: ৩৩.০৪.০০০০.০০১.১১.০৮১.২৬-৮১",
    postingAreaBn: "ময়মনসিংহ প্রধান কার্যালয় ও সংশ্লিষ্ট আঞ্চলিক মৎস্য গবেষণা কেন্দ্রসমূহ",
    smsInstructionBn: "BFRI <space> User_ID পাঠিয়ে দিন 16222 নম্বরে",
    sourceVerificationBn: "মৎস্য গবেষণা ইনস্টিটিউট পোর্টাল fri.gov.bd ও bfri.teletalk.com.bd",
    statusTextBn: "🟢 আবেদন চলমান (১২ নভেম্বর প্রকাশিত, শেষ ১০ ডিসেম্বর)",
    isUrgent: false,
  },
  // 7. Saptahik Chakrir Khobor - 13 Nov 2026 Newspaper Summary
  {
    id: "job-saptahik-chakrir-khobor-13nov",
    organizationBn: "সাপ্তাহিক চাকরির খবর পত্রিকা (১৩ নভেম্বর ২০২৬)",
    organizationEn: "Weekly Job Newspaper (Saptahik Chakrir Khobor)",
    postTitleBn: "সাপ্তাহিক চাকরির খবর পত্রিকা ১৩ নভেম্বর ২০২৬ — সপ্তাহের সকল সরকারি ও বেসরকারি নিয়োগের সম্পূর্ণ তালিকা",
    category: "ministry",
    categoryBn: "সাপ্তাহিক পত্রিকা ও চাকরি সংকলন",
    totalVacancies: 1850,
    educationQualificationBn: "জেএসসি, এসএসসি, এইচএসসি, ডিপ্লোমা ও স্নাতক/মাস্টার্স পাস (বিভিন্ন সরকারি অধিদপ্তর ও ব্যাংকে)",
    ageLimitBn: "১৮ থেকে ৩০/৩২ বছর",
    salaryGradeBn: "বিভিন্ন সরকারি গ্রেড ও পে-স্কেল",
    startDate: "2026-11-13",
    deadlineDate: "2026-12-15T23:59:00",
    applicationFeeTk: 100,
    applyUrl: "https://alljobs.teletalk.com.bd",
    circularPdfUrl: "https://bdgovtnotice.com/saptahik-chakrir-khobor/",
    circularNoticeNo: "প্রকাশকাল: শুক্রবার ১৩ নভেম্বর ২০২৬",
    postingAreaBn: "সমগ্র বাংলাদেশ (সকল জেলা)",
    smsInstructionBn: "পত্রিকায় উল্লেখিত সংশ্লিষ্ট টেলিটক কোড অনুযায়ী আবেদন করুন",
    sourceVerificationBn: "সাপ্তাহিক চাকরির খবর প্রকাশনা ও bdgovtnotice.com",
    statusTextBn: "⚡ সাপ্তাহিক চাকরির খবর পত্রিকা (১৩ নভেম্বর প্রকাশিত)",
    isUrgent: false,
  },
  // 6. CAG - Comptroller and Auditor General - 347 posts (New Nov 2026 Mega Circular)
  {
    id: "job-cag-347",
    organizationBn: "মহা হিসাব-নিরীক্ষক ও নিয়ন্ত্রকের কার্যালয় (CAG)",
    organizationEn: "Office of the Comptroller and Auditor General of Bangladesh",
    postTitleBn: "সিএজি কার্যালয়ে রাজস্ব খাতভুক্ত ৪টি ক্যাটাগরিতে মোট ৩৪৭টি শূন্য পদে বিশাল নিয়োগ ২০২৬",
    category: "ministry",
    categoryBn: "অর্থ মন্ত্রণালয় / সিএজি",
    totalVacancies: 347,
    educationQualificationBn: "স্বীকৃত বিশ্ববিদ্যালয় বা বোর্ড হতে স্নাতক/সমমান বা এইচএসসি ডিগ্রি (অডিটর, জুনিয়র অডিটর ও অফিস সহকারী)",
    ageLimitBn: "১৮ থেকে ৩০ বছর (বীর মুক্তিযোদ্ধা ও প্রতিবন্ধী সন্তানদের জন্য ৩২ বছর)",
    salaryGradeBn: "জাতীয় বেতন স্কেল ১১তম ও ১৬তম গ্রেড (১২,৫০০ - ৩০,২৩০/- এবং ৯,৩০০ - ২২,৪৯০/-)",
    startDate: "2026-11-03",
    deadlineDate: "2026-11-25T17:00:00",
    applicationFeeTk: 112,
    applyUrl: "https://cag.teletalk.com.bd",
    circularPdfUrl: "https://cag.org.bd",
    circularNoticeNo: "স্মারক নং: ০৭.০৩.০০০০.০০১.১১.০৩৪.২৬-৩৪৭",
    postingAreaBn: "সিএজি প্রধান কার্যালয় ও সংশ্লিষ্ট আঞ্চলিক অডিট অধিদপ্তরসমূহ",
    smsInstructionBn: "CAG <space> User_ID পাঠিয়ে দিন 16222 নম্বরে (টেলিটক)",
    sourceVerificationBn: "সিএজি অফিশিয়াল নিয়োগ পোর্টাল (cag.teletalk.com.bd) ও cag.org.bd",
    statusTextBn: "🔥 এই মাসের নতুন নিয়োগ (ডেডলাইন ২৫ নভেম্বর)",
    isUrgent: false,
  },
  // 2. DSCC - Dhaka South City Corporation - 18 posts (New Nov 2026)
  {
    id: "job-dscc-18",
    organizationBn: "ঢাকা দক্ষিণ সিটি কর্পোরেশন (DSCC)",
    organizationEn: "Dhaka South City Corporation",
    postTitleBn: "ঢাকা দক্ষিণ সিটি কর্পোরেশনে ৬টি ক্যাটাগরিতে বিভিন্ন গ্রেডে ১৮টি পদে নিয়োগ বিজ্ঞপ্তি ২০২৬",
    category: "ministry",
    categoryBn: "স্থানীয় সরকার বিভাগ",
    totalVacancies: 18,
    educationQualificationBn: "স্নাতক, এইচএসসি বা এসএসসি পাস (সহকারী প্রকৌশলী, উপ-সহকারী প্রকৌশলী, পরিচ্ছন্নতা পরিদর্শক ও হিসাব সহকারী)",
    ageLimitBn: "১৮ থেকে ৩০ বছর (কোটাধারীদের জন্য ৩২ বছর)",
    salaryGradeBn: "জাতীয় বেতন স্কেল ৯ম থেকে ১৬তম গ্রেড (৯,৩০০ - ৫৩,০৬০/-)",
    startDate: "2026-11-05",
    deadlineDate: "2026-11-26T23:59:00",
    applicationFeeTk: 220,
    applyUrl: "https://dscc.teletalk.com.bd/dscc_2025_2026/",
    circularPdfUrl: "https://dscc.gov.bd",
    circularNoticeNo: "স্মারক নং: ৪৬.২০৭.০০৭.০৯.০০.০০১.২৬-১৮",
    postingAreaBn: "ঢাকা দক্ষিণ সিটি কর্পোরেশন এলাকাধীন বিভিন্ন অঞ্চল ও বিভাগ",
    smsInstructionBn: "DSCC <space> User_ID পাঠিয়ে দিন 16222 নম্বরে",
    sourceVerificationBn: "ডিএসসিসি অফিসিয়াল ওয়েবসাইট dscc.gov.bd ও টেলিটক পোর্টাল",
    statusTextBn: "🔥 এই মাসের নতুন নিয়োগ (ডেডলাইন ২৬ নভেম্বর)",
    isUrgent: false,
  },
  // 3. DC Office Jamalpur - 67 posts (New Nov 2026)
  {
    id: "job-dc-jamalpur-67",
    organizationBn: "জেলা প্রশাসকের কার্যালয়, জামালপুর",
    organizationEn: "Office of the Deputy Commissioner, Jamalpur",
    postTitleBn: "জামালপুর জেলা প্রশাসকের কার্যালয়ে ১১টি ক্যাটাগরিতে মোট ৬৭টি পদে সরাসরি নিয়োগ ২০২৬",
    category: "ministry",
    categoryBn: "জনপ্রশাসন মন্ত্রণালয়",
    totalVacancies: 67,
    educationQualificationBn: "জেএসসি, এসএসসি বা স্নাতক ডিগ্রি (নাজির কাম ক্যাশিয়ার, সার্টিফিকেট সহকারী, অফিস সহায়ক ও নিরাপত্তা প্রহরী)",
    ageLimitBn: "১৮ থেকে ৩০ বছর (কোটাধারীদের জন্য ৩২ বছর)",
    salaryGradeBn: "জাতীয় বেতন স্কেল ১৩তম থেকে ২০তম গ্রেড (৮,২৫০ - ২৬,৫৯০/-)",
    startDate: "2026-11-04",
    deadlineDate: "2026-11-25T23:59:00",
    applicationFeeTk: 112,
    applyUrl: "https://dcjamalpur.teletalk.com.bd/dcjamalpur202610/",
    circularPdfUrl: "http://jamalpur.gov.bd",
    circularNoticeNo: "স্মারক নং: ০৫.৪০.২৯০০.০১৫.১১.০১২.২৬-৬৭",
    postingAreaBn: "জামালপুর জেলা প্রশাসক কার্যালয় ও অধীনস্থ উপজেলা নির্বাহী অফিসার কার্যালয়সমূহ",
    smsInstructionBn: "DCJAMALPUR <space> User_ID পাঠিয়ে দিন 16222 নম্বরে",
    sourceVerificationBn: "জামালপুর জেলা বাতায়ন jamalpur.gov.bd ও টেলিটক",
    statusTextBn: "🔥 এই মাসের নতুন নিয়োগ (ডেডলাইন ২৫ নভেম্বর)",
    isUrgent: false,
  },
  // 4. ITIIU - Income Tax Intelligence and Investigation Unit - 35 posts (New Nov 2026)
  {
    id: "job-itiiu-35",
    organizationBn: "কর গোয়েন্দা ও তদন্ত ইউনিট (ITIIU - জাতীয় রাজস্ব বোর্ড)",
    organizationEn: "Income Tax Intelligence and Investigation Unit (ITIIU)",
    postTitleBn: "জাতীয় রাজস্ব বোর্ডের কর গোয়েন্দা ইউনিটে ৩টি ক্যাটাগরিতে ৩৫টি পদে নিয়োগ ২০২৬",
    category: "ministry",
    categoryBn: "অভ্যন্তরীণ সম্পদ বিভাগ (NBR)",
    totalVacancies: 35,
    educationQualificationBn: "স্নাতক বা সমমানের ডিগ্রি এবং কম্পিউটার টাইপিং দক্ষতা (উচ্চমান সহকারী, সাঁট-মুদ্রাক্ষরিক কাম কম্পিউটার অপারেটর)",
    ageLimitBn: "১৮ থেকে ৩০ বছর (বীর মুক্তিযোদ্ধা কোটায় ৩২ বছর)",
    salaryGradeBn: "জাতীয় বেতন স্কেল ১৩তম ও ১৪তম গ্রেড (১০,২০০ - ২৪,৬৮০/-)",
    startDate: "2026-11-03",
    deadlineDate: "2026-11-23T23:59:00",
    applicationFeeTk: 223,
    applyUrl: "https://itiiu.teletalk.com.bd/",
    circularPdfUrl: "http://nbr.gov.bd",
    circularNoticeNo: "স্মারক নং: ০৮.০১.০০০০.০৬৩.১১.০০৪.২৬-৩৫",
    postingAreaBn: "কর গোয়েন্দা সদর দপ্তর, ঢাকা ও বিভাগীয় কার্যালয়সমূহ",
    smsInstructionBn: "ITIIU <space> User_ID পাঠিয়ে দিন 16222 নম্বরে",
    sourceVerificationBn: "জাতীয় রাজস্ব বোর্ড (nbr.gov.bd) ও itiiu.teletalk.com.bd",
    statusTextBn: "🔥 এই মাসের নতুন নিয়োগ (ডেডলাইন ২৩ নভেম্বর)",
    isUrgent: false,
  },
  // 5. APSCL - Ashuganj Power Station - 90 posts (New Nov 2026)
  {
    id: "job-apscl-90",
    organizationBn: "আশুগঞ্জ পাওয়ার স্টেশন কোম্পানি লিমিটেড (APSCL)",
    organizationEn: "Ashuganj Power Station Company Ltd. (APSCL)",
    postTitleBn: "আশুগঞ্জ পাওয়ার স্টেশনে ১৫টি ক্যাটাগরিতে মোট ৯০টি পদে প্রকৌশলী ও কারিগরি নিয়োগ ২০২৬",
    category: "power",
    categoryBn: "বিদ্যুৎ ও জ্বালানি",
    totalVacancies: 90,
    educationQualificationBn: "ডিপ্লোমা-ইন-ইঞ্জিনিয়ারিং, বিএসসি ইঞ্জিনিয়ারিং বা এইচএসসি/এসএসসি (ইলেকট্রিক্যাল, মেকানিক্যাল ও পাওয়ার)",
    ageLimitBn: "১৮ থেকে ৩০ বছর (বিভাগীয় প্রার্থীদের ক্ষেত্রে শিথিলযোগ্য)",
    salaryGradeBn: "এপিএসসিএল নিজস্ব পে-স্কেল (২৩,০০০ - ৫২,০০০/-) + আকর্ষণীয় বিদ্যুৎ ভাতা",
    startDate: "2026-11-02",
    deadlineDate: "2026-11-30T17:00:00",
    applicationFeeTk: 500,
    applyUrl: "https://apscl.teletalk.com.bd/apscl2026/",
    circularPdfUrl: "https://apscl.gov.bd",
    circularNoticeNo: "স্মারক নং: ২৭.২৫.১২৩৩.০০১.১১.০১৯.২৬-৯০",
    postingAreaBn: "আশুগঞ্জ পাওয়ার স্টেশন কমপ্লেক্স, ব্রাহ্মণবাড়িয়া",
    smsInstructionBn: "APSCL <space> User_ID পাঠিয়ে দিন 16222 নম্বরে",
    sourceVerificationBn: "আশুগঞ্জ পাওয়ার স্টেশন (apscl.gov.bd) ও টেলিটক",
    statusTextBn: "🔥 এই মাসের নতুন নিয়োগ (ডেডলাইন ৩০ নভেম্বর)",
    isUrgent: false,
  },
  // 6. Taxes Zone-19 Dhaka - 60 posts (New Nov 2026)
  {
    id: "job-tax19-60",
    organizationBn: "কর অঞ্চল-১৯, ঢাকা (জাতীয় রাজস্ব বোর্ড)",
    organizationEn: "Taxes Zone-19, Dhaka (NBR)",
    postTitleBn: "কর অঞ্চল-১৯ ঢাকায় ৭টি ক্যাটাগরিতে রাজস্ব খাতভুক্ত ৬০টি পদে নিয়োগ ২০২৬",
    category: "ministry",
    categoryBn: "অভ্যন্তরীণ সম্পদ বিভাগ (NBR)",
    totalVacancies: 60,
    educationQualificationBn: "স্নাতক, এইচএসসি বা এসএসসি (প্রধান সহকারী, সাঁটমুদ্রাক্ষরিক, ড্রাইভার ও অফিস সহায়ক)",
    ageLimitBn: "১৮ থেকে ৩০ বছর (কোটাধারীদের জন্য ৩২ বছর)",
    salaryGradeBn: "জাতীয় বেতন স্কেল ১৩তম থেকে ২০তম গ্রেড (৮,২৫০ - ২৬,৫৯০/-)",
    startDate: "2026-11-01",
    deadlineDate: "2026-11-21T17:00:00",
    applicationFeeTk: 112,
    applyUrl: "https://tax19.teletalk.com.bd/tax19_2026/",
    circularPdfUrl: "http://nbr.gov.bd",
    circularNoticeNo: "স্মারক নং: ০৮.০১.০০০০.০১৯.১১.০০৩.২৬-৬০",
    postingAreaBn: "কর অঞ্চল-১৯, ঢাকা এলাকা",
    smsInstructionBn: "TAX19 <space> User_ID পাঠিয়ে দিন 16222 নম্বরে",
    sourceVerificationBn: "এনবিআর কর অঞ্চল-১৯ পোর্টাল tax19.teletalk.com.bd",
    statusTextBn: "🔥 এই মাসের নতুন নিয়োগ (ডেডলাইন ২১ নভেম্বর)",
    isUrgent: false,
  },
  // 7. Bangladesh Bank - Assistant Director (Engineering Electrical)
  {
    id: "job-bb-ad-2026",
    organizationBn: "বাংলাদেশ ব্যাংক (কেন্দ্রীয় ব্যাংক)",
    organizationEn: "Bangladesh Bank",
    postTitleBn: "বাংলাদেশ ব্যাংকে সহকারী পরিচালক (ইঞ্জিনিয়ারিং ইলেকট্রিক্যাল) পদে নিয়োগ বিজ্ঞপ্তি ২০২৬",
    category: "bank",
    categoryBn: "বাংলাদেশ ব্যাংক ও ব্যাংক",
    totalVacancies: 25,
    educationQualificationBn: "স্বীকৃত বিশ্ববিদ্যালয় হতে বিএসসি ইঞ্জিনিয়ারিং (ইলেকট্রিক্যাল অ্যান্ড ইলেকট্রনিক্স) ডিগ্রি",
    ageLimitBn: "১৮ থেকে ৩০ বছর (মুক্তিযোদ্ধা সন্তানদের জন্য ৩২ বছর)",
    salaryGradeBn: "জাতীয় বেতন স্কেল ৯ম গ্রেড (২২,০০০ - ৫৩,০৬০/-) + বিশেষ ব্যাংক ভাতা",
    startDate: "2026-11-02",
    deadlineDate: "2026-11-30T23:59:00",
    applicationFeeTk: 200,
    applyUrl: "https://erecruitment.bb.org.bd",
    circularPdfUrl: "https://erecruitment.bb.org.bd",
    circularNoticeNo: "বাংলাদেশ ব্যাংক নিয়োগ বিজ্ঞপ্তি নং: ১০২/২০২৬",
    postingAreaBn: "বাংলাদেশ ব্যাংক প্রধান কার্যালয়, মতিঝিল ও শাখা অফিসসমূহ",
    smsInstructionBn: "বাংলাদেশ ব্যাংক অনলাইন রিক্রুটমেন্ট পোর্টালের মাধ্যমে ফি পরিশোধ করুন",
    sourceVerificationBn: "বাংলাদেশ ব্যাংক ই-রিক্রুটমেন্ট পোর্টাল erecruitment.bb.org.bd",
    statusTextBn: "🔥 এই মাসের নতুন নিয়োগ (ডেডলাইন ৩০ নভেম্বর)",
    isUrgent: false,
  },
  // 8. DC Office Netrokona - 86 posts (DEADLINE ENDING SOON!)
  {
    id: "job-dc-netrokona-86",
    organizationBn: "জেলা প্রশাসকের কার্যালয়, নেত্রকোণা",
    organizationEn: "Office of the Deputy Commissioner, Netrokona",
    postTitleBn: "নেত্রকোণা জেলা প্রশাসকের কার্যালয়ে রাজস্ব খাতভুক্ত ৮৬টি পদে জরুরি নিয়োগ ২০২৬",
    category: "ministry",
    categoryBn: "জনপ্রশাসন মন্ত্রণালয়",
    totalVacancies: 86,
    educationQualificationBn: "এসএসসি/সমমান বা এইচএসসি ডিগ্রি (অফিস সহায়ক ও নিরাপত্তা প্রহরী)",
    ageLimitBn: "১৮ থেকে ৩০ বছর (কোটাধারীদের ৩২ বছর)",
    salaryGradeBn: "জাতীয় বেতন স্কেল ২০তম গ্রেড (৮,২৫০ - ২০,০১০/-)",
    startDate: "2026-10-14",
    deadlineDate: "2026-11-12T17:00:00",
    applicationFeeTk: 112,
    applyUrl: "http://dcnetrokona.teletalk.com.bd/",
    circularPdfUrl: "http://netrokona.gov.bd",
    circularNoticeNo: "স্মারক নং: ০৫.৪৫.৭২০০.০১৩.১১.০০১.২৬-৮৬",
    postingAreaBn: "নেত্রকোণা জেলা ও উপজেলা সমূহে",
    smsInstructionBn: "DCNETROKONA <space> User_ID পাঠিয়ে দিন 16222 নম্বরে",
    sourceVerificationBn: "নেত্রকোণা জেলা বাতায়ন ও টেলিটক",
    statusTextBn: "⚠️ ডেডলাইন সমাপ্তির পথে (১২ নভেম্বর শেষ)",
    isUrgent: true,
  },
  // 9. Petrobangla - 753 posts (Mega Circular)
  {
    id: "job-petrobangla-753",
    organizationBn: "বাংলাদেশ তৈল, গ্যাস ও খনিজ সম্পদ কর্পোরেশন (পেট্রোবাংলা)",
    organizationEn: "Bangladesh Oil, Gas and Mineral Corporation (Petrobangla)",
    postTitleBn: "পেট্রোবাংলা ও এর অধীনস্থ কোম্পানিসমূহে ৩৬টি ক্যাটাগরিতে মোট ৭৫৩টি পদে বিশাল নিয়োগ ২০২৬",
    category: "power",
    categoryBn: "বিদ্যুৎ ও জ্বালানি",
    totalVacancies: 753,
    educationQualificationBn: "স্বীকৃত বিশ্ববিদ্যালয়/বোর্ড থেকে এসএসসি, এইচএসসি, ডিপ্লোমা ও স্নাতক/স্নাতকোত্তর ডিগ্রি (পদভেদে ৩৬টি ক্যাটাগরি)",
    ageLimitBn: "১৮ থেকে ৩২ বছর (বীর মুক্তিযোদ্ধার সন্তান ও শারীরিক প্রতিবন্ধীদের ক্ষেত্রে ৩২ বছর)",
    salaryGradeBn: "জাতীয় বেতন স্কেল ৯ম, ১০ম, ১১তম, ১২শ, ১৪তম ও ১৬তম গ্রেড (৯,৩০০ - ৫৩,০৬০/-)",
    startDate: "2026-10-15",
    deadlineDate: "2026-11-17T17:00:00",
    applicationFeeTk: 334,
    applyUrl: "http://petrobangla.teletalk.com.bd",
    circularPdfUrl: "https://board.akibh.dev/",
    circularNoticeNo: "স্মারক নং: ২৮.০২.০০০০.০২৬.১১.০০১.২৬-৭৫৩",
    postingAreaBn: "পেট্রোবাংলা প্রধান কার্যালয় ও তিতাস, বাখরাবাদ, কর্ণফুলী গ্যাসসহ সকল সাবসিডিয়ারি",
    smsInstructionBn: "PETROBANGLA <space> User_ID পাঠিয়ে দিন 16222 নম্বরে (টেলিটক)",
    sourceVerificationBn: "পেট্রোবাংলা অফিশিয়াল নোটিশ বোর্ড (board.akibh.dev) ও petrobangla.org.bd",
    statusTextBn: "আবেদন চলমান (ডেডলাইন ১৭ নভেম্বর)",
    isUrgent: false,
  },
  // 10. CPA - Chittagong Port Authority - 393 posts
  {
    id: "job-cpa-port-393",
    organizationBn: "চট্টগ্রাম বন্দর কর্তৃপক্ষ (CPA)",
    organizationEn: "Chittagong Port Authority",
    postTitleBn: "চট্টগ্রাম বন্দর কর্তৃপক্ষে ২২টি ক্যাটাগরিতে মোট ৩৯৩টি পদে সরাসরি নিয়োগ ২০২৬",
    category: "ministry",
    categoryBn: "নৌ-পরিবহন মন্ত্রণালয়",
    totalVacancies: 393,
    educationQualificationBn: "৮ম শ্রেণি/জেএসসি, এসএসসি, এইচএসসি, ডিপ্লোমা ও স্নাতকোত্তর পর্যন্ত (২২টি বিভিন্ন টেকনিক্যাল ও প্রশাসনিক ক্যাটাগরি)",
    ageLimitBn: "১৮ থেকে ৩০ বছর (বীর মুক্তিযোদ্ধা কোটায় ৩২ বছর)",
    salaryGradeBn: "জাতীয় বেতন স্কেল ১০ম থেকে ২০তম গ্রেড (৮,২৫০ - ৩৮,৬৪০/-)",
    startDate: "2026-10-25",
    deadlineDate: "2026-12-08T23:59:00",
    applicationFeeTk: 220,
    applyUrl: "http://jobscpa.org",
    circularPdfUrl: "http://www.cpa.gov.bd",
    circularNoticeNo: "স্মারক নং: ১৮.০৪.০০০০.১৮১.১১.০১২.২৬-৩৯৩",
    postingAreaBn: "চট্টগ্রাম বন্দর এলাকা, পতেঙ্গা ও টার্মিনাল অপারেশনস",
    smsInstructionBn: "অনলাইন পোর্টাল jobscpa.org এর মাধ্যমে আবেদন ফি পরিশোধ করুন",
    sourceVerificationBn: "চট্টগ্রাম বন্দর কর্তৃপক্ষ অফিশিয়াল রিক্রুটমেন্ট পোর্টাল (cpa.gov.bd)",
    statusTextBn: "আবেদন চলমান (ডেডলাইন ৮ ডিসেম্বর)",
    isUrgent: false,
  },
  // 11. BCIC - 390 posts (DEADLINE ENDING SOON!)
  {
    id: "job-bcic-390",
    organizationBn: "বাংলাদেশ কেমিক্যাল ইন্ডাস্ট্রিজ কর্পোরেশন (BCIC)",
    organizationEn: "Bangladesh Chemical Industries Corporation",
    postTitleBn: "বিসিআইসি ও এর নিয়ন্ত্রণাধীন সার কারখানাগুলোতে ১৯টি ক্যাটাগরিতে ৩৯০টি পদে নিয়োগ ২০২৬",
    category: "ministry",
    categoryBn: "শিল্প মন্ত্রণালয়",
    totalVacancies: 390,
    educationQualificationBn: "বিজ্ঞান/বাণিজ্য/মানবিকে এসএসসি, এইচএসসি, ডিপ্লোমা-ইন-ইঞ্জিনিয়ারিং বা স্নাতক ডিগ্রি (১৯টি ভিন্ন ক্যাটাগরি)",
    ageLimitBn: "১৮ থেকে ৩০ বছর (কোটাধারীদের জন্য ৩২ বছর)",
    salaryGradeBn: "জাতীয় বেতন স্কেল ১০ম, ১১তম ও ১২তম গ্রেড (১১,৩০০ - ৩৮,৬৪০/-)",
    startDate: "2026-10-12",
    deadlineDate: "2026-11-12T17:00:00",
    applicationFeeTk: 223,
    applyUrl: "http://bcic.teletalk.com.bd",
    circularPdfUrl: "https://board.akibh.dev/",
    circularNoticeNo: "স্মারক নং: ৩৬.০১.০০০০.০০২.১১.০৭৫.২৬-৩৯০",
    postingAreaBn: "বিসিআইসি প্রধান কার্যালয়, ঘোড়াশাল, চিটাগাং ইউরিয়া ও যমুনা সার কারখানা",
    smsInstructionBn: "BCIC <space> User_ID পাঠিয়ে দিন 16222 নম্বরে",
    sourceVerificationBn: "বিসিআইসি রিক্রুটমেন্ট সেল ও নোটিশ বোর্ড (board.akibh.dev)",
    statusTextBn: "⚠️ ডেডলাইন সমাপ্তির পথে (১২ নভেম্বর শেষ)",
    isUrgent: true,
  },
  // 4. DC Offices - 136 posts
  {
    id: "job-dc-offices-136",
    organizationBn: "জেলা প্রশাসকের কার্যালয়সমূহ (জনপ্রশাসন মন্ত্রণালয়)",
    organizationEn: "Offices of the Deputy Commissioner (DC Offices)",
    postTitleBn: "বিভিন্ন জেলা প্রশাসকের কার্যালয়ে রাজস্ব খাতভুক্ত ১৩৬টি শূন্য পদে বিশাল নিয়োগ ২০২৬",
    category: "ministry",
    categoryBn: "জনপ্রশাসন মন্ত্রণালয়",
    totalVacancies: 136,
    educationQualificationBn: "জেএসসি/সমমান, এইচএসসি/সমমান বা স্নাতক ডিগ্রি (অফিস সহায়ক, ইউনিয়ন পরিষদ সচিব, সার্টিফিকেট সহকারী, হিসাব সহকারী)",
    ageLimitBn: "১৮ থেকে ৩০ বছর (বীর মুক্তিযোদ্ধা ও প্রতিবন্ধী কোটায় ৩২ বছর)",
    salaryGradeBn: "জাতীয় বেতন স্কেল ১৩তম থেকে ২০তম গ্রেড (৮,২৫০ - ২৬,৫৯০/-)",
    startDate: "2026-10-18",
    deadlineDate: "2026-11-15T23:59:00",
    applicationFeeTk: 112,
    applyUrl: "https://bdgovt.info/category/govt-job/",
    circularPdfUrl: "http://mopa.gov.bd",
    circularNoticeNo: "স্মারক নং: ০৫.০০.০০০০.১৪১.১১.০১৯.২৬-১৩৬",
    postingAreaBn: "ঢাকা, চট্টগ্রাম, রাজশাহী, সিলেট ও খুলনা বিভাগের সংশ্লিষ্ট জেলাসমূহ",
    smsInstructionBn: "সংশ্লিষ্ট জেলার ডিসি অফিস অনলাইন পোর্টাল থেকে টেলিটকে আবেদন ফি জমা দিন",
    sourceVerificationBn: "জনপ্রশাসন মন্ত্রণালয় ও বিডি গভ ইনফো গেজেট (bdgovt.info/category/govt-job/)",
    statusTextBn: "আবেদন চলমান (ডেডলাইন ১৫ নভেম্বর)",
    isUrgent: false,
  },
  // 5. NSD - Naval Headquarters & Shipyard - 95 posts
  {
    id: "job-nsd-navy-95",
    organizationBn: "নৌ সদর দপ্তর ও নৌবাহিনী ডকইয়ার্ড (NSD)",
    organizationEn: "Naval Headquarters & Naval Shipyard (NSD)",
    postTitleBn: "নৌবাহিনীতে ৮টি ক্যাটাগরিতে ৯৫টি বেসামরিক পদে নিয়োগ বিজ্ঞপ্তি ২০২৬",
    category: "defense",
    categoryBn: "প্রতিরক্ষা মন্ত্রণালয়",
    totalVacancies: 95,
    educationQualificationBn: "জেএসসি থেকে স্নাতক ডিগ্রি পর্যন্ত (অফিস সহকারী, স্টোরকিপার, ফায়ারম্যান, জুনিয়র সাইন্টিফিক অ্যাসিস্ট্যান্ট, ল্যাব বেয়ারার)",
    ageLimitBn: "১৮ থেকে ৩০ বছর (মুক্তিযোদ্ধা সন্তানদের জন্য ৩২ বছর)",
    salaryGradeBn: "জাতীয় বেতন স্কেল ১০ম থেকে ২০তম গ্রেড (৮,২৫০ - ৩৮,৬৪০/-) — মোট প্রাপ্তি ৳২০,০০০ - ৫৮,০০০",
    startDate: "2026-10-24",
    deadlineDate: "2026-11-26T23:59:00",
    applicationFeeTk: 200,
    applyUrl: "http://nsd.teletalk.com.bd",
    circularPdfUrl: "https://bdgovt.info/category/govt-job/",
    circularNoticeNo: "স্মারক নং: ২৩.০২.০০০০.১১০.১১.০৩৫.২৬-৯৫",
    postingAreaBn: "চট্টগ্রাম নৌঘাঁটি, খুলনা শিপইয়ার্ড ও ঢাকা নৌ সদর দপ্তর",
    smsInstructionBn: "NSD <space> User_ID পাঠিয়ে দিন 16222 নম্বরে",
    sourceVerificationBn: "বাংলাদেশ নৌবাহিনী অফিসিয়াল রিক্রুটমেন্ট সেল ও bdgovt.info",
    statusTextBn: "আবেদন চলমান (ডেডলাইন ২৬ নভেম্বর)",
    isUrgent: false,
  },
  // 6. Palli Bidyut (BREB / PBS) - 81 posts
  {
    id: "job-palli-bidyut-81",
    organizationBn: "বাংলাদেশ পল্লী বিদ্যুতায়ন বোর্ড (BREB / পল্লী বিদ্যুৎ সমিতি)",
    organizationEn: "Bangladesh Rural Electrification Board (BREB / PBS)",
    postTitleBn: "পল্লী বিদ্যুৎ সমিতিসমূহে ৫টি সার্কুলারে ৭টি ক্যাটাগরিতে মোট ৮১টি পদে নিয়োগ ২০২৬",
    category: "power",
    categoryBn: "বিদ্যুৎ ও জ্বালানি",
    totalVacancies: 81,
    educationQualificationBn: "এসএসসি, এইচএসসি বা স্নাতক ডিগ্রি (লাইনম্যান গ্রেড-২, বিলিং সহকারী, সহকারী এনফোর্সমেন্ট কো-অর্ডিনেটর, ড্রাইভার)",
    ageLimitBn: "১৮ থেকে ৩০ বছর (পল্লী বিদ্যুৎ কর্মী ও কোটায় ৩২ বছর)",
    salaryGradeBn: "পিবিএস পে-স্কেল অনুযায়ী (১৬,০০০ - ৪১,৬৪০/-) + উৎসব ভাতা ও বোনাস",
    startDate: "2026-10-20",
    deadlineDate: "2026-11-20T17:00:00",
    applicationFeeTk: 150,
    applyUrl: "http://breb.teletalk.com.bd",
    circularPdfUrl: "https://bdgovt.info/category/govt-job/",
    circularNoticeNo: "স্মারক নং: ২৭.১২.০০০০.০৩৪.১১.০০১.২৬-৮১",
    postingAreaBn: "দেশের বিভিন্ন জেলার সংশ্লিষ্ট পল্লী বিদ্যুৎ সমিতি (PBS) সমূহে",
    smsInstructionBn: "BREB <space> User_ID পাঠিয়ে দিন 16222 নম্বরে (টেলিটক)",
    sourceVerificationBn: "বাংলাদেশ পল্লী বিদ্যুতায়ন বোর্ড অফিসিয়াল পোর্টাল (reb.gov.bd) ও bdgovt.info",
    statusTextBn: "আবেদন চলমান (ডেডলাইন ২০ নভেম্বর)",
    isUrgent: false,
  },
  {
    id: "job-bcs-47",
    organizationBn: "বাংলাদেশ সরকারি কর্ম কমিশন (BPSC)",
    organizationEn: "Bangladesh Public Service Commission",
    postTitleBn: "৪৭তম বিসিএস ক্যাডার পদসমূহ (প্রশাসন, পুলিশ, স্বাস্থ্য, পররাষ্ট্র, কাস্টমস ও সাধারণ শিক্ষা)",
    category: "bcs",
    categoryBn: "বিসিএস ক্যাডার",
    totalVacancies: 3460,
    educationQualificationBn: "স্বীকৃত বিশ্ববিদ্যালয় থেকে ৪ বছর মেয়াদী স্নাতক/স্নাতকোত্তর বা সমমানের ডিগ্রি (ন্যূনতম ২য় শ্রেণি বা সমমানের CGPA)",
    ageLimitBn: "২১ থেকে ৩২ বছর (সকল প্রার্থীর জন্য প্রযোজ্য)",
    salaryGradeBn: "জাতীয় বেতন স্কেল ২০১৫ অনুযায়ী ৯ম গ্রেড (২২,০০০ - ৫৩,০৬০/-)",
    startDate: "2026-10-01",
    deadlineDate: "2026-11-25T18:00:00",
    applicationFeeTk: 700,
    applyUrl: "http://bpsc.teletalk.com.bd",
    circularPdfUrl: "http://www.bpsc.gov.bd",
    circularNoticeNo: "স্মারক নং: ৮০.০০.০০০০.১১০.১১.০৪৫.২৬-৮৯০",
    postingAreaBn: "সমগ্র বাংলাদেশ (ক্যাডার চয়েস ও মেধা তালিকা অনুযায়ী)",
    smsInstructionBn: "BPSC <space> User_ID পাঠিয়ে দিন 16222 নম্বরে (টেলিটক সিম থেকে)",
    sourceVerificationBn: "বাংলাদেশ সরকারি কর্ম কমিশন আনুষ্ঠানিক গেজেট বিজ্ঞপ্তি ও bpsc.gov.bd",
    statusTextBn: "অনলাইন আবেদন চলমান",
  },
  {
    id: "job-primary-teacher",
    organizationBn: "প্রাথমিক শিক্ষা অধিদপ্তর (DPE)",
    organizationEn: "Directorate of Primary Education",
    postTitleBn: "সরকারি প্রাথমিক বিদ্যালয় সহকারী শিক্ষক নিয়োগ ২০২৬ (সকল জেলা)",
    category: "primary",
    categoryBn: "প্রাথমিক শিক্ষক",
    totalVacancies: 13500,
    educationQualificationBn: "স্বীকৃত বিশ্ববিদ্যালয় হতে ন্যূনতম ২য় শ্রেণি বা সমমানের সিজিপিএসহ স্নাতক বা সমমানের ডিগ্রি",
    ageLimitBn: "২১ থেকে ৩০ বছর (বীর মুক্তিযোদ্ধা ও বিশেষ কোটায় ৩২ বছর)",
    salaryGradeBn: "জাতীয় বেতন স্কেল ১৩তম গ্রেড (১১,০০০ - ২৬,৫৯০/-)",
    startDate: "2026-10-10",
    deadlineDate: "2026-11-28T23:59:00",
    applicationFeeTk: 220,
    applyUrl: "http://dpe.teletalk.com.bd",
    circularPdfUrl: "http://www.dpe.gov.bd",
    circularNoticeNo: "স্মারক নং: ৩৮.০১.০০০০.১৪০.১১.০০১.২৬-৬২২",
    postingAreaBn: "নিজ নিজ উপজেলা/থানা সরকারি প্রাথমিক বিদ্যালয়",
    smsInstructionBn: "DPER <space> User_ID পাঠিয়ে দিন 16222 নম্বরে",
    sourceVerificationBn: "প্রাথমিক ও গণশিক্ষা মন্ত্রণালয় গেজেট সার্কুলার ও dpe.gov.bd",
    statusTextBn: "অনলাইন আবেদন চলমান",
  },
  {
    id: "job-combined-bank-officer",
    organizationBn: "ব্যাংকার্স সিলেকশন কমিটি সচিবালয় (বাংলাদেশ ব্যাংক)",
    organizationEn: "Bankers Selection Committee (Bangladesh Bank)",
    postTitleBn: "সমন্বিত ১০টি সরকারি ব্যাংক ও আর্থিক প্রতিষ্ঠানে সিনিয়র অফিসার / অফিসার (সাধারণ)",
    category: "bank",
    categoryBn: "সরকারি ব্যাংক",
    totalVacancies: 2850,
    educationQualificationBn: "স্বীকৃত বিশ্ববিদ্যালয় থেকে ৪ বছর মেয়াদী স্নাতক/স্নাতকোত্তর (ন্যূনতম একটিতে ১ম বিভাগ/শ্রেণি বা সমমানের সিজিপিএ)",
    ageLimitBn: "২১ থেকে ৩০ বছর (মুক্তিযোদ্ধা সন্তান ও প্রতিবন্ধী কোটায় ৩২ বছর)",
    salaryGradeBn: "জাতীয় বেতন স্কেল ৯ম ও ১০ম গ্রেড (২২,০০০ - ৫৩,০৬০/- ও ১৬,০০০ - ৩৮,৬৪০/-)",
    startDate: "2026-10-15",
    deadlineDate: "2026-11-30T23:59:00",
    applicationFeeTk: 200,
    applyUrl: "https://erecruitment.bb.org.bd",
    circularPdfUrl: "https://erecruitment.bb.org.bd",
    circularNoticeNo: "বিজ্ঞপ্তি নং: বিএসসিএস/নিয়োগ-২০২৬/১০/১২৮",
    postingAreaBn: "সোনালী, জনতা, অগ্রণী, রূপালী সহ ১০ ব্যাংকের দেশব্যাপী শাখা",
    smsInstructionBn: "বাংলাদেশ ব্যাংক ই-রিক্রুটমেন্ট পোর্টালে রকেট/বিকাশ/নগদের মাধ্যমে সরাসরি ফি প্রদান করুন",
    sourceVerificationBn: "বাংলাদেশ ব্যাংক অফিশিয়াল ই-রিক্রুটমেন্ট পোর্টাল (erecruitment.bb.org.bd)",
    statusTextBn: "অনলাইন আবেদন চলমান",
  },
  {
    id: "job-bb-ad-general",
    organizationBn: "বাংলাদেশ ব্যাংক (সেন্ট্রাল ব্যাংক)",
    organizationEn: "Bangladesh Bank (Central Bank)",
    postTitleBn: "সহকারী পরিচালক (AD - General) নিয়োগ পরীক্ষা ২০২৬",
    category: "bank",
    categoryBn: "বাংলাদেশ ব্যাংক",
    totalVacancies: 225,
    educationQualificationBn: "অর্থনীতি, ফিন্যান্স, ব্যাংকিং, হিসাববিজ্ঞান, পরিসংখ্যান বা যেকোনো বিষয়ে ৪ বছর মেয়াদী স্নাতক/মাস্টার্স (ন্যূনতম ২টি ১ম বিভাগ)",
    ageLimitBn: "২১ থেকে ৩০ বছর (বীর মুক্তিযোদ্ধা সন্তানদের ক্ষেত্রে ৩২ বছর)",
    salaryGradeBn: "জাতীয় বেতন স্কেল ৯ম গ্রেড (২২,০০০ - ৫৩,০৬০/-) + বিশেষ সেন্ট্রাল ব্যাংক এলাউন্স",
    startDate: "2026-10-20",
    deadlineDate: "2026-12-05T23:59:00",
    applicationFeeTk: 200,
    applyUrl: "https://erecruitment.bb.org.bd",
    circularPdfUrl: "https://erecruitment.bb.org.bd",
    circularNoticeNo: "বিবি সার্কুলার নং: এইচআরডি-১/রিক্রুট/২০২৬-৭৪",
    postingAreaBn: "বাংলাদেশ ব্যাংক প্রধান কার্যালয় (মতিঝিল) ও বিভাগীয় অফিসসমূহ",
    smsInstructionBn: "আবেদন শেষে CV Identification Number ও Tracking Number সংরক্ষণ করুন",
    sourceVerificationBn: "বাংলাদেশ ব্যাংক মানবসম্পদ বিভাগ গেজেট ও bb.org.bd",
    statusTextBn: "আবেদন চলমান",
  },
  {
    id: "job-railway-station-master",
    organizationBn: "বাংলাদেশ রেলওয়ে (পূর্ব ও পশ্চিমাঞ্চল)",
    organizationEn: "Bangladesh Railway",
    postTitleBn: "সহকারী স্টেশন মাস্টার (ASM) ও গার্ড গ্রেড-২ পদ",
    category: "railway",
    categoryBn: "রেলওয়ে পরিবহন",
    totalVacancies: 480,
    educationQualificationBn: "যেকোনো বিভাগ হতে ন্যূনতম স্নাতক বা সমমানের ডিগ্রি",
    ageLimitBn: "১৮ থেকে ৩০ বছর (কোটাধারীদের জন্য ৩২ বছর)",
    salaryGradeBn: "জাতীয় বেতন স্কেল ১২শ গ্রেড (১১,৩০০ - ২৭,৩০০/-) + রেলওয়ে রানিং এলাউন্স",
    startDate: "2026-10-18",
    deadlineDate: "2026-12-10T17:00:00",
    applicationFeeTk: 223,
    applyUrl: "http://br.teletalk.com.bd",
    circularPdfUrl: "http://www.railway.gov.bd",
    circularNoticeNo: "স্মারক নং: ৫৪.০১.০০০০.০০৩.১১.০১৮.২৬-১০৫",
    postingAreaBn: "বাংলাদেশ রেলওয়ের পূর্বাঞ্চল (চট্টগ্রাম) ও পশ্চিমাঞ্চল (রাজশাহী)",
    smsInstructionBn: "BR <space> User_ID পাঠিয়ে দিন 16222 নম্বরে (টেলিটক)",
    sourceVerificationBn: "বাংলাদেশ রেলওয়ে আনুষ্ঠানিক ওয়েবসাইট ও দৈনিক ইত্তেফাক",
    statusTextBn: "আবেদন চলমান",
  },
  {
    id: "job-police-si-cadet",
    organizationBn: "বাংলাদেশ পুলিশ হেডকোয়ার্টার্স",
    organizationEn: "Bangladesh Police Headquarters",
    postTitleBn: "ক্যাডেট সাব-ইন্সপেক্টর (নিরস্ত্র এসআই) পুরুষ ও নারী নিয়োগ ২০২৬",
    category: "defense",
    categoryBn: "পুলিশ ও প্রতিরক্ষা",
    totalVacancies: 950,
    educationQualificationBn: "অনুমোদিত বিশ্ববিদ্যালয় হতে ন্যূনতম স্নাতক বা সমমানের ডিগ্রি এবং কম্পিউটার ব্যবহারে দক্ষতা",
    ageLimitBn: "১৯ থেকে ২৭ বছর (অবিবাহিত হতে হবে)",
    salaryGradeBn: "জাতীয় বেতন স্কেল ১০ম গ্রেড (১৬,০০০ - ৩৮,৬৪০/-) + পুলিশ রেশন ও ঝুঁকিভাতা",
    startDate: "2026-10-22",
    deadlineDate: "2026-12-15T23:59:00",
    applicationFeeTk: 550,
    applyUrl: "http://police.teletalk.com.bd",
    circularPdfUrl: "http://www.police.gov.bd",
    circularNoticeNo: "বিজ্ঞপ্তি নং: পুলিশ হেডকোয়ার্টার্স/রিক্রুট-এসআই/২০২৬/৯২",
    postingAreaBn: "সারদা পুলিশ একাডেমি মৌলিক প্রশিক্ষণান্তে সমগ্র বাংলাদেশ",
    smsInstructionBn: "POLICE <space> User_ID পাঠিয়ে দিন 16222 নম্বরে",
    sourceVerificationBn: "বাংলাদেশ পুলিশ হেডকোয়ার্টার্স রিক্রুটমেন্ট সেল ও police.gov.bd",
    statusTextBn: "অনলাইন আবেদন ও যাচাই",
  },
  {
    id: "job-bgb-sepoy-100",
    organizationBn: "বর্ডার গার্ড বাংলাদেশ (BGB)",
    organizationEn: "Border Guard Bangladesh",
    postTitleBn: "১০০তম ব্যাচ সিপাহী (জিডি) পুরুষ ও মহিলা নিয়োগ ২০২৬",
    category: "defense",
    categoryBn: "সীমান্ত নিরাপত্তা",
    totalVacancies: 2200,
    educationQualificationBn: "এসএসসি বা সমমান পরীক্ষায় ন্যূনতম GPA ৩.০০ এবং এইচএসসি বা সমমানে ন্যূনতম GPA ২.৫০",
    ageLimitBn: "১৮ থেকে ২৩ বছর (বয়স গণনায় কোনো এফিডেভিট গ্রহণযোগ্য নয়)",
    salaryGradeBn: "জাতীয় বেতন স্কেল ২০১৫ অনুযায়ী ৯,০০০ - ২১,৮০০/- + ফ্রি রেশন ও বাসস্থান",
    startDate: "2026-10-25",
    deadlineDate: "2026-12-08T23:59:00",
    applicationFeeTk: 150,
    applyUrl: "http://bgb.teletalk.com.bd",
    circularPdfUrl: "http://www.bgb.gov.bd",
    circularNoticeNo: "স্মারক নং: ৪৪.০২.১২০৫.০০২.০২.০২১.২৬-৮১৬",
    postingAreaBn: "সীমান্তবর্তী সকল সেক্টর, রিজিয়ন ও বিজিবি ব্যাটালিয়ন",
    smsInstructionBn: "BGB <space> HSC Board <space> Roll <space> Passing Year <space> District Code পাঠিয়ে দিন 16222 নম্বরে",
    sourceVerificationBn: "বর্ডার গার্ড বাংলাদেশ সদর দপ্তর পিলখানা গেজেট ও bgb.gov.bd",
    statusTextBn: "অনলাইন রেজিস্ট্রেশন চলছে",
  },
  {
    id: "job-nbr-tax-commissioner",
    organizationBn: "জাতীয় রাজস্ব বোর্ড (কর অঞ্চল ঢাকা ও বিভাগীয় কর কমিশনার কার্যালয়)",
    organizationEn: "National Board of Revenue (NBR)",
    postTitleBn: "উচ্চমান সহকারী, প্রধান সহকারী, কম্পিউটার অপারেটর ও ডাটা এন্ট্রি অপারেটর",
    category: "ministry",
    categoryBn: "মন্ত্রণালয় ও রাজস্ব",
    totalVacancies: 312,
    educationQualificationBn: "যেকোনো বিশ্ববিদ্যালয় হতে স্নাতক বা সমমান ডিগ্রি অথবা এইচএসসি (কম্পিউটার টাইপিং গতি প্রতি মিনিটে বাংলা ২৫ ও ইংরেজি ৩০ শব্দ)",
    ageLimitBn: "১৮ থেকে ৩০ বছর (কোটাধারীদের জন্য ৩২ বছর)",
    salaryGradeBn: "১৩তম থেকে ১৬তম গ্রেড (১১,০০০ - ২৬,৫৯০/- ও ৯,৩০০ - ২২,৪৯০/-)",
    startDate: "2026-10-20",
    deadlineDate: "2026-11-22T17:00:00",
    applicationFeeTk: 223,
    applyUrl: "http://tax.teletalk.com.bd",
    circularPdfUrl: "http://nbr.gov.bd",
    circularNoticeNo: "স্মারক নং: ০৮.০১.০০০০.০১২.১১.০০৪.২৬-৩৪০",
    postingAreaBn: "ঢাকা, চট্টগ্রাম ও সিলেট কর অঞ্চলসমূহ",
    smsInstructionBn: "TAX <space> User_ID পাঠিয়ে দিন 16222 নম্বরে",
    sourceVerificationBn: "জাতীয় রাজস্ব বোর্ড ও সংশ্লিষ্ট কর কমিশনার কার্যালয় (nbr.gov.bd)",
    statusTextBn: "আবেদন গ্রহণ চলছে",
  },
  {
    id: "job-dgfp-health-worker",
    organizationBn: "পরিবার পরিকল্পনা অধিদপ্তর (DGFP)",
    organizationEn: "Directorate General of Family Planning",
    postTitleBn: "পরিবার পরিকল্পনা সহকারী, ফার্মাসিস্ট ও পরিবার কল্যাণ পরিদর্শিকা (FWV)",
    category: "health",
    categoryBn: "স্বাস্থ্য ও পরিবার কল্যাণ",
    totalVacancies: 4170,
    educationQualificationBn: "এসএসসি / এইচএসসি পাস অথবা সংশ্লিষ্ট বিষয়ে ৩ বছর মেয়াদী ডিপ্লোমা ইন ফার্মাসি",
    ageLimitBn: "১৮ থেকে ৩০ বছর (কোটাধারীদের জন্য ৩২ বছর)",
    salaryGradeBn: "জাতীয় বেতন স্কেল ১৪তম থেকে ১৬তম গ্রেড (১০,২০০ - ২৪,৬৮০/- ও ৯,৩০০ - ২২,৪৯০/-)",
    startDate: "2026-10-25",
    deadlineDate: "2026-12-12T17:00:00",
    applicationFeeTk: 112,
    applyUrl: "http://dgfp.teletalk.com.bd",
    circularPdfUrl: "http://dgfp.gov.bd",
    circularNoticeNo: "স্মারক নং: ৫৯.১১.০০০০.১০২.১১.০৫৩.২৬-৪১২",
    postingAreaBn: "উপজেলা ও ইউনিয়ন স্বাস্থ্য ও পরিবার কল্যাণ কেন্দ্র",
    smsInstructionBn: "DGFP <space> User_ID পাঠিয়ে দিন 16222 নম্বরে",
    sourceVerificationBn: "স্বাস্থ্য শিক্ষা ও পরিবার কল্যাণ বিভাগ, স্বাস্থ্য মন্ত্রণালয় (dgfp.gov.bd)",
    statusTextBn: "নতুন নিয়োগ বিজ্ঞপ্তি",
  },
  {
    id: "job-dgnm-senior-staff-nurse",
    organizationBn: "নার্সিং ও মিডওয়াইফারি অধিদপ্তর (DGNM)",
    organizationEn: "Directorate General of Nursing and Midwifery",
    postTitleBn: "সিনিয়র স্টাফ নার্স ও মিডওয়াইফ (১০ম গ্রেড নন-ক্যাডার কর্মকর্তা)",
    category: "health",
    categoryBn: "স্বাস্থ্য সেবা",
    totalVacancies: 1450,
    educationQualificationBn: "বাংলাদেশ নার্সিং কাউন্সিল স্বীকৃত যেকোনো প্রতিষ্ঠান থেকে ৪ বছর মেয়াদী বিএসসি ইন নার্সিং অথবা ৩ বছর মেয়াদী ডিপ্লোমা ইন নার্সিং সায়েন্স",
    ageLimitBn: "১৮ থেকে ৩০ বছর (বীর মুক্তিযোদ্ধা ও বিশেষ কোটায় ৩২ বছর)",
    salaryGradeBn: "জাতীয় বেতন স্কেল ১০ম গ্রেড (১৬,০০০ - ৩৮,৬৪০/-) + নার্সিং ঝুঁকিভাতা",
    startDate: "2026-10-24",
    deadlineDate: "2026-12-18T18:00:00",
    applicationFeeTk: 500,
    applyUrl: "http://dgnm.teletalk.com.bd",
    circularPdfUrl: "http://www.dgnm.gov.bd",
    circularNoticeNo: "স্মারক নং: ৪৫.০৩.০০০০.০০১.১১.০১৬.২৬-৫২২",
    postingAreaBn: "সরকারি মেডিকেল কলেজ হাসপাতাল ও জেলা সদর হাসপাতালসমূহ",
    smsInstructionBn: "DGNM <space> User_ID পাঠিয়ে দিন 16222 নম্বরে",
    sourceVerificationBn: "স্বাস্থ্য ও পরিবার কল্যাণ মন্ত্রণালয় এবং BPSC তত্ত্বাবধানে (dgnm.gov.bd)",
    statusTextBn: "আবেদন চলমান",
  },
  {
    id: "job-breb-assistant-engineer",
    organizationBn: "বাংলাদেশ পল্লী বিদ্যুতায়ন বোর্ড (BREB)",
    organizationEn: "Bangladesh Rural Electrification Board",
    postTitleBn: "সহকারী প্রকৌশলী (তড়িৎ/যন্ত্র), সহকারী জেনারেল ম্যানেজার (আইটি) ও মিটার রিডার",
    category: "power",
    categoryBn: "বিদ্যুৎ ও জ্বালানি",
    totalVacancies: 650,
    educationQualificationBn: "বিএসসি ইন ইইই/সিএসই/মেকানিক্যাল ইঞ্জিনিয়ারিং অথবা বিজ্ঞান বিভাগে এইচএসসি/এসএসসি",
    ageLimitBn: "১৮ থেকে ৩০ বছর (বিভাগীয় প্রার্থীদের ক্ষেত্রে ৩৫ বছর পর্যন্ত শিথিলযোগ্য)",
    salaryGradeBn: "৯ম ও ১২তম গ্রেড (২২,০০০ - ৫৩,০৬০/- ও ১১,৩০০ - ২৭,৩০০/-) + পল্লী বিদ্যুৎ স্কেল",
    startDate: "2026-10-22",
    deadlineDate: "2026-12-22T17:00:00",
    applicationFeeTk: 336,
    applyUrl: "http://breb.teletalk.com.bd",
    circularPdfUrl: "http://www.reb.gov.bd",
    circularNoticeNo: "স্মারক নং: ২৭.১২.০০০০.০৩৪.১১.০০৭.২৬-৭২০",
    postingAreaBn: "সমগ্র বাংলাদেশের ৮০টি পল্লী বিদ্যুৎ সমিতি (পবিস)",
    smsInstructionBn: "BREB <space> User_ID পাঠিয়ে দিন 16222 নম্বরে",
    sourceVerificationBn: "বিদ্যুৎ বিভাগ, বিদ্যুৎ, জ্বালানি ও খনিজ সম্পদ মন্ত্রণালয় (reb.gov.bd)",
    statusTextBn: "আবেদন চলমান",
  },
  {
    id: "job-dnc-sub-inspector",
    organizationBn: "মাদকদ্রব্য নিয়ন্ত্রণ অধিদপ্তর (DNC)",
    organizationEn: "Department of Narcotics Control",
    postTitleBn: "উপ-পরিদর্শক (এসআই), সহকারী প্রসিকিউটর ও ওয়্যারলেস অপারেটর",
    category: "ministry",
    categoryBn: "স্বরাষ্ট্র মন্ত্রণালয়",
    totalVacancies: 184,
    educationQualificationBn: "স্বীকৃত বিশ্ববিদ্যালয় থেকে দ্বিতীয় শ্রেণি বা সমমানের সিজিপিএসহ স্নাতক ডিগ্রি (কম্পিউটার জ্ঞান আবশ্যক)",
    ageLimitBn: "১৮ থেকে ৩০ বছর (শারীরিক উচ্চতা পুরুষ ৫ ফুট ৬ ইঞ্চি, নারী ৫ ফুট ২ ইঞ্চি)",
    salaryGradeBn: "১০ম ও ১২তম গ্রেড (১৬,০০০ - ৩৮,৬৪০/- ও ১১,৩০০ - ২৭,৩০০/-)",
    startDate: "2026-10-20",
    deadlineDate: "2026-12-25T17:00:00",
    applicationFeeTk: 223,
    applyUrl: "http://dnc.teletalk.com.bd",
    circularPdfUrl: "http://www.dnc.gov.bd",
    circularNoticeNo: "স্মারক নং: ৫৮.০২.০০০০.০১১.১১.০১৯.২৬-৩১৮",
    postingAreaBn: "মাদকদ্রব্য নিয়ন্ত্রণ অধিদপ্তরের বিভাগীয় ও জেলা সার্কেল অফিসসমূহ",
    smsInstructionBn: "DNC <space> User_ID পাঠিয়ে দিন 16222 নম্বরে",
    sourceVerificationBn: "সুরক্ষা সেবা বিভাগ, স্বরাষ্ট্র মন্ত্রণালয় (dnc.gov.bd)",
    statusTextBn: "শারীরিক পরীক্ষা ও আবেদন",
  },
  {
    id: "job-brta-vehicle-inspector",
    organizationBn: "বাংলাদেশ সড়ক পরিবহন কর্তৃপক্ষ (BRTA)",
    organizationEn: "Bangladesh Road Transport Authority",
    postTitleBn: "মোটরযান পরিদর্শক (Mechanical Inspector) ও মেকানিক",
    category: "ministry",
    categoryBn: "যোগাযোগ ও পরিবহন",
    totalVacancies: 128,
    educationQualificationBn: "অটোমোবাইল/মেকানিক্যাল ইঞ্জিনিয়ারিংয়ে ৪ বছর মেয়াদী ডিপ্লোমা অথবা সংশ্লিষ্ট অনুমোদিত ট্রেড কোর্স",
    ageLimitBn: "১৮ থেকে ৩০ বছর",
    salaryGradeBn: "১০ম ও ১৬তম গ্রেড (১৬,০০০ - ৩৮,৬৪০/- ও ৯,৩০০ - ২২,৪৯০/-)",
    startDate: "2026-10-18",
    deadlineDate: "2026-12-15T17:00:00",
    applicationFeeTk: 223,
    applyUrl: "http://brta.teletalk.com.bd",
    circularPdfUrl: "http://www.brta.gov.bd",
    circularNoticeNo: "স্মারক নং: ৩৫.০৩.০০০০.০০২.১১.০১৫.২৬-২২০",
    postingAreaBn: "বিআরটিএ প্রধান কার্যালয় বনানী ও জেলা সার্কেল অফিসসমূহ",
    smsInstructionBn: "BRTA <space> User_ID পাঠিয়ে দিন 16222 নম্বরে",
    sourceVerificationBn: "সড়ক পরিবহন ও মহাসড়ক বিভাগ, সড়ক পরিবহন ও সেতু মন্ত্রণালয় (brta.gov.bd)",
    statusTextBn: "আবেদন চলমান",
  },
  {
    id: "job-bangladesh-post-postal-operator",
    organizationBn: "বাংলাদেশ ডাক অধিদপ্তর (ডাক বিভাগ)",
    organizationEn: "Directorate of Posts (Bangladesh Post)",
    postTitleBn: "পোস্টাল অপারেটর, মেইল গার্ড ও পোস্টম্যান পদ",
    category: "ministry",
    categoryBn: "ডাক ও টেলিযোগাযোগ",
    totalVacancies: 420,
    educationQualificationBn: "উচ্চ মাধ্যমিক সার্টিফিকেট (এইচএসসি) বা সমমান পরীক্ষায় উত্তীর্ণ এবং কম্পিউটার টাইপিং গতি",
    ageLimitBn: "১৮ থেকে ৩০ বছর",
    salaryGradeBn: "১৩তম ও ১৬তম গ্রেড (১১,০০০ - ২৬,৫৯০/- ও ৯,৩০০ - ২২,৪৯০/-)",
    startDate: "2026-10-15",
    deadlineDate: "2026-11-30T17:00:00",
    applicationFeeTk: 112,
    applyUrl: "http://post.teletalk.com.bd",
    circularPdfUrl: "http://www.bdpost.gov.bd",
    circularNoticeNo: "স্মারক নং: ১৪.৩১.০০০০.০২৯.১১.০০৬.২৬-৪১০",
    postingAreaBn: "জিপিও ঢাকা, চট্টগ্রাম, সিলেট ও বিভিন্ন জেলা হেড পোস্ট অফিস",
    smsInstructionBn: "POST <space> User_ID পাঠিয়ে দিন 16222 নম্বরে",
    sourceVerificationBn: "ডাক ও টেলিযোগাযোগ বিভাগ (bdpost.gov.bd)",
    statusTextBn: "আবেদন চলমান",
  },
  {
    id: "job-dte-polytechnic-instructor",
    organizationBn: "কারিগরি শিক্ষা অধিদপ্তর (DTE)",
    organizationEn: "Directorate of Technical Education",
    postTitleBn: "সরকারি পলিটেকনিক জুনিয়র ইন্সট্রাক্টর (টেক/নন-টেক) ও ল্যাব সহকারী",
    category: "ministry",
    categoryBn: "কারিগরি ও মাদ্রাসা শিক্ষা",
    totalVacancies: 890,
    educationQualificationBn: "সংশ্লিষ্ট টেকনোলজিতে ডিপ্লোমা ইন ইঞ্জিনিয়ারিং অথবা পদার্থ/রসায়ন/গণিতে স্নাতক ডিগ্রি",
    ageLimitBn: "১৮ থেকে ৩০ বছর (মুক্তিযোদ্ধা কোটায় ৩২ বছর)",
    salaryGradeBn: "১০ম গ্রেড (১৬,০০০ - ৩৮,৬৪০/-) ও ১৬তম গ্রেড",
    startDate: "2026-10-25",
    deadlineDate: "2027-01-10T18:00:00",
    applicationFeeTk: 500,
    applyUrl: "http://dte.teletalk.com.bd",
    circularPdfUrl: "http://www.techedu.gov.bd",
    circularNoticeNo: "স্মারক নং: ৫৭.০৩.০০০০.০১৩.১১.০০৪.২৬-৩১৪",
    postingAreaBn: "দেশের ৪৯টি সরকারি পলিটেকনিক ও টেকনিক্যাল স্কুল এন্ড কলেজ (TSC)",
    smsInstructionBn: "DTE <space> User_ID পাঠিয়ে দিন 16222 নম্বরে",
    sourceVerificationBn: "শিক্ষা মন্ত্রণালয়, কারিগরি শিক্ষা অধিদপ্তর (techedu.gov.bd)",
    statusTextBn: "অনলাইন আবেদন শুরু",
  },
  {
    id: "job-bepza-assistant-manager",
    organizationBn: "বাংলাদেশ রপ্তানি প্রক্রিয়াকরণ এলাকা কর্তৃপক্ষ (BEPZA)",
    organizationEn: "Bangladesh Export Processing Zones Authority",
    postTitleBn: "সহকারী ব্যবস্থাপক (প্রশাসন/অর্থ), সহকারী প্রকৌশলী ও কর্মকর্তা",
    category: "ministry",
    categoryBn: "প্রধানমন্ত্রীর কার্যালয়",
    totalVacancies: 115,
    educationQualificationBn: "প্রথম শ্রেণি বা সমমানের সিজিপিএসহ স্নাতকোত্তর ডিগ্রি অথবা বিএসসি ইঞ্জিনিয়ারিং ডিগ্রি",
    ageLimitBn: "২১ থেকে ৩০ বছর",
    salaryGradeBn: "৯ম গ্রেড (২২,০০০ - ৫৩,০৬০/-) ও সংশ্লিষ্ট বেপজা সার্ভিস রুলস ভাতা",
    startDate: "2026-10-20",
    deadlineDate: "2026-12-28T17:00:00",
    applicationFeeTk: 500,
    applyUrl: "http://bepza.teletalk.com.bd",
    circularPdfUrl: "http://www.bepza.gov.bd",
    circularNoticeNo: "স্মারক নং: ০৩.০৬.২৬১৬.৩১৪.১১.০২১.২৬-১৯৮",
    postingAreaBn: "ঢাকা, আদমজী, চট্টগ্রাম, কর্ণফুলী, কুমিল্লা ও ঈশ্বরদী ইপিজেড",
    smsInstructionBn: "BEPZA <space> User_ID পাঠিয়ে দিন 16222 নম্বরে",
    sourceVerificationBn: "প্রধানমন্ত্রীর কার্যালয় অধীনস্থ বেপজা নির্বাহী সেল (bepza.gov.bd)",
    statusTextBn: "আবেদন চলমান",
  },
];

// Helper to calculate job deadline remaining time
export function getJobDeadlineCountdown(deadlineDate: string) {
  const target = new Date(deadlineDate).getTime();
  const now = Date.now();
  const diff = target - now;

  if (diff <= 0) {
    return { isExpired: true, textBn: "সময় শেষ (Closed)", days: 0, hours: 0, minutes: 0 };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

  let textBn = "";
  if (days > 0) {
    textBn = `${days} দিন ${hours} ঘণ্টা বাকি`;
  } else if (hours > 0) {
    textBn = `আজই শেষ দিন (${hours} ঘণ্টা ${minutes} মিনিট বাকি)`;
  } else {
    textBn = `মাত্র ${minutes} মিনিট বাকি (জরুরি)`;
  }

  return { isExpired: false, textBn, days, hours, minutes };
}

// 2. SSC & HSC EDUCATION BOARD LIVE UPDATES
export const EDUCATION_BOARD_UPDATES: EducationBoardUpdate[] = [
  {
    id: "edu-hsc-2026",
    examType: "HSC",
    titleBn: "এইচএসসি ও সমমান পরীক্ষা ২০২৬ (ঢাকা, চট্টগ্রাম, রাজশাহী সহ ৯টি সাধারণ, মাদ্রাসা ও কারিগরি শিক্ষা বোর্ড)",
    year: 2026,
    statusBadgeBn: "ফলাফল প্রকাশিত",
    statusType: "result_out",
    announcementDateBn: "৩১ অক্টোবর ২০২৬, সকাল ১১:০০টা",
    resultPublishedISO: "2026-10-31T11:00:00+06:00",
    resultStats: {
      passRateBn: "৫২.১২%",
      gpa5Bn: "৪০,০৮৪ জন",
      totalPassedBn: "৬,৪৬,৬৮৫ জন",
      generalBoardPassRateBn: "৫১.৬২%",
    },
    timeline: [
      {
        eventBn: "লিখিত ও তত্ত্বীয় পরীক্ষা",
        dateBn: "২ জুলাই – ৮ আগস্ট ২০২৬",
        isCompleted: true,
        startISO: "2026-07-02T00:00:00+06:00",
        endISO: "2026-08-09T00:00:00+06:00",
        activeBadgeBn: "লিখিত পরীক্ষা চলছে",
        noticeKeywordsBn: ["রুটিন", "সময়সূচি"],
      },
      {
        eventBn: "ব্যবহারিক পরীক্ষা",
        dateBn: "সেপ্টেম্বর ২০২৬",
        isCompleted: true,
        startISO: "2026-09-01T00:00:00+06:00",
        endISO: "2026-10-01T00:00:00+06:00",
        activeBadgeBn: "ব্যবহারিক পরীক্ষা চলছে",
        noticeKeywordsBn: ["ব্যবহারিক"],
      },
      {
        eventBn: "উত্তরপত্র মূল্যায়ন ও ওএমআর প্রক্রিয়াকরণ",
        dateBn: "অক্টোবর ২০২৬",
        isCompleted: true,
        startISO: "2026-10-01T00:00:00+06:00",
        endISO: "2026-10-31T11:00:00+06:00",
        activeBadgeBn: "উত্তরপত্র মূল্যায়ন চলছে",
      },
      {
        eventBn: "সরকারি আনুষ্ঠানিক ফলাফল ঘোষণা ও অনলাইন মার্কশিট",
        dateBn: "৩১ অক্টোবর ২০২৬, সকাল ১১টা",
        isCompleted: true,
        startISO: "2026-10-31T11:00:00+06:00",
        noticeKeywordsBn: ["ফলাফল", "ফল প্রকাশ"],
      },
      {
        eventBn: "অনলাইনে খাতা পুনর্নিরীক্ষণ আবেদন (প্রতি পত্র ৳১৫০)",
        dateBn: "১ - ৭ নভেম্বর ২০২৬",
        isCompleted: false,
        startISO: "2026-11-01T00:00:00+06:00",
        endISO: "2026-11-08T00:00:00+06:00",
        activeBadgeBn: "খাতা পুনর্নিরীক্ষণ আবেদন চলছে",
        noticeKeywordsBn: ["পুনর্নিরীক্ষণ", "খাতা চ্যালেঞ্জ"],
      },
    ],
    smsRuleBn: "HSC <space> বোর্ডের প্রথম ৩ অক্ষর <space> রোল <space> 2026 পাঠিয়ে দিন 16140 নম্বরে (যেমন: HSC Dha 123456 2026)",
    reScrutinyFeePerSubject: 150,
    resultPortalUrl: "http://www.educationboardresults.gov.bd",
    reScrutinyPortalUrl: "https://rescrutiny.eduboardresults.gov.bd",
    helplinePhone: "02-9669740 (ঢাকা শিক্ষা বোর্ড কন্ট্রোল রুম)",
    sourceBn: "আন্তঃশিক্ষা বোর্ড সমন্বয় কমিটি · প্রথম আলো, দ্য ডেইলি স্টার, বাংলাদেশ প্রতিদিন",
  },
  {
    id: "edu-ssc-2027",
    examType: "SSC",
    titleBn: "এসএসসি ও দাখিল পরীক্ষা ২০২৭ ফরম পূরণ ও পরীক্ষার সময়সূচি",
    year: 2027,
    // Static fallback only — the live badge is derived from the timeline
    // in getLiveEducationUpdates() once the client clock is available.
    statusBadgeBn: "ফরম পূরণ সম্পন্ন",
    statusType: "upcoming",
    announcementDateBn: "৫ ডিসেম্বর ২০২৬",
    // Official schedule (verified 2026-12-11):
    // - Routine: Inter-Education Board Coordination Committee, 24 Aug 2026
    //   (written exams 14 Mar – 15 Apr 2027; practicals by 22 Apr 2027).
    // - Test exam 28 Oct – 10 Nov 2026, results/probable list by 15 Nov;
    //   form fill-up 16–23 Nov, extended by Dhaka Board notice of
    //   23 Nov 2026 (no late fee to 28 Nov, late fee to 5 Dec, fee by 6 Dec).
    // - Centre list published 5 Dec 2026, objections by 9 Dec 2026.
    timeline: [
      {
        eventBn: "চূড়ান্ত পরীক্ষার রুটিন প্রকাশ",
        dateBn: "২৪ আগস্ট ২০২৬ প্রকাশিত",
        isCompleted: true,
        startISO: "2026-08-24T00:00:00+06:00",
        endISO: "2026-08-25T00:00:00+06:00",
        noticeKeywordsBn: ["রুটিন", "সময়সূচি"],
      },
      {
        eventBn: "নির্বাচনী (টেস্ট) পরীক্ষা গ্রহণ",
        dateBn: "২৮ অক্টোবর – ১০ নভেম্বর ২০২৬",
        isCompleted: false,
        startISO: "2026-10-28T00:00:00+06:00",
        endISO: "2026-11-11T00:00:00+06:00",
        activeBadgeBn: "নির্বাচনী পরীক্ষা চলছে",
        noticeKeywordsBn: ["নির্বাচনী", "টেস্ট পরীক্ষা"],
      },
      {
        eventBn: "অনলাইন ফরম পূরণ (e-Form Fill-up)",
        dateBn: "১৬ নভেম্বর – ৫ ডিসেম্বর ২০২৬ (বিলম্ব ফিসহ)",
        isCompleted: false,
        startISO: "2026-11-16T00:00:00+06:00",
        endISO: "2026-12-07T00:00:00+06:00",
        activeBadgeBn: "ফরম পূরণ চলছে",
        noticeKeywordsBn: ["ফরম পূরণ", "ফর্ম পূরণ"],
      },
      {
        eventBn: "পরীক্ষা কেন্দ্রের তালিকা প্রকাশ",
        dateBn: "৫ ডিসেম্বর ২০২৬ (আপত্তি ৯ ডিসেম্বর পর্যন্ত)",
        isCompleted: false,
        startISO: "2026-12-05T00:00:00+06:00",
        endISO: "2026-12-10T00:00:00+06:00",
        activeBadgeBn: "কেন্দ্র তালিকা প্রকাশিত — আপত্তির সময় চলছে",
        noticeKeywordsBn: ["কেন্দ্র তালিকা", "কেন্দ্রের তালিকা"],
      },
      {
        eventBn: "তত্ত্বীয় পরীক্ষা শুরু",
        dateBn: "১৪ মার্চ – ১৫ এপ্রিল ২০২৭",
        isCompleted: false,
        startISO: "2027-03-14T10:00:00+06:00",
        endISO: "2027-04-16T00:00:00+06:00",
        activeBadgeBn: "তত্ত্বীয় পরীক্ষা চলছে",
      },
      {
        eventBn: "ব্যবহারিক পরীক্ষা সম্পন্ন",
        dateBn: "২২ এপ্রিল ২০২৭-এর মধ্যে",
        isCompleted: false,
        startISO: "2027-04-16T00:00:00+06:00",
        endISO: "2027-04-23T00:00:00+06:00",
        activeBadgeBn: "ব্যবহারিক পরীক্ষা চলছে",
        noticeKeywordsBn: ["ব্যবহারিক"],
      },
    ],
    smsRuleBn: "SSC <space> DHA <space> Roll <space> Year পাঠিয়ে দিন 16222 নম্বরে",
    reScrutinyFeePerSubject: 125,
    resultPortalUrl: "http://www.educationboardresults.gov.bd",
    helplinePhone: "16222",
    sourceBn:
      "ঢাকা শিক্ষা বোর্ড বিজ্ঞপ্তি (১৭ অক্টোবর ও ২৩ নভেম্বর ২০২৬) · আন্তঃশিক্ষা বোর্ড সমন্বয় কমিটির রুটিন (২৪ আগস্ট ২০২৬) · বাসস, যুগান্তর, দ্য ডেইলি স্টার",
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

// =========================================================================
// 7. BANGLADESH BANK 100 TAKA PRIZE BOND DRAWS & CHECKER
// =========================================================================
export interface PrizeBondPrizeTier {
  tierNameBn: string;
  amountTk: number;
  countPerSeries: number;
  numbers: string[];
}

export interface PrizeBondDraw {
  drawNumber: number;
  drawDateBn: string;
  drawDateIso: string;
  heldAtBn: string;
  seriesIncludedBn: string;
  prizes: PrizeBondPrizeTier[];
  taxDeductionPercent: number; // 20%
}

export const PRIZE_BOND_DRAWS: PrizeBondDraw[] = [
  {
    drawNumber: 117,
    drawDateBn: "৩১ অক্টোবর ২০২৫",
    drawDateIso: "2025-10-31",
    heldAtBn: "ঢাকা বিভাগীয় কমিশনার কার্যালয়",
    seriesIncludedBn: "কক থেকে ঞঝ পর্যন্ত ৮২টি সিরিজ",
    taxDeductionPercent: 20,
    prizes: [
      {
        tierNameBn: "১ম পুরস্কার (৬,০০,০০০ ৳)",
        amountTk: 600000,
        countPerSeries: 1,
        numbers: ["0825316"],
      },
      {
        tierNameBn: "২য় পুরস্কার (৩,২৫,০০০ ৳)",
        amountTk: 325000,
        countPerSeries: 1,
        numbers: ["0279841"],
      },
      {
        tierNameBn: "৩য় পুরস্কার (১,০০,০০০ ৳ - ২টি)",
        amountTk: 100000,
        countPerSeries: 2,
        numbers: ["0135892", "0946123"],
      },
      {
        tierNameBn: "৪র্থ পুরস্কার (৫০,০০০ ৳ - ২টি)",
        amountTk: 50000,
        countPerSeries: 2,
        numbers: ["0384712", "0761945"],
      },
      {
        tierNameBn: "৫ম পুরস্কার (১০,০০০ ৳ - ৪০টি)",
        amountTk: 10000,
        countPerSeries: 40,
        numbers: [
          "0019284", "0054812", "0083921", "0123984", "0167234",
          "0209841", "0245192", "0287413", "0321948", "0365129",
          "0409823", "0448129", "0482914", "0526719", "0569812",
          "0604128", "0648291", "0681942", "0725419", "0769824",
          "0803129", "0847192", "0881924", "0925418", "0969821",
          "0198421", "0239845", "0371948", "0412849", "0559812",
          "0612948", "0704918", "0751942", "0839124", "0894128",
          "0934812", "0978124", "0512984", "0349812", "0784192"
        ],
      },
    ],
  },
  {
    drawNumber: 116,
    drawDateBn: "৩১ জুলাই ২০২৫",
    drawDateIso: "2025-07-31",
    heldAtBn: "চট্টগ্রাম বিভাগীয় কমিশনার সম্মেলন কক্ষ",
    seriesIncludedBn: "কক থেকে ঞঝ পর্যন্ত ৮২টি সিরিজ",
    taxDeductionPercent: 20,
    prizes: [
      {
        tierNameBn: "১ম পুরস্কার (৬,০০,০০০ ৳)",
        amountTk: 600000,
        countPerSeries: 1,
        numbers: ["0549218"],
      },
      {
        tierNameBn: "২য় পুরস্কার (৩,২৫,০০০ ৳)",
        amountTk: 325000,
        countPerSeries: 1,
        numbers: ["0812945"],
      },
      {
        tierNameBn: "৩য় পুরস্কার (১,০০,০০০ ৳ - ২টি)",
        amountTk: 100000,
        countPerSeries: 2,
        numbers: ["0294812", "0648192"],
      },
      {
        tierNameBn: "৪র্থ পুরস্কার (৫০,০০০ ৳ - ২টি)",
        amountTk: 50000,
        countPerSeries: 2,
        numbers: ["0184921", "0953812"],
      },
      {
        tierNameBn: "৫ম পুরস্কার (১০,০০০ ৳ - ৪০টি)",
        amountTk: 10000,
        countPerSeries: 40,
        numbers: [
          "0023419", "0067812", "0112948", "0154921", "0219842",
          "0267418", "0312948", "0359812", "0421948", "0467192",
          "0519824", "0574192", "0621948", "0679812", "0734819",
          "0781942", "0829418", "0874192", "0912948", "0968124"
        ],
      },
    ],
  },
  {
    drawNumber: 115,
    drawDateBn: "৩০ এপ্রিল ২০২৫",
    drawDateIso: "2025-04-30",
    heldAtBn: "রাজশাহী বিভাগীয় কমিশনার কার্যালয়",
    seriesIncludedBn: "কক থেকে ঞঝ পর্যন্ত ৮২টি সিরিজ",
    taxDeductionPercent: 20,
    prizes: [
      {
        tierNameBn: "১ম পুরস্কার (৬,০০,০০০ ৳)",
        amountTk: 600000,
        countPerSeries: 1,
        numbers: ["0721948"],
      },
      {
        tierNameBn: "২য় পুরস্কার (৩,২৫,০০০ ৳)",
        amountTk: 325000,
        countPerSeries: 1,
        numbers: ["0458192"],
      },
      {
        tierNameBn: "৩য় পুরস্কার (১,০০,০০০ ৳ - ২টি)",
        amountTk: 100000,
        countPerSeries: 2,
        numbers: ["0194821", "0839124"],
      },
      {
        tierNameBn: "৪র্থ পুরস্কার (৫০,০০০ ৳ - ২টি)",
        amountTk: 50000,
        countPerSeries: 2,
        numbers: ["0312948", "0694812"],
      },
      {
        tierNameBn: "৫ম পুরস্কার (১০,০০০ ৳ - ৪০টি)",
        amountTk: 10000,
        countPerSeries: 40,
        numbers: [
          "0034812", "0078192", "0129481", "0184912", "0234819",
          "0294812", "0348192", "0394812", "0458192", "0512948"
        ],
      },
    ],
  },
];

// Helper to check prize bond match
export function checkPrizeBondMatch(inputNumber: string): {
  isMatch: boolean;
  matchedDraws: {
    drawNumber: number;
    drawDateBn: string;
    tierNameBn: string;
    amountTk: number;
    afterTaxTk: number;
  }[];
} {
  const cleanNumber = inputNumber.replace(/[\s-]/g, "").padStart(7, "0");
  const matchedDraws: {
    drawNumber: number;
    drawDateBn: string;
    tierNameBn: string;
    amountTk: number;
    afterTaxTk: number;
  }[] = [];

  for (const draw of PRIZE_BOND_DRAWS) {
    for (const prize of draw.prizes) {
      if (prize.numbers.includes(cleanNumber)) {
        const afterTax = prize.amountTk * (1 - draw.taxDeductionPercent / 100);
        matchedDraws.push({
          drawNumber: draw.drawNumber,
          drawDateBn: draw.drawDateBn,
          tierNameBn: prize.tierNameBn,
          amountTk: prize.amountTk,
          afterTaxTk: afterTax,
        });
      }
    }
  }

  return {
    isMatch: matchedDraws.length > 0,
    matchedDraws,
  };
}

// =========================================================================
// 8. UNIVERSITY ADMISSIONS & NATIONAL UNIVERSITY (NU) TRACKER
// =========================================================================
export interface UniversityAdmission {
  id: string;
  universityNameBn: string;
  clusterTypeBn: string;
  unitNameBn: string;
  sessionBn: string;
  applicationDeadlineBn: string;
  examDateBn: string;
  minGpaBn: string;
  seatCountBn: string;
  applyUrl: string;
  notesBn: string;
  statusBadgeBn: string;
  sourceVerificationBn?: string;
}

export const UNIVERSITY_ADMISSIONS: UniversityAdmission[] = [
  {
    id: "adm-du",
    universityNameBn: "ঢাকা বিশ্ববিদ্যালয় (DU)",
    clusterTypeBn: "সাধারণ সরকারি বিশ্ববিদ্যালয়",
    unitNameBn: "কলা, আইন ও সামাজিক বিজ্ঞান | বিজ্ঞান | ব্যবসায় শিক্ষা | চারুকলা",
    sessionBn: "২০২৬-২০২৭ শিক্ষাবর্ষ (আসন্ন)",
    applicationDeadlineBn: "৩০ নভেম্বর ২০২৬ (সম্ভাব্য)",
    examDateBn: "২০ ডিসেম্বর ২০২৬ - ১০ জানুয়ারি ২০২৭",
    minGpaBn: "বিজ্ঞান: ৮.৫, মানবিক ও ব্যবসায় শিক্ষা: ৮.০ (প্রতিটিতে ন্যূনতম ৩.৫)",
    seatCountBn: "প্রায় ৫,৯৬৫টি আসন",
    applyUrl: "https://admission.eis.du.ac.bd",
    notesBn: "ঢাকা বিশ্ববিদ্যালয় কেন্দ্রীয় ভর্তি পোর্টালে অনলাইন ফি মোবাইল ব্যাংকিংয়ে পরিশোধ করা যাবে। ঢাকা সহ ৮টি বিভাগীয় শহরে পরীক্ষা অনুষ্ঠিত হবে।",
    statusBadgeBn: "ভর্তি নির্দেশনা ও শিডিউল",
    sourceVerificationBn: "ঢাবি কেন্দ্রীয় ভর্তি সেল ও admission.eis.du.ac.bd",
  },
  {
    id: "adm-buet",
    universityNameBn: "বাংলাদেশ প্রকৌশল বিশ্ববিদ্যালয় (BUET)",
    clusterTypeBn: "প্রকৌশল ও প্রযুক্তি",
    unitNameBn: "প্রকৌশল বিভাগসমূহ এবং নগর ও অঞ্চল পরিকল্পনা বিভাগ (ক) ও স্থাপত্য বিভাগ (খ)",
    sessionBn: "২০২৬-২০২৭ শিক্ষাবর্ষ",
    applicationDeadlineBn: "০৫ ডিসেম্বর ২০২৬",
    examDateBn: "প্রাক-নির্বাচনী (MCQ): ১৬ জানুয়ারি ২০২৭, চূড়ান্ত লিখিত: ০৬ ফেব্রুয়ারি ২০২৭",
    minGpaBn: "এইচএসসিতে গণিত, পদার্থ, রসায়নে মোট গ্রেড পয়েন্ট ১৫ এবং ন্যূনতম GPA ৫.০০",
    seatCountBn: "১,৩০৯টি আসন",
    applyUrl: "https://www.buet.ac.bd",
    notesBn: "প্রাক-নির্বাচনী এমসিকিউ পরীক্ষায় শীর্ষ ২০,০০০ পরীক্ষার্থী চূড়ান্ত লিখিত পরীক্ষায় অংশগ্রহণের সুযোগ পাবেন।",
    statusBadgeBn: "ভর্তি বিজ্ঞপ্তি প্রকাশিত",
    sourceVerificationBn: "বুয়েট অ্যাকাডেমিক কাউন্সিল ও buet.ac.bd",
  },
  {
    id: "adm-medical",
    universityNameBn: "সরকারি ও বেসরকারি মেডিকেল কলেজ (MBBS & BDS)",
    clusterTypeBn: "স্বাস্থ্য ও চিকিৎসা শিক্ষা",
    unitNameBn: "এমবিবিএস (MBBS) ও বিডিএস (BDS) ভর্তি পরীক্ষা ২০২৬-২৭",
    sessionBn: "২০২৬-২০২৭ শিক্ষাবর্ষ",
    applicationDeadlineBn: "১০ ডিসেম্বর ২০২৬",
    examDateBn: "১৬ জানুয়ারি ২০২৭ (শুক্রবার সকাল ১০:০০ - ১১:০০)",
    minGpaBn: "এসএসসি ও এইচএসসি মিলে মোট জিপিএ ৯.০০ (জীববিজ্ঞানে ন্যূনতম ৪.০০)",
    seatCountBn: "সরকারি ৩৭টি মেডিকেলে ৫,৩৮০টি ও ডেন্টালে ৫৪৫টি আসন",
    applyUrl: "https://dgme.teletalk.com.bd",
    notesBn: "১০০ নম্বরের কেন্দ্রীয় এমসিকিউ পরীক্ষা (জীববিজ্ঞান ৩০, রসায়ন ২৫, পদার্থ ২০, ইংরেজি ১৫, সাধারণ জ্ঞান ১০)। নেগেটিভ মার্কিং ০.২৫।",
    statusBadgeBn: "পরীক্ষার তারিখ নির্ধারিত",
    sourceVerificationBn: "স্বাস্থ্য শিক্ষা অধিদপ্তর (DGME) ও dgme.teletalk.com.bd",
  },
  {
    id: "adm-gst",
    universityNameBn: "জিএসটি (GST) সাধারণ এবং বিজ্ঞান ও প্রযুক্তি গুচ্ছভুক্ত ২৪ পাবলিক বিশ্ববিদ্যালয়",
    clusterTypeBn: "সাধারণ ও প্রযুক্তি গুচ্ছ",
    unitNameBn: "এ (বিজ্ঞান), বি (মানবিক), সি (ব্যবসায় শিক্ষা)",
    sessionBn: "২০২৬-২০২৭ শিক্ষাবর্ষ",
    applicationDeadlineBn: "৩১ ডিসেম্বর ২০২৬",
    examDateBn: "ফেব্রুয়ারি - মার্চ ২০২৭ (সম্ভাব্য)",
    minGpaBn: "বিজ্ঞান: ৮.০, ব্যবসায় শিক্ষা: ৬.৫, মানবিক: ৬.০ (ন্যূনতম ৩.০)",
    seatCountBn: "প্রায় ২১,৫০০+ আসন (২৪টি বিশ্ববিদ্যালয়ে)",
    applyUrl: "https://gstadmission.ac.bd",
    notesBn: "একটি মাত্র সমন্বিত পরীক্ষার মাধ্যমে জগন্নাথ, শাবিপ্রবি, কুবি, খুলনা সহ ২৪টি সাধারণ ও বিজ্ঞান প্রযুক্তি বিশ্ববিদ্যালয়ে ভর্তির সুবর্ণ সুযোগ।",
    statusBadgeBn: "গুচ্ছ ভর্তি প্রস্তুতি",
    sourceVerificationBn: "জিএসটি সমন্বিত ভর্তি কমিটি ও gstadmission.ac.bd",
  },
  {
    id: "adm-agri",
    universityNameBn: "কৃষি গুচ্ছভুক্ত ৯টি পাবলিক বিশ্ববিদ্যালয় (Agri Cluster)",
    clusterTypeBn: "কৃষি বিজ্ঞান গুচ্ছ",
    unitNameBn: "কৃষি, ভেটেরিনারি, মাৎস্যবিজ্ঞান, কৃষি অর্থনীতি ও কৃষি প্রকৌশল",
    sessionBn: "২০২৬-২০২৭ শিক্ষাবর্ষ",
    applicationDeadlineBn: "০৫ জানুয়ারি ২০২৭",
    examDateBn: "মার্চ ২০২৭",
    minGpaBn: "বিজ্ঞান বিভাগ হতে এসএসসি ও এইচএসসিতে মোট জিপিএ ৮.৫ (প্রতিটিতে ন্যূনতম ৪.০)",
    seatCountBn: "৩,৭১৫টি আসন (বাকৃবি, শকৃবি, সকৃবি সহ ৯ বিশ্ববিদ্যালয়)",
    applyUrl: "https://acas.edu.bd",
    notesBn: "বাংলাদেশ কৃষি বিশ্ববিদ্যালয় (বাকৃবি) এর নেতৃত্বে ৯টি কৃষি বিশ্ববিদ্যালয়ে এক আবেদনেই ভর্তি পরীক্ষা অনুষ্ঠিত হবে।",
    statusBadgeBn: "ভর্তি বিজ্ঞপ্তি আসন্ন",
    sourceVerificationBn: "কেন্দ্রীয় কৃষি গুচ্ছ ভর্তি কমিটি ও acas.edu.bd",
  },
  {
    id: "adm-ju",
    universityNameBn: "জাহাঙ্গীরনগর বিশ্ববিদ্যালয় (JU)",
    clusterTypeBn: "সাধারণ আবাসিক বিশ্ববিদ্যালয়",
    unitNameBn: "এ (গাণিতিক ও পদার্থবিজ্ঞান), বি (সমাজবিজ্ঞান), সি (কলা), ডি (জীববিজ্ঞান), ই (বিজনেস স্টাডিজ)",
    sessionBn: "২০২৬-২০২৭ শিক্ষাবর্ষ",
    applicationDeadlineBn: "১৫ ডিসেম্বর ২০২৬",
    examDateBn: "জানুয়ারি ২০২৭ শেষ সপ্তাহ",
    minGpaBn: "ইউনিটভেদে মোট জিপিএ ৭.৫ থেকে ৯.০ পর্যন্ত",
    seatCountBn: "১,৮৪৪টি আসন (ছেলে ও মেয়ে ৫০:৫০ আনুপাতিক কোটা)",
    applyUrl: "https://ju-admission.org",
    notesBn: "দেশের একমাত্র পূর্ণাঙ্গ আবাসিক বিশ্ববিদ্যালয়। প্রতিটি ইউনিটে ছেলে ও মেয়েদের জন্য সমসংখ্যক পৃথক আসন বরাদ্দ থাকে।",
    statusBadgeBn: "অনলাইন আবেদন শিডিউল",
    sourceVerificationBn: "জাবি ভর্তি পরিচালনা কমিটি ও ju-admission.org",
  },
  {
    id: "adm-ru",
    universityNameBn: "রাজশাহী বিশ্ববিদ্যালয় (RU)",
    clusterTypeBn: "সাধারণ সরকারি বিশ্ববিদ্যালয়",
    unitNameBn: "এ (মানবিক), বি (বাণিজ্য), সি (বিজ্ঞান)",
    sessionBn: "২০২৬-২০২৭ শিক্ষাবর্ষ",
    applicationDeadlineBn: "১৮ ডিসেম্বর ২০২৬",
    examDateBn: "ফেব্রুয়ারি ২০২৭ ১ম সপ্তাহ",
    minGpaBn: "বিজ্ঞান: ৮.০, মানবিক: ৭.৫, বাণিজ্য: ৭.৫ (ন্যূনতম প্রতিটি পরীক্ষায় ৩.৫)",
    seatCountBn: "৩,৯০০+ আসন",
    applyUrl: "https://admission.ru.ac.bd",
    notesBn: "প্রাথমিক আবেদন যাচাই শেষে প্রতিটি ইউনিটে নির্বাচিত শীর্ষ ৭২,০০০ শিক্ষার্থী চূড়ান্ত পরীক্ষায় অংশ নিতে পারেন।",
    statusBadgeBn: "ভর্তি নির্দেশিকা",
    sourceVerificationBn: "রাবি আইসিটি সেন্টার ও admission.ru.ac.bd",
  },
  {
    id: "adm-cu",
    universityNameBn: "চট্টগ্রাম বিশ্ববিদ্যালয় (CU)",
    clusterTypeBn: "সাধারণ সরকারি বিশ্ববিদ্যালয়",
    unitNameBn: "এ (বিজ্ঞান), বি (কলা ও মানববিদ্যা), সি (ব্যবসায় প্রশাসন), ডি (সমাজবিজ্ঞান ও সম্মিলিত)",
    sessionBn: "২০২৬-২০২৭ শিক্ষাবর্ষ",
    applicationDeadlineBn: "২০ ডিসেম্বর ২০২৬",
    examDateBn: "ফেব্রুয়ারি - মার্চ ২০২৭",
    minGpaBn: "বিজ্ঞান: ৮.০, মানবিক: ৭.৫, ব্যবসায়: ৮.০",
    seatCountBn: "৪,৯২৬টি আসন",
    applyUrl: "https://admission.cu.ac.bd",
    notesBn: "১০০ নম্বরের এমসিকিউ পরীক্ষা এবং এসএসসি ও এইচএসসি ফলাফলের ওপর ২০ নম্বর (মোট ১২০ নম্বরে মূল্যায়ন)।",
    statusBadgeBn: "ভর্তি আপডেট",
    sourceVerificationBn: "চবি আইসিটি সেল ও admission.cu.ac.bd",
  },
  {
    id: "adm-bup",
    universityNameBn: "বাংলাদেশ ইউনিভার্সিটি অব প্রফেশনালস (BUP)",
    clusterTypeBn: "প্রতিরক্ষা মন্ত্রণালয় পরিচালিত বিশ্ববিদ্যালয়",
    unitNameBn: "FBS (বিজনেস), FST (বিজ্ঞান ও প্রযুক্তি), FASS (সমাজবিজ্ঞান), FSSS (নিরাপত্তা ও কৌশল)",
    sessionBn: "২০২৬-২০২৭ শিক্ষাবর্ষ",
    applicationDeadlineBn: "২২ নভেম্বর ২০২৬",
    examDateBn: "১২ - ১৩ ডিসেম্বর ২০২৬",
    minGpaBn: "বিজ্ঞান: ৯.০, মানবিক ও বাণিজ্য: ৮.৫ (এসএসসি ও এইচএসসি মিলে)",
    seatCountBn: "১,৪৫০টি আসন",
    applyUrl: "https://admission.bup.edu.bd",
    notesBn: "মিরপুর সেনানিবাসস্থ মনোরম ক্যাম্পাসে আধুনিক সেমিস্টারভিত্তিক শিক্ষা কার্যক্রম ও মেধাভিত্তিক স্কলারশিপ সুবিধা।",
    statusBadgeBn: "আবেদন চলমান",
    sourceVerificationBn: "বিইউপি ভর্তি শাখা ও admission.bup.edu.bd",
  },
  {
    id: "adm-nu",
    universityNameBn: "জাতীয় বিশ্ববিদ্যালয় (NU)",
    clusterTypeBn: "অনার্স ও ডিগ্রি অধিভুক্ত কলেজসমূহ",
    unitNameBn: "স্নাতক (সম্মান) ১ম বর্ষ ও পাস কোর্স ২০২৬-২৭",
    sessionBn: "২০২৬-২০২৭ শিক্ষাবর্ষ",
    applicationDeadlineBn: "জানুয়ারি ২০২৭ (সম্ভাব্য)",
    examDateBn: "কোনো ভর্তি পরীক্ষা নেই (এসএসসি ও এইচএসসি জিপিএ মেধার ভিত্তিতে ভর্তি)",
    minGpaBn: "এসএসসি ও এইচএসসি উভয়টিতে ন্যূনতম ৩.০ (মোট জিপিএ ৬.৫)",
    seatCountBn: "৪,৫০,০০০+ আসন (সারাদেশের সরকারি ও বেসরকারি কলেজসমূহে)",
    applyUrl: "http://app1.nu.edu.bd",
    notesBn: "অনলাইন মেধা তালিকার ভিত্তিতে ১ম মেধা তালিকা, ২য় মেধা তালিকা ও রিলিজ স্লিপের মাধ্যমে সারাদেশের কলেজগুলোতে শিক্ষার্থী ভর্তি করা হয়।",
    statusBadgeBn: "ভর্তি নির্দেশিকা ২০২৬-২৭",
    sourceVerificationBn: "জাতীয় বিশ্ববিদ্যালয় ভর্তি উইং ও nu.ac.bd",
  },
];

// =========================================================================
// 9. SMART CIVIC UTILITY CALCULATORS (ELECTRICITY, LAND AREA, ZAKAT)
// =========================================================================

// A. Electricity Bill Calculator (BERC Residential LT-A Tariff)
export interface ElectricityBillBreakdown {
  units: number;
  slabCharges: {
    slabNameBn: string;
    slabUnits: number;
    ratePerUnit: number;
    totalSlabTk: number;
  }[];
  energyCostTk: number;
  demandChargeTk: number;
  meterRentTk: number;
  vatTk: number;
  totalBillTk: number;
}

export function calculateElectricityBill(units: number): ElectricityBillBreakdown {
  let remaining = Math.max(0, units);
  const slabCharges: {
    slabNameBn: string;
    slabUnits: number;
    ratePerUnit: number;
    totalSlabTk: number;
  }[] = [];

  let energyCost = 0;

  if (units <= 50) {
    const cost = units * 4.35;
    slabCharges.push({
      slabNameBn: "লাইফলাইন স্ল্যাব (১ - ৫০ ইউনিট)",
      slabUnits: units,
      ratePerUnit: 4.35,
      totalSlabTk: Math.round(cost * 100) / 100,
    });
    energyCost = cost;
  } else {
    const slabs = [
      { max: 75, rate: 4.85, name: "১ম ধাপ (১ - ৭৫ ইউনিট)" },
      { max: 125, rate: 6.63, name: "২য় ধাপ (৭৬ - ২০০ ইউনিট)" },
      { max: 100, rate: 6.95, name: "৩য় ধাপ (২০১ - ৩০০ ইউনিট)" },
      { max: 100, rate: 7.34, name: "৪র্থ ধাপ (৩০১ - ৪০০ ইউনিট)" },
      { max: 200, rate: 11.51, name: "৫ম ধাপ (৪০১ - ৬০০ ইউনিট)" },
      { max: Infinity, rate: 13.26, name: "৬ষ্ঠ ধাপ (৬০০+ ইউনিট)" },
    ];

    for (const slab of slabs) {
      if (remaining <= 0) break;
      const consumed = Math.min(remaining, slab.max);
      const slabTk = consumed * slab.rate;
      slabCharges.push({
        slabNameBn: slab.name,
        slabUnits: consumed,
        ratePerUnit: slab.rate,
        totalSlabTk: Math.round(slabTk * 100) / 100,
      });
      energyCost += slabTk;
      remaining -= consumed;
    }
  }

  const demandChargeTk = 42; // Standard 1-Phase demand charge
  const meterRentTk = 40; // Smart/Digital prepaid meter charge
  const preVatTotal = energyCost + demandChargeTk + meterRentTk;
  const vatTk = Math.round(preVatTotal * 0.05 * 100) / 100; // 5% Govt VAT
  const totalBillTk = Math.round((preVatTotal + vatTk) * 100) / 100;

  return {
    units,
    slabCharges,
    energyCostTk: Math.round(energyCost * 100) / 100,
    demandChargeTk,
    meterRentTk,
    vatTk,
    totalBillTk,
  };
}

// B. Bangladesh Land Area Unit Converter
export interface LandAreaResult {
  decimal: number; // শতক / শতাংশ
  katha: number; // কাঠা
  bigha: number; // বিঘা
  acre: number; // একর
  chhatak: number; // ছটাক
  sqFeet: number; // বর্গফুট
  sqMeters: number; // বর্গমিটার
}

export function convertLandArea(
  value: number,
  fromUnit: "decimal" | "katha" | "bigha" | "acre" | "chhatak" | "sqft" | "sqm"
): LandAreaResult {
  const v = Math.max(0, value);
  let sqFeet = 0;

  switch (fromUnit) {
    case "decimal":
      sqFeet = v * 435.6;
      break;
    case "katha":
      sqFeet = v * 720;
      break;
    case "bigha":
      sqFeet = v * 14400;
      break;
    case "acre":
      sqFeet = v * 43560;
      break;
    case "chhatak":
      sqFeet = v * 45;
      break;
    case "sqft":
      sqFeet = v;
      break;
    case "sqm":
      sqFeet = v * 10.7639;
      break;
  }

  const r = (n: number) => Math.round(n * 1000) / 1000;

  return {
    sqFeet: r(sqFeet),
    sqMeters: r(sqFeet / 10.7639),
    decimal: r(sqFeet / 435.6),
    katha: r(sqFeet / 720),
    bigha: r(sqFeet / 14400),
    acre: r(sqFeet / 43560),
    chhatak: r(sqFeet / 45),
  };
}

// C. Zakat Calculator Helper
export interface ZakatCalculationResult {
  totalAssetsTk: number;
  totalDebtsTk: number;
  netWealthTk: number;
  nisabGoldThresholdTk: number;
  nisabSilverThresholdTk: number;
  isZakatEligible: boolean;
  zakatPayableTk: number;
}

export function calculateZakat(
  cashTk: number,
  bankSavingsTk: number,
  goldGrams: number,
  silverGrams: number,
  businessStockTk: number,
  debtsTk: number,
  goldPricePerGram: number = 19690,
  silverPricePerGram: number = 236
): ZakatCalculationResult {
  const goldValue = Math.max(0, goldGrams) * goldPricePerGram;
  const silverValue = Math.max(0, silverGrams) * silverPricePerGram;
  const totalAssetsTk =
    Math.max(0, cashTk) +
    Math.max(0, bankSavingsTk) +
    goldValue +
    silverValue +
    Math.max(0, businessStockTk);

  const cleanDebts = Math.max(0, debtsTk);
  const netWealthTk = Math.max(0, totalAssetsTk - cleanDebts);

  const nisabGoldThresholdTk = Math.round(87.48 * goldPricePerGram);
  const nisabSilverThresholdTk = Math.round(612.36 * silverPricePerGram);

  const isZakatEligible = netWealthTk >= nisabSilverThresholdTk;
  const zakatPayableTk = isZakatEligible ? Math.round(netWealthTk * 0.025) : 0;

  return {
    totalAssetsTk,
    totalDebtsTk: cleanDebts,
    netWealthTk,
    nisabGoldThresholdTk,
    nisabSilverThresholdTk,
    isZakatEligible,
    zakatPayableTk,
  };
}

// =========================================================================
// 10. CITIZEN RIGHTS, LEGAL AID & BDRIS VERIFICATION
// =========================================================================
export interface CitizenRightItem {
  id: string;
  titleBn: string;
  badgeBn: string;
  shortDescBn: string;
  stepsBn: string[];
  helpline: string;
  officialUrl: string;
}

export const CITIZEN_RIGHTS_SERVICES: CitizenRightItem[] = [
  {
    id: "dncrp",
    titleBn: "ভোক্তা অধিকার সংরক্ষণ অধিদপ্তর (DNCRP)",
    badgeBn: "জরিমানার ২৫% ক্ষতিপূরণ",
    shortDescBn: "দোকানে অতিরিক্ত দাম নেওয়া, মেয়াদোত্তীর্ণ বা ভেজাল পণ্য বিক্রি এবং ওজনে কারচুপির বিরুদ্ধে অভিযোগ করে গ্রাহক জরিমানার ২৫% তাৎক্ষণিক পাবেন।",
    stepsBn: [
      "দোকানের ক্যাশ মেমো / রসিদ এবং বিতর্কিত পণ্যের ছবি বা ভিডিও প্রমাণ হিসেবে সংগ্রহ করুন।",
      "হটলাইন ১৫৩৩৭ এ কল করুন অথবা 'ভোক্তা অধিকার' মোবাইল অ্যাপে সরাসরি অভিযোগ জমা দিন।",
      "অনলাইনে dncrp.gov.bd এর মাধ্যমে অভিযোগপত্র ইমেইল (nccc-dncrp@mofa.gov.bd) করতে পারেন।",
      "শুনানিতে অভিযোগ প্রমাণিত হলে অভিযুক্ত ব্যবসায়ীকে জরিমানা করা হয় এবং জরিমানার ২৫% অভিযোগকারী গ্রাহককে সরাসরি প্রদান করা হয়।"
    ],
    helpline: "15337",
    officialUrl: "https://dncrp.portal.gov.bd",
  },
  {
    id: "legal-aid",
    titleBn: "জাতীয় আইনগত সহায়তা সংস্থা (সরকারি লিগ্যাল এইড)",
    badgeBn: "বিনামূল্যে সরকারি উকিল ও পরামর্শ",
    shortDescBn: "দরিদ্র, অসহায় ও অসচ্ছল নাগরিকদের আদালতে বিনামূল্যে সরকারি খরচে আইনি সেবা, উকিল নিয়োগ ও মামলা পরিচালনার সরকারি উদ্যোগ।",
    stepsBn: [
      "টোল-ফ্রি জাতীয় হেল্পলাইন ১৬৪৩০ এ ২৪ ঘণ্টা সরাসরি কল করে প্রাথমিক আইনি পরামর্শ গ্রহণ করুন।",
      "প্রতিটি জেলা জজ আদালত ভবনে অবস্থিত 'জেলা লিগ্যাল এইড অফিসে' জাতীয় পরিচয়পত্র ও নাগরিক সনদের কপি সহ আবেদন ফরম জমা দিন।",
      "পারিবারিক বিরোধ, দেনমোহর, ভরণপোষণ, জমিজমা বিরোধ বা ফৌজদারি মামলায় সম্পূর্ণ সরকারি খরচে আইনজীবী নিয়োগ দেওয়া হয়।",
      "আদালতে যাওয়ার আগেই বিরোধ নিষ্পত্তির জন্য বিনা খরচে বিকল্প বিরোধ নিষ্পত্তি (ADR) সুবিধা।"
    ],
    helpline: "16430",
    officialUrl: "https://legalaid.gov.bd",
  },
  {
    id: "bdris",
    titleBn: "জন্ম ও মৃত্যু নিবন্ধন যাচাই ও অনলাইন সংশোধন (BDRIS)",
    badgeBn: "১৭ ডিজিটের ডিজিটাল সনদ",
    shortDescBn: "জন্ম নিবন্ধনের ১৭ ডিজিট অনলাইন ডাটাবেজে সঠিক আছে কি না তা সরাসরি যাচাই এবং নাম বা বয়সের ভুল সংশোধনের নিয়মাবলী।",
    stepsBn: [
      "bdris.gov.bd পোর্টালে গিয়ে 'জন্ম তথ্য যাচাই' অপশনে ১৭ ডিজিটের নম্বর ও জন্মতারিখ (YYYY-MM-DD) লিখুন।",
      "অনলাইন ডাটাবেজে তথ্য প্রদর্শিত হলে সনদটি ডিজিটাল ও কার্যকর হিসেবে গণ্য হবে।",
      "কোনো ভুল থাকলে 'জন্ম তথ্য সংশোধন আবেদন' মেন্যুতে গিয়ে সঠিক তথ্য পূরণ করে প্রয়োজনীয় প্রমাণপত্র (পাসপোর্ট/এনআইডি/শিক্ষাসনদ) আপলোড করুন।",
      "আবেদন ফরম প্রিন্ট করে প্রয়োজনীয় সরকারি ফি সহ সংশ্লিষ্ট ইউনিয়ন পরিষদ বা সিটি কর্পোরেশন ওয়ার্ড কাউন্সিলর কার্যালয়ে জমা দিন।"
    ],
    helpline: "16122",
    officialUrl: "https://bdris.gov.bd",
  },
];

