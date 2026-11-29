// lib/sectionSettingsTypes.ts - Types and defaults safe for client & server components
export interface SectionSettings {
  // 1. Global & Header Elements
  weatherPrayerTicker: boolean;    // Weather & prayer time ticker under logo
  alertTicker: boolean;            // Top national emergency & news ticker (DhakaLiveAlertTicker)
  heroSearch: boolean;             // Animated Hero & Search box
  quickToolsStrip: boolean;        // ⚡ দ্রুত টুলস ও রেট strip
  nightModeBanner: boolean;        // Night mode banner & auto toggle

  // 2. Navigation & Header Menus (Navbar Controls)
  menuAjSaradin: boolean;          // আজ সারাদিন (Live News Headlines)
  menuCivicHub: boolean;           // নাগরিক সেবা (Civic Mega Dropdown)
  menuBajaar: boolean;             // কাঁচাবাজার (Bajaar)
  menuForex: boolean;              // ফরেক্স ও রেমিট্যান্স (Forex)
  menuGold: boolean;               // স্বর্ণ ও রূপার দর (Gold)
  menuGovServices: boolean;        // সরকারি সেবা পোর্টাল (Gov Services)
  menuEmergency: boolean;          // জরুরি রক্ত ও অ্যাম্বুলেন্স (Emergency)
  menuLiveTracking: boolean;       // ঢাকা লাইভ ট্র্যাকিং (Live Tracking)
  menuAddBusiness: boolean;        // প্রতিষ্ঠান যুক্ত করুন (Add Business)

  // 3. Homepage Segmented Tabs
  tabTransit: boolean;             // 🚌 যাতায়াত (Transit & Metro)
  tabMarkets: boolean;             // 🛍️ মার্কেট শিডিউল (Open/Closed today)
  tabHealth: boolean;              // 🏥 জরুরি স্বাস্থ্য ও ৯৯৯
  tabDirectory: boolean;           // 🏢 ডিরেক্টরি (২৮ জেলার প্রতিষ্ঠান)
  tabBajaar: boolean;              // 🛒 কাঁচাবাজার ও নিত্যপণ্যের দরদাম
  tabGovJobs: boolean;             // 🏛️ সরকারি চাকরি ও মেগা সার্কুলার
  tabPrayer: boolean;              // 🕌 নামাজের সময়সূচি ও বঙ্গাব্দ দিনপঞ্জি

  // 3.5 Transit 5 Sub-Tabs Control
  transitTabMetro: boolean;        // মেট্রোরেল MRT Line-6
  transitTabBus: boolean;          // বাস রুট (ঢাকা লোকাল)
  transitTabTrain: boolean;        // আন্তঃনগর ট্রেন
  transitTabLaunch: boolean;       // লঞ্চ শিডিউল
  transitTabPlane: boolean;        // ফ্লাইট / প্লেন

  // 4. Auxiliary & Content Sections
  civicToolsWidget: boolean;       // Daily Market & Civic Tools rates widget
  prizeBondChecker: boolean;       // ১০০ টাকার প্রাইজবন্ড ড্র রেজাল্ট চেকার
  faqSection: boolean;             // High-Ranking SEO FAQ section

  // 5. Government Services 17 Individual Modules Control
  govModJobs: boolean;             // সরকারি চাকরি, পরীক্ষা ও নোটিশ
  govModEducation: boolean;        // শিক্ষা বোর্ড ও বিশ্ববিদ্যালয় ভর্তি
  govModPrizebond: boolean;        // প্রাইজবন্ড ড্র ও চেকার
  govModSmartTools: boolean;       // স্মার্ট নাগরিক ক্যালকুলেটর
  govModShareMarket: boolean;      // ডিএসই শেয়ার বাজার লাইভ
  govModTaxBills: boolean;         // আয়কর ও ইউটিলিটি বিল
  govModHealthVaccine: boolean;    // স্বাস্থ্য ও ইপিআই টিকাদান
  govModNid: boolean;              // স্মার্ট জাতীয় পরিচয়পত্র (Smart NID)
  govModBrta: boolean;             // বিআরটিএ ড্রাইভিং লাইসেন্স
  govModPassport: boolean;         // ই-পাসপোর্ট ফি ও ক্যালকুলেটর
  govModGdPolice: boolean;         // অনলাইন জিডি ও পুলিশ ক্লিয়ারেন্স
  govModLandMutation: boolean;     // ভূমি ই-নামজারি, খতিয়ান ও খাজনা
  govModBdris: boolean;            // জন্ম ও মৃত্যু নিবন্ধন (BDRIS)
  govModPublicDemanded: boolean;   // ই-টিন, ট্রেড লাইসেন্স ও PSR
  govModDncrp: boolean;            // ভোক্তা অধিকার ও লিগ্যাল এইড
  govModBmet: boolean;             // প্রবাসী কল্যাণ ও BMET কার্ড
  govModCitizenFees: boolean;      // সকল নাগরিক সেবা ও ফি ডিরেক্টরি

  // 6. Data-Collecting APIs Control (15 Live APIs)
  apiBajaar: boolean;
  apiForexGold: boolean;
  apiShareMarket: boolean;
  apiWeatherAqi: boolean;
  apiLiveHeaderTelemetry: boolean;
  apiAjSaradin: boolean;
  apiGovJobs: boolean;
  apiGovMonitor: boolean;
  apiCitizenServices: boolean;
  apiEducationNotices: boolean;
  apiHealthTelemetry: boolean;
  apiShohozBuses: boolean;
  apiBdticketsBuses: boolean;
  apiBdOpenData: boolean;
  apiNotices: boolean;

  // 7. Broadcast Announcement & Maintenance
  announcementActive: boolean;     // কাস্টম লাইভ জরুরি ব্রডকাস্ট ব্যানার
  announcementText: string;        // ব্যানারের কাস্টম বার্তা
  announcementLink: string;        // ব্যানারের লিংক
  maintenanceMode: boolean;        // মেইনটেন্যান্স মোড
  maintenanceNoticeActive: boolean; // স্ক্রলিং নোটিশ বারে আপগ্রেড/রক্ষণাবেক্ষণ এলার্ট দেখাবে কি না
  maintenanceNoticeText: string;   // স্ক্রলিং নোটিশের কাস্টম টেক্সট
  maintenanceAffectedModules: string; // যে যে মডিউলে আপগ্রেডের কাজ চলছে (কমা দিয়ে আলাদা করা)

  // 8. Cloud Routing & Failover Control (Vercel / Cloudflare / Nginx)
  cloudPrimaryProvider: "vercel" | "cloudflare" | "nginx";
  cloudSecondaryProvider: "cloudflare" | "vercel" | "nginx";
  cloudPrimaryUrl: string;
  cloudSecondaryUrl: string;
  cloudAutoFailover: boolean;
  cloudTrafficSplitPercent: number;
  cloudFailoverActive: boolean;
  cloudLastHealthStatus: string;
  cloudLastCheckedAt: string;

  // 9. Hero Section Advertisement / Sponsor Control
  heroAdActive: boolean;
  heroAdBadge: string;
  heroAdTitle: string;
  heroAdDescription: string;
  heroAdImageUrl: string;
  heroAdLink: string;
  heroAdCtaText: string;

  // 10. Mid-Page & Floating Sponsor Ad Slots
  midAdActive: boolean;
  midAdBadge: string;
  midAdTitle: string;
  midAdDescription: string;
  midAdImageUrl: string;
  midAdLink: string;
  midAdCtaText: string;

  floatingAdActive: boolean;
  floatingAdBadge: string;
  floatingAdTitle: string;
  floatingAdDescription: string;
  floatingAdImageUrl: string;
  floatingAdLink: string;
  floatingAdCtaText: string;
}

export const DEFAULT_SECTION_SETTINGS: SectionSettings = {
  // Global & Header Elements
  weatherPrayerTicker: true,
  alertTicker: true,
  heroSearch: true,
  quickToolsStrip: true,
  nightModeBanner: true,

  // Navigation Menus
  menuAjSaradin: true,
  menuCivicHub: true,
  menuBajaar: true,
  menuForex: true,
  menuGold: true,
  menuGovServices: true,
  menuEmergency: true,
  menuLiveTracking: true,
  menuAddBusiness: true,

  // Homepage Tabs
  tabTransit: true,
  tabMarkets: true,
  tabHealth: true,
  tabDirectory: true,
  tabBajaar: true,
  tabGovJobs: true,
  tabPrayer: true,

  // Transit 5 Sub-Tabs Control
  transitTabMetro: true,
  transitTabBus: true,
  transitTabTrain: true,
  transitTabLaunch: true,
  transitTabPlane: true,

  // Auxiliary Sections
  civicToolsWidget: true,
  prizeBondChecker: true,
  faqSection: true,

  // Government Services Modules
  govModJobs: true,
  govModEducation: true,
  govModPrizebond: true,
  govModSmartTools: true,
  govModShareMarket: true,
  govModTaxBills: true,
  govModHealthVaccine: true,
  govModNid: true,
  govModBrta: true,
  govModPassport: true,
  govModGdPolice: true,
  govModLandMutation: true,
  govModBdris: true,
  govModPublicDemanded: true,
  govModDncrp: true,
  govModBmet: true,
  govModCitizenFees: true,

  // Data-Collecting APIs Control
  apiBajaar: true,
  apiForexGold: true,
  apiShareMarket: true,
  apiWeatherAqi: true,
  apiLiveHeaderTelemetry: true,
  apiAjSaradin: true,
  apiGovJobs: true,
  apiGovMonitor: true,
  apiCitizenServices: true,
  apiEducationNotices: true,
  apiHealthTelemetry: true,
  apiShohozBuses: true,
  apiBdticketsBuses: true,
  apiBdOpenData: true,
  apiNotices: true,

  // Broadcast & Maintenance
  announcementActive: false,
  announcementText: "জরুরি নোটিশ: কারিগরি উন্নয়ন কাজের জন্য সাময়িক ট্রাফিকের রুট পরিবর্তন করা হয়েছে।",
  announcementLink: "/aj-saradin",
  maintenanceMode: false,
  maintenanceNoticeActive: false,
  maintenanceNoticeText: "জরুরি রক্ষণাবেক্ষণ ও সিস্টেম আপগ্রেডের কাজ চলমান থাকায় সাময়িকভাবে কয়েকটি সেবা বিঘ্নিত হতে পারে। সাময়িক এই অসুবিধার জন্য আমরা আন্তরিকভাবে দুঃখ প্রকাশ করছি। জরুরি সহায়তায় কল করুন: ৩৩৩ বা ১৬২৬৩ (টোল-ফ্রি)।",
  maintenanceAffectedModules: "",

  // Cloud Routing & Failover Control
  cloudPrimaryProvider: "vercel",
  cloudSecondaryProvider: "cloudflare",
  cloudPrimaryUrl: "https://khujedekho.xyz",
  cloudSecondaryUrl: "https://khujedekho.vercel.app",
  cloudAutoFailover: true,
  cloudTrafficSplitPercent: 100,
  cloudFailoverActive: false,
  cloudLastHealthStatus: "HEALTHY",
  cloudLastCheckedAt: "",

  // Hero Section Advertisement / Sponsor Control
  heroAdActive: false,
  heroAdBadge: "বিজ্ঞাপন • Sponsored",
  heroAdTitle: "আপনার ব্র্যান্ড বা প্রতিষ্ঠানের বিজ্ঞাপন দিন KhujeDekho-তে",
  heroAdDescription: "প্রতিদিন হাজারো ভিজিটরের সামনে আপনার সার্ভিস, অফার বা প্রতিষ্ঠান তুলে ধরুন।",
  heroAdImageUrl: "",
  heroAdLink: "/contact",
  heroAdCtaText: "বিস্তারিত দেখুন",

  midAdActive: false,
  midAdBadge: "স্পনসরড • Sponsored",
  midAdTitle: "আপনার ব্যবসার প্রচার করুন KhujeDekho-তে",
  midAdDescription: "হাজারো দৈনিক ভিজিটরের কাছে পৌঁছে দিন আপনার ব্র্যান্ড ও বিশেষ অফার।",
  midAdImageUrl: "",
  midAdLink: "/contact",
  midAdCtaText: "অফার দেখুন",

  floatingAdActive: false,
  floatingAdBadge: "বিজ্ঞাপন",
  floatingAdTitle: "বিশেষ স্পনসরড অফার",
  floatingAdDescription: "KhujeDekho পার্টনার অফার দেখতে ক্লিক করুন।",
  floatingAdImageUrl: "",
  floatingAdLink: "/contact",
  floatingAdCtaText: "দেখুন",
};
