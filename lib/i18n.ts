// lib/i18n.ts - Bilingual dictionary (Bangla + English) for KholaAche

export type Language = "bn" | "en";

export const translations = {
  bn: {
    // Brand
    brandName: "খুঁজে দেখো",
    brandEnglishName: "KhujeDekho",
    tagline: "সঠিক সময়ে সঠিক ঠিকানায়",
    subTagline: "বাংলাদেশের দোকান, মার্কেট, প্রতিষ্ঠান ও জরুরি সেবা — সঠিক সময়ে সঠিক ঠিকানায়।",
    heroSearchPlaceholder: "দোকান, মার্কেট, হাসপাতাল বা এলাকার নাম লিখুন...",
    
    // Status
    open: "খোলা আছে",
    closed: "বন্ধ আছে",
    openingSoon: "কিছুক্ষণ পর খুলবে",
    closingSoon: "শীঘ্রই বন্ধ হবে",
    temporarilyClosed: "সাময়িকভাবে বন্ধ",
    holidayClosed: "ছুটির দিন বন্ধ",
    closesAt: "রাত ৮:০০ টায় বন্ধ হবে",
    opensAt: "সকাল ১০:০০ টায় খুলবে",
    
    // Confidence & Verification
    verified: "যাচাইকৃত",
    ownerVerified: "মালিক কর্তৃক যাচাইকৃত",
    communityVerified: "কমিউনিটি যাচাইকৃত",
    highConfidence: "উচ্চ নির্ভরযোগ্যতা",
    mediumConfidence: "মধ্যম নির্ভরযোগ্যতা",
    lowConfidence: "কম নির্ভরযোগ্যতা",
    confidenceNotice: "যাওয়ার আগে ফোন দিয়ে নিশ্চিত করে নিন।",
    confirmedToday: "জন আজ নিশ্চিত করেছেন",
    lastVerified: "সর্বশেষ যাচাই:",
    
    // Actions
    search: "অনুসন্ধান",
    getDirections: "দিকনির্দেশনা",
    call: "কল করুন",
    share: "শেয়ার করুন",
    report: "ভুল তথ্য রিপোর্ট করুন",
    claimOwner: "আপনি কি মালিক?",
    save: "সংরক্ষণ করুন",
    saved: "সংরক্ষিত",
    viewDetails: "বিস্তারিত দেখুন",
    login: "লগইন",
    register: "নিবন্ধন",
    logout: "লগআউট",
    
    // Categories
    allCategories: "সকল ক্যাটাগরি",
    nearMeNowOpen: "কাছাকাছি এখন খোলা",
    trendingPlaces: "জনপ্রিয় স্থানসমূহ",
    
    // Weekly Table
    weeklyHours: "সাপ্তাহিক খোলার সময়সূচী",
    today: "আজ",
    specialHours: "বিশেষ সময়সূচী ও ছুটি",
    address: "ঠিকানা",
    phone: "ফোন নম্বর",
    
    // Questions
    isItOpenNow: "দোকানটি কি এখন খোলা আছে?",
    yesOpen: "হ্যাঁ, খোলা আছে",
    noClosed: "না, বন্ধ রয়েছে",
    
    // Navigation
    navHome: "হোম",
    navSearch: "খুঁজুন",
    navNearby: "কাছাকাছি",
    navFavorites: "পছন্দের তালিকা",
    navProfile: "প্রোফাইল",
    navAdmin: "অ্যাডমিন",
    navOwner: "মালিক ড্যাশবোর্ড",
    suggestBusiness: "নতুন দোকান যোগ করুন",
  },
  en: {
    // Brand
    brandName: "KhujeDekho",
    brandEnglishName: "KhujeDekho",
    tagline: "Right Time, Right Place",
    subTagline: "Real-time operating hours, transit directions & emergency services across Bangladesh.",
    heroSearchPlaceholder: "Search hospital, market, transit or area...",
    
    // Status
    open: "OPEN NOW",
    closed: "CLOSED",
    openingSoon: "OPENING SOON",
    closingSoon: "CLOSING SOON",
    temporarilyClosed: "TEMPORARILY CLOSED",
    holidayClosed: "HOLIDAY CLOSED",
    closesAt: "Closes at",
    opensAt: "Opens at",
    
    // Confidence & Verification
    verified: "Verified",
    ownerVerified: "Owner Verified",
    communityVerified: "Community Verified",
    highConfidence: "High Confidence",
    mediumConfidence: "Medium Confidence",
    lowConfidence: "Low Confidence",
    confidenceNotice: "Hours may change. Please verify before travelling.",
    confirmedToday: "people confirmed today",
    lastVerified: "Last verified:",
    
    // Actions
    search: "Search",
    getDirections: "Get Directions",
    call: "Call",
    share: "Share",
    report: "Report incorrect information",
    claimOwner: "Are you the owner?",
    save: "Save",
    saved: "Saved",
    viewDetails: "View Details",
    login: "Login",
    register: "Register",
    logout: "Logout",
    
    // Categories
    allCategories: "All Categories",
    nearMeNowOpen: "Open Right Now",
    trendingPlaces: "Popular Places",
    
    // Weekly Table
    weeklyHours: "Weekly Opening Hours",
    today: "Today",
    specialHours: "Special Hours & Holidays",
    address: "Address",
    phone: "Phone Number",
    
    // Questions
    isItOpenNow: "Is this business currently open right now?",
    yesOpen: "Yes, it's open",
    noClosed: "No, it's closed",
    
    // Navigation
    navHome: "Home",
    navSearch: "Search",
    navNearby: "Nearby",
    navFavorites: "Favorites",
    navProfile: "Profile",
    navAdmin: "Admin",
    navOwner: "Owner Portal",
    suggestBusiness: "Add a Business",
  },
};
