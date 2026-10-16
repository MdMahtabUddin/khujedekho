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
];
