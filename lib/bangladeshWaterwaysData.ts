// lib/bangladeshWaterwaysData.ts - Sadarghat Launch Terminal & Riverine Transit Guide for Bangladesh
export interface LaunchService {
  id: string;
  name: string;
  nameBn: string;
  route: string;
  routeBn: string;
  departurePoint: string;
  departurePointBn: string;
  destination: string;
  destinationBn: string;
  departureTime: string;
  arrivalTime: string;
  estimatedHours: string;
  frequency: string;
  frequencyBn: string;
  vessels: string[];
  cabinFares: {
    deck: number;
    singleAc: number;
    doubleAc: number;
    familyAc?: number;
    vipAc: number;
  };
  contactNumbers: string[];
  operator: string;
  facilities: string[];
  facilitiesBn: string[];
  notice?: string;
}

export const launchRoutesData: LaunchService[] = [
  {
    id: "dhaka-barishal",
    name: "Dhaka to Barishal River Cruise",
    nameBn: "ঢাকা ⇋ বরিশাল নৌপথ এক্সপ্রেস",
    route: "Dhaka - Barishal",
    routeBn: "ঢাকা ⇋ বরিশাল",
    departurePoint: "Sadarghat Launch Terminal, Dhaka (Pontoon 1-4)",
    departurePointBn: "সদরঘাট লঞ্চ টার্মিনাল, ঢাকা (পন্টুন ১-৪)",
    destination: "Barishal Launch Ghat (BIDC Road)",
    destinationBn: "বরিশাল নদীবন্দর ঘাট",
    departureTime: "রাত ৮:০০ - ৯:০০ PM (প্রতিদিন)",
    arrivalTime: "সকাল ৪:৩০ - ৫:৩০ AM",
    estimatedHours: "৮ - ৯ ঘণ্টা",
    frequency: "Daily 8-10 Luxury Launches",
    frequencyBn: "প্রতিদিন ৮-১০টি বিলাসবহুল লঞ্চ",
    vessels: [
      "এমভি মানামী (MV Manami)",
      "এমভি পারাবত-১২ (MV Parabat 12)",
      "এমভি সুন্দরবন-১৬ (MV Sundarban 16)",
      "এমভি সুরভী-৯ (MV Surabhi 9)",
      "এমভি প্রিন্স আওলাদ-১০ (MV Prince Awlad 10)",
      "এমভি কুয়াকাটা-২ (MV Kuakata 2)"
    ],
    cabinFares: {
      deck: 350,
      singleAc: 1400,
      doubleAc: 2600,
      familyAc: 3800,
      vipAc: 6500,
    },
    contactNumbers: ["01711-288288", "01712-445566", "01911-332211"],
    operator: "বিআইডব্লিউটিএ ও লঞ্চ মালিক সমিতি অনুমোদিত",
    facilities: [
      "Central Air Conditioned VIP Cabins",
      "Attached Bath & Hot Water",
      "Food Court & Halal Restaurant",
      "LED TV, Wi-Fi & Mobile Charging",
      "24/7 Security & CCTV Surveillance",
      "Emergency Medical Box & Life Jackets"
    ],
    facilitiesBn: [
      "সেন্ট্রাল এসি ভিআইপি কেবিন",
      "সংযুক্ত বাথরুম ও গরম পানি",
      "ফুড কোর্ট ও ক্যাফেটেরিয়া",
      "এলইডি টিভি ও ফ্রি ওয়াই-ফাই",
      "২৪ ঘণ্টা সিসিটিভি ও আনসার নিরাপত্তা",
      "লাইফ জ্যাকেট ও লাইফ বয়া পর্যাপ্ত মজুদ"
    ],
    notice: "ঈদের সময় ও সরকারি ছুটির আগে কেবিন বুকিং কমপক্ষে ৩-৫ দিন পূর্বে নিশ্চিত করতে হয়।"
  },
  {
    id: "dhaka-chandpur",
    name: "Dhaka to Chandpur Fast Waterway",
    nameBn: "ঢাকা ⇋ চাঁদপুর দ্রুতগামী নৌপথ",
    route: "Dhaka - Chandpur",
    routeBn: "ঢাকা ⇋ চাঁদপুর",
    departurePoint: "Sadarghat Launch Terminal (Pontoon 6-8)",
    departurePointBn: "সদরঘাট লঞ্চ টার্মিনাল (পন্টুন ৬-৮)",
    destination: "Chandpur Madrasa Ghat / Launch Terminal",
    destinationBn: "চাঁদপুর মাদ্রাসা ঘাট / লঞ্চ টার্মিনাল",
    departureTime: "সকাল ৬:৩০ AM থেকে রাত ১২:০০ AM (প্রতি ৩০ মিনিট পরপর)",
    arrivalTime: "যাত্রা শুরুর ৩ - ৩.৫ ঘণ্টা পর",
    estimatedHours: "৩ - ৩.৫ ঘণ্টা",
    frequency: "Every 30-45 minutes",
    frequencyBn: "প্রতি ৩০-৪৫ মিনিট অন্তর নিয়মিত সার্ভিস",
    vessels: [
      "এমভি রফরফ-৭ (MV Rafraf 7)",
      "এমভি সোনার তরী-১ (MV Sonar Tori 1)",
      "এমভি তাকওয়া (MV Taqwa)",
      "এমভি ঈগল-৩ (MV Eagle 3)",
      "এমভি ইমাম হাসান (MV Imam Hassan)"
    ],
    cabinFares: {
      deck: 150,
      singleAc: 500,
      doubleAc: 900,
      familyAc: 1500,
      vipAc: 2500,
    },
    contactNumbers: ["01715-112233", "01819-445522"],
    operator: "ঢাকা-চাঁদপুর লঞ্চ অপারেটর্স",
    facilities: [
      "Rapid Commute to Hilsa Capital Chandpur",
      "AC Chair Coach & Deluxe Cabins",
      "Snack Bar & Fresh Tea",
      "Roof Deck View of Meghna River"
    ],
    facilitiesBn: [
      "ইলিশের বাড়ি চাঁদপুরে দ্রুততম ও আরামদায়ক পৌঁছানোর উপায়",
      "এসি চেয়ার কোচ ও ডিলাক্স কেবিন",
      "স্ন্যাক্স বার ও চা-কফি কর্নার",
      "মেঘনার মনরোম মোহনা দেখার ওপেন ডেক"
    ]
  },
  {
    id: "dhaka-bhola",
    name: "Dhaka to Bhola (Ilisha & Ghoshpur)",
    nameBn: "ঢাকা ⇋ ভোলা (ইলিশা ঘাট ও খেয়াঘাট)",
    route: "Dhaka - Bhola",
    routeBn: "ঢাকা ⇋ ভোলা",
    departurePoint: "Sadarghat Launch Terminal (Pontoon 9-11)",
    departurePointBn: "সদরঘাট টার্মিনাল (পন্টুন ৯-১১)",
    destination: "Ilisha Launch Ghat / Bhola Kheya Ghat",
    destinationBn: "ইলিশা লঞ্চ ঘাট / ভোলা খেয়াঘাট",
    departureTime: "সকাল ৮:৩০ AM, দুপুর ২:০০ PM এবং রাত ৮:৩০ PM",
    arrivalTime: "যাত্রার ৫ - ৭ ঘণ্টা পর",
    estimatedHours: "৫ - ৭ ঘণ্টা",
    frequency: "Daily 6-8 trips",
    frequencyBn: "প্রতিদিন ৬-৮টি শিডিউলড ট্রিপ",
    vessels: [
      "এমভি কর্ণফুলী-১২ (MV Karnafuli 12)",
      "এমভি দোয়েল পাখি-১ (MV Doyel Pakhi 1)",
      "এমভি তাসরিফ-৪ (MV Tasrif 4)",
      "এমভি ভোলা এক্সপ্রেস (MV Bhola Express)"
    ],
    cabinFares: {
      deck: 300,
      singleAc: 1200,
      doubleAc: 2200,
      familyAc: 3200,
      vipAc: 5500,
    },
    contactNumbers: ["01718-998877", "01922-334455"],
    operator: "ভোলা রিভার ট্রান্সপোর্ট অ্যাসোসিয়েশন",
    facilities: [
      "Modern Passenger Lounges",
      "AC Cabins with Attached Restrooms",
      "Fresh Fish Kitchen / Meal on Board",
      "Generators with 100% Back-up"
    ],
    facilitiesBn: [
      "আধুনিক প্যাসেঞ্জার লাউঞ্জ",
      "সংযুক্ত বাথরুমসহ এসি কেবিন",
      "তাজা ইলিশ ও ঘরোয়া খাবারের সুবিধা",
      "২৪ ঘণ্টা নিরবচ্ছিন্ন জেনারেটর ব্যাকআপ"
    ]
  },
  {
    id: "dhaka-patuakhali",
    name: "Dhaka to Patuakhali & Kuakata Link",
    nameBn: "ঢাকা ⇋ পটুয়াখালী (কুয়াকাটা সংযোগ)",
    route: "Dhaka - Patuakhali",
    routeBn: "ঢাকা ⇋ পটুয়াখালী",
    departurePoint: "Sadarghat Terminal (Pontoon 3-5)",
    departurePointBn: "সদরঘাট টার্মিনাল (পন্টুন ৩-৫)",
    destination: "Patuakhali Launch Ghat",
    destinationBn: "পটুয়াখালী নদীবন্দর ঘাট",
    departureTime: "সন্ধ্যা ৬:০০ PM - ৭:০০ PM",
    arrivalTime: "সকাল ৫:০০ AM - ৬:০০ AM",
    estimatedHours: "১০ - ১১ ঘণ্টা",
    frequency: "Daily Evening Trips",
    frequencyBn: "প্রতিদিন সন্ধ্যায় নিয়মিত ট্রিপ",
    vessels: [
      "এমভি সুন্দরবন-১৪ (MV Sundarban 14)",
      "এমভি এম খান-৭ (MV M Khan 7)",
      "এমভি এ আর খান-১ (MV AR Khan 1)",
      "এমভি সততা (MV Satata)"
    ],
    cabinFares: {
      deck: 400,
      singleAc: 1500,
      doubleAc: 2800,
      familyAc: 4000,
      vipAc: 7000,
    },
    contactNumbers: ["01713-556677", "01817-667788"],
    operator: "পটুয়াখালী নৌযান অ্যাসোসিয়েশন",
    facilities: [
      "Direct link for travelers going to Kuakata Sea Beach",
      "Spacious VIP Cabins with Sofa Bed",
      "Rooftop River Breeze Deck"
    ],
    facilitiesBn: [
      "কুয়াকাটা সমুদ্র সৈকত ভ্রমণকারীদের জন্য জনপ্রিয় রুট",
      "সোফাবেডসহ প্রশস্ত ভিআইপি কেবিন",
      "রাতের নদীর ঠান্ডা বাতাস উপভোগের রুফটপ ডেক"
    ]
  },
  {
    id: "dhaka-hatia",
    name: "Dhaka to Hatia / Tamizuddin Island",
    nameBn: "ঢাকা ⇋ হাতিয়া ও তজুমদ্দিন দ্বীপ",
    route: "Dhaka - Hatia",
    routeBn: "ঢাকা ⇋ হাতিয়া",
    departurePoint: "Sadarghat Terminal (Pontoon 12)",
    departurePointBn: "সদরঘাট টার্মিনাল (পন্টুন ১২)",
    destination: "Nalchira Ghat, Hatia Island",
    destinationBn: "নলচিরা ঘাট, হাতিয়া",
    departureTime: "বিকাল ৫:৩০ PM - ৬:৩০ PM",
    arrivalTime: "সকাল ৭:০০ AM - ৮:০০ AM",
    estimatedHours: "১৩ - ১৪ ঘণ্টা",
    frequency: "Daily Sea-truck & Coastal Launch",
    frequencyBn: "প্রতিদিন উপকূলীয় বড় লঞ্চ সার্ভিস",
    vessels: [
      "এমভি ফারহান-৩ ও ৫ (MV Farhan 3/5)",
      "এমভি তাসরিফ-১ ও ২ (MV Tasrif 1/2)",
      "এমভি টিপু-৫ (MV Tipu 5)"
    ],
    cabinFares: {
      deck: 450,
      singleAc: 1600,
      doubleAc: 3000,
      familyAc: 4500,
      vipAc: 7500,
    },
    contactNumbers: ["01720-334488", "01815-998822"],
    operator: "হাতিয়া-উপকূলীয় নৌযান সমিতি",
    facilities: [
      "Heavy Coastal Certified River Vessels",
      "Deep Water Stable Hull Design",
      "Full Dining Hall & Emergency Liferafts"
    ],
    facilitiesBn: [
      "উপকূলীয় গভীর জলের জন্য বিশেষ সার্টিফিকেশন প্রাপ্ত বড় লঞ্চ",
      "উত্তাল মেঘনা মোহনায় ঢেউ প্রতিরোধী স্থিতিশীল ডিজাইন",
      "ডাইনিং হল ও ইমার্জেন্সি লাইফ র্যাফটস"
    ]
  }
];

export const sadarghatTerminalTips = [
  {
    titleBn: "কীভাবে সদরঘাট টার্মিনালে সহজে পৌঁছাবেন?",
    descriptionBn: "গুলিস্তান ফুলবাড়িয়া বা তাঁতীবাজার মোড় থেকে রিকশা অথবা ভিক্টোরিয়া পার্কগামী বাসে সদরঘাট নামুন। বাহাদুর শাহ পার্ক পার হয়ে টার্মিনাল গেট। যানজট এড়াতে লঞ্চ ছাড়ার অন্তত ১ ঘণ্টা পূর্বে পৌঁছান।"
  },
  {
    titleBn: "কেবিন টিকিট কাটার সঠিক নিয়ম",
    descriptionBn: "লঞ্চের নিজস্ব বুকিং কাউন্টার সরাসরি সদরঘাট টার্মিনালে অবস্থিত। এছাড়া লঞ্চের সুপারভাইজারদের অফিসিয়াল মোবাইল নম্বরে ফোন করে ১-২ দিন আগে নাম ও ফোন নম্বর দিয়ে কেবিন বুক করা যায়।"
  },
  {
    titleBn: "নিরাপত্তা ও জরুরি হেল্পলাইন",
    descriptionBn: "নৌ পুলিশ নিয়ন্ত্রণ কক্ষ: ৯৯৯ অথবা ০১৩২০-১৬৯৫৯৯। বিআইডব্লিউটিএ সদরঘাট নিয়ন্ত্রণ কক্ষ: ০২-৫৭৩৯২১৬৩।"
  }
];
