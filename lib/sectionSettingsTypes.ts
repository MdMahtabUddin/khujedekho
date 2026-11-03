// lib/sectionSettingsTypes.ts - Types and defaults safe for client & server components
export interface SectionSettings {
  // Global & Header Elements
  weatherPrayerTicker: boolean;    // Weather & prayer time ticker under logo
  alertTicker: boolean;            // Top national emergency & news ticker (DhakaLiveAlertTicker)
  heroSearch: boolean;             // Animated Hero & Search box
  quickToolsStrip: boolean;        // ⚡ দ্রুত টুলস ও রেট strip
  nightModeBanner: boolean;        // Night mode banner & auto toggle

  // Homepage Segmented Tabs
  tabTransit: boolean;             // 🚌 যাতায়াত (Transit & Metro)
  tabMarkets: boolean;             // 🛍️ মার্কেট শিডিউল (Open/Closed today)
  tabHealth: boolean;              // 🏥 জরুরি স্বাস্থ্য ও ৯৯৯
  tabDirectory: boolean;           // 🏢 ডিরেক্টরি (২৮ জেলার প্রতিষ্ঠান)
  tabBajaar: boolean;              // 🛒 কাঁচাবাজার ও নিত্যপণ্যের দরদাম
  tabGovJobs: boolean;             // 🏛️ সরকারি চাকরি ও মেগা সার্কুলার

  // Bottom & Auxiliary Sections
  civicToolsWidget: boolean;       // Daily Market & Civic Tools rates widget
  faqSection: boolean;             // High-Ranking SEO FAQ section
}

export const DEFAULT_SECTION_SETTINGS: SectionSettings = {
  weatherPrayerTicker: true,
  alertTicker: true,
  heroSearch: true,
  quickToolsStrip: true,
  nightModeBanner: true,

  tabTransit: true,
  tabMarkets: true,
  tabHealth: true,
  tabDirectory: true,
  tabBajaar: true,
  tabGovJobs: true,

  civicToolsWidget: true,
  faqSection: true,
};
