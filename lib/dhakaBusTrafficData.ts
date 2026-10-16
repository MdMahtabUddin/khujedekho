// lib/dhakaBusTrafficData.ts - Dhaka City Local Buses with Stoppages & Traffic Signal Points
export interface TrafficSignalPoint {
  signalNameBn: string;
  signalNameEn: string;
  expectedWaitMin: string; // e.g. "৪ – ৮ মিনিট"
  congestionLevel: "heavy" | "moderate" | "light";
  tipBn: string;
}

export interface DhakaBusRoute {
  id: string;
  nameBn: string;
  nameEn: string;
  originBn: string;
  destinationBn: string;
  routeViaBn: string;
  stopsBn: string[];
  signals: TrafficSignalPoint[];
  serviceTypeBn: "সিটিং সার্ভিস" | "নন-স্টপ / গেটলক" | "এসি বাস" | "লোকাল সার্ভিস" | "ই-টিকেটিং সার্ভিস";
  fareMinMaxBn: string;
  frequencyBn: string;
  colorClass: string;
  studentHalfPass: boolean;
  eTicketAvailable: boolean;
  verified: boolean;
}

export const DHAKA_DETAILED_BUS_ROUTES: DhakaBusRoute[] = [
  // 1. Raida Enterprise
  {
    id: "bus-raida",
    nameBn: "রাইদা এন্টারপ্রাইজ",
    nameEn: "Raida Enterprise",
    originBn: "পোস্তগোলা / জুরাইন",
    destinationBn: "দিয়াবাড়ী (উত্তরা)",
    routeViaBn: "ধোলাইপাড় ⇋ যাত্রাবাড়ী ⇋ সায়েদাবাদ ⇋ মুগদা ⇋ বাসাবো ⇋ খিলগাঁও ⇋ মালিবাগ ⇋ রামপুরা ⇋ বাড্ডা ⇋ কুড়িল ⇋ বিমানবন্দর ⇋ উত্তরা ⇋ দিয়াবাড়ী",
    stopsBn: [
      "পোস্তগোলা", "ধোলাইপাড়", "যাত্রাবাড়ী", "সায়েদাবাদ", "মুগদা মেডিকেল", "বাসাবো", "খিলগাঁও রেলগেট", 
      "মালিবাগ চৌধুরীপাড়া", "রামপুরা ব্রিজ", "মেরুল বাড্ডা", "মধ্য বাড্ডা", "উত্তর বাড্ডা", 
      "নতুন বাজার", "নদ্দা", "কুড়িল বিশ্বরোড", "খিলক্ষেত", "বিমানবন্দর", "জসিমউদ্দীন (উত্তরা)", 
      "আজমপুর", "হাউসবিল্ডিং", "উত্তরা ১৮ নম্বর সেক্টর", "দিয়াবাড়ী"
    ],
    signals: [
      { signalNameBn: "যাত্রাবাড়ী চৌরাস্তা সিগন্যাল", signalNameEn: "Jatrabari Signal", expectedWaitMin: "৫ – ৯ মিনিট", congestionLevel: "heavy", tipBn: "সায়েদাবাদ ফ্লাইওভারের মুখে পিক টাইমে ধীরগতি থাকে।" },
      { signalNameBn: "মালিবাগ রেলগেট সিগন্যাল", signalNameEn: "Malibagh Railgate Signal", expectedWaitMin: "৪ – ৬ মিনিট", congestionLevel: "heavy", tipBn: "ট্রেন চলাচলের সময় দীর্ঘ সিগন্যাল পড়ে।" },
      { signalNameBn: "রামপুরা ব্রিজ সিগন্যাল", signalNameEn: "Rampura Bridge Signal", expectedWaitMin: "৩ – ৫ মিনিট", congestionLevel: "moderate", tipBn: "হাতিরঝিল সংযোগ সড়কে ইউটার্ন ট্রাফিক থাকে।" },
      { signalNameBn: "নতুন বাজার সিগন্যাল", signalNameEn: "Natun Bazar Signal", expectedWaitMin: "৪ – ৭ মিনিট", congestionLevel: "heavy", tipBn: "গুলশান-২ প্রবেশের মুখে জ্যাম হতে পারে।" },
      { signalNameBn: "কুড়িল বিশ্বরোড সিগন্যাল", signalNameEn: "Kuril Bishwa Road Signal", expectedWaitMin: "৩ – ৫ মিনিট", congestionLevel: "moderate", tipBn: "৩০০ ফিট ও এয়ারপোর্ট রোডের মোড়ে সিগন্যাল।" },
      { signalNameBn: "বিমানবন্দর গোলচত্বর সিগন্যাল", signalNameEn: "Airport Roundabout Signal", expectedWaitMin: "৩ – ৬ মিনিট", congestionLevel: "moderate", tipBn: "টার্মিনাল প্রবেশের গাড়ি ধীরগতি তৈরি করে।" }
    ],
    serviceTypeBn: "সিটিং সার্ভিস",
    fareMinMaxBn: "১০ – ৬৫ ৳",
    frequencyBn: "প্রতি ৫–৮ মিনিট",
    colorClass: "bg-emerald-600 text-white",
    studentHalfPass: true,
    eTicketAvailable: true,
    verified: true,
  },

  // 2. Projapoti Paribahan
  {
    id: "bus-projapoti",
    nameBn: "প্রজাপতি পরিবহন",
    nameEn: "Projapoti Paribahan",
    originBn: "মোহাম্মদপুর (বসিলা)",
    destinationBn: "আব্দুল্লাহপুর (উত্তরা)",
    routeViaBn: "বসিলা ⇋ মোহাম্মদপুর বাসস্ট্যান্ড ⇋ শিয়া মসজিদ ⇋ শ্যামলী ⇋ কল্যাণপুর ⇋ টেকনিক্যাল ⇋ মিরপুর ১ ⇋ মিরপুর ১০ ⇋ কালশী ⇋ কুড়িল ⇋ বিমানবন্দর ⇋ আব্দুল্লাহপুর",
    stopsBn: [
      "বসিলা", "মোহাম্মদপুর বাসস্ট্যান্ড", "শিয়া মসজিদ", "শ্যামলী", "কল্যাণপুর", "টেকনিক্যাল মোড়",
      "মিরপুর ১ গোলচত্বর", "সনি সিনেমা হল", "মিরপুর ২", "মিরপুর ১০ গোলচত্বর", "মিরপুর ১১", "কালশী মোড়",
      "ইসিবি চত্বর", "কুড়িল বিশ্বরোড", "খিলক্ষেত", "কাওলা", "বিমানবন্দর", "আজমপুর", "আব্দুল্লাহপুর"
    ],
    signals: [
      { signalNameBn: "শ্যামলী শিশুমেলা সিগন্যাল", signalNameEn: "Shyamoli Signal", expectedWaitMin: "৪ – ৬ মিনিট", congestionLevel: "moderate", tipBn: "মিরপুর রোড ও রিং রোডের জংশন।" },
      { signalNameBn: "টেকনিক্যাল মোড় সিগন্যাল", signalNameEn: "Technical More Signal", expectedWaitMin: "৫ – ৮ মিনিট", congestionLevel: "heavy", tipBn: "গাবতলী প্রবেশমুখী দূরপাল্লার বাসের জটলা থাকে।" },
      { signalNameBn: "মিরপুর ১০ গোলচত্বর সিগন্যাল", signalNameEn: "Mirpur 10 Circle Signal", expectedWaitMin: "৪ – ৭ মিনিট", congestionLevel: "heavy", tipBn: "মেট্রোরেল স্টেশনের নিচের সিগন্যাল ব্যস্ত থাকে।" },
      { signalNameBn: "কালশী ফ্লাইওভার মোড় সিগন্যাল", signalNameEn: "Kalshi More Signal", expectedWaitMin: "২ – ৪ মিনিট", congestionLevel: "light", tipBn: "ফ্লাইওভারের কারণে চলাচল এখন বেশ দ্রুত।" },
      { signalNameBn: "ইসিবি চত্বর সিগন্যাল", signalNameEn: "ECB Chattar Signal", expectedWaitMin: "৩ – ৫ মিনিট", congestionLevel: "moderate", tipBn: "মিরপুর ডিওএইচএস মোড়ে কিছুটা অপেক্ষা লাগতে পারে।" }
    ],
    serviceTypeBn: "ই-টিকেটিং সার্ভিস",
    fareMinMaxBn: "১০ – ৫০ ৳",
    frequencyBn: "প্রতি ৫–৭ মিনিট",
    colorClass: "bg-teal-600 text-white",
    studentHalfPass: true,
    eTicketAvailable: true,
    verified: true,
  },

  // 3. Bikolpo Auto Service
  {
    id: "bus-bikolpo",
    nameBn: "বিকল্প অটো সার্ভিস",
    nameEn: "Bikolpo Auto Service",
    originBn: "মিরপুর ১৪",
    destinationBn: "মতিঝিল (শাপলা চত্বর)",
    routeViaBn: "মিরপুর ১৪ ⇋ মিরপুর ১০ ⇋ কাজীপাড়া ⇋ শেওড়াপাড়া ⇋ তালতলা ⇋ আগারগাঁও ⇋ বিজয় সরণি ⇋ ফার্মগেট ⇋ কাওরান বাজার ⇋ বাংলামোটর ⇋ শাহবাগ ⇋ প্রেস ক্লাব ⇋ পল্টন ⇋ মতিঝিল",
    stopsBn: [
      "মিরপুর ১৪", "মিরপুর ১০", "কাজীপাড়া", "শেওড়াপাড়া", "তালতলা", "আগারগাঁও", 
      "বিজয় সরণি", "ফার্মগেট", "কাওরান বাজার", "বাংলামোটর", "শাহবাগ", "মৎস্যভবন", "প্রেস ক্লাব", "পল্টন", "মতিঝিল"
    ],
    signals: [
      { signalNameBn: "বিজয় সরণি সিগন্যাল", signalNameEn: "Bijoy Sarani Signal", expectedWaitMin: "৫ – ৮ মিনিট", congestionLevel: "heavy", tipBn: "তেজগাঁও ও প্রধানমন্ত্রীর কার্যালয় ট্রাফিক সংযোগ।" },
      { signalNameBn: "ফার্মগেট সিগন্যাল", signalNameEn: "Farmgate Signal", expectedWaitMin: "৪ – ৭ মিনিট", congestionLevel: "heavy", tipBn: "মেট্রোরেল স্টেশনের নিচের সংযোগ ব্যস্ত থাকে।" },
      { signalNameBn: "শাহবাগ মোড় সিগন্যাল", signalNameEn: "Shahbagh Signal", expectedWaitMin: "৫ – ৮ মিনিট", congestionLevel: "heavy", tipBn: "হাসপাতাল জংশন ও ঢাকা বিশ্ববিদ্যালয়ের প্রাণকেন্দ্র।" },
      { signalNameBn: "পল্টন মোড় সিগন্যাল", signalNameEn: "Paltan Signal", expectedWaitMin: "৩ – ৬ মিনিট", congestionLevel: "moderate", tipBn: "দৈনিক বাংলা ও মতিঝিল প্রবেশের প্রধান মোড়।" }
    ],
    serviceTypeBn: "সিটিং সার্ভিস",
    fareMinMaxBn: "১০ – ৪৫ ৳",
    frequencyBn: "প্রতি ৫–৮ মিনিট",
    colorClass: "bg-blue-700 text-white",
    studentHalfPass: true,
    eTicketAvailable: true,
    verified: true,
  },

  // 4. Bihanga Paribahan
  {
    id: "bus-bihanga",
    nameBn: "বিহঙ্গ পরিবহন",
    nameEn: "Bihanga Paribahan",
    originBn: "মিরপুর ১২",
    destinationBn: "আজিমপুর (ইডেন কলেজ)",
    routeViaBn: "মিরপুর ১২ ⇋ মিরপুর ১১ ⇋ মিরপুর ১০ ⇋ কাজীপাড়া ⇋ শেওড়াপাড়া ⇋ আগারগাঁও ⇋ বিজয় সরণি ⇋ ফার্মগেট ⇋ বাংলামোটর ⇋ শাহবাগ ⇋ বাটা সিগন্যাল ⇋ সায়েন্সল্যাব ⇋ নীলক্ষেত ⇋ আজিমপুর",
    stopsBn: [
      "মিরপুর ১২", "মিরপুর ১১", "মিরপুর ১০", "কাজীপাড়া", "শেওড়াপাড়া", "আগারগাঁও", 
      "বিজয় সরণি", "ফার্মগেট", "বাংলামোটর", "শাহবাগ", "বাটা সিগন্যাল", "সায়েন্সল্যাব", "নীলক্ষেত", "আজিমপুর"
    ],
    signals: [
      { signalNameBn: "ফার্মগেট সিগন্যাল", signalNameEn: "Farmgate Signal", expectedWaitMin: "৪ – ৭ মিনিট", congestionLevel: "heavy", tipBn: "মেট্রোরেল স্টেশন সংযোগ।" },
      { signalNameBn: "শাহবাগ মোড় সিগন্যাল", signalNameEn: "Shahbagh Signal", expectedWaitMin: "৪ – ৮ মিনিট", congestionLevel: "heavy", tipBn: "পিজি ও বারডেমের সামনের প্রধান ক্রসিং।" },
      { signalNameBn: "সায়েন্সল্যাব মোড় সিগন্যাল", signalNameEn: "Science Lab Signal", expectedWaitMin: "৫ – ৯ মিনিট", congestionLevel: "heavy", tipBn: "নিউমার্কেটমুখী অতিরিক্ত রিকশা ও গণপরিবহন।" }
    ],
    serviceTypeBn: "সিটিং সার্ভিস",
    fareMinMaxBn: "১০ – ৪০ ৳",
    frequencyBn: "প্রতি ৫–৭ মিনিট",
    colorClass: "bg-amber-600 text-white",
    studentHalfPass: true,
    eTicketAvailable: true,
    verified: true,
  },

  // 5. Shikhor Paribahan
  {
    id: "bus-shikhor",
    nameBn: "শিখড় পরিবহন",
    nameEn: "Shikhor Paribahan",
    originBn: "মিরপুর ১২",
    destinationBn: "মতিঝিল (বাংলাদেশ ব্যাংক)",
    routeViaBn: "মিরপুর ১২ ⇋ মিরপুর ১০ ⇋ মিরপুর ১ ⇋ টেকনিক্যাল ⇋ কল্যাণপুর ⇋ শ্যামলী ⇋ শিশুমেলা ⇋ আসাদগেট ⇋ সোবহানবাগ ⇋ সায়েন্সল্যাব ⇋ শাহবাগ ⇋ পল্টন ⇋ মতিঝিল",
    stopsBn: [
      "মিরপুর ১২", "মিরপুর ১০", "মিরপুর ১", "টেকনিক্যাল", "কল্যাণপুর", "শ্যামলী", 
      "শিশুমেলা", "কলেজগেট", "আসাদগেট", "সোবহানবাগ", "সায়েন্সল্যাব", "শাহবাগ", "প্রেস ক্লাব", "পল্টন", "মতিঝিল"
    ],
    signals: [
      { signalNameBn: "টেকনিক্যাল মোড় সিগন্যাল", signalNameEn: "Technical Signal", expectedWaitMin: "৪ – ৮ মিনিট", congestionLevel: "heavy", tipBn: "গাবতলী প্রবেশমুখী জট।" },
      { signalNameBn: "আসাদগেট সিগন্যাল", signalNameEn: "Asad Gate Signal", expectedWaitMin: "৩ – ৬ মিনিট", congestionLevel: "moderate", tipBn: "মানিক মিয়া এভিনিউয়ের মোড়।" },
      { signalNameBn: "সায়েন্সল্যাব সিগন্যাল", signalNameEn: "Science Lab Signal", expectedWaitMin: "৫ – ৮ মিনিট", congestionLevel: "heavy", tipBn: "ধানমন্ডি ও নিউমার্কেট ট্রাফিক জংশন।" }
    ],
    serviceTypeBn: "সিটিং সার্ভিস",
    fareMinMaxBn: "১০ – ৪৫ ৳",
    frequencyBn: "প্রতি ৬–৮ মিনিট",
    colorClass: "bg-indigo-600 text-white",
    studentHalfPass: true,
    eTicketAvailable: false,
    verified: true,
  },

  // 6. Bikash Paribahan
  {
    id: "bus-bikash",
    nameBn: "বিকাশ পরিবহন",
    nameEn: "Bikash Paribahan",
    originBn: "আজিমপুর",
    destinationBn: "উত্তরা / দিয়াবাড়ী",
    routeViaBn: "আজিমপুর ⇋ নিউমার্কেট ⇋ সায়েন্সল্যাব ⇋ কলাবাগান ⇋ ধানমন্ডি ৩২ ⇋ আসাদগেট ⇋ কলেজগেট ⇋ শ্যামলী ⇋ কল্যাণপুর ⇋ টেকনিক্যাল ⇋ মিরপুর ১ ⇋ ১০ ⇋ কালশী ⇋ বিমানবন্দর ⇋ উত্তরা",
    stopsBn: [
      "আজিমপুর", "ইডেন কলেজ", "নিউমার্কেট", "সায়েন্সল্যাব", "সিটি কলেজ", "কলাবাগান", 
      "সোবহানবাগ", "ধানমন্ডি ৩২", "রাসেল স্কয়ার", "আসাদগেট", "কলেজগেট", "শিশুমেলা", 
      "শ্যামলী", "কল্যাণপুর", "টেকনিক্যাল", "মিরপুর ১", "মিরপুর ১০", "কালশী", "কুড়িল", "বিমানবন্দর", "উত্তরা"
    ],
    signals: [
      { signalNameBn: "সায়েন্সল্যাব মোড় সিগন্যাল", signalNameEn: "Science Lab Signal", expectedWaitMin: "৫ – ৮ মিনিট", congestionLevel: "heavy", tipBn: "নিউমার্কেট ও এলিফ্যান্ট রোড থেকে আসা অতিরিক্ত ট্রাফিক।" },
      { signalNameBn: "রাসেল স্কয়ার সিগন্যাল", signalNameEn: "Russell Square Signal", expectedWaitMin: "৩ – ৫ মিনিট", congestionLevel: "moderate", tipBn: "সোবহানবাগ ও পান্থপথ প্রবেশের সিগন্যাল।" },
      { signalNameBn: "আসাদগেট সিগন্যাল", signalNameEn: "Asad Gate Signal", expectedWaitMin: "৪ – ৬ মিনিট", congestionLevel: "heavy", tipBn: "গণভবন ও মানিক মিয়া এভিনিউয়ের মোড়।" },
      { signalNameBn: "মিরপুর ১ গোলচত্বর সিগন্যাল", signalNameEn: "Mirpur 1 Circle Signal", expectedWaitMin: "৩ – ৫ মিনিট", congestionLevel: "moderate", tipBn: "কাঁচাবাজারের সামনের সিগন্যালে ধীরগতি।" }
    ],
    serviceTypeBn: "সিটিং সার্ভিস",
    fareMinMaxBn: "১০ – ৫৫ ৳",
    frequencyBn: "প্রতি ৬–৮ মিনিট",
    colorClass: "bg-blue-600 text-white",
    studentHalfPass: true,
    eTicketAvailable: true,
    verified: true,
  },

  // 7. Anabil Super Paribahan
  {
    id: "bus-anabil",
    nameBn: "অনাবিল সুপার পরিবহন",
    nameEn: "Anabil Super Paribahan",
    originBn: "চিটাগাং রোড / সাইনবোর্ড",
    destinationBn: "গাজীপুর চৌরাস্তা",
    routeViaBn: "সাইনবোর্ড ⇋ যাত্রাবাড়ী ⇋ সায়েদাবাদ ⇋ রামপুরা ⇋ বাড্ডা ⇋ নতুন বাজার ⇋ কুড়িল ⇋ বিমানবন্দর ⇋ উত্তরা ⇋ টঙ্গী ⇋ বোর্ডবাজার ⇋ গাজীপুর চৌরাস্তা",
    stopsBn: [
      "চিটাগাং রোড", "সাইনবোর্ড", "যাত্রাবাড়ী", "সায়েদাবাদ", "ধলপুর", "খিলগাঁও", "রামপুরা", 
      "মধ্য বাড্ডা", "নতুন বাজার", "কুড়িল বিশ্বরোড", "বিমানবন্দর", "জসিমউদ্দীন", "আজমপুর", 
      "আব্দুল্লাহপুর", "টঙ্গী ব্রিজ", "টঙ্গী স্টেশন রোড", "চেরাগআলী", "কলেজগেট", "বোর্ডবাজার", "গাজীপুর চৌরাস্তা"
    ],
    signals: [
      { signalNameBn: "সায়েদাবাদ জনপদ মোড় সিগন্যাল", signalNameEn: "Sayedabad Signal", expectedWaitMin: "৪ – ৭ মিনিট", congestionLevel: "heavy", tipBn: "বাস টার্মিনালমুখী বাসের দীর্ঘ সারি থাকে।" },
      { signalNameBn: "বাড্ডা লিংক রোড সিগন্যাল", signalNameEn: "Badda Link Road Signal", expectedWaitMin: "৫ – ৮ মিনিট", congestionLevel: "heavy", tipBn: "হাতিরঝিল ও গুলশান-১ প্রবেশের প্রধান পয়েন্ট।" },
      { signalNameBn: "টঙ্গী স্টেশন রোড সিগন্যাল", signalNameEn: "Tongi Station Road Signal", expectedWaitMin: "৪ – ৮ মিনিট", congestionLevel: "heavy", tipBn: "শিল্পাঞ্চলের ট্রাক ও কারখানার সময় জ্যাম বাড়ে।" },
      { signalNameBn: "বোর্ডবাজার সিগন্যাল", signalNameEn: "Board Bazar Signal", expectedWaitMin: "৩ – ৫ মিনিট", congestionLevel: "moderate", tipBn: "ইসলামিক ইউনিভার্সিটি ও স্থানীয় বাজারের মোড়।" }
    ],
    serviceTypeBn: "সিটিং সার্ভিস",
    fareMinMaxBn: "১৫ – ৮০ ৳",
    frequencyBn: "প্রতি ৫–১০ মিনিট",
    colorClass: "bg-sky-600 text-white",
    studentHalfPass: true,
    eTicketAvailable: true,
    verified: true,
  },

  // 8. Turag Paribahan
  {
    id: "bus-turag",
    nameBn: "তুরাগ পরিবহন",
    nameEn: "Turag Paribahan",
    originBn: "যাত্রাবাড়ী",
    destinationBn: "টঙ্গী ব্রিজ / চেরাগআলী",
    routeViaBn: "যাত্রাবাড়ী ⇋ সায়েদাবাদ ⇋ মুগদা ⇋ মালিবাগ ⇋ রামপুরা ⇋ বাড্ডা ⇋ কুড়িল ⇋ বিমানবন্দর ⇋ আব্দুল্লাহপুর ⇋ টঙ্গী",
    stopsBn: [
      "যাত্রাবাড়ী", "সায়েদাবাদ", "মুগদা", "মালিবাগ রেলগেট", "রামপুরা ব্রিজ", 
      "বাড্ডা", "নতুন বাজার", "কুড়িল", "খিলক্ষেত", "বিমানবন্দর", "আজমপুর", "আব্দুল্লাহপুর", "টঙ্গী"
    ],
    signals: [
      { signalNameBn: "রামপুরা টিভি সেন্টার সিগন্যাল", signalNameEn: "Rampura BTV Signal", expectedWaitMin: "৩ – ৫ মিনিট", congestionLevel: "moderate", tipBn: "টিভি ভবনের সামনের ক্রসিং।" },
      { signalNameBn: "উত্তর বাড্ডা সিগন্যাল", signalNameEn: "Uttar Badda Signal", expectedWaitMin: "৪ – ৭ মিনিট", congestionLevel: "heavy", tipBn: "বাড্ডা ইউটার্ন পয়েন্টে ট্রাফিক স্লো থাকে।" },
      { signalNameBn: "আব্দুল্লাহপুর ব্রিজ সিগন্যাল", signalNameEn: "Abdullahpur Bridge Signal", expectedWaitMin: "৪ – ৬ মিনিট", congestionLevel: "heavy", tipBn: "উত্তরা শেষ হয়ে টঙ্গী প্রবেশের বর্ডার পয়েন্ট।" }
    ],
    serviceTypeBn: "লোকাল সার্ভিস",
    fareMinMaxBn: "১০ – ৫০ ৳",
    frequencyBn: "প্রতি ৫–৮ মিনিট",
    colorClass: "bg-orange-600 text-white",
    studentHalfPass: true,
    eTicketAvailable: false,
    verified: true,
  },

  // 9. Taranga Plus Paribahan
  {
    id: "bus-taranga",
    nameBn: "তরঙ্গ প্লাস পরিবহন",
    nameEn: "Taranga Plus Paribahan",
    originBn: "মোহাম্মদপুর বাসস্ট্যান্ড",
    destinationBn: "চিটাগাং রোড / সায়েদাবাদ",
    routeViaBn: "মোহাম্মদপুর ⇋ শংকর ⇋ ধানমন্ডি ১৫ ⇋ ঝিগাতলা ⇋ সায়েন্সল্যাব ⇋ বাটা সিগন্যাল ⇋ কাঁটাবন ⇋ শাহবাগ ⇋ মৎস্যভবন ⇋ প্রেস ক্লাব ⇋ পল্টন ⇋ মতিঝিল ⇋ সায়েদাবাদ ⇋ যাত্রাবাড়ী ⇋ চিটাগাং রোড",
    stopsBn: [
      "মোহাম্মদপুর", "শংকর", "ধানমন্ডি ১৫ (স্টাফ কোয়ার্টার)", "ঝিগাতলা", "সায়েন্সল্যাব", 
      "বাটা সিগন্যাল (এলিফ্যান্ট রোড)", "কাঁটাবন", "শাহবাগ মোড়", "মৎস্যভবন", 
      "হাইকোর্ট / প্রেস ক্লাব", "পল্টন মোড়", "দৈনিক বাংলা", "মতিঝিল শাপলা চত্বর", 
      "ইত্তেফাক মোড়", "টিটিপাড়া", "সায়েদাবাদ", "যাত্রাবাড়ী", "শনির আখড়া", "রায়েরবাগ", "চিটাগাং রোড"
    ],
    signals: [
      { signalNameBn: "ঝিগাতলা চাররাস্তা সিগন্যাল", signalNameEn: "Jhigatola Signal", expectedWaitMin: "৩ – ৫ মিনিট", congestionLevel: "moderate", tipBn: "ধানমন্ডি লেক ও সীমান্ত সম্ভারগামী ট্রাফিক।" },
      { signalNameBn: "বাটা সিগন্যাল (এলিফ্যান্ট রোড)", signalNameEn: "Bata Signal", expectedWaitMin: "৪ – ৭ মিনিট", congestionLevel: "heavy", tipBn: "কম্পিউটার সিটি ও বাটা মার্কেটের সংযোগস্থল।" },
      { signalNameBn: "শাহবাগ মোড় সিগন্যাল", signalNameEn: "Shahbagh More Signal", expectedWaitMin: "৫ – ৯ মিনিট", congestionLevel: "heavy", tipBn: "পিজি হাসপাতাল, বারডেম ও ঢাকা বিশ্ববিদ্যালয়ের প্রাণকেন্দ্র।" },
      { signalNameBn: "পল্টন মোড় সিগন্যাল", signalNameEn: "Paltan More Signal", expectedWaitMin: "৪ – ৬ মিনিট", congestionLevel: "heavy", tipBn: "বিজয়নগর ও জাতীয় স্টেডিয়ামের সংযোগ।" },
      { signalNameBn: "মতিঝিল শাপলা চত্বর সিগন্যাল", signalNameEn: "Shapla Chattar Signal", expectedWaitMin: "৩ – ৫ মিনিট", congestionLevel: "moderate", tipBn: "ব্যাংক পাড়া ও অফিস ছুটির সময় ব্যস্ততা থাকে।" }
    ],
    serviceTypeBn: "সিটিং সার্ভিস",
    fareMinMaxBn: "১০ – ৫০ ৳",
    frequencyBn: "প্রতি ৫–১০ মিনিট",
    colorClass: "bg-cyan-600 text-white",
    studentHalfPass: true,
    eTicketAvailable: true,
    verified: true,
  },

  // 10. Swadhin Paribahan
  {
    id: "bus-swadhin",
    nameBn: "স্বাধীন পরিবহন",
    nameEn: "Swadhin Paribahan",
    originBn: "মিরপুর ১২ / মিরপুর ১০",
    destinationBn: "মতিঝিল / সায়েদাবাদ",
    routeViaBn: "মিরপুর ১২ ⇋ ১০ ⇋ কাজীপাড়া ⇋ শেওড়াপাড়া ⇋ তালতলা ⇋ আগারগাঁও ⇋ বিজয় সরণি ⇋ ফার্মগেট ⇋ কাওরান বাজার ⇋ বাংলামোটর ⇋ শাহবাগ ⇋ পল্টন ⇋ মতিঝিল",
    stopsBn: [
      "মিরপুর ১২", "মিরপুর ১১", "মিরপুর ১০", "কাজীপাড়া", "শেওড়াপাড়া", "তালতলা", 
      "আগারগাঁও (পাসপোর্ট অফিস)", "বিজয় সরণি", "ফার্মগেট", "কাওরান বাজার", 
      "বাংলামোটর", "শাহবাগ", "মৎস্যভবন", "পল্টন", "মতিঝিল"
    ],
    signals: [
      { signalNameBn: "বিজয় সরণি সিগন্যাল", signalNameEn: "Bijoy Sarani Signal", expectedWaitMin: "৫ – ৮ মিনিট", congestionLevel: "heavy", tipBn: "প্রধানমন্ত্রীর কার্যালয় ও তেজগাঁও লিংক রোড জংশন।" },
      { signalNameBn: "ফার্মগেট খামারবাড়ি সিগন্যাল", signalNameEn: "Farmgate Signal", expectedWaitMin: "৪ – ৭ মিনিট", congestionLevel: "heavy", tipBn: "মেট্রোরেল স্টেশন ও ইন্দিরা রোডের সংযোগ।" },
      { signalNameBn: "কাওরান বাজার সিগন্যাল", signalNameEn: "Kawran Bazar Signal", expectedWaitMin: "৪ – ৬ মিনিট", congestionLevel: "heavy", tipBn: "হোটেল ইন্টারকন্টিনেন্টাল ও সার্ক ফোয়ারা মোড়।" },
      { signalNameBn: "বাংলামোটর মোড় সিগন্যাল", signalNameEn: "Banglamotor Signal", expectedWaitMin: "৩ – ৬ মিনিট", congestionLevel: "moderate", tipBn: "মগবাজার ফ্লাইওভার মুখ ও ইস্কাটন রোড।" }
    ],
    serviceTypeBn: "সিটিং সার্ভিস",
    fareMinMaxBn: "১০ – ৪৫ ৳",
    frequencyBn: "প্রতি ৬–৮ মিনিট",
    colorClass: "bg-indigo-600 text-white",
    studentHalfPass: true,
    eTicketAvailable: false,
    verified: true,
  },

  // 11. Green Dhaka AC Bus
  {
    id: "bus-green-dhaka",
    nameBn: "গ্রিন ঢাকা এসি বাস",
    nameEn: "Green Dhaka AC Service",
    originBn: "মতিঝিল (বাংলাদেশ ব্যাংক)",
    destinationBn: "উত্তরা (দিয়াবাড়ী)",
    routeViaBn: "মতিঝিল ⇋ পল্টন ⇋ মৎস্যভবন ⇋ শাহবাগ ⇋ বাংলামোটর ⇋ কাওরান বাজার ⇋ ফার্মগেট ⇋ বিজয় সরণি ⇋ মহাখালী ⇋ বনানী ⇋ বিমানবন্দর ⇋ উত্তরা",
    stopsBn: [
      "মতিঝিল", "পল্টন", "শাহবাগ", "বাংলামোটর", "ফার্মগেট", "বিজয় সরণি", 
      "মহাখালী আমতলী", "বনানী চেয়ারম্যান বাড়ি", "কাকলী", "বিমানবন্দর", "উত্তরা জসিমউদ্দীন", "দিয়াবাড়ী"
    ],
    signals: [
      { signalNameBn: "মহাখালী আমতলী সিগন্যাল", signalNameEn: "Mohakhali Amtoli Signal", expectedWaitMin: "৫ – ৯ মিনিট", congestionLevel: "heavy", tipBn: "গুলশান-১, রাওয়া ক্লাব ও বাস টার্মিনালের ত্রিভুজ ক্রসিং।" },
      { signalNameBn: "কাকলী মোড় সিগন্যাল", signalNameEn: "Kakoli More Signal", expectedWaitMin: "৩ – ৬ মিনিট", congestionLevel: "moderate", tipBn: "বনানী ১১ নম্বর ও এয়ারপোর্ট ভিআইপি রোডের মোড়।" }
    ],
    serviceTypeBn: "এসি বাস",
    fareMinMaxBn: "৩০ – ১০০ ৳",
    frequencyBn: "প্রতি ১০–১২ মিনিট",
    colorClass: "bg-emerald-700 text-white",
    studentHalfPass: false,
    eTicketAvailable: true,
    verified: true,
  },

  // 12. VIP 27 Paribahan
  {
    id: "bus-vip27",
    nameBn: "ভিআইপি ২৭ পরিবহন",
    nameEn: "VIP 27 Paribahan",
    originBn: "আজিমপুর বাসস্ট্যান্ড",
    destinationBn: "গাজীপুর চৌরাস্তা",
    routeViaBn: "আজিমপুর ⇋ নিউমার্কেট ⇋ সায়েন্সল্যাব ⇋ কলাবাগান ⇋ রাসেল স্কয়ার ⇋ ফার্মগেট ⇋ মহাখালী ⇋ বনানী ⇋ বিমানবন্দর ⇋ উত্তরা ⇋ টঙ্গী ⇋ গাজীপুর",
    stopsBn: [
      "আজিমপুর", "নিউমার্কেট", "সায়েন্সল্যাব", "কলাবাগান", "ফার্মগেট", "জাহাঙ্গীর গেট", 
      "মহাখালী", "বনানী", "কাকলী", "বিমানবন্দর", "উত্তরা আজমপুর", "টঙ্গী", "গাজীপুর চৌরাস্তা"
    ],
    signals: [
      { signalNameBn: "সায়েন্সল্যাব সিগন্যাল", signalNameEn: "Science Lab Signal", expectedWaitMin: "৫ – ৮ মিনিট", congestionLevel: "heavy", tipBn: "মিরপুর রোড ও এলিফ্যান্ট রোড জংশন।" },
      { signalNameBn: "মহাখালী রেলক্রসিং ও ফ্লাইওভার", signalNameEn: "Mohakhali Railgate", expectedWaitMin: "৪ – ৮ মিনিট", congestionLevel: "heavy", tipBn: "ট্রেন আসা-যাওয়ার সময়ে দীর্ঘ সিগন্যাল পড়ে।" }
    ],
    serviceTypeBn: "সিটিং সার্ভিস",
    fareMinMaxBn: "১৫ – ৭০ ৳",
    frequencyBn: "প্রতি ৭–১০ মিনিট",
    colorClass: "bg-purple-700 text-white",
    studentHalfPass: true,
    eTicketAvailable: true,
    verified: true,
  },

  // 13. Achim Paribahan
  {
    id: "bus-achim",
    nameBn: "আছিম পরিবহন",
    nameEn: "Achim Paribahan",
    originBn: "গাবতলী বাস টার্মিনাল",
    destinationBn: "ডেমরা স্টাফ কোয়ার্টার",
    routeViaBn: "গাবতলী ⇋ টেকনিক্যাল ⇋ মিরপুর ১ ⇋ মিরপুর ১০ ⇋ কালশী ⇋ ইসিবি ⇋ কাকলী ⇋ বনানী ⇋ নতুন বাজার ⇋ বাড্ডা ⇋ রামপুরা ⇋ খিলগাঁও ⇋ ডেমরা স্টাফ কোয়ার্টার",
    stopsBn: [
      "গাবতলী", "টেকনিক্যাল", "মিরপুর ১", "মিরপুর ১০", "কালশী", "ইসিবি চত্বর", 
      "কাকলী", "বনানী", "নতুন বাজার", "বাড্ডা", "রামপুরা ব্রিজ", "মালিবাগ রেলগেট", "খিলগাঁও", "বাসাবো", "ডেমরা স্টাফ কোয়ার্টার"
    ],
    signals: [
      { signalNameBn: "মিরপুর ১ সিগন্যাল", signalNameEn: "Mirpur 1 Signal", expectedWaitMin: "৩ – ৬ মিনিট", congestionLevel: "moderate", tipBn: "গোলচত্বর জংশন।" },
      { signalNameBn: "রামপুরা ব্রিজ সিগন্যাল", signalNameEn: "Rampura Bridge", expectedWaitMin: "৪ – ৭ মিনিট", congestionLevel: "heavy", tipBn: "হাতিরঝিল ও আফতাবনগর ট্রাফিক।" }
    ],
    serviceTypeBn: "সিটিং সার্ভিস",
    fareMinMaxBn: "১০ – ৬০ ৳",
    frequencyBn: "প্রতি ৬–৮ মিনিট",
    colorClass: "bg-rose-700 text-white",
    studentHalfPass: true,
    eTicketAvailable: false,
    verified: true,
  },

  // 14. Balaka Paribahan
  {
    id: "bus-balaka",
    nameBn: "বলাকা পরিবহন",
    nameEn: "Balaka Paribahan",
    originBn: "সায়েদাবাদ বাস টার্মিনাল",
    destinationBn: "গাজীপুর চৌরাস্তা",
    routeViaBn: "সায়েদাবাদ ⇋ মতিঝিল ⇋ কাকরাইল ⇋ শান্তিনগর ⇋ মালিবাগ ⇋ মগবাজার ⇋ সাতরাস্তা ⇋ মহাখালী ⇋ বনানী ⇋ বিমানবন্দর ⇋ উত্তরা ⇋ টঙ্গী ⇋ গাজীপুর",
    stopsBn: [
      "সায়েদাবাদ", "মতিঝিল", "কাকরাইল", "শান্তিনগর", "মালিবাগ মোড়", "মগবাজার", 
      "সাতরাস্তা", "মহাখালী", "বনানী", "বিমানবন্দর", "উত্তরা আজমপুর", "টঙ্গী", "গাজীপুর চৌরাস্তা"
    ],
    signals: [
      { signalNameBn: "মগবাজার মোড় সিগন্যাল", signalNameEn: "Mogbazar Signal", expectedWaitMin: "৪ – ৭ মিনিট", congestionLevel: "heavy", tipBn: "ফ্লাইওভারের নিচের ক্রসিং।" },
      { signalNameBn: "সাতরাস্তা মোড় সিগন্যাল", signalNameEn: "Satrasta Signal", expectedWaitMin: "৩ – ৫ মিনিট", congestionLevel: "moderate", tipBn: "তেজগাঁও শিল্পাঞ্চল মোড়।" }
    ],
    serviceTypeBn: "সিটিং সার্ভিস",
    fareMinMaxBn: "১০ – ৬৫ ৳",
    frequencyBn: "প্রতি ৫–৮ মিনিট",
    colorClass: "bg-amber-700 text-white",
    studentHalfPass: true,
    eTicketAvailable: true,
    verified: true,
  },

  // 15. Thikana Paribahan
  {
    id: "bus-thikana",
    nameBn: "ঠিকানা পরিবহন",
    nameEn: "Thikana Paribahan",
    originBn: "চিটাগাং রোড / সাইনবোর্ড",
    destinationBn: "মোহাম্মদপুর বাসস্ট্যান্ড",
    routeViaBn: "সাইনবোর্ড ⇋ শনির আখড়া ⇋ যাত্রাবাড়ী ⇋ সায়েদাবাদ ⇋ টিকাটুলী ⇋ গুলিস্তান ⇋ শাহবাগ ⇋ সায়েন্সল্যাব ⇋ ধানমন্ডি ২৭ ⇋ আসাদগেট ⇋ মোহাম্মদপুর",
    stopsBn: [
      "সাইনবোর্ড", "শনির আখড়া", "যাত্রাবাড়ী", "সায়েদাবাদ", "টিকাটুলী", "গুলিস্তান", 
      "শাহবাগ", "সায়েন্সল্যাব", "কলাবাগান", "ধানমন্ডি ২৭", "আসাদগেট", "মোহাম্মদপুর টাউন হল"
    ],
    signals: [
      { signalNameBn: "গুলিস্তান জিরো পয়েন্ট সিগন্যাল", signalNameEn: "Gulistan Signal", expectedWaitMin: "৫ – ৯ মিনিট", congestionLevel: "heavy", tipBn: "গুলিস্তান ফুলবাড়িয়া বাস ভিড়।" },
      { signalNameBn: "শাহবাগ মোড় সিগন্যাল", signalNameEn: "Shahbagh Signal", expectedWaitMin: "৪ – ৭ মিনিট", congestionLevel: "heavy", tipBn: "ঢাকা বিশ্ববিদ্যালয় ও হাসপাতাল জংশন।" }
    ],
    serviceTypeBn: "সিটিং সার্ভিস",
    fareMinMaxBn: "১০ – ৫০ ৳",
    frequencyBn: "প্রতি ৬–৮ মিনিট",
    colorClass: "bg-emerald-800 text-white",
    studentHalfPass: true,
    eTicketAvailable: true,
    verified: true,
  },

  // 16. Al-Mekka Paribahan
  {
    id: "bus-almekka",
    nameBn: "আল-মক্কা পরিবহন",
    nameEn: "Al-Mekka Paribahan",
    originBn: "মহাখালী বাস টার্মিনাল",
    destinationBn: "মতিঝিল (শাপলা চত্বর)",
    routeViaBn: "মহাখালী ⇋ ওয়্যারলেস ⇋ গুলশান ১ ⇋ গুদারাঘাট ⇋ বাড্ডা লিংক রোড ⇋ রামপুরা ⇋ মালিবাগ ⇋ মৌচাক ⇋ ফকিরাপুল ⇋ মতিঝিল",
    stopsBn: [
      "মহাখালী", "ওয়্যারলেস গেট", "গুলশান ১", "গুদারাঘাট", "বাড্ডা লিংক রোড", 
      "রামপুরা ব্রিজ", "মালিবাগ চৌধুরীপাড়া", "মৌচাক", "শান্তিনগর", "ফকিরাপুল", "মতিঝিল"
    ],
    signals: [
      { signalNameBn: "গুলশান ১ চত্বর সিগন্যাল", signalNameEn: "Gulshan 1 Signal", expectedWaitMin: "৪ – ৬ মিনিট", congestionLevel: "heavy", tipBn: "বাড্ডা ও তেজগাঁও সংযোগ পয়েন্ট।" },
      { signalNameBn: "মৌচাক মোড় সিগন্যাল", signalNameEn: "Mouchak Signal", expectedWaitMin: "৪ – ৭ মিনিট", congestionLevel: "heavy", tipBn: "মালিবাগ ও সিদ্ধেশ্বরী ক্রসিং।" }
    ],
    serviceTypeBn: "সিটিং সার্ভিস",
    fareMinMaxBn: "১০ – ৩৫ ৳",
    frequencyBn: "প্রতি ৫–৭ মিনিট",
    colorClass: "bg-green-700 text-white",
    studentHalfPass: true,
    eTicketAvailable: false,
    verified: true,
  },

  // 17. Mirpur Super Link
  {
    id: "bus-mirpur-superlink",
    nameBn: "মিরপুর সুপার লিংক",
    nameEn: "Mirpur Super Link",
    originBn: "মিরপুর ১",
    destinationBn: "সদরঘাট লঞ্চ টার্মিনাল",
    routeViaBn: "মিরপুর ১ ⇋ মিরপুর ১০ ⇋ কাজীপাড়া ⇋ শেওড়াপাড়া ⇋ তালতলা ⇋ আগারগাঁও ⇋ ফার্মগেট ⇋ কাওরান বাজার ⇋ শাহবাগ ⇋ প্রেস ক্লাব ⇋ পল্টন ⇋ মতিঝিল ⇋ রায়সাহেব বাজার ⇋ সদরঘাট",
    stopsBn: [
      "মিরপুর ১", "মিরপুর ১০", "কাজীপাড়া", "শেওড়াপাড়া", "আগারগাঁও", "ফার্মগেট", 
      "শাহবাগ", "প্রেস ক্লাব", "পল্টন", "মতিঝিল", "নবাবপুর", "রায়সাহেব বাজার", "সদরঘাট"
    ],
    signals: [
      { signalNameBn: "ফার্মগেট মোড় সিগন্যাল", signalNameEn: "Farmgate Signal", expectedWaitMin: "৪ – ৭ মিনিট", congestionLevel: "heavy", tipBn: "মেট্রোরেল স্টেশন জংশন।" },
      { signalNameBn: "রায়সাহেব বাজার সিগন্যাল", signalNameEn: "Rayshaheb Bazar Signal", expectedWaitMin: "৫ – ৯ মিনিট", congestionLevel: "heavy", tipBn: "পুরান ঢাকা ও সদরঘাটগামী যানজট।" }
    ],
    serviceTypeBn: "সিটিং সার্ভিস",
    fareMinMaxBn: "১০ – ৫০ ৳",
    frequencyBn: "প্রতি ৬–৮ মিনিট",
    colorClass: "bg-blue-800 text-white",
    studentHalfPass: true,
    eTicketAvailable: true,
    verified: true,
  },

  // 18. Boishakhi Paribahan
  {
    id: "bus-boishakhi",
    nameBn: "বৈশাখী পরিবহন",
    nameEn: "Boishakhi Paribahan",
    originBn: "সাভার / গাবতলী",
    destinationBn: "নতুন বাজার (বাড্ডা)",
    routeViaBn: "সাভার ⇋ হেমায়েতপুর ⇋ গাবতলী ⇋ শ্যামলী ⇋ আগারগাঁও ⇋ জাহাঙ্গীর গেট ⇋ মহাখালী ⇋ গুলশান ১ ⇋ বাড্ডা লিংক রোড ⇋ মধ্য বাড্ডা ⇋ নতুন বাজার",
    stopsBn: [
      "সাভার", "হেমায়েতপুর", "গাবতলী", "টেকনিক্যাল", "শ্যামলী", "আগারগাঁও", 
      "জাহাঙ্গীর গেট", "মহাখালী", "গুলশান ১", "বাড্ডা লিংক রোড", "নতুন বাজার"
    ],
    signals: [
      { signalNameBn: "জাহাঙ্গীর গেট সিগন্যাল", signalNameEn: "Jahangir Gate Signal", expectedWaitMin: "৩ – ৬ মিনিট", congestionLevel: "moderate", tipBn: "ক্যান্টনমেন্ট ও মহাখালী মোড়।" },
      { signalNameBn: "গুলশান ১ সিগন্যাল", signalNameEn: "Gulshan 1 Signal", expectedWaitMin: "৪ – ৭ মিনিট", congestionLevel: "heavy", tipBn: "কর্পোরেট জোন ও শপিং এলাকা।" }
    ],
    serviceTypeBn: "সিটিং সার্ভিস",
    fareMinMaxBn: "১৫ – ৬০ ৳",
    frequencyBn: "প্রতি ৭–১০ মিনিট",
    colorClass: "bg-teal-700 text-white",
    studentHalfPass: true,
    eTicketAvailable: false,
    verified: true,
  },

  // 19. BRTC City AC & Articulated
  {
    id: "bus-brtc-city",
    nameBn: "বিআরটিসি সিটি সার্ভিস (এসি ও আর্টিকুলেটেড)",
    nameEn: "BRTC City Service (AC & Articulated)",
    originBn: "গাবতলী বাস টার্মিনাল",
    destinationBn: "মতিঝিল / বিমানবন্দর",
    routeViaBn: "গাবতলী ⇋ টেকনিক্যাল ⇋ কল্যাণপুর ⇋ শ্যামলী ⇋ আসাদগেট ⇋ ফার্মগেট ⇋ শাহবাগ ⇋ মৎস্যভবন ⇋ পল্টন ⇋ মতিঝিল",
    stopsBn: [
      "গাবতলী", "টেকনিক্যাল", "কল্যাণপুর", "শ্যামলী", "আসাদগেট", "ফার্মগেট", 
      "কাওরান বাজার", "শাহবাগ", "মৎস্যভবন", "পল্টন", "মতিঝিল বাংলাদেশ ব্যাংক"
    ],
    signals: [
      { signalNameBn: "ফার্মগেট সিগন্যাল", signalNameEn: "Farmgate Signal", expectedWaitMin: "৩ – ৫ মিনিট", congestionLevel: "moderate", tipBn: "সরকারি বাসের অগ্রাধিকার সুবিধা থাকে।" },
      { signalNameBn: "মৎস্যভবন সিগন্যাল", signalNameEn: "Matsya Bhaban Signal", expectedWaitMin: "৩ – ৫ মিনিট", congestionLevel: "moderate", tipBn: "হাইকোর্ট ও কাকরাইল মোড়।" }
    ],
    serviceTypeBn: "এসি বাস",
    fareMinMaxBn: "২০ – ৬০ ৳",
    frequencyBn: "প্রতি ৮–১২ মিনিট",
    colorClass: "bg-red-700 text-white",
    studentHalfPass: true,
    eTicketAvailable: true,
    verified: true,
  },

  // 20. Winner Transport
  {
    id: "bus-winner",
    nameBn: "উইনার ট্রান্সপোর্ট",
    nameEn: "Winner Transport",
    originBn: "আজিমপুর বাসস্ট্যান্ড",
    destinationBn: "সাভার বাসস্ট্যান্ড",
    routeViaBn: "আজিমপুর ⇋ নিউমার্কেট ⇋ সায়েন্সল্যাব ⇋ কলাবাগান ⇋ আসাদগেট ⇋ শ্যামলী ⇋ কল্যাণপুর ⇋ গাবতলী ⇋ আমিনবাজার ⇋ হেমায়েতপুর ⇋ সাভার",
    stopsBn: [
      "আজিমপুর", "নিউমার্কেট", "সায়েন্সল্যাব", "কলাবাগান", "আসাদগেট", "শ্যামলী", 
      "গাবতলী", "আমিনবাজার", "হেমায়েতপুর", "সাভার বাসস্ট্যান্ড"
    ],
    signals: [
      { signalNameBn: "আমিনবাজার ব্রিজ সিগন্যাল", signalNameEn: "Aminbazar Bridge Signal", expectedWaitMin: "৫ – ৯ মিনিট", congestionLevel: "heavy", tipBn: "তুরাগ নদীর প্রবেশমুখ ও দূরপাল্লার ট্রাক।" },
      { signalNameBn: "হেমায়েতপুর মোড় সিগন্যাল", signalNameEn: "Hemayetpur Signal", expectedWaitMin: "৩ – ৬ মিনিট", congestionLevel: "moderate", tipBn: "শিল্পাঞ্চলের ক্রসিং।" }
    ],
    serviceTypeBn: "সিটিং সার্ভিস",
    fareMinMaxBn: "১০ – ৫০ ৳",
    frequencyBn: "প্রতি ৭–১০ মিনিট",
    colorClass: "bg-amber-800 text-white",
    studentHalfPass: true,
    eTicketAvailable: false,
    verified: true,
  },

  // 21. Labbaik Paribahan
  {
    id: "bus-labbaik",
    nameBn: "লাব্বাইক পরিবহন",
    nameEn: "Labbaik Paribahan",
    originBn: "সাভার / গাবতলী",
    destinationBn: "উত্তরা (আব্দুল্লাহপুর)",
    routeViaBn: "সাভার ⇋ গাবতলী ⇋ টেকনিক্যাল ⇋ মিরপুর ১ ⇋ মিরপুর ১০ ⇋ কালশী ⇋ ইসিবি ⇋ কুড়িল ⇋ বিমানবন্দর ⇋ আব্দুল্লাহপুর",
    stopsBn: [
      "সাভার", "গাবতলী", "টেকনিক্যাল", "মিরপুর ১", "মিরপুর ১০", "কালশী", 
      "ইসিবি চত্বর", "কুড়িল", "খিলক্ষেত", "বিমানবন্দর", "আজমপুর", "আব্দুল্লাহপুর"
    ],
    signals: [
      { signalNameBn: "টেকনিক্যাল সিগন্যাল", signalNameEn: "Technical Signal", expectedWaitMin: "৪ – ৭ মিনিট", congestionLevel: "heavy", tipBn: "গাবতলী সংযোগ।" },
      { signalNameBn: "কালশী মোড় সিগন্যাল", signalNameEn: "Kalshi Signal", expectedWaitMin: "২ – ৪ মিনিট", congestionLevel: "light", tipBn: "ফ্লাইওভার দিয়ে দ্রুত গমনাগমন।" }
    ],
    serviceTypeBn: "সিটিং সার্ভিস",
    fareMinMaxBn: "১৫ – ৬০ ৳",
    frequencyBn: "প্রতি ৭–১০ মিনিট",
    colorClass: "bg-violet-700 text-white",
    studentHalfPass: true,
    eTicketAvailable: true,
    verified: true,
  },

  // 22. Mirpur Metro Service
  {
    id: "bus-mirpur-metro",
    nameBn: "মিরপুর মেট্রো সার্ভিস",
    nameEn: "Mirpur Metro Service",
    originBn: "মিরপুর ১৪",
    destinationBn: "উত্তরা (হাউসবিল্ডিং)",
    routeViaBn: "মিরপুর ১৪ ⇋ মিরপুর ১০ ⇋ কালশী ⇋ ইসিবি চত্বর ⇋ কুড়িল বিশ্বরোড ⇋ খিলক্ষেত ⇋ কাওলা ⇋ বিমানবন্দর ⇋ জসিমউদ্দীন ⇋ হাউসবিল্ডিং",
    stopsBn: [
      "মিরপুর ১৪", "মিরপুর ১০", "কালশী", "ইসিবি চত্বর", "কুড়িল বিশ্বরোড", 
      "খিলক্ষেত", "বিমানবন্দর", "জসিমউদ্দীন", "আজমপুর", "হাউসবিল্ডিং"
    ],
    signals: [
      { signalNameBn: "কালশী ফ্লাইওভার মোড়", signalNameEn: "Kalshi Flyover", expectedWaitMin: "২ – ৪ মিনিট", congestionLevel: "light", tipBn: "সরাসরি ইসিবি সংযোগ।" },
      { signalNameBn: "বিমানবন্দর গোলচত্বর", signalNameEn: "Airport Roundabout", expectedWaitMin: "৩ – ৫ মিনিট", congestionLevel: "moderate", tipBn: "উত্তরা প্রবেশ পয়েন্ট।" }
    ],
    serviceTypeBn: "সিটিং সার্ভিস",
    fareMinMaxBn: "১০ – ৩৫ ৳",
    frequencyBn: "প্রতি ৫–৮ মিনিট",
    colorClass: "bg-cyan-700 text-white",
    studentHalfPass: true,
    eTicketAvailable: true,
    verified: true,
  },

  // 23. Ayat Paribahan
  {
    id: "bus-ayat",
    nameBn: "আয়াত পরিবহন",
    nameEn: "Ayat Paribahan",
    originBn: "চিটাগাং রোড / সাইনবোর্ড",
    destinationBn: "মোহাম্মদপুর (বসিলা)",
    routeViaBn: "চিটাগাং রোড ⇋ সাইনবোর্ড ⇋ যাত্রাবাড়ী ⇋ সায়েদাবাদ ⇋ গুলিস্তান ⇋ প্রেস ক্লাব ⇋ শাহবাগ ⇋ সায়েন্সল্যাব ⇋ ঝিগাতলা ⇋ শংকর ⇋ মোহাম্মদপুর ⇋ বসিলা",
    stopsBn: [
      "চিটাগাং রোড", "সাইনবোর্ড", "শনির আখড়া", "যাত্রাবাড়ী", "সায়েদাবাদ", "টিকাটুলী", 
      "গুলিস্তান", "প্রেস ক্লাব", "শাহবাগ", "বাটা সিগন্যাল", "সায়েন্সল্যাব", "ঝিগাতলা", 
      "ধানমন্ডি ১৫", "শংকর", "মোহাম্মদপুর বাসস্ট্যান্ড", "বসিলা"
    ],
    signals: [
      { signalNameBn: "যাত্রাবাড়ী মোড়", signalNameEn: "Jatrabari Signal", expectedWaitMin: "৪ – ৭ মিনিট", congestionLevel: "heavy", tipBn: "ফ্লাইওভারের মুখে ধীরগতি।" },
      { signalNameBn: "ঝিগাতলা চাররাস্তা", signalNameEn: "Jhigatola Signal", expectedWaitMin: "৩ – ৫ মিনিট", congestionLevel: "moderate", tipBn: "সীমান্ত স্কয়ার সংলগ্ন।" }
    ],
    serviceTypeBn: "সিটিং সার্ভিস",
    fareMinMaxBn: "১০ – ৫০ ৳",
    frequencyBn: "প্রতি ৬–৮ মিনিট",
    colorClass: "bg-emerald-600 text-white",
    studentHalfPass: true,
    eTicketAvailable: true,
    verified: true,
  },

  // 24. Akash Paribahan
  {
    id: "bus-akash",
    nameBn: "আকাশ পরিবহন",
    nameEn: "Akash Paribahan",
    originBn: "কদমতলী / বাবুবাজার",
    destinationBn: "গাজীপুর চৌরাস্তা",
    routeViaBn: "বাবুবাজার ⇋ গুলিস্তান ⇋ পল্টন ⇋ কাকরাইল ⇋ মালিবাগ ⇋ মগবাজার ⇋ মহাখালী ⇋ বিমানবন্দর ⇋ উত্তরা ⇋ টঙ্গী ⇋ গাজীপুর",
    stopsBn: [
      "কদমতলী", "বাবুবাজার ব্রিজ", "নয়ানবাজার", "গুলিস্তান", "পল্টন", "কাকরাইল", 
      "মালিবাগ", "মগবাজার", "মহাখালী", "কাকলী", "বিমানবন্দর", "উত্তরা আজমপুর", "টঙ্গী স্টেশন রোড", "গাজীপুর চৌরাস্তা"
    ],
    signals: [
      { signalNameBn: "বাবুবাজার ব্রিজ মুখ", signalNameEn: "Babubazar Signal", expectedWaitMin: "৫ – ৮ মিনিট", congestionLevel: "heavy", tipBn: "বুড়িগঙ্গা ব্রিজ জ্যাম।" },
      { signalNameBn: "টঙ্গী স্টেশন রোড", signalNameEn: "Tongi Signal", expectedWaitMin: "৪ – ৭ মিনিট", congestionLevel: "heavy", tipBn: "গাজীপুর প্রবেশ সংযোগ।" }
    ],
    serviceTypeBn: "সিটিং সার্ভিস",
    fareMinMaxBn: "১৫ – ৭৫ ৳",
    frequencyBn: "প্রতি ৭–১০ মিনিট",
    colorClass: "bg-sky-700 text-white",
    studentHalfPass: true,
    eTicketAvailable: false,
    verified: true,
  },

  // 25. Alif Paribahan (Rampura - Mirpur)
  {
    id: "bus-alif",
    nameBn: "আলিফ পরিবহন",
    nameEn: "Alif Paribahan",
    originBn: "মিরপুর ১ / ১০",
    destinationBn: "বনশ্রী / রামপুরা ব্রিজ",
    routeViaBn: "মিরপুর ১ ⇋ মিরপুর ১০ ⇋ কালশী ⇋ ইসিবি ⇋ কুড়িল বিশ্বরোড ⇋ নতুন বাজার ⇋ বাড্ডা ⇋ রামপুরা ব্রিজ ⇋ বনশ্রী",
    stopsBn: [
      "মিরপুর ১", "মিরপুর ২", "মিরপুর ১০", "কালশী", "ইসিবি চত্বর", "কুড়িল বিশ্বরোড", 
      "নতুন বাজার", "উত্তর বাড্ডা", "মধ্য বাড্ডা", "মেরুল বাড্ডা", "রামপুরা ব্রিজ", "বনশ্রী ফরাজি হাসপাতাল"
    ],
    signals: [
      { signalNameBn: "কালশী মোড়", signalNameEn: "Kalshi Signal", expectedWaitMin: "২ – ৪ মিনিট", congestionLevel: "light", tipBn: "ফ্লাইওভার রুট।" },
      { signalNameBn: "বাড্ডা লিংক রোড", signalNameEn: "Badda Signal", expectedWaitMin: "৪ – ৭ মিনিট", congestionLevel: "heavy", tipBn: "হাতিরঝিল প্রবেশ।" }
    ],
    serviceTypeBn: "সিটিং সার্ভিস",
    fareMinMaxBn: "১০ – ৪৫ ৳",
    frequencyBn: "প্রতি ৫–৮ মিনিট",
    colorClass: "bg-teal-700 text-white",
    studentHalfPass: true,
    eTicketAvailable: true,
    verified: true,
  },

  // 26. Tanjil Paribahan
  {
    id: "bus-tanjil",
    nameBn: "তানজিল পরিবহন",
    nameEn: "Tanjil Paribahan",
    originBn: "মিরপুর ১৪",
    destinationBn: "আজিমপুর (ইডেন কলেজ)",
    routeViaBn: "মিরপুর ১৪ ⇋ মিরপুর ১০ ⇋ টেকনিক্যাল ⇋ কল্যাণপুর ⇋ শ্যামলী ⇋ আসাদগেট ⇋ সায়েন্সল্যাব ⇋ নিউমার্কেট ⇋ আজিমপুর",
    stopsBn: [
      "মিরপুর ১৪", "মিরপুর ১০", "মিরপুর ১", "টেকনিক্যাল", "কল্যাণপুর", "শ্যামলী", 
      "আসাদগেট", "সোবহানবাগ", "সায়েন্সল্যাব", "নিউমার্কেট", "আজিমপুর"
    ],
    signals: [
      { signalNameBn: "শ্যামলী সিগন্যাল", signalNameEn: "Shyamoli Signal", expectedWaitMin: "৩ – ৫ মিনিট", congestionLevel: "moderate", tipBn: "রিং রোড ক্রসিং।" },
      { signalNameBn: "সায়েন্সল্যাব সিগন্যাল", signalNameEn: "Science Lab Signal", expectedWaitMin: "৪ – ৭ মিনিট", congestionLevel: "heavy", tipBn: "নিউমার্কেট যানজট।" }
    ],
    serviceTypeBn: "সিটিং সার্ভিস",
    fareMinMaxBn: "১০ – ৩৫ ৳",
    frequencyBn: "প্রতি ৫–৭ মিনিট",
    colorClass: "bg-indigo-700 text-white",
    studentHalfPass: true,
    eTicketAvailable: true,
    verified: true,
  },

  // 27. Bahon Paribahan
  {
    id: "bus-bahon",
    nameBn: "বাহন পরিবহন",
    nameEn: "Bahon Paribahan",
    originBn: "মিরপুর ১২",
    destinationBn: "সায়েদাবাদ / যাত্রাবাড়ী",
    routeViaBn: "মিরপুর ১২ ⇋ মিরপুর ১০ ⇋ কাজীপাড়া ⇋ শেওড়াপাড়া ⇋ ফার্মগেট ⇋ শাহবাগ ⇋ কাকরাইল ⇋ মতিঝিল ⇋ সায়েদাবাদ",
    stopsBn: [
      "মিরপুর ১২", "মিরপুর ১০", "কাজীপাড়া", "শেওড়াপাড়া", "ফার্মগেট", 
      "শাহবাগ", "কাকরাইল", "ফকিরাপুল", "মতিঝিল শাপলা চত্বর", "সায়েদাবাদ"
    ],
    signals: [
      { signalNameBn: "ফার্মগেট সিগন্যাল", signalNameEn: "Farmgate Signal", expectedWaitMin: "৪ – ৬ মিনিট", congestionLevel: "heavy", tipBn: "মেট্রোরেল স্টেশন।" },
      { signalNameBn: "কাকরাইল মোড়", signalNameEn: "Kakrail Signal", expectedWaitMin: "৩ – ৫ মিনিট", congestionLevel: "moderate", tipBn: "রাজমণি মোড়।" }
    ],
    serviceTypeBn: "সিটিং সার্ভিস",
    fareMinMaxBn: "১০ – ৪৫ ৳",
    frequencyBn: "প্রতি ৬–৮ মিনিট",
    colorClass: "bg-amber-600 text-white",
    studentHalfPass: true,
    eTicketAvailable: false,
    verified: true,
  },

  // 28. Probhati Banasree Paribahan
  {
    id: "bus-probhati",
    nameBn: "প্রভাতী বনশ্রী পরিবহন",
    nameEn: "Probhati Banasree Paribahan",
    originBn: "ডেমরা স্টাফ কোয়ার্টার",
    destinationBn: "গাবতলী বাস টার্মিনাল",
    routeViaBn: "ডেমরা ⇋ রামপুরা ⇋ হাতিরঝিল লিংক ⇋ ফার্মগেট ⇋ আসাদগেট ⇋ শ্যামলী ⇋ কল্যাণপুর ⇋ টেকনিক্যাল ⇋ গাবতলী",
    stopsBn: [
      "ডেমরা স্টাফ কোয়ার্টার", "বনশ্রী", "রামপুরা ব্রিজ", "হাতিরঝিল", "বিজয় সরণি", 
      "ফার্মগেট", "আসাদগেট", "শ্যামলী", "কল্যাণপুর", "টেকনিক্যাল", "গাবতলী"
    ],
    signals: [
      { signalNameBn: "রামপুরা ব্রিজ সিগন্যাল", signalNameEn: "Rampura Bridge", expectedWaitMin: "৪ – ৭ মিনিট", congestionLevel: "heavy", tipBn: "হাতিরঝিল মুখ।" },
      { signalNameBn: "টেকনিক্যাল মোড়", signalNameEn: "Technical More", expectedWaitMin: "৪ – ৮ মিনিট", congestionLevel: "heavy", tipBn: "গাবতলী সংযোগ।" }
    ],
    serviceTypeBn: "সিটিং সার্ভিস",
    fareMinMaxBn: "১০ – ৫০ ৳",
    frequencyBn: "প্রতি ৭–১০ মিনিট",
    colorClass: "bg-red-600 text-white",
    studentHalfPass: true,
    eTicketAvailable: true,
    verified: true,
  },

  // 29. Midway Paribahan
  {
    id: "bus-midway",
    nameBn: "মিডওয়ে পরিবহন",
    nameEn: "Midway Paribahan",
    originBn: "মোহাম্মদপুর বাসস্ট্যান্ড",
    destinationBn: "মতিঝিল (শাপলা চত্বর)",
    routeViaBn: "মোহাম্মদপুর ⇋ শংকর ⇋ ধানমন্ডি ২৭ ⇋ রাসেল স্কয়ার ⇋ পান্থপথ ⇋ বাংলামোটর ⇋ মগবাজার ⇋ কাকরাইল ⇋ মতিঝিল",
    stopsBn: [
      "মোহাম্মদপুর", "শংকর", "ধানমন্ডি ২৭", "রাসেল স্কয়ার", "পান্থপথ স্কয়ার হাসপাতাল", 
      "বাংলামোটর", "মগবাজার", "কাকরাইল", "পল্টন", "মতিঝিল"
    ],
    signals: [
      { signalNameBn: "পান্থপথ মোড়", signalNameEn: "Panthapath Signal", expectedWaitMin: "৩ – ৫ মিনিট", congestionLevel: "moderate", tipBn: "বসুন্ধরা সিটি জংশন।" },
      { signalNameBn: "বাংলামোটর মোড়", signalNameEn: "Banglamotor Signal", expectedWaitMin: "৪ – ৭ মিনিট", congestionLevel: "heavy", tipBn: "ভিআইপি রোড মোড়।" }
    ],
    serviceTypeBn: "সিটিং সার্ভিস",
    fareMinMaxBn: "১০ – ৩৫ ৳",
    frequencyBn: "প্রতি ৫–৮ মিনিট",
    colorClass: "bg-purple-700 text-white",
    studentHalfPass: true,
    eTicketAvailable: true,
    verified: true,
  },

  // 30. Ajmiri Glory Paribahan
  {
    id: "bus-ajmiri-glory",
    nameBn: "আজমিরী গ্লোরি",
    nameEn: "Ajmiri Glory Paribahan",
    originBn: "সদরঘাট নদীবন্দর",
    destinationBn: "চন্দ্রা (গাজীপুর)",
    routeViaBn: "সদরঘাট ⇋ রায়সাহেব বাজার ⇋ গুলিস্তান ⇋ শাহবাগ ⇋ ফার্মগেট ⇋ মহাখালী ⇋ বিমানবন্দর ⇋ উত্তরা ⇋ বাইপাইল ⇋ চন্দ্রা",
    stopsBn: [
      "সদরঘাট", "রায়সাহেব বাজার", "গুলিস্তান", "শাহবাগ", "ফার্মগেট", "মহাখালী", 
      "বিমানবন্দর", "উত্তরা আজমপুর", "আব্দুল্লাহপুর", "আশুলিয়া", "বাইপাইল", "চন্দ্রা মোড়"
    ],
    signals: [
      { signalNameBn: "রায়সাহেব বাজার সিগন্যাল", signalNameEn: "Rayshaheb Bazar", expectedWaitMin: "৫ – ৯ মিনিট", congestionLevel: "heavy", tipBn: "পুরান ঢাকা।" },
      { signalNameBn: "আব্দুল্লাহপুর মোড়", signalNameEn: "Abdullahpur", expectedWaitMin: "৪ – ৭ মিনিট", congestionLevel: "heavy", tipBn: "আশুলিয়া সংযোগ।" }
    ],
    serviceTypeBn: "সিটিং সার্ভিস",
    fareMinMaxBn: "১৫ – ১০০ ৳",
    frequencyBn: "প্রতি ৮–১২ মিনিট",
    colorClass: "bg-blue-900 text-white",
    studentHalfPass: true,
    eTicketAvailable: true,
    verified: true,
  },

  // 31. Rajdhani Super Paribahan
  {
    id: "bus-rajdhani-super",
    nameBn: "রাজধানী সুপার পরিবহন",
    nameEn: "Rajdhani Super Paribahan",
    originBn: "ডেমরা স্টাফ কোয়ার্টার",
    destinationBn: "গাবতলী বাস টার্মিনাল",
    routeViaBn: "ডেমরা ⇋ সায়েদাবাদ ⇋ মতিঝিল ⇋ শাহবাগ ⇋ ফার্মগেট ⇋ আসাদগেট ⇋ শ্যামলী ⇋ কল্যাণপুর ⇋ গাবতলী",
    stopsBn: [
      "ডেমরা", "যাত্রাবাড়ী", "সায়েদাবাদ", "মতিঝিল", "শাহবাগ", "ফার্মগেট", 
      "আসাদগেট", "শ্যামলী", "কল্যাণপুর", "গাবতলী"
    ],
    signals: [
      { signalNameBn: "সায়েদাবাদ সিগন্যাল", signalNameEn: "Sayedabad Signal", expectedWaitMin: "৪ – ৭ মিনিট", congestionLevel: "heavy", tipBn: "টার্মিনাল মুখ।" },
      { signalNameBn: "শ্যামলী সিগন্যাল", signalNameEn: "Shyamoli Signal", expectedWaitMin: "৩ – ৫ মিনিট", congestionLevel: "moderate", tipBn: "মিরপুর রোড।" }
    ],
    serviceTypeBn: "সিটিং সার্ভিস",
    fareMinMaxBn: "১০ – ৫০ ৳",
    frequencyBn: "প্রতি ৭–১০ মিনিট",
    colorClass: "bg-rose-800 text-white",
    studentHalfPass: true,
    eTicketAvailable: false,
    verified: true,
  },

  // 32. Basumati Transport
  {
    id: "bus-basumati",
    nameBn: "বসুমতি ট্রান্সপোর্ট",
    nameEn: "Basumati Transport",
    originBn: "গাবতলী বাস টার্মিনাল",
    destinationBn: "গাজীপুর চৌরাস্তা",
    routeViaBn: "গাবতলী ⇋ টেকনিক্যাল ⇋ মিরপুর ১ ⇋ মিরপুর ১০ ⇋ কালশী ⇋ কুড়িল ⇋ বিমানবন্দর ⇋ উত্তরা ⇋ টঙ্গী ⇋ গাজীপুর",
    stopsBn: [
      "গাবতলী", "টেকনিক্যাল", "মিরপুর ১", "মিরপুর ১০", "কালশী", "ইসিবি চত্বর", 
      "কুড়িল বিশ্বরোড", "বিমানবন্দর", "উত্তরা আজমপুর", "টঙ্গী", "বোর্ডবাজার", "গাজীপুর চৌরাস্তা"
    ],
    signals: [
      { signalNameBn: "মিরপুর ১০ গোলচত্বর", signalNameEn: "Mirpur 10 Circle", expectedWaitMin: "৪ – ৭ মিনিট", congestionLevel: "heavy", tipBn: "মেট্রোরেল স্টেশন সংলগ্ন।" },
      { signalNameBn: "টঙ্গী ব্রিজ মোড়", signalNameEn: "Tongi Bridge Signal", expectedWaitMin: "৪ – ৮ মিনিট", congestionLevel: "heavy", tipBn: "গাজীপুর প্রবেশ।" }
    ],
    serviceTypeBn: "সিটিং সার্ভিস",
    fareMinMaxBn: "১৫ – ৬০ ৳",
    frequencyBn: "প্রতি ৫–৮ মিনিট",
    colorClass: "bg-emerald-700 text-white",
    studentHalfPass: true,
    eTicketAvailable: true,
    verified: true,
  },

  // 33. Swajan Paribahan
  {
    id: "bus-swajan",
    nameBn: "স্বজন পরিবহন",
    nameEn: "Swajan Paribahan",
    originBn: "মোহাম্মদপুর বাসস্ট্যান্ড",
    destinationBn: "খিলগাঁও রেলগেট",
    routeViaBn: "মোহাম্মদপুর ⇋ আসাদগেট ⇋ ফার্মগেট ⇋ বাংলামোটর ⇋ মগবাজার ⇋ মৌচাক ⇋ মালিবাগ ⇋ খিলগাঁও",
    stopsBn: [
      "মোহাম্মদপুর", "আসাদগেট", "খামারবাড়ি", "ফার্মগেট", "বাংলামোটর", 
      "মগবাজার", "মৌচাক", "মালিবাগ রেলগেট", "খিলগাঁও ফ্লাইওভার মুখ"
    ],
    signals: [
      { signalNameBn: "খামারবাড়ি মোড়", signalNameEn: "Khamarbari Signal", expectedWaitMin: "৩ – ৫ মিনিট", congestionLevel: "moderate", tipBn: "সংসদ ভবন এলাকা।" },
      { signalNameBn: "মৌচাক ক্রসিং", signalNameEn: "Mouchak Crossing", expectedWaitMin: "৪ – ৬ মিনিট", congestionLevel: "heavy", tipBn: "ফ্লাইওভারের নিচে জটলা।" }
    ],
    serviceTypeBn: "সিটিং সার্ভিস",
    fareMinMaxBn: "১০ – ৩৫ ৳",
    frequencyBn: "প্রতি ৫–৭ মিনিট",
    colorClass: "bg-teal-600 text-white",
    studentHalfPass: true,
    eTicketAvailable: false,
    verified: true,
  },

  // 34. Dewan Paribahan (Azimpur - Tongi)
  {
    id: "bus-dewan",
    nameBn: "দেওয়ান পরিবহন",
    nameEn: "Dewan Paribahan",
    originBn: "আজিমপুর বাসস্ট্যান্ড",
    destinationBn: "টঙ্গী ব্রিজ / চেরাগআলী",
    routeViaBn: "আজিমপুর ⇋ নিউমার্কেট ⇋ সায়েন্সল্যাব ⇋ ফার্মগেট ⇋ মহাখালী ⇋ বিমানবন্দর ⇋ উত্তরা ⇋ আব্দুল্লাহপুর ⇋ টঙ্গী",
    stopsBn: [
      "আজিমপুর", "নিউমার্কেট", "সায়েন্সল্যাব", "ফার্মগেট", "মহাখালী আমতলী", 
      "কাকলী", "বিমানবন্দর", "জসিমউদ্দীন", "আজমপুর", "আব্দুল্লাহপুর", "টঙ্গী চেরাগআলী"
    ],
    signals: [
      { signalNameBn: "ফার্মগেট সিগন্যাল", signalNameEn: "Farmgate Signal", expectedWaitMin: "৪ – ৭ মিনিট", congestionLevel: "heavy", tipBn: "ভিআইপি ট্রাফিক।" },
      { signalNameBn: "আব্দুল্লাহপুর সিগন্যাল", signalNameEn: "Abdullahpur Signal", expectedWaitMin: "৪ – ৬ মিনিট", congestionLevel: "heavy", tipBn: "টঙ্গী সীমানা।" }
    ],
    serviceTypeBn: "সিটিং সার্ভিস",
    fareMinMaxBn: "১০ – ৬০ ৳",
    frequencyBn: "প্রতি ৫–৮ মিনিট",
    colorClass: "bg-blue-600 text-white",
    studentHalfPass: true,
    eTicketAvailable: true,
    verified: true,
  },

  // 35. Dishari Paribahan
  {
    id: "bus-dishari",
    nameBn: "দিশারী পরিবহন",
    nameEn: "Dishari Paribahan",
    originBn: "চিটাগাং রোড / শনির আখড়া",
    destinationBn: "গাবতলী বাস টার্মিনাল",
    routeViaBn: "চিটাগাং রোড ⇋ সাইনবোর্ড ⇋ যাত্রাবাড়ী ⇋ গুলিস্তান ⇋ পল্টন ⇋ শাহবাগ ⇋ ফার্মগেট ⇋ শ্যামলী ⇋ গাবতলী",
    stopsBn: [
      "চিটাগাং রোড", "সাইনবোর্ড", "যাত্রাবাড়ী", "গুলিস্তান", "পল্টন", "শাহবাগ", 
      "ফার্মগেট", "আসাদগেট", "শ্যামলী", "কল্যাণপুর", "টেকনিক্যাল", "গাবতলী"
    ],
    signals: [
      { signalNameBn: "গুলিস্তান মোড়", signalNameEn: "Gulistan Signal", expectedWaitMin: "৪ – ৮ মিনিট", congestionLevel: "heavy", tipBn: "মেয়র হানিফ ফ্লাইওভার মুখ।" },
      { signalNameBn: "কল্যাণপুর মোড়", signalNameEn: "Kalyanpur Signal", expectedWaitMin: "৩ – ৫ মিনিট", congestionLevel: "moderate", tipBn: "দূরপাল্লার বাস জটলা।" }
    ],
    serviceTypeBn: "সিটিং সার্ভিস",
    fareMinMaxBn: "১০ – ৫৫ ৳",
    frequencyBn: "প্রতি ৬–৮ মিনিট",
    colorClass: "bg-amber-700 text-white",
    studentHalfPass: true,
    eTicketAvailable: true,
    verified: true,
  },

  // 36. Champion Paribahan
  {
    id: "bus-champion",
    nameBn: "চ্যাম্পিয়ন পরিবহন",
    nameEn: "Champion Paribahan",
    originBn: "মিরপুর ১২",
    destinationBn: "সায়েদাবাদ / পোস্তগোলা",
    routeViaBn: "মিরপুর ১২ ⇋ মিরপুর ১০ ⇋ শেওড়াপাড়া ⇋ ফার্মগেট ⇋ শাহবাগ ⇋ প্রেস ক্লাব ⇋ মতিঝিল ⇋ সায়েদাবাদ ⇋ পোস্তগোলা",
    stopsBn: [
      "মিরপুর ১২", "মিরপুর ১০", "শেওড়াপাড়া", "ফার্মগেট", "শাহবাগ", 
      "প্রেস ক্লাব", "পল্টন", "মতিঝিল", "সায়েদাবাদ", "ধোলাইপাড়", "পোস্তগোলা"
    ],
    signals: [
      { signalNameBn: "ফার্মগেট মোড়", signalNameEn: "Farmgate Signal", expectedWaitMin: "৪ – ৬ মিনিট", congestionLevel: "heavy", tipBn: "মেট্রো ক্রসিং।" },
      { signalNameBn: "সায়েদাবাদ মোড়", signalNameEn: "Sayedabad Signal", expectedWaitMin: "৩ – ৬ মিনিট", congestionLevel: "heavy", tipBn: "যাত্রাবাড়ী ফ্লাইওভার সংযোগ।" }
    ],
    serviceTypeBn: "সিটিং সার্ভিস",
    fareMinMaxBn: "১০ – ৫০ ৳",
    frequencyBn: "প্রতি ৫–৮ মিনিট",
    colorClass: "bg-green-700 text-white",
    studentHalfPass: true,
    eTicketAvailable: false,
    verified: true,
  },

  // 37. Mohammadi Paribahan
  {
    id: "bus-mohammadi",
    nameBn: "মোহাম্মদী পরিবহন",
    nameEn: "Mohammadi Paribahan",
    originBn: "মোহাম্মদপুর বাসস্ট্যান্ড",
    destinationBn: "আব্দুল্লাহপুর (উত্তরা)",
    routeViaBn: "মোহাম্মদপুর ⇋ শ্যামলী ⇋ টেকনিক্যাল ⇋ মিরপুর ১ ⇋ মিরপুর ১০ ⇋ কালশী ⇋ কুড়িল ⇋ বিমানবন্দর ⇋ আব্দুল্লাহপুর",
    stopsBn: [
      "মোহাম্মদপুর", "শ্যামলী", "টেকনিক্যাল", "মিরপুর ১", "মিরপুর ১০", 
      "কালশী", "কুড়িল বিশ্বরোড", "বিমানবন্দর", "আজমপুর", "আব্দুল্লাহপুর"
    ],
    signals: [
      { signalNameBn: "মিরপুর ১ চত্বর", signalNameEn: "Mirpur 1 Signal", expectedWaitMin: "৩ – ৫ মিনিট", congestionLevel: "moderate", tipBn: "সনি সিনেমা হল মোড়।" },
      { signalNameBn: "কুড়িল বিশ্বরোড", signalNameEn: "Kuril Signal", expectedWaitMin: "৩ – ৬ মিনিট", congestionLevel: "moderate", tipBn: "এয়ারপোর্ট রোড।" }
    ],
    serviceTypeBn: "সিটিং সার্ভিস",
    fareMinMaxBn: "১০ – ৪৫ ৳",
    frequencyBn: "প্রতি ৬–৮ মিনিট",
    colorClass: "bg-indigo-800 text-white",
    studentHalfPass: true,
    eTicketAvailable: true,
    verified: true,
  },

  // 38. Asmani Paribahan
  {
    id: "bus-asmani",
    nameBn: "আসমনি পরিবহন",
    nameEn: "Asmani Paribahan",
    originBn: "মদনপুর / চিটাগাং রোড",
    destinationBn: "গাবতলী বাস টার্মিনাল",
    routeViaBn: "মদনপুর ⇋ কাঁচপুর ⇋ সাইনবোর্ড ⇋ যাত্রাবাড়ী ⇋ সায়েদাবাদ ⇋ গুলিস্তান ⇋ শাহবাগ ⇋ ফার্মগেট ⇋ শ্যামলী ⇋ গাবতলী",
    stopsBn: [
      "মদনপুর", "কাঁচপুর ব্রিজ", "সাইনবোর্ড", "যাত্রাবাড়ী", "সায়েদাবাদ", "গুলিস্তান", 
      "শাহবাগ", "ফার্মগেট", "শ্যামলী", "কল্যাণপুর", "গাবতলী"
    ],
    signals: [
      { signalNameBn: "কাঁচপুর ব্রিজ মোড়", signalNameEn: "Kanchpur Signal", expectedWaitMin: "৪ – ৮ মিনিট", congestionLevel: "heavy", tipBn: "ঢাকা-চট্টগ্রাম হাইওয়ে।" },
      { signalNameBn: "যাত্রাবাড়ী মোড়", signalNameEn: "Jatrabari Signal", expectedWaitMin: "৪ – ৭ মিনিট", congestionLevel: "heavy", tipBn: "ফ্লাইওভার জংশন।" }
    ],
    serviceTypeBn: "সিটিং সার্ভিস",
    fareMinMaxBn: "১৫ – ৬০ ৳",
    frequencyBn: "প্রতি ৮–১২ মিনিট",
    colorClass: "bg-sky-800 text-white",
    studentHalfPass: true,
    eTicketAvailable: false,
    verified: true,
  },

  // 39. Green Anabil Paribahan
  {
    id: "bus-green-anabil",
    nameBn: "গ্রিন অনাবিল পরিবহন",
    nameEn: "Green Anabil Paribahan",
    originBn: "চিটাগাং রোড / সাইনবোর্ড",
    destinationBn: "গাজীপুর চৌরাস্তা",
    routeViaBn: "সাইনবোর্ড ⇋ রামপুরা ⇋ নতুন বাজার ⇋ কুড়িল ⇋ বিমানবন্দর ⇋ উত্তরা ⇋ টঙ্গী ⇋ বোর্ডবাজার ⇋ গাজীপুর",
    stopsBn: [
      "সাইনবোর্ড", "যাত্রাবাড়ী", "রামপুরা ব্রিজ", "বাড্ডা", "নতুন বাজার", 
      "কুড়িল", "বিমানবন্দর", "উত্তরা আজমপুর", "টঙ্গী", "বোর্ডবাজার", "গাজীপুর চৌরাস্তা"
    ],
    signals: [
      { signalNameBn: "বাড্ডা ইউটার্ন", signalNameEn: "Badda U-Turn", expectedWaitMin: "৩ – ৫ মিনিট", congestionLevel: "moderate", tipBn: "প্রগতি সরণি।" },
      { signalNameBn: "বোর্ডবাজার মোড়", signalNameEn: "Board Bazar Signal", expectedWaitMin: "৩ – ৬ মিনিট", congestionLevel: "heavy", tipBn: "গাজীপুর মহাসড়ক।" }
    ],
    serviceTypeBn: "সিটিং সার্ভিস",
    fareMinMaxBn: "১৫ – ৮০ ৳",
    frequencyBn: "প্রতি ৭–১০ মিনিট",
    colorClass: "bg-emerald-800 text-white",
    studentHalfPass: true,
    eTicketAvailable: true,
    verified: true,
  },

  // 40. Konok Paribahan
  {
    id: "bus-konok",
    nameBn: "কনক পরিবহন",
    nameEn: "Konok Paribahan",
    originBn: "মিরপুর ১",
    destinationBn: "মতিঝিল (শাপলা চত্বর)",
    routeViaBn: "মিরপুর ১ ⇋ টেকনিক্যাল ⇋ শ্যামলী ⇋ আসাদগেট ⇋ ফার্মগেট ⇋ শাহবাগ ⇋ প্রেস ক্লাব ⇋ পল্টন ⇋ মতিঝিল",
    stopsBn: [
      "মিরপুর ১", "টেকনিক্যাল", "শ্যামলী", "আসাদগেট", "ফার্মগেট", 
      "শাহবাগ", "প্রেস ক্লাব", "পল্টন", "মতিঝিল"
    ],
    signals: [
      { signalNameBn: "টেকনিক্যাল মোড়", signalNameEn: "Technical Signal", expectedWaitMin: "৩ – ৬ মিনিট", congestionLevel: "moderate", tipBn: "মিরপুর রোড।" },
      { signalNameBn: "শাহবাগ মোড়", signalNameEn: "Shahbagh Signal", expectedWaitMin: "৪ – ৭ মিনিট", congestionLevel: "heavy", tipBn: "বিশ্ববিদ্যালয় এলাকা।" }
    ],
    serviceTypeBn: "সিটিং সার্ভিস",
    fareMinMaxBn: "১০ – ৩৫ ৳",
    frequencyBn: "প্রতি ৫–৮ মিনিট",
    colorClass: "bg-cyan-800 text-white",
    studentHalfPass: true,
    eTicketAvailable: true,
    verified: true,
  },

  // 41. Suprobhat Paribahan
  {
    id: "bus-suprobhat",
    nameBn: "সুপ্রভাত পরিবহন",
    nameEn: "Suprobhat Paribahan",
    originBn: "সদরঘাট নদীবন্দর",
    destinationBn: "উত্তরা (দিয়াবাড়ী)",
    routeViaBn: "সদরঘাট ⇋ গুলিস্তান ⇋ মালিবাগ ⇋ রামপুরা ⇋ বাড্ডা ⇋ নতুন বাজার ⇋ কুড়িল ⇋ বিমানবন্দর ⇋ উত্তরা ⇋ দিয়াবাড়ী",
    stopsBn: [
      "সদরঘাট", "নবাবপুর", "গুলিস্তান", "মালিবাগ", "রামপুরা ব্রিজ", 
      "বাড্ডা", "নতুন বাজার", "কুড়িল", "বিমানবন্দর", "উত্তরা আজমপুর", "দিয়াবাড়ী"
    ],
    signals: [
      { signalNameBn: "নবাবপুর রোড", signalNameEn: "Nawabpur Signal", expectedWaitMin: "৪ – ৮ মিনিট", congestionLevel: "heavy", tipBn: "পুরান ঢাকা পাইকারি বাজার।" },
      { signalNameBn: "রামপুরা টিভি সেন্টার", signalNameEn: "Rampura BTV", expectedWaitMin: "৩ – ৫ মিনিট", congestionLevel: "moderate", tipBn: "প্রগতি সরণি।" }
    ],
    serviceTypeBn: "সিটিং সার্ভিস",
    fareMinMaxBn: "১০ – ৫৫ ৳",
    frequencyBn: "প্রতি ৬–৮ মিনিট",
    colorClass: "bg-teal-800 text-white",
    studentHalfPass: true,
    eTicketAvailable: true,
    verified: true,
  },

  // 42. Nur-e-Makka Paribahan
  {
    id: "bus-nuremakka",
    nameBn: "নূরে মক্কা পরিবহন",
    nameEn: "Nur-e-Makka Paribahan",
    originBn: "বাবুবাজার ব্রিজ / কদমতলী",
    destinationBn: "টঙ্গী চেরাগআলী",
    routeViaBn: "বাবুবাজার ⇋ নয়াবাজার ⇋ গুলিস্তান ⇋ পল্টন ⇋ কাকরাইল ⇋ মগবাজার ⇋ সাতরাস্তা ⇋ মহাখালী ⇋ বিমানবন্দর ⇋ টঙ্গী",
    stopsBn: [
      "বাবুবাজার", "নয়াবাজার", "গুলিস্তান", "পল্টন", "কাকরাইল", 
      "মগবাজার", "সাতরাস্তা", "মহাখালী", "বিমানবন্দর", "উত্তরা", "টঙ্গী চেরাগআলী"
    ],
    signals: [
      { signalNameBn: "নয়াবাজার মোড়", signalNameEn: "Nayabazar Signal", expectedWaitMin: "৪ – ৭ মিনিট", congestionLevel: "heavy", tipBn: "বুড়িগঙ্গা জংশন।" },
      { signalNameBn: "সাতরাস্তা মোড়", signalNameEn: "Satrasta Signal", expectedWaitMin: "৩ – ৫ মিনিট", congestionLevel: "moderate", tipBn: "তেজগাঁও শিল্পাঞ্চল।" }
    ],
    serviceTypeBn: "সিটিং সার্ভিস",
    fareMinMaxBn: "১০ – ৬৫ ৳",
    frequencyBn: "প্রতি ৭–১০ মিনিট",
    colorClass: "bg-blue-700 text-white",
    studentHalfPass: true,
    eTicketAvailable: false,
    verified: true,
  },

  // 43. Welcome Paribahan
  {
    id: "bus-welcome",
    nameBn: "ওয়েলকাম পরিবহন",
    nameEn: "Welcome Paribahan",
    originBn: "সাভার বাসস্ট্যান্ড",
    destinationBn: "সায়েদাবাদ / যাত্রাবাড়ী",
    routeViaBn: "সাভার ⇋ হেমায়েতপুর ⇋ গাবতলী ⇋ শ্যামলী ⇋ আসাদগেট ⇋ ফার্মগেট ⇋ শাহবাগ ⇋ পল্টন ⇋ মতিঝিল ⇋ সায়েদাবাদ",
    stopsBn: [
      "সাভার", "হেমায়েতপুর", "আমিনবাজার", "গাবতলী", "শ্যামলী", 
      "আসাদগেট", "ফার্মগেট", "শাহবাগ", "পল্টন", "মতিঝিল", "সায়েদাবাদ"
    ],
    signals: [
      { signalNameBn: "আমিনবাজার ব্রিজ", signalNameEn: "Aminbazar Signal", expectedWaitMin: "৪ – ৮ মিনিট", congestionLevel: "heavy", tipBn: "সাভার ঢাকা সীমানা।" },
      { signalNameBn: "ফার্মগেট মোড়", signalNameEn: "Farmgate Signal", expectedWaitMin: "৪ – ৬ মিনিট", congestionLevel: "heavy", tipBn: "মেট্রোরেল স্টেশন।" }
    ],
    serviceTypeBn: "সিটিং সার্ভিস",
    fareMinMaxBn: "১৫ – ৬০ ৳",
    frequencyBn: "প্রতি ৬–৯ মিনিট",
    colorClass: "bg-red-700 text-white",
    studentHalfPass: true,
    eTicketAvailable: true,
    verified: true,
  },

  // 44. New Vision Paribahan
  {
    id: "bus-newvision",
    nameBn: "নিউ ভিশন পরিবহন",
    nameEn: "New Vision Paribahan",
    originBn: "মিরপুর চিড়িয়াখানা / মিরপুর ১",
    destinationBn: "মতিঝিল (শাপলা চত্বর)",
    routeViaBn: "মিরপুর ১ ⇋ টেকনিক্যাল ⇋ কল্যাণপুর ⇋ শ্যামলী ⇋ আসাদগেট ⇋ ফার্মগেট ⇋ কাওরান বাজার ⇋ শাহবাগ ⇋ পল্টন ⇋ মতিঝিল",
    stopsBn: [
      "মিরপুর ১", "টেকনিক্যাল", "কল্যাণপুর", "শ্যামলী", "আসাদগেট", 
      "ফার্মগেট", "কাওরান বাজার", "শাহবাগ", "মৎস্যভবন", "পল্টন", "মতিঝিল"
    ],
    signals: [
      { signalNameBn: "আসাদগেট মোড়", signalNameEn: "Asad Gate Signal", expectedWaitMin: "৩ – ৫ মিনিট", congestionLevel: "moderate", tipBn: "মানিক মিয়া এভিনিউ।" },
      { signalNameBn: "পল্টন মোড়", signalNameEn: "Paltan Signal", expectedWaitMin: "৩ – ৬ মিনিট", congestionLevel: "moderate", tipBn: "স্টেডিয়াম সংলগ্ন।" }
    ],
    serviceTypeBn: "সিটিং সার্ভিস",
    fareMinMaxBn: "১০ – ৩৫ ৳",
    frequencyBn: "প্রতি ৫–৭ মিনিট",
    colorClass: "bg-indigo-700 text-white",
    studentHalfPass: true,
    eTicketAvailable: true,
    verified: true,
  },

  // 45. Transilva Paribahan
  {
    id: "bus-transilva",
    nameBn: "ট্রান্সিলভা পরিবহন",
    nameEn: "Transilva Paribahan",
    originBn: "মিরপুর ১",
    destinationBn: "যাত্রাবাড়ী / চিটাগাং রোড",
    routeViaBn: "মিরপুর ১ ⇋ টেকনিক্যাল ⇋ শ্যামলী ⇋ সায়েন্সল্যাব ⇋ শাহবাগ ⇋ পল্টন ⇋ মতিঝিল ⇋ সায়েদাবাদ ⇋ যাত্রাবাড়ী",
    stopsBn: [
      "মিরপুর ১", "টেকনিক্যাল", "শ্যামলী", "সায়েন্সল্যাব", "শাহবাগ", 
      "প্রেস ক্লাব", "পল্টন", "মতিঝিল", "সায়েদাবাদ", "যাত্রাবাড়ী"
    ],
    signals: [
      { signalNameBn: "সায়েন্সল্যাব সিগন্যাল", signalNameEn: "Science Lab Signal", expectedWaitMin: "৪ – ৭ মিনিট", congestionLevel: "heavy", tipBn: "নিউমার্কেট ট্রাফিক।" },
      { signalNameBn: "মতিঝিল শাপলা চত্বর", signalNameEn: "Shapla Chattar", expectedWaitMin: "৩ – ৫ মিনিট", congestionLevel: "moderate", tipBn: "ব্যাংক পাড়া।" }
    ],
    serviceTypeBn: "সিটিং সার্ভিস",
    fareMinMaxBn: "১০ – ৪৫ ৳",
    frequencyBn: "প্রতি ৬–৮ মিনিট",
    colorClass: "bg-purple-800 text-white",
    studentHalfPass: true,
    eTicketAvailable: true,
    verified: true,
  },

  // 46. Dreamland Paribahan
  {
    id: "bus-dreamland",
    nameBn: "ড্রিমল্যান্ড পরিবহন",
    nameEn: "Dreamland Paribahan",
    originBn: "গাবতলী বাস টার্মিনাল",
    destinationBn: "সায়েদাবাদ / পোস্তগোলা",
    routeViaBn: "গাবতলী ⇋ টেকনিক্যাল ⇋ শ্যামলী ⇋ ফার্মগেট ⇋ কাওরান বাজার ⇋ বাংলামোটর ⇋ মগবাজার ⇋ মালিবাগ ⇋ কমলাপুর ⇋ সায়েদাবাদ",
    stopsBn: [
      "গাবতলী", "টেকনিক্যাল", "শ্যামলী", "ফার্মগেট", "কাওরান বাজার", 
      "বাংলামোটর", "মগবাজার", "মৌচাক", "কমলাপুর রেলস্টেশন", "সায়েদাবাদ"
    ],
    signals: [
      { signalNameBn: "মগবাজার ফ্লাইওভার মোড়", signalNameEn: "Mogbazar Signal", expectedWaitMin: "৪ – ৬ মিনিট", congestionLevel: "heavy", tipBn: "ইস্কাটন ক্রসিং।" },
      { signalNameBn: "কমলাপুর রেলগেট মোড়", signalNameEn: "Kamlapur Railgate", expectedWaitMin: "৪ – ৭ মিনিট", congestionLevel: "heavy", tipBn: "ট্রেন চলাচল।" }
    ],
    serviceTypeBn: "সিটিং সার্ভিস",
    fareMinMaxBn: "১০ – ৪০ ৳",
    frequencyBn: "প্রতি ৭–১০ মিনিট",
    colorClass: "bg-amber-800 text-white",
    studentHalfPass: true,
    eTicketAvailable: false,
    verified: true,
  },

  // 47. Galaxy Line
  {
    id: "bus-galaxy",
    nameBn: "গ্যালাক্সি লাইন",
    nameEn: "Galaxy Line",
    originBn: "মোহাম্মদপুর বাসস্ট্যান্ড",
    destinationBn: "উত্তরা (দিয়াবাড়ী)",
    routeViaBn: "মোহাম্মদপুর ⇋ শ্যামলী ⇋ টেকনিক্যাল ⇋ মিরপুর ১ ⇋ মিরপুর ১০ ⇋ কালশী ⇋ কুড়িল ⇋ বিমানবন্দর ⇋ দিয়াবাড়ী",
    stopsBn: [
      "মোহাম্মদপুর", "শ্যামলী", "টেকনিক্যাল", "মিরপুর ১", "মিরপুর ১০", 
      "কালশী", "কুড়িল বিশ্বরোড", "বিমানবন্দর", "জসিমউদ্দীন", "দিয়াবাড়ী"
    ],
    signals: [
      { signalNameBn: "কালশী ফ্লাইওভার", signalNameEn: "Kalshi Signal", expectedWaitMin: "২ – ৪ মিনিট", congestionLevel: "light", tipBn: "ইসিবি সংযোগ।" },
      { signalNameBn: "বিমানবন্দর গোলচত্বর", signalNameEn: "Airport Signal", expectedWaitMin: "৩ – ৫ মিনিট", congestionLevel: "moderate", tipBn: "উত্তরা প্রবেশ।" }
    ],
    serviceTypeBn: "সিটিং সার্ভিস",
    fareMinMaxBn: "১০ – ৫০ ৳",
    frequencyBn: "প্রতি ৬–৮ মিনিট",
    colorClass: "bg-cyan-700 text-white",
    studentHalfPass: true,
    eTicketAvailable: true,
    verified: true,
  },

  // 48. MM Travels
  {
    id: "bus-mm-travels",
    nameBn: "এমএম ট্রাভেলস",
    nameEn: "MM Travels",
    originBn: "চিটাগাং রোড / সাইনবোর্ড",
    destinationBn: "মিরপুর ১ / ১০",
    routeViaBn: "চিটাগাং রোড ⇋ যাত্রাবাড়ী ⇋ রামপুরা ⇋ বাড্ডা ⇋ নতুন বাজার ⇋ কুড়িল ⇋ ইসিবি ⇋ কালশী ⇋ মিরপুর ১০ ⇋ মিরপুর ১",
    stopsBn: [
      "চিটাগাং রোড", "সাইনবোর্ড", "যাত্রাবাড়ী", "রামপুরা ব্রিজ", "নতুন বাজার", 
      "কুড়িল বিশ্বরোড", "ইসিবি চত্বর", "কালশী", "মিরপুর ১০", "মিরপুর ১"
    ],
    signals: [
      { signalNameBn: "নতুন বাজার সিগন্যাল", signalNameEn: "Natun Bazar", expectedWaitMin: "৩ – ৫ মিনিট", congestionLevel: "moderate", tipBn: "গুলশান ২ সংযোগ।" },
      { signalNameBn: "মিরপুর ১০ সিগন্যাল", signalNameEn: "Mirpur 10", expectedWaitMin: "৪ – ৬ মিনিট", congestionLevel: "heavy", tipBn: "মেট্রো স্টেশন।" }
    ],
    serviceTypeBn: "সিটিং সার্ভিস",
    fareMinMaxBn: "১৫ – ৬০ ৳",
    frequencyBn: "প্রতি ৭–১০ মিনিট",
    colorClass: "bg-emerald-700 text-white",
    studentHalfPass: true,
    eTicketAvailable: true,
    verified: true,
  },

  // 49. Rupkatha Paribahan
  {
    id: "bus-rupkatha",
    nameBn: "রূপকথা পরিবহন",
    nameEn: "Rupkatha Paribahan",
    originBn: "গাবতলী বাস টার্মিনাল",
    destinationBn: "চিটাগাং রোড / সাইনবোর্ড",
    routeViaBn: "গাবতলী ⇋ টেকনিক্যাল ⇋ শ্যামলী ⇋ আসাদগেট ⇋ শাহবাগ ⇋ মতিঝিল ⇋ সায়েদাবাদ ⇋ যাত্রাবাড়ী ⇋ সাইনবোর্ড ⇋ চিটাগাং রোড",
    stopsBn: [
      "গাবতলী", "টেকনিক্যাল", "শ্যামলী", "আসাদগেট", "শাহবাগ", 
      "মতিঝিল", "সায়েদাবাদ", "যাত্রাবাড়ী", "শনির আখড়া", "চিটাগাং রোড"
    ],
    signals: [
      { signalNameBn: "আসাদগেট মোড়", signalNameEn: "Asad Gate", expectedWaitMin: "৩ – ৫ মিনিট", congestionLevel: "moderate", tipBn: "গণভবন মোড়।" },
      { signalNameBn: "যাত্রাবাড়ী চৌরাস্তা", signalNameEn: "Jatrabari Signal", expectedWaitMin: "৪ – ৮ মিনিট", congestionLevel: "heavy", tipBn: "চিটাগাং রোড মুখ।" }
    ],
    serviceTypeBn: "সিটিং সার্ভিস",
    fareMinMaxBn: "১০ – ৫০ ৳",
    frequencyBn: "প্রতি ৬–৮ মিনিট",
    colorClass: "bg-rose-700 text-white",
    studentHalfPass: true,
    eTicketAvailable: false,
    verified: true,
  },

  // 50. Shuvajatra Paribahan
  {
    id: "bus-shuvajatra",
    nameBn: "শুভযাত্রা পরিবহন",
    nameEn: "Shuvajatra Paribahan",
    originBn: "মোহাম্মদপুর বাসস্ট্যান্ড",
    destinationBn: "সদরঘাট নদীবন্দর",
    routeViaBn: "মোহাম্মদপুর ⇋ ঝিগাতলা ⇋ সায়েন্সল্যাব ⇋ নিউমার্কেট ⇋ আজিমপুর ⇋ লালবাগ ⇋ বাবুবাজার ⇋ সদরঘাট",
    stopsBn: [
      "মোহাম্মদপুর", "ঝিগাতলা", "সায়েন্সল্যাব", "নিউমার্কেট", "আজিমপুর", 
      "লালবাগ কেল্লা মোড়", "নয়ানবাজার", "বাবুবাজার", "সদরঘাট লঞ্চ টার্মিনাল"
    ],
    signals: [
      { signalNameBn: "আজিমপুর মোড়", signalNameEn: "Azimpur Signal", expectedWaitMin: "৩ – ৫ মিনিট", congestionLevel: "moderate", tipBn: "ইডেন কলেজ এলাকা।" },
      { signalNameBn: "বাবুবাজার মোড়", signalNameEn: "Babubazar Signal", expectedWaitMin: "৪ – ৮ মিনিট", congestionLevel: "heavy", tipBn: "সদরঘাট জ্যাম।" }
    ],
    serviceTypeBn: "সিটিং সার্ভিস",
    fareMinMaxBn: "১০ – ৩০ ৳",
    frequencyBn: "প্রতি ৫–৮ মিনিট",
    colorClass: "bg-blue-700 text-white",
    studentHalfPass: true,
    eTicketAvailable: true,
    verified: true,
  },

  // 51. Robrob Paribahan
  {
    id: "bus-robrob",
    nameBn: "রব রব পরিবহন",
    nameEn: "Robrob Paribahan",
    originBn: "মিরপুর ১০ / মিরপুর ১",
    destinationBn: "যাত্রাবাড়ী (চৌরাস্তা)",
    routeViaBn: "মিরপুর ১ ⇋ টেকনিক্যাল ⇋ শ্যামলী ⇋ ফার্মগেট ⇋ মগবাজার ⇋ মালিবাগ ⇋ সায়েদাবাদ ⇋ যাত্রাবাড়ী",
    stopsBn: [
      "মিরপুর ১", "টেকনিক্যাল", "শ্যামলী", "ফার্মগেট", "বাংলামোটর", 
      "মগবাজার", "মালিবাগ", "সায়েদাবাদ", "যাত্রাবাড়ী"
    ],
    signals: [
      { signalNameBn: "ফার্মগেট সিগন্যাল", signalNameEn: "Farmgate Signal", expectedWaitMin: "৪ – ৬ মিনিট", congestionLevel: "heavy", tipBn: "মেট্রোরেল জংশন।" },
      { signalNameBn: "যাত্রাবাড়ী মোড়", signalNameEn: "Jatrabari Signal", expectedWaitMin: "৪ – ৭ মিনিট", congestionLevel: "heavy", tipBn: "ফ্লাইওভার নামার মুখ।" }
    ],
    serviceTypeBn: "সিটিং সার্ভিস",
    fareMinMaxBn: "১০ – ৪৫ ৳",
    frequencyBn: "প্রতি ৬–৮ মিনিট",
    colorClass: "bg-teal-700 text-white",
    studentHalfPass: true,
    eTicketAvailable: false,
    verified: true,
  },

  // 52. Shatabdi Paribahan
  {
    id: "bus-shatabdi",
    nameBn: "শতাব্দী পরিবহন",
    nameEn: "Shatabdi Paribahan",
    originBn: "মিরপুর ১২ / মিরপুর ১৪",
    destinationBn: "মতিঝিল (বাংলাদেশ ব্যাংক)",
    routeViaBn: "মিরপুর ১২ ⇋ মিরপুর ১০ ⇋ কাজীপাড়া ⇋ শেওড়াপাড়া ⇋ বিজয় সরণি ⇋ ফার্মগেট ⇋ শাহবাগ ⇋ পল্টন ⇋ মতিঝিল",
    stopsBn: [
      "মিরপুর ১২", "মিরপুর ১০", "কাজীপাড়া", "শেওড়াপাড়া", "ফার্মগেট", 
      "বাংলামোটর", "শাহবাগ", "প্রেস ক্লাব", "পল্টন", "মতিঝিল"
    ],
    signals: [
      { signalNameBn: "ফার্মগেট মোড়", signalNameEn: "Farmgate Signal", expectedWaitMin: "৪ – ৬ মিনিট", congestionLevel: "heavy", tipBn: "মেট্রো স্টেশন।" },
      { signalNameBn: "শাহবাগ মোড়", signalNameEn: "Shahbagh Signal", expectedWaitMin: "৪ – ৭ মিনিট", congestionLevel: "heavy", tipBn: "হাসপাতাল এলাকা।" }
    ],
    serviceTypeBn: "সিটিং সার্ভিস",
    fareMinMaxBn: "১০ – ৪০ ৳",
    frequencyBn: "প্রতি ৫–৭ মিনিট",
    colorClass: "bg-indigo-600 text-white",
    studentHalfPass: true,
    eTicketAvailable: true,
    verified: true,
  },

  // 53. Khajababa Paribahan
  {
    id: "bus-khajababa",
    nameBn: "খাজাবাবা পরিবহন",
    nameEn: "Khajababa Paribahan",
    originBn: "সায়েদাবাদ বাস টার্মিনাল",
    destinationBn: "গাবতলী বাস টার্মিনাল",
    routeViaBn: "সায়েদাবাদ ⇋ টিকাটুলী ⇋ গুলিস্তান ⇋ শাহবাগ ⇋ সায়েন্সল্যাব ⇋ আসাদগেট ⇋ শ্যামলী ⇋ কল্যাণপুর ⇋ গাবতলী",
    stopsBn: [
      "সায়েদাবাদ", "টিকাটুলী", "গুলিস্তান", "শাহবাগ", "সায়েন্সল্যাব", 
      "আসাদগেট", "শ্যামলী", "কল্যাণপুর", "টেকনিক্যাল", "গাবতলী"
    ],
    signals: [
      { signalNameBn: "গুলিস্তান মোড়", signalNameEn: "Gulistan Signal", expectedWaitMin: "৪ – ৭ মিনিট", congestionLevel: "heavy", tipBn: "টার্মিনাল ট্রাফিক।" },
      { signalNameBn: "সায়েন্সল্যাব মোড়", signalNameEn: "Science Lab Signal", expectedWaitMin: "৩ – ৫ মিনিট", congestionLevel: "moderate", tipBn: "মিরপুর রোড।" }
    ],
    serviceTypeBn: "সিটিং সার্ভিস",
    fareMinMaxBn: "১০ – ৪০ ৳",
    frequencyBn: "প্রতি ৬–৮ মিনিট",
    colorClass: "bg-orange-700 text-white",
    studentHalfPass: true,
    eTicketAvailable: false,
    verified: true,
  },

  // 54. Moumita Paribahan
  {
    id: "bus-moumita",
    nameBn: "মৌমিতা পরিবহন",
    nameEn: "Moumita Paribahan",
    originBn: "নারায়ণগঞ্জ (চাষাড়া)",
    destinationBn: "সাভার বাসস্ট্যান্ড",
    routeViaBn: "চাষাড়া ⇋ সাইনবোর্ড ⇋ যাত্রাবাড়ী ⇋ সায়েদাবাদ ⇋ শাহবাগ ⇋ সায়েন্সল্যাব ⇋ আসাদগেট ⇋ শ্যামলী ⇋ গাবতলী ⇋ সাভার",
    stopsBn: [
      "নারায়ণগঞ্জ চাষাড়া", "সাইনবোর্ড", "যাত্রাবাড়ী", "শাহবাগ", "সায়েন্সল্যাব", 
      "আসাদগেট", "শ্যামলী", "গাবতলী", "হেমায়েতপুর", "সাভার"
    ],
    signals: [
      { signalNameBn: "চাষাড়া গোলচত্বর", signalNameEn: "Chashara Signal", expectedWaitMin: "৩ – ৫ মিনিট", congestionLevel: "moderate", tipBn: "নারায়ণগঞ্জ জংশন।" },
      { signalNameBn: "হেমায়েতপুর মোড়", signalNameEn: "Hemayetpur Signal", expectedWaitMin: "৩ – ৬ মিনিট", congestionLevel: "heavy", tipBn: "সাভার মহাসড়ক।" }
    ],
    serviceTypeBn: "সিটিং সার্ভিস",
    fareMinMaxBn: "২০ – ৯০ ৳",
    frequencyBn: "প্রতি ৮–১২ মিনিট",
    colorClass: "bg-teal-900 text-white",
    studentHalfPass: true,
    eTicketAvailable: true,
    verified: true,
  },

  // 55. Rajdhani Express
  {
    id: "bus-rajdhani-express",
    nameBn: "রাজধানী এক্সপ্রেস",
    nameEn: "Rajdhani Express",
    originBn: "সদরঘাট নদীবন্দর",
    destinationBn: "গাজীপুর চৌরাস্তা",
    routeViaBn: "সদরঘাট ⇋ রায়সাহেব বাজার ⇋ গুলিস্তান ⇋ কাকরাইল ⇋ মগবাজার ⇋ মহাখালী ⇋ বিমানবন্দর ⇋ টঙ্গী ⇋ গাজীপুর",
    stopsBn: [
      "সদরঘাট", "রায়সাহেব বাজার", "গুলিস্তান", "কাকরাইল", "মগবাজার", 
      "মহাখালী", "বিমানবন্দর", "উত্তরা আজমপুর", "টঙ্গী", "গাজীপুর চৌরাস্তা"
    ],
    signals: [
      { signalNameBn: "রায়সাহেব বাজার", signalNameEn: "Rayshaheb Signal", expectedWaitMin: "৪ – ৭ মিনিট", congestionLevel: "heavy", tipBn: "লঞ্চ টার্মিনাল যাত্রী।" },
      { signalNameBn: "টঙ্গী স্টেশন রোড", signalNameEn: "Tongi Signal", expectedWaitMin: "৪ – ৮ মিনিট", congestionLevel: "heavy", tipBn: "শিল্পাঞ্চল সংযোগ।" }
    ],
    serviceTypeBn: "সিটিং সার্ভিস",
    fareMinMaxBn: "১৫ – ৭০ ৳",
    frequencyBn: "প্রতি ৭–১০ মিনিট",
    colorClass: "bg-blue-800 text-white",
    studentHalfPass: true,
    eTicketAvailable: true,
    verified: true,
  },
];
