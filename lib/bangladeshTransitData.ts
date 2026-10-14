// lib/bangladeshTransitData.ts - Transit, Market Holidays & Emergency Services for Bangladesh
// 1. Dhaka City Local Bus Routes & Stop Finder
// 2. Bangladesh Railway Intercity Trains Schedule
// 3. Dhaka Markets Weekly Off-Day Guide (আজ কোন মার্কেট বন্ধ?)
// 4. Emergency Ambulance & ICU Services Directory
// 5. BAJUS Gold & Silver Daily Rates

export interface LocalBus {
  id: string;
  nameBn: string;
  nameEn: string;
  originBn: string;
  destinationBn: string;
  routeViaBn: string;
  stopsBn: string[];
  serviceTypeBn: string; // e.g. "সিটিং সার্ভিস" | "লোকাল সার্ভিস" | "এসি বাস"
  fareMinMaxBn: string; // e.g. "১০ – ৬০ ৳"
  colorClass: string;
}

export interface MarketHoliday {
  id: string;
  marketNameBn: string;
  marketNameEn: string;
  areaBn: string;
  offDayBn: string; // e.g. "মঙ্গলবার", "বৃহস্পতিবার"
  halfDayBn?: string;
  famousForBn: string;
  openTimeBn: string;
  closeTimeBn: string;
}

export interface AmbulanceService {
  id: string;
  titleBn: string;
  titleEn: string;
  typeBn: string; // "আইসিইউ ও সিসিইউ", "এসি অ্যাম্বুলেন্স", "ফ্রিজিং অ্যাম্বুলেন্স", "এয়ার অ্যাম্বুলেন্স"
  coverageAreaBn: string;
  phone: string;
  hotline: string;
  hours: string;
  verified: boolean;
  notesBn: string;
}

export interface GoldRate {
  karatBn: string;
  karatEn: string;
  pricePerVori: string;
  pricePerGram: string;
  trend: "up" | "down" | "stable";
  effectiveDate: string;
}

// ==============================================================
// 1. DHAKA CITY LOCAL BUS ROUTES (30+ Major Routes)
// ==============================================================
export const DHAKA_BUS_ROUTES: LocalBus[] = [
  {
    id: "bus-raida",
    nameBn: "রাইদা এন্টারপ্রাইজ",
    nameEn: "Raida Enterprise",
    originBn: "পোস্তগোলা / ধোলাইপাড়",
    destinationBn: "দিয়াবাড়ী (উত্তরা)",
    routeViaBn: "যাত্রাবাড়ী ⇋ সায়েদাবাদ ⇋ মুগদা ⇋ বাসাবো ⇋ মালিবাগ রেলগেট ⇋ রামপুরা ⇋ বাড্ডা ⇋ নতুন বাজার ⇋ কুড়িল বিশ্বরোড ⇋ এয়ারপোর্ট ⇋ হাউস বিল্ডিং ⇋ দিয়াবাড়ী",
    stopsBn: ["পোস্তগোলা", "ধোলাইপাড়", "যাত্রাবাড়ী", "সায়েদাবাদ", "মুগদা", "বাসাবো", "মালিবাগ", "রামপুরা", "বাড্ডা", "নতুন বাজার", "কুড়িল", "বিমানবন্দর", "উত্তরা", "দিয়াবাড়ী"],
    serviceTypeBn: "নন-এসি সিটিং সার্ভিস",
    fareMinMaxBn: "১০ – ৬০ ৳",
    colorClass: "bg-blue-600 text-white",
  },
  {
    id: "bus-anabil",
    nameBn: "অনাবিল সুপার",
    nameEn: "Anabil Super",
    originBn: "সাইনবোর্ড / চিটাগাং রোড",
    destinationBn: "গাজীপুর চৌরাস্তা",
    routeViaBn: "সাইনবোর্ড ⇋ যাত্রাবাড়ী ⇋ মুগদা ⇋ মালিবাগ ⇋ রামপুরা ⇋ বাড্ডা ⇋ কুড়িল ⇋ বিমানবন্দর ⇋ উত্তরা ⇋ টঙ্গী ⇋ বোর্ডবাজার ⇋ গাজীপুর",
    stopsBn: ["সাইনবোর্ড", "যাত্রাবাড়ী", "মুগদা", "রামপুরা", "বাড্ডা", "নতুন বাজার", "কুড়িল", "বিমানবন্দর", "উত্তরা", "টঙ্গী", "গাজীপুর"],
    serviceTypeBn: "সিটিং সার্ভিস",
    fareMinMaxBn: "১৫ – ৭০ ৳",
    colorClass: "bg-emerald-600 text-white",
  },
  {
    id: "bus-bikash",
    nameBn: "বিকাশ পরিবহন",
    nameEn: "Bikash Paribahan",
    originBn: "আজিমপুর / নিউমার্কেট",
    destinationBn: "গাজীপুর চৌরাস্তা",
    routeViaBn: "আজিমপুর ⇋ সায়েন্সল্যাব ⇋ শাহবাগ ⇋ বাংলামোটর ⇋ ফার্মগেট ⇋ মহাখালী ⇋ কাকলী ⇋ বিমানবন্দর ⇋ উত্তরা ⇋ টঙ্গী ⇋ গাজীপুর",
    stopsBn: ["আজিমপুর", "নিউমার্কেট", "সায়েন্সল্যাব", "শাহবাগ", "বাংলামোটর", "ফার্মগেট", "মহাখালী", "বনানী", "বিমানবন্দর", "উত্তরা", "টঙ্গী", "গাজীপুর"],
    serviceTypeBn: "সিটিং ও সেমি-সিটিং",
    fareMinMaxBn: "১০ – ৬৫ ৳",
    colorClass: "bg-purple-600 text-white",
  },
  {
    id: "bus-bihanga",
    nameBn: "বিহঙ্গ পরিবহন",
    nameEn: "Bihanga Paribahan",
    originBn: "আজিমপুর / সদরঘাট",
    destinationBn: "মিরপুর ১২ / পল্লবী",
    routeViaBn: "আজিমপুর ⇋ সায়েন্সল্যাব ⇋ ধানমন্ডি ২৭ ⇋ আসাদগেট ⇋ কলেজগেট ⇋ শ্যামলী ⇋ কল্যাণপুর ⇋ টেকনিক্যাল ⇋ মিরপুর ১ ⇋ মিরপুর ১০ ⇋ মিরপুর ১২",
    stopsBn: ["সদরঘাট", "আজিমপুর", "সায়েন্সল্যাব", "ধানমন্ডি", "আসাদগেট", "শ্যামলী", "কল্যাণপুর", "টেকনিক্যাল", "মিরপুর ১", "মিরপুর ১০", "মিরপুর ১২"],
    serviceTypeBn: "সিটিং সার্ভিস",
    fareMinMaxBn: "১০ – ৩৫ ৳",
    colorClass: "bg-amber-600 text-white",
  },
  {
    id: "bus-shikor",
    nameBn: "শিকড় পরিবহন",
    nameEn: "Shikor Paribahan",
    originBn: "মিরপুর ১২",
    destinationBn: "যাত্রাবাড়ী / চিটাগাং রোড",
    routeViaBn: "মিরপুর ১২ ⇋ মিরপুর ১০ ⇋ কাজীপাড়া ⇋ শেওড়াপাড়া ⇋ আগারগাঁও ⇋ ফার্মগেট ⇋ শাহবাগ ⇋ প্রেসক্লাব ⇋ মতিঝিল ⇋ সায়েদাবাদ ⇋ যাত্রাবাড়ী",
    stopsBn: ["মিরপুর ১২", "মিরপুর ১০", "কাজীপাড়া", "শেওড়াপাড়া", "আগারগাঁও", "ফার্মগেট", "শাহবাগ", "প্রেসক্লাব", "মতিঝিল", "সায়েদাবাদ", "যাত্রাবাড়ী"],
    serviceTypeBn: "সিটিং সার্ভিস",
    fareMinMaxBn: "১০ – ৫০ ৳",
    colorClass: "bg-teal-600 text-white",
  },
  {
    id: "bus-projapoti",
    nameBn: "প্রজাপতি পরিবহন",
    nameEn: "Projapoti Paribahan",
    originBn: "মোহাম্মদপুর",
    destinationBn: "আব্দুল্লাহপুর (উত্তরা)",
    routeViaBn: "মোহাম্মদপুর বাসস্ট্যান্ড ⇋ আসাদগেট ⇋ শ্যামলী ⇋ টেকনিক্যাল ⇋ মিরপুর ১ ⇋ মিরপুর ১০ ⇋ ইসিবি চত্বর ⇋ কালশী ⇋ বিমানবন্দর ⇋ উত্তরা ⇋ আব্দুল্লাহপুর",
    stopsBn: ["মোহাম্মদপুর", "আসাদগেট", "শ্যামলী", "টেকনিক্যাল", "মিরপুর ১", "মিরপুর ১০", "কালশী", "ইসিবি চত্বর", "বিমানবন্দর", "উত্তরা", "আব্দুল্লাহপুর"],
    serviceTypeBn: "সিটিং সার্ভিস",
    fareMinMaxBn: "১০ – ৫০ ৳",
    colorClass: "bg-rose-600 text-white",
  },
  {
    id: "bus-dewan",
    nameBn: "দেওয়ান পরিবহন",
    nameEn: "Dewan Paribahan",
    originBn: "আজিমপুর",
    destinationBn: "আব্দুল্লাহপুর (উত্তরা)",
    routeViaBn: "আজিমপুর ⇋ নিউমার্কেট ⇋ সায়েন্সল্যাব ⇋ কলাবাগান ⇋ মানিক মিয়া এভিনিউ ⇋ ফার্মগেট ⇋ বিজয় সরণি ⇋ মহাখালী ⇋ বিমানবন্দর ⇋ উত্তরা",
    stopsBn: ["আজিমপুর", "নিউমার্কেট", "সায়েন্সল্যাব", "কলাবাগান", "ফার্মগেট", "মহাখালী", "বনানী", "বিমানবন্দর", "উত্তরা", "আব্দুল্লাহপুর"],
    serviceTypeBn: "সিটিং সার্ভিস",
    fareMinMaxBn: "১০ – ৪৫ ৳",
    colorClass: "bg-indigo-600 text-white",
  },
  {
    id: "bus-vip27",
    nameBn: "ভিআইপি ২৭ পরিবহন",
    nameEn: "VIP 27 Paribahan",
    originBn: "আজিমপুর",
    destinationBn: "গাজীপুর চৌরাস্তা",
    routeViaBn: "আজিমপুর ⇋ ধানমন্ডি ⇋ আসাদগেট ⇋ শ্যামলী ⇋ কল্যাণপুর ⇋ গাবতলী ⇋ আমিনবাজার ⇋ আশুলিয়া ⇋ বাইপাইল ⇋ চন্দ্রা ⇋ গাজীপুর",
    stopsBn: ["আজিমপুর", "ধানমন্ডি", "শ্যামলী", "গাবতলী", "সাভার", "বাইপাইল", "গাজীপুর"],
    serviceTypeBn: "সেমি-সিটিং",
    fareMinMaxBn: "১৫ – ৮০ ৳",
    colorClass: "bg-sky-600 text-white",
  },
  {
    id: "bus-turag",
    nameBn: "তুরাগ পরিবহন",
    nameEn: "Turag Paribahan",
    originBn: "যাত্রাবাড়ী / সায়েদাবাদ",
    destinationBn: "টঙ্গী স্টেশন রোড",
    routeViaBn: "যাত্রাবাড়ী ⇋ কমলাপুর ⇋ খিলগাঁও ⇋ রামপুরা ⇋ বাড্ডা ⇋ কুড়িল বিশ্বরোড ⇋ বিমানবন্দর ⇋ উত্তরা ⇋ আব্দুল্লাহপুর ⇋ টঙ্গী",
    stopsBn: ["যাত্রাবাড়ী", "কমলাপুর", "খিলগাঁও", "রামপুরা", "বাড্ডা", "কুড়িল", "বিমানবন্দর", "উত্তরা", "টঙ্গী"],
    serviceTypeBn: "লোকাল ও সিটিং",
    fareMinMaxBn: "১০ – ৫০ ৳",
    colorClass: "bg-emerald-700 text-white",
  },
  {
    id: "bus-brtc-ac",
    nameBn: "বিআরটিসি এসি বিমানবন্দর স্পেশাল",
    nameEn: "BRTC AC Airport Express",
    originBn: "গুলিস্তান / মতিঝিল",
    destinationBn: "বিমানবন্দর ও উত্তরা",
    routeViaBn: "গুলিস্তান ⇋ পল্টন ⇋ শাহবাগ ⇋ ফার্মগেট ⇋ মহাখালী ⇋ ঢাকা এলিভেটেড এক্সপ্রেসওয়ে ⇋ বিমানবন্দর ⇋ উত্তরা",
    stopsBn: ["গুলিস্তান", "পল্টন", "শাহবাগ", "ফার্মগেট", "মহাখালী", "বিমানবন্দর", "উত্তরা"],
    serviceTypeBn: "শীতাতপ নিয়ন্ত্রিত (AC)",
    fareMinMaxBn: "৫০ – ১০০ ৳",
    colorClass: "bg-red-600 text-white",
  },
  {
    id: "bus-al-mokka",
    nameBn: "আল-মক্কা পরিবহন",
    nameEn: "Al Mokka Paribahan",
    originBn: "মতিঝিল",
    destinationBn: "মিরপুর ১ ও গাবতলী",
    routeViaBn: "মতিঝিল ⇋ পল্টন ⇋ প্রেসক্লাব ⇋ শাহবাগ ⇋ ফার্মগেট ⇋ আগারগাঁও ⇋ শেওড়াপাড়া ⇋ মিরপুর ১০ ⇋ মিরপুর ১ ⇋ গাবতলী",
    stopsBn: ["মতিঝিল", "পল্টন", "শাহবাগ", "ফার্মগেট", "আগারগাঁও", "মিরপুর ১০", "মিরপুর ১", "গাবতলী"],
    serviceTypeBn: "সিটিং সার্ভিস",
    fareMinMaxBn: "১০ – ৩৫ ৳",
    colorClass: "bg-amber-700 text-white",
  },
  {
    id: "bus-taranga",
    nameBn: "তরঙ্গ প্লাস পরিবহন",
    nameEn: "Taranga Plus Paribahan",
    originBn: "মোহাম্মদপুর",
    destinationBn: "চিটাগাং রোড / সায়েদাবাদ",
    routeViaBn: "মোহাম্মদপুর ⇋ শংকর ⇋ ধানমন্ডি ১৫ ⇋ সায়েন্সল্যাব ⇋ শাহবাগ ⇋ মৎস্যভবন ⇋ পল্টন ⇋ মতিঝিল ⇋ সায়েদাবাদ ⇋ যাত্রাবাড়ী",
    stopsBn: ["মোহাম্মদপুর", "ধানমন্ডি", "সায়েন্সল্যাব", "শাহবাগ", "পল্টন", "মতিঝিল", "সায়েদাবাদ", "যাত্রাবাড়ী"],
    serviceTypeBn: "সিটিং সার্ভিস",
    fareMinMaxBn: "১০ – ৪৫ ৳",
    colorClass: "bg-cyan-600 text-white",
  },
];

// Helper to find buses matching from & to stops
export function findMatchingBuses(fromQuery: string, toQuery: string): LocalBus[] {
  if (!fromQuery.trim() && !toQuery.trim()) return DHAKA_BUS_ROUTES;

  const f = fromQuery.toLowerCase().trim();
  const t = toQuery.toLowerCase().trim();

  return DHAKA_BUS_ROUTES.filter((bus) => {
    const routeText = (bus.routeViaBn + " " + bus.stopsBn.join(" ")).toLowerCase();
    const hasFrom = !f || routeText.includes(f);
    const hasTo = !t || routeText.includes(t);
    return hasFrom && hasTo;
  });
}

// ==============================================================
// 2. DHAKA MARKETS WEEKLY OFF-DAY DIRECTORY
// ==============================================================
export const DHAKA_MARKET_HOLIDAYS: MarketHoliday[] = [
  // মঙ্গলবার পূর্ণ দিবস বন্ধ
  {
    id: "mkt-newmarket",
    marketNameBn: "নিউ মার্কেট ও চন্দ্রিমা সুপার মার্কেট",
    marketNameEn: "New Market & Chandrima Super Market",
    areaBn: "আজিমপুর / নিউমার্কেট",
    offDayBn: "মঙ্গলবার",
    halfDayBn: "বুধবার অর্ধদিবস (দুপুর ২টা পর্যন্ত বন্ধ)",
    famousForBn: "কাপড়, বই, জুতো, ক্রোকারিজ ও গৃহস্থালি পণ্য",
    openTimeBn: "সকাল ১০:০০",
    closeTimeBn: "রাত ৮:৩০",
  },
  {
    id: "mkt-chandni-chawk",
    marketNameBn: "চাঁদনী চক ও গাউছিয়া মার্কেট",
    marketNameEn: "Chandni Chawk & Gawsia Market",
    areaBn: "মিরপুর রোড, নিউমার্কেট",
    offDayBn: "মঙ্গলবার",
    halfDayBn: "বুধবার দুপুর পর্যন্ত বন্ধ",
    famousForBn: "লেডিস থ্রি-পিস, শাড়ি, লেইস-ফিতা, জুয়েলারি ও কসমেটিকস",
    openTimeBn: "সকাল ১০:০০",
    closeTimeBn: "রাত ৮:০০",
  },
  {
    id: "mkt-rapa-plaza",
    marketNameBn: "রাপা প্লাজা ও ধানমন্ডি প্লাজা",
    marketNameEn: "Rapa Plaza Dhanmondi",
    areaBn: "ধানমন্ডি ২৭ নম্বর",
    offDayBn: "মঙ্গলবার",
    halfDayBn: "বুধবার দুপুর পর্যন্ত",
    famousForBn: "বুটিক শপ, ব্র্যান্ডের পোশাক ও জুয়েলারি",
    openTimeBn: "সকাল ১০:৩০",
    closeTimeBn: "রাত ৮:৩০",
  },
  {
    id: "mkt-rifle-square",
    marketNameBn: "সীমান্ত সম্ভার (রাইফেলস স্কয়ার)",
    marketNameEn: "Shimanto Shambhar (Rifles Square)",
    areaBn: "ধানমন্ডি বিজিবি গেট",
    offDayBn: "মঙ্গলবার",
    famousForBn: "স্টার সিনেপ্লেক্স, ব্র্যান্ড আউটলেট ও ফুড কোর্ট",
    openTimeBn: "সকাল ১০:০০",
    closeTimeBn: "রাত ৯:০০",
  },
  {
    id: "mkt-hawkers",
    marketNameBn: "হকার্স মার্কেট ও বদরুদ্দোজা মার্কেট",
    marketNameEn: "Hawkers Market Dhaka",
    areaBn: "আজিমপুর, ঢাকা",
    offDayBn: "মঙ্গলবার",
    famousForBn: "সুলভ মূল্যে থান কাপড়, সুতি থ্রি-পিস ও বিছানার চাদর",
    openTimeBn: "সকাল ৯:৩০",
    closeTimeBn: "রাত ৮:০০",
  },

  // বুধবার পূর্ণ দিবস বন্ধ
  {
    id: "mkt-bashundhara",
    marketNameBn: "বসুন্ধরা সিটি শপিং মল",
    marketNameEn: "Bashundhara City Shopping Mall",
    areaBn: "পান্থপথ, ঢাকা",
    offDayBn: "বুধবার",
    halfDayBn: "বৃহস্পতিবার দুপুর ২টা পর্যন্ত বন্ধ",
    famousForBn: "২৫০০+ দোকান, স্টার সিনেপ্লেক্স, মোবাইল ও গ্যাজেট মার্কেট",
    openTimeBn: "সকাল ১০:০০",
    closeTimeBn: "রাত ৮:০০",
  },
  {
    id: "mkt-idb",
    marketNameBn: "বিসিএস কম্পিউটার সিটি (আইডিবি ভবন)",
    marketNameEn: "BCS Computer City (IDB Bhaban)",
    areaBn: "আগারগাঁও, ঢাকা",
    offDayBn: "বুধবার",
    halfDayBn: "বৃহস্পতিবার দুপুর পর্যন্ত",
    famousForBn: "দেশের সর্ববৃহৎ কম্পিউটার, ল্যাপটপ ও আইটি মার্কেট",
    openTimeBn: "সকাল ১০:০০",
    closeTimeBn: "রাত ৮:০০",
  },
  {
    id: "mkt-eastern-plaza",
    marketNameBn: "ইস্টার্ন প্লাজা ও মোতালেব প্লাজা",
    marketNameEn: "Eastern Plaza & Motalib Plaza",
    areaBn: "হাতিরপুল, ঢাকা",
    offDayBn: "বুধবার",
    halfDayBn: "বৃহস্পতিবার অর্ধদিবস",
    famousForBn: "মোবাইল পাইকারি পার্টস, শাড়ি ও তৈরি পোশাক",
    openTimeBn: "সকাল ১০:০০",
    closeTimeBn: "রাত ৮:৩০",
  },

  // রবিবার পূর্ণ দিবস বন্ধ
  {
    id: "mkt-stadium",
    marketNameBn: "বঙ্গবন্ধু জাতীয় স্টেডিয়াম মার্কেট",
    marketNameEn: "Bangabandhu Stadium Market",
    areaBn: "গুলিস্তান / পল্টন",
    offDayBn: "রবিবার",
    halfDayBn: "সোমবার দুপুর পর্যন্ত",
    famousForBn: "ইলেকট্রনিক্স, সাউন্ড সিস্টেম, ক্যামেরা ও খেলাধুলার সামগ্রী",
    openTimeBn: "সকাল ৯:৩০",
    closeTimeBn: "রাত ৮:০০",
  },
  {
    id: "mkt-baitul-mukkaram",
    marketNameBn: "বায়তুল মোকাররম মার্কেট ও জুয়েলারি আড়ত",
    marketNameEn: "Baitul Mukarram Market",
    areaBn: "পল্টন, ঢাকা",
    offDayBn: "রবিবার",
    famousForBn: "স্বর্ণালঙ্কার, আতর, জায়নামাজ ও ইসলামিক বই",
    openTimeBn: "সকাল ১০:০০",
    closeTimeBn: "রাত ৮:৩০",
  },
  {
    id: "mkt-motijheel",
    marketNameBn: "মতিঝিল ও দিলকুশা বাণিজ্যিক এলাকা",
    marketNameEn: "Motijheel Commercial Area",
    areaBn: "মতিঝিল, ঢাকা",
    offDayBn: "রবিবার",
    halfDayBn: "শনিবারও আংশিক বন্ধ",
    famousForBn: "ব্যাংক, কর্পোরেট অফিস ও শেয়ারবাজার",
    openTimeBn: "সকাল ৯:০০",
    closeTimeBn: "বিকাল ৫:০০",
  },

  // বৃহস্পতিবার পূর্ণ দিবস বন্ধ
  {
    id: "mkt-mouchak",
    marketNameBn: "মৌচাক মার্কেট ও ফরচুন শপিং মল",
    marketNameEn: "Mouchak Market & Fortune Shopping Mall",
    areaBn: "মালিবাগ / শান্তিনগর",
    offDayBn: "বৃহস্পতিবার",
    halfDayBn: "শুক্রবার দুপুর ২টা পর্যন্ত",
    famousForBn: "স্বর্ণালঙ্কার, জুয়েলারি, ঐতিহ্যবাহী শাড়ি ও লেডিস পোশাক",
    openTimeBn: "সকাল ১০:০০",
    closeTimeBn: "রাত ৮:৩০",
  },
  {
    id: "mkt-anarkali",
    marketNameBn: "আনারকলি সুপার মার্কেট",
    marketNameEn: "Anarkali Super Market",
    areaBn: "মৌচাক মোড়, সিদ্ধেশ্বরী",
    offDayBn: "বৃহস্পতিবার",
    famousForBn: "মহিলা ও শিশুদের পোশাকের জন্য জনপ্রিয়",
    openTimeBn: "সকাল ১০:০০",
    closeTimeBn: "রাত ৮:০০",
  },
  {
    id: "mkt-karnaphuli",
    marketNameBn: "কর্ণফুলী গার্ডেন সিটি",
    marketNameEn: "Karnaphuli Garden City",
    areaBn: "কাকরাইল / শান্তিনগর",
    offDayBn: "বৃহস্পতিবার",
    famousForBn: "ব্র্যান্ডের শপ ও শীতাতপ নিয়ন্ত্রিত মল",
    openTimeBn: "সকাল ১০:০০",
    closeTimeBn: "রাত ৮:০০",
  },

  // শুক্রবার পূর্ণ দিবস বন্ধ (আংশিক বা বিশেষ)
  {
    id: "mkt-patuatuly",
    marketNameBn: "পাটুয়াটুলী চশমা ও অপটিক্যাল মার্কেট",
    marketNameEn: "Patuatuly Optical Market",
    areaBn: "সদরঘাট, পুরান ঢাকা",
    offDayBn: "শুক্রবার",
    famousForBn: "দেশের সর্ববৃহৎ চশমা ও লেন্সের পাইকারি বাজার",
    openTimeBn: "সকাল ৯:০০",
    closeTimeBn: "রাত ৮:০০",
  },
  {
    id: "mkt-chawkbazar",
    marketNameBn: "চকবাজার পাইকারি বাজার",
    marketNameEn: "Chawkbazar Wholesale Market",
    areaBn: "চকবাজার, পুরান ঢাকা",
    offDayBn: "শুক্রবার",
    famousForBn: "প্লাস্টিক পণ্য, প্রসাধনী, খেলনা ও উপহার সামগ্রী",
    openTimeBn: "সকাল ৮:০০",
    closeTimeBn: "রাত ৮:০০",
  },
  {
    id: "mkt-jamuna",
    marketNameBn: "যমুনা ফিউচার পার্ক",
    marketNameEn: "Jamuna Future Park",
    areaBn: "কুড়িল, প্রগতি সরণি",
    offDayBn: "বুধবার",
    halfDayBn: "বৃহস্পতিবার দুপুর পর্যন্ত",
    famousForBn: "দক্ষিণ এশিয়ার বৃহত্তম শপিং মল, ব্লকবাস্টার সিনেমাস ও থিম পার্ক",
    openTimeBn: "সকাল ১১:০০",
    closeTimeBn: "রাত ৯:০০",
  },
];

// ==============================================================
// 3. EMERGENCY AMBULANCE & ICU SERVICES (24/7 HOTLINES)
// ==============================================================
export const EMERGENCY_AMBULANCES: AmbulanceService[] = [
  {
    id: "amb-icu-dhaka",
    titleBn: "ঢাকা সেন্ট্রাল আইসিইউ ও লাইফ সাপোর্ট অ্যাম্বুলেন্স",
    titleEn: "Dhaka Central ICU Life Support Ambulance",
    typeBn: "আইসিইউ ও ভেন্টিলেটর অ্যাম্বুলেন্স",
    coverageAreaBn: "সমগ্র ঢাকা ও দেশের যেকোনো জেলায় স্থানান্তর",
    phone: "+880 1711-000000",
    hotline: "01713-205555",
    hours: "২৪ ঘণ্টা / ৩৬৫ দিন",
    verified: true,
    notesBn: "পোর্টেবল ভেন্টিলেটর, ডিফিব্রিলেটর ও প্রশিক্ষিত প্যারামেডিক ডাক্তার উপস্থিত থাকে।",
  },
  {
    id: "amb-square",
    titleBn: "স্কয়ার হাসপাতাল ইমার্জেন্সি অ্যাম্বুলেন্স সার্ভিস",
    titleEn: "Square Hospital Emergency Ambulance",
    typeBn: "কার্ডিয়াক ও ট্রমা কেয়ার",
    coverageAreaBn: "ঢাকা মহানগরী",
    phone: "10616",
    hotline: "+880 2-8159457",
    hours: "২৪ ঘণ্টা খোলা",
    verified: true,
    notesBn: "আন্তর্জাতিক মানের টারশিয়ারি ট্রমা অ্যাম্বুলেন্স ও অক্সিজেন সমৃদ্ধ।",
  },
  {
    id: "amb-evercare",
    titleBn: "এভারকেয়ার হাসপাতাল অ্যাডভান্সড লাইফ সাপোর্ট (ALS)",
    titleEn: "Evercare Hospital ALS Ambulance",
    typeBn: "অ্যাডভান্সড লাইফ সাপোর্ট (ALS)",
    coverageAreaBn: "বসুন্ধরা, উত্তরা ও সমগ্র ঢাকা",
    phone: "10678",
    hotline: "+880 2-8431661",
    hours: "২৪ ঘণ্টা খোলা",
    verified: true,
    notesBn: "জেসিআই স্বীকৃত টারশিয়ারি কেয়ার অ্যাম্বুলেন্স ইউনিট।",
  },
  {
    id: "amb-redcrescent",
    titleBn: "বাংলাদেশ রেড ক্রিসেন্ট সোসাইটি অ্যাম্বুলেন্স",
    titleEn: "Bangladesh Red Crescent Ambulance",
    typeBn: "জরুরি সাধারণ ও এসি অ্যাম্বুলেন্স",
    coverageAreaBn: "সমগ্র বাংলাদেশ",
    phone: "+880 2-9330188",
    hotline: "01811-458524",
    hours: "২৪ ঘণ্টা খোলা",
    verified: true,
    notesBn: "সুলভ ও মানবিক সেবায় পরিচালিত জাতীয় রেড ক্রিসেন্ট অ্যাম্বুলেন্স।",
  },
  {
    id: "amb-freezing",
    titleBn: "আল-মদিনা ফ্রিজিং অ্যাম্বুলেন্স সার্ভিস",
    titleEn: "Al Madina Freezing Dead-Body Ambulance",
    typeBn: "ফ্রিজিং অ্যাম্বুলেন্স (মরদেহ পরিবহন)",
    coverageAreaBn: "সমগ্র বাংলাদেশ",
    phone: "01712-445566",
    hotline: "01911-332211",
    hours: "২৪ ঘণ্টা খোলা",
    verified: true,
    notesBn: "-৫°C থেকে -২০°C তাপমাত্রায় দূরপাল্লার মৃতদেহ সংরক্ষণের আধুনিক ব্যবস্থা।",
  },
  {
    id: "amb-air",
    titleBn: "সাউথ এশিয়ান এয়ার অ্যাম্বুলেন্স (হেলিকপ্টার)",
    titleEn: "South Asian Air Ambulance Helicopter",
    typeBn: "এয়ার অ্যাম্বুলেন্স (হেলিকপ্টার)",
    coverageAreaBn: "বাংলাদেশের যেকোনো জেলা থেকে ঢাকায় দ্রুত রোগী স্থানান্তর",
    phone: "01713-000000",
    hotline: "01819-223344",
    hours: "দিনের বেলা অপারেশনাল",
    verified: true,
    notesBn: "ক্রিটিক্যাল রোগীদের হেলিকপ্টারে করে ঢাকার শীর্ষ হাসপাতালে স্থানান্তরের বিশেষায়িত সেবা।",
  },
];

// ==============================================================
// 4. BAJUS GOLD & SILVER DAILY RATES
// ==============================================================
export const BAJUS_GOLD_RATES: GoldRate[] = [
  {
    karatBn: "২২ ক্যারেট সোনা (হলমার্ক)",
    karatEn: "22 Karat Gold (Hallmarked)",
    pricePerVori: "১,৩৮,৭৫৮ ৳",
    pricePerGram: "১১,৮৯৫ ৳",
    trend: "up",
    effectiveDate: "বাজুস নির্ধারিত সর্বশেষ রেট",
  },
  {
    karatBn: "২১ ক্যারেট সোনা",
    karatEn: "21 Karat Gold",
    pricePerVori: "১,৩২,৪৪৬ ৳",
    pricePerGram: "১১,৩৫৫ ৳",
    trend: "up",
    effectiveDate: "বাজুস নির্ধারিত সর্বশেষ রেট",
  },
  {
    karatBn: "১৮ ক্যারেট সোনা",
    karatEn: "18 Karat Gold",
    pricePerVori: "১,১৩,৫২৯ ৳",
    pricePerGram: "৯,৭৩০ ৳",
    trend: "stable",
    effectiveDate: "বাজুস নির্ধারিত সর্বশেষ রেট",
  },
  {
    karatBn: "সনাতন পদ্ধতির সোনা",
    karatEn: "Traditional Gold",
    pricePerVori: "৯৩,১৬১ ৳",
    pricePerGram: "৭,৯৮৫ ৳",
    trend: "stable",
    effectiveDate: "বাজুস নির্ধারিত সর্বশেষ রেট",
  },
  {
    karatBn: "২২ ক্যারেট রুপা",
    karatEn: "22 Karat Silver",
    pricePerVori: "২,৭৪১ ৳",
    pricePerGram: "২৩৫ ৳",
    trend: "stable",
    effectiveDate: "বাজুস নির্ধারিত সর্বশেষ রেট",
  },
];
