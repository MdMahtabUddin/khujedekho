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
    totalVotes: 0,
    items: [
      {
        id: "item-dmch",
        name: "Dhaka Medical College Hospital (DMCH)",
        banglaName: "ঢাকা মেডিকেল কলেজ হাসপাতাল (DMCH)",
        categorySlug: "hospital",
        description: "Largest 24/7 public emergency care, burn unit, and trauma lifeline",
        banglaDescription: "দেশের বৃহত্তম ২৪/৭ জরুরি চিকিৎসা, বার্ন ইউনিট ও ট্রমা সেন্টার",
        votes: 0,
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
        banglaDescription: "অত্যাধুনিক আইসিইউ, ট্রমা কেয়ার ও আন্তর্জাতিক মানের সেবা",
        votes: 0,
        badge: "🏥 আধুনিক আইসিইউ",
        businessSlug: "square-hospital-dhaka",
        address: "Panthapath, Dhaka",
      },
      {
        id: "item-evercare",
        name: "Evercare Hospital Dhaka",
        banglaName: "এভারকেয়ার হাসপাতাল ঢাকা",
        categorySlug: "hospital",
        description: "JCI accredited multi-specialty tertiary care center",
        banglaDescription: "আন্তর্জাতিক মানের টারশিয়ারি কেয়ার ও মাল্টি-স্পেশালিটি সেন্টার",
        votes: 0,
        badge: "🌟 জেসিআই স্বীকৃত",
        businessSlug: "evercare-hospital-dhaka",
        address: "Bashundhara R/A, Dhaka",
      },
      {
        id: "item-bsmmu",
        name: "Bangabandhu Sheikh Mujib Medical University (BSMMU / PG)",
        banglaName: "বিএসএমএমইউ (পিজি হাসপাতাল)",
        categorySlug: "hospital",
        description: "Premier specialized post-graduate medical research and treatment",
        banglaDescription: "দেশের শীর্ষস্থানীয় সুপার-স্পেশালাইজড চিকিৎসা ও গবেষণা কেন্দ্র",
        votes: 0,
        badge: "🔬 সুপার স্পেশালাইজড",
        address: "Shahbagh, Dhaka",
      },
      {
        id: "item-united",
        name: "United Hospital Gulshan",
        banglaName: "ইউনাইটেড হাসপাতাল গুলশান",
        categorySlug: "hospital",
        description: "Premier cardiac surgery and comprehensive emergency wing",
        banglaDescription: "হৃদরোগ ও জরুরি চিকিৎসায় অন্যতম শীর্ষ আন্তর্জাতিক হাসপাতাল",
        votes: 0,
        badge: "🩺 কার্ডিয়াক কেয়ার",
        address: "Gulshan-2, Dhaka",
      },
    ],
  },
  {
    id: "poll-kacchi",
    title: "Best Kacchi Biryani & Traditional Cuisine",
    banglaTitle: "সেরা কাচ্চি ও ঐতিহ্যবাহী বিরিয়ানি",
    subtitle: "Vote for the undisputed king of aroma and taste in the city",
    banglaSubtitle: "স্বাদ, সুবাস ও মানে শহরের সেরা কাচ্চি বিরিয়ানির সেরা পছন্দ কোনটি?",
    icon: "UtensilsCrossed",
    slug: "best-kacchi",
    totalVotes: 0,
    items: [
      {
        id: "item-sultans-dine",
        name: "Sultan's Dine",
        banglaName: "সুলতান'স ডাইন (Sultan's Dine)",
        categorySlug: "restaurant",
        description: "Iconic basmati kacchi, tender mutton, borhani, and jorda feast",
        banglaDescription: "বাসমতী চালের সুস্বাদু কাচ্চি, নরম খাসির মাংস, বোরহানি ও জর্দা",
        votes: 0,
        badge: "👑 কাচ্চি রাজকীয়তা",
        address: "Dhanmondi, Gulshan, Baily Road, Mirpur",
      },
      {
        id: "item-kacchi-bhai",
        name: "Kacchi Bhai",
        banglaName: "কাচ্চি ভাই (Kacchi Bhai)",
        categorySlug: "restaurant",
        description: "Popular basmati mutton kacchi with signature spices and quick service",
        banglaDescription: "জনপ্রিয় বাসমতী খাসির কাচ্চি ও স্পেশাল চাটনি",
        votes: 0,
        badge: "🔥 হট ফেভারিট",
        address: "Banani, Dhanmondi, Uttara, Mirpur",
      },
      {
        id: "item-grand-nawab",
        name: "Grand Nawab",
        banglaName: "গ্র্যান্ড নবাব (Grand Nawab)",
        categorySlug: "restaurant",
        description: "Authentic Old Dhaka royal taste, zafrani kacchi, and kababs",
        banglaDescription: "পুরান ঢাকার খাঁটি রাজকীয় জাফরানি কাচ্চি ও সুস্বাদু কাবাব",
        votes: 0,
        badge: "🏛️ খাঁটি ঢাকাইয়া স্বাদ",
        address: "Purana Paltan / Lalbagh, Dhaka",
      },
      {
        id: "item-nanna-biryani",
        name: "Nanna Biryani",
        banglaName: "হাজী নান্না বিরিয়ানি",
        categorySlug: "restaurant",
        description: "Century-old legendary morog polao and mutton kacchi heritage",
        banglaDescription: "শতবর্ষী ঐতিহ্যবাহী মোরগ পোলাও ও খাঁটি খাসির কাচ্চি",
        votes: 0,
        badge: "⭐ শতবর্ষের ঐতিহ্য",
        address: "Becharam Deuri, Old Dhaka",
      },
      {
        id: "item-shad-tehari",
        name: "Shad Tehari Ghar",
        banglaName: "স্বাদ তেহারী ঘর",
        categorySlug: "restaurant",
        description: "Old town mustard oil beef tehari with green chilies",
        banglaDescription: "খাঁটি সরিষার তেলে রান্না ঝাল ঝাল সুস্বাদু গরুর তেহারী",
        votes: 0,
        badge: "🌶️ খাঁটি সরিষার তেহারী",
        address: "Lalmatia / Old Dhaka",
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
    totalVotes: 0,
    items: [
      {
        id: "item-bashundhara-city",
        name: "Bashundhara City Shopping Mall",
        banglaName: "বসুন্ধরা সিটি শপিং মল",
        categorySlug: "mall",
        description: "Premier 8-storey mega complex with 2,500+ retail outlets and Cineplex",
        banglaDescription: "২৫০০+ ব্র্যান্ড আউটলেট, সিনেপ্লেক্স ও বিশাল বিনোদন কেন্দ্র",
        votes: 0,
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
        votes: 0,
        badge: "🏰 দক্ষিণ এশিয়ার বৃহত্তম",
        businessSlug: "jamuna-future-park",
        address: "Kuril, Pragati Sarani, Dhaka",
      },
      {
        id: "item-shimanto-square",
        name: "Shimanto Square",
        banglaName: "সীমান্ত স্কয়ার (ধানমন্ডি)",
        categorySlug: "mall",
        description: "Bustling retail center and fashion outlet hub beside Dhanmondi Lake",
        banglaDescription: "ধানমন্ডি লেকের পাশে জনপ্রিয় লাইফস্টাইল ও ফ্যাশন মল",
        votes: 0,
        badge: "✨ ফ্যাশন ও ফুডকোর্ট",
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
        votes: 0,
        badge: "🌊 বন্দর নগরীর সেরা",
        address: "GEC Circle, Chattogram",
      },
    ],
  },
  {
    id: "poll-place",
    title: "Best Hangout & Visiting Spot in Dhaka",
    banglaTitle: "আড্ডা ও ছুটির দিনে ঘোরার সেরা স্থান",
    subtitle: "Where do you love to spend an afternoon or weekend evening?",
    banglaSubtitle: "বিকেল বা ছুটির দিনে আড্ডা ও ঘোরার সবচেয়ে প্রিয় স্থান কোনটি?",
    icon: "Compass",
    slug: "best-place",
    totalVotes: 0,
    items: [
      {
        id: "item-hatirjheel",
        name: "Hatirjheel Promenade & Lake",
        banglaName: "হাতিরঝিল লেক ও ওয়াকওয়ে",
        categorySlug: "place",
        description: "Scenic waterfront walkway, evening breeze, and water taxi ride",
        banglaDescription: "মনোরম লেক, মুক্ত হাওয়া ও ওয়াটার ট্যাক্সি ভ্রমণ",
        votes: 0,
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
        votes: 0,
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
        votes: 0,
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
        votes: 0,
        badge: "🌳 প্রকৃতির নির্মল বাতাস",
        address: "Shahbagh, Dhaka",
      },
    ],
  },
  {
    id: "poll-university",
    title: "Top Higher Education Institution & Campus",
    banglaTitle: "সেরা বিশ্ববিদ্যালয় ও উচ্চশিক্ষা প্রতিষ্ঠান",
    subtitle: "Vote for the benchmark institution of excellence, research, and campus life",
    banglaSubtitle: "মেধা, গবেষণা ও ক্যারিয়ারে দেশের শীর্ষ প্রতিষ্ঠান কোনটি?",
    icon: "GraduationCap",
    slug: "best-university",
    totalVotes: 0,
    items: [
      {
        id: "item-du",
        name: "University of Dhaka (DU)",
        banglaName: "ঢাকা বিশ্ববিদ্যালয় (DU)",
        categorySlug: "education",
        description: "The Oxford of the East, historic center of national identity and learning",
        banglaDescription: "প্রাচ্যের অক্সফোর্ড, মুক্তবুদ্ধি ও জাতীয় ইতিহাসের বাতিঘর",
        votes: 0,
        badge: "🏛️ প্রাচ্যের অক্সফোর্ড",
        address: "Shahbagh / Nilkhet, Dhaka",
      },
      {
        id: "item-buet",
        name: "Bangladesh University of Engineering and Technology (BUET)",
        banglaName: "বুয়েট (BUET)",
        categorySlug: "education",
        description: "Premier apex institution for engineering, technology, and architecture",
        banglaDescription: "প্রকৌশল ও প্রযুক্তি বিদ্যার শীর্ষ জাতীয় প্রতিষ্ঠান",
        votes: 0,
        badge: "⚡ শীর্ষ প্রকৌশল বিদ্যাপীঠ",
        address: "Palashi, Dhaka",
      },
      {
        id: "item-brac-u",
        name: "BRAC University",
        banglaName: "ব্র্যাক বিশ্ববিদ্যালয় (BRACU)",
        categorySlug: "education",
        description: "Leading green eco-friendly mega campus and global research collaboration",
        banglaDescription: "আন্তর্জাতিক মানের আধুনিক গ্রিন ক্যাম্পাস ও গবেষণা কেন্দ্র",
        votes: 0,
        badge: "🌿 সেরা আধুনিক ক্যাম্পাস",
        address: "Kha-224, Bir Uttam Rafiqul Islam Ave, Dhaka",
      },
      {
        id: "item-nsu",
        name: "North South University (NSU)",
        banglaName: "নর্থ সাউথ বিশ্ববিদ্যালয় (NSU)",
        categorySlug: "education",
        description: "First private university in Bangladesh, accredited business school",
        banglaDescription: "দেশের প্রথম বেসরকারি বিশ্ববিদ্যালয় ও আন্তর্জাতিক বিজনেস স্কুল",
        votes: 0,
        badge: "💼 শীর্ষ বিজনেস স্কুল",
        address: "Bashundhara R/A, Dhaka",
      },
    ],
  },
  {
    id: "poll-cafe",
    title: "Best Coffee Shop & Hangout Cafe",
    banglaTitle: "সেরা কফি শপ ও ক্যাফে হ্যাংআউট",
    subtitle: "Where do you get the finest brew, cozy ambience, and work-friendly environment?",
    banglaSubtitle: "পারফেক্ট কফির স্বাদ, চমৎকার পরিবেশ ও ফ্রেন্ডলি আড্ডার সেরা স্পট কোনটি?",
    icon: "Coffee",
    slug: "best-cafe",
    totalVotes: 0,
    items: [
      {
        id: "item-north-end",
        name: "North End Coffee Roasters",
        banglaName: "নর্থ এন্ড কফি রোস্টার্স (North End)",
        categorySlug: "cafe",
        description: "Pioneers of artisanal coffee, freshly roasted beans, and cinnamon rolls",
        banglaDescription: "ফ্রেশ রোস্টেড স্পেশালিটি কফি, দারুচিনি রোল ও শান্ত পরিবেশ",
        votes: 0,
        badge: "☕ পাইওনিয়ার কফি রোস্টার",
        address: "Gulshan, Dhanmondi, Banani, Uttara",
      },
      {
        id: "item-crimson-cup",
        name: "Crimson Cup Bangladesh",
        banglaName: "ক্রিমসন কাপ (Crimson Cup)",
        categorySlug: "cafe",
        description: "American handcrafted specialty coffee, mochas, and cozy booths",
        banglaDescription: "হ্যান্ডক্রাফটেড স্পেশালিটি আমেরিকান কফি ও আরামদায়ক লাউঞ্জ",
        votes: 0,
        badge: "✨ আমেরিকান স্পেশালিটি",
        address: "Banani 11, Dhanmondi 27",
      },
      {
        id: "item-gloria-jeans",
        name: "Gloria Jean's Coffees",
        banglaName: "গ্লোরিয়া জিন'স কফিজ",
        categorySlug: "cafe",
        description: "Australian global coffeehouse chain with premium espresso blends",
        banglaDescription: "অস্ট্রেলিয়ান আন্তর্জাতিক কফি চেইন ও প্রিমিয়াম ব্লেন্ড",
        votes: 0,
        badge: "🇦🇺 আন্তর্জাতিক ফ্লেভার",
        address: "Gulshan-1, Dhanmondi",
      },
      {
        id: "item-tabaq",
        name: "Tabaq Coffee",
        banglaName: "তবাক কফি (Tabaq)",
        categorySlug: "cafe",
        description: "Rich espresso drinks, peaceful work environment, and desserts",
        banglaDescription: "শান্ত ও রুচিশীল পরিবেশে কাজ ও গভীর আড্ডার দারুণ ঠিকানা",
        votes: 0,
        badge: "📚 শান্ত ওয়ার্ক ক্যাফে",
        address: "Gulshan-2, Jamuna Future Park",
      },
    ],
  },
  {
    id: "poll-sweets",
    title: "Heritage Sweets & Legendary Confectionery",
    banglaTitle: "ঐতিহ্যবাহী মিষ্টি ও মিষ্টিমুখ প্রতিষ্ঠান",
    subtitle: "Vote for the most delicious roshogolla, chomchom, and pure ghee sweets",
    banglaSubtitle: "রসগোল্লা, চমচম ও খাঁটি গাওয়া ঘিয়ে ভাজা মিষ্টির সেরা কারিগর কে?",
    icon: "Store",
    slug: "best-sweets",
    totalVotes: 0,
    items: [
      {
        id: "item-maran-chand",
        name: "Maran Chand Grand Sons",
        banglaName: "মরণ চাঁদ গ্র্যান্ড সন্স (পুরান ঢাকা)",
        categorySlug: "sweets",
        description: "Century-old legendary sweetmakers of Nawabpur, iconic sponge and gulab jamun",
        banglaDescription: "নবাবপুরের শতবর্ষী আদি ঐতিহ্যবাহী মিষ্টি ও খাঁটি ছানার রসগোল্লা",
        votes: 0,
        badge: "⭐ শতবর্ষের খাঁটি স্বাদ",
        address: "Nawabpur Road, Old Dhaka",
      },
      {
        id: "item-premium-sweets",
        name: "Premium Sweets",
        banglaName: "প্রিমিয়াম সুইটস (Premium Sweets)",
        categorySlug: "sweets",
        description: "Luxury dessert boutiques, royal motichoor, and signature misti doi",
        banglaDescription: "রাজকীয় পরিবেশনা, মতিচুর লাড্ডু ও প্রিমিয়াম মিষ্টি দই",
        votes: 0,
        badge: "👑 লাক্সারি ডেজার্ট",
        address: "Gulshan, Dhanmondi, Uttara",
      },
      {
        id: "item-muslim-sweets",
        name: "Muslim Sweetmeat",
        banglaName: "মুসলিম সুইটমিট",
        categorySlug: "sweets",
        description: "Classic puran dhaka habshi halwa, roshomalai, and balushahi",
        banglaDescription: "পুরান ঢাকার বিখ্যাত হাবশী হালুয়া, রসমালাই ও খাঁটি ঘিয়ের বালুশাহী",
        votes: 0,
        badge: "🥛 রসালো রসমালাই",
        address: "Bangshal / Nazimuddin Road, Dhaka",
      },
      {
        id: "item-bhagyakul",
        name: "Bhagyakul Mistanna Bhandar",
        banglaName: "ভাগ্যকুল মিষ্টান্ন ভাণ্ডার",
        categorySlug: "sweets",
        description: "Bikrampur heritage kacha golla, sandesh, and pure chena sweets",
        banglaDescription: "বিক্রমপুরের ঐতিহ্যবাহী কাঁচাগোল্লা ও খাঁটি ছানার সন্দেশ",
        votes: 0,
        badge: "🌾 খাঁটি ছানার কারিগর",
        address: "Elephant Road / Wari, Dhaka",
      },
    ],
  },
  {
    id: "poll-courier",
    title: "Fastest & Most Reliable Courier & Parcel Service",
    banglaTitle: "দ্রুততম ও নির্ভরযোগ্য কুরিয়ার ও পার্সেল",
    subtitle: "Vote for the most dependable delivery partner across Bangladesh",
    banglaSubtitle: "সারাদেশে সবচেয়ে দ্রুত ও বিশ্বস্ত পার্সেল ও জরুরি ডকুমেন্ট ডেলিভারি কার?",
    icon: "Truck",
    slug: "best-courier",
    totalVotes: 0,
    items: [
      {
        id: "item-pathao-courier",
        name: "Pathao Courier",
        banglaName: "পাঠাও কুরিয়ার (Pathao Courier)",
        categorySlug: "courier",
        description: "Fastest tech-driven parcel logistics, nationwide reach, and doorstep pickup",
        banglaDescription: "প্রযুক্তিভিত্তিক দ্রুততম পার্সেল ডেলিভারি ও রিয়েল-টাইম ট্র্যাকিং",
        votes: 0,
        badge: "⚡ দ্রুততম টেক ডেলিভারি",
        address: "Nationwide Coverage (64 Districts)",
      },
      {
        id: "item-sundarban",
        name: "Sundarban Courier Service",
        banglaName: "সুন্দরবন কুরিয়ার সার্ভিস",
        categorySlug: "courier",
        description: "Pioneer largest brick-and-mortar courier network across every upazila",
        banglaDescription: "দেশের বৃহত্তম ও তৃণমূল পর্যন্ত বিস্তৃত প্রাচীনতম কুরিয়ার নেটওয়ার্ক",
        votes: 0,
        badge: "📦 তৃণমূলের নেটওয়ার্ক",
        address: "Every Upazila / 64 Districts",
      },
      {
        id: "item-redx",
        name: "REDX Logistics",
        banglaName: "রেডএক্স (REDX Logistics)",
        categorySlug: "courier",
        description: "Modern e-commerce delivery partner with fast cash-on-delivery cycle",
        banglaDescription: "ই-কমার্স ফ্রেন্ডলি দ্রুত হোম ডেলিভারি ও ক্যাশ-অন-ডেলিভারি",
        votes: 0,
        badge: "🛍️ ই-কমার্স ডেলিভারি",
        address: "Dhaka & All Divisions",
      },
      {
        id: "item-sa-paribahan",
        name: "SA Paribahan Parcel",
        banglaName: "এস এ পরিবহন পার্সেল",
        categorySlug: "courier",
        description: "Same-day intercity cargo, heavy parcel transit, and valuated delivery",
        banglaDescription: "আন্তঃজেলা জরুরি কার্গো ও ভারী পার্সেল দ্রুত পৌঁছানোর বিশ্বস্ত সেবা",
        votes: 0,
        badge: "🚚 ইন্টারসিটি কার্গো",
        address: "Kakrail / All Divisional Hubs",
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
let lastAnalyticsSaveAt = Date.now();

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

      let changed = false;

      // Purge excluded categories and businesses from cached file
      const categoryCount = (loaded.categories || []).length;
      const businessCount = (loaded.businesses || []).length;
      loaded.categories = (loaded.categories || []).filter((c) => !excludedCategoryIds.has(c.id));
      loaded.businesses = (loaded.businesses || []).filter((b) => !excludedCategoryIds.has(b.categoryId));
      changed ||= loaded.categories.length !== categoryCount || loaded.businesses.length !== businessCount;

      // Ensure latest divisions and districts are always synced in memory.
      // These are code-owned reference lists, so refreshing them does not
      // require rewriting the whole JSON store on every cold start.
      loaded.divisions = initialDivisions;
      loaded.districts = initialDistricts;

      // Index-based merges: the previous .some()/.find() scans made cold
      // starts quadratic over thousands of businesses/opening-hour rows.
      const categoryIds = new Set(loaded.categories.map((c) => c.id));
      for (const cat of initialCategories) {
        if (!categoryIds.has(cat.id)) {
          loaded.categories.push(cat);
          categoryIds.add(cat.id);
          changed = true;
        }
      }
      loaded.areas = loaded.areas || [];
      const areaIds = new Set(loaded.areas.map((a) => a.id));
      for (const area of initialAreas) {
        if (!areaIds.has(area.id)) {
          loaded.areas.push(area);
          areaIds.add(area.id);
          changed = true;
        }
      }
      const businessesById = new Map(loaded.businesses.map((b) => [b.id, b]));
      for (const b of seed.businesses) {
        const existing = businessesById.get(b.id);
        if (!existing) {
          loaded.businesses.push(b);
          businessesById.set(b.id, b);
          changed = true;
        } else if (b.transit) {
          existing.transit = b.transit;
        }
      }
      loaded.openingHours = loaded.openingHours || [];
      const openingHourIds = new Set(loaded.openingHours.map((oh) => oh.id));
      for (const oh of seed.openingHours) {
        if (!openingHourIds.has(oh.id)) {
          loaded.openingHours.push(oh);
          openingHourIds.add(oh.id);
          changed = true;
        }
      }
      // Retain only valid non-excluded polls
      const validPollIds = new Set(initialPollCategories.map((p) => p.id));
      if (!loaded.pollCategories || loaded.pollCategories.length !== initialPollCategories.length || loaded.pollCategories.some((p) => !validPollIds.has(p.id))) {
        loaded.pollCategories = initialPollCategories;
        changed = true;
      }
      if (!loaded.guestVotes) {
        loaded.guestVotes = [];
        changed = true;
      }
      memoryStore = loaded;
      rebuildIndices(memoryStore);
      // Avoid stringifying/writing the multi-MB store on every cold start
      // when the seed merge changed nothing.
      if (changed) saveStore();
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
    fs.writeFileSync(DB_FILE, JSON.stringify(memoryStore), "utf-8");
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
    // View analytics are approximate and already instance-local on Vercel.
    // Persist at most once a minute instead of stringifying the whole
    // multi-MB store for every business-detail view.
    const nowMs = Date.now();
    if (nowMs - lastAnalyticsSaveAt >= 60_000) {
      lastAnalyticsSaveAt = nowMs;
      saveStore();
    }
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
      { views: 0, searchImpressions: 0, directionClicks: 0, phoneClicks: 0 } // start from zero — only real recorded activity counts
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
  ): { success: boolean; category: any; votedItemId: string; isChanged: boolean; alreadyVoted?: boolean } => {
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
      // Strictly 1 vote per phone/device per poll section: no changing or multiple voting
      return {
        success: false,
        alreadyVoted: true,
        category: { ...cat, hasVoted: true, votedItemId: existingVote.itemId },
        votedItemId: existingVote.itemId,
        isChanged: false,
      };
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
