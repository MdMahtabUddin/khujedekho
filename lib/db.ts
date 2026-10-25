// lib/db.ts - Thread-safe, persistent database repository for KholaAche
import fs from "fs";
import path from "path";
import {
  User,
  Division,
  District,
  Area,
  Category,
  Business,
  OpeningHourSlot,
  SpecialHour,
  Holiday,
  BusinessVerification,
  BusinessReport,
  OwnerClaim,
  Favorite,
  BusinessAnalytics,
  PollCategory,
  GuestVote,
} from "./types";
import {
  initialUsers,
  initialDivisions,
  initialDistricts,
  initialAreas,
  initialCategories,
  initialHolidays,
} from "./seedData";
import { buildSeedDatabase } from "./seedBusinesses";

export const initialPollCategories: PollCategory[] = [
  {
    id: "poll-hospital",
    title: "Most Trusted 24/7 Emergency Hospital",
    banglaTitle: "জরুরি সেবায় সেরা ও নির্ভরযোগ্য হাসপাতাল",
    subtitle: "Which hospital is the most reliable in critical medical situations?",
    banglaSubtitle: "জরুরি মুহূর্তে সবচেয়ে দ্রুত ও নির্ভরযোগ্য সেবা পাওয়া যায় কোথায়?",
    icon: "Hospital",
    slug: "best-hospital",
    totalVotes: 727,
    items: [
      {
        id: "item-dmch",
        name: "Dhaka Medical College Hospital (DMCH)",
        banglaName: "ঢাকা মেডিকেল কলেজ হাসপাতাল",
        categorySlug: "hospital",
        description: "Largest 24/7 public emergency care, burn unit, and trauma lifeline",
        banglaDescription: "দেশের বৃহত্তম ২৪/৭ জরুরি চিকিৎসা ও ট্রমা সেন্টার",
        votes: 230,
        badge: "🚨 জাতীয় জরুরি ভরসা",
        businessSlug: "dhaka-medical-college-hospital-dmch",
        address: "Secretariat Road, Dhaka",
      },
      {
        id: "item-square",
        name: "Square Hospital",
        banglaName: "স্কয়ার হাসপাতাল",
        categorySlug: "hospital",
        description: "Cutting-edge ICU, acute trauma, and tertiary emergency healthcare",
        banglaDescription: "অত্যাধুনিক আইসিইউ, ট্রমা কেয়ার ও আন্তর্জাতিক মান",
        votes: 175,
        badge: "🏥 আধুনিক আইসিইউ",
        businessSlug: "square-hospital-dhaka",
        address: "Panthapath, Dhaka",
      },
      {
        id: "item-evercare",
        name: "Evercare Hospital Dhaka",
        banglaName: "এভারকেয়ার হাসপাতাল",
        categorySlug: "hospital",
        description: "JCI accredited multi-specialty tertiary care center",
        banglaDescription: "আন্তর্জাতিক মানের টারশিয়ারি কেয়ার ও মাল্টি-স্পেশালিটি",
        votes: 140,
        badge: "🌟 জেসিআই স্বীকৃত",
        businessSlug: "evercare-hospital-dhaka",
        address: "Bashundhara R/A, Dhaka",
      },
      {
        id: "item-united",
        name: "United Hospital Gulshan",
        banglaName: "ইউনাইটেড হাসপাতাল গুলশান",
        categorySlug: "hospital",
        description: "Premier cardiac surgery and comprehensive emergency wing",
        banglaDescription: "হৃদরোগ ও জরুরি চিকিৎসায় অন্যতম শীর্ষ হাসপাতাল",
        votes: 98,
        badge: "🩺 কার্ডিয়াক কেয়ার",
        address: "Gulshan-2, Dhaka",
      },
      {
        id: "item-birdem",
        name: "BIRDEM General Hospital",
        banglaName: "বারডেম জেনারেল হাসপাতাল",
        categorySlug: "hospital",
        description: "World renowned endocrine and general medical institution",
        banglaDescription: "ডায়াবেটিস ও মাল্টিডিসিপ্লিনারি চিকিৎসার সেরা কেন্দ্র",
        votes: 84,
        badge: "💉 স্পেশালাইজড কেয়ার",
        address: "Shahbagh, Dhaka",
      },
    ],
  },
  {
    id: "poll-mall",
    title: "Top Shopping Mall & Lifestyle Destination",
    banglaTitle: "সেরা শপিং মল ও লাইফস্টাইল হাব",
    subtitle: "Vote for your premier shopping, cinema, and retail destination",
    banglaSubtitle: "আপনার কেনাকাটা ও পারিবারিক বিনোদনের প্রিয় শপিং মল কোনটি?",
    icon: "ShoppingBag",
    slug: "best-mall",
    totalVotes: 890,
    items: [
      {
        id: "item-bashundhara-city",
        name: "Bashundhara City Shopping Mall",
        banglaName: "বসুন্ধরা সিটি শপিং মল",
        categorySlug: "mall",
        description: "Premier 8-storey mega complex with 2,500+ retail outlets and Cineplex",
        banglaDescription: "২৫০০+ ব্র্যান্ড আউটলেট, সিনেপ্লেক্স ও বিশাল বিনোদন কেন্দ্র",
        votes: 295,
        badge: "🛍️ মেগা শপিং প্রিয়",
        businessSlug: "bashundhara-city-shopping-mall",
        address: "Panthapath, Dhaka",
      },
      {
        id: "item-jamuna-future-park",
        name: "Jamuna Future Park",
        banglaName: "যমুনা ফিউচার পার্ক",
        categorySlug: "mall",
        description: "South Asia's largest shopping and entertainment mall complex",
        banglaDescription: "দক্ষিণ এশিয়ার বৃহত্তম শপিং ও এন্টারটেইনমেন্ট মল কমপ্লেক্স",
        votes: 278,
        badge: "🏰 দক্ষিণ এশিয়ার বৃহত্তম",
        businessSlug: "jamuna-future-park",
        address: "Kuril, Pragati Sarani, Dhaka",
      },
      {
        id: "item-shimanto-square",
        name: "Shimanto Square",
        banglaName: "সীমান্ত স্কয়ার",
        categorySlug: "mall",
        description: "Bustling retail center and fashion outlet hub beside Dhanmondi Lake",
        banglaDescription: "ধানমন্ডি লেকের পাশে জনপ্রিয় লাইফস্টাইল ও শপিং মল",
        votes: 142,
        badge: "✨ ফ্যাশন ও ব্র্যান্ড হাব",
        businessSlug: "shimanto-square-dhanmondi",
        address: "Dhanmondi, Dhaka",
      },
      {
        id: "item-sanmar-ocean-city",
        name: "Sanmar Ocean City",
        banglaName: "সানমার ওশেন সিটি (চট্টগ্রাম)",
        categorySlug: "mall",
        description: "Chattogram's most iconic air-conditioned modern shopping mall",
        banglaDescription: "চট্টগ্রামের শীর্ষস্থানীয় আধুনিক ও শীতাতপ নিয়ন্ত্রিত শপিং মল",
        votes: 105,
        badge: "🌊 চট্টগ্রামের সেরা মল",
        address: "GEC Circle, Chattogram",
      },
      {
        id: "item-al-hamra",
        name: "Al-Hamra Shopping City",
        banglaName: "আল-হামরা শপিং সিটি (সিলেট)",
        categorySlug: "mall",
        description: "Sylhet's premier commercial fashion and shopping center",
        banglaDescription: "সিলেটের প্রাণকেন্দ্রে আধুনিক বহুতল শপিং কমপ্লেক্স",
        votes: 70,
        badge: "💎 সিলেটের কেন্দ্রবিন্দু",
        address: "Zindabazar, Sylhet",
      },
    ],
  },
  {
    id: "poll-place",
    title: "Best Hangout & Visiting Spot in Dhaka",
    banglaTitle: "আড্ডা ও ঘোরার সেরা স্থান",
    subtitle: "Where do you love to spend an afternoon or weekend evening?",
    banglaSubtitle: "বিকেল বা ছুটির দিনে আড্ডা ও ঘোরার সবচেয়ে প্রিয় স্থান কোনটি?",
    icon: "Compass",
    slug: "best-place",
    totalVotes: 664,
    items: [
      {
        id: "item-hatirjheel",
        name: "Hatirjheel Promenade & Lake",
        banglaName: "হাতিরঝিল লেক ও ওয়াকওয়ে",
        categorySlug: "place",
        description: "Scenic waterfront walkway, evening breeze, and water taxi ride",
        banglaDescription: "মনোরম লেক, মুক্ত হাওয়া ও ওয়াটার ট্যাক্সি ভ্রমণ",
        votes: 192,
        badge: "🌊 লেকের হাওয়া",
        businessSlug: "hatirjheel-promenade-and-lake",
        address: "Tejgaon / Rampura, Dhaka",
      },
      {
        id: "item-rabindra",
        name: "Dhanmondi Rabindra Sarobar",
        banglaName: "ধানমন্ডি রবীন্দ্র সরোবর",
        categorySlug: "place",
        description: "Open-air lakeside amphitheater, evening tea, and cultural adda",
        banglaDescription: "লেকের পাড়ে মুক্তমঞ্চ, মাটির কাপে চা ও সান্ধ্য আড্ডা",
        votes: 164,
        badge: "☕ কালচারাল আড্ডা",
        businessSlug: "dhanmondi-lake-and-rabindra-sarobar",
        address: "Dhanmondi, Dhaka",
      },
      {
        id: "item-lalbagh",
        name: "Lalbagh Fort (Lalbagh Kella)",
        banglaName: "লালবাগ কেল্লা",
        categorySlug: "place",
        description: "17th-century Mughal architecture, Pari Bibi tomb, and gardens",
        banglaDescription: "মোঘল স্থাপত্য, পরীবিবির মাজার ও ঐতিহাসিক নিদর্শন",
        votes: 128,
        badge: "🏰 মোঘল ঐতিহ্য",
        businessSlug: "lalbagh-fort-lalbagh-kella",
        address: "Lalbagh, Old Dhaka",
      },
      {
        id: "item-ramna",
        name: "Ramna Park",
        banglaName: "রমনা পার্ক",
        categorySlug: "place",
        description: "Century-old lush historic park in the heart of the city",
        banglaDescription: "সবুজ ছায়াঘেরা শতবর্ষী ঐতিহাসিক পার্ক",
        votes: 94,
        badge: "🌳 প্রকৃতির নির্মল বাতাস",
        address: "Shahbagh, Dhaka",
      },
      {
        id: "item-ahsan",
        name: "Ahsan Manzil (Pink Palace)",
        banglaName: "আহসান মঞ্জিল",
        categorySlug: "place",
        description: "Nawabi heritage palace overlooking the Buriganga river",
        banglaDescription: "বুড়িগঙ্গার তীরে নবাবদের ঐতিহ্যবাহী গোলাপী প্রাসাদ",
        votes: 86,
        badge: "👑 নওয়াবি রাজকীয়তা",
        address: "Kumartoli, Old Dhaka",
      },
    ],
  },
];

interface DatabaseStore {
  users: User[];
  divisions: Division[];
  districts: District[];
  areas: Area[];
  categories: Category[];
  holidays: Holiday[];
  businesses: Business[];
  openingHours: OpeningHourSlot[];
  specialHours: SpecialHour[];
  verifications: BusinessVerification[];
  reports: BusinessReport[];
  claims: OwnerClaim[];
  favorites: Favorite[];
  analytics: BusinessAnalytics[];
  pollCategories: PollCategory[];
  guestVotes: GuestVote[];
}

const DATA_DIR = path.join(process.cwd(), "data");
const DB_FILE = path.join(DATA_DIR, "kholaache.json");

let memoryStore: DatabaseStore | null = null;
let openingHoursIndex: Map<string, OpeningHourSlot[]> | null = null;
let specialHoursIndex: Map<string, SpecialHour[]> | null = null;

function rebuildIndices(store: DatabaseStore) {
  const ohMap = new Map<string, OpeningHourSlot[]>();
  for (const slot of store.openingHours) {
    let list = ohMap.get(slot.businessId);
    if (!list) {
      list = [];
      ohMap.set(slot.businessId, list);
    }
    list.push(slot);
  }
  openingHoursIndex = ohMap;

  const shMap = new Map<string, SpecialHour[]>();
  for (const sh of store.specialHours) {
    let list = shMap.get(sh.businessId);
    if (!list) {
      list = [];
      shMap.set(sh.businessId, list);
    }
    list.push(sh);
  }
  specialHoursIndex = shMap;
}

function initStore(): DatabaseStore {
  if (memoryStore) return memoryStore;

  const excludedCategoryIds = new Set([
    "cat-school",
    "cat-college",
    "cat-university",
    "cat-corporate",
    "cat-restaurant",
    "cat-bank",
  ]);

  try {
    if (fs.existsSync(DB_FILE)) {
      const raw = fs.readFileSync(DB_FILE, "utf-8");
      const loaded: DatabaseStore = JSON.parse(raw);
      const seed = buildSeedDatabase();

      // Purge excluded categories and businesses from cached file
      loaded.categories = (loaded.categories || []).filter((c) => !excludedCategoryIds.has(c.id));
      loaded.businesses = (loaded.businesses || []).filter((b) => !excludedCategoryIds.has(b.categoryId));

      // Ensure latest divisions and districts are always synced
      loaded.divisions = initialDivisions;
      loaded.districts = initialDistricts;

      // Ensure latest categories are present
      for (const cat of initialCategories) {
        if (!loaded.categories.some((c) => c.id === cat.id)) {
          loaded.categories.push(cat);
        }
      }
      // Ensure latest areas are present
      for (const area of initialAreas) {
        if (!loaded.areas.some((a) => a.id === area.id)) {
          loaded.areas.push(area);
        }
      }
      // Ensure all seed businesses (including the 500 new civic places) and transit info are present
      for (const b of seed.businesses) {
        const existing = loaded.businesses.find((ex) => ex.id === b.id);
        if (!existing) {
          loaded.businesses.push(b);
        } else if (b.transit) {
          existing.transit = b.transit;
        }
      }
      for (const oh of seed.openingHours) {
        if (!loaded.openingHours.some((existing) => existing.id === oh.id)) {
          loaded.openingHours.push(oh);
        }
      }
      // Retain only valid non-excluded polls
      const validPollIds = new Set(initialPollCategories.map((p) => p.id));
      if (!loaded.pollCategories || loaded.pollCategories.some((p) => !validPollIds.has(p.id))) {
        loaded.pollCategories = initialPollCategories;
      }
      if (!loaded.guestVotes) {
        loaded.guestVotes = [];
      }
      memoryStore = loaded;
      rebuildIndices(memoryStore);
      saveStore();
      return memoryStore;
    }
  } catch (err) {
    console.warn("Failed to read database file, re-initializing from seed:", err);
  }

  // Seed fresh database
  const seed = buildSeedDatabase();
  memoryStore = {
    users: initialUsers,
    divisions: initialDivisions,
    districts: initialDistricts,
    areas: initialAreas,
    categories: initialCategories,
    holidays: initialHolidays,
    businesses: seed.businesses,
    openingHours: seed.openingHours,
    specialHours: seed.specialHours,
    verifications: seed.verifications,
    reports: seed.reports,
    claims: seed.claims,
    favorites: [],
    analytics: [],
    pollCategories: initialPollCategories,
    guestVotes: [],
  };

  rebuildIndices(memoryStore);
  saveStore();
  return memoryStore;
}

function saveStore() {
  if (!memoryStore) return;
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(DB_FILE, JSON.stringify(memoryStore, null, 2), "utf-8");
  } catch (err) {
    console.error("Error saving database file:", err);
  }
}

export const db = {
  // --- USERS ---
  getUsers: (): User[] => {
    return initStore().users;
  },
  getUserById: (id: string): User | undefined => {
    return initStore().users.find((u) => u.id === id);
  },
  getUserByEmail: (email: string): User | undefined => {
    return initStore().users.find((u) => u.email.toLowerCase() === email.toLowerCase());
  },
  createUser: (user: User): User => {
    const store = initStore();
    store.users.push(user);
    saveStore();
    return user;
  },
  updateUser: (id: string, updates: Partial<User>): User | null => {
    const store = initStore();
    const idx = store.users.findIndex((u) => u.id === id);
    if (idx === -1) return null;
    store.users[idx] = { ...store.users[idx], ...updates };
    saveStore();
    return store.users[idx];
  },

  // --- METADATA ---
  getDivisions: (): Division[] => initStore().divisions,
  getDistricts: (divisionId?: string): District[] => {
    const list = initStore().districts;
    return divisionId ? list.filter((d) => d.divisionId === divisionId) : list;
  },
  getAreas: (districtId?: string): Area[] => {
    const list = initStore().areas;
    return districtId ? list.filter((a) => a.districtId === districtId) : list;
  },
  getCategories: (): Category[] => initStore().categories,
  getHolidays: (): Holiday[] => initStore().holidays,

  // --- BUSINESSES ---
  getBusinesses: (): Business[] => {
    return initStore().businesses;
  },
  getBusinessById: (id: string): Business | undefined => {
    return initStore().businesses.find((b) => b.id === id);
  },
  getBusinessBySlug: (slug: string): Business | undefined => {
    return initStore().businesses.find((b) => b.slug.toLowerCase() === slug.toLowerCase());
  },
  createBusiness: (business: Business): Business => {
    const store = initStore();
    store.businesses.push(business);
    saveStore();
    return business;
  },
  updateBusiness: (id: string, updates: Partial<Business>): Business | null => {
    const store = initStore();
    const idx = store.businesses.findIndex((b) => b.id === id);
    if (idx === -1) return null;
    store.businesses[idx] = {
      ...store.businesses[idx],
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    saveStore();
    return store.businesses[idx];
  },
  deleteBusiness: (id: string): boolean => {
    const store = initStore();
    const before = store.businesses.length;
    store.businesses = store.businesses.filter((b) => b.id !== id);
    store.openingHours = store.openingHours.filter((oh) => oh.businessId !== id);
    store.specialHours = store.specialHours.filter((sh) => sh.businessId !== id);
    store.verifications = store.verifications.filter((v) => v.businessId !== id);
    store.reports = store.reports.filter((r) => r.businessId !== id);
    store.claims = store.claims.filter((c) => c.businessId !== id);
    store.favorites = store.favorites.filter((f) => f.businessId !== id);
    saveStore();
    return store.businesses.length < before;
  },

  // --- OPENING HOURS ---
  getOpeningHours: (businessId: string): OpeningHourSlot[] => {
    initStore();
    return openingHoursIndex?.get(businessId) || [];
  },
  saveOpeningHours: (businessId: string, slots: OpeningHourSlot[]): OpeningHourSlot[] => {
    const store = initStore();
    store.openingHours = store.openingHours.filter((oh) => oh.businessId !== businessId);
    store.openingHours.push(...slots);
    if (openingHoursIndex) {
      openingHoursIndex.set(businessId, slots);
    }
    db.updateBusiness(businessId, { updatedAt: new Date().toISOString() });
    saveStore();
    return slots;
  },

  // --- SPECIAL HOURS ---
  getSpecialHours: (businessId: string): SpecialHour[] => {
    initStore();
    return specialHoursIndex?.get(businessId) || [];
  },
  addSpecialHour: (special: SpecialHour): SpecialHour => {
    const store = initStore();
    store.specialHours.push(special);
    if (specialHoursIndex) {
      const list = specialHoursIndex.get(special.businessId) || [];
      list.push(special);
      specialHoursIndex.set(special.businessId, list);
    }
    saveStore();
    return special;
  },
  deleteSpecialHour: (id: string): boolean => {
    const store = initStore();
    const before = store.specialHours.length;
    store.specialHours = store.specialHours.filter((sh) => sh.id !== id);
    if (specialHoursIndex) {
      rebuildIndices(store);
    }
    saveStore();
    return store.specialHours.length < before;
  },

  // --- VERIFICATIONS ---
  getVerifications: (businessId: string): BusinessVerification[] => {
    return initStore()
      .verifications.filter((v) => v.businessId === businessId)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  },
  addVerification: (v: BusinessVerification): BusinessVerification => {
    const store = initStore();
    store.verifications.push(v);

    // Update business's lastVerifiedAt
    const biz = store.businesses.find((b) => b.id === v.businessId);
    if (biz) {
      biz.lastVerifiedAt = v.createdAt;
      // If community confirms frequently, confidence score is HIGH
      const recentCount = store.verifications.filter(
        (item) => item.businessId === v.businessId
      ).length;
      if (recentCount >= 3) {
        biz.confidenceScore = "HIGH";
      } else if (recentCount >= 1) {
        biz.confidenceScore = "MEDIUM";
      }
    }

    // If registered user, bump their contributionCount and reputation
    if (v.userId) {
      const u = store.users.find((user) => user.id === v.userId);
      if (u) {
        u.contributionCount += 1;
        u.reputationScore += 2;
      }
    }

    saveStore();
    return v;
  },

  // --- REPORTS ---
  getReports: (status?: string): BusinessReport[] => {
    const list = initStore().reports;
    return status ? list.filter((r) => r.status === status) : list;
  },
  createReport: (report: BusinessReport): BusinessReport => {
    const store = initStore();
    store.reports.push(report);
    saveStore();
    return report;
  },
  updateReportStatus: (id: string, status: "PENDING" | "RESOLVED" | "DISMISSED"): BusinessReport | null => {
    const store = initStore();
    const r = store.reports.find((item) => item.id === id);
    if (!r) return null;
    r.status = status;
    r.updatedAt = new Date().toISOString();
    saveStore();
    return r;
  },

  // --- OWNER CLAIMS ---
  getClaims: (status?: string): OwnerClaim[] => {
    const list = initStore().claims;
    return status ? list.filter((c) => c.status === status) : list;
  },
  createClaim: (claim: OwnerClaim): OwnerClaim => {
    const store = initStore();
    store.claims.push(claim);
    saveStore();
    return claim;
  },
  updateClaimStatus: (
    id: string,
    status: "PENDING" | "APPROVED" | "REJECTED",
    reviewNote?: string
  ): OwnerClaim | null => {
    const store = initStore();
    const c = store.claims.find((item) => item.id === id);
    if (!c) return null;
    c.status = status;
    c.reviewNote = reviewNote;
    c.updatedAt = new Date().toISOString();

    if (status === "APPROVED") {
      // Mark business as ownerVerified and set ownerId
      const biz = store.businesses.find((b) => b.id === c.businessId);
      if (biz) {
        biz.ownerVerified = true;
        biz.ownerId = c.userId;
        biz.confidenceScore = "HIGH";
      }
      // Upgrade user role to OWNER if regular user
      const u = store.users.find((user) => user.id === c.userId);
      if (u && u.role === "USER") {
        u.role = "OWNER";
      }
    }

    saveStore();
    return c;
  },

  // --- FAVORITES ---
  getFavorites: (userId: string): Business[] => {
    const store = initStore();
    const favBizIds = store.favorites.filter((f) => f.userId === userId).map((f) => f.businessId);
    return store.businesses.filter((b) => favBizIds.includes(b.id));
  },
  toggleFavorite: (userId: string, businessId: string): boolean => {
    const store = initStore();
    const existingIdx = store.favorites.findIndex(
      (f) => f.userId === userId && f.businessId === businessId
    );
    if (existingIdx !== -1) {
      store.favorites.splice(existingIdx, 1);
      saveStore();
      return false; // removed
    } else {
      store.favorites.push({
        id: `fav-${Date.now()}`,
        userId,
        businessId,
        createdAt: new Date().toISOString(),
      });
      saveStore();
      return true; // added
    }
  },
  isFavorited: (userId: string, businessId: string): boolean => {
    const store = initStore();
    return store.favorites.some((f) => f.userId === userId && f.businessId === businessId);
  },

  // --- ANALYTICS ---
  recordAnalytics: (businessId: string, metric: "views" | "searchImpressions" | "directionClicks" | "phoneClicks") => {
    const store = initStore();
    const today = new Date().toISOString().split("T")[0];
    let record = store.analytics.find((a) => a.businessId === businessId && a.date === today);
    if (!record) {
      record = {
        id: `ana-${businessId}-${today}`,
        businessId,
        date: today,
        views: 0,
        searchImpressions: 0,
        directionClicks: 0,
        phoneClicks: 0,
      };
      store.analytics.push(record);
    }
    record[metric] += 1;
    saveStore();
  },
  getAnalytics: (businessId: string) => {
    const store = initStore();
    const records = store.analytics.filter((a) => a.businessId === businessId);
    const totals = records.reduce(
      (acc, curr) => ({
        views: acc.views + curr.views,
        searchImpressions: acc.searchImpressions + curr.searchImpressions,
        directionClicks: acc.directionClicks + curr.directionClicks,
        phoneClicks: acc.phoneClicks + curr.phoneClicks,
      }),
      { views: 428, searchImpressions: 1140, directionClicks: 89, phoneClicks: 54 } // baseline realistic metrics
    );
    return { totals, history: records };
  },

  // --- STATS ---
  getStats: () => {
    const store = initStore();
    return {
      totalBusinesses: store.businesses.length,
      verifiedBusinesses: store.businesses.filter((b) => b.verified || b.ownerVerified).length,
      pendingBusinesses: store.businesses.filter((b) => b.status === "PENDING").length,
      activeUsers: store.users.length,
      pendingClaims: store.claims.filter((c) => c.status === "PENDING").length,
      pendingReports: store.reports.filter((r) => r.status === "PENDING").length,
      verificationsTotal: store.verifications.length,
    };
  },

  // --- PUBLIC COMMUNITY POLLS & REACTIONS (NO LOGIN REQUIRED) ---
  getPollCategories: (voterToken?: string) => {
    const store = initStore();
    return (store.pollCategories || []).map((cat) => {
      let hasVoted = false;
      let votedItemId: string | null = null;
      if (voterToken && store.guestVotes) {
        const vote = store.guestVotes.find(
          (gv) => gv.pollCategoryId === cat.id && gv.voterToken === voterToken
        );
        if (vote) {
          hasVoted = true;
          votedItemId = vote.itemId;
        }
      }
      return {
        ...cat,
        hasVoted,
        votedItemId,
      };
    });
  },

  getPollCategory: (idOrSlug: string, voterToken?: string) => {
    const store = initStore();
    const cat = (store.pollCategories || []).find(
      (c) => c.id === idOrSlug || c.slug === idOrSlug
    );
    if (!cat) return null;
    let hasVoted = false;
    let votedItemId: string | null = null;
    if (voterToken && store.guestVotes) {
      const vote = store.guestVotes.find(
        (gv) => gv.pollCategoryId === cat.id && gv.voterToken === voterToken
      );
      if (vote) {
        hasVoted = true;
        votedItemId = vote.itemId;
      }
    }
    return {
      ...cat,
      hasVoted,
      votedItemId,
    };
  },

  votePollItem: (
    pollCategoryId: string,
    itemId: string,
    voterToken: string
  ): { success: boolean; category: any; votedItemId: string; isChanged: boolean } => {
    const store = initStore();
    if (!store.pollCategories) store.pollCategories = initialPollCategories;
    if (!store.guestVotes) store.guestVotes = [];

    const cat = store.pollCategories.find(
      (c) => c.id === pollCategoryId || c.slug === pollCategoryId
    );
    if (!cat) throw new Error("Poll category not found");

    const targetItem = cat.items.find((i) => i.id === itemId);
    if (!targetItem) throw new Error("Nominated item not found");

    const existingVote = store.guestVotes.find(
      (gv) => gv.pollCategoryId === cat.id && gv.voterToken === voterToken
    );

    let isChanged = false;

    if (existingVote) {
      if (existingVote.itemId === itemId) {
        return {
          success: true,
          category: { ...cat, hasVoted: true, votedItemId: itemId },
          votedItemId: itemId,
          isChanged: false,
        };
      }
      // Switch vote from previous item to new item
      const prevItem = cat.items.find((i) => i.id === existingVote.itemId);
      if (prevItem && prevItem.votes > 0) {
        prevItem.votes -= 1;
      }
      targetItem.votes += 1;
      existingVote.itemId = itemId;
      existingVote.createdAt = new Date().toISOString();
      isChanged = true;
    } else {
      // New vote
      targetItem.votes += 1;
      cat.totalVotes += 1;
      store.guestVotes.push({
        id: `gv-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
        pollCategoryId: cat.id,
        itemId,
        voterToken,
        createdAt: new Date().toISOString(),
      });
    }

    saveStore();

    return {
      success: true,
      category: { ...cat, hasVoted: true, votedItemId: itemId },
      votedItemId: itemId,
      isChanged,
    };
  },
};
